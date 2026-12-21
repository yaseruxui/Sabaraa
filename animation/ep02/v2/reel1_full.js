// Episode 02 v2 scenes. Test build covers: open, egg, int.
let NOW = 0;
const cl = x => x < 0 ? 0 : x > 1 ? 1 : x;
const sm = x => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t, a, b) => sm((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const ob = x => { x = cl(x); const c = 1.7; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const talk = who => { const a = ENV[who]; if (!a) return 0; const v = a[Math.floor(NOW * 30)] || 0; return v < 0.06 ? 0 : Math.min(1, v * 1.5); };
const AT = i => CLIPS[i].at, END = i => CLIPS[i].at + CLIPS[i].b - CLIPS[i].a;
const TXa = (txt, x, y, size, fill = INK, sw = 0, stroke = INK) => TX(txt, x, y, size, fill, sw ? `stroke="${stroke}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round"` : '');
// camera: look at (cx,cy) with zoom z; world is drawn in its own coords
const camAt = (inner, cx, cy, z) => `<g transform="translate(960 540) scale(${z.toFixed(4)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})">${inner}</g>`;
const shake = (t, a, d, amp) => (t > a && t < a + d) ? Math.sin(t * 90) * amp * (1 - (t - a) / d) : 0;

// ---------------- fridge-world items (extras), flat style ----------------
function ITEM(kind, x, y, s = 1, o = {}) {
  const ph = (o.ph || 0), bob = Math.sin(NOW * 2 + ph) * 3, lk = o.look || 0;
  let body = '', fy = -150;
  if (kind === 'yogurt') { body = P('#FFFFFF', 'M-48,-170 L48,-170 L38,-30 L-38,-30Z') + Rc('#6FB7E0', -54, -186, 108, 20, 6) + P('#BFE3F5', 'M-44,-120 L44,-120 L40,-80 L-40,-80Z', 'stroke="none"'); fy = -128; }
  if (kind === 'jam') { body = Rc('#C8433A', -46, -170, 92, 140, 22) + Rc('#E8C25A', -50, -190, 100, 26, 6) + P('#F3E6C8', 'M-30,-120 L30,-120 L30,-80 L-30,-80Z'); fy = -140; }
  if (kind === 'pickle') { body = Rc('#9CC97A', -44, -180, 88, 150, 26) + Rc('#5A7A3A', -48, -198, 96, 24, 6) + E('#6E9E4A', -14, -110, 9, 22, 'stroke="none"') + E('#6E9E4A', 16, -96, 9, 22, 'stroke="none"'); fy = -150; }
  if (kind === 'juice') { body = Rc('#F2A23A', -40, -200, 80, 170, 6) + P('#F2A23A', 'M-40,-200 L0,-232 L40,-200Z') + E('#FFD45A', 0, -100, 24, 24); fy = -160; }
  if (kind === 'butter') { body = Rc('#F8E08A', -60, -110, 120, 80, 10) + P('#FFF4C6', 'M-50,-104 L50,-104 L50,-96 L-50,-96Z', 'stroke="none"'); fy = -84; }
  if (kind === 'ketchup') { body = P('#D83A2E', 'M-36,-30 L-40,-150 Q-40,-180 -16,-186 L16,-186 Q40,-180 40,-150 L36,-30Z') + Rc('#F4F1EA', -10, -214, 20, 30, 4) + Rc('#F4F1EA', -26, -120, 52, 34, 6); fy = -158; }
  const eyes = o.closed ? L(`M${-18 + lk},${fy} q7,5 14,0 M${4 + lk},${fy} q7,5 14,0`, 5) : `<circle cx="${-12 + lk}" cy="${fy}" r="6" fill="${INK}"/><circle cx="${12 + lk}" cy="${fy}" r="6" fill="${INK}"/>`;
  const mood = o.happy ? L(`M-12,${fy + 22} q12,12 24,0`, 5) : o.sad ? L(`M-12,${fy + 28} q12,-10 24,0`, 5) : L(`M-10,${fy + 24} l20,0`, 5);
  const legs = L('M-18,-30 L-20,0 M18,-30 L20,0', 9) + E(INK, -24, 0, 12, 6) + E(INK, 24, 0, 12, 6);
  return `<g transform="translate(${x} ${y + bob}) scale(${s * (o.flip ? -1 : 1)} ${s})">${E('#000', 0, 2, 50, 7, 'opacity="0.13" stroke="none"')}${legs}${body}${eyes}${mood}${o.top || ''}</g>`;
}

// giant human hand; fingers point to local -x, arm runs to +x
function HAND(x, y, s, rot, grip = 0) {
  const sk = '#F2C29A', sk2 = '#E0A97E';
  let h = Rc('#3D6FA8', 60, -62, 1400, 124, 20) + Rc('#E9EEF2', 40, -70, 50, 140, 12) + Rc(sk, -70, -72, 130, 144, 50);
  const fl = 95 - 55 * grip;
  [-54, -18, 18, 54].forEach((fy, i) => { h += Rc(sk, -70 - fl + (i % 3 ? 0 : 10), fy - 17, fl + 20, 34, 17); });
  h += `<g transform="rotate(${-40 + 40 * grip} -30 -66)">${Rc(sk, -100, -84, 90, 34, 17)}</g>` + L('M10,-40 q-14,40 0,80', 4, sk2);
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${h}</g>`;
}

// POV close-up: the viewer's own arm opens the fridge; door hinged on the right swings toward the camera
function POVFRIDGE(t, k, reach) {
  const an = k * 1.72, ca = Math.cos(an), sa = Math.sin(an);
  const HX = 1370, W = 800, T0 = 70, B0 = 1110;
  const P = u => [HX - W * u * ca, T0 - 230 * sa * u, B0 + 230 * sa * u]; // x, top, bottom at fraction u from hinge
  let g = Rc('#1E2442', -400, -400, 2800, 1900, 0);
  for (let x = -400; x < 2400; x += 120) g += L(`M${x},-400 L${x},860`, 3, '#283055');
  for (let y = -380; y < 860; y += 120) g += L(`M-400,${y} L2400,${y}`, 3, '#283055');
  g += Rc('#3A2E3A', -400, 860, 2800, 700, 0) + Rc('#4A5578', -400, 830, 1000, 40, 8) + Rc('#4A5578', 1420, 830, 1100, 40, 8);
  // fridge body + lit interior
  g += Rc('#7E8AAA', 540, 40, 860, 1100, 30);
  g += `<rect x="580" y="96" width="770" height="1000" rx="16" fill="#FFF4C6" stroke="${INK}" stroke-width="6"/>`;
  [330, 560, 800].forEach(y => { g += Rc('#DDEBF2', 590, y, 750, 16, 6); });
  g += Rc('#F4F7FA', 640, 180, 70, 150, 10) + Rc('#5B8FD0', 640, 180, 70, 34, 10);              // milk
  g += Rc('#C8433A', 760, 248, 60, 82, 10) + Rc('#7FB069', 850, 258, 56, 72, 10);               // jars
  g += Rc('#F1E3B8', 990, 470, 220, 90, 14) + Rc('#E3A33B', 700, 700, 70, 100, 12);              // cheese box, juice
  // tiny frozen eyes peeking from the shelves
  [[720, 730], [1060, 500], [800, 290], [1180, 740]].forEach(([x, y]) => { g += E('#FFFFFF', x, y, 13, 13) + E('#FFFFFF', x + 26, y, 13, 13) + E(INK, x + 3, y + 2, 5, 5, 'stroke="none"') + E(INK, x + 29, y + 2, 5, 5, 'stroke="none"'); });
  // spill of light on the floor and wall
  if (k > 0.03) g += `<path d="M580,1096 L-400,1500 L2400,1500 L1360,1096Z" fill="#FFF0B0" opacity="${(0.45 * k).toFixed(2)}"/><path d="M580,96 L-400,-200 L-400,1100 L580,1096Z" fill="#FFF0B0" opacity="${(0.22 * k).toFixed(2)}"/>`;
  // the door
  const [fx, ft, fb] = P(1), inner = ca < 0;
  g += `<path d="M${HX},${T0} L${fx.toFixed(1)},${ft.toFixed(1)} L${fx.toFixed(1)},${fb.toFixed(1)} L${HX},${B0}Z" fill="${inner ? '#E9EEF4' : '#8C98B8'}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  if (!inner) {
    const [mx, mt] = P(0.5), [m2x, m2t] = P(0.3);
    g += E('#E0645A', mx, mt + 300 + 230 * sa * 0.5 * 0.3, 26 * (1 + 0.3 * sa), 26 * (1 + 0.3 * sa)) + E('#F1C24B', m2x, m2t + 620, 22, 22);
  } else {
    [0.3, 0.55, 0.8].forEach(v => { const a = P(0.06), b = P(0.94); const ya = a[1] + (a[2] - a[1]) * v, yb = b[1] + (b[2] - b[1]) * v; g += L(`M${a[0].toFixed(1)},${ya.toFixed(1)} L${b[0].toFixed(1)},${yb.toFixed(1)}`, 10, '#C9D6E2'); });
  }
  // handle
  const [hx, ht, hb] = P(0.9), hy0 = ht + (hb - ht) * 0.36, hy1 = ht + (hb - ht) * 0.6;
  if (!inner) g += `<path d="M${hx.toFixed(1)},${hy0.toFixed(1)} L${hx.toFixed(1)},${hy1.toFixed(1)}" stroke="${INK}" stroke-width="${(34 + 14 * sa).toFixed(1)}" stroke-linecap="round"/><path d="M${hx.toFixed(1)},${hy0.toFixed(1)} L${hx.toFixed(1)},${hy1.toFixed(1)}" stroke="#C9D2E2" stroke-width="${(20 + 10 * sa).toFixed(1)}" stroke-linecap="round"/>`;
  // the arm: from the bottom-right corner (the viewer) to the handle
  const gx = inner ? fx - 10 : hx, gy = (hy0 + hy1) / 2;
  const rr = Math.min(1, Math.max(0, (an - 1.45) / 0.25)), sx = 2150, sy = 1420, bx = lerp(sx - 120, gx, reach), by = lerp(sy - 120, gy, reach), ang = Math.atan2(sy - by, sx - bx), tx = bx + Math.cos(ang) * 1700 * rr, ty = by + Math.sin(ang) * 1700 * rr;
    const len = Math.hypot(sx - bx, sy - by) + 300, sc = 1.05 + 0.25 * sa;
  const sk = '#F2C29A', sk2 = '#D99B6E', grip = reach > 0.97 ? 1 : 0;
  let h = `<path d="M40,-70 L${len},-150 L${len},150 L40,70Z" fill="#3D6FA8" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` + L(`M120,-40 L${len * 0.6},-60`, 6, '#5A8BC4') + Rc('#E9EEF2', 18, -80, 56, 160, 14);
  h += `<path d="M20,-62 C-40,-80 -110,-70 -130,-30 L-130,40 C-110,72 -40,78 20,62Z" fill="${sk}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
  if (grip) [-45, -15, 15, 45].forEach(fy => { h += `<path d="M-118,${fy - 15} q-54,0 -54,15 q0,15 54,15" fill="${sk}" stroke="${INK}" stroke-width="6"/>`; });
  else [-48, -17, 14, 45].forEach((fy, i) => { h += Rc(sk, -205 + (i % 3 ? 0 : 14), fy - 14, 100, 28, 14); });
  h += `<path d="M-10,-58 C-50,-92 -120,-96 -160,-70 C-150,-50 -100,-46 -50,-40Z" fill="${sk}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` + L('M-10,-30 q-18,30 0,60', 5, sk2);
  g += `<g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${(ang * 180 / Math.PI).toFixed(1)}) scale(${sc.toFixed(3)}) translate(150 0)">${h}</g>`;
  if (grip && !inner) g += `<path d="M${hx.toFixed(1)},${hy0.toFixed(1)} L${hx.toFixed(1)},${hy1.toFixed(1)}" stroke="${INK}" stroke-width="${(34 + 14 * sa).toFixed(1)}" stroke-linecap="round"/><path d="M${hx.toFixed(1)},${hy0.toFixed(1)} L${hx.toFixed(1)},${hy1.toFixed(1)}" stroke="#C9D2E2" stroke-width="${(20 + 10 * sa).toFixed(1)}" stroke-linecap="round"/>`;
  return g;
}
// fridge citizens around the agency; fz = frozen (door open)
function CITIZENS(t, fz, mv) {
  const out = [], put = (svg) => out.push(svg);
  const w = mv * 160;
  put(`<g transform="rotate(${fz ? -6 : 0} 1760 880)">${ITEM('pickle', 1760 + w, 880, 0.85, { ph: 1 })}</g>`);
  put(`<g transform="rotate(${fz ? 5 : 0} 1990 880)">${ITEM('yogurt', 1990 + w * 0.5, 880, 0.85, { flip: 1, ph: 2, happy: !fz })}</g>`);
  put(L('M2140,880 L2140,600 q0,-30 30,-30', 8) + Rc('#E9EEF2', 2150, 560, 60, 30, 10));
  put(ITEM('butter', 2250, 880, 0.9, { flip: 1, closed: fz ? 0 : 1 }) + ITEM('ketchup', 2400, 880, 0.85, { flip: 1, ph: 3 }));
  put(RG('egg', { x: 2570, y: 880, s: 0.62, arms: { l: [150, -6], r: [fz ? 170 : 150, 6] }, head: { face: fz ? 'fShock' : 'fNerv' }, top: `<g transform="translate(0 -232) scale(0.42)">${[0,1,2,3,4,5].map(i => Rc(i % 2 ? '#FFFFFF' : '#F3EEE2', -70 + (i % 3) * 6, -60 - i * 46, 140, 46, 4)).join('')}</g>` }));
  return out.join('');
}
// eyes glowing in the dark (screen space): [worldX, worldY] of each citizen's eyes
const CIT_EYES = [[1760, 752], [1990, 771], [2250, 804], [2400, 746], [2570, 778], [1640, 742]];

// ---------------- places ----------------
const PL = {
  // apartment building at night; the lit 3rd-floor window is at (1240, 610)
  building(t) {
    let s = `<rect x="-2000" y="-1500" width="6000" height="4000" fill="#2A2F55"/>`;
    for (let i = 0; i < 40; i++) { const x = (i * 397) % 1920, y = (i * 211) % 420; s += `<circle cx="${x}" cy="${y}" r="${2 + (i % 3)}" fill="#FFF6D8" opacity="${0.5 + 0.5 * Math.sin(t * 2 + i)}"/>`; }
    s += `<circle cx="1620" cy="150" r="70" fill="#FFF1C2" stroke="${INK}" stroke-width="6"/>`;
    s += Rc('#B9A88E', 760, 220, 820, 1000, 0) + Rc('#A49378', 760, 220, 820, 40, 0);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) {
      const x = 820 + c * 190, y = 300 + r * 160, lit = (r === 2 && c === 2);
      s += Rc(lit ? '#FFD86A' : ((r + c) % 3 ? '#3D4470' : '#E8B85A'), x, y, 120, 100, 6) + L(`M${x + 60},${y} L${x + 60},${y + 100}`, 5);
    }
    s += TXa('الدور التالت', 1240, 700 + 70, 34, '#FFF', 8);
    s += Rc('#6B5A48', 1060, 1000, 160, 220, 0) + `<rect x="0" y="1080" width="1920" height="10" fill="${INK}"/>`;
    return s;
  },
  // kitchen with the fridge at (960, 560); door opens with k (0..1)
  kitchen(k, t) {
    let s = `<rect x="-2000" y="-1500" width="6000" height="4000" fill="#F2D9B6"/>`;
    for (let x = -200; x < 2200; x += 120) for (let y = 120; y < 620; y += 120) s += `<rect x="${x}" y="${y}" width="120" height="120" fill="none" stroke="#E4C59C" stroke-width="4"/>`;
    s += Rc('#C98E5A', -100, 760, 2200, 400, 0) + Rc('#E9EEF2', -100, 720, 760, 60, 8) + Rc('#E9EEF2', 1260, 720, 860, 60, 8);
    s += Rc('#A8673A', -60, 780, 640, 300, 0) + Rc('#A8673A', 1300, 780, 640, 300, 0);
    // fridge body
    s += Rc('#F4F7F9', 700, 120, 520, 900, 30) + L('M700,420 L1220,420', 6);
    // inside (always drawn, hidden by the door until it swings)
    s += Rc('#E7F6FF', 712, 132, 496, 876, 22) + `<rect x="712" y="132" width="496" height="876" fill="#FFF8D8" opacity="${(0.7 * k).toFixed(2)}"/>`;
    for (let y = 300; y < 1000; y += 180) s += L(`M720,${y} L1200,${y}`, 6, '#9CC8DA');
    s += E('#F4E3A0', 880, 560, 70, 40) + Rc('#FFFFFF', 1020, 460, 70, 120, 10) + Rc('#C8433A', 800, 760, 80, 100, 18) + Rc('#F2EAD0', 1000, 860, 150, 90, 10);
    if (k > 0.05) s += `<g opacity="${(0.45 * k).toFixed(2)}"><path d="M1208,140 L2400,-300 L2400,1500 L1208,1000Z" fill="#FFF6C8"/></g>`;
    // door: left hinge, free edge swings toward camera
    const an = k * Math.PI * 0.62, ex = 700 + 520 * Math.cos(an), dy = Math.sin(an) * 80, inner = ex < 700;
    s += P(inner ? '#DDE5EA' : '#F4F7F9', `M700,120 L${ex},${120 - dy} L${ex},${1020 + dy} L700,1020Z`);
    if (!inner) {
      const hx = ex - 70 * Math.cos(an);
      s += L(`M700,420 L${ex},${420 - dy * 0.2}`, 6) + Rc('#D7DEE4', hx - 13, 200, 26, 180, 12) + Rc('#D7DEE4', hx - 13, 470, 26, 220, 12);
      if (k < 0.2) s += E('#E86A9A', 820, 260, 26, 26) + Rc('#FFD45A', 900, 600, 60, 46, 8) + E('#6BB5E0', 1000, 820, 24, 24);
    } else for (let y = 380; y < 1000; y += 200) s += L(`M700,${y} L${ex},${y - dy * 0.3}`, 10, '#B9C6CF');

    return s;
  },
  // inside the fridge: a wide shelf world 0..4200
  shelf(t, o = {}) {
    let s = `<rect x="-2000" y="-1500" width="8400" height="4000" fill="#DCEFF6"/>`;
    for (let i = 0; i < 9; i++) s += `<path d="M${i * 520},-200 L${i * 520 + 220},-200 L${i * 520 + 420},1100 L${i * 520 + 60},1100Z" fill="#FFFFFF" opacity="0.28"/>`;
    s += Rc('#BFE0EC', -200, 880, 4600, 40, 0) + `<rect x="-200" y="920" width="4600" height="300" fill="#CFE7F0"/>` + L('M-200,880 L4400,880', 6) + L('M-200,920 L4400,920', 4, '#9CC8DA');
    // back props
    s += o.noMilk ? `<ellipse cx="215" cy="878" rx="80" ry="10" fill="none" stroke="#9CC8DA" stroke-width="6" stroke-dasharray="14 10"/>` : Rc('#FFFFFF', 140, 560, 150, 320, 16) + Rc('#6FB7E0', 140, 520, 150, 60, 10) + TXa('لبن', 215, 740, 46, '#2A6FA0');
    s += E('#F4E3A0', 470, 830, 110, 50) + E('#FFF6D0', 470, 815, 80, 30, 'stroke="none"');
    // the OLD cheese box at 900
    const fly = `<g transform="translate(${960 + Math.sin(t * 7) * 60} ${520 + Math.cos(t * 9) * 30})">${E(INK, 0, 0, 10, 8)}${E('#FFFFFF', -8, -8, 9, 5, 'opacity="0.8"')}${E('#FFFFFF', 8, -8, 9, 5, 'opacity="0.8"')}</g>`;
    s += Rc('#F3EAD2', 760, 640, 400, 240, 20) + Rc('#E2D4B0', 740, 600, 440, 60, 14) + TXa('جبنة', 960, 780, 70, '#7A6A40');
    s += E('#9DBE6A', 820, 700, 30, 18, 'stroke="none"') + E('#9DBE6A', 1100, 820, 40, 22, 'stroke="none"') + E('#8CAE5A', 1000, 640, 26, 12, 'stroke="none"');
    s += TXa('انتهت 2019', 960, 850, 30, '#B04A3A');
    s += fly;
    // jars between
    s += Rc('#C8433A', 1300, 720, 120, 160, 26) + Rc('#E8C25A', 1294, 700, 132, 30, 8);
    s += Rc('#9CC97A', 1480, 680, 110, 200, 26) + Rc('#5A7A3A', 1474, 660, 122, 30, 8);
    // THE AGENCY building at 2300..3300
    s += GOV(2800, 880, t, o);
    // butter + ketchup after
    s += Rc('#F8E08A', 3500, 800, 220, 80, 12) + P('#D83A2E', 'M3820,880 L3814,700 Q3814,660 3850,654 L3890,654 Q3926,660 3926,700 L3920,880Z');
    return s;
  },
  drawer(t) {
    let s = `<rect x="-2000" y="-1500" width="6000" height="4000" fill="#CFE7F0"/>`;
    s += Rc('#E9F6FB', 260, 260, 1400, 700, 40) + `<rect x="300" y="320" width="1320" height="600" fill="#BFE0EC" opacity="0.5"/>`;
    s += TXa('درج الخضار', 960, 220, 64, '#3A6A80', 10, '#FFFFFF');
    // sad moldy cucumber
    s += `<g transform="translate(860 760) rotate(-8)">${Rc('#6E9E4A', -260, -70, 520, 140, 70)}${E('#9DBE6A', -120, -20, 40, 20, 'stroke="none"')}${E('#B7A86A', 140, 20, 46, 22, 'stroke="none"')}${L('M-60,-20 q14,-10 28,0 M40,-20 q14,-10 28,0', 6)}${L('M-20,30 q30,-22 60,0', 6)}<path d="M-40,0 q-6,14 0,22 q6,-8 0,-22z" fill="#9AD8F0" stroke="${INK}" stroke-width="4" transform="translate(0 ${(t * 60) % 60})"/></g>`;
    { const wv = Math.sin(t * 6) * 22; s += `<g transform="rotate(${wv} 1010 712)">${L('M1010,712 L1060,570', 10)}<circle cx="1060" cy="566" r="20" fill="#6E9E4A" stroke="${INK}" stroke-width="5"/></g>` + L('M700,740 L640,690', 10) + `<circle cx="640" cy="688" r="18" fill="#6E9E4A" stroke="${INK}" stroke-width="5"/>`;
      s += `<g transform="translate(590 620) rotate(-14)">${Rc('#E8C25A', -110, -80, 220, 150, 8)}${Rc('#D9B04A', -110, -100, 90, 30, 6)}${TXa('2015', 0, 20, 52, '#8A5A2A')}${L('M-80,50 L80,50', 4, '#B08A3A')}</g>` + `<circle cx="640" cy="688" r="18" fill="#6E9E4A" stroke="${INK}" stroke-width="5"/>`; }
    s += `<g transform="translate(1320 820)">${E('#D8574A', 0, 0, 110, 90)}${E('#9DBE6A', -40, -30, 30, 18, 'stroke="none"')}${E('#8E7A5A', 30, 20, 34, 20, 'stroke="none"')}${L('M-40,-10 l20,0 M20,-10 l20,0', 6)}${L('M-20,40 q20,-14 40,0', 6)}</g>`;
    const fx = 960 + Math.sin(t * 5) * 300, fy = 420 + Math.cos(t * 7) * 90;
    s += `<g transform="translate(${fx} ${fy})">${E(INK, 0, 0, 12, 10)}${E('#FFFFFF', -10, -10, 11, 6, 'opacity="0.8"')}${E('#FFFFFF', 10, -10, 11, 6, 'opacity="0.8"')}</g>`;
    return s;
  },
  // the agency lobby (queue) and the office
  lobby(t, o = {}) {
    let s = `<rect x="-2000" y="-1500" width="6000" height="4000" fill="#E9DFC8"/>`;
    s += `<rect x="-2000" y="820" width="6000" height="600" fill="#BBAE92"/>` + L('M-2000,820 L4000,820', 6);
    for (let x = -1000; x < 4000; x += 160) s += L(`M${x},820 L${x - 80},1100`, 3, '#A89C80');
    s += Rc('#8A6A4A', 1500, 300, 360, 520, 10) + Rc('#CFE7F0', 1540, 360, 280, 180, 8) + Rc('#FFFFFF', 1560, 250, 240, 70, 12) + TXa('شبّاك 3', 1680, 302, 46);
    s += `<circle cx="1180" cy="200" r="70" fill="#FFFFFF" stroke="${INK}" stroke-width="6"/>` + L(`M1180,200 L1180,150 M1180,200 L${1180 + Math.cos(t) * 40},${200 + Math.sin(t) * 40}`, 6);
    // job poster
    if (!o.noPoster) s += `<g transform="translate(560 330) rotate(-3)">${Rc('#FFF6D8', -170, -150, 340, 300, 10)}${TXa('مطلوب', 0, -80, 60, '#C8433A')}${TXa('حارس/ة', 0, -10, 50)}${TXa('باب التلاجة', 0, 50, 50)}${E('#C8433A', 140, -130, 14, 14)}</g>`;
    return s;
  },
  office(t, o = {}) {
    let s = `<rect x="-2000" y="-1500" width="6000" height="4000" fill="#E3D3B4"/>`;
    s += `<rect x="-2000" y="830" width="6000" height="600" fill="#9C7E5E"/>` + L('M-2000,830 L4000,830', 6);
    s += Rc('#BFE0EC', 1250, 160, 420, 300, 10) + L('M1460,160 L1460,460 M1250,310 L1670,310', 6) + `<path d="M1262,450 L1380,330 L1460,410 L1560,300 L1658,450Z" fill="#9CC8DA"/>`;
    s += Rc('#FFFFFF', 40, 60, 300, 70, 10) + TXa('المدير العام', 190, 110, 42);
    s += DOOR(1700, 830, o.door || 0, t);
    // frame: the manager's family photo (all stamps)
    s += Rc('#C99A68', 720, 200, 180, 150, 8) + Rc('#F4E9D0', 735, 215, 150, 120, 4) + Rc('#C8433A', 760, 270, 40, 40, 4) + Rc('#C8433A', 820, 285, 30, 26, 4);
    return s;
  },
};
// the government building on the shelf (ground at y)
function GOV(x, y, t, o = {}) {
  let s = `<g transform="translate(${x} ${y})">`;
  s += Rc('#EAD9B6', -460, -560, 920, 560, 6) + P('#D9C39A', 'M-520,-560 L0,-760 L520,-560Z');
  for (let i = -3; i <= 3; i++) s += Rc('#F4E9D0', i * 120 - 22, -540, 44, 540, 4);
  s += Rc('#7A5A3A', -90, -260, 180, 260, 8) + `<circle cx="60" cy="-130" r="10" fill="#E8C25A" stroke="${INK}" stroke-width="5"/>`;
  // sign
  const k = o.sign == null ? 1 : o.sign, k2 = o.sign2 == null ? 1 : o.sign2;
  s += `<g transform="translate(0 ${-640 - (1 - k) * 600}) rotate(${(1 - k) * 8})">${Rc('#2F6E4E', -430, -70, 860, 130, 14)}${TXa('الهيئة العامة لتوزيع الأماكن في الفريزر', 0, 15, 50, '#FFFFFF')}</g>`;
  if (k2 > 0) s += `<g transform="translate(250 -330) rotate(-10) scale(${k2})">${Rc('#FFFFFF', -150, -45, 300, 90, 10, `stroke="#C8433A" stroke-width="8"`)}${TXa('شبّاك 3 فقط', 0, 18, 48, '#C8433A')}</g>`;
  s += `</g>`;
  return s;
}
const CARD = (x, y, k, title, line, col = '#FFFFFF') => k <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${ob(k)}) rotate(${(1 - ob(k)) * -12})">${Rc(col, -260, -110, 520, 220, 22)}${TXa(title, 0, -30, 44, '#C8433A')}${TXa(line, 0, 50, 46)}</g>`;
const SWEAT = (x, y, t, n = 3) => { let s = ''; for (let i = 0; i < n; i++) { const p = (t * 1.4 + i / n) % 1; s += `<path d="M${x + (i - 1) * 46},${y + p * 90} q-10,18 0,26 q10,-8 0,-26z" fill="#9AD8F0" stroke="${INK}" stroke-width="4" opacity="${(1 - p).toFixed(2)}"/>`; } return s; };

