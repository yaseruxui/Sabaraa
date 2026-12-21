// Joins voices/ep03/ep03_part{1..4}_Veda.wav into narr.wav (1s silence between parts) and finds each line
// inside its own part by the pauses (silencedetect), then writes narr_times.json. Usage: node align_parts.js
const fs = require('fs'), path = require('path'), { spawnSync, execFileSync } = require('child_process');
const { LINES } = require('./lines.js');
const V = f => path.join(__dirname, '..', '..', 'voices', 'ep03', f);
const SPLIT = [17, 20, 15, 13], GAP = 1.0;
const ASR = fs.existsSync(V('asr_match.json')) ? JSON.parse(fs.readFileSync(V('asr_match.json'))) : null;
const dur = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString();
function segs(f, nz, mp) {
  const err = spawnSync('ffmpeg', ['-hide_banner', '-i', f, '-af', `silencedetect=noise=${nz}dB:d=${mp}`, '-f', 'null', '-']).stderr.toString();
  const D = dur(f), st = [...err.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]), en = [...err.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
  let out = [], cur = 0;
  for (let i = 0; i < st.length; i++) { if (st[i] > cur + 0.15) out.push([cur, st[i]]); cur = en[i] || D; }
  if (D > cur + 0.15) out.push([cur, D]);
  return out;
}
const times = {}; let off = 0, li = 0; const files = [];
SPLIT.forEach((n, p) => {
  const f = V(`ep03_part${p + 1}_Veda.wav`); files.push(f);
  let best = null;
  { // pick the n-1 pauses that best fit the expected line lengths (long pauses preferred)
    const s = segs(f, -35, 0.25), gaps = [];
    for (let i = 1; i < s.length; i++) gaps.push({ i, len: s[i][0] - s[i - 1][1], at: (s[i][0] + s[i - 1][1]) / 2 });
    const est = LINES.slice(li, li + n).map(l => { const w = l[2].split(/\s+/).length; return w * 0.36 + (l[2].match(/\.\.\./g) || []).length * 0.35 + (l[2].match(/[،,.:؟?!]/g) || []).length * 0.12; });
    const T0 = s[0][0], T1 = s[s.length - 1][1], tot = est.reduce((a, b) => a + b, 0);
    const exp = []; let c = 0; for (let k = 0; k < n - 1; k++) { c += est[k]; exp.push(T0 + (T1 - T0) * c / tot); }
    // speech-recognition hints (voices/ep03/asr_match.json, made with faster-whisper) beat the length guess
    if (ASR) for (let k = 0; k < n - 1; k++) { const A = ASR[LINES[li + k][0]], B = ASR[LINES[li + k + 1][0]];
      if (A && B && A.e != null && B.s != null) exp[k] = (A.last && B.first) ? (A.e + B.s) / 2 : A.last ? A.e + 0.3 : B.first ? B.s - 0.3 : exp[k]; }
    // DP over gaps: choose increasing gaps g_1..g_{n-1}
    const G = gaps.length, INF = 1e9, dp = Array.from({ length: n }, () => new Array(G).fill(INF)), bk = Array.from({ length: n }, () => new Array(G).fill(-1));
    const cost = (k, g) => -1 * gaps[g].len + 2 * Math.abs(gaps[g].at - exp[k]);
    for (let g = 0; g < G; g++) dp[0][g] = cost(0, g);
    for (let k = 1; k < n - 1; k++) for (let g = k; g < G; g++) { for (let h = k - 1; h < g; h++) if (dp[k - 1][h] + cost(k, g) < dp[k][g]) { dp[k][g] = dp[k - 1][h] + cost(k, g); bk[k][g] = h; } }
    let g = 0; for (let x = 0; x < G; x++) if (dp[n - 2][x] < dp[n - 2][g]) g = x;
    const pick = []; for (let k = n - 2; k >= 0; k--) { pick.unshift(g); g = bk[k][g]; }
    const bounds = [0, ...pick.map(p => gaps[p].i), s.length], out = [];
    for (let k = 0; k < n; k++) out.push([s[bounds[k]][0], s[bounds[k + 1] - 1][1]]);
    best = { s: out, nz: -35, mp: 'dp' };
    out.forEach((x, k) => console.log('  ', LINES[li + k][0], x.map(v => v.toFixed(2)).join('-'), (x[1] - x[0]).toFixed(1), 'est', est[k].toFixed(1), k < n - 1 ? 'pause ' + gaps[pick[k]].len.toFixed(2) : ''));
  }
  if (!best) { const s = segs(f, -35, 0.45); console.log('part', p + 1, 'no match: got', s.length, 'want', n); s.forEach((x, i) => console.log(i, x.map(v => v.toFixed(2)).join('-'))); process.exit(1); }
  console.log('part', p + 1, 'ok', n, 'lines at', best.nz, 'dB', best.mp, 's');
  best.s.forEach(([a, b]) => { const id = LINES[li++][0]; times[id] = [+(off + Math.max(0, a - 0.04)).toFixed(2), +(off + b + 0.06).toFixed(2)]; });
  off += dur(f) + GAP;
});
// concat with silence
const args = [], fc = [];
files.forEach((f, i) => { args.push('-i', f); });
args.push('-f', 'lavfi', '-t', String(GAP), '-i', 'anullsrc=r=24000:cl=mono');
const sil = files.length; let chain = '';
files.forEach((_, i) => { fc.push(`[${sil}]asplit=1[s${i}]`.replace('asplit=1', 'acopy')); });
const lab = files.map((_, i) => i < files.length - 1 ? `[${i}][s${i}]` : `[${i}]`).join('');
const pre = files.slice(0, -1).map((_, i) => `[${sil}]acopy[s${i}]`);
// anullsrc input can only be consumed once, so make separate silences with aevalsrc instead
const sargs = []; files.slice(0, -1).forEach(() => sargs.push('-f', 'lavfi', '-t', String(GAP), '-i', 'anullsrc=r=24000:cl=mono'));
const inputs = files.flatMap(f => ['-i', f]).concat(sargs);
const order = []; files.forEach((_, i) => { order.push(`[${i}]`); if (i < files.length - 1) order.push(`[${files.length + i}]`); });
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...inputs, '-filter_complex', `${order.join('')}concat=n=${order.length}:v=0:a=1`, '-ar', '24000', '-ac', '1', V('narr.wav')]);
fs.writeFileSync(V('narr_times.json'), JSON.stringify(times, null, 1));
console.log('narr.wav', dur(V('narr.wav')).toFixed(2), 's; wrote narr_times.json for', li, 'lines');
