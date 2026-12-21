// After recording: finds each line inside voices/ep03/narr.wav by the pauses between lines (ffmpeg silencedetect)
// and writes voices/ep03/narr_times.json = {id:[start,end]}. Usage: node align.js [noise_dB=-35] [min_pause=0.45]
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const { LINES } = require('./lines.js');
const W = path.join(__dirname, '..', '..', 'voices', 'ep03', 'narr.wav');
const nz = process.argv[2] || '-35', mp = +(process.argv[3] || 0.45);
const err = require('child_process').spawnSync('ffmpeg', ['-hide_banner', '-i', W, '-af', `silencedetect=noise=${nz}dB:d=${mp}`, '-f', 'null', '-']).stderr.toString();
const dur = +(err.match(/Duration: (\d+):(\d+):([\d.]+)/) || []).slice(1).reduce((a, v, i) => a + v * [3600, 60, 1][i], 0);
const st = [...err.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]), en = [...err.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
let segs = [], cur = 0;
for (let i = 0; i < st.length; i++) { if (st[i] > cur + 0.15) segs.push([cur, st[i]]); cur = en[i] || dur; }
if (dur > cur + 0.15) segs.push([cur, dur]);
console.log('found', segs.length, 'spoken parts, script has', LINES.length, 'lines');
if (segs.length !== LINES.length) {
  console.log('counts differ: try another pause length, e.g. node align.js -35 0.6 (fewer parts) or 0.35 (more parts)');
  segs.forEach((s, i) => console.log(i, s.map(v => v.toFixed(2)).join(' - '), LINES[i] ? LINES[i][2] : ''));
  process.exit(1);
}
const out = {}; LINES.forEach((l, i) => out[l[0]] = segs[i].map(v => +v.toFixed(2)));
fs.writeFileSync(path.join(path.dirname(W), 'narr_times.json'), JSON.stringify(out, null, 1));
console.log('wrote voices/ep03/narr_times.json');