// ---------------- scenes ----------------
const SC = {
  open(t) {
    const a0 = AT(0), a1 = AT(1), a2 = AT(2);
    // 1) building, push into the lit window
    // 2) dark kitchen at night: a hand opens the fridge («لو فتحت التلاجة»)
    if (t < 2.9) {
      const k = sm(seg(t, 1.35, 2.45)), reach = sm(seg(t, 0.2, 1.3));
      const w = POVFRIDGE(t, k, reach) + `<rect x="-400" y="-400" width="2800" height="1900" fill="#0E1430" opacity="${(0.45 * (1 - k)).toFixed(2)}"/>`;
      return camAt(w, 960, 560, lerp(0.95, 1.08, seg(t, 0, 2.9))) + `<rect width="1920" height="1080" fill="#FFF8D8" opacity="${(seg(t, 2.7, 2.9) * 0.95).toFixed(2)}"/>`;
    }
    // 3) inside: the door is open, the whole city freezes; the hand takes the milk; dark; the city wakes up
    if (t < 6.6) {
      t = 2.0 + (t - 2.9) * (2.6 / 3.7);
      const tg = 2.45, tr = 3.0, closeA = 2.95, closeB = 3.15, wake = 3.45, mv0 = 3.75;
      const took = t > tg;
      const dark = seg(t, closeA, closeB) * (1 - seg(t, 3.55, 3.95));
      const fz = t < mv0;
      const late = t < 2.18 ? (t - 2.0) * 1000 : 180; // the juice is late to freeze
      let w = PL.shelf(t, { sign: 0, sign2: 0, noMilk: took }) + CITIZENS(t, fz, fz ? 0 : seg(t, mv0, mv0 + 2));
      w += `<g transform="rotate(${t < 2.18 ? 0 : 8} ${1460 + late} 880)">${ITEM('juice', 1460 + late, 880, 0.85, { ph: 4 })}</g>`;
      if (t > 2.18 && t < 2.5) w += TXa('!', 1640, 640, 70, '#C8433A', 8, '#FFFFFF');
      if (t > mv0 && t < mv0 + 1.2) w += TXa('هوووف', 1640, 650, 44, INK, 8, '#FFFFFF');
      const glow = seg(t, 3.3, 3.5) * (1 - seg(t, 3.9, 4.2));
      if (glow > 0) w += `<path d="M2160,590 L2200,590 L2330,880 L2030,880Z" fill="#FFD86A" opacity="${(0.3 * glow).toFixed(2)}"/>`;
      const Z0 = 0.66, X0 = 1400, Y0 = 660, sX = x => 960 + (x - X0) * Z0, sY = y => 540 + (y - Y0) * Z0;
      const cz = t < 3.95 ? Z0 : lerp(Z0, 1.25, seg(t, 3.95, 4.6)), cx = t < 3.95 ? X0 : lerp(X0, 960, seg(t, 3.95, 4.6)), cy = t < 3.95 ? Y0 : lerp(Y0, 720, seg(t, 3.95, 4.6));
      let out = camAt(w, cx, cy, cz);
      // door light from the camera side while it is open
      out += `<rect width="1920" height="1080" fill="#FFF8D8" opacity="${(0.22 * (1 - seg(t, closeA, closeB)) * (t < 3.3 ? 1 : 0)).toFixed(2)}"/>`;
      // the hand: reach, grab, pull out with the milk (screen space)
      if (t > 2.05 && t < tr + 0.05) {
        const inK = seg(t, 2.05, tg), lift = seg(t, tg, tg + 0.15) * (1 - seg(t, tg + 0.2, tg + 0.3)), outK = seg(t, tg + 0.25, tr), mx = sX(215), my = sY(720);
        const hx2 = lerp(mx - 40, mx - 40, 0) , hy = lerp(1700, my + 60, inK) - lift * 30 + outK * 1100;
        if (took) out += `<g transform="translate(${mx} ${hy - 40}) scale(${Z0})">${Rc('#FFFFFF', -75, -180, 150, 320, 16)}${Rc('#6FB7E0', -75, -220, 150, 60, 10)}${TXa('لبن', 0, 0, 46, '#2A6FA0')}</g>`;
        out += HAND(hx2 + 40, hy, 1.35, 90, took ? 1 : 0.15);
      }
      // dark + eyes blinking open
      if (dark > 0) {
        out += `<rect width="1920" height="1080" fill="#0E1430" opacity="${(0.94 * dark).toFixed(2)}"/>`;
        CIT_EYES.forEach(([ex, ey], i) => {
          const o = seg(t, 3.2 + i * 0.05, 3.3 + i * 0.05) * (Math.sin((t - 3.2) * 9 + i) > 0.92 ? 0.15 : 1);
          if (o <= 0) return;
          const sx = sX(ex), sy = sY(ey);
          out += `<g opacity="${dark.toFixed(2)}"><ellipse cx="${sx - 9}" cy="${sy}" rx="8" ry="${(9 * o).toFixed(1)}" fill="#FFFFFF"/><ellipse cx="${sx + 9}" cy="${sy}" rx="8" ry="${(9 * o).toFixed(1)}" fill="#FFFFFF"/></g>`;
        });
        if (t > 3.3) { const g = seg(t, 3.3, 3.36) * dark; out += `<path d="M${sX(2160)},${sY(590)} L${sX(2200)},${sY(590)} L${sX(2330)},${sY(880)} L${sX(2030)},${sY(880)}Z" fill="#FFD86A" opacity="${(0.35 * g).toFixed(2)}"/><rect x="${sX(2150)}" y="${sY(560)}" width="${60 * Z0}" height="${30 * Z0}" rx="6" fill="#FFE58A" opacity="${g.toFixed(2)}"/>`; }
      }
      if (t < 2.15) out += `<rect width="1920" height="1080" fill="#FFF8D8" opacity="${(1 - seg(t, 2.0, 2.15)).toFixed(2)}"/>`;
      return out;
    }
    // 4) along the shelf to the cheese, whip away («لا مش دي»), settle on the building («آه»)
    if (t < a1 - 0.1) {
      const T = t - 6.6;
      const t1 = 0.25, t2 = 1.16, t3 = 1.98; // «لا مش دي» 6.85, «اللي جنبها» 7.76, «آه» 8.58
      let cx = 960, z = 1.25, cy = 720;
      if (T > t1) cx = lerp(960, 2000, ob((T - t1) / 0.45));
      if (T > t2) cx = lerp(2000, 2800, ob((T - t2) / 0.5));
      if (T > t3) { z = lerp(1.25, 0.95, seg(T, t3, t3 + 0.6)); cy = lerp(720, 560, seg(T, t3, t3 + 0.6)); }
      const flash = '';
      const blur = (T > t1 && T < t1 + 0.3) || (T > t2 && T < t2 + 0.3) ? `<g opacity="0.5">${[0, 1, 2, 3, 4, 5].map(i => L(`M0,${180 + i * 150} L1920,${180 + i * 150}`, 10, '#FFFFFF')).join('')}</g>` : '';
      return camAt(PL.shelf(t, { sign: 0, sign2: 0, noMilk: 1 }) + CITIZENS(t, 0, 1), cx, cy, z) + blur + flash;
    }
    // 4) sign drops + stamp
    if (t < a2 - 0.2) {
      const T = t - (a1 - 0.1), k = ob((T - 0.5) / 0.5), k2 = ob((T - 3.7) / 0.35);
      return `<g transform="translate(${shake(T, 0.9, 0.4, 14)} ${shake(T, 3.75, 0.3, 10)})">${camAt(PL.shelf(t, { sign: k, sign2: T > 3.7 ? k2 : 0, noMilk: 1 }) + CITIZENS(t, 0, 1), 2800, 520, lerp(0.95, 1.05, seg(T, 0, 5)))}</g>`;
    }
    // 5) the hired live in comfort; the rest rot in the drawer
    const T = t - (a2 - 0.2), split = a2 + 1.9 - (a2 - 0.2);
    if (T < split) {
      let s = PL.shelf(t, { noMilk: 1 }) + CITIZENS(t, 0, 1);
      const k = seg(T, 0.1, 1.6);
      s += ITEM('yogurt', lerp(2620, 2790, k), 880, 0.9, { happy: 1, top: T > 1 ? `<g transform="translate(60 -230)">${TXa('اتعيّن!', 0, 0, 40, '#2F6E4E', 7, '#FFFFFF')}</g>` : '' });
      return camAt(s, 2760, 700, 1.6);
    }
    return camAt(PL.drawer(t), 960, 600, lerp(1.0, 1.15, seg(T, split, split + 3.5)));
  },
  egg(t) {
    const a3 = AT(3), a4 = AT(4), T = t - SCENES[1][0];
    const p1 = a3 + 1.2, p2 = a3 + 4.2, p3 = a3 + 7.2, p4 = a3 + 9.4;
    if (t < a4 - 0.3) {
      let s = PL.lobby(t);
      const qx = [1440, 1240, 1060, 900];
      s += ITEM('jam', qx[0], 860, 1.5, { flip: 1 }) + ITEM('ketchup', qx[1], 860, 1.45, { flip: 1, ph: 1 }) + ITEM('butter', qx[2], 860, 1.6, { flip: 1, ph: 2, closed: 1 });
      // the egg with a pile of papers taller than her
      const wob = Math.sin(t * 3) * 3;
      const pile = `<g transform="rotate(${wob} 0 0)">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => Rc(i % 2 ? '#FFFFFF' : '#F3EEE2', -70 + (i % 3) * 6, -60 - i * 46, 140, 46, 4)).join('')}${TXa('سيرة ذاتية', 0, -380, 30, '#C8433A')}</g>`;
      const wk = cl((t - SCENES[1][0]) / 1.8), wl = walkLegs(t * 9, 1 - wk);
      s += RG('egg', { x: lerp(380, 760, sm(wk)), y: 860, s: 1.05, flip: 0, legs: wk < 1 ? wl.legs : undefined, arms: { l: [150, -6], r: [150, 6] }, head: { face: t < p3 ? 'fProud' : 'fNerv', rot: wob * 0.6 }, top: `<g transform="translate(0 -232) scale(0.42)">${pile}</g>`, bob: (wk < 1 ? wl.bob : 0) + Math.sin(t * 6) * 1.5 });
      s += CARD(1180, 380, seg(t, p1, p1 + 0.4) - seg(t, p2 - 0.1, p2 + 0.15), 'أكاديمية كتكوت', 'للتبريد المتقدّم ★★★');
      s += CARD(1180, 380, seg(t, p2, p2 + 0.4) - seg(t, p3 - 0.1, p3 + 0.15), 'خبرة 3 سنين', 'وقوف من غير ما تتكسر');
      let cx = 900, cy = 560, z = 1.0;
      if (t > p3) { const k = seg(t, p3, p3 + 1.0); cx = lerp(900, 560, k); cy = lerp(560, 300, k); z = lerp(1.0, 1.5, k); }
      if (t > p4) { const k = seg(t, p4, p4 + 0.7); cx = lerp(560, 560, k); z = lerp(1.5, 1.7, k); }
      return camAt(s, cx, cy, z);
    }
    // close-up: nervous egg sweating and talking to herself
    let s = PL.lobby(t);
    const tk = talk('egg');
    s += RG('egg', { x: 760, y: 860, s: 1.05, arms: { l: [30 + Math.sin(t * 9) * 8, 10], r: [140, -14] }, head: { face: 'fNerv', talk: tk, rot: Math.sin(t * 7) * 3, over: SWEAT(0, -230, t, 2).replace(/stroke-width="4"/g, 'stroke-width="1.5"').replace(/q-10,18 0,26 q10,-8 0,-26z/g, 'q-4,7 0,10 q4,-3 0,-10z').replace(/translate|M(\d+)/g, m => m) }, bob: Math.sin(t * 10) * 1.2 });
    s += SWEAT(760, 280, t, 3);
    return camAt(s, 760, 440, 1.45 + seg(t, a4, a4 + 4) * 0.15);
  },
  int(t) {
    const st = SCENES[2][0];
    const stamps = [AT(5) + 1.0, AT(7) + 1.2, AT(9) + 0.2, AT(9) + 1.2];
    let dn = 0; for (const s0 of stamps) { if (t > s0 && t < s0 + 0.45) dn = Math.max(dn, Math.sin((t - s0) / 0.45 * Math.PI)); }
    const lookUp = seg(t, AT(10) + 0.6, AT(10) + 1.0), tkM = talk('manager'), tkE = talk('egg');
    let s = PL.office(t);
    // manager behind the desk; his head slams the stamp pad
    s += RG('manager', { x: 1240, y: 900, s: 1.25, flip: 1, lean: dn * -34, bob: dn * 30, arms: { l: [40, 10], r: [lookUp > 0.5 ? 120 : 60, 12] }, head: { talk: tkM, rot: dn * -18, squash: dn, eyes: lookUp > 0.5 ? 'normal' : 'bored', look: 1, smile: t > AT(12) } });
    s += Rc('#8A5A3A', 820, 640, 760, 60, 10) + Rc('#7A4A2E', 860, 700, 680, 300, 6) + Rc('#6A3E26', 900, 740, 260, 120, 6) + `<circle cx="1030" cy="800" r="10" fill="#E8C25A" stroke="${INK}" stroke-width="5"/>`;
    // paper pile, stamped sheets, ink pad, phone
    s += Rc('#3A2A26', 1060, 612, 140, 30, 6) + [0, 1, 2].map(i => Rc('#FFFFFF', 880 + i * 8, 600 - i * 16, 150, 18, 3)).join('');
    const nSt = stamps.filter(x => t > x + 0.2).length;
    for (let i = 0; i < nSt; i++) s += `<g transform="translate(${1300 + i * 40} ${618 - i * 4}) rotate(${i * 7 - 8})">${Rc('#FFFFFF', -70, -16, 140, 26, 3)}${Rc('none', -30, -12, 60, 18, 3, 'stroke="#C8433A" stroke-width="4"')}</g>`;
    s += Rc('#2B2B33', 1440, 590, 90, 40, 10) + L('M1450,590 q35,-40 70,0', 8);
    if (dn > 0.8) s += `<g transform="translate(1130 600)">${TXa('ختم!', 0, -40, 54, '#C8433A', 8, '#FFFFFF')}</g>`;
    // the egg in front, holding her file
    const ang = lookUp > 0.5 ? 'fScaredSide' : 'f34';
    s += RG('egg', { x: 560, y: 980, s: 1.35, arms: { l: [22, 6, 34], r: [tkE > 0 ? 85 + Math.sin(t * 5) * 18 : 30, tkE > 0 ? -10 : 6] }, head: { face: t > AT(12) + 0.3 ? 'fScaredSide' : ang, side: 1, talk: tkE, rot: 4 + (tkE ? Math.sin(t * 4) * 3 : 0) }, lean: 3, hold: { l: Rc('#F3EEE2', -40, -20, 80, 100, 6) + TXa('CV', 0, 40, 30) }, holdS: 0.5 });
    // camera: two-shot, push in on "تعرفي مين هنا؟"
    let cx = 960, cy = 560, z = 1.0;
    const k = seg(t, AT(10) + 0.5, AT(10) + 1.6);
    cx = lerp(960, 1240, k); cy = lerp(560, 430, k); z = lerp(1.0, 2.2, k);
    const back = seg(t, AT(11) - 0.2, AT(11) + 0.3);
    cx = lerp(cx, 600, back); cy = lerp(cy, 520, back); z = lerp(z, 1.9, back);
    const fin = seg(t, AT(12) - 0.2, AT(12) + 0.4);
    cx = lerp(cx, 1180, fin); cy = lerp(cy, 470, fin); z = lerp(z, 2.0, fin);
    return camAt(s, cx, cy, z);
  },
};
function soon(id) { return BG.flat('#2F6E4E') + TXa('قيد العمل: ' + id, 960, 560, 80, '#FFF4D6', 10); }
function render0(t) {
  NOW = t;
  let i = 0; while (i + 1 < SCENES.length && SCENES[i + 1][0] <= t) i++;
  const id = SCENES[i][1], st = SCENES[i][0], en = i + 1 < SCENES.length ? SCENES[i + 1][0] : DUR;
  let s = SC[id] ? SC[id](Math.min(en - 0.01, t + 0.2)) : soon(id);
  const f = Math.min(cl((t - st) / 0.25), cl((en - t) / 0.25));
  if (f < 1) s += `<rect width="1920" height="1080" fill="#000" opacity="${((1 - f) * 0.85).toFixed(2)}"/>`;
  document.getElementById('v').innerHTML = '<defs><clipPath id="eyeClip"><rect x="-80" y="-280" width="160" height="103"/></clipPath></defs>' + s;
}

