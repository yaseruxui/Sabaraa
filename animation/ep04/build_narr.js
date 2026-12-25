// Builds voices/ep04/narr.wav + narr_times.json from the full recording (narr_full.wav + narr_times_full.json, made by align_parts.js):
//  - a line re-recorded alone goes in voices/ep04/fix/<id>.wav and replaces the old take
//  - pauses inside a line longer than 0.28s are cut to 0.28s (0.45s for the longest pause of a line with «...»)
// Usage: node build_narr.js
const fs = require('fs'), path = require('path'), { execFileSync, spawnSync } = require('child_process');
const { LINES } = require('./lines.js');
const V = f => path.join(__dirname, '..', '..', 'voices', 'ep04', f);
const FULL = JSON.parse(fs.readFileSync(V('narr_times_full.json'))), tmp = path.join(__dirname, 'clips', 'narr'); fs.mkdirSync(tmp, { recursive: true });
const ff = a => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...a]);
const KEEP = 0.28, KEEP_DOTS = 0.45, GAP = 0.6, SR = 24000;
const out = {}; let t = 0; const files = []; let saved = 0;
for (const [id, , text] of LINES) {
  const fix = V(path.join('fix', id + '.wav')), raw = path.join(tmp, id + '_raw.wav');
  if (fs.existsSync(fix)) ff(['-i', fix, '-af', 'silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-40dB:start_silence=0.08,areverse', '-ar', SR, '-ac', 1, raw]);
  else ff(['-i', V('narr_full.wav'), '-af', `atrim=${FULL[id][0]}:${FULL[id][1]},asetpts=N/SR/TB`, '-ar', SR, '-ac', 1, raw]);
  const D = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', raw]);
  const e = spawnSync('ffmpeg', ['-hide_banner', '-i', raw, '-af', `silencedetect=noise=-35dB:d=${KEEP}`, '-f', 'null', '-']).stderr.toString();
  const st = [...e.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]), en = [...e.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
  let sil = st.map((s, i) => [s, en[i] == null ? D : en[i]]).filter(([s, e2]) => s > 0.15 && e2 < D - 0.1);
  const longest = sil.reduce((m, s, i) => (s[1] - s[0] > (sil[m] ? sil[m][1] - sil[m][0] : 0) ? i : m), -1);
  const keep = []; let cur = 0;
  sil.forEach(([s, e2], i) => { const k = (text.includes('...') && i === longest) ? KEEP_DOTS : KEEP; if (e2 - s > k) { const mid = s + k / 2; keep.push([cur, mid]); cur = e2 - k / 2; saved += e2 - s - k; } });
  keep.push([cur, D]);
  const f = path.join(tmp, id + '.wav');
  ff(['-i', raw, '-filter_complex', keep.map(([a, b], i) => `[0]atrim=${a.toFixed(3)}:${b.toFixed(3)},asetpts=N/SR/TB[s${i}]`).join(';') + ';' + keep.map((_, i) => `[s${i}]`).join('') + `concat=n=${keep.length}:v=0:a=1`, '-ar', SR, '-ac', 1, f]);
  const d = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);
  out[id] = [+(t + 0.05).toFixed(3), +(t + d - 0.08).toFixed(3)]; // timeline.js widens by -0.05/+0.08
  files.push(f); t += d + GAP;
}
const list = path.join(tmp, 'list.txt'), sil = path.join(tmp, 'gap.wav');
ff(['-f', 'lavfi', '-i', `anullsrc=r=${SR}:cl=mono`, '-t', String(GAP), sil]);
fs.writeFileSync(list, files.flatMap(f => [`file '${f}'`, `file '${sil}'`]).join('\n'));
ff(['-f', 'concat', '-safe', '0', '-i', list, '-ar', SR, '-ac', 1, V('narr.wav')]);
fs.writeFileSync(V('narr_times.json'), JSON.stringify(out, null, 1));
console.log('narr.wav', t.toFixed(1) + 's, pauses cut', saved.toFixed(1) + 's, fixes:', LINES.filter(l => fs.existsSync(V(path.join('fix', l[0] + '.wav')))).map(l => l[0]).join(',') || 'none');
