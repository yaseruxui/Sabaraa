// Reel «اتعملي لاي أوف»: vertical 1080x1920, every scene full screen (Yaser 26 Dec: «بدي الريلز طولي»).
// Hook on top and the spoken line low, both written over the scene. The last line on the reel row colour (teal).
const R_BG = '#267D7D', R_BG2 = '#1F6868', R_YEL = '#FFD45A', R_CREAM = '#FFF4D6';
const R_V = 1.6; // the 1920x1080 frame each scene draws is shown at this scale around its centre (cameras below frame the vertical view)
const R_BIG = (txt, y, size, fill, k = 1, rot = 0, x = 540) => k <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${ob(k).toFixed(3)}) rotate(${rot})">${TXa(txt, 0, 0, size, fill, 14)}</g>`;
const R_LT = id => { const c = CLIPS[CI[id]]; return c.b - c.a; };
const AT_F = (id, f) => AT(id) + R_LT(id) * f; // a moment inside a line (fraction of its length)

// ---------- places ----------
PL.office = (t, o = {}) => {
  let s = `<rect x="-2000" y="-1500" width="6000" height="4000" fill="#E3D3B4"/>`;
  for (let x = -1200; x < 3200; x += 150) s += `<rect x="${x}" y="-600" width="75" height="1430" fill="#DDCBA8"/>`;
  s += `<rect x="-2000" y="830" width="6000" height="600" fill="#9C7E5E"/>` + L('M-2000,830 L4000,830', 6);
  // window with the city
  s += Rc('#BFE0EC', 1250, 160, 420, 300, 10) + `<path d="M1262,450 L1262,330 L1320,330 L1320,280 L1380,280 L1380,360 L1450,360 L1450,250 L1520,250 L1520,340 L1600,340 L1600,300 L1658,300 L1658,450Z" fill="#9CC8DA"/>` + L('M1460,160 L1460,460 M1250,310 L1670,310', 6);
  s += Rc('#FFFFFF', 300, 70, 300, 70, 10) + TXa('المدير العام', 450, 120, 42);
  // plain door on the left
  s += Rc('#B07A4E', 260, 290, 230, 540, 8) + Rc('#C68C5C', 290, 320, 170, 220, 6) + Rc('#C68C5C', 290, 570, 170, 220, 6) + E('#E8C25A', 450, 570, 12, 12);
  // the manager's family photo (all stamps)
  s += Rc('#C99A68', 760, 200, 180, 150, 8) + Rc('#F4E9D0', 775, 215, 150, 120, 4) + Rc('#C8433A', 800, 270, 40, 40, 4) + Rc('#C8433A', 860, 285, 30, 26, 4);
  // plant in the corner
  s += P('#C8743A', 'M1720,830 L1700,700 L1820,700 L1800,830Z') + P('#5E9A4E', 'M1760,700 Q1700,600 1730,520 Q1770,600 1760,700Z') + P('#5E9A4E', 'M1760,700 Q1810,610 1800,540 Q1760,620 1760,700Z');
  return s;
};
PL.street = (t, o = {}) => {
  let s = `<rect x="-2000" y="-1500" width="6000" height="4000" fill="#8FA3B8"/>`; // grey evening sky
  const bld = [[-200, 260, '#6E7F96'], [180, 120, '#7B8CA2'], [560, 300, '#66778E'], [900, 180, '#7488A0'], [1260, 240, '#6A7B92'], [1620, 140, '#7B8CA2'], [1980, 280, '#66778E']];
  for (const [x, y, c] of bld) {
    s += Rc(c, x, y, 330, 900, 4);
    for (let wy = y + 50; wy < 700; wy += 110) for (let wx = x + 40; wx < x + 300; wx += 95) s += Rc(((wx + wy) % 3) ? '#F2D27A' : '#4E5C70', wx, wy, 50, 66, 4);
  }
  s += `<rect x="-2000" y="760" width="6000" height="90" fill="#B9B3A8"/>` + L('M-2000,760 L4000,760', 6) + `<rect x="-2000" y="850" width="6000" height="600" fill="#5B5F66"/>` + L('M-2000,850 L4000,850', 6);
  for (let x = -2000; x < 4000; x += 160) s += L(`M${x},760 L${x - 30},850`, 3, '#A39D92');
  // lamp post
  s += Rc('#3D434C', 1480, 300, 22, 470, 6) + P('#3D434C', 'M1440,300 L1560,300 L1530,270 L1470,270Z') + `<ellipse cx="1500" cy="320" rx="80" ry="22" fill="#FFE9A8" opacity="0.55"/>`;
  return s;
};
// desk with the laptop seen from the back (sticker on the lid), at night
PL.night = (t, o = {}) => {
  let s = PL.living(t, { night: 1, noCal: 1, noCouch: 1, noTable: 1, noWin: 1 });
  // window with the moon (top right)
  s += Rc('#8FCBEA', 1100, -90, 220, 280, 12) + `<rect x="1106" y="-84" width="208" height="268" fill="#1D2346"/>` + E('#F4F1EA', 1250, 0, 30, 30, 'stroke="none"') + L('M1210,-90 L1210,190 M1100,50 L1320,50', 8);
  for (let i = 0; i < 5; i++) s += `<circle cx="${1120 + (i * 47) % 180}" cy="${-60 + (i * 89) % 220}" r="4" fill="#FFF4D6"/>`;
  // the wall clock: 3:00
  s += `<g transform="translate(780 40) scale(0.8)"><circle r="95" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/>` + [...Array(12)].map((_, i) => L(`M${Math.sin(i * Math.PI / 6) * 72},${-Math.cos(i * Math.PI / 6) * 72} L${Math.sin(i * Math.PI / 6) * 84},${-Math.cos(i * Math.PI / 6) * 84}`, 5)).join('') +
    L('M0,0 L0,-66', 7) + L('M0,0 L46,0', 10) + `<circle r="9" fill="${INK}"/></g>` + G(780, 170, 1, Rc('#FFFFFF', -110, -34, 220, 64, 12) + TXa('3 الفجر', 0, 16, 40, '#C8433A'));
  // sketches pinned on the wall
  const sk = [[700, 330, -6, 'e'], [1220, 290, 4, 'f'], [1330, 330, -3, 'i']];
  for (const [x, y, r, w] of sk) s += G(x, y, 1, Rc('#FFFDF4', -70, -85, 140, 170, 6) + E('#C8433A', 0, -78, 8, 8) + (w === 'e' ? E('none', 0, 10, 34, 46) : w === 'f' ? E('none', 0, 8, 42, 42) : Rc('none', -36, -30, 72, 80, 14)) + L('M-16,0 l6,0 M10,0 l6,0 M-10,22 q10,8 20,0', 4), r);
  return s;
};

