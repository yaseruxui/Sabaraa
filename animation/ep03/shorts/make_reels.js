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
// spoken ending (Sabbara's voice, voices/ep03/cta_take.wav): line 1 over the comment question, line 2 over the subscribe card
const CTA = ['reels_end_take.wav', 'cta_take.wav'].map(f => path.join(D, '..', '..', 'voices', 'ep03', f)).find(f => fs.existsSync(f)) || ''; let cta = null;
if (CTA) {
  const dur = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', CTA]);
  const e = require('child_process').spawnSync('ffmpeg', ['-hide_banner', '-i', CTA, '-af', 'silencedetect=noise=-35dB:d=0.3', '-f', 'null', '-']).stderr.toString();
  const st = [...e.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]), en = [...e.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1]);
  const gaps = st.map((s, i) => [s, en[i] == null ? dur : en[i]]).filter(([s, e2]) => s > 0.5 && e2 < dur - 0.5).sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]));
  const cut = gaps.length ? (gaps[0][0] + gaps[0][1]) / 2 : dur / 2;
  const tmpd = path.join(__dirname, 'cta'); fs.mkdirSync(tmpd, { recursive: true });
  const trim = (a, b, out) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', CTA, '-af', `atrim=${a}:${b},asetpts=N/SR/TB,silenceremove=start_periods=1:start_threshold=-40dB,areverse,silenceremove=start_periods=1:start_threshold=-40dB,areverse`, '-ar', 48000, '-ac', 2, out]);
  trim(0, cut, path.join(tmpd, 'l1.wav')); trim(cut, dur, path.join(tmpd, 'l2.wav'));
  const len = f => +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]);
  const l1 = len(path.join(tmpd, 'l1.wav')), l2 = len(path.join(tmpd, 'l2.wav'));
  const raw = execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-i', path.join(tmpd, 'l2.wav'), '-f', 's16le', '-ac', 1, '-ar', 24000, '-'], { maxBuffer: 1 << 26 });
  const env = []; for (let f = 0; f * 800 < raw.length / 2; f++) { let s = 0, n = 0; for (let k = f * 800; k < Math.min(raw.length / 2, (f + 1) * 800); k++) { const v = raw.readInt16LE(k * 2) / 32768; s += v * v; n++; } env.push(+Math.min(1, Math.sqrt(s / n) * 7).toFixed(2)); }
  cta = { l1: path.join(tmpd, 'l1.wav'), l2: path.join(tmpd, 'l2.wav'), rq: Math.max(3.4, l1 + 0.9), rc: Math.max(5.6, l2 + 2.0), off: 0.4, env: [...Array(Math.round(0.4 * 30)).fill(0), ...env] };
  console.log('spoken ending:', l1.toFixed(1) + 's +', l2.toFixed(1) + 's');
}
for (const r of R) {
  const t0 = C(r.from).at - 0.35, t1 = END(r.to) + 0.6, ids = T.CLIPS.slice(T.CLIPS.indexOf(C(r.from)), T.CLIPS.indexOf(C(r.to)) + 1);
  const caps = ids.flatMap(c => chunks(c.text, c.at - t0, c.at + c.b - c.a - t0));
  const REEL = { t0, t1, hook: r.hook, caps, q: r.q, cx: r.cx, cw: 1280, rq: cta ? +cta.rq.toFixed(2) : 3.4, rc: cta ? +cta.rc.toFixed(2) : 5.6, ctaEnv: cta ? cta.env : [], bg: r.n <= 3 ? ['#26467A', '#3A6299'] : ['#6A3459', '#874A75'] }; // one colour per row of 3 on Instagram
  const html = base.replace('\nif(!location.search', `\nconst REEL=${JSON.stringify(REEL)};\n${reelJs}\nif(!location.search`).replace('render(((performance.now()-t0)/1000)%DUR)', 'render(((performance.now()-t0)/1000)%RDUR)');
  fs.writeFileSync(path.join(__dirname, `reel${r.n}.html`), html);
  const main = t1 - t0, RQ = REEL.rq, tail = REEL.rq + REEL.rc, dur = main + tail;
  const vIn = cta ? ['-i', cta.l1, '-i', cta.l2] : [];
  const vMix = cta ? `;[2]adelay=${Math.round((main + 0.25) * 1000)}|${Math.round((main + 0.25) * 1000)},volume=1.6[v1];[3]adelay=${Math.round((main + RQ + cta.off) * 1000)}|${Math.round((main + RQ + cta.off) * 1000)},volume=1.6[v2];[m]volume=0.6[mq]` : '';
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-ss', String(t0), '-t', String(main), '-i', path.join(D, 'ep03_final_audio.wav'), '-ss', '30', '-i', M('mixkit-minimalist-jazz-651.mp3'), ...vIn,
    '-filter_complex', `[0]afade=t=in:d=0.08,apad=whole_dur=${dur}[a];[1]atrim=duration=${tail + 0.5},asetpts=N/SR/TB,aresample=48000,aformat=channel_layouts=stereo,volume=0.45,afade=t=in:d=0.4,afade=t=out:st=${tail - 1.5}:d=1.5,adelay=${Math.round(main * 1000)}|${Math.round(main * 1000)}[m]${vMix};${cta ? '[a][mq][v1][v2]amix=inputs=4' : '[a][m]amix=inputs=2'}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5[o]`,
    '-map', '[o]', '-ar', '48000', '-ac', '2', '-t', String(dur), path.join(__dirname, `reel${r.n}_audio.wav`)]);
  console.log('reel', r.n, r.from + '-' + r.to, dur.toFixed(1) + 's', caps.length, 'captions');
  fs.writeFileSync(path.join(__dirname, `reel${r.n}.dur`), dur.toFixed(2));
}
