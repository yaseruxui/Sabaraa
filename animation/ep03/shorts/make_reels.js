// Builds shorts/reelN.html (one per type) from ep03.html, and reelN_audio.wav from ep03_final_audio.wav. Usage: node shorts/make_reels.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const D = path.join(__dirname, '..'), T = require(path.join(D, 'timeline.js'));
const C = id => T.CLIPS.find(c => c.id === id), END = id => C(id).at + C(id).b - C(id).a;
const R = [
  { n: 1, from: 'p1', to: 'p10', hook: ['إنت المخطِّط؟', 'يوم السبت بتاعك عامل كده؟'], q: ['إنت المخطِّط؟', 'ولا لسه بتكتب الخطة؟'], cx: 320 },
  { n: 2, from: 'e1', to: 'e6', hook: ['إنت الخايف؟', 'لسه بدري... ولا فات الأوان؟'], q: ['إنت الخايف؟', 'إيه اللي مأجّله من الخوف؟'], cx: 320 },
  { n: 3, from: 'c1', to: 'c7', hook: ['بتاع التعديلات', 'إنت منهم ومش عارف!'], q: ['كام مرة عدّلت', 'آخر رسالة بعتّها؟'], cx: 320 },
  { n: 4, from: 'f1', to: 'f7', hook: ['الرايق بتاع آخر ليلة', 'بتشتغل أحسن تحت الضغط؟'], q: ['إنت الرايق؟', 'إمتى آخر ليلة سهرتها؟'], cx: 160 },
];
const chunks = (text, a, b) => { // split long lines into caption pieces of up to ~24 letters, timed by length
  const w = text.split(/\s+/), out = []; let cur = '';
  for (const x of w) { if ((cur + ' ' + x).trim().length > 24 && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }
  if (cur) out.push(cur);
  const tot = out.reduce((s, c) => s + c.length, 0); let t = a; return out.map(c => { const d = (b - a) * c.length / tot, r = [+t.toFixed(2), +(t + d).toFixed(2), c]; t += d; return r; });
};
const base = fs.readFileSync(path.join(D, 'ep03.html'), 'utf8').replace('function render(t) {\n  NOW = t;\n  let i = 0;', 'function render0(t) {\n  NOW = t;\n  let i = 0;');
if (!base.includes('function render0')) throw new Error('render not found');
const reelJs = fs.readFileSync(path.join(__dirname, 'reel.js'), 'utf8');
const M = f => path.join(D, '..', '..', 'music', f);
for (const r of R) {
  const t0 = C(r.from).at - 0.35, t1 = END(r.to) + 0.6, ids = T.CLIPS.slice(T.CLIPS.indexOf(C(r.from)), T.CLIPS.indexOf(C(r.to)) + 1);
  const caps = ids.flatMap(c => chunks(c.text, c.at - t0, c.at + c.b - c.a - t0));
  const REEL = { t0, t1, hook: r.hook, caps, q: r.q, cx: r.cx, cw: 1280, bg: r.n <= 3 ? ['#26467A', '#3A6299'] : ['#6A3459', '#874A75'] }; // one colour per row of 3 on Instagram
  const html = base.replace('\nif(!location.search', `\nconst REEL=${JSON.stringify(REEL)};\n${reelJs}\nif(!location.search`).replace('render(((performance.now()-t0)/1000)%DUR)', 'render(((performance.now()-t0)/1000)%RDUR)');
  fs.writeFileSync(path.join(__dirname, `reel${r.n}.html`), html);
  const main = t1 - t0, tail = 3.4 + 5.6, dur = main + tail;
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(t0), '-t', String(main), '-i', path.join(D, 'ep03_final_audio.wav'), '-ss', '30', '-i', M('mixkit-minimalist-jazz-651.mp3'),
    '-filter_complex', `[0]afade=t=in:d=0.08,apad=whole_dur=${dur}[a];[1]atrim=duration=${tail + 0.5},asetpts=N/SR/TB,aresample=48000,aformat=channel_layouts=stereo,volume=0.45,afade=t=in:d=0.4,afade=t=out:st=${tail - 1.5}:d=1.5,adelay=${Math.round(main * 1000)}|${Math.round(main * 1000)}[m];[a][m]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5[o]`,
    '-map', '[o]', '-ar', '48000', '-ac', '2', '-t', String(dur), path.join(__dirname, `reel${r.n}_audio.wav`)]);
  console.log('reel', r.n, r.from + '-' + r.to, dur.toFixed(1) + 's', caps.length, 'captions');
  fs.writeFileSync(path.join(__dirname, `reel${r.n}.dur`), dur.toFixed(2));
}