// ---------- props ----------
// the cardboard box with her things (body-local coords of the rig, held in front of the torso)
const R_BOX = () => (`<g>` +
  P('#5E9A4E', 'M14,-136 Q8,-160 16,-172 Q22,-156 18,-136Z') + P('#5E9A4E', 'M18,-136 Q28,-154 34,-158 Q32,-144 22,-134Z') + P('#C8743A', 'M8,-134 L28,-134 L26,-122 L10,-122Z') + // little plant
  Rc('#F4F1EA', -22, -146, 16, 22, 3) + L('M-6,-140 q8,2 0,10', 2.5) + // mug
  `<g transform="rotate(-12 -14 -140)">${Rc('#C99A68', -30, -158, 22, 18, 2)}${Rc('#F4E9D0', -27, -155, 16, 12, 1)}</g>` + // photo frame
  P('#C9945A', 'M-34,-126 L34,-126 L30,-78 L-30,-78Z') + P('#B07E48', 'M-34,-126 L-44,-138 L-10,-132Z') + P('#B07E48', 'M34,-126 L44,-138 L10,-132Z') + L('M-24,-104 L24,-104', 2.5, '#8E6234') + `</g>`).replace(/stroke-width="6"/g, 'stroke-width="1.8"'); // rig scale: thin lines like the characters
