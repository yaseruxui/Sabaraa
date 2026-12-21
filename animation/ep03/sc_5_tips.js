// 7-8. a tip for each type, the ending, the aunt's voice note, goodbye
function TIPFRAME(t, i, a, inner) { // small card in the corner + the scene
  return inner + G(150, 190, 0.42 * ob(lin(t, a - 0.3, a + 0.1)), CARD(i), -6);
}
Object.assign(SC, {
  tips(t) {
    let w = PL.living(t, { noCal: 1 }) + RG('cactus', { x: 960, y: 900, s: 1.3, arms: { l: [60, -10], r: [60, -10] }, head: { face: 'fHappy', talk: talk() } });
    [0, 1, 2, 3].forEach(j => { const p = ob(lin(t, AT('k0') + 0.2 + j * 0.25, AT('k0') + 0.5 + j * 0.25)); w += G(960 + (j - 1.5) * 380, 190, 0.4 * p, CARD(j), (j - 1.5) * 8); });
    return camAt(w, 960, 520, 1.05);
  },
  tip1(t) { // the sticky note on the spray's mouth: «أفتح الكتاب صفحة 12»
    const k = FR(t, 'k1'), slap = k > 0.55;
    let w = PL.living(t, { noCal: 1 });
    w += RG('spray', { x: 700, y: 900, s: 1.3, arms: { l: [20, 8], r: [slap ? 30 : 60, 10] }, head: { face: slap ? 'fShock' : 'fEvilRest', rot: slap ? -8 : 0, over: slap ? G(0, -170, 0.22, `<use href="#p_sticky_note"/>`) : '' } });
    if (!slap) w += G(880, 330, 1, Rc('#EDE3FF', -110, -45, 220, 90, 45) + TXa('بكرة...', 0, 16, 40, '#5A3E8A'));
    w += RG('cactus', { x: 1180, y: 900, s: 1.3, flip: 1, arms: { l: [14, 8], r: [slap ? 80 : 110, slap ? 0 : -10, 44] }, hold: slap ? null : { r: G(0, 0, 0.22, `<use href="#p_sticky_note"/>`) }, holdS: 1, head: { face: slap ? 'fWink' : 'fDet', talk: talk() } });
    let top = '';
    if (k > 0.7) top = TAG(960, 960, lin(k, 0.7, 0.78), 'أول خطوة صغيرة أوي', 56, '#5E9A4E', '#FFFFFF', 0);
    return TIPFRAME(t, 0, AT('k1'), camAt(w, 940, 540, 1.1) + FLASH(t, AT('k1') + (END('k1') - AT('k1')) * 0.55, 0.12, '#FFFFFF', 0.4) + top);
  },
  tip2(t) { // five minutes: the hourglass runs out and she keeps going; the crack closes
    const k = FR(t, 'k2');
    let w = ROOM2(t) + DESK(900, 760) + PROP('p_hourglass_5min', 1380, 560, 1.1, k > 0.5 ? 0 : 0);
    const sand = cl(k / 0.55);
    w += Rc('#F2C45A', 1350, 520 + sand * 40, 60, 40 * (1 - sand), 4).replace(`stroke="${INK}"`, 'stroke="none"');
    w += RG('egg', { x: 880, y: 860, s: 1.3, sit: 20, arms: { l: [70, 30], r: [70, 30] }, hold: { r: BOOK(1) }, holdS: 0.9, head: { face: k > 0.55 ? 'fHappy' : 'fNerv', over: CRACK(1 - seg(k, 0.5, 0.9)) } });
    let top = k > 0.55 ? TAG(1400, 250, lin(k, 0.55, 0.62), 'لسه بتذاكر!', 54, '#FFE15A') : '';
    return TIPFRAME(t, 1, AT('k2'), camAt(w, 1050, 520, 1.15) + top);
  },
  tip3(t) { // max three edits, then send: 👍
    const k = FR(t, 'k3'), cnt = Math.min(3, 1 + Math.floor(k * 6)), sent = k > 0.5, rep = lin(k, 0.6, 0.66);
    let w = ROOM2(t) + G(820, 560, 0.85, sent ? PHONEBIG({ sent: MSG1, reply: rep }) : PHONEBIG({ msg: MSGV[0], count: cnt }));
    if (rep > 0) w += G(820 - 110 * 0.85 + 0, 560 - 20 * 0.85, 0.85 * ob(rep), ICON.thumb());
    w += RG('ice', { x: 1420, y: 960, s: 1.15, arms: { l: [20, 8], r: [rep > 0 ? 150 : 40, -10, 40] }, head: { face: rep > 0 ? 'fHappy' : 'fRest' } });
    return TIPFRAME(t, 2, AT('k3'), camAt(w, 960, 540, 1));
  },
  tip4(t) { // the giant ball split into small balls, one per day
    const k = FR(t, 'k4'), sp = seg(k, 0.35, 0.75);
    const days = ['السبت', 'الحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس'];
    let w = ROOM2(t);
    days.forEach((d, j) => { w += G(330 + j * 250, 760, 0.42, CALPAGE(d, '', { col: '#5E9A4E' })); const p = lin(sp, j / 7, j / 7 + 0.25); if (p > 0) w += G(lerp(960, 330 + j * 250, p), lerp(420, 790, p) - Math.sin(p * Math.PI) * 200, 1, BALL(38)); });
    if (sp < 1) w += G(960, 420, 1 - sp * 0.85, BALL(160));
    w += RG('falafel', { x: 960, y: 1100, s: 1.0, noShadow: 1, arms: { l: [150, -20, 40], r: [150, -20, 40] }, head: { face: sp > 0.9 ? 'fHappy' : 'fNerv', over: SHADES } });
    return TIPFRAME(t, 3, AT('k4'), camAt(w, 960, 560, 1));
  },
  end(t) {
    const n1 = AT('n1'), n2 = AT('n2'), n3 = AT('n3'), n4 = AT('n4');
    if (t < n2 - 0.2) { // on the couch, calm: rest today, paid back tomorrow with interest
      const k = FR(t, 'n1');
      let w = PL.living(t) + RG('cactus', { x: 960, y: 860, s: 1.35, sit: 40, arms: { l: [30, 8], r: [60, 10] }, head: { face: 'fSmug', talk: talk() } });
      const a = ob(lin(k, 0.35, 0.45)), b = ob(lin(k, 0.7, 0.8));
      w += G(560, 300, a, Rc('#FFFFFF', -170, -60, 340, 120, 24) + TXa('راحة النهارده', 0, 18, 44, '#5E9A4E'));
      w += G(1380, 300, b, Rc('#FFFFFF', -190, -60, 380, 120, 24) + TXa('بكرة + فوايد', 0, 18, 44, '#C8433A'));
      if (b > 0) w += L('M760,300 L1170,300', 10, INK) + `<path d="M1150,280 L1190,300 L1150,320Z" fill="${INK}"/>`;
      return camAt(w, 960, 520, 1.1);
    }
    if (t < n3 - 0.2) return TALK(t, { face: 'fWink', z: 1.2, cy: 470, arms: { l: [40, -30], r: [40, -30] } });
    // «إنت رقم كام؟» — the four cards; «أنا رقم واحد»
    let w = PL.living(t, { noCal: 1 });
    [0, 1, 2, 3].forEach(j => { w += G(330 + j * 420, 420, 0.75 * ob(lin(t, n3 + j * 0.2, n3 + 0.3 + j * 0.2)) * (t > n4 && j === 0 ? 1.15 : 1), CARD(j), (j - 1.5) * 3); });
    w += RG('cactus', { x: 330, y: 1060, s: 1.0, arms: { l: [14, 8], r: [t > n4 ? 160 : 14, -10, 40] }, head: { face: t > n4 ? 'fHappy' : 'fSmug', talk: talk() } });
    return camAt(w, 960, 540, 1) + TAG(960, 900, lin(t, n3 + 0.6, n3 + 0.9), 'إنت رقم كام؟', 72, '#FFE15A', INK, -2) + TAG(1500, 1010, lin(t, n3 + 1.6, n3 + 1.9), 'قولّي في الكومنتات', 44, '#FFFFFF', INK, 0);
  },
  aunt(t) {
    const n5 = AT('n5'), n6 = AT('n6');
    if (t < n6 - 1.0) { // ✓ on «أرد على رسالة خالتي», and right away the phone rings
      let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#A8673A"/>` + G(760, 560, 1.4, PLANPAPER(4), -2);
      const tick = seg(t, n5 - 0.2, n5 + 0.3);
      if (tick > 0) w += `<path d="M${f2(760 + 170 * 1.4 - 20)},${f2(560 + (-100 + 3 * 95) * 1.4)} l18,22 l36,-46" fill="none" stroke="#2F9E4E" stroke-width="14" stroke-linecap="round" stroke-dasharray="120" stroke-dashoffset="${f2(120 * (1 - tick))}"/>`;
      const ring = t > END('n5') + 0.1;
      if (ring) w += G(1420 + Math.sin(t * 60) * 6, 560, 0.95, PHONEBIG({ title: 'خالتي' }) + Rc('#FFFFFF', -210, -120, 420, 260, 30) + TXa('خالتك بعتتلك', 0, -40, 44, INK) + TXa('فويس نوت', 0, 20, 44, INK) + TXa('14 دقيقة', 0, 90, 56, '#C8433A'));
      return camAt(w, 1000, 540, 1);
    }
    // she looks at the phone, then slowly at the camera: «...بكرة»
    const k = FR(t, 'n6'), look = seg(t, n6 - 0.9, n6 - 0.1);
    let s = TALK(t, { face: look > 0.5 ? 'fDroop' : 'fShock', z: 1.3, cy: 460, rot: lerp(18, 0, look), arms: { l: [14, 8], r: [70, 20] }, hold: { r: PHONE_S() }, holdS: 0.3 });
    if (k > 0.7) s += `<g opacity="${f2(lin(k, 0.7, 0.85))}">${G(1700, 940, 1, Rc('#8A5230', -200, -120, 400, 240, 10) + `<circle cx="-40" cy="0" r="10" fill="#FFE15A"/><circle cx="40" cy="0" r="10" fill="#FFE15A"/>` + TXa('ههه', 0, -60, 48, '#FFE15A', 8, INK))}</g>`;
    return s;
  },
  bye(t) {
    let w = PL.living(t, { noCal: 1, noTable: 1 });
    WHO4.concat(['spray']).forEach((who, j) => { w += RG(who, { x: 330 + j * 320, y: 920, s: 1.05, arms: { l: [14, 8], r: [150 + Math.sin(t * 7 + j) * 20, -10, 40] }, head: { face: who === 'spray' ? 'fEvilRest' : 'fHappy', talk: who === 'cactus' ? talk() : 0, over: who === 'falafel' ? SHADES : '' } }); });
    w += TAG(960, 160, lin(t, AT('n8') - 0.2, AT('n8') + 0.1), 'واصبروا... بس مش أوي', 70, '#2F6E4E', '#FFF4D6', 0);
    return camAt(w, 960, 560, 1);
  },
});
