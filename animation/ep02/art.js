// Episode 02 flat-style art kit (browser). Every function returns an SVG string.
// Style: outline INK, one flat fill + one darker shade, no gradients, no highlights (approved 19 Dec, ref scene_ahwa_sabbara).
const INK = '#1E1714', LW = 6;
const R = Math.PI / 180;
const f1 = n => (+n).toFixed(1);

// ---------- primitives
function tube(pts, col, w) {
  const d = 'M' + pts.map(p => f1(p[0]) + ',' + f1(p[1])).join(' L');
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + LW * 2}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const P = (fill, d, extra = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${LW}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const E = (fill, cx, cy, rx, ry, extra = '') => `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${fill}" stroke="${INK}" stroke-width="${LW}" ${extra}/>`;
const Rc = (fill, x, y, w, h, r = 0, extra = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="${LW}" ${extra}/>`;
const L = (d, w = LW, col = INK) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const TX = (txt, x, y, size, fill = INK, extra = '') => `<text x="${x}" y="${y}" font-family="GS" font-size="${size}" fill="${fill}" text-anchor="middle" direction="rtl" ${extra}>&#x202B;${txt}&#x202C;</text>`;
const shadow = (x, y, rx) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(rx * 0.12)}" fill="${INK}" opacity="0.15"/>`;

// ---------- face
// o: {eyes:'open'|'half'|'closed'|'wide'|'smug'|'sad'|'angry', look:[dx,dy], mouth:0..1 talk, shape:'smile'|'frown'|'o'|'grin'|'flat'|'wavy', blush}
function face(cx, cy, k, o = {}) {
  const ex = 30 * k, er = 19 * k, eyes = o.eyes || 'open', lk = o.look || [0, 0];
  let s = '';
  for (const sx of [-1, 1]) {
    const x = cx + sx * ex, y = cy;
    if (eyes === 'none') continue;
    if (eyes === 'closed') { s += L(`M${x - er},${y} Q${x},${y + er * .8} ${x + er},${y}`, LW * .9); continue; }
    const ry = eyes === 'wide' ? er * 1.25 : er * 1.05;
    s += E('#FFFFFF', x, y, er, ry);
    s += `<circle cx="${f1(x + lk[0] * er * .45)}" cy="${f1(y + lk[1] * er * .45 + (eyes === 'sad' ? er * .25 : 0))}" r="${f1(er * (eyes === 'wide' ? .42 : .5))}" fill="${INK}"/>`;
    if (eyes === 'half' || eyes === 'smug') s += P(o.lid || '#00000000', `M${x - er - 2},${y - 1} A${er} ${ry} 0 0 1 ${x + er + 2},${y - 1} Z`, `fill="${o.lid || '#E8D9C0'}"`);
    if (eyes === 'smug') s += L(`M${x - er},${y - 1} L${x + er},${y - 1}`);
    if (eyes === 'angry') s += L(`M${x - er * 1.1},${y - ry - 12 * k + (sx > 0 ? -8 * k : 8 * k) * -1} L${x + er * 1.1},${y - ry - 12 * k + (sx > 0 ? 8 * k : -8 * k) * -1}`, LW * 1.1);
    if (eyes === 'sad') s += L(`M${x - er},${y - ry - 6 * k + sx * 6 * k} L${x + er},${y - ry - 6 * k - sx * 6 * k}`, LW);
  }
  if (o.blush) for (const sx of [-1, 1]) s += `<ellipse cx="${f1(cx + sx * ex * 1.55)}" cy="${f1(cy + 26 * k)}" rx="${f1(11 * k)}" ry="${f1(6 * k)}" fill="#F0907A" opacity="0.6"/>`;
  const my = cy + 42 * k, mw = 22 * k, open = Math.max(0, Math.min(1, o.mouth || 0)), shp = o.shape || 'smile';
  if (open > 0.12) {
    const h = 6 * k + open * 26 * k;
    s += P('#7A2633', `M${cx - mw},${my} Q${cx},${my - 6 * k} ${cx + mw},${my} Q${cx + mw * .8},${my + h} ${cx},${my + h} Q${cx - mw * .8},${my + h} ${cx - mw},${my}Z`);
    s += `<ellipse cx="${f1(cx)}" cy="${f1(my + h * .7)}" rx="${f1(mw * .5)}" ry="${f1(h * .22)}" fill="#E46A7A"/>`;
  } else if (shp === 'smile') s += L(`M${cx - mw},${my - 4 * k} Q${cx},${my + 14 * k} ${cx + mw},${my - 4 * k}`);
  else if (shp === 'grin') s += P('#FFFFFF', `M${cx - mw * 1.3},${my - 6 * k} Q${cx},${my + 26 * k} ${cx + mw * 1.3},${my - 6 * k}Z`);
  else if (shp === 'frown') s += L(`M${cx - mw},${my + 8 * k} Q${cx},${my - 8 * k} ${cx + mw},${my + 8 * k}`);
  else if (shp === 'o') s += E('#7A2633', cx, my + 4 * k, 9 * k, 12 * k);
  else if (shp === 'wavy') s += L(`M${cx - mw},${my} q${mw / 2},${-8 * k} ${mw},0 q${mw / 2},${8 * k} ${mw},0`);
  else s += L(`M${cx - mw},${my} L${cx + mw},${my}`);
  return s;
}

// ---------- heads (origin = neck point, head goes up)
const HEADS = {
  cactus(o) {
    let s = '';
    s += P('#6FB25C', 'M-60,-150 C-66,-250 -40,-300 0,-302 C40,-300 66,-250 60,-150Z');
    s += `<path d="M22,-296 C52,-280 60,-220 56,-150 L60,-150 C66,-250 40,-300 22,-296Z" fill="#4E8F45"/>`;
    for (const [x, y] of [[-30, -250], [0, -270], [30, -250], [-36, -195], [0, -215], [36, -195]]) s += L(`M${x - 6},${y - 6} l6,6 l6,-6`, 3);
    // flower
    const fl = (a) => `<ellipse cx="${f1(28 + Math.cos(a) * 16)}" cy="${f1(-300 + Math.sin(a) * 16)}" rx="14" ry="10" transform="rotate(${a / R} ${f1(28 + Math.cos(a) * 16)} ${f1(-300 + Math.sin(a) * 16)})" fill="#FF7EA8" stroke="${INK}" stroke-width="4"/>`;
    for (let i = 0; i < 5; i++) s += fl(i * 72 * R);
    s += `<circle cx="28" cy="-300" r="8" fill="#FFD23F" stroke="${INK}" stroke-width="4"/>`;
    // pot
    s += P('#D9703F', 'M-80,-150 L80,-150 L66,0 Q0,8 -66,0Z');
    s += `<path d="M44,-148 L78,-148 L66,-2 Q55,0 40,1Z" fill="#B5552C"/>`;
    s += P('#D9703F', 'M-80,-150 L80,-150 L66,0 Q0,8 -66,0Z', 'fill="none"');
    s += Rc('#E58252', -96, -178, 192, 34, 8);
    s += face(0, -96, 1.15, Object.assign({ lid: '#D9703F' }, o));
    return s;
  },
  egg(o) {
    let s = E('#FFF6E4', 0, -120, 96, 128);
    s += `<path d="M50,-232 C96,-190 104,-90 66,-20 C90,-60 98,-160 50,-232Z" fill="#EADBC0"/>`;
    s += E('none', 0, -120, 96, 128);
    const c = o.crack == null ? 0.3 : o.crack;
    s += L(`M-40,-236 l14,24 l-12,14 l16,${16 + 30 * c} ${c > 0.4 ? 'l-14,22 l12,28' : ''}`, 4.5);
    if (o.bandaid) s += `<g transform="rotate(-30 -26 -196)">${Rc('#F2C39C', -66, -212, 80, 30, 12)}<rect x="-38" y="-206" width="24" height="18" fill="#E3A983"/></g>`;
    s += `<g transform="translate(-58 -228) rotate(-20)">${P('#FF7EA8', 'M0,0 l-30,-18 l0,36Z M0,0 l30,-18 l0,36Z')}<circle r="8" fill="#F35C8E" stroke="${INK}" stroke-width="4"/></g>`;
    s += face(0, -130, 1.15, Object.assign({ lid: '#FFF6E4', blush: 1 }, o));
    return s;
  },
  falafel(o) {
    let s = E('#9A5B2E', 0, -105, 108, 105);
    s += `<path d="M60,-190 C120,-140 116,-50 50,-4 C96,-60 100,-140 60,-190Z" fill="#7A4220"/>`;
    s += E('none', 0, -105, 108, 105);
    for (const [x, y, r] of [[-60, -160, 6], [-20, -186, 5], [40, -170, 7], [70, -110, 5], [-80, -90, 6], [-40, -40, 5], [30, -30, 6], [10, -150, 4]]) s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#6B3A1C"/><circle cx="${x + 2}" cy="${y + 1}" r="${r * .45}" fill="#5C8A3A"/>`;
    if (o.shades) {
      s += P(INK, 'M-82,-140 L-6,-140 Q-8,-104 -46,-102 Q-80,-104 -82,-140Z M6,-140 L82,-140 Q80,-104 44,-102 Q8,-104 6,-140Z');
      s += L('M-6,-136 L6,-136', 6);
      s += face(0, -118, 1.15, Object.assign({ shape: 'grin' }, o, { eyes: 'none' }));
      return s;
    }
    s += face(0, -118, 1.15, Object.assign({ lid: '#9A5B2E' }, o));
    return s;
  },
  ice(o) {
    const m = o.melt || 0, h = 200 * (1 - m * 0.55), w = 190 + m * 30;
    let s = P('#BFE6F5', `M${-w / 2},0 L${-w / 2},${-h + 24} Q${-w / 2},${-h} ${-w / 2 + 24},${-h} L${w / 2 - 24},${-h} Q${w / 2},${-h} ${w / 2},${-h + 24} L${w / 2},0Z`);
    s += `<path d="M${w / 2 - 40},${-h + 6} L${w / 2 - 6},${-h + 30} L${w / 2 - 6},-4 L${w / 2 - 40},-4Z" fill="#94CFE8"/>`;
    s += P('none', `M${-w / 2},0 L${-w / 2},${-h + 24} Q${-w / 2},${-h} ${-w / 2 + 24},${-h} L${w / 2 - 24},${-h} Q${w / 2},${-h} ${w / 2},${-h + 24} L${w / 2},0Z`);
    for (const [x, d] of [[-50, 18], [10, 30], [60, 14]]) s += P('#BFE6F5', `M${x - 10},-2 q10,${d + m * 30} 20,0Z`, 'stroke-width="4"');
    s += `<path d="M${-w / 2 + 16},${-h + 60} q8,-10 10,6 q-2,10 -10,-6z" fill="#7FC4E6"/>`;
    s += face(0, -h * 0.55, 1.05, Object.assign({ lid: '#BFE6F5' }, o));
    return s;
  },
  spray(o) {
    let s = Rc('#F7EEDB', -62, -230, 124, 230, 18);
    s += `<rect x="28" y="-226" width="30" height="222" fill="#E2D3B5"/>`;
    s += Rc('none', -62, -230, 124, 230, 18);
    s += Rc('#D64545', -62, -230, 124, 46, 12) + Rc('#D64545', -62, -40, 124, 40, 10);
    s += Rc('#B9BFC6', -34, -272, 68, 44, 10) + Rc('#8E959C', -14, -298, 28, 28, 6);
    s += `<circle cx="16" cy="-286" r="4" fill="${INK}"/>`;
    s += face(0, -130, 1.05, Object.assign({ lid: '#F7EEDB' }, o));
    return s;
  },
  manager(o) {
    // a rubber stamp: wooden handle, red base, glasses + mustache
    let s = E('#B98B62', 0, -262, 44, 40) + Rc('#B98B62', -24, -236, 48, 50, 10);
    s += P('#C9423A', 'M-120,-190 L120,-190 L126,-20 Q0,-8 -126,-20Z');
    s += `<path d="M70,-188 L120,-188 L126,-22 L78,-14Z" fill="#A8322C"/>`;
    s += P('none', 'M-120,-190 L120,-190 L126,-20 Q0,-8 -126,-20Z');
    s += Rc('#3B2A26', -132, -24, 264, 28, 8);
    s += face(0, -112, 1.25, Object.assign({ lid: '#C9423A' }, o));
    for (const sx of [-1, 1]) s += `<circle cx="${sx * 37}" cy="-112" r="34" fill="none" stroke="${INK}" stroke-width="6"/>`;
    s += L('M-4,-116 L4,-116', 6);
    s += P('#3B2A26', 'M-40,-70 Q-20,-84 0,-74 Q20,-84 40,-70 Q22,-60 0,-66 Q-22,-60 -40,-70Z');
    return s;
  },
};

// ---------- body. Angles in degrees, 0 = straight down, + = toward the character's front (right).
const BODY = {
  cactus: { torso: '#F07E74', limb: '#F07E74', shade: '#D45F5C', shoe: '#F07E74' },
  egg: { torso: '#5DB7E6', limb: '#5DB7E6', shade: '#3F98C8', shoe: '#E8553A' },
  ice: { torso: '#7B8BD6', limb: '#7B8BD6', shade: '#5E6DB8', shoe: '#F5F5F5' },
  falafel: { torso: '#F2B840', limb: '#F2B840', shade: '#D89A22', shoe: '#3E7BC4' },
  spray: { torso: '#3A3644', limb: '#3A3644', shade: '#2A2632', shoe: '#1E1714' },
  manager: { torso: '#AFC0EC', limb: '#AFC0EC', shade: '#93A5DA', shoe: '#1E1714', pants: '#3D3948', tie: '#2E3F8F' },
};
function limb(x, y, a1, a2, l1, l2) {
  const kx = x + Math.sin(a1 * R) * l1, ky = y + Math.cos(a1 * R) * l1;
  const ex = kx + Math.sin((a1 + a2) * R) * l2, ey = ky + Math.cos((a1 + a2) * R) * l2;
  return [[x, y], [kx, ky], [ex, ey]];
}
// o: {x,y,s,flip,kind, la:[a,b], ra:[a,b], ll:[a,b], rl:[a,b], lean, bob, face:{...}, hand:{r:'svg', l:'svg'}, sit}
function fig(o) {
  const k = o.kind, b = BODY[k], hipY = o.sit ? -150 : -250, shY = hipY - 170, bob = o.bob || 0;
  const la = o.la || [-12, 10], ra = o.ra || [12, -10], ll = o.ll || [-6, 4], rl = o.rl || [6, -4];
  let s = '';
  if (!o.noShadow) s += shadow(0, 0, 95);
  const legC = b.pants || b.limb;
  const legs = [ll, rl].map((l, i) => {
    const pts = limb((i ? 14 : -14), hipY + bob, l[0], l[1], o.sit ? 90 : 128, o.sit ? 110 : 122);
    const ft = pts[2];
    return tube(pts, legC, o.thin ? 12 : 30) + E(b.shoe, ft[0] + 14, ft[1] + 4, o.thin ? 24 : 30, o.thin ? 12 : 15);
  });
  s += legs[0] + legs[1];
  const torso = `M-34,${hipY + bob + 14} C-40,${hipY - 60} -38,${shY + 10} -28,${shY + bob} L28,${shY + bob} C38,${shY + 10} 40,${hipY - 60} 34,${hipY + bob + 14} Q0,${hipY + bob + 26} -34,${hipY + bob + 14}Z`;
  const armBack = tube(limb(-24, shY + bob + 16, la[0], la[1], 100, 96), b.limb, o.thin ? 11 : 26);
  const armFront = tube(limb(24, shY + bob + 16, ra[0], ra[1], 100, 96), b.limb, o.thin ? 11 : 26);
  const hand = (a, x) => { const p = limb(x, shY + bob + 16, a[0], a[1], 100, 96)[2]; return E(b.limb, p[0], p[1], o.thin ? 12 : 17, o.thin ? 12 : 17); };
  s += armBack + hand(la, -24) + (o.hand && o.hand.l ? (() => { const p = limb(-24, shY + bob + 16, la[0], la[1], 100, 96)[2]; return `<g transform="translate(${f1(p[0])} ${f1(p[1])})">${o.hand.l}</g>`; })() : '');
  s += P(b.torso, torso, o.thin ? 'transform="scale(0.7 1)"' : '');
  if (!o.thin) s += `<path d="M14,${shY + bob + 4} C30,${shY + 30} 32,${hipY - 40} 26,${hipY + bob + 16} L34,${hipY + bob + 14} C40,${hipY - 60} 38,${shY + 10} 28,${shY + bob}Z" fill="${b.shade}"/>`;
  s += P('none', torso, o.thin ? 'transform="scale(0.7 1)"' : '');
  if (k === 'manager') s += P(b.tie, `M-8,${shY + bob + 4} L8,${shY + bob + 4} L12,${shY + 110} L0,${shY + 128} L-12,${shY + 110}Z`, 'stroke-width="4"') + Rc(b.pants, -36, hipY + bob - 6, 72, 24, 6);
  s += armFront + hand(ra, 24);
  if (o.hand && o.hand.r) { const p = limb(24, shY + bob + 16, ra[0], ra[1], 100, 96)[2]; s += `<g transform="translate(${f1(p[0])} ${f1(p[1])})">${o.hand.r}</g>`; }
  s += `<g transform="translate(0 ${f1(shY + bob + 6)}) rotate(${o.tilt || 0})">${HEADS[k](o.face || {})}</g>`;
  if (o.hand && o.hand.over) s += o.hand.over;
  const sx = o.flip ? -1 : 1;
  return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${o.lean || 0}) scale(${f1(sx * (o.s || 1) * 100) / 100} ${o.s || 1})">${s}</g>`;
}
// walk cycle helper: phase in cycles
function walk(ph, amp = 1) {
  const a = Math.sin(ph * 2 * Math.PI);
  return { ll: [-24 * a * amp, Math.max(0, 30 * a) * amp], rl: [24 * a * amp, Math.max(0, -30 * a) * amp], la: [18 * a * amp, 12], ra: [-18 * a * amp, -12], bob: -Math.abs(Math.cos(ph * 2 * Math.PI)) * 10 * amp };
}

