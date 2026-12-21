// 2-5. the four types
const PLANITEMS = ['أذاكر', 'أنضّف أوضتي', 'أبدأ كورس الإنجليزي', 'أرد على رسالة خالتي'];
function PLANPAPER(n, o = {}) { // centred paper 460x560, n items shown (fractional = being written)
  let s = Rc('#FFFDF6', -230, -280, 460, 560, 10) + L('M-190,-170 L190,-170', 4, '#E8B0A0');
  s += TXa(o.next ? 'خطة الأسبوع الجاي' : 'خطة الأسبوع', 0, -200, o.next ? 46 : 54, INK);
  if (o.cross) s += L(`M-150,-214 L${f2(-150 + 300 * o.cross)},-206`, 10, '#C8433A');
  PLANITEMS.forEach((it, j) => {
    const k = cl(n - j); if (k <= 0) return;
    s += `<g opacity="${f2(Math.min(1, k * 3))}">` + `<circle cx="170" cy="${-100 + j * 95}" r="14" fill="none" stroke="${INK}" stroke-width="5"/>` + TXa(it, -10, -88 + j * 95, 40, INK) + `</g>`;
    if (j === 3 && k > 0.6) s += TXa('(من 2023)', -20, -40 + j * 95, 30, '#C8433A');
  });
  return s;
}
const DAYS = [['الحد', 'sun', 'الجو حر'], ['الاتنين', 'snow', 'الجو برد'], ['التلات', 'wifioff', 'النت فاصل'], ['الأربع', 'wifi', 'النت رجع']];
Object.assign(SC, {
  plan(t) {
    const p1 = AT('p1'), p2 = AT('p2'), p3 = AT('p3'), p4 = AT('p4');
    if (t < p2 - 0.3) { // card 1 + «وده... أنا»
      const me = t > p1 + 2.2;
      return TYPEINTRO(t, 0, p1, { who: RG('cactus', { x: 1460, y: 960, s: 1.35, back: me ? CAPE(t, 0.55) : '', front: me ? KNOT : '', arms: { l: [14, 8], r: me ? [40, -40, 30] : [14, 8] }, head: { face: me ? 'fSmug' : 'fHappy', talk: talk(), rot: Math.sin(t * 2) * 3 } }) });
    }
    if (t < p3 - 0.2) { // Saturday morning, crazy energy, she grabs a paper
      const k = FR(t, 'p2');
      let w = PL.living(t) + `<path d="M330,180 L540,150 L1500,860 L900,980Z" fill="#FFF3B0" opacity="0.3"/>`;
      const vib = Math.sin(t * 60) * 4 * (k > 0.25 ? 1 : 0);
      w += RG('cactus', { x: 1000 + vib, y: 860, s: 1.25, arms: { l: [30 + Math.sin(t * 20) * 20, 8], r: k > 0.7 ? [70, 12] : [40 + Math.sin(t * 22) * 30, 8] }, hold: k > 0.7 ? { r: PLANPAPER(0) } : null, holdS: 0.16, head: { face: 'fDet', talk: talk() } });
      if (k > 0.2) for (let j = 0; j < 8; j++) { const a = j * 0.785 + t * 1.5, r = 250 + 30 * Math.sin(t * 9 + j), x = 1000 + Math.cos(a) * r, y = 560 + Math.sin(a) * r * 1.15;
        w += `<path d="M${f2(x)},${f2(y)} l${f2(Math.cos(a) * 20 - 12)},${f2(Math.sin(a) * 20 + 10)} l24,-6 l${f2(Math.cos(a) * 26)},${f2(Math.sin(a) * 26 + 6)}" fill="none" stroke="#FFC21A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`; }
      return camAt(w, 1000, 560, lerp(1.1, 1.3, k)) + CALCORNER(t, 'السبت', '#5E9A4E');
    }
    if (t < p4 - 0.2) { // the paper, items written one by one
      const k = FR(t, 'p3'), n = k < 0.12 ? k / 0.12 * 0.9 : k < 0.3 ? 1 + (k - 0.12) / 0.18 : k < 0.5 ? 2 + (k - 0.3) / 0.2 : 3 + cl((k - 0.5) / 0.25);
      let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#A8673A"/>` + G(960, 560, 1.55, PLANPAPER(n), -2);
      const j = Math.min(3, Math.floor(n)), py = 560 + (-88 + j * 95) * 1.55;
      w += G(lerp(1200, 760, cl(n - j)) + Math.sin(t * 30) * 8, py - 40, 1.6, PEN(), 25);
      return camAt(w, 960, lerp(500, 620, k), lerp(1.05, 1.2, k));
    }
    // «تحس بإنجاز. إنجاز ضخم... فتنام.»
    const k = FR(t, 'p4'), sleep = k > 0.78;
    if (!sleep) {
      const puff = 1 + 0.12 * seg(k, 0.1, 0.5);
      return TALK(t, { face: 'fHappy', z: 1.15, cy: 500, arms: { l: [60, -20], r: [60, -20] }, top: '', lean: 0 }).replace('scale(', 'scale(') + TAG(1350, 300, lin(k, 0.3, 0.38), 'إنجاز!', 80, '#FFE15A') + TAG(560, 380, lin(k, 0.5, 0.58), 'ضخم!!', 70, '#5E9A4E', '#FFFFFF', 6);
    }
    let w = PL.living(t) + RISE(t, 0) + ZZZ(1000, 480, t) + G(900, 845, 0.28, PLANPAPER(4), 0);
    return camAt(w, 1000, 600, 1.35);
  },
  week(t) {
    const ids = ['p5', 'p6', 'p7', 'p8'];
    let d = 0; for (let j = 0; j < 4; j++) if (t >= AT(ids[j]) - 0.25) d = j;
    const a = AT(ids[d]), k = FR(t, ids[d]);
    let w = PL.living(t, { noCal: 1 });
    if (d === 0) { // hot: lying on the floor, heat waves
      w += `<rect x="-3000" y="-2000" width="8000" height="5000" fill="#FF8A3A" opacity="0.28"/>` + G(980, 860, 1, RG('cactus', { s: 1.1, head: { face: 'fDroop' }, arms: { l: [90, 0], r: [90, 0] } }), -88) + SWEAT(760, 600, t, 3, 1.4);
      for (let i = 0; i < 4; i++) { const p = (t * 0.6 + i / 4) % 1; w += `<path d="M${500 + i * 300},${900 - p * 600} q30,-30 0,-60 q-30,-30 0,-60" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round" opacity="${f2(0.6 * (1 - p))}"/>`; }
    }
    if (d === 1) { // cold: wrapped in the blanket, shivering, snow
      w += `<rect x="-3000" y="-2000" width="8000" height="5000" fill="#7AB8E8" opacity="0.3"/>`;
      w += RG('cactus', { x: 1000 + Math.sin(t * 70) * 5, y: 860, s: 1.25, back: CAPE(t, 0), front: KNOT, head: { face: 'fDroop', rot: Math.sin(t * 60) * 2 }, arms: { l: [35, 20], r: [35, 20] } });
      for (let i = 0; i < 14; i++) { const p = (t * 0.25 + i / 14) % 1; w += G((i * 157) % 1920, -100 + p * 1200, 0.25, ICON.snow()); }
    }
    if (d === 2) { // the internet is down: staring at the phone, router blinking red
      w += RG('cactus', { x: 1000, y: 860, s: 1.25, arms: { l: [20, 8], r: [65, 30] }, hold: { r: PHONE_S() }, holdS: 0.55, head: { face: 'fSkep', rot: 8 } });
      w += Rc('#2B2B33', 1300, 800, 200, 60, 12) + L('M1340,800 L1320,700 M1460,800 L1480,700', 8) + `<circle cx="1440" cy="830" r="12" fill="${Math.sin(t * 8) > 0 ? '#FF3B30' : '#5A1E16'}"/>` + G(1400, 600, 0.8, ICON.wifi(1));
    }
    if (d === 3) { // the internet is back: a golden opportunity... to watch something
      w += Rc('#2B2B33', 600, 330, 480, 300, 14) + `<rect x="620" y="350" width="440" height="260" fill="#6FB7E0"/>` + `<path d="M800,420 L900,480 L800,540Z" fill="#FFFFFF"/>` + Rc('#2B2B33', 820, 630, 40, 40, 4);
      if (k > 0.35) for (let i = 0; i < 7; i++) { const p = (t * 0.7 + i / 7) % 1; w += `<path d="M${840 + Math.cos(i) * p * 500},${480 + Math.sin(i * 1.7) * p * 300} l14,-26 l14,26z" fill="#FFE15A" opacity="${f2(1 - p)}"/>`; }
      w += RG('cactus', { x: 1250, y: 860, s: 1.2, sit: 40, arms: { l: [30, 8], r: [k > 0.35 ? 150 : 40, -10, 40] }, hold: { r: k > 0.35 ? '' : PHONE_S() }, holdS: 0.55, head: { face: k > 0.35 ? 'fLaugh' : 'fShock', rot: -10 } });
      w += G(1500, 300, 1, ICON.wifi(0), 0, 0.9);
    }
    const s = camAt(w, 1000, 560, lerp(1.15, 1.3, k), Math.sin(d * 2) * 2);
    return s + DAYCARD(t, d, a);
  },
  thu(t) {
    const p9 = AT('p9'), p10 = AT('p10');
    if (t < p10 - 0.2) {
      const k = FR(t, 'p9');
      if (k < 0.62) { // Thursday, very serious, glasses on, at the table
        let w = PL.living(t);
        w += RG('cactus', { x: 1040, y: 860, s: 1.25, sit: 30, arms: { l: [50, 12], r: [55, 14] }, hold: { r: PEN() }, holdS: 0.5, head: { face: 'fDet', over: C_SPECS, rot: 6 } });
        w += G(1040, 830, 0.4, PLANPAPER(4), -4);
        return camAt(w, 1040, 560, lerp(1.2, 1.5, k)) + CALCORNER(t, 'الخميس', '#C8433A');
      }
      const c = seg(k, 0.66, 0.8), nx = lin(k, 0.82, 0.96);
      let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#A8673A"/>` + G(960, 560, 1.6, PLANPAPER(4, { cross: c }), -2);
      if (nx > 0) w += G(960, 70, 1.6, `<g opacity="${f2(nx)}">${TXa('خطة الأسبوع الجاي', 0, 0, 46, '#C8433A')}</g>`, -4);
      w += G(lerp(700, 1200, c) + Math.sin(t * 30) * 6, 140, 1.6, PEN(), 25);
      return camAt(w, 960, 420, 1.25) + TAG(1500, 900, lin(k, 0.85, 0.9), 'تمّ الإنجاز ✓', 54, '#5E9A4E', '#FFFFFF');
    }
    return TALK(t, { face: FR(t, 'p10') > 0.55 ? 'fWink' : 'fSkep', arms: { l: [40 + Math.sin(t * 3) * 10, -30], r: [40 + Math.sin(t * 3) * 10, -30] }, z: 1.2, cy: 480 });
  },
});
// top-left day sheet
function CALCORNER(t, day, col) { return G(230, 230, 0.6, CALPAGE(day, '', { col, subSize: 1 }), -4); }
function DAYCARD(t, d, a) {
  const [day, ic, txt] = DAYS[d], k = ob(lin(t, a - 0.25, a + 0.1));
  const icon = ic === 'sun' ? ICON.sun() : ic === 'snow' ? ICON.snow() : ICON.wifi(ic === 'wifioff');
  return G(270, 260, 0.7 * k, CALPAGE(day, '', { col: ['#F2A23A', '#5B8BD6', '#8A8A9A', '#5E9A4E'][d] }) + G(0, 20, 0.9, icon) + TXa(txt, 0, 170, 50, INK), lerp(-30, -5, k));
}