// ---------------- props for the rest of the episode ----------------
const SANDWICH = () => `<g>${Rc('#E8C27A', -46, -20, 92, 40, 20)}${P('#7FB24A', 'M-40,-14 q10,-12 20,0 q10,-12 20,0 q10,-12 20,0 q10,-12 20,0')}${E('#C8433A', -10, -2, 8, 5, 'stroke="none"')}${E('#C8433A', 16, 2, 8, 5, 'stroke="none"')}</g>`;
const PHONE = () => Rc('#2B2B33', -14, -30, 28, 60, 7) + Rc('#6FB7E0', -9, -22, 18, 36, 3);
const TEA = (t) => `<g>${P('#FFFFFF', 'M-26,-40 L26,-40 L20,10 L-20,10Z')}${P('#C8823A', 'M-23,-30 L23,-30 L21,-14 L-21,-14Z', 'stroke="none"')}${L('M26,-30 q20,4 4,24', 6)}${[0, 1].map(i => `<path d="M${-8 + i * 16},-50 q-8,-14 0,-26 q8,-12 0,-24" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="${(0.5 + 0.4 * Math.sin(t * 3 + i)).toFixed(2)}"/>`).join('')}</g>`;
const FILE = () => Rc('#F3EEE2', -40, -50, 80, 100, 6) + TXa('CV', 0, 14, 30);
// falafel sunglasses, head-local coords
const SHADES = `<path d="M-23,-196 H23 V-192 Q21,-180 12,-180 Q3,-180 2,-190 H-2 Q-3,-180 -12,-180 Q-21,-180 -23,-192Z" fill="#1E1E24" stroke="#2A1810" stroke-width="1.6"/><path d="M-18,-192 l5,-2 M7,-192 l5,-2" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>`;
// the fridge door on the office wall (k: 0 closed .. 1 wide open)
function DOOR(x, y, k, t) {
  let s = `<g transform="translate(${x} ${y})">`;
  s += Rc('#BFE0EC', 0, -560, 200, 560, 8) + `<rect x="8" y="-552" width="184" height="544" fill="#E7F6FF"/>`;
  if (k > 0) {
    for (let i = 0; i < 3; i++) { const p = (t * 0.6 + i / 3) % 1; s += `<path d="M${40 + i * 50},${-120 - p * 300} q30,-20 0,-40 q-30,-20 0,-40" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="${(k * (1 - p) * 0.8).toFixed(2)}"/>`; }
    s += `<path d="M200,-560 L${200 + 150 * k},${-600 * 1 + 10} L${200 + 150 * k},40 L200,0Z" fill="#F4F7F9" stroke="${INK}" stroke-width="6"/>`;
  } else s += Rc('#F4F7F9', 0, -560, 200, 560, 8) + Rc('#D7DEE4', 160, -360, 18, 140, 8);
  s += `<g transform="translate(100 -600)">${Rc('#FFFFFF', -110, -36, 220, 64, 10)}${TXa('باب التلاجة', 0, 10, 36)}</g></g>`;
  return s;
}
const BUBBLE = (x, y, k, inner) => k <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${ob(k).toFixed(3)})"><circle r="150" fill="#FFFFFF" stroke="${INK}" stroke-width="8"/>${inner}</g>`;
const HEAT = (t, a = 0.35) => `<rect width="1920" height="1080" fill="#FF7A3A" opacity="${a}"/>` + [0, 1, 2, 3, 4].map(i => { const p = (t * 0.5 + i / 5) % 1; return `<path d="M${200 + i * 380},${1080 - p * 1200} q40,-40 0,-80 q-40,-40 0,-80" fill="none" stroke="#FFFFFF" stroke-width="14" stroke-linecap="round" opacity="${(0.45 * (1 - p)).toFixed(2)}"/>`; }).join('');
const DIM = a => `<radialGradient id="vg"><stop offset="0.45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${a}"/></radialGradient><rect width="1920" height="1080" fill="url(#vg)"/>`;

