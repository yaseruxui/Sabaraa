// 1. hook «صباح السبت الموعود» + intro + title
const ALARM = { x: 1040, y: 730, s: 0.8 };
// the blanket tied at her neck as a cape (body-local coords). fly 0 = hangs down behind her, 1 = flies out sideways in the wind
function CAPE(t, fly = 1) {
  const f = cl(fly), a = (6 + 70 * f + Math.sin(t * 7) * 6 * f) * Math.PI / 180, Lc = 128;
  const dir = [Math.sin(a), Math.cos(a)], n = [Math.cos(a), -Math.sin(a)];
  const top = -134, c = [dir[0] * Lc, top + dir[1] * Lc], wv = Math.sin(t * 11) * 9 * f + Math.sin(t * 2.5) * 2;
  const hw = 30 + 14 * f, hl = [c[0] - n[0] * hw, c[1] - n[1] * hw], hr = [c[0] + n[0] * hw, c[1] + n[1] * hw];
  const p = (x, y) => n1(x) + ',' + n1(y), mid = (u, w) => [dir[0] * Lc * u + n[0] * w, top + dir[1] * Lc * u + n[1] * w];
  const ml = mid(0.5, -24 - 8 * f + wv * 0.6), mr = mid(0.5, 24 + 8 * f + wv * 0.6), h1 = [c[0] - n[0] * hw * 0.5 + dir[0] * (8 + wv), c[1] - n[1] * hw * 0.5 + dir[1] * (8 + wv)], h2 = [c[0] + n[0] * hw * 0.5 + dir[0] * (2 - wv), c[1] + n[1] * hw * 0.5 + dir[1] * (2 - wv)];
  const d = `M${p(-11, top)} Q${p(...ml)} ${p(...hl)} Q${p(...h1)} ${p(...c)} Q${p(...h2)} ${p(...hr)} Q${p(...mr)} ${p(11, top)}Z`;
  let s = `<path d="${d}" fill="#9B7BC8" stroke="${OL}" stroke-width="1.8" stroke-linejoin="round"/>`;
  s += `<path d="M${p(3, top)} Q${p(...mid(0.5, 14 + wv * 0.6))} ${p(...hr)} Q${p(...mr)} ${p(11, top)}Z" fill="#7B5BA8" opacity="0.5"/>`;
  [[0.35, -8], [0.6, 10], [0.82, -12], [0.8, 18]].forEach(([u, w]) => { const q = mid(u, w + wv * u * 0.6); s += `<circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="3.2" fill="#FFD23F" stroke="${OL}" stroke-width="1"/>`; });
  return s;
}
// the knot at the neck (drawn in front of the body)
const KNOT = `<path d="M-12,-136 Q0,-130 12,-136 L9,-130 Q0,-126 -9,-130Z" fill="#9B7BC8" stroke="#2A1810" stroke-width="1.5"/><ellipse cx="0" cy="-131" rx="4.5" ry="3.5" fill="#7B5BA8" stroke="#2A1810" stroke-width="1.3"/><path d="M-2,-128 L-7,-118 L-1,-120Z M2,-128 L7,-117 L1,-120Z" fill="#9B7BC8" stroke="#2A1810" stroke-width="1.2" stroke-linejoin="round"/>`;
// the cactus asleep / rising on the couch. k: 0 lying .. 1 standing hero
function RISE(t, k, o = {}) {
  const x = lerp(1270, 1000, k), y = lerp(640, 860, k), rot = lerp(-90, 0, sm(k));
  const cape = k > 0.05 ? CAPE(t, sm(cl(k * 1.6))) : '';
  let c = RG('cactus', { s: 1.05, noShadow: k < 0.9, arms: k > 0.5 ? { l: [lerp(10, 40, k), 6], r: [lerp(10, 150, k), -10, 40] } : { l: [8, 6], r: [8, 6] },
    head: { face: o.face || (k < 0.05 ? 'fDroop' : 'fDet'), talk: o.talk || 0, rot: o.hrot || 0 }, back: cape, front: k > 0.05 ? KNOT : `<g transform="translate(0,-70) rotate(90) scale(0.46,0.22)"><use href="#p_blanket_cape"/></g>` });
  return G(x, y, 1, c, rot);
}
Object.assign(SC, {
  hook(t) {
    const h2 = AT('h2'), h3 = AT('h3');
    // 0 .. 0.62: the alarm rings filling the frame; the hand slams it
    if (t < 0.95) {
      const hit = 0.55, slam = sm(lin(t, 0.38, hit));
      let w = PL.living(t, { noCal: 1 });
      const ring = t < hit ? Math.sin(t * 70) * 7 : 0;
      if (t < hit) w += PROP('p_alarm', ALARM.x + Math.sin(t * 55) * 6, ALARM.y - Math.abs(Math.sin(t * 35)) * 14, ALARM.s, ring);
      else w += PROP('p_alarm_flat', ALARM.x, ALARM.y + 40, ALARM.s * 1.05);
      if (t > 0.3) { const hy = lerp(-300, ALARM.y - 120, slam); w += CARM([[ALARM.x + 40, -600], [ALARM.x + 10, hy - 40], [ALARM.x, hy]], 46) + E('#F07E74', ALARM.x, hy, 46, 30); }
      const z = lerp(3.1, 2.6, lin(t, 0, 0.9)), sh = shake(t, hit, 0.3, 18);
      return camAt(w, ALARM.x + sh, ALARM.y - 20 + sh * 0.5, z, ring * 0.3) + FLASH(t, hit, 0.18, '#FFFFFF', 0.45);
    }
    // 0.95 .. h3: the hero rise, camera turns around her, sun beam, music up
    if (t < h3 - 0.05) {
      const k = sm(lin(t, 0.95, h2 + 0.9));
      let w = PL.living(t, { noCal: 1 }) + PROP('p_alarm_flat', ALARM.x, ALARM.y + 40, ALARM.s * 1.05);
      w += `<path d="M330,180 L540,150 L1500,860 L900,980Z" fill="#FFF3B0" opacity="${f2(0.35 + 0.1 * Math.sin(t * 4))}"/>`;
      for (let i = 0; i < 9; i++) { const p = (t * 0.4 + i / 9) % 1; w += `<circle cx="${f2(700 + i * 90 + Math.sin(t + i) * 30)}" cy="${f2(800 - p * 500)}" r="${f2(5 + (i % 3) * 3)}" fill="#FFF6C8" opacity="${f2(1 - p)}"/>`; }
      w += RISE(t, k, { talk: 0 });
      if (k < 0.1) w += ZZZ(980, 520, t);
      const z = lerp(1.25, 1.7, k), rot = lerp(-7, 5, k);
      return camAt(w, lerp(1150, 1000, k), lerp(640, 520, k), z, rot);
    }
    // h3: hard cut, deadpan to camera «للمرة التلتاشر... السنة دي.»
    const top = TAG(1480, 300, lin(t, h3 + 0.9, h3 + 1.2), 'المحاولة رقم 13', 54, '#C8433A', '#FFFFFF', 4);
    return TALK(t, { face: 'fDroop', z: 1.25, cy: 470, under: PROP('p_alarm_flat', 640, 1000, 0.8), cape: 1 }) + top;
  },
  intro(t) {
    const i1 = AT('i1'), i2 = AT('i2'), i3 = AT('i3'), i4 = AT('i4'), e4 = END('i4');
    if (t > e4 + 0.25) return TITLE(t - e4 - 0.25);
    if (t < i2 - 0.2) { // the wall calendar: 12 Saturdays, each «هبدأ»
      let w = PL.living(t, { noCal: 1, noCouch: 1, noTable: 1, noWin: 1 }) + PROP('p_calendar_12_saturdays', 960, 520, 2.4);
      const k = lin(t, i1 - 0.4, i2 - 0.2);
      return camAt(w, lerp(820, 1100, k), lerp(430, 560, k), lerp(1.3, 1.05, k));
    }
    if (t < i3 - 0.3) // «وإنت واحد منهم» pointing at the viewer
      return TALK(t, { face: t > i2 + 1.6 ? 'fWink' : 'fSmug', arms: { l: [14, 8], r: [lerp(14, 115, seg(t, i2 + 0.8, i2 + 1.3)), -14, 40] }, z: lerp(1, 1.05, lin(t, i2, i3)) + 0.22 * ob(lin(t, i2 + (END('i2') - i2) * 0.55, i2 + (END('i2') - i2) * 0.65)), cy: lerp(560, 470, seg(t, i2 + (END('i2') - i2) * 0.55, i2 + (END('i2') - i2) * 0.65)) });
    if (t < i4 - 0.2) { // 4 cards flip on the table; card 3 stays face-down with a glowing «?»
      let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#A8673A"/>` + [...Array(14)].map((_, j) => L(`M-400,${j * 90} Q960,${j * 90 + 20} 2400,${j * 90}`, 4, '#956036')).join('');
      [0, 1, 2, 3].forEach(j => {
        const fl = j === 2 ? 0 : seg(t, i3 - 0.3 + j * 0.22, i3 - 0.05 + j * 0.22);
        const inK = ob(lin(t, i3 - 0.3 + j * 0.12, i3 + j * 0.12));
        w += FLIPCARD(j, 300 + j * 440, 540 - (1 - inK) * 900, 0.95, fl, { rot: [-4, 3, -2, 5][j], glow: j === 2 ? 0.6 + 0.4 * Math.sin(t * 6) : 0 });
      });
      return camAt(w, 960, 540, lerp(1, 1.08, lin(t, i3, i4))) ;
    }
    return TALK(t, { face: 'fSmug', arms: { l: [14, 8], r: [60, 16] }, z: 1.12, top: '' }) + TAG(1450, 880, lin(t, i4 + 1, i4 + 1.3), 'إنت رقم كام؟', 60, '#FFE15A');
  },
});
// title card: logo + «صبّارة | 03» + the rubber stamp «مؤجَّل»
function TITLE(T) {
  let s = `<rect width="1920" height="1080" fill="#2F6E4E"/>` + [...Array(10)].map((_, j) => `<circle cx="${(j * 271) % 1920}" cy="${(j * 397) % 1080}" r="${60 + (j % 4) * 40}" fill="#3E8A62" opacity="0.5"/>`).join('');
  const k = ob(lin(T, 0, 0.45));
  s += G(960, 250, k * 0.8, `<defs><clipPath id="tLogo"><circle r="150"/></clipPath></defs><circle r="162" fill="#FFF4D6" stroke="${INK}" stroke-width="8"/><image href="${LOGO_PNG}" x="-150" y="-150" width="300" height="300" clip-path="url(#tLogo)"/>`);
  s += G(960, 500, ob(lin(T, 0.25, 0.6)), TXa('صبّارة | 03', 0, 0, 70, '#FFF4D6', 12, INK));
  s += G(960, 900, ob(lin(T, 1.0, 1.3)), TXa('لحين إشعار آخر', 0, 0, 96, '#FFE15A', 14, INK));
  const st = lin(T, 0.85, 1.05);
  if (st > 0) s += G(960, 690, lerp(2.4, 1, st), `<g opacity="${f2(st)}">${Rc('none', -230, -80, 460, 150, 18).replace('fill="none"', 'fill="#00000000"').replace(`stroke="${INK}"`, 'stroke="#E8433A"').replace(`stroke-width="${LW}"`, 'stroke-width="12"')}${TXa('مؤجَّل', 0, 40, 120, '#E8433A')}</g>`, -12);
  return s + FLASH(T, 1.05, 0.15, '#FFE15A');
}
