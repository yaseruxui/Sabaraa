// Episode 03 audio (run on the laptop after the voice is recorded and align.js wrote narr_times.json):
// cuts each line from voices/ep03/narr.wav, levels it, places it on the timeline, adds synth SFX,
// writes ep03_audio.wav + env.json (mouth envelope). Usage: node audio.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const here = __dirname, V = f => path.join(here, '..', '..', 'voices', 'ep03', f);
const ff = a => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...a]);
const SR = 24000, FPS = 30;
const { CLIPS, DUR } = require('./timeline.js');
const { SFX } = require('./sfx.js');
if (!fs.existsSync(V('narr_times.json'))) { console.error('missing voices/ep03/narr_times.json: run node align.js first'); process.exit(1); }
const tmp = path.join(here, 'clips'); fs.mkdirSync(tmp, { recursive: true });
CLIPS.forEach((c, i) => {
  c.file = path.join(tmp, `c${i}.wav`);
  const raw = execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-ss', String(c.a), '-t', String(c.b - c.a), '-i', V(c.src), '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], { maxBuffer: 1 << 28 });
  let sum = 0, cnt = 0;
  for (let f = 0; f + 320 <= raw.length / 2; f += 320) { let e = 0; for (let k = f; k < f + 320; k++) { const v = raw.readInt16LE(k * 2) / 32768; e += v * v; } e /= 320; if (e > 1e-4) { sum += e; cnt++; } }
  const lvl = cnt ? 10 * Math.log10(sum / cnt) : -20, target = c.id === 'a5' ? -22 : -17; // the whisper stays softer
  const gain = Math.max(-8, Math.min(10, target - lvl));
  ff(['-i', V(c.src), '-af', `atrim=${c.a}:${c.b},asetpts=N/SR/TB,volume=${gain.toFixed(1)}dB,alimiter=limit=0.89:attack=2:release=40:level=0,afade=t=in:d=0.02,afade=t=out:st=${(c.b - c.a - 0.05).toFixed(2)}:d=0.05`, '-ar', SR, '-ac', 1, c.file]);
  c.gain = gain;
});
// mix in chunks (ffmpeg dislikes 70 inputs at once)
const parts = [];
for (let i = 0; i < CLIPS.length; i += 20) {
  const g = CLIPS.slice(i, i + 20), out = path.join(tmp, `mix${i}.wav`);
  ff([...g.flatMap(c => ['-i', c.file]), '-filter_complex', g.map((c, j) => `[${j}]adelay=${Math.round(c.at * 1000)}|${Math.round(c.at * 1000)}[d${j}]`).join(';') + ';' + g.map((_, j) => `[d${j}]`).join('') + `amix=inputs=${g.length}:normalize=0,apad=whole_dur=${DUR}`, '-t', DUR, '-ar', SR, '-ac', 1, out]);
  parts.push(out);
}
ff([...parts.flatMap(p => ['-i', p]), '-filter_complex', parts.map((_, j) => `[${j}]`).join('') + `amix=inputs=${parts.length}:normalize=0`, '-t', DUR, '-ar', SR, '-ac', 1, path.join(here, 'voice.wav')]);
const bt = (a, b) => `between(t,${a},${b})`;
const kinds = {
  ring: t => `${bt(t, t + .55)}*0.16*sin(2*PI*2400*(t-${t}))*(0.5+0.5*sin(2*PI*28*(t-${t})))`,
  crack: t => `${bt(t, t + .25)}*0.5*(random(0)*2-1)*exp(-(t-${t})*28)`,
  pop: t => `${bt(t, t + .3)}*0.25*sin(2*PI*(500+900*(t-${t}))*(t-${t}))*exp(-(t-${t})*14)`,
  whoosh: t => `${bt(t, t + .5)}*0.12*(random(0)*2-1)*sin(PI*(t-${t})/0.5)`,
  ding: t => `${bt(t, t + 1.2)}*0.18*sin(2*PI*1320*(t-${t}))*exp(-(t-${t})*3.5)`,
  thud: t => `${bt(t, t + .3)}*0.4*sin(2*PI*(90-60*(t-${t}))*(t-${t}))*exp(-(t-${t})*12)`,
};
const expr = SFX.map(([k, t]) => kinds[k](+t.toFixed(3))).join('+') || '0';
ff(['-f', 'lavfi', '-i', `aevalsrc='${expr}':s=${SR}:d=${DUR}`, '-ac', 1, path.join(here, 'sfx.wav')]);
ff(['-i', path.join(here, 'voice.wav'), '-i', path.join(here, 'sfx.wav'), '-filter_complex', 'amix=inputs=2:normalize=0,alimiter=limit=0.95', '-ar', 48000, '-ac', 2, path.join(here, 'ep03_audio.wav')]);
const env = { narr: new Array(Math.ceil(DUR * FPS)).fill(0) };
CLIPS.forEach(c => {
  const raw = execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', c.file, '-f', 's16le', '-ac', 1, '-ar', SR, '-']);
  const n = raw.length / 2, per = SR / FPS;
  for (let f = 0; f * per < n; f++) { let s = 0; const a = f * per | 0, b = Math.min(n, (f + 1) * per | 0); for (let k = a; k < b; k++) { const v = raw.readInt16LE(k * 2) / 32768; s += v * v; }
    const F = Math.round(c.at * FPS) + f; if (F < env.narr.length) env.narr[F] = Math.max(env.narr[F], Math.min(1, Math.sqrt(s / Math.max(1, b - a)) * 7)); }
});
env.narr = env.narr.map(v => +v.toFixed(2));
fs.writeFileSync(path.join(here, 'env.json'), JSON.stringify(env));
console.log('audio ok', DUR.toFixed(1) + 's,', CLIPS.length, 'lines');