// the termination letter on the desk (world coords), with the stamp mark once k > 0
const R_LETTER = (x, y, k, t) => {
  let s = `<g transform="translate(${x} ${y}) rotate(-4)">` + Rc('#FFFFFF', -110, -70, 220, 140, 6) + TXa('إنهاء تعاقد', 0, -28, 30) + L('M-80,0 h160 M-80,22 h120', 4, '#B8AFA0');
  if (k > 0) s += `<g transform="rotate(-10) scale(${f2(ob(cl(k * 3)))})" opacity="0.92">${Rc('none', -96, -30, 192, 70, 10, 'stroke="#C8433A" stroke-width="7"')}${TXa('لاي أوف', 0, 22, 50, '#C8433A')}</g>`;
  return s + `</g>`;
};
const LAPTOP_BACK = (x, y, s = 1) => G(x, y, s, P('#3D434C', 'M-170,0 L170,0 L150,-230 L-150,-230Z') + `<g transform="translate(0 -118)"><circle r="44" fill="#5E9A4E" stroke="${INK}" stroke-width="5"/>${TXa('ص', 0, 18, 52, '#FFF4D6')}</g>` + Rc('#2B2F36', -200, -6, 400, 22, 8));
const R_TEA = (x, y, t) => G(x, y, 1, P('#F4F1EA', 'M-30,-70 L30,-70 L24,0 L-24,0Z') + P('#B5652E', 'M-27,-50 L27,-50 L24,-4 L-24,-4Z', 'stroke="none"') + [0, 1].map(i => { const p = (t * 0.5 + i / 2) % 1; return `<path d="M${-8 + i * 16},${-80 - p * 80} q10,-14 0,-28 q-10,-14 0,-28" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="${f2(0.6 * (1 - p))}"/>`; }).join(''));
const R_RAIN = (t, a = 1) => { let s = ''; for (let i = 0; i < 80; i++) { const x = (i * 197) % 1180, y = ((t * 1500 + i * 331) % 1950) - 40; s += `<line x1="${x}" y1="${y}" x2="${x - 14}" y2="${y + 46}" stroke="#DCE8F2" stroke-width="4" stroke-linecap="round" opacity="${f2(0.55 * a)}"/>`; } return s; };
const R_TEAR = (x, y, k) => k <= 0 ? '' : `<path d="M${x},${y + k * 18} q-9,16 0,22 q9,-6 0,-22z" fill="#9AD8F0" stroke="${OL}" stroke-width="1.4" opacity="${f2(Math.min(1, k * 4))}"/>`;
const R_SHINE = `<circle cx="-13" cy="-180" r="2.4" fill="#FFFFFF"/><circle cx="9" cy="-180" r="2.4" fill="#FFFFFF"/>`; // glossy eyes (cactus head-local)
const R_BAGS = `<path d="M-19,-168 q8,5 16,0 M3,-168 q8,5 16,0" fill="none" stroke="#7A5A8A" stroke-width="1.6" stroke-linecap="round"/>`; // tired eye bags
const R_HEART = (x, y, s, op = 1) => `<path transform="translate(${f2(x)} ${f2(y)}) scale(${f2(s)})" d="M0,18 C-30,-6 -24,-34 0,-20 C24,-34 30,-6 0,18Z" fill="#E86A8A" stroke="${INK}" stroke-width="4" opacity="${f2(op)}"/>`;