// ---------- props
const PROPS = {
  cv(len) { // long CV roll hanging from hands down to floor and along it
    let s = P('#FFFFFF', `M-60,0 L60,0 L60,${len} Q60,${len + 30} 30,${len + 30} L-200,${len + 30} L-200,${len}  L-60,${len}Z`);
    for (let y = 24; y < len; y += 26) s += L(`M-40,${y} L${y % 52 ? 30 : 40},${y}`, 3, '#B9B0A0');
    s += Rc('#F3EEE2', -68, -14, 136, 22, 10);
    return s;
  },
  folder: () => P('#E7B46F', 'M-70,-46 L-20,-46 L-10,-36 L70,-36 L70,46 L-70,46Z') + L('M-70,-24 L70,-24', 4) + L('M-46,0 L40,0 M-46,16 L30,16', 3, '#9C7444'),
  sandwich: () => P('#E0A458', 'M-50,-10 Q0,-44 50,-10Z') + P('#5C8A3A', 'M-52,-8 L52,-8 L46,2 L-46,2Z', 'stroke-width="4"') + P('#E0A458', 'M-50,2 L50,2 Q48,20 0,22 Q-48,20 -50,2Z'),
  phone: () => Rc('#2A2632', -20, -38, 40, 76, 8) + `<rect x="-13" y="-30" width="26" height="54" rx="3" fill="#6FA8DC"/>`,
  ticket: (n = '017') => `<g transform="rotate(-8)">${Rc('#FFFFFF', -40, -26, 80, 52, 4)}${TX(n, 0, 12, 34)}</g>`,
  coffee: () => P('#FFFFFF', 'M-26,-36 L26,-36 L22,10 Q0,16 -22,10Z') + L('M26,-24 q20,4 2,22', 6) + E('#7A4A2A', 0, -36, 24, 6, 'stroke-width="4"'),
  tea: () => P('#F3EEE2', 'M-22,-50 L22,-50 L18,10 L-18,10Z') + `<path d="M-19,-24 L19,-24 L18,8 L-18,8Z" fill="#B5492F"/>` + P('none', 'M-22,-50 L22,-50 L18,10 L-18,10Z') + E('#D8D0BE', 0, 12, 34, 8),
  steam: (t) => [0, 1].map(i => L(`M${-8 + i * 16},-60 q${10 * Math.sin(t * 3 + i)},-20 0,-40 q${-10 * Math.sin(t * 3 + i)},-20 0,-40`, 4, '#FFFFFF')).join(''),
  smoke: (t, n = 4) => { let s = ''; for (let i = 0; i < n; i++) { const p = (t * 0.6 + i / n) % 1; s += `<circle cx="${f1(Math.sin(p * 7 + i) * 30)}" cy="${f1(-p * 260)}" r="${f1(24 + p * 40)}" fill="#8E8A92" stroke="${INK}" stroke-width="5" opacity="${f1(1 - p)}"/>`; } return s; },
  bandaid: () => Rc('#F2C39C', -40, -14, 80, 28, 12),
  trash: () => P('#8E959C', 'M-60,-120 L60,-120 L48,0 L-48,0Z') + L('M-30,-100 L-24,-16 M0,-100 L0,-16 M30,-100 L24,-16', 4, '#6B7178') + Rc('#6B7178', -70, -134, 140, 18, 6),
  pc: (on) => Rc('#2A2632', -110, -170, 220, 150, 12) + `<rect x="-96" y="-156" width="192" height="122" rx="4" fill="${on ? '#6FA8DC' : '#1E1714'}"/>` + Rc('#4A4552', -16, -20, 32, 24) + Rc('#4A4552', -60, 2, 120, 16, 6),
  desk: (w = 640) => Rc('#B5552C', -w / 2, -170, w, 30, 6) + Rc('#8C3E1E', -w / 2 + 20, -140, 120, 140, 4) + Rc('#8C3E1E', w / 2 - 140, -140, 120, 140, 4) + L(`M${-w / 2 + 50},-80 L${-w / 2 + 110},-80 M${w / 2 - 110},-80 L${w / 2 - 50},-80`, 5),
  chair: () => Rc('#3A3644', -70, -280, 140, 170, 30) + Rc('#2A2632', -80, -120, 160, 26, 10) + L('M0,-94 L0,-20 M-50,-6 L50,-6', 10, '#2A2632'),
  table: () => E('#5E7C80', 0, -230, 190, 34) + `<path d="M-190,-230 Q0,-180 190,-230 L190,-214 Q0,-168 -190,-214Z" fill="#4C6669"/>` + L('M0,-200 L0,-10', 14) + E(INK, 0, -6, 70, 10),
  puddle: (w = 1) => `<g transform="scale(${w} 1)">${P('#BFE6F5', 'M-150,0 Q-160,-26 -100,-28 Q-40,-44 20,-30 Q110,-40 150,-14 Q160,10 90,12 Q0,22 -90,14 Q-150,14 -150,0Z')}<path d="M40,-24 q40,-4 70,8" stroke="#FFFFFF" stroke-width="5" fill="none" stroke-linecap="round"/></g>`,
  silhouette: (h = 1, col = '#7E7488', i = 0) => {
    const HC = ['#C9B8A0', '#A8C4B8', '#D8C27A', '#B9A9C9', '#C7A08C', '#9FB5C9'][i % 6];
    const BC = ['#7E7488', '#6F7F96', '#8A7A6E', '#6E8A78'][i % 4];
    const k = i % 4, t = (typeof NOW !== 'undefined' ? NOW : 0), sw = Math.sin(t * 1.3 + i) * 3;
    let head;
    if (k === 0) head = Rc(HC, -48, -400, 96, 100, 14);
    else if (k === 1) head = E(HC, 0, -350, 50, 54);
    else if (k === 2) head = Rc(HC, -36, -420, 72, 120, 30) + Rc('#8A8A8A', -20, -440, 40, 22, 6);
    else head = P(HC, 'M-46,-300 L-40,-400 L40,-400 L46,-300Z') + Rc('#B5643C', -52, -414, 104, 22, 8);
    const ey = k === 2 ? -368 : -352, bored = (i % 3 === 0);
    const face = '<circle cx="-16" cy="' + ey + '" r="6" fill="' + INK + '"/><circle cx="16" cy="' + ey + '" r="6" fill="' + INK + '"/>' +
      (bored ? L('M-26,' + (ey - 8) + ' l20,4 M26,' + (ey - 8) + ' l-20,4', 5) : '') + L('M-12,' + (ey + 24) + ' l24,0', 5);
    const g = '<g transform="rotate(' + sw.toFixed(2) + ' 0 -150)">' +
      L('M-14,-150 L-20,-4', 13, INK) + L('M14,-150 L20,-4', 13, INK) + L('M-14,-150 L-20,-4', 7, BC) + L('M14,-150 L20,-4', 7, BC) +
      P(BC, 'M-34,-290 Q-38,-150 -28,-140 L28,-140 Q38,-150 34,-290Z') +
      L('M-30,-270 Q-48,-210 -30,-170', 13, INK) + L('M30,-270 Q48,-210 30,-170', 13, INK) + L('M-30,-270 Q-48,-210 -30,-170', 7, BC) + L('M30,-270 Q48,-210 30,-170', 7, BC) +
      head + face + '</g>' + E(INK, -22, 0, 18, 8) + E(INK, 22, 0, 18, 8);
    return '<g transform="scale(' + h + ')"><ellipse cx="0" cy="4" rx="60" ry="10" fill="#000" opacity="0.12"/>' + g + '</g>';
  },
};

