// Episode 02 v2 audio: places every voice clip on the timeline, adds simple SFX, writes ep02_audio.wav + env.json (mouth envelopes per speaker).
// Usage: node audio.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const here = __dirname, V = f => path.join(here, '..', '..', '..', 'voices', 'ep02', 'v2', f);
const ff = a => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...a]);
const SR = 24000, FPS = 30;
const { CLIPS, DUR } = require('./timeline.js');

// 1. cut every clip to its own wav
const tmp = path.join(here, 'clips'); fs.mkdirSync(tmp, { recursive: true });
CLIPS.forEach((c, i) => {
  c.file = path.join(tmp, `c${i}.wav`);
  // level every line to the same loudness (speech parts only); the whisper stays a bit softer
  const raw = execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-ss', String(c.a), '-t', String(c.b - c.a), '-i', V(c.src), '-f', 's16le', '-ac', '1', '-ar', '16000', '-'], { maxBuffer: 1 << 28 });
  let sum = 0, cnt = 0;
  for (let f = 0; f + 320 <= raw.length / 2; f += 320) { let e = 0; for (let k = f; k < f + 320; k++) { const v = raw.readInt16LE(k * 2) / 32768; e += v * v; } e /= 320; if (e > 1e-4) { sum += e; cnt++; } }
  const lvl = cnt ? 10 * Math.log10(sum / cnt) : -20, target = i === 14 ? -22 : -17;
  const gain = Math.max(-8, Math.min(10, target - lvl));
  ff(['-i', V(c.src), '-af', `atrim=${c.a}:${c.b},asetpts=N/SR/TB,volume=${gain.toFixed(1)}dB,alimiter=limit=0.89:attack=2:release=40:level=0,afade=t=in:d=0.02,afade=t=out:st=${(c.b - c.a - 0.05).toFixed(2)}:d=0.05`, '-ar', SR, '-ac', 1, c.file]);
  c.gain = gain;
});

// 2. mix voices at their start times
const inputs = CLIPS.flatMap(c => ['-i', c.file]);
const delays = CLIPS.map((c, i) => `[${i}]adelay=${Math.round(c.at * 1000)}|${Math.round(c.at * 1000)}[d${i}]`).join(';');
const mix = CLIPS.map((_, i) => `[d${i}]`).join('') + `amix=inputs=${CLIPS.length}:normalize=0,apad=whole_dur=${DUR}`;
ff([...inputs, '-filter_complex', `${delays};${mix}`, '-t', DUR, '-ar', SR, '-ac', 1, path.join(here, 'voice.wav')]);

// 3. sfx (synth, no library)
const { SFX } = require('./timeline.js');
const bt = (a, b) => `between(t,${a},${b})`;
const kinds = {
  crack: t => `${bt(t, t + .25)}*0.5*(random(0)*2-1)*exp(-(t-${t})*28)`,
  pop: t => `${bt(t, t + .3)}*0.25*sin(2*PI*(500+900*(t-${t}))*(t-${t}))*exp(-(t-${t})*14)`,
  whoosh: t => `${bt(t, t + .5)}*0.12*(random(0)*2-1)*sin(PI*(t-${t})/0.5)`,
  drip: t => `${bt(t, t + .25)}*0.3*sin(2*PI*(1400-2600*(t-${t}))*(t-${t}))*exp(-(t-${t})*18)`,
  ding: t => `${bt(t, t + 1.2)}*0.18*sin(2*PI*1320*(t-${t}))*exp(-(t-${t})*3.5)`,
  smoke: t => `${bt(t, t + 1.5)}*0.07*(random(0)*2-1)*exp(-(t-${t})*1.5)`,
  thud: t => `${bt(t, t + .3)}*0.4*sin(2*PI*(90-60*(t-${t}))*(t-${t}))*exp(-(t-${t})*12)`,
};
const expr = SFX.map(([k, t]) => kinds[k](t)).join('+') || '0';
ff(['-f', 'lavfi', '-i', `aevalsrc='${expr}':s=${SR}:d=${DUR}`, '-ac', 1, path.join(here, 'sfx.wav')]);
ff(['-i', path.join(here, 'voice.wav'), '-i', path.join(here, 'sfx.wav'), '-filter_complex', 'amix=inputs=2:normalize=0,alimiter=limit=0.95', '-ar', 48000, '-ac', 2, path.join(here, 'ep02_audio.wav')]);

// 4. mouth envelopes per speaker (0..1 per frame)
const env = {};
CLIPS.forEach(c => {
  const raw = execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', c.file, '-f', 's16le', '-ac', 1, '-ar', SR, '-']);
  const n = raw.length / 2, per = SR / FPS, arr = env[c.who] || (env[c.who] = new Array(Math.ceil(DUR * FPS)).fill(0));
  for (let f = 0; f * per < n; f++) {
    let s = 0; const a = f * per | 0, b = Math.min(n, (f + 1) * per | 0);
    for (let k = a; k < b; k++) { const v = raw.readInt16LE(k * 2) / 32768; s += v * v; }
    const rms = Math.sqrt(s / Math.max(1, b - a)), F = Math.round(c.at * FPS) + f;
    if (F < arr.length) arr[F] = Math.max(arr[F], Math.min(1, rms * 7));
  }
});
for (const k in env) env[k] = env[k].map(v => +v.toFixed(2));
fs.writeFileSync(path.join(here, 'env.json'), JSON.stringify(env));
console.log('audio ok', DUR, CLIPS.map((c, i) => i + ':' + c.gain.toFixed(1)).join(' '));
