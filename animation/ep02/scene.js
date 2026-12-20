// Episode 02 shots. Characters = approved ep01 poses (POSES), manager = new figure, backgrounds = flat.
const cl = x => x < 0 ? 0 : x > 1 ? 1 : x;
const sm = x => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const ob = x => { x = cl(x); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
let NOW = 0;
const talk = who => { const a = ENV[who]; if (!a) return 0; const v = a[Math.floor(NOW * 30)] || 0; return v < 0.08 ? 0 : Math.min(1, v * 1.4); };
const blink = (t, o = 0) => ((t + o) % 3.7) < 0.12;
const eyes = (t, base = 'open', o = 0) => blink(t, o) ? 'closed' : base;
const cam = (inner, z = 1, cx = 960, cy = 540) => `<g transform="translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})">${inner}</g>`;
const bubble = (x, y, txt, size = 60) => `<g transform="translate(${x} ${y})">${P('#FFFFFF', 'M-190,-80 Q-200,-150 0,-150 Q200,-150 190,-80 Q200,-10 40,-10 L-20,40 L-6,-10 Q-200,-10 -190,-80Z')}${TX(txt, 0, -62, size)}</g>`;
const KS = 2.4;
// ep01 pose: talk = squash/stretch while that voice speaks, idle breathing otherwise
function pz(key, x, y, o = {}) {
  const s = (o.s || 1) * KS, tk = o.talk || 0, br = Math.sin(NOW * 2.4 + x) * 0.008;
  const sy = s * (1 + br + tk * 0.04), sx = s * (1 - tk * 0.02) * (o.flip ? -1 : 1);
  return `<g transform="translate(${x} ${y}) rotate(${o.rot || 0}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})">${shadow(0, 2, 60)}${POSES[key]}</g>`;
}
const MGR = (o) => fig(Object.assign({ kind: 'manager', thin: 1, s: 0.95 }, o));
const prop = (x, y, svg, sc = 1, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${sc})">${svg}</g>`;
const SHADES = () => P(INK, 'M-62,-18 L-6,-18 Q-8,12 -34,14 Q-60,12 -62,-18Z M6,-18 L62,-18 Q60,12 34,14 Q8,12 6,-18Z') + L('M-6,-14 L6,-14', 6);
const GREY = ['#7E7488', '#6F7F96', '#8A7A6E'];

const SH = {
  ask(t, T) {
    let s = BG.office() + prop(1300, 1000, PROPS.chair());
    s += MGR({ x: 1300, y: 900, sit: 1, flip: 1, ra: [60, -70], la: [-20, 10], tilt: -4, face: { eyes: eyes(T, 'half'), mouth: talk('manager'), shape: 'flat', look: [-1, 0] } });
    s += prop(1260, 1000, PROPS.desk(560)) + prop(1150, 830, PROPS.folder());
    s += pz('egg_nervous', 560, 1010, { s: 1.05 });
    return cam(s, 1 + T * 0.02, 900);
  },
  cv(t, T) {
    const len = 80 + seg(T, 1.5, 6.5) * 520;
    let s = BG.flat('#F6D6C8') + pz('egg_awe', 820, 1000, { s: 1.2 }) + prop(1060, 470, PROPS.cv(len));
    if (T > 3.6) s += `<g transform="translate(1500 300) rotate(6)">${Rc('#FFFFFF', -190, -70, 380, 140, 20)}${TX('خبرة: ممتازة', 0, -12, 46)}${TX('معارف: صفر', 0, 46, 46, '#C9423A')}</g>`;
    return cam(s, 1.02);
  },
  crack(t, T) {
    let s = BG.flat('#CFE3EA') + pz(T < 1.6 ? 'egg_nervous' : 'egg_sad', 960, 1250, { s: 1.9 });
    if (T > 1.5) s += prop(830, 516, L(`M0,0 l24,40 l-18,26 l26,${30 + seg(T, 2.3, 2.6) * 60}`, 7));
    return s;
  },
  enter(t, T) {
    const x = lerp(-150, 860, seg(T, 0, 2.6)), hop = Math.abs(Math.sin(T * 6)) * 14 * (1 - seg(T, 2.4, 2.8));
    let s = BG.office() + P('#8C6B4A', 'M40,820 L40,320 L200,320 L200,820Z');
    s += pz('spr_sneak', x - 300, 1010 - hop, { s: 0.95 });
    s += pz('fal_chill', x, 1015 - hop, { s: 1.05 }) + prop(x + 130, 830 - hop, PROPS.sandwich(), 0.9, -20);
    s += pz('egg_shock', 1620, 1010, { s: 0.95, flip: 1 });
    return cam(s, 1.0 + T * 0.01);
  },
  wink(t, T) {
    let s = BG.office();
    s += pz('fal_chill', 820, 1015, { s: 1.08 }) + prop(950, 830, PROPS.sandwich(), 0.9, -20);
    s += pz('spr_plan', 560, 1010, { s: 1.05, talk: talk('spray'), rot: Math.sin(T * 3) * 2 });
    s += MGR({ x: 1500, y: 1010, flip: 1, face: { eyes: eyes(T, 'open'), look: [-1, 0], shape: 'smile' } });
    return cam(s, 1.06, 900);
  },
  throw(t, T) {
    const th = seg(T, 0.1, 0.7), greet = seg(T, 0.7, 1.1);
    let s = BG.office() + pz('egg_sad', 1770, 1010, { s: 0.9, flip: 1 });
    s += pz('fal_proud', 620, 1015, { s: 1.05 });
    s += MGR({ x: 1040, y: 1010, flip: 1, lean: -4 * greet, ra: [lerp(-150, 70, greet), lerp(20, -40, greet)], la: [lerp(-20, 70, greet), -30], face: { eyes: 'open', mouth: talk('manager'), shape: 'grin', look: [-1, 0] } });
    s += prop(lerp(1300, 1760, th), 680 - Math.sin(th * Math.PI) * 300 + th * 300, PROPS.folder(), 1, th * 400);
    return cam(s, 1.02);
  },
  title(t, T) {
    const k = ob(T / 0.6), k2 = Math.max(0, ob((T - 0.4) / 0.6));
    let s = BG.flat('#6FB25C') + `<circle cx="960" cy="520" r="${380 * k}" fill="#FFFFFF" opacity="0.18"/>`;
    s += `<g transform="translate(960 470) scale(${k})">${TX('صبارة', 0, 40, 220, '#FFF4D6', `stroke="${INK}" stroke-width="16" paint-order="stroke"`)}</g>`;
    s += `<g transform="translate(960 700) scale(${k2})">${P('#D64545', 'M-420,-60 L420,-60 L380,0 L420,60 L-420,60 L-380,0Z')}${TX('02 | واسطة خير', 0, 26, 84, '#FFFFFF')}</g>`;
    return s;
  },
  cafe1(t, T) {
    let s = BG.cafe() + prop(1180, 1010, PROPS.table()) + prop(1250, 786, PROPS.tea() + PROPS.steam(T));
    return cam(s + pz(T < 2 ? 'cac_stand' : 'cac_shrug', 760, 1010, { s: 1.05, talk: talk('narr') }), 1 + T * 0.012);
  },
  queue(t, T) {
    let q = '';
    for (let i = 0; i < 14; i++) q += i === 6 ? pz('cac_arms', 1380 - i * 150, 1010, { s: 0.9 }) : prop(1380 - i * 150, 1000, PROPS.silhouette(0.95 + (i % 3) * 0.06, GREY[i % 3], i));
    if (T > 2.4) q += prop(1380 - 11 * 150, 560, TX('واقف من 1998', 0, 0, 42));
    return BG.gov() + `<g transform="translate(${-seg(T, 0, 4.2) * 500} 0)">${q}</g>`;
  },
  call(t, T) {
    let s = BG.gov();
    for (let i = 0; i < 4; i++) s += prop(1700 - i * 420, 1000, PROPS.silhouette(1.1, GREY[0], i + 3));
    s += pz('cac_think', 980, 1010, { s: 1.25, talk: talk('cactus') * 0.6 });
    if (T > 0.8) s += prop(1030, 470, PROPS.phone(), 1.4, -15);
    if (T > 3.2) s += bubble(1400, 380, 'ألو...');
    return cam(s, 1 + T * 0.03, 980, 500);
  },
  front(t, T) {
    const stare = seg(T, 2.0, 2.6);
    let s = BG.gov();
    for (let i = 0; i < 9; i++) {
      const x = 1250 - i * 150;
      s += prop(x, 1000, PROPS.silhouette(0.95, GREY[i % 3], i));
    }
    s += pz(T > 4 ? 'cac_arms' : 'cac_point', 1500, 1010, { s: 1.0, flip: T > 4 ? 0 : 1 });
    if (T > 4.6) s += prop(1600, 560, TX('♪', 0, 0, 80));
    return cam(s, 1 + T * 0.01, 1300);
  },
  ice(t, T) {
    const m = seg(T, 0, 5.6);
    let s = BG.gov();
    for (let i = 0; i < 5; i++) s += prop(1800 - i * 150, 1000, PROPS.silhouette(1, GREY[0], i + 7));
    s += prop(560, 1020, PROPS.puddle(0.4 + m * 0.9));
    s += `<g transform="translate(560 1012) scale(${(1 + m * 0.25).toFixed(3)} ${(1 - m * 0.45).toFixed(3)})">${pz('ice_shy', 0, 0, { s: 1.1 })}</g>`;
    s += prop(700, 800 + m * 120, PROPS.ticket(), 0.9);
    for (let i = 0; i < 3; i++) { const p = (T * 0.8 + i / 3) % 1; s += `<path d="M${500 + i * 50},${560 + p * 380} q-8,14 0,20 q8,-6 0,-20z" fill="#7FC4E6" stroke="${INK}" stroke-width="3" opacity="${(1 - p).toFixed(2)}"/>`; }
    return cam(s, 1 + T * 0.02, 560, 700);
  },
  puddle(t, T) {
    return cam(BG.gov() + pz('ice_puddle', 960, 920, { s: 1.6 }) + prop(1160, 900, PROPS.ticket(), 1, Math.sin(T * 2) * 4), 1.1 + T * 0.03, 960, 880);
  },
  cafe2(t, T) {
    let s = BG.cafe() + prop(1180, 1010, PROPS.table());
    if (T < 2.2) s += prop(1250, 786, PROPS.tea());
    return cam(s + pz(T < 2.2 ? 'cac_shrug' : 'cac_sip', 880, 1010, { s: 1.1, talk: talk('narr') }), 1.04 + T * 0.01, 900);
  },
  pc(t, T) {
    let s = BG.office(1) + prop(1000, 1000, PROPS.desk(560)) + prop(1120, 830, PROPS.pc(false));
    s += pz(T < 2 ? 'fal_chill' : 'fal_shock', 700, 1015, { s: 1.05 });
    if (T > 0.8) s += prop(1120, 660, PROPS.smoke(T));
    if (T > 1.6) s += prop(700, 330, TX('?', 0, 0, 120));
    return cam(s, 1 + T * 0.01);
  },
  boss(t, T) {
    let s = BG.office(1) + prop(700, 1000, PROPS.desk(560)) + prop(820, 830, PROPS.pc(false)) + prop(820, 660, PROPS.smoke(T));
    s += pz('fal_sad', 520, 1015, { s: 0.9 });
    s += MGR({ x: 1180, y: 1010, flip: 1, ra: [-160, -30], la: [-160, -30], face: { eyes: 'closed', shape: 'frown' } });
    s += pz('spr_sneak', lerp(1500, 2000, seg(T, 0.2, 4.4)), 1005 - Math.abs(Math.sin(T * 7.5)) * 14, { s: 0.9 });
    return cam(s, 1.02);
  },
  trash(t, T) {
    const pull = seg(T, 0.6, 1.6);
    let s = BG.office(1) + prop(1100, 1000, PROPS.trash());
    s += MGR({ x: 900, y: 1010, lean: 20 - pull * 14, ra: [lerp(-10, -120, pull), lerp(-20, -30, pull)], hand: { r: pull > 0.3 ? PROPS.folder() : '' }, face: { eyes: 'half', shape: 'flat', look: [1, 0.6] } });
    if (pull > 0.7) for (let i = 0; i < 3; i++) s += `<path d="M${1000 + i * 30},${520 + (T - 1.6) * 200 + i * 20} l12,-8 l6,12z" fill="#FFF6E4" stroke="${INK}" stroke-width="3"/>`;
    return cam(s, 1.04, 1000);
  },
  eggwork(t, T) {
    const cup = seg(T, 0.4, 1.6);
    let s = BG.office(1) + prop(1000, 1000, PROPS.desk(560)) + prop(1120, 830, PROPS.pc(true));
    s += pz(T < 2.4 ? 'egg_awe' : 'egg_jump', 720, 1010, { s: 1.05 });
    s += MGR({ x: lerp(1900, 1480, cup), y: 1010, flip: 1, ra: [-90, -10], hand: { r: PROPS.coffee() + PROPS.steam(T) }, face: { eyes: 'open', shape: 'grin', look: [-1, 0] } });
    return cam(s, 1.02);
  },
  cafe3(t, T) {
    let s = BG.cafe() + prop(1180, 1010, PROPS.table()) + prop(1250, 786, PROPS.tea() + PROPS.steam(T));
    return cam(s + pz(T < 2.5 ? 'cac_stand' : 'cac_point', 760, 1010, { s: 1.15, talk: talk('narr') }), 1.05 + T * 0.012, 900);
  },
  whisper(t, T) {
    const up = seg(T, 0, 0.4), cover = seg(T, 2.0, 2.3);
    let s = BG.cafe() + pz('spr_whisper', 1420, 1180 - up * 150, { s: 1.0, flip: 1, talk: talk('spray') });
    s += prop(1180, 1010, PROPS.table()) + pz(cover > 0.5 ? 'cac_sip' : 'cac_stand', 800, 1010, { s: 1.1 });
    if (cover > 0.5) s += prop(1380, 1180 - up * 150 - 330, E('#F07E74', 0, 0, 60, 40));
    return cam(s, 1.05, 1000);
  },
  end(t, T) {
    const k = ob(T / 0.6);
    let s = BG.flat('#6FB25C');
    s += `<g transform="translate(560 ${480 + (1 - k) * 300})">${Rc('#FFFFFF', -340, -200, 680, 382, 18, 'opacity="0.25"')}${TX('الحلقة الجاية', 0, -240, 64, '#FFF4D6', `stroke="${INK}" stroke-width="10" paint-order="stroke"`)}</g>`;
    s += `<g transform="translate(1400 ${480 + (1 - k) * 300})"><circle r="170" fill="#FFFFFF" opacity="0.25" stroke="${INK}" stroke-width="6"/>${TX('تابعنا', 0, -210, 64, '#FFF4D6', `stroke="${INK}" stroke-width="10" paint-order="stroke"`)}</g>`;
    return s + pz('cac_stand', 960, 1070, { s: 0.75, talk: talk('narr') });
  },
};

function render(t) {
  NOW = t;
  let i = 0; while (i + 1 < SHOTS.length && SHOTS[i + 1][0] <= t) i++;
  const [st, id] = SHOTS[i], T = t - st;
  let s = SH[id](t, T);
  const fade = Math.min(cl(T / 0.12), cl(((i + 1 < SHOTS.length ? SHOTS[i + 1][0] : DUR) - t) / 0.12));
  if (fade < 1) s += `<rect width="1920" height="1080" fill="#000" opacity="${((1 - fade) * 0.5).toFixed(2)}"/>`;
  document.getElementById('v').innerHTML = s;
}
