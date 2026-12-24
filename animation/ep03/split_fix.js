// Splits voices/ep03/fix_take.wav (lines re-recorded in one take, in IDS order) into voices/ep03/fix/<id>.wav
// by choosing the longest pauses that fit the expected line lengths. Usage: node split_fix.js
const fs = require('fs'), path = require('path'), { spawnSync, execFileSync } = require('child_process');
const { LINES } = require('./lines.js');
// take 1 (fix_take.wav): Veda p1,p10,a3,r3,k1,n1. Take 2 (fix_take2.wav): Veda p1,p10,a3,r3,k1 (damma on the meem) + Bodi a5 (the spray).
const TAKE2 = (process.argv[2] || '').includes('fix_take2');
const IDS = TAKE2 ? ['p1', 'p10', 'a3', 'r3', 'k1', 'a5'] : ['p1', 'p10', 'a3', 'r3', 'k1', 'n1'];
const V = f => path.join(__dirname, '..', '..', 'voices', 'ep03', f);
const F = process.argv[2] ? path.resolve(process.argv[2]) : V('fix_take.wav'); // or: node split_fix.js <file uploaded from AI Studio>
const D = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', F]);
const e = spawnSync('ffmpeg', ['-hide_banner', '-i', F, '-af', 'silencedetect=noise=-35dB:d=0.25', '-f', 'null', '-']).stderr.toString();
const st = [...e.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]), en = [...e.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
const gaps = st.map((s, i) => ({ s, e: en[i] == null ? D : en[i] })).filter(g => g.s > 0.3 && g.e < D - 0.3);
const est = IDS.map(id => { const t = LINES.find(l => l[0] === id)[2]; return t.split(/\s+/).length * 0.36 + (t.match(/\.\.\./g) || []).length * 0.35; });
const tot = est.reduce((a, b) => a + b, 0); let c = 0; const exp = est.slice(0, -1).map(x => (c += x, D * c / tot));
const n = IDS.length, G = gaps.length, INF = 1e9, dp = [...Array(n - 1)].map(() => Array(G).fill(INF)), bk = [...Array(n - 1)].map(() => Array(G).fill(-1));
const cost = (k, g) => -2 * (gaps[g].e - gaps[g].s) + 0.4 * Math.abs((gaps[g].s + gaps[g].e) / 2 - exp[k]);
for (let g = 0; g < G; g++) dp[0][g] = cost(0, g);
for (let k = 1; k < n - 1; k++) for (let g = k; g < G; g++) for (let h = k - 1; h < g; h++) if (dp[k - 1][h] + cost(k, g) < dp[k][g]) { dp[k][g] = dp[k - 1][h] + cost(k, g); bk[k][g] = h; }
let g = 0; for (let x = 0; x < G; x++) if (dp[n - 2][x] < dp[n - 2][g]) g = x;
const pick = []; for (let k = n - 2; k >= 0; k--) { pick.unshift(g); g = bk[k][g]; }
fs.mkdirSync(V('fix'), { recursive: true });
let cuts = [0, ...pick.map(p => (gaps[p].s + gaps[p].e) / 2), D];
// this take: line starts checked by speech recognition (faster-whisper word times) and the pauses around them
if (path.basename(F) === 'fix_take.wav') cuts = [0, 6.22, 12.45, 20.0, 28.66, 38.15, D];
if (path.basename(F) === 'fix_take2.wav') cuts = [0, 5.37, 10.52, 17.64, 25.04, 35.59, D];
IDS.forEach((id, k) => { execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', F, '-af', `atrim=${cuts[k]}:${cuts[k + 1]},asetpts=N/SR/TB`, '-ar', 24000, '-ac', 1, V(`fix/${id}.wav`)]);
  console.log(id, (cuts[k + 1] - cuts[k]).toFixed(1) + 's', 'est', est[k].toFixed(1), k < n - 1 ? 'pause ' + (gaps[pick[k]].e - gaps[pick[k]].s).toFixed(2) : ''); });
