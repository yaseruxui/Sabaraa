// Episode 03 kit: timing helpers, camera, props from props/ep03, rooms (living room, kitchen, under the sink), cards, phone.
let NOW = 0;
const cl = x => x < 0 ? 0 : x > 1 ? 1 : x;
const sm = x => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t, a, b) => sm((t - a) / (b - a));
const lin = (t, a, b) => cl((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const ob = x => { x = cl(x); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const f2 = n => (+n).toFixed(2);
// line timing by id
const AT = id => CLIPS[CI[id]].at, END = id => { const c = CLIPS[CI[id]]; return c.at + c.b - c.a; };
const IN = (t, id) => t >= AT(id) && t < END(id);
// mouth: real envelope from audio.js, or a made-up talking pattern while a line plays (preview before the voice exists)
const talk = (who = 'narr') => {
  const a = ENV[who];
  if (a) { const v = a[Math.floor(NOW * 30)] || 0; return v < 0.06 ? 0 : Math.min(1, v * 1.5); }
  for (const c of CLIPS) if (NOW >= c.at && NOW < c.at + c.b - c.a - 0.08) { const v = Math.abs(Math.sin(NOW * 10.5)) * 0.75 + 0.25 * Math.sin(NOW * 27); return v < 0.12 ? 0 : Math.min(1, v); }
  return 0;
};
const TXa = (txt, x, y, size, fill = INK, sw = 0, stroke = INK) => TX(txt, x, y, size, fill, sw ? `stroke="${stroke}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round"` : '');
const camAt = (inner, cx, cy, z, rot = 0) => `<g transform="translate(960 540) rotate(${f2(rot)}) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})">${inner}</g>`;
const shake = (t, a, d, amp) => (t > a && t < a + d) ? Math.sin(t * 90) * amp * (1 - (t - a) / d) : 0;
const G = (x, y, s, inner, rot = 0, op = 1) => `<g transform="translate(${f2(x)} ${f2(y)}) rotate(${f2(rot)}) scale(${(+s).toFixed(3)})"${op < 1 ? ` opacity="${f2(op)}"` : ''}>${inner}</g>`;
const PROP = (id, x, y, s = 1, rot = 0, op = 1) => op <= 0 ? '' : G(x, y, s, `<use href="#${id}"/>`, rot, op);
const POP = (k) => ob(k); // overshoot scale-in
const FLASH = (t, a, d = 0.25, col = '#FFFFFF', mx = 0.8) => (t > a && t < a + d) ? `<rect width="1920" height="1080" fill="${col}" opacity="${f2(mx * (1 - (t - a) / d))}"/>` : '';
const DIM = (a) => `<rect x="-3000" y="-3000" width="8000" height="8000" fill="#0B1024" opacity="${f2(a)}"/>`;

// ---------- small props drawn in the v2 flat style (INK, LW) ----------
// falafel sunglasses (head-local coords)
const SHADES = `<path d="M-23,-196 H23 V-192 Q21,-180 12,-180 Q3,-180 2,-190 H-2 Q-3,-180 -12,-180 Q-21,-180 -23,-192Z" fill="#1E1E24" stroke="#2A1810" stroke-width="1.6"/><path d="M-18,-192 l5,-2 M7,-192 l5,-2" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>`;
// cactus head-local: eyes ≈ y -176, x ±10
const C_SHADES = (dy = 0) => `<g transform="translate(1 ${dy})"><path d="M-24,-184 H26 V-180 Q24,-168 14,-168 Q4,-168 3,-178 H-1 Q-2,-168 -12,-168 Q-22,-168 -24,-180Z" fill="#1E1E24" stroke="#2A1810" stroke-width="1.6"/><path d="M-19,-180 l5,-2 M8,-180 l5,-2" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/></g>`;
const C_SPECS = `<g fill="none" stroke="#2A1810" stroke-width="1.7"><circle cx="-10" cy="-176" r="8.5" fill="#FFFFFF" fill-opacity="0.18"/><circle cx="12" cy="-176" r="8.5" fill="#FFFFFF" fill-opacity="0.18"/><path d="M-1.5,-177 Q1,-179 3.5,-177 M-18.5,-177 L-24,-180 M20.5,-177 L26,-180"/></g>`;
const SWEAT = (x, y, t, n = 3, k = 1) => { let s = ''; for (let i = 0; i < n; i++) { const p = (t * 1.4 + i / n) % 1; s += `<path d="M${x + (i - 1) * 46 * k},${y + p * 90 * k} q${-10 * k},${18 * k} 0,${26 * k} q${10 * k},${-8 * k} 0,${-26 * k}z" fill="#9AD8F0" stroke="${INK}" stroke-width="${4 * k}" opacity="${f2(1 - p)}"/>`; } return s; };
const ZZZ = (x, y, t) => [0, 1, 2].map(i => { const p = (t * 0.5 + i / 3) % 1; return TXa('z', x + p * 80 + i * 6, y - p * 140, 40 + p * 40, '#FFFFFF', 8, INK).replace('<text', `<text opacity="${f2(1 - p)}"`); }).join('');
const PEN = () => P('#F2B84B', 'M-6,-60 L6,-60 L6,10 L0,24 L-6,10Z') + P('#FFE3B0', 'M-6,10 L6,10 L0,24Z');
const PILLOW = () => `<g>${P('#F4F1EA', 'M-60,-34 Q0,-48 60,-34 Q70,0 60,34 Q0,48 -60,34 Q-70,0 -60,-34Z')}${L('M-40,-20 q40,10 80,0', 4, '#D9D2C2')}</g>`;
const BOOK = (open = 0, col = '#C8433A') => open ? `<g>${P('#FFFFFF', 'M0,-40 Q-40,-50 -80,-40 L-80,40 Q-40,30 0,40Z')}${P('#FFFFFF', 'M0,-40 Q40,-50 80,-40 L80,40 Q40,30 0,40Z')}${L('M-66,-20 h50 M-66,-4 h50 M-66,12 h40 M16,-20 h50 M16,-4 h50 M16,12 h40', 4, '#B8AFA0')}</g>`
  : `<g>${Rc(col, -60, -44, 120, 88, 8)}${Rc('#F4F1EA', -60, 30, 120, 14, 4)}${Rc('#FFFFFF', -34, -26, 68, 26, 4)}</g>`;
const JUICE = () => `<g>${P('#FFFFFF', 'M-22,-40 L22,-40 L18,30 L-18,30Z')}${P('#F2A23A', 'M-20,-20 L20,-20 L18,28 L-18,28Z', 'stroke="none"')}${L('M8,-40 L24,-76', 5)}${E('#F2D45A', -16, -46, 14, 14)}</g>`;
const PHONE_S = () => Rc('#2B2B33', -14, -30, 28, 60, 7) + Rc('#6FB7E0', -9, -22, 18, 36, 3);
const BALL = (r, t = 0) => `<g>${E('#9A5A2A', 0, 0, r, r)}${E('#B8743A', -r * 0.2, -r * 0.25, r * 0.6, r * 0.55, 'stroke="none"')}${[[-.4, -.3], [.3, -.4], [.1, .3], [-.3, .35], [.45, .15]].map(([a, b]) => E('#F4E3B0', a * r, b * r, r * 0.09, r * 0.06, 'stroke="none"')).join('')}${[[.2, -.1], [-.5, .05]].map(([a, b]) => E('#6E9E4A', a * r, b * r, r * 0.07, r * 0.07, 'stroke="none"')).join('')}</g>`;

// ---------- type card: number band + name + the character's face ----------
const TYPES = [
  { n: 1, name: 'المخطّط', col: '#5E9A4E', who: 'cactus' },
  { n: 2, name: 'الخايف', col: '#F2994A', who: 'egg' },
  { n: 3, name: 'بتاع التعديلات', col: '#5B8BD6', who: 'ice' },
  { n: 4, name: 'الرايق بتاع آخر ليلة', col: '#C8433A', who: 'falafel' },
];
function CARD(i, o = {}) { // centred card, 360x500; o.back = face-down, o.glow
  const T = TYPES[i];
  if (o.back) {
    let s = Rc('#2F6E4E', -180, -250, 360, 500, 28) + Rc('#3E8A62', -150, -220, 300, 440, 18);
    for (let k = -3; k <= 3; k++) s += L(`M${-150},${k * 60} L150,${k * 60 + 40}`, 3, '#4FA073');
    const g = o.glow || 0;
    if (g > 0) s += `<circle r="${120 + 30 * g}" fill="#FFE15A" opacity="${f2(0.35 * g)}"/>`;
    return s + TXa('?', 0, 70, 220, '#FFE15A', 14, INK);
  }
  let s = Rc('#FFF3DC', -180, -250, 360, 500, 28) + `<path d="M-180,-160 L-180,-222 Q-180,-250 -152,-250 L152,-250 Q180,-250 180,-222 L180,-160Z" fill="${T.col}" stroke="${INK}" stroke-width="${LW}"/>`;
  s += TXa(String(T.n), 0, -178, 76, '#FFF3DC', 10, INK);
  const yy = { cactus: 318, egg: 352, ice: 356, falafel: 362 }[T.who];
  s += `<defs><clipPath id="cw${i}"><rect x="-150" y="-150" width="300" height="258" rx="16"/></clipPath></defs>` + Rc('#DCEFF6', -150, -150, 300, 258, 16);
  s += `<g clip-path="url(#cw${i})"><g transform="translate(0 ${yy})">${RG(T.who, { s: 0.85, noShadow: 1, arms: { l: [20, 8], r: [20, 8] }, head: { face: o.face || (T.who === 'cactus' ? 'fSmug' : T.who === 'egg' ? 'fNerv' : T.who === 'ice' ? 'fRest' : 'fProud'), over: T.who === 'falafel' ? SHADES : '' } })}</g></g>` + `<rect x="-150" y="-150" width="300" height="258" rx="16" fill="none" stroke="${INK}" stroke-width="${LW}"/>`;
  s += Rc('#FFFFFF', -160, 120, 320, 100, 18) + TXa(T.name, 0, 186, T.name.length > 10 ? 34 : 48, INK);
  return s;
}
// flip a card around its vertical axis: k 0 = back, 1 = front
function FLIPCARD(i, x, y, s, k, o = {}) {
  const sx = Math.abs(Math.cos(k * Math.PI)), front = k > 0.5;
  return `<g transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s * Math.max(0.02, sx))} ${f2(s)}) rotate(${f2(o.rot || 0)})">${CARD(i, front ? o : Object.assign({}, o, { back: 1 }))}</g>`;
}

// ---------- phone (big, for the ice scenes): text lines + edit counter ----------
function PHONEBIG(o = {}) { // centred, 520x900
  let s = Rc('#2B2B33', -260, -450, 520, 900, 60) + Rc('#F4F7F9', -230, -400, 460, 790, 30) + Rc('#2B2B33', -60, -430, 120, 18, 9);
  s += Rc('#DDE8F0', -230, -400, 460, 90, 30) + `<rect x="-230" y="-340" width="460" height="30" fill="#DDE8F0"/>` + E('#9CB4C8', 150, -355, 28, 28) + TXa(o.title || 'المدير', 30, -342, 40, INK);
  if (o.msg) { // the draft in the text box
    s += Rc('#FFFFFF', -210, 150, 420, 220, 22);
    o.msg.forEach((ln, j) => { s += TXa(ln, 0, 210 + j * 58, 38, INK); });
    if (o.cursor) s += `<rect x="${-150}" y="${170 + (o.msg.length - 1) * 58}" width="6" height="48" fill="#3E7BD6"/>`;
  }
  if (o.sent) { s += Rc('#BFE3C8', -40, -260, 240, 170, 24) + o.sent.map((ln, j) => TXa(ln, 80, -205 + j * 46, 30, INK)).join(''); }
  if (o.reply) s += G(-110, -20, ob(o.reply), Rc('#FFFFFF', -90, -70, 180, 140, 30) + TXa('👍', 0, 34, 96, INK));
  if (o.count != null) s += G(150, -470, 1, Rc(o.count > 3 ? '#C8433A' : '#2F6E4E', -120, -46, 240, 92, 46) + TXa('تعديل ' + o.count, 0, 18, 46, '#FFFFFF'));
  return s;
}

// ---------- wall calendar page ----------
function CALPAGE(title, sub, o = {}) { // centred, 360x420
  let s = Rc('#FFFFFF', -180, -210, 360, 420, 14) + `<path d="M-180,-120 L-180,-196 Q-180,-210 -166,-210 L166,-210 Q180,-210 180,-196 L180,-120Z" fill="${o.col || '#C8433A'}" stroke="${INK}" stroke-width="${LW}"/>`;
  s += [-110, 110].map(x => Rc('#9A9A9A', x - 10, -232, 20, 44, 10)).join('');
  s += TXa(title, 0, -146, 56, '#FFFFFF');
  s += TXa(sub, 0, 40, o.subSize || 92, o.subCol || INK);
  if (o.note) s += TXa(o.note, 0, 150, 44, o.noteCol || '#C8433A');
  return s;
}

// ---------- rooms (world coords; floor line y = 860) ----------
const PL = {
  living(t, o = {}) { // the living room: window (left), calendar (wall), couch (centre), coffee table (front)
    let s = `<rect x="-3000" y="-2000" width="8000" height="5000" fill="${o.night ? '#3A3550' : '#F3D9B1'}"/>`;
    for (let x = -1200; x < 3200; x += 140) s += `<rect x="${x}" y="-600" width="70" height="1460" fill="${o.night ? '#3F3A57' : '#EFD1A4'}"/>`;
    s += `<rect x="-3000" y="860" width="8000" height="1400" fill="${o.night ? '#5B4A3E' : '#B98A5E'}"/>` + L('M-3000,860 L5000,860', 6);
    for (let x = -1800; x < 4400; x += 220) s += L(`M${x},860 L${x - 140},1500`, 3, o.night ? '#4E3F35' : '#A67A50');
    // window with the morning sun
    if (!o.noWin) s += Rc('#8FCBEA', 120, 150, 420, 460, 12) + (o.night ? `<rect x="126" y="156" width="408" height="448" fill="#1D2346"/>` + E('#F4F1EA', 420, 260, 40, 40, 'stroke="none"') : `<circle cx="420" cy="300" r="70" fill="#FFE15A"/>`) + L('M330,150 L330,610 M120,380 L540,380', 8);
    if (!o.noWin) s += Rc('#C98E5A', 96, 600, 468, 34, 8);
    // calendar on the wall
    if (!o.noCal) s += G(1560, 330, 0.62, `<use href="#p_calendar_12_saturdays"/>`);
    // couch
    if (!o.noCouch) {
      s += Rc('#3E8A9E', 600, 470, 820, 250, 60) + Rc('#4FA0B4', 640, 610, 360, 150, 30) + Rc('#4FA0B4', 1020, 610, 360, 150, 30);
      s += Rc('#3E8A9E', 560, 560, 120, 230, 50) + Rc('#3E8A9E', 1340, 560, 120, 230, 50) + Rc('#2E6A7A', 620, 780, 40, 80, 6) + Rc('#2E6A7A', 1360, 780, 40, 80, 6);
    }
    if (!o.noTable) s += Rc('#A8673A', 780, 850, 520, 40, 10) + Rc('#8A5230', 820, 890, 30, 120, 6) + Rc('#8A5230', 1230, 890, 30, 120, 6);
    return s;
  },
  kitchen(t, o = {}) { // tiles, counter with a sink at x≈960, cabinet under it with doors
    let s = `<rect x="-3000" y="-2000" width="8000" height="5000" fill="#E8EEF0"/>`;
    for (let x = -1000; x < 3000; x += 110) for (let y = -400; y < 640; y += 110) s += `<rect x="${x}" y="${y}" width="110" height="110" fill="none" stroke="#D2DCE0" stroke-width="4"/>`;
    s += Rc('#D9D2C2', -400, 640, 2700, 50, 6) + Rc('#B98A5E', -400, 690, 2700, 600, 0);
    for (let x = -360; x < 2300; x += 330) s += Rc('#C99A6A', x, 720, 300, 480, 10) + Rc('#E9EEF2', x + 250, 900, 16, 90, 8);
    s += P('#C9D3D8', 'M760,640 L1160,640 L1130,720 L790,720Z') + Rc('#AEBBC2', 790, 650, 340, 26, 8); // sink bowl
    s += L('M1100,640 L1100,520 Q1100,490 1060,490 L1020,490', 14, '#9AA6AD') + L('M1100,640 L1100,520 Q1100,490 1060,490 L1020,490', 6, '#C9D3D8');
    return s;
  },
  sink(t, o = {}) { // inside the cabinet under the sink: pipes, bucket, dark
    let s = `<rect x="-3000" y="-2000" width="8000" height="5000" fill="#3B2E2A"/>` + `<rect x="200" y="0" width="1520" height="1080" fill="#5A463E"/>`;
    s += L('M960,-100 L960,260 Q960,330 1030,330 L1300,330 L1300,-100', 34, '#8C969C') + L('M960,-100 L960,260 Q960,330 1030,330 L1300,330 L1300,-100', 18, '#B5BEC3');
    s += `<rect x="200" y="860" width="1520" height="260" fill="#4A3A33"/>` + L('M200,860 L1720,860', 6);
    s += P('#5B8BD6', 'M1380,860 L1360,700 L1560,700 L1540,860Z') + L('M1370,700 Q1460,620 1550,700', 6);
    s += P('#F4F1EA', 'M340,860 L330,760 L420,760 L410,860Z') + Rc('#E9C25A', 336, 740, 80, 24, 6);
    s += `<rect x="-3000" y="-2000" width="8000" height="5000" fill="url(#vig)"/>`;
    return s;
  },
};
const VIG = `<defs><radialGradient id="vig"><stop offset="0.5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></radialGradient></defs>`;
const SOCIAL = (kind, x, y, sc) => {
  let g = '';
  if (kind === 'fb') g = Rc('#1877F2', -70, -70, 140, 140, 32) + TXa('f', 6, 50, 130, '#FFFFFF');
  if (kind === 'ig') g = `<rect x="-70" y="-70" width="140" height="140" rx="38" fill="#D62976" stroke="${INK}" stroke-width="6"/><rect x="-42" y="-42" width="84" height="84" rx="24" fill="none" stroke="#FFF" stroke-width="10"/><circle r="20" fill="none" stroke="#FFF" stroke-width="10"/>`;
  if (kind === 'tt') g = Rc('#111111', -70, -70, 140, 140, 32) + `<path d="M4,-44 V20 A18,18 0 1 1 -14,2 M4,-44 Q12,-20 34,-18" fill="none" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round"/>`;
  if (kind === 'yt') g = Rc('#FF0000', -100, -70, 200, 140, 40) + `<path d="M-24,-36 L38,0 L-24,36Z" fill="#FFF"/>`;
  return sc <= 0 ? '' : G(x, y, sc, g);
};
const SC = {};
// cactus arm as a tube (for hands that come into frame)
const CARM = (pts, w = 34) => tube(pts, '#F07E74', w);
// the cactus talking to the camera: bust shot in a room. o: {face, arms, over, x, room, z, flip, lean}
function TALK(t, o = {}) {
  const tk = o.mute ? 0 : talk();
  let w = (o.room || PL.living)(t, o.roomO || {});
  w += o.under || '';
  w += RG('cactus', { back: o.cape ? CAPE(t, 0.05) : '', front: o.cape ? KNOT : '', x: o.x || 960, y: 1180, s: o.s || 1.75, flip: o.flip, lean: (o.lean || 0) + Math.sin(t * 1.3) * 1.2, arms: o.arms || { l: [14, 8], r: [14, 8] }, legs: o.legs, hold: o.hold, holdS: o.holdS, holdRot: o.holdRot,
    head: { face: o.face || 'fSmug', talk: tk, rot: (o.rot || 0) + Math.sin(t * 1.7) * 2, over: o.over || '' }, bob: Math.sin(t * 2.2) * 2 });
  w += o.top || '';
  return camAt(w, o.cx || 960, o.cy || 560, o.z || 1);
}
// little pop-in label
const TAG = (x, y, k, txt, size = 54, bg = '#FFFFFF', fg = INK, rot = -3) => k <= 0 ? '' : G(x, y, ob(k), Rc(bg, -(txt.length * size * 0.29 + 40), -size * 0.85, txt.length * size * 0.58 + 80, size * 1.6, 18) + TXa(txt, 0, size * 0.28, size, fg), rot);
// sun / snow / wifi icons
const ICON = {
  sun: (k = 1) => `<g>${[...Array(8)].map((_, i) => L(`M${Math.cos(i * Math.PI / 4) * 70},${Math.sin(i * Math.PI / 4) * 70} L${Math.cos(i * Math.PI / 4) * 100},${Math.sin(i * Math.PI / 4) * 100}`, 10, '#F2A23A')).join('')}${E('#FFD45A', 0, 0, 56, 56)}</g>`,
  snow: () => `<g>${[0, 60, 120].map(a => `<g transform="rotate(${a})">${L('M0,-90 L0,90 M-24,-66 L0,-46 L24,-66 M-24,66 L0,46 L24,66', 10, '#6FB7E0')}</g>`).join('')}</g>`,
  wifi: (off) => `<g>${[90, 60, 30].map((r, i) => `<path d="M${-r},${-r * 0.2} Q0,${-r * 1.1} ${r},${-r * 0.2}" fill="none" stroke="${off ? '#B8B0A0' : '#3E7BD6'}" stroke-width="16" stroke-linecap="round"/>`).join('')}<circle cy="20" r="14" fill="${off ? '#B8B0A0' : '#3E7BD6'}"/>${off ? L('M-80,-90 L80,50', 16, '#C8433A') : ''}</g>`,
  thumb: () => `<g>${P('#F2C29A', 'M-40,0 L-40,70 L30,70 Q50,70 52,50 L58,10 Q60,-8 40,-8 L10,-8 L14,-50 Q14,-70 -2,-70 Q-10,-70 -14,-56 L-24,-10 Z')}${Rc('#3E7BD6', -78, -6, 40, 84, 8)}</g>`,
};
const FR = (t, id) => cl((t - AT(id)) / (END(id) - AT(id))); // 0..1 through a line
// a big type card flying in from the left, with the character standing at the right
function TYPEINTRO(t, i, a, o = {}) {
  let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="${o.bg || '#F3D9B1'}"/>` + [...Array(12)].map((_, j) => `<circle cx="${(j * 337) % 1920}" cy="${(j * 211) % 1080}" r="${40 + (j % 5) * 30}" fill="${TYPES[i].col}" opacity="0.12"/>`).join('');
  const k = ob(lin(t, a - 0.5, a + 0.1));
  w += G(lerp(-400, 640, k), 540, 1.35, CARD(i), lerp(-25, -4, k));
  w += o.who || '';
  return camAt(w, 960, 540, lerp(1, 1.06, lin(t, a, a + 4)));
}
