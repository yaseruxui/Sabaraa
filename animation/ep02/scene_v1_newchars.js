// Episode 02 shots. Globals from art.js / timeline.js / ENV.
const cl = x => x < 0 ? 0 : x > 1 ? 1 : x;
const sm = x => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const ob = x => { x = cl(x); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
let NOW = 0;
const talk = (who) => { const a = ENV[who]; if (!a) return 0; const v = a[Math.floor(NOW * 30)] || 0; return v < 0.08 ? 0 : Math.min(1, v * 1.4); };
const blink = (t, o = 0) => ((t + o) % 3.7) < 0.12;
const eyes = (t, base = 'open', o = 0) => blink(t, o) ? 'closed' : base;
const cam = (inner, z = 1, cx = 960, cy = 540) => `<g transform="translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})">${inner}</g>`;
const bubble = (x, y, txt, size = 64) => `<g transform="translate(${x} ${y})">${P('#FFFFFF', 'M-190,-80 Q-200,-150 0,-150 Q200,-150 190,-80 Q200,-10 40,-10 L-20,40 L-6,-10 Q-200,-10 -190,-80Z')}${T(txt, 0, -62, size)}</g>`;
const NARR = t => talk('narr', t);

const SH = {
  ask(t, T) { // manager at desk asks the egg
    const m = talk('manager', T);
    let s = BG.office();
    s += `<g transform="translate(1300 1000)">${PROPS.chair()}</g>`;
    s += fig({ kind: 'manager', x: 1300, y: 900, s: 1, sit: 1, flip: 1, ra: [60, -70], la: [-20, 10], tilt: -4, face: { eyes: eyes(T, 'half'), mouth: m, shape: 'flat', look: [-1, 0] } });
    s += `<g transform="translate(1260 1000)">${PROPS.desk(560)}</g><g transform="translate(1150 830)">${PROPS.folder()}</g>`;
    s += fig({ kind: 'egg', x: 520, y: 1010, s: 1.05, la: [-8, 20], ra: [10, -30], face: { eyes: 'wide', look: [1, 0], shape: 'wavy' } });
    return cam(s, 1 + T * 0.02, 900);
  },
  cv(t, T) {
    const n = NARR(T), len = 80 + seg(T, 1.5, 6.5) * 420;
    let s = BG.flat('#F6D6C8');
    s += `<g transform="translate(960 620)">${PROPS.cv(len)}</g>`;
    s += fig({ kind: 'egg', x: 960, y: 1060, s: 1.1, la: [130, 10], ra: [-130, -10], hand: {}, face: { eyes: eyes(T, 'open'), look: [0, 1], shape: 'smile', crack: 0.2 } });
    s += `<g transform="translate(960 620)">${Rc('#F3EEE2', -78, -16, 156, 24, 10)}</g>`;
    if (T > 3.6) s += `<g transform="translate(1460 300) rotate(6)">${Rc('#FFFFFF', -170, -60, 340, 120, 20)}${TX('خبرة: ممتازة', 0, -6, 46)}${TX('علاقات: صفر', 0, 44, 46, '#C9423A')}</g>`;
    return cam(s, 1.02);
  },
  crack(t, T) {
    const c = 0.2 + seg(T, 1.6, 1.8) * 0.4 + seg(T, 2.4, 2.6) * 0.5;
    let s = BG.flat('#CFE3EA');
    s += fig({ kind: 'egg', x: 960, y: 1500, s: 1.9, la: [-6, 10], ra: [6, -10], face: { eyes: T > 1.6 ? 'sad' : 'open', look: [0, 0], shape: 'frown', crack: c } });
    return s;
  },
  enter(t, T) {
    const k = seg(T, 0, 2.6), x = lerp(-200, 900, k), w = walk(T * 1.6, 1 - seg(T, 2.4, 2.8));
    let s = BG.office();
    s += P('#8C6B4A', 'M40,820 L40,320 L200,320 L200,820Z');
    s += fig(Object.assign({ kind: 'spray', x: x - 260, y: 1010, s: 0.95, face: { eyes: 'smug', shape: 'smile' } }, walk(T * 1.6 + .3, 1 - seg(T, 2.4, 2.8))));
    s += fig(Object.assign({ kind: 'falafel', x, y: 1020, s: 1.05, face: { shades: 1, mouth: (Math.sin(T * 9) > 0.3 ? 0.4 : 0), shape: 'grin' } }, w, { ra: [-110, -40], hand: { r: `<g transform="rotate(30)">${PROPS.sandwich()}</g>` } }));
    s += fig({ kind: 'egg', x: 1600, y: 1010, s: 0.95, flip: 1, face: { eyes: 'wide', look: [1, 0], shape: 'o', crack: 0.6 } });
    return cam(s, 1.0 + T * 0.01);
  },
  wink(t, T) {
    const m = talk('spray', T);
    let s = BG.office();
    s += fig({ kind: 'falafel', x: 760, y: 1020, s: 1.1, ra: [-110, -40], hand: { r: `<g transform="rotate(30)">${PROPS.sandwich()}</g>` }, face: { shades: 1, shape: 'grin' } });
    s += fig({ kind: 'spray', x: 560, y: 1010, s: 1.05, ra: [-70, -50], la: [-10, 30], tilt: 6, face: { eyes: (T % 1.6 < 0.5) ? 'smug' : 'half', mouth: m, shape: 'smile', look: [1, 0] } });
    s += fig({ kind: 'manager', x: 1500, y: 1010, s: 1.05, flip: 1, face: { eyes: eyes(T, 'open'), look: [-1, 0], shape: 'smile' } });
    return cam(s, 1.06, 900);
  },
  throw(t, T) {
    const m = talk('manager', T), th = seg(T, 0.1, 0.7);
    let s = BG.office();
    // file flies over the shoulder
    const fx = lerp(1350, 1780, th), fy = 700 - Math.sin(th * Math.PI) * 300 + th * 280;
    s += fig({ kind: 'egg', x: 1760, y: 1010, s: 0.9, flip: 1, face: { eyes: 'sad', shape: 'frown', crack: 0.9, look: [-1, 0] } });
    s += fig({ kind: 'falafel', x: 620, y: 1020, s: 1.05, face: { shades: 1, shape: 'grin' } });
    const greet = seg(T, 0.7, 1.1);
    s += fig({ kind: 'manager', x: 1040, y: 1010, s: 1.08, flip: 1, lean: -4 * greet, ra: [lerp(-150, 70, greet), lerp(20, -40, greet)], la: [lerp(-20, 70, greet), -30], face: { eyes: 'open', mouth: m, shape: 'grin', look: [-1, 0] } });
    s += `<g transform="translate(${fx} ${fy}) rotate(${th * 400})">${PROPS.folder()}</g>`;
    return cam(s, 1.02);
  },
  title(t, T) {
    const k = ob(T / 0.6), k2 = ob((T - 0.4) / 0.6);
    let s = BG.flat('#6FB25C') + `<circle cx="960" cy="520" r="${380 * k}" fill="#FFFFFF" opacity="0.18"/>`;
    s += `<g transform="translate(960 470) scale(${k})">${TX('صبارة', 0, 40, 220, '#FFF4D6', `stroke="${INK}" stroke-width="16" paint-order="stroke"`)}</g>`;
    s += `<g transform="translate(960 700) scale(${k2})">${P('#D64545', 'M-420,-60 L420,-60 L380,0 L420,60 L-420,60 L-380,0Z')}${TX('02 | واسطة خير', 0, 26, 84, '#FFFFFF')}</g>`;
    return s;
  },
  cafe1(t, T) {
    const n = NARR(T);
    let s = BG.cafe();
    s += `<g transform="translate(1180 1010)">${PROPS.table()}</g><g transform="translate(1250 786)">${PROPS.tea()}${PROPS.steam(T)}</g>`;
    s += fig({ kind: 'cactus', x: 760, y: 1010, s: 1.05, ra: [-40, -60], la: [-30, 40], face: { eyes: eyes(T, 'half'), mouth: n, shape: 'smile', look: [0.3, 0] } });
    return cam(s, 1 + T * 0.012);
  },
  queue(t, T) {
    let s = BG.gov();
    const px = -seg(T, 0, 4.2) * 500;
    let q = '';
    for (let i = 0; i < 14; i++) q += `<g transform="translate(${1380 - i * 150} 1000)">${PROPS.silhouette(0.95 + (i % 3) * 0.06, ['#7E7488', '#6F7F96', '#8A7A6E'][i % 3])}</g>`;
    q += fig({ kind: 'cactus', x: 1380 - 6 * 150, y: 1010, s: 0.95, flip: 1, face: { eyes: eyes(T, 'half'), shape: 'flat', look: [-1, 0] } });
    if (T > 2.4) q += `<g transform="translate(${1380 - 11 * 150} 560)">${TX('...قاعد من 1998', 0, 0, 42)}</g>`;
    s += `<g transform="translate(${px} 0)">${q}</g>`;
    return s;
  },
  call(t, T) {
    const c = talk('cactus', T), ph = seg(T, 0.8, 1.4);
    let s = BG.gov();
    for (let i = 0; i < 4; i++) s += `<g transform="translate(${1700 - i * 420} 1000)">${PROPS.silhouette(1.1, '#7E7488')}</g>`;
    s += fig({ kind: 'cactus', x: 980, y: 1010, s: 1.25, ra: [lerp(10, -150, ph), lerp(-10, -20, ph)], hand: { r: ph > 0.5 ? PROPS.phone() : '' }, face: { eyes: T > 3 ? 'smug' : eyes(T, 'half'), mouth: c * 0.6, shape: 'smile', look: [1, -0.3] } });
    if (T > 3.2) s += bubble(1380, 380, 'ألو...', 60);
    return cam(s, 1 + T * 0.03, 980, 500);
  },
  front(t, T) {
    const n = NARR(T), stare = seg(T, 2.0, 2.6);
    let s = BG.gov();
    let q = '';
    for (let i = 0; i < 9; i++) {
      const x = 1250 - i * 150;
      q += `<g transform="translate(${x} 1000)">${PROPS.silhouette(0.95, ['#7E7488', '#6F7F96', '#8A7A6E'][i % 3])}</g>`;
      if (stare > 0) q += `<g transform="translate(${x + 18 * stare} ${660})"><circle cx="-14" cy="0" r="9" fill="#FFF"/><circle cx="14" cy="0" r="9" fill="#FFF"/><circle cx="-12" cy="0" r="4" fill="${INK}"/><circle cx="16" cy="0" r="4" fill="${INK}"/></g>`;
    }
    s += q;
    s += fig({ kind: 'cactus', x: 1460, y: 1010, s: 1.0, ra: [-70, -10], la: [-20, 20], hand: { r: `<g transform="rotate(-20)">${L('M0,0 l40,-30', 8)}</g>` }, face: { eyes: T > 4 ? 'closed' : 'half', shape: T > 4 ? 'wavy' : 'smile', look: [1, 0] } });
    if (T > 4.6) s += `<g transform="translate(1460 520)">${TX('🎵', 0, 0, 60)}</g>`;
    return cam(s, 1 + T * 0.01, 1300);
  },
  ice(t, T) {
    const m = seg(T, 0, 5.6) * 0.8;
    let s = BG.gov();
    for (let i = 0; i < 5; i++) s += `<g transform="translate(${1800 - i * 150} 1000)">${PROPS.silhouette(1, '#7E7488')}</g>`;
    s += `<g transform="translate(560 1020)">${PROPS.puddle(0.4 + m * 0.8)}</g>`;
    s += fig({ kind: 'ice', x: 560, y: 1010 + m * 60, s: 1.1 - m * 0.15, ra: [-40, -70], hand: { r: PROPS.ticket() }, lean: m * 4, face: { eyes: eyes(T, 'sad'), shape: 'frown', melt: m, look: [1, -0.2] } });
    for (let i = 0; i < 3; i++) { const p = (T * 0.8 + i / 3) % 1; s += `<path d="M${520 + i * 40},${560 + p * 380} q-8,14 0,20 q8,-6 0,-20z" fill="#7FC4E6" stroke="${INK}" stroke-width="3" opacity="${1 - p}"/>`; }
    return cam(s, 1 + T * 0.02, 560, 700);
  },
  puddle(t, T) {
    let s = BG.gov();
    s += `<g transform="translate(960 900)">${PROPS.puddle(1.3)}</g><g transform="translate(980 880) rotate(${Math.sin(T * 2) * 4})">${PROPS.ticket()}</g>`;
    return cam(s, 1.1 + T * 0.03, 960, 880);
  },
  cafe2(t, T) {
    const n = NARR(T), sip = seg(T, 3.8, 4.3) * (1 - seg(T, 5.2, 5.6));
    let s = BG.cafe();
    s += `<g transform="translate(1180 1010)">${PROPS.table()}</g>`;
    if (sip < 0.5) s += `<g transform="translate(1250 786)">${PROPS.tea()}</g>`;
    s += fig({ kind: 'cactus', x: 900, y: 1010, s: 1.1, ra: sip > 0.5 ? [-150, -40] : [-40, -60], la: [-20, 30], tilt: -4, hand: { r: sip > 0.5 ? PROPS.tea() : '' }, face: { eyes: T < 2 ? 'sad' : eyes(T, 'half'), mouth: n, shape: 'flat', blush: 1, look: [-0.5, 0.4] } });
    return cam(s, 1.04 + T * 0.01, 900);
  },
  pc(t, T) {
    const n = NARR(T);
    let s = BG.office(1);
    s += `<g transform="translate(900 1000)">${PROPS.chair()}</g>`;
    s += fig({ kind: 'falafel', x: 900, y: 900, s: 1, sit: 1, ra: [-80 + Math.sin(T * 8) * 20, -40], la: [-150, -20], face: { eyes: 'wide', shape: 'o', look: [1, 0] } });
    s += `<g transform="translate(1000 1000)">${PROPS.desk(560)}</g><g transform="translate(1120 830)">${PROPS.pc(false)}</g>`;
    if (T > 0.8) s += `<g transform="translate(1120 660)">${PROPS.smoke(T)}</g>`;
    if (T > 1.6) s += `<g transform="translate(860 360)">${TX('?', 0, 0, 120)}</g>`;
    return cam(s, 1 + T * 0.01);
  },
  boss(t, T) {
    const sneak = seg(T, 0.2, 4.4);
    let s = BG.office(1);
    s += `<g transform="translate(700 1000)">${PROPS.desk(560)}</g><g transform="translate(820 830)">${PROPS.pc(false)}</g><g transform="translate(820 660)">${PROPS.smoke(T)}</g>`;
    s += fig({ kind: 'falafel', x: 560, y: 1020, s: 0.9, la: [-150, -30], ra: [150, 30], face: { eyes: 'wide', shape: 'o' } });
    s += fig({ kind: 'manager', x: 1180, y: 1010, s: 1.05, flip: 1, ra: [-160, -30], la: [-160, -30], face: { eyes: 'closed', shape: 'frown' } });
    s += fig(Object.assign({ kind: 'spray', x: lerp(1500, 1980, sneak), y: 1000, s: 0.9, face: { eyes: 'smug', shape: 'smile', look: [-1, 0] } }, walk(T * 1.2, 0.5), { ra: [-60, -90], la: [-40, 80], bob: -Math.abs(Math.sin(T * 7.5)) * 18 }));
    return cam(s, 1.02);
  },
  trash(t, T) {
    const pull = seg(T, 0.6, 1.6);
    let s = BG.office(1);
    s += `<g transform="translate(1100 1000)">${PROPS.trash()}</g>`;
    s += fig({ kind: 'manager', x: 900, y: 1010, s: 1.05, lean: 20 - pull * 14, ra: [lerp(-10, -120, pull), lerp(-20, -30, pull)], hand: { r: pull > 0.3 ? PROPS.folder() : '' }, face: { eyes: 'half', shape: 'flat', look: [1, 0.6] } });
    if (pull > 0.7) for (let i = 0; i < 3; i++) s += `<path d="M${1000 + i * 30},${520 + (T - 1.6) * 200 + i * 20} l12,-8 l6,12z" fill="#FFF6E4" stroke="${INK}" stroke-width="3"/>`;
    return cam(s, 1.04, 1000);
  },
  eggwork(t, T) {
    const n = NARR(T), cup = seg(T, 0.4, 1.6);
    let s = BG.office(1);
    s += `<g transform="translate(900 1000)">${PROPS.chair()}</g>`;
    s += fig({ kind: 'egg', x: 900, y: 900, s: 1, sit: 1, ra: [-80 + Math.sin(T * 22) * 8, -40], la: [-80 + Math.cos(T * 22) * 8, -40], face: { eyes: eyes(T, 'open'), shape: 'smile', bandaid: 1, look: [1, 0] } });
    s += `<g transform="translate(1000 1000)">${PROPS.desk(560)}</g><g transform="translate(1120 830)">${PROPS.pc(true)}</g>`;
    s += fig({ kind: 'manager', x: lerp(1900, 1480, cup), y: 1010, s: 1.0, flip: 1, ra: [-90, -10], hand: { r: PROPS.coffee() + PROPS.steam(T) }, face: { eyes: 'open', shape: 'grin', look: [-1, 0] } });
    if (T > 2) s += `<g transform="translate(700 300)">${TX('★', 0, 0, 90, '#FFD23F', `stroke="${INK}" stroke-width="6" paint-order="stroke"`)}</g>`;
    return cam(s, 1.02);
  },
  cafe3(t, T) {
    const n = NARR(T);
    let s = BG.cafe();
    s += `<g transform="translate(1180 1010)">${PROPS.table()}</g><g transform="translate(1250 786)">${PROPS.tea()}${PROPS.steam(T)}</g>`;
    s += fig({ kind: 'cactus', x: 800, y: 1010, s: 1.15, ra: [-60, -70], la: [-20, 30], face: { eyes: eyes(T, 'open'), mouth: n, shape: 'smile', look: [0, 0] } });
    return cam(s, 1.05 + T * 0.012, 900);
  },
  whisper(t, T) {
    const m = talk('spray', T), up = seg(T, 0, 0.4), cover = seg(T, 2.0, 2.3);
    let s = BG.cafe();
    s += fig({ kind: 'spray', x: 1300, y: 1180 - up * 170, s: 1.0, flip: 1, face: { eyes: cover > 0.5 ? 'wide' : 'smug', mouth: m, shape: 'smile', look: [-1, 0] } });
    s += `<g transform="translate(1180 1010)">${PROPS.table()}</g>`;
    const sip = seg(T, 2.4, 2.8);
    if (sip < 0.5) s += `<g transform="translate(1250 786)">${PROPS.tea()}</g>`;
    s += fig({ kind: 'cactus', x: 800, y: 1010, s: 1.1, ra: [lerp(-40, -100, cover), lerp(-60, -10, cover)], la: sip > 0.5 ? [150, 40] : [-20, 30], hand: { l: sip > 0.5 ? PROPS.tea() : '' }, face: { eyes: cover > 0.5 ? 'closed' : 'half', shape: 'smile', look: [-1, 0] } });
    if (cover > 0.5) s += `<g transform="translate(1238 ${1180 - up * 170 - 240})">${E('#F07E74', 0, 0, 70, 46)}</g>`;
    return cam(s, 1.05, 1000);
  },
  end(t, T) {
    const n = NARR(T), k = ob(T / 0.6);
    let s = BG.flat('#6FB25C');
    s += `<g transform="translate(560 ${480 + (1 - k) * 300})">${Rc('#FFFFFF', -340, -200, 680, 382, 18, 'opacity="0.25"')}${TX('الحلقة الجاية', 0, -240, 64, '#FFF4D6', `stroke="${INK}" stroke-width="10" paint-order="stroke"`)}</g>`;
    s += `<g transform="translate(1400 ${480 + (1 - k) * 300})"><circle r="170" fill="#FFFFFF" opacity="0.25" stroke="${INK}" stroke-width="6"/>${TX('تابعنا', 0, -210, 64, '#FFF4D6', `stroke="${INK}" stroke-width="10" paint-order="stroke"`)}</g>`;
    s += fig({ kind: 'cactus', x: 960, y: 1080, s: 0.75, ra: [-60 + Math.sin(T * 3) * 15, -60], face: { eyes: eyes(T, 'open'), mouth: n, shape: 'smile' } });
    return s;
  },
};

function render(t) {
  NOW = t;
  let i = 0; while (i + 1 < SHOTS.length && SHOTS[i + 1][0] <= t) i++;
  const [st, id] = SHOTS[i], T = t - st;
  let s = SH[id](t, T);
  const fade = Math.min(cl(T / 0.12), cl(((i + 1 < SHOTS.length ? SHOTS[i + 1][0] : DUR) - t) / 0.12));
  if (fade < 1) s += `<rect width="1920" height="1080" fill="#000" opacity="${(1 - fade) * 0.5}"/>`;
  document.getElementById('v').innerHTML = s;
}
// talk() for every shot uses episode time
const _talk = talk;