// ---------- scenes (world 1920x1080) ----------
SC.office = t => {
  const a = AT('l1'), hit = AT_F('l1', 0.79), dn = Math.max(0, 1 - Math.abs(t - hit) / 0.16) * (t < hit + 0.16 ? 1 : 0);
  const after = t > hit;
  let w = PL.office(t);
  w += RG('manager', { x: 1200, y: 900, s: 1.25, flip: 1, lean: dn * -30, bob: dn * 26, arms: { l: [40, 10], r: [after ? 70 : 100, 12] }, head: { talk: 0, rot: dn * -16, squash: dn, eyes: after ? 'closed' : 'bored', look: 1 } });
  w += Rc('#8A5A3A', 820, 760, 760, 46, 8) + Rc('#7A4A2E', 860, 806, 680, 280, 6) + Rc('#8A5A3A', 900, 850, 260, 90, 6) + E('#E8C25A', 1030, 895, 10, 10);
  w += R_LETTER(1050, 730, after ? (t - hit) : 0, t);
  const shock = after ? 1 : 0, jump = after ? Math.max(0, Math.sin(cl((t - hit) / 0.35) * Math.PI)) * 40 : 0;
  w += RG('cactus', { x: 770, y: 1010, s: 1.15, bob: -jump, lean: Math.sin(t * 1.3) * 1.2, arms: shock ? { l: [150, -10, 40], r: [150, -10, 40] } : { l: [14, 8], r: [14, 8] }, head: { face: shock ? 'fShock' : 'fHappy', talk: shock ? 0 : talk(), rot: shock ? -6 : Math.sin(t * 1.7) * 2 } });
  w += after && t < hit + 0.6 ? TXa('!', 770, 290 - jump, 110, '#C8433A', 10, INK) : '';
  const z = 0.78 + (t - a) * 0.012 + (after ? 0.04 : 0);
  return camAt(w, 975 + shake(t, hit, 0.35, 14), 470, z) + FLASH(t, hit, 0.18, '#FFFFFF', 0.5);
};
// new year's eve: everyone celebrates outside the window, she watches alone
const R_BURST = (x, y, r, k, col) => k <= 0.05 || k >= 0.98 ? '' : [...Array(12)].map((_, i) => { const an = i * Math.PI / 6, r1 = r * ob(k) * 0.35, r2 = r * ob(k); return `<line x1="${f2(x + Math.cos(an) * r1)}" y1="${f2(y + Math.sin(an) * r1)}" x2="${f2(x + Math.cos(an) * r2)}" y2="${f2(y + Math.sin(an) * r2)}" stroke="${col}" stroke-width="9" stroke-linecap="round" opacity="${f2(1 - k)}"/>`; }).join('');
SC.newyear = t => {
  const a = AT('l1b'), T = t - a;
  let w = PL.living(t, { night: 1, noCal: 1, noWin: 1, noTable: 1 });
  // big window: night sky, fireworks, «2027»
  w += Rc('#8FCBEA', 560, -160, 800, 700, 14) + `<rect x="568" y="-152" width="784" height="684" fill="#1D2346"/>`;
  for (let i = 0; i < 4; i++) { const p = ((T * 0.55 + i / 4) % 1); w += R_BURST(650 + (i * 197) % 620, -40 + (i * 131) % 260, 130, p, ['#FFD45A', '#E86A9A', '#6FE0D0', '#FF7A3A'][i]); }
  w += TXa('2027', 820, 330, 140, '#FFD45A', 12, INK);
  for (let i = 0; i < 4; i++) w += `<rect x="${600 + i * 200}" y="452" width="${120 + (i % 2) * 40}" height="80" fill="#2E3560"/>`; // rooftops
  w += L('M960,-160 L960,540 M560,190 L1360,190', 10) + Rc('#C98E5A', 530, 530, 860, 36, 8);
  // her, in front, small party hat askew, looking at the sky
  const hat = `<g transform="translate(14 -232) rotate(18)"><path d="M-14,0 L0,-40 L14,0Z" fill="#E86A9A" stroke="${OL}" stroke-width="1.6"/><circle cy="-42" r="4" fill="#FFD45A" stroke="${OL}" stroke-width="1.4"/></g>`;
  w += RG('cactus', { x: 1150, y: 1010, s: 1.1, flip: 1, lean: Math.sin(t * 1.1) * 1, arms: { l: [10, 6], r: [10, 6] }, head: { face: 'fDroop', talk: 0, rot: -8 + Math.sin(t * 1.3) * 1.5, over: hat } });
  return camAt(w, 960, 480, 0.85 + T * 0.012);
};
SC.street = t => {
  const a = AT('l2'), T = t - a + 0.3, ph = T * 5.2, wl = walkLegs(ph, 0.8);
  let w = PL.street(t);
  const x = 380 + T * 120;
  w += RG('cactus', { x, y: 1000, s: 1.05, legs: wl.legs, bob: wl.bob, lean: 4, arms: { l: [62, 14, 34], r: [62, 14, 34] }, front: R_BOX(), head: { face: 'fDroop', talk: 0, rot: 6 + Math.sin(ph) * 1.5 } });
  return camAt(w, x + 20, 640, 1.1) + `<rect width="1920" height="1080" fill="#30405A" opacity="0.18"/>`;
};
SC.dream = t => {
  const a = AT('l3'), k = cl((t - AT_F('l3', 0.25)) / 0.4), k2 = cl((t - AT_F('l3', 0.62)) / 0.35);
  let w = PL.living(t, { night: 1, noCal: 1 });
  // the thought bubble: trail of dots, then the dream (channel logo + play button)
  [[840, 360, 14, 0], [870, 300, 20, 0.08], [890, 235, 26, 0.16]].forEach(([x, y, r, d]) => { const kk = cl((t - AT_F('l3', 0.15) - d) / 0.25); if (kk > 0) w += `<circle cx="${x}" cy="${y}" r="${f2(r * ob(kk))}" fill="#FFFFFF" stroke="${INK}" stroke-width="6"/>`; });
  if (k > 0) {
    let b = `<path d="M-250,-40 Q-270,-150 -150,-160 Q-110,-240 0,-210 Q100,-260 170,-180 Q290,-170 270,-60 Q320,40 220,90 Q190,170 70,150 Q0,200 -90,150 Q-220,170 -240,70 Q-320,20 -250,-40Z" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/>`;
    b += `<defs><clipPath id="dlogo"><circle cx="-70" cy="-10" r="95"/></clipPath></defs><circle cx="-70" cy="-10" r="101" fill="#FFF4D6" stroke="${INK}" stroke-width="6"/><image href="${LOGO_PNG}" x="-165" y="-105" width="190" height="190" clip-path="url(#dlogo)"/>`;
    b += G(130, -40, ob(k2) * 0.8, Rc('#FF0000', -100, -70, 200, 140, 40) + `<path d="M-24,-36 L38,0 L-24,36Z" fill="#FFF"/>`);
    b += k2 > 0 ? TXa('قناة صبّارة', 20, 128, 38, INK).replace('<text', `<text opacity="${f2(k2)}"`) : '';
    w += G(860, 20, ob(k) * 0.85, b);
  }
  w += RG('cactus', { x: 800, y: 1000, s: 1.05, lean: Math.sin(t * 1.3) * 1.2, arms: { l: [24, -14, 32], r: [24, -14, 32] }, head: { face: k > 0 ? 'fHappy' : 'fThink', talk: k > 0 ? 0 : talk(), rot: -10 + Math.sin(t * 1.4) * 2 } });
  return camAt(w, 830, 470, 0.88 + (t - a) * 0.01);
};
SC.night = t => {
  const a = AT('l4'), T = t - a;
  let w = PL.night(t);
  const yawn = T > R_LT('l4') * 0.7 ? Math.sin(cl((T - R_LT('l4') * 0.7) / 0.8) * Math.PI) : 0;
  w += RG('cactus', { x: 960, y: 1240, s: 1.6, lean: Math.sin(t * 1.1) * 1.5, arms: { l: [40 + Math.sin(t * 14) * 6, 10, 40], r: [40 + Math.cos(t * 15) * 6, 10, 40] }, head: { face: 'fDroop', talk: yawn > 0.1 ? yawn : 0, rot: Math.sin(t * 1.5) * 3 - yawn * 8, over: R_BAGS } });
  w += Rc('#8A5A3A', 300, 900, 1320, 60, 8) + Rc('#7A4A2E', 340, 960, 1240, 200, 0); // desk
  w += LAPTOP_BACK(960, 906, 0.72) + R_TEA(1380, 900, t);
  w += `<rect x="560" y="760" width="800" height="150" fill="#6FB7E0" opacity="0.12"/>`; // screen glow on her
  return camAt(w, 960, 470, 0.95 + T * 0.012);
};
SC.gang = t => {
  const a = AT('l5'), T = t - a, k = cl(T / 0.5), warm = cl((T - R_LT('l5') * 0.5) / 0.6);
  let w = PL.living(t, { night: 1, noCal: 1, noTable: 1 });
  const bob = i => Math.sin(t * 2 + i) * 3;
  w += RG('ice', { x: 1230, y: 1000, s: 0.9, flip: 1, bob: bob(3), arms: { l: [20, 8], r: [20, 8] }, head: { face: warm ? 'fLove' : 'fSad', side: 0 } });
  w += RG('egg', { x: 700 + (1 - k) * -200, y: 1000, s: 0.95, bob: bob(1), lean: 6 * k, arms: { l: [20, 8], r: [100 * k, 10, 44] }, head: { face: warm ? 'fLove' : 'fSad' } });
  w += RG('cactus', { x: 870, y: 1000, s: 1.05, bob: bob(0), arms: { l: [18, 8], r: [18, 8] }, head: { face: warm ? 'fHappy' : 'fDroop', talk: 0, rot: Math.sin(t * 1.4) * 2 } });
  w += RG('falafel', { x: 1050 + (1 - k) * 220, y: 1000, s: 0.95, flip: 1, bob: bob(2), lean: -5 * k, arms: { l: [20, 8], r: [100 * k, 10, 44] }, head: { face: 'fProud', over: SHADES } });
  if (warm > 0) for (let i = 0; i < 6; i++) { const p = ((t - a) * 0.4 + i / 6) % 1; w += R_HEART(700 + i * 110, 420 - p * 300, 1.1, warm * (1 - p)); }
  return camAt(w, 965, 560, 0.8 + T * 0.008);
};
SC.close = t => {
  const a = AT('l6'), T = t - a, tk = cl((T - R_LT('l6') * 0.35) / (R_LT('l6') * 0.9));
  let w = PL.living(t, { night: 1, noCal: 1, noTable: 1 });
  w += RG('cactus', { x: 960, y: 1000, s: 1.2, lean: Math.sin(t * 0.9) * 1, arms: { l: [14, 8], r: [14, 8] }, head: { face: 'fDroop', talk: 0, rot: Math.sin(t * 1.1) * 1.5, over: R_SHINE + R_TEAR(-12, -172, tk) } });
  const z = 1.45 + T * 0.04;
  return camAt(w, 960, 1000 - 190 * 2.88, z) + `<rect width="1920" height="1080" fill="url(#vig)"/>` + `<rect width="1920" height="1080" fill="#0B1024" opacity="0.18"/>`;
};

