// Builds shorts/reelN.html (one per type) from ep04.html (one per step: the step + its notebook page), and reelN_audio.wav from ep04_final_audio.wav. Usage: node shorts/make_reels.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const D = path.join(__dirname, '..'), T = require(path.join(D, 'timeline.js'));
const C = id => T.CLIPS.find(c => c.id === id), END = id => C(id).at + C(id).b - C(id).a;
const R = [ // seg: [first line, last line] of the step, then the notebook page line; colours: ep03 reels were blue x3 + purple x1, so ep04 1-2 stay purple, 3-4 start teal
  { n: 1, segs: [['s1', 's5'], ['k1', 'k1']], hook: ['اتقالك تعبك هيتردّلك؟', 'وطلعت محتاج خبرة ٥ سنين!'], q: ['إنت اتقالك إيه', 'وإنت صغير؟'], cx: 320, bg: ['#6A3459', '#874A75'] },
  { n: 2, segs: [['w1', 'w4'], ['k2', 'k2']], hook: ['لما حد يسألك بتشتغل إيه...', 'بتقول حاجات على النت؟'], q: ['إنت بتشتغل', 'كام شغلانة؟'], cx: 320, bg: ['#6A3459', '#874A75'] },
  { n: 3, segs: [['a1', 'a5'], ['k3', 'k3']], hook: ['أبوك اشترى شقته', 'من مرتب سنتين؟'], q: ['هتجيب الشقة', 'وإنت عندك كام سنة؟'], cx: 320, bg: ['#1F6B6B', '#2E8A8A'] },
  { n: 4, segs: [['m1', 'm4'], ['k4', 'k4']], hook: ['مش هنفرح بيك بقى؟', 'كل عزومة نفس السؤال!'], q: ['كام مرة اتسألت', 'السؤال ده؟'], cx: 320, bg: ['#1F6B6B', '#2E8A8A'] },
];
const chunks = (text, a, b) => { // split long lines into caption pieces of up to ~24 letters, timed by length
  const w = text.split(/\s+/), out = []; let cur = '';
  for (const x of w) { if ((cur + ' ' + x).trim().length > 24 && cur) { out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); }
  if (cur) out.push(cur);
  const tot = out.reduce((s, c) => s + c.length, 0); let t = a; return out.map(c => { const d = (b - a) * c.length / tot, r = [+t.toFixed(2), +(t + d).toFixed(2), c]; t += d; return r; });
};
const base = fs.readFileSync(path.join(D, 'ep04.html'), 'utf8').replace('function render(t) {\n  NOW = t;\n  let i = 0;', 'function render0(t) {\n  NOW = t;\n  let i = 0;');
if (!base.includes('function render0')) throw new Error('render not found');
const reelJs = fs.readFileSync(path.join(__dirname, 'reel.js'), 'utf8');
const M = f => path.join(D, '..', '..', 'music', f);
// spoken ending (Sabbara's voice, voices/ep04/reels_end_take.wav): line 1 over the comment question, line 2 over the subscribe card
const CTA = ['reels_end_take.wav', 'cta_take.wav'].map(f => path.join(D, '..', '..', 'voices', 'ep04', f)).find(f => fs.existsSync(f)) || ''; let cta = null;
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
const ONLY = process.argv[2] ? process.argv[2].split(',').map(Number) : null;
for (const r of R) {
  if (ONLY && !ONLY.includes(r.n)) continue;
  const segs = r.segs.map(([a, b], i) => [C(a).at - (i ? 0.3 : 0.55), END(b) + (i ? 0.5 : 0.6), a, b]);
  let off = 0; const caps = [], S = [];
  for (const [s0, s1, a, b] of segs) {
    const ids = T.CLIPS.slice(T.CLIPS.indexOf(C(a)), T.CLIPS.indexOf(C(b)) + 1);
    ids.forEach(c => caps.push(...chunks(c.text, c.at - s0 + off, c.at + c.b - c.a - s0 + off)));
    S.push([+s0.toFixed(3), +s1.toFixed(3), +off.toFixed(3)]); off += s1 - s0;
  }
  const t0 = 0, t1 = off;
const REEL = { t0, t1, segs: S, hook: r.hook, caps, q: r.q, cx: r.cx, cw: 1280, rq: cta ? +cta.rq.toFixed(2) : 3.4, rc: cta ? +cta.rc.toFixed(2) : 5.6, ctaEnv: cta ? cta.env : [], bg: r.bg };
  const html = base.replace('\nif(!location.search', `\nconst REEL=${JSON.stringify(REEL)};\n${reelJs}\nif(!location.search`).replace('render(((performance.now()-t0)/1000)%DUR)', 'render(((performance.now()-t0)/1000)%RDUR)');
  fs.writeFileSync(path.join(__dirname, `reel${r.n}.html`), html);
  const main = t1 - t0, RQ = REEL.rq, tail = REEL.rq + REEL.rc, dur = main + tail;
  const vIn = cta ? ['-i', cta.l1, '-i', cta.l2] : [];
  const vMix = cta ? `;[2]adelay=${Math.round((main + 0.25) * 1000)}|${Math.round((main + 0.25) * 1000)},volume=1.6[v1];[3]adelay=${Math.round((main + RQ + cta.off) * 1000)}|${Math.round((main + RQ + cta.off) * 1000)},volume=1.6[v2];[m]volume=0.6[mq]` : '';
  const segAudio = path.join(__dirname, `seg${r.n}.wav`);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', path.join(D, 'ep04_final_audio.wav'), '-filter_complex', S.map(([a, b], i) => `[0]atrim=${a}:${b},asetpts=N/SR/TB,afade=t=in:d=0.06,afade=t=out:st=${(b - a - 0.08).toFixed(3)}:d=0.08[s${i}]`).join(';') + ';' + S.map((_, i) => `[s${i}]`).join('') + `concat=n=${S.length}:v=0:a=1`, segAudio]);
  execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', segAudio, '-ss', '30', '-i', M('mixkit-minimalist-jazz-651.mp3'), ...vIn,
    '-filter_complex', `[0]afade=t=in:d=0.08,apad=whole_dur=${dur}[a];[1]atrim=duration=${tail + 0.5},asetpts=N/SR/TB,aresample=48000,aformat=channel_layouts=stereo,volume=0.45,afade=t=in:d=0.4,afade=t=out:st=${tail - 1.5}:d=1.5,adelay=${Math.round(main * 1000)}|${Math.round(main * 1000)}[m]${vMix};${cta ? '[a][mq][v1][v2]amix=inputs=4' : '[a][m]amix=inputs=2'}:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5[o]`,
    '-map', '[o]', '-ar', '48000', '-ac', '2', '-t', String(dur), path.join(__dirname, `reel${r.n}_audio.wav`)]);
  console.log('reel', r.n, r.segs.map(s => s.join('-')).join('+'), dur.toFixed(1) + 's', caps.length, 'captions');
  fs.writeFileSync(path.join(__dirname, `reel${r.n}.dur`), dur.toFixed(2));
}