Object.assign(SC, {
  // 4. falafel walks in with the spray; the manager stands up and throws the egg's file
  fal(t) {
    const a = AT(13), sp = AT(14), mg = AT(15);
    const tkM = talk('manager'), tkS = talk('spray');
    let s = PL.office(t);
    // falafel walks in from the right with sunglasses and a sandwich
    const fk = cl((t - a) / 2.6), fw = walkLegs(t * 8, 1 - fk);
    const fx = lerp(2250, 1730, sm(fk));
    // spray follows him, then steps to the manager to whisper
    const sk = cl((t - a - 0.4) / 2.6), sw = walkLegs(t * 8 + 1, 1 - sk);
    const wk = seg(t, sp - 0.6, sp);
    const sx = lerp(lerp(2450, 1900, sm(sk)), 1470, wk);
    const whisper = t > sp - 0.1 && t < mg - 0.2;
    const up = seg(t, mg - 0.2, mg + 0.3); // manager stands
    // manager (behind desk): faces the egg, then turns to the falafel when standing
    const toFal = t > mg - 0.25;
    s += RG('spray', { x: sx, y: 900, s: 1.25, flip: whisper || toFal ? 1 : 1, legs: sk < 1 || (wk > 0 && wk < 1) ? sw.legs : undefined, bob: sk < 1 ? sw.bob : 0, lean: whisper ? 9 : 0,
      arms: { l: [20, 8], r: whisper ? [150, 20, 30] : [25, 8] }, head: { face: whisper ? 'fEvilSide' : 'fSmug', talk: tkS, rot: whisper ? 12 : 0 } });
    s += RG('manager', { x: 1240, y: 900 - up * 60, s: 1.25, flip: toFal ? 0 : 1,
      arms: { l: toFal ? [140 + Math.sin(t * 6) * 10, -10] : [40, 10], r: toFal ? [140 + Math.cos(t * 6) * 10, 10] : [60, 12] },
      head: { talk: tkM, eyes: toFal ? 'happy' : (whisper ? 'wide' : 'bored'), look: whisper ? -1 : 1, turn: whisper ? -5 : 6, smile: toFal, rot: whisper ? 8 : 0 } });
    s += Rc('#8A5A3A', 820, 640, 760, 60, 10) + Rc('#7A4A2E', 860, 700, 680, 300, 6) + Rc('#6A3E26', 900, 740, 260, 120, 6);
    s += [0, 1, 2].map(i => Rc('#FFFFFF', 880 + i * 8, 600 - i * 16, 150, 18, 3)).join('');
    s += RG('falafel', { x: fx, y: 980, s: 1.3, flip: 1, legs: fk < 1 ? fw.legs : undefined, bob: fk < 1 ? fw.bob : 0,
      arms: { l: [20, 8], r: [70 + Math.sin(t * 2) * 6, -12] }, hold: { r: SANDWICH() }, holdS: 0.55,
      head: { face: 'fNerv', talk: talk('falafel'), rot: Math.sin(t * 2) * 3, over: SHADES } });
    // the egg's file flies away behind the manager's back
    const th = cl((t - mg - 0.9) / 0.9);
    if (th > 0 && th < 1) s += `<g transform="translate(${lerp(1100, 300, th)} ${600 - Math.sin(th * Math.PI) * 420}) rotate(${th * 540})">${FILE()}</g>`;
    // the egg on the left, watching
    s += RG('egg', { x: 560, y: 980, s: 1.35, arms: { l: [22, 6, 34], r: [30, 6] }, hold: th < 0.01 && t < mg + 0.9 ? { l: FILE() } : undefined, holdS: 0.5,
      head: { face: t > mg + 0.8 ? 'fScaredSide' : 'f34', side: 1 } });
    // narration cards: «شهاداته؟ ... السندوتش»
    const c1 = a + 1.56, c2 = a + 2.5;
    s += CARD(960, 200, seg(t, c1, c1 + 0.35) - seg(t, sp - 0.5, sp - 0.2), 'شهاداته؟', t > c2 ? 'السندوتش' : '...');
    // camera: wide, then on the whisper, then on the welcome
    let cx = 1100, cy = 560, z = 1.0;
    const k1 = seg(t, sp - 0.4, sp + 0.4), k2 = seg(t, mg - 0.3, mg + 0.3), k3 = seg(t, mg + 0.8, mg + 1.4);
    cx = lerp(cx, 1350, k1); cy = lerp(cy, 470, k1); z = lerp(z, 1.7, k1);
    cx = lerp(cx, 1400, k2); cy = lerp(cy, 500, k2); z = lerp(z, 1.3, k2);
    cx = lerp(cx, 1000, k3); cy = lerp(cy, 560, k3); z = lerp(z, 1.0, k3);
    return camAt(s, cx, cy, z);
  },
  // 5. the fight
  fight(t) {
    const e1 = AT(16), f1 = AT(17), s1 = AT(18), e2 = AT(19), s2 = AT(20), ic = AT(21);
    if (t > ic - 0.4) return SC_ICE(t, ic);
    const tkE = talk('egg'), tkS = talk('spray'), tkF = talk('falafel');
    const door = seg(t, f1 - 0.1, f1 + 0.5);
    let s = PL.office(t, { door });
    // spray walks over to the egg to lecture her
    const wk = seg(t, s1 - 0.2, s1 + 1.6), sw = walkLegs(t * 8, wk > 0 && wk < 1 ? 1 : 0);
    const sx = lerp(1470, 860, wk), wag = Math.sin(t * 14) * 18;
    const wagging = (t > s1 + 6.2 && t < s1 + 8) || t > s2;
    s += RG('manager', { x: 1240, y: 900, s: 1.25, flip: 1, arms: { l: [40, 10], r: [60, 12] }, head: { eyes: 'bored', look: 1 } });
    s += Rc('#8A5A3A', 820, 640, 760, 60, 10) + Rc('#7A4A2E', 860, 700, 680, 300, 6) + Rc('#6A3E26', 900, 740, 260, 120, 6);
    s += [0, 1, 2].map(i => Rc('#FFFFFF', 880 + i * 8, 600 - i * 16, 150, 18, 3)).join('');
    // falafel at the fridge door, eating; he opens it on his line
    const atDoor = t > f1 - 0.6;
    s += RG('falafel', { x: atDoor ? 1790 : 1730, y: 980, s: 1.3, flip: t < f1 - 0.6 ? 1 : 0,
      arms: { l: atDoor ? [110 + door * 30, -10] : [20, 8], r: [90 + Math.sin(t * 3) * 8, -14] }, hold: { r: SANDWICH() }, holdS: 0.55,
      head: { face: 'fNerv', talk: tkF, rot: Math.sin(t * 2) * 3, over: SHADES } });
    s += RG('spray', { x: sx, y: 980, s: 1.3, flip: 1, legs: wk > 0 && wk < 1 ? sw.legs : undefined, bob: wk > 0 && wk < 1 ? sw.bob : 0,
      arms: { l: [25, 8], r: wagging ? [150 + wag * 0.3, 6, 34] : [tkS ? 70 + Math.sin(t * 4) * 15 : 30, -10] },
      head: { face: wagging ? 'fSmug' : 'fEvilRest', talk: tkS, rot: tkS ? Math.sin(t * 3) * 4 : 0 } });
    // the egg: points at the falafel, then shocked
    const point = t > e1 - 0.1 && t < f1 + 0.3;
    const shock = t > e2 - 0.15 && t < s2 - 0.2;
    s += RG('egg', { x: 560, y: 980, s: 1.35, lean: point ? 4 : shock ? -6 : 0,
      arms: { l: shock ? [160, -10] : [22, 6, 34], r: point ? [100, 0, 40] : shock ? [160, 10] : [30, 6] },
      head: { face: shock ? 'fShock' : point ? 'fAngry' : 'f34', side: shock ? 0 : 1, talk: tkE, rot: shock ? -6 : 0 } });
    // camera beats
    let cx = 960, cy = 560, z = 1.0;
    const kE = seg(t, e1 - 0.3, e1 + 0.3) - seg(t, f1 - 0.4, f1);
    const kF = seg(t, f1 - 0.4, f1) - seg(t, s1 - 0.3, s1 + 0.2);
    const kS = seg(t, s1 + 1.6, s1 + 2.4);
    const kX = seg(t, e2 - 0.2, e2 + 0.1) - seg(t, s2 - 0.3, s2);
    cx = lerp(cx, 640, kE); cy = lerp(cy, 520, kE); z = lerp(z, 1.6, kE);
    cx = lerp(cx, 1740, kF); cy = lerp(cy, 520, kF); z = lerp(z, 1.5, kF);
    cx = lerp(cx, 720, kS); cy = lerp(cy, 520, kS); z = lerp(z, 1.45, kS);
    cx = lerp(cx, 560, kX); cy = lerp(cy, 420, kX); z = lerp(z, 2.4, kX);
    return `<g transform="translate(${shake(t, e2, 0.4, 10)} 0)">${camAt(s, cx, cy, z)}</g>`;
  },
  // 6. the sincere moment: the egg alone, lights down, talking to the camera
  truth(t) {
    const a = AT(22), r = x => a + x;
    let s = PL.lobby(t);
    s += RG('egg', { x: 960, y: 900, s: 1.3, arms: { l: [18, 6], r: [talk('egg') ? 40 + Math.sin(t * 3) * 10 : 20, 8] },
      head: { face: t > r(12.9) ? 'fSad' : 'fNerv', talk: talk('egg'), rot: Math.sin(t * 1.3) * 2 } });
    const z = 1.0 + seg(t, a - 1, r(15)) * 0.7;
    let out = camAt(s, 960, lerp(560, 400, seg(t, a - 1, r(15))), z) + DIM(0.75);
    // what happens when the door stays open
    out += BUBBLE(380, 860, seg(t, r(6.3), r(6.6)) - seg(t, r(12.6), r(12.9)), `${P('#9AD8F0', 'M-90,50 Q-100,10 -40,20 Q0,0 50,20 Q110,20 90,60 Q0,80 -90,50Z')}${Rc('#BFE6F5', -30, -50, 60, 60, 8)}${TXa('التلج هيسيح', 0, 120, 30)}`);
    out += BUBBLE(1580, 600, seg(t, r(7.5), r(7.8)) - seg(t, r(12.6), r(12.9)), `${Rc('#FFFFFF', -40, -80, 80, 130, 10)}${Rc('#6FB7E0', -40, -100, 80, 30, 6)}${E('#E8E0A0', 0, -110, 30, 12, 'stroke="none"')}${TXa('اللبن هيقلب', 0, 120, 30)}`);
    out += BUBBLE(1560, 260, seg(t, r(8.85), r(9.15)) - seg(t, r(12.6), r(12.9)), `${Rc('#F3EAD2', -80, -40, 160, 90, 12)}<circle cx="-28" cy="0" r="14" fill="#FFF" stroke="${INK}" stroke-width="5"/><circle cx="28" cy="0" r="14" fill="#FFF" stroke="${INK}" stroke-width="5"/><circle cx="-26" cy="2" r="6" fill="${INK}"/><circle cx="30" cy="2" r="6" fill="${INK}"/>${TXa('الجبنة صحيت!', 0, 110, 30)}`);
    // last line: the door open for everyone
    const k = seg(t, r(12.9), r(13.4));
    if (k > 0) out += `<g opacity="${k}"><rect width="1920" height="1080" fill="#000" opacity="0.35"/>${TXa('الواسطة بتسيب الباب مفتوح للكل', 960, 980, 70, '#FFF4D6', 12)}</g>`;
    return out;
  },
  // 7. one week later: the fridge is a sauna
  sauna(t) {
    const a = SCENES[6][0], d = (SCENES[7][0] - a) / 3, T = t - a;
    let s;
    if (T < d) { // falafel asleep, sitting next to the open door
      s = PL.office(t, { door: 1 }) + Rc('#6A3E26', 1540, 870, 110, 110, 6);
      s += RG('falafel', { x: 1560, y: 980, s: 1.3, sit: 40, arms: { l: [20, 8], r: [20, 8] }, hold: { r: SANDWICH() }, holdS: 0.5,
        head: { face: 'fProud', rot: 12 + Math.sin(t * 2) * 3, over: SHADES } });
      s += TXa('Z', 1660 + Math.sin(t * 2) * 10, 560 - (t * 60) % 120, 60, '#FFFFFF', 8);
      s = camAt(s, 1600, 640, 1.45);
    } else if (T < 2 * d) { // ice became a puddle
      s = PL.lobby(t) + `<g transform="translate(960 840)">${E('#9AD8F0', 0, 0, 260, 50)}<circle cx="-40" cy="-6" r="12" fill="#FFF" stroke="${INK}" stroke-width="5"/><circle cx="40" cy="-6" r="12" fill="#FFF" stroke="${INK}" stroke-width="5"/><circle cx="-40" cy="-4" r="5" fill="${INK}"/><circle cx="40" cy="-4" r="5" fill="${INK}"/>${L('M-20,20 q20,-12 40,0', 5)}</g>`;
      s = camAt(s, 960, 700, 1.4);
    } else { // the manager stamping while melting
      s = PL.office(t);
      const dn = Math.max(0, Math.sin(t * 9));
      s += RG('manager', { x: 1240, y: 900, s: 1.25, flip: 1, lean: dn * -30, bob: dn * 24, sq: 0.94, arms: { l: [40, 10], r: [60, 12] }, head: { eyes: 'closed', rot: dn * -14, squash: dn, sweat: 1 } });
      s += Rc('#8A5A3A', 820, 640, 760, 60, 10) + Rc('#7A4A2E', 860, 700, 680, 300, 6) + SWEAT(1240, 300, t, 3);
      s = camAt(s, 1240, 520, 1.6);
    }
    s += HEAT(t);
    const k = seg(t, a, a + 0.3) - seg(t, a + 1.6, a + 1.9);
    if (k > 0) s += `<g opacity="${k}">${Rc('#FFFFFF', 660, 60, 600, 120, 20)}${TXa('بعد أسبوع...', 960, 140, 64, '#C8433A')}</g>`;
    return s;
  },
  // 8. the phone call: split screen, then the egg stares at the camera
  call(t) {
    const m1 = AT(24), e1 = AT(25), m2 = AT(26), endL = END(26);
    if (t > endL + 0.2) { // silent stare
      let s = PL.lobby(t) + RG('egg', { x: 960, y: 900, s: 1.3, arms: { l: [20, 6], r: [60, -12] }, hold: { r: PHONE() }, holdS: 0.9, head: { face: 'fRest' } });
      return camAt(s, 960, 330, 2.6);
    }
    // left: hot office, manager on the phone
    let L1 = PL.office(t) + RG('manager', { x: 1240, y: 900, s: 1.25, flip: 1, arms: { l: [40, 10], r: [125, 26, 30] }, hold: { r: PHONE() }, holdS: 0.7, holdRot: { r: 200 },
      head: { talk: talk('manager'), eyes: 'wide', sweat: 1, look: 1 } }) + Rc('#8A5A3A', 820, 640, 760, 60, 10) + Rc('#7A4A2E', 860, 700, 680, 300, 6) + SWEAT(1240, 300, t, 3);
    L1 = camAt(L1, 1240, 520, 1.5) + HEAT(t, 0.3);
    // right: the egg answers
    const happy = t > e1 - 0.1 && t < m2 + 0.6;
    let R1 = PL.lobby(t) + RG('egg', { x: 960, y: 900, s: 1.3, arms: { l: happy ? [150, -10] : [20, 6], r: [150, 20, 30] }, hold: { r: PHONE() }, holdS: 0.8, holdRot: { r: 180 },
      head: { face: happy ? 'fHappy' : (t > m2 + 0.6 ? 'fRest' : 'fNerv'), talk: talk('egg'), side: 0 } });
    R1 = camAt(R1, 960, 500, 1.5);
    return `<svg x="0" y="0" width="960" height="1080" viewBox="480 0 960 1080">${L1}</svg><svg x="960" y="0" width="960" height="1080" viewBox="480 0 960 1080">${R1}</svg>` + `<rect x="954" y="0" width="12" height="1080" fill="${INK}"/>`;
  },
  // 9. outro: the cactus with tea at the very end of the queue, then the end screen
  end(t) {
    const a = AT(27), e = END(27);
    if (t > e + 0.6) return ENDCARD(t - e - 0.6);
    let s = PL.lobby(t, { noPoster: 1 });
    s += ITEM('jam', 1460, 860, 1.5, { flip: 1 }) + ITEM('ketchup', 1260, 860, 1.45, { flip: 1, ph: 1 }) + ITEM('butter', 1080, 860, 1.6, { flip: 1, closed: 1 });
    s += Rc('#A8673A', 640, 790, 160, 70, 6) + L('M650,825 L790,825', 4, '#7A4A2E');
    const sip = (t - a) % 4 > 3.2 && !talk('narr');
    s += RG('cactus', { x: 690, y: 860, s: 1.15, sit: 40, arms: { l: [20, 8], r: sip ? [150, 20, 30] : [70, -16] }, hold: { r: TEA(t) }, holdS: 0.5, holdRot: { r: sip ? 150 : 0 },
      head: { face: sip ? 'fHappy' : 'fSmug', talk: talk('narr'), rot: Math.sin(t * 1.5) * 3 } });
    s += `<g transform="translate(440 600) rotate(-4)">${Rc('#FFF6D8', -145, -36, 290, 72, 10)}${TXa('في الطابور من 1998', 0, 13, 34, '#C8433A')}</g>`;
    const ask = a + 4.6; // «وإنت؟»
    let cx = lerp(1000, 760, seg(t, a, a + 3)), z = lerp(1.0, 1.5, seg(t, a, a + 3));
    const kk = seg(t, ask, ask + 0.5); cy0 = lerp(560, 520, kk); z = lerp(z, 1.9, kk);
    let out = camAt(s, cx, cy0, z);
    out += CARD(1250, 330, seg(t, ask + 0.4, ask + 0.8), 'قولّي في الكومنتات', 'ولا كنت إنت الواسطة؟');
    return out;
  },
});
let cy0 = 560;
function SC_ICE(t, ic) {
  let s = PL.lobby(t);
  const melt = seg(t, ic - 0.4, ic + 5);
  s += ITEM('butter', 760, 860, 1.6, { flip: 1, closed: 1 }) + ITEM('jam', 560, 860, 1.5, { flip: 1, ph: 2 });
  s += E('#9AD8F0', 1180, 862, 80 + melt * 120, 14 + melt * 8);
  s += RG('ice', { x: 1180, y: 860, s: 1.2, sq: 1 - melt * 0.28, lean: Math.sin(t * 2) * 3, arms: { l: [25, 10], r: [talk('ice') ? 60 : 20, -8] },
    head: { face: 'fSad', talk: talk('ice'), rot: -6, over: SWEAT(0, -240, t, 2).replace(/stroke-width="4"/g, 'stroke-width="1.5"') } });
  s += SWEAT(1180, 240, t, 3);
  return camAt(s, 1000, 560, 1.35) + `<g transform="translate(1560 120)">${Rc('#FFFFFF', -150, -40, 300, 80, 12)}${TXa('آخر الطابور', 0, 14, 40)}</g>`;
}
function SOCIAL(kind, x, y, sc) {
  let g = '';
  if (kind === 'fb') g = Rc('#1877F2', -70, -70, 140, 140, 32) + TXa('f', 6, 50, 130, '#FFFFFF');
  if (kind === 'ig') g = `<rect x="-70" y="-70" width="140" height="140" rx="38" fill="#D62976" stroke="${INK}" stroke-width="6"/><rect x="-42" y="-42" width="84" height="84" rx="24" fill="none" stroke="#FFF" stroke-width="10"/><circle r="20" fill="none" stroke="#FFF" stroke-width="10"/><circle cx="28" cy="-28" r="6" fill="#FFF"/>`;
  if (kind === 'tt') g = Rc('#111111', -70, -70, 140, 140, 32) + `<path d="M4,-44 V20 A18,18 0 1 1 -14,2 M4,-44 Q12,-20 34,-18" fill="none" stroke="#25F4EE" stroke-width="12" stroke-linecap="round" transform="translate(-3 -3)"/><path d="M4,-44 V20 A18,18 0 1 1 -14,2 M4,-44 Q12,-20 34,-18" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>`;
  if (kind === 'yt') g = Rc('#FF0000', -100, -70, 200, 140, 40) + `<path d="M-24,-36 L38,0 L-24,36Z" fill="#FFF"/>`;
  return sc <= 0 ? '' : `<g transform="translate(${x} ${y}) scale(${sc.toFixed(3)})">${g}</g>`;
}
// next-episode cover: «دايت بالمشمش» — the falafel on a scale, sweating, an apricot on a plate
function COVER_EP3(t) {
  let c = `<defs><clipPath id="covClip"><rect x="190" y="300" width="740" height="416" rx="24"/></clipPath></defs><g clip-path="url(#covClip)">` + Rc('#FFB65C', 190, 300, 740, 416, 24) + `<circle cx="760" cy="420" r="230" fill="#FFCF80"/>`;
  c += Rc('#E9EEF2', 255, 608, 260, 50, 14) + Rc('#B8C2CE', 285, 620, 200, 26, 8) + TXa('!!!', 385, 641, 24, '#C8433A');
    c += RG('falafel', { x: 385, y: 612, s: 0.52, arms: { l: [58, 12, 78], r: [58, 12, 78] }, belly: `<ellipse cx="0" cy="-92" rx="52" ry="60" fill="#F2B84B" stroke="#2B2420" stroke-width="2.6"/><path d="M-30,-60 q30,14 60,0" fill="none" stroke="#D99A2E" stroke-width="3"/><path d="M-6,-72 q6,4 12,0" fill="none" stroke="#2B2420" stroke-width="2"/>`, head: { face: 'fShock', rot: -6, over: SWEAT(0, -240, t, 2).replace(/stroke-width="4"/g, 'stroke-width="1.5"') } });
  c += E('#FFFFFF', 700, 640, 120, 26) + E('#F39A3B', 700, 600, 52, 46) + E('#FFC56B', 686, 588, 18, 14, 'stroke="none"') + L('M700,556 q6,-20 22,-26', 6) + `<path d="M722,530 q30,-10 40,10 q-26,8 -40,-10z" fill="#7FB069" stroke="${INK}" stroke-width="5"/>`;
  c += TXa('دايت', 700, 395, 84, '#FFFFFF', 12, INK) + TXa('بالمشمش!', 720, 480, 70, '#FFE15A', 12, INK);
  c += `</g><rect x="190" y="300" width="740" height="416" rx="24" fill="none" stroke="#FFF4D6" stroke-width="10"/>`;
  return c;
}
function ENDCARD(T) {
  let s = BG.flat('#2F6E4E');
  const k = ob(cl(T / 0.5)), pop = d => ob(cl((T - d) / 0.35));
  s += `<g transform="translate(960 540) scale(${k}) translate(-960 -540)">`;
  s += TXa('الحلقة الجاية', 560, 250, 70, '#FFF4D6', 10, INK) + COVER_EP3(T);
  s += TXa('تابعنا', 1460, 250, 70, '#FFF4D6', 10, INK);
  s += `<defs><clipPath id="logoClip"><circle cx="1460" cy="470" r="150"/></clipPath></defs><circle cx="1460" cy="470" r="160" fill="#FFF4D6" stroke="${INK}" stroke-width="8"/><image href="${LOGO_PNG}" x="1310" y="320" width="300" height="300" clip-path="url(#logoClip)"/>`;
  s += SOCIAL('yt', 1250, 720, 0.55 * pop(0.5)) + SOCIAL('fb', 1390, 720, 0.55 * pop(0.65)) + SOCIAL('ig', 1530, 720, 0.55 * pop(0.8)) + SOCIAL('tt', 1670, 720, 0.55 * pop(0.95));
  s += `<g opacity="${pop(1.1).toFixed(2)}"><text x="1460" y="845" text-anchor="middle" direction="ltr" font-family="Arial Rounded MT Bold, Arial" font-weight="bold" font-size="48" fill="#FFF4D6" stroke="${INK}" stroke-width="8" paint-order="stroke">@sabbaraa</text></g>`;
  s += `</g>`;
  return s;
}