// ---------- the last line: full vertical, the cactus looks at you, follow + subscribe ----------
function R_CTA(t) {
  const a = AT('l7'), T = t - a, fF = AT_F('l7', 0.74), fS = AT_F('l7', 0.84), pop = x => cl((t - x) / 0.3);
  let s = `<rect width="1080" height="1920" fill="${R_BG}"/>`;
  for (let i = 0; i < 16; i++) { const an = i * 22.5 + t * 8, r1 = (an - 5) * Math.PI / 180, r2 = (an + 5) * Math.PI / 180; s += `<path d="M540,1000 L${540 + Math.cos(r1) * 2200},${1000 + Math.sin(r1) * 2200} L${540 + Math.cos(r2) * 2200},${1000 + Math.sin(r2) * 2200}Z" fill="#2E8C8C" opacity="0.55"/>`; }
  s += R_BIG('لو حاسين إن صبّارة', 300, 84, R_CREAM, pop(a)) + R_BIG('تستاهل تكمّل...', 410, 96, R_YEL, pop(a + 0.25), -2);
  // follow button (Instagram style), then subscribe (YouTube)
  const fk = pop(fF), tap = t > fF + 0.55 && t < fF + 0.8 ? 0.92 : 1, done = t > fF + 0.7;
  if (fk > 0) s += `<g transform="translate(540 600) scale(${f2(ob(fk) * tap)})">${Rc(done ? '#EFEFEF' : '#0095F6', -250, -62, 500, 124, 30)}${TXa(done ? 'بتتابعها' : 'تابعوني', 0, 26, 66, done ? INK : '#FFFFFF')}</g>`;
  const sk = pop(fS), tap2 = t > fS + 0.7 && t < fS + 0.95 ? 0.92 : 1, done2 = t > fS + 0.85;
  if (sk > 0) s += `<g transform="translate(540 770) scale(${f2(ob(sk) * tap2)})">${Rc(done2 ? '#606060' : '#FF0000', -290, -62, 580, 124, 62)}<g transform="translate(-200 0) scale(0.42)">${Rc('#FFFFFF', -100, -70, 200, 140, 40)}<path d="M-24,-36 L38,0 L-24,36Z" fill="${done2 ? '#606060' : '#FF0000'}"/></g>${TXa(done2 ? 'تم الاشتراك' : 'اشتركوا في القناة', 50, 24, 54, '#FFFFFF')}</g>`;
  // the hand cursor taps follow, then subscribe
  const hx = t < fS ? lerp(820, 600, sm((t - fF - 0.1) / 0.45)) : lerp(600, 640, sm((t - fS - 0.2) / 0.5)), hy = t < fS ? lerp(780, 630, sm((t - fF - 0.1) / 0.45)) : lerp(630, 800, sm((t - fS - 0.2) / 0.5));
  if (t > fF + 0.1 && t < fS + 1.6) s += `<g transform="translate(${f2(hx)} ${f2(hy)}) scale(1.6)">${P('#FFFFFF', 'M0,0 L0,46 L12,34 L22,56 L30,52 L20,31 L36,31Z')}</g>`;
  const hk = pop(fS + 1.0); if (hk > 0) s += `<g transform="translate(540 940) scale(${f2(ob(hk))})"><text x="0" y="0" font-family="GS" font-weight="900" font-size="80" fill="#FFFFFF" text-anchor="middle" direction="ltr" stroke="${INK}" stroke-width="12" paint-order="stroke" stroke-linejoin="round">@sabbaraa</text></g>`;
  // the cactus, big, from the bottom: hopeful smile, a small wave at the end
  const wave = t > fS + 0.9 ? [150 + Math.sin(t * 7) * 14, 10] : [24, -10, 32];
  s += RG('cactus', { x: 540, y: 2420, s: 2.3, lean: Math.sin(t * 1.2) * 1.5, arms: { l: [24, -10, 32], r: wave }, head: { face: t < fF ? 'fDroop' : 'fHappy', talk: talk(), rot: -6 + Math.sin(t * 1.6) * 3, over: t < fF ? R_SHINE : '' } });
  if (t > fS + 0.9) for (let i = 0; i < 18; i++) { const x = (i * 263) % 1080, y = ((t * 200 + i * 173) % 2100) - 100, c = [R_YEL, '#FF7A3A', '#FFFFFF', '#E86A9A'][i % 4]; s += `<rect x="${x}" y="${y}" width="18" height="28" fill="${c}" transform="rotate(${(t * 200 + i * 40) % 360} ${x + 9} ${y + 14})"/>`; }
  return s;
}

