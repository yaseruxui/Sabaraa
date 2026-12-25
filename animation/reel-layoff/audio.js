// Reel audio: cuts each line from voices/reel-layoff/narr.wav (times in narr_times.json), places it on the timeline,
// adds soft music (Mixkit «Christmas Away From Home», Mixkit Stock Music Free License) and a few synth SFX,
// writes reel_audio.wav (-14 LUFS) + env.json (mouth envelope). Usage: node audio.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const here = __dirname, V = f => path.join(here, '..', '..', 'voices', 'reel-layoff', f);
const ff = a => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...a]);
const SR = 48000, FPS = 30;
const { CLIPS, CI, DUR } = require('./timeline.js');
const AT = id => CLIPS[CI[id]].at, LEN = id => CLIPS[CI[id]].b - CLIPS[CI[id]].a, ATF = (id, f) => AT(id) + LEN(id) * f;
const tmp = path.join(here, 'clips'); fs.mkdirSync(tmp, { recursive: true });
CLIPS.forEach((c, i) => {
  c.file = path.join(tmp, `c${i}.wav`);
  ff(['-i', V('narr.wav'), '-af', `atrim=${c.a}:${c.b},asetpts=N/SR/TB,afade=t=in:d=0.03,afade=t=out:st=${(c.b - c.a - 0.06).toFixed(2)}:d=0.06`, '-ar', SR, '-ac', 1, c.file]);
});
ff([...CLIPS.flatMap(c => ['-i', c.file]), '-filter_complex', CLIPS.map((c, j) => `[${j}]adelay=${Math.round(c.at * 1000)}|${Math.round(c.at * 1000)}[d${j}]`).join(';') + ';' + CLIPS.map((_, j) => `[d${j}]`).join('') + `amix=inputs=${CLIPS.length}:normalize=0,apad=whole_dur=${DUR}`, '-t', DUR, '-ar', SR, '-ac', 1, path.join(here, 'voice.wav')]);
// SFX: the stamp, two soft taps on the buttons
const bt = (a, b) => `between(t,${a},${b})`;
const thud = t => `${bt(t, t + .35)}*0.55*sin(2*PI*(95-60*(t-${t}))*(t-${t}))*exp(-(t-${t})*11)`;
const tap = t => `${bt(t, t + .12)}*0.22*sin(2*PI*1800*(t-${t}))*exp(-(t-${t})*40)`;
const hit = ATF('l1', 0.79), fF = ATF('l7', 0.74), fS = ATF('l7', 0.84);
const expr = [thud(+hit.toFixed(3)), tap(+(fF + 0.6).toFixed(3)), tap(+(fS + 0.75).toFixed(3))].join('+');
ff(['-f', 'lavfi', '-i', `aevalsrc='${expr}':s=${SR}:d=${DUR}`, '-ac', 1, path.join(here, 'sfx.wav')]);
// music under the voice: quiet, fades in, ducks a little more while she talks, fades out at the end
ff(['-i', path.join(here, 'music', 'christmas-away-from-home-926.mp3'), '-i', path.join(here, 'voice.wav'), '-i', path.join(here, 'sfx.wav'), '-filter_complex',
  `[0]atrim=0:${DUR},asetpts=N/SR/TB,aformat=channel_layouts=mono,volume=-17dB,afade=t=in:d=1.5,afade=t=out:st=${(DUR - 2).toFixed(2)}:d=2[m];` +
  `[1]asplit[v1][v2];[m][v2]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=400[md];` +
  `[v1][md][2]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,volume=0.4dB,alimiter=limit=0.84,aformat=channel_layouts=stereo`, '-ar', SR, path.join(here, 'reel_audio.wav')]);
// mouth envelope
const env = { narr: new Array(Math.ceil(DUR * FPS)).fill(0) };
CLIPS.forEach(c => {
  const raw = execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', c.file, '-f', 's16le', '-ac', 1, '-ar', SR, '-'], { maxBuffer: 1 << 28 });
  const n = raw.length / 2, per = SR / FPS;
  for (let f = 0; f * per < n; f++) { let s = 0; const a = f * per | 0, b = Math.min(n, (f + 1) * per | 0); for (let k = a; k < b; k++) { const v = raw.readInt16LE(k * 2) / 32768; s += v * v; }
    const F = Math.round(c.at * FPS) + f; if (F < env.narr.length) env.narr[F] = Math.max(env.narr[F], Math.min(1, Math.sqrt(s / Math.max(1, b - a)) * 7)); }
});
env.narr = env.narr.map(v => +v.toFixed(2));
fs.writeFileSync(path.join(here, 'env.json'), JSON.stringify(env));
console.log('audio ok', DUR.toFixed(2) + 's');