const REEL = {"segs":[[0,23.1,72.9]],"hook":["اتعيّن عشان","ابن أخت مين؟!"],"cx":240,"cw":1440,"caps":[[0.4,4.1,"ده ابن أختي..."],[4.5,7.1,"أهلاً يا باشمهندس!"],[8.4,11.1,"هو ده بيعرف يقفل باب؟"],[11.5,12.9,"أنا بعرف أفتحه!"],[13.4,21.4,"دي صلة رحم!"],[21.7,23.1,"صلة رحم؟!"]],"q":["حصلت معاك؟","مين أخد مكانك بالواسطة؟"]};
// Vertical reels 1080x1920 for Instagram/TikTok: an episode moment, a comment question, then the voiced cactus CTA.
const CTAENV = [0.06,0.26,0.5,0.56,0.79,1,1,1,0.99,0.81,0.41,1,1,1,1,0.75,0.04,0,0.86,1,1,1,1,1,1,0.58,0.62,0.49,0.21,0.43,1,1,1,1,0.75,0.53,1,0.51,0.23,0.03,0,0,0,0,0,0,0,0,0,0,0.95,1,0.66,0.47,0.28,0.22,0.27,0.85,1,1,1,1,0.69,0.35,0.8,0.56,0.01,0.15,1,1,0.7,0.54,0.85,0.86,1,0.68,0.62,1,1,1,0.37,0.49,1,1,0.52,1,1,1,1,1,0.31,1,1,0.16,1,1,0.8,0.86,0.33,0.27,0.32,0.57,1,1,0.29,0.03,0.29,0.25,0.48,0.96,0.65,0.36,0.11,0.05,0.04,0.03,0,0.01,0.03,0.05,0.04,0.03,0.04,0.11,0.74,0.45,0.57,0.13,0.08,1,1,0.91,0,0.14,1,0.23,0.32,0.99,0.05,0,0.16,0.79,0.78,0.6,1,1,0.58,0.54,0.81,0.45,0.65,1,1,1,0.54,0.4,0.02,0.08,0.35,1,1,0.25,0.41,0.28,0.26,0.3,0.68,0.4,0.42,0.51,0.62,0.16,0.07,0.06,0.15,0.2,0.08,0.06,0,0.09,1,1,1,0.33,0.2,0.22,0.18,0.08,0.02,0.01,0.01,0.02,0.02,0.03,0.02,0.01,0.35,0.79,1,0.22,0.28,1,0.97,0.38,1,0.95,1,1,1,0.89,1,1,0.8,0.47,0.7,0.66,0.35,0.5,0.44,0.11,0.06,1,1,1,0.74,0.34,0.03,0.44,1,1,0.04,0.01,0.07,0.01,0,0,0.08,0.61,1,0.37,0.12,0.41,0.59,0.47,0.32,0.54,0.53,0,0.91,0.98,0.36,0.06,0.01,0,0,0.79,1,1,0.05,1,0.91,0.16,0.09,0,1,1,0.52,0.01,0,0.07,0.06,0.02,0,0,0,0,0,0,0,0.3,0.81,1,1,1,1,1,1,0.47,0.52,0.82,0.68,0.47,0.29,0.32,0.23,0.1,0.01];
const BIG = (txt, y, size, fill, k = 1, rot = 0) => k <= 0 ? '' : `<g transform="translate(540 ${y}) scale(${ob(k).toFixed(3)}) rotate(${rot})">${TXa(txt, 0, 0, size, fill, 14)}</g>`;
function ICON(kind, x, y, k) {
  if (k <= 0) return '';
  let g = '';
  if (kind === 'fb') g = Rc('#1877F2', -70, -70, 140, 140, 32) + TXa('f', 6, 50, 130, '#FFFFFF');
  if (kind === 'ig') g = `<rect x="-70" y="-70" width="140" height="140" rx="38" fill="#D62976" stroke="${INK}" stroke-width="6"/><rect x="-42" y="-42" width="84" height="84" rx="24" fill="none" stroke="#FFF" stroke-width="10"/><circle r="20" fill="none" stroke="#FFF" stroke-width="10"/><circle cx="28" cy="-28" r="6" fill="#FFF"/>`;
  if (kind === 'tt') g = Rc('#111111', -70, -70, 140, 140, 32) + `<path d="M4,-44 V20 A18,18 0 1 1 -14,2 M4,-44 Q12,-20 34,-18" fill="none" stroke="#25F4EE" stroke-width="12" stroke-linecap="round" transform="translate(-3 -3)"/><path d="M4,-44 V20 A18,18 0 1 1 -14,2 M4,-44 Q12,-20 34,-18" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>`;
  if (kind === 'yt') g = Rc('#FF0000', -100, -70, 200, 140, 40) + `<path d="M-24,-36 L38,0 L-24,36Z" fill="#FFF"/>`;
  return `<g transform="translate(${x} ${y}) scale(${ob(k).toFixed(3)})">${g}</g>`;
}