// ---------- backgrounds 1920x1080
const W = 1920, H = 1080;
const BG = {
  office(later) {
    let s = `<rect width="${W}" height="${H}" fill="#F1DDC0"/><rect y="0" width="${W}" height="60" fill="#E3C9A6"/>`;
    s += `<rect y="${H - 260}" width="${W}" height="260" fill="#B98B62"/>` + L(`M0,${H - 260} L${W},${H - 260}`, 6);
    s += Rc('#BFE3EE', 1180, 150, 520, 360, 6) + L('M1440,150 L1440,510 M1180,330 L1700,330', 8) + `<path d="M1200,500 L1260,380 L1320,420 L1380,330 L1440,500Z" fill="#A9D3DF"/>`;
    s += Rc('#E7B46F', 1180, 500, 520, 26, 6);
    s += Rc('#9AA3AC', 220, 400, 210, 420, 8) + [470, 590, 710].map(y => Rc('#B9BFC6', 240, y - 50, 170, 100, 6) + L(`M300,${y} L350,${y}`, 6)).join('');
    s += Rc('#C98A4B', 560, 180, 200, 150, 6) + `<rect x="580" y="200" width="160" height="110" fill="#F3C98B"/><circle cx="640" cy="240" r="20" fill="#D9703F"/><path d="M590,310 L640,260 L690,300 L730,270 L730,310Z" fill="#7A9A4E"/>`;
    s += P('#D9703F', 'M860,820 L960,820 L948,700 L872,700Z') + P('#6FB25C', 'M910,700 Q850,620 870,560 Q900,620 910,700 Q930,600 970,580 Q960,650 910,700Z');
    if (later) s += P('#F7EEDB', 'M60,820 L60,330 L160,330 L160,820Z') + E('#E0A458', 140, 580, 10, 10);
    return s;
  },
  gov() {
    let s = `<rect width="${W}" height="${H}" fill="#D9D9B8"/><rect width="${W}" height="420" fill="#C9C9A4"/>`;
    s += `<rect y="${H - 240}" width="${W}" height="240" fill="#A8A68A"/>` + L(`M0,${H - 240} L${W},${H - 240}`, 6);
    for (let x = 0; x < W; x += 160) s += L(`M${x},${H - 240} L${x - 80},${H}`, 3, '#96947A');
    s += Rc('#8C6B4A', 1460, 300, 400, 540, 6) + Rc('#CFE8EE', 1500, 340, 320, 220, 6) + Rc('#C9B08A', 1460, 560, 400, 40, 4);
    s += Rc('#FFFFFF', 1520, 210, 280, 70, 10) + TX('شباك 3', 1660, 262, 46);
    s += Rc('#F7EEDB', 120, 150, 260, 200, 6) + L('M160,200 L340,200 M160,240 L320,240 M160,280 L300,280', 6, '#B9B0A0');
    s += `<g transform="translate(900 150)">${E('#B9BFC6', 0, 0, 70, 70)}${L('M-56,0 L56,0 M0,-56 L0,56', 10, '#8E959C')}${E('#8E959C', 0, 0, 14, 14)}</g>`;
    s += Rc('#E0A458', 560, 80, 220, 220, 110) + L('M670,190 L670,120 M670,190 L720,210', 8);
    return s;
  },
  cafe() {
    let s = `<rect width="${W}" height="${H}" fill="#E8D9B5"/><rect width="${W}" height="96" fill="#D9C79E"/>`;
    s += `<rect y="720" width="${W}" height="${H - 720}" fill="#B98B62"/>` + L(`M0,720 L${W},720`, 6);
    s += `<rect y="480" width="${W}" height="240" fill="#9DC0B8"/>` + L(`M0,480 L${W},480`, 6);
    for (let x = 0; x <= W; x += 192) s += L(`M${x},480 L${x},720`, 4, '#86AAA2');
    s += L(`M0,600 L${W},600`, 4, '#86AAA2');
    s += P('#F0C78A', 'M1350,480 L1350,200 Q1350,100 1520,100 Q1690,100 1690,200 L1690,480Z') + Rc('#C98A4B', 1460, 330, 80, 90);
    s += Rc('#C98A4B', 290, 190, 220, 270, 6) + `<rect x="314" y="214" width="172" height="222" fill="#F7EEDB"/><circle cx="400" cy="300" r="36" fill="#7A6A58"/><path d="M330,436 Q400,330 470,436Z" fill="#7A6A58"/>`;
    s += L('M910,0 L910,150', 5) + P('#E0A458', 'M860,150 L960,150 L990,220 L830,220Z');
    return s;
  },
  flat(col) { return `<rect width="${W}" height="${H}" fill="${col}"/><rect y="820" width="${W}" height="260" fill="#00000014"/>`; },
};