function render(t) {
  NOW = t;
  let i = 0; while (i + 1 < SCENES.length && SCENES[i + 1][0] <= t) i++;
  const id = SCENES[i][1], st = SCENES[i][0];
  let s;
  if (id === 'cta') s = R_CTA(t);
  else {
    s = `<rect width="1080" height="1920" fill="#000"/>`;
    const inner = VIG + '<defs><clipPath id="eyeClip"><rect x="-80" y="-280" width="160" height="103"/></clipPath></defs>' + SC[id](t);
    s += `<g transform="translate(540 960) scale(${R_V}) translate(-960 -540)">${inner}</g>`;
    if (id === 'street') s += R_RAIN(t); // screen space (1080x1920)
    if (id === 'office') s += R_BIG('اتعملي لاي أوف...', 250, 100, R_YEL, cl(t / 0.3), -2) + R_BIG('ودي آخر فرصة ليّا', 370, 80, '#FFFFFF', cl((t - 0.2) / 0.3)); // hook: first scene only (vertical: it would cover the drawings later)
  }
  // the spoken line under the window (in the R_CTA: lower, over the cactus)
  const c = CLIPS.find(c => t >= c.at - 0.05 && t < c.at + c.b - c.a + 0.25);
  if (c && c.id !== 'l7' && !(typeof COVER !== 'undefined' && COVER)) { // the cover has no caption (it hid her legs)
    const words = c.text.split(' '), half = Math.ceil(words.length / 2), two = c.text.length > 22;
    const k = cl((t - c.at + 0.05) / 0.2);
    if (two) s += R_BIG(words.slice(0, half).join(' '), 1490, 72, '#FFFFFF', k) + R_BIG(words.slice(half).join(' '), 1588, 72, '#FFFFFF', k);
    else s += R_BIG(c.text, 1530, 76, '#FFFFFF', k);
  }
  // white flash on every cut
  for (const [ct] of SCENES.slice(1)) if (t > ct && t < ct + 0.15) s += `<rect width="1080" height="1920" fill="#FFF" opacity="${f2((1 - (t - ct) / 0.15) * 0.6)}"/>`;
  document.getElementById('v').innerHTML = s;
}