// REEL = { segs:[[t0,t1,epTime]], hook, caps:[[t0,t1,text]], q, cx, cw }
const QDUR = 3.2, CTADUR = 10.0;
const MAIN = REEL.segs[REEL.segs.length - 1][1], QA = MAIN, CA = MAIN + QDUR;
const TDUR = CA + CTADUR;
function render(t) {
  NOW = t;
  let s = `<rect width="1080" height="1920" fill="#2F6E4E"/>`;
  const seg = REEL.segs.find(g => t >= g[0] && t < g[1]);
  if (seg) {
    render0(seg[2] + (t - seg[0]));
    const inner = document.getElementById('v').innerHTML, cw = REEL.cw || 1440, h = 1080 * 1080 / cw, y = 960 - h / 2 + 40;
    s += `<svg x="0" y="${y}" width="1080" height="${h}" viewBox="${REEL.cx || 240} 0 ${cw} 1080" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
    s += `<rect y="${y + h}" width="1080" height="12" fill="${INK}"/><rect y="${y - 12}" width="1080" height="12" fill="${INK}"/>`;
    [].concat(REEL.hook).forEach((h, i, a) => { s += BIG(h, (a.length > 1 ? 290 : 340) + i * 110, 92, '#FFD45A', cl((t - i * 0.15) / 0.3), -2); }) + BIG('صبّارة | الحلقة 2', 150, 54, '#FFF4D6', 1);
    const c = REEL.caps.find(k => t >= k[0] && t < k[1]);
    if (c) s += BIG(c[2], 1540, 74, '#FFFFFF', cl((t - c[0]) / 0.25));
  } else if (t < CA) { // comment question
    const T = t - QA, pop = a => cl((T - a) / 0.3);
    s += `<rect width="1080" height="1920" fill="#24563D"/>`;
    s += `<g transform="translate(540 760) scale(${ob(pop(0)).toFixed(3)})"><path d="M-430,-260 h860 a60,60 0 0 1 60,60 v360 a60,60 0 0 1 -60,60 h-560 l-120,110 l10,-110 h-190 a60,60 0 0 1 -60,-60 v-360 a60,60 0 0 1 60,-60z" fill="#FFFFFF" stroke="${INK}" stroke-width="12"/>${TXa(REEL.q[0], 0, -60, 84, INK)}${TXa(REEL.q[1], 0, 70, 84, '#C8433A')}</g>`;
    s += BIG('اكتب رأيك بالكومنتات', 1260, 80, '#FFD45A', pop(0.6));
    const bob = Math.sin(T * 8) * 20, ak = pop(0.9);
    if (ak > 0) s += `<g transform="translate(540 ${1460 + bob}) scale(${ob(ak).toFixed(3)})"><path d="M-60,-90 h120 v90 h70 l-130,130 l-130,-130 h70z" fill="#FFD45A" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/></g>`;
  } else {
    const T = t - CA, v = (CTAENV[Math.floor(T * 30)] || 0), tk = v < 0.06 ? 0 : Math.min(1, v * 1.5);
    s += `<rect width="1080" height="1920" fill="#2F6E4E"/>`;
    for (let i = 0; i < 16; i++) { const an = i * 22.5 + t * 12; s += `<path d="M540,900 L${540 + Math.cos((an - 5) * Math.PI / 180) * 2000},${900 + Math.sin((an - 5) * Math.PI / 180) * 2000} L${540 + Math.cos((an + 5) * Math.PI / 180) * 2000},${900 + Math.sin((an + 5) * Math.PI / 180) * 2000}Z" fill="#3E8A62" opacity="0.6"/>`; }
    for (let i = 0; i < 24; i++) { const x = (i * 263) % 1080, y = ((t * 220 + i * 173) % 2100) - 100, c = ['#FFD45A', '#FF7A3A', '#FFFFFF', '#E86A9A'][i % 4]; s += `<rect x="${x}" y="${y}" width="18" height="28" fill="${c}" transform="rotate(${(t * 200 + i * 40) % 360} ${x + 9} ${y + 14})"/>`; }
    const pop = (a0) => cl((T - a0) / 0.3);
    if (T < 1.65) s += BIG('حصل إيه للبيضة؟!', 330, 110, '#FFD45A', pop(0), -3);
    else {
      s += ICON('yt', 540, 240, pop(1.65)) + BIG('الحلقة كاملة نازلة قريب', 400, 74, '#FFF4D6', pop(1.75)) + BIG('على اليوتيوب', 490, 74, '#FFD45A', pop(1.9));
      const bk = pop(3.0), press = T > 4.4 && T < 4.7 ? 0.9 : 1;
      if (bk > 0) s += `<g transform="translate(540 640) scale(${(ob(bk) * press).toFixed(3)})">${Rc(T > 4.5 ? '#606060' : '#FF0000', -230, -60, 460, 120, 60)}${TXa(T > 4.5 ? 'تم الاشتراك' : 'اشترك', 0, 24, 70, '#FFFFFF')}</g>`;
      if (T > 3.6 && T < 5.4) { const hx = lerp(820, 600, sm((T - 3.6) / 0.8)), hy = lerp(840, 670, sm((T - 3.6) / 0.8)); s += `<g transform="translate(${hx} ${hy}) scale(1.6)">${P('#FFFFFF', 'M0,0 L0,46 L12,34 L22,56 L30,52 L20,31 L36,31Z')}</g>`; }
      s += BIG('وتابعونا على', 800, 72, '#FFF4D6', pop(5.9));
      s += ICON('fb', 300, 950, pop(6.5)) + ICON('ig', 540, 950, pop(7.1)) + ICON('tt', 780, 950, pop(7.8));
      const hk = pop(8.6); if (hk > 0) s += `<g transform="translate(540 1130) scale(${ob(hk).toFixed(3)})"><text x="0" y="0" font-family="Segoe UI, Arial" font-weight="900" font-size="96" fill="#FFFFFF" text-anchor="middle" direction="ltr" stroke="${INK}" stroke-width="14" paint-order="stroke" stroke-linejoin="round">@sabbaraa</text></g>`;
    }
    const arm = T < 1.65 ? [40 + Math.sin(t * 6) * 15, -12] : [150 + Math.sin(t * 7) * 12, 10];
    s += RG('cactus', { x: 540, y: 2120, s: 1.45, arms: { l: [30 + Math.sin(t * 5) * 10, 8], r: arm }, bob: -Math.abs(Math.sin(t * 6)) * 8, head: { face: 'fHappy', talk: tk, rot: Math.sin(t * 4) * 5 } });
  }
  const cuts = REEL.segs.slice(1).map(g => g[0]).concat([QA, CA]);
  for (const c of cuts) if (t > c && t < c + 0.15) s += `<rect width="1080" height="1920" fill="#FFF" opacity="${(1 - (t - c) / 0.15) * 0.7}"/>`;
  document.getElementById('v').innerHTML = s;
}
