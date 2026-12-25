// 7-8. «دليلي أنا»: four pages of tips, then the close (mom calls about WhatsApp) and the sign-off
const NBCORNER = (t, n, title, a, x = 960) => { const k = ob(lin(t, a - 0.1, a + 0.35)); return k <= 0 ? '' : G(x, 180, 0.7 * k, NBPAGE(n, title, { size: 60 }), 2); };
Object.assign(SC, {
  tips(t) {
    if (t < AT('k1') - 0.2) { // the new notebook opens
      let w = LIV(t, { noTable: 1 });
      w += RG('cactus', { x: 900, y: 1000, s: 1.3, arms: { l: [14, 8], r: [75, 14, 40] }, hold: { r: NOTEBOOK() }, holdS: 0.22 * ob(lin(t, AT('k0') - 0.2, AT('k0') + 0.4)), holdRot: { r: 6 }, head: { face: 'fHappy', talk: talk() } });
      return camAt(w, 980, 580, 1.08);
    }
    if (t < AT('k2') - 0.2) { // 1: the egg adds a small skill certificate next to the big diploma
      const k = FR(t, 'k1');
      let w = LIV(t, { noTable: 1, noCouch: 1 }) + Rc('#8A5230', 560, 720, 800, 36, 8) + Rc('#6E4A2E', 600, 756, 28, 104, 6) + Rc('#6E4A2E', 1290, 756, 28, 104, 6);
      w += G(760, 380, 0.75, DIPLOMA(), -3) + G(1120, 400, 0.5 * ob(lin(k, 0.35, 0.5)), DIPLOMA(), 4) + G(1120, 470, ob(lin(k, 0.35, 0.5)), TXa('مهارة', 0, 0, 40, '#5E9A4E', 6, '#FFFFFF'));
      w += CHAIR(980, 782) + RG('egg', { x: 960, y: 900, s: 1.15, sit: 30, arms: { l: [60, 10], r: [60, 10] }, head: { face: k > 0.5 ? 'fHappy' : 'fRest' } });
      w += Rc('#2B2B33', 860, 640, 200, 80, 10) + Rc('#9CB4C8', 872, 650, 176, 60, 6);
      return camAt(w, 960, 465, 1.05) + NBCORNER(t, 1, 'الشهادة بداية', AT('k1'));
    }
    if (t < AT('k3') - 0.2) { // 2: the ice switches off two of his four screens
      const k = FR(t, 'k2');
      let w = LIV(t, { noTable: 1, noCouch: 1 }) + Rc('#8A5230', 640, 720, 640, 36, 8) + Rc('#6E4A2E', 680, 756, 28, 104, 6) + Rc('#6E4A2E', 1210, 756, 28, 104, 6);
      const sc = [['شغل الصبح', '#F2994A', 560, 300, 1], ['شغل بالليل', '#3A3550', 1360, 300, 1 - lin(k, 0.4, 0.5)], ['شغلانة جانبية', '#5E9A4E', 420, 600, 1], ['كورس', '#9B7BC8', 1500, 600, 1 - lin(k, 0.55, 0.65)]];
      sc.forEach(([lb, c, x, y, on]) => w += G(x, y, 1, on > 0.01 ? SCREEN(lb, c, 1) : G(0, 0, 1, Rc('#2B2B33', -130, -90, 260, 180, 16) + Rc('#44444E', -114, -74, 228, 120, 8))));
      w += CHAIR(980, 782) + RG('ice', { x: 960, y: 900, s: 1.15, sit: 30, arms: { l: [60, 10], r: [60, 10] }, head: { face: k > 0.65 ? 'fHappy' : 'fRest' } });
      return camAt(w, 960, 450, 1.05) + NBCORNER(t, 2, 'مش لازم كل الشغلانات', AT('k2'));
    }
    if (t < AT('k4') - 0.2) { // 3: the falafel measures himself against himself from last year (a faded copy)
      const k = FR(t, 'k3');
      let w = LIV(t, { noTable: 1 });
      w += `<g opacity="0.35">${RG('falafel', { x: 600, y: 980, s: 1.1, arms: { l: [14, 8], r: [14, 8] }, head: { face: 'fRest', over: SHADES } })}</g>` + TXa('السنة اللي فاتت', 600, 1030, 40, '#6E4A2E');
      w += G(960, 760, 1, RULER());
      w += RG('falafel', { x: 1330, y: 980, s: 1.2, flip: 1, arms: { l: [14, 8], r: [100, 10, 40] }, head: { face: k > 0.4 ? 'fProud' : 'fRest', over: SHADES } }) + TXa('النهارده', 1330, 1030, 40, '#2F6E4E');
      return camAt(w, 960, 560, 1.05) + NBCORNER(t, 3, 'قيس نفسك بنفسك', AT('k3'));
    }
    // 4: the cactus with a headset explains the phone to her mom; both laugh
    const k = FR(t, 'k4');
    let w = LIV(t, { noTable: 1 });
    w += RELATIVE(1220, 760, 1.4, '#9B7BC8', -0.6, 0, t);
    w += RG('cactus', { x: 820, y: 1000, s: 1.25, arms: { l: [14, 8], r: [100, 10, 40] }, hold: { r: PHONE_S() }, holdS: 0.6, head: { face: k > 0.6 ? 'fLaugh' : 'fSmug', talk: talk(), over: HEADSET } });
    return camAt(w, 980, 515, 1.08) + NBCORNER(t, 4, 'احكي لأهلك بهدوء', AT('k4'), 1460);
  },
  close(t) {
    if (t < AT('n3') - 0.2) { // the old catalog next to her, the new notebook in her hand; shrug
      let w = LIV(t, { noTable: 1 });
      w += G(1340, 760, 0.3, CATALOG({ dusty: 1 }), 8);
      const shrug = t > AT('n2') - 0.1;
      w += RG('cactus', { x: 900, y: 900, s: 1.25, sit: 30, arms: shrug ? { l: [120, 30, 30], r: [120, 30, 30] } : { l: [40, 10], r: [70, 10, 40] }, hold: shrug ? undefined : { r: NOTEBOOK() }, holdS: 0.12, head: { face: shrug ? 'fSmug' : 'fHappy', talk: talk(), rot: shrug ? 8 : 0 } });
      return camAt(w, 980, 560, 1.15);
    }
    if (t < AT('n4') - 0.3) { // pointing down: the four pages side by side
      const k = FR(t, 'n3');
      let w = LIV(t, { noTable: 1 });
      [1, 2, 3, 4].forEach((n, j) => w += G(330 + j * 420, 955, 0.5 * ob(lin(k, 0.1 + j * 0.08, 0.2 + j * 0.08)), PAGE(n, STEPS[n].title), -3 + j * 2));
      w += RG('cactus', { x: 960, y: 870, s: 1.05, arms: { l: [14, 8], r: [30, 10, 44] }, head: { face: 'fWink', talk: talk() } });
      return camAt(w, 960, 560, 1.0);
    }
    if (t < END(CLIPS[CLIPS.length - 3].id) + 0.3) { // the phone rings «ماما»; «ثانية واحدة...»; «دي ساعة على الأقل.»
      const k = lin(t, AT('n4') - 0.3, END('n5'));
      let w = LIV(t, { noTable: 1 });
      const ans = t > AT('n4') + 0.4;
      w += RG('cactus', { x: 960, y: 1000, s: 1.3, arms: { l: [14, 8], r: ans ? [170, 50, 30] : [100, 10, 40] }, hold: ans ? undefined : { r: PHONECALL('ماما') + `<g>${RINGS(t, 200)}</g>` }, holdS: 0.2, head: { face: t > AT('n5') - 0.2 ? 'fDroop' : 'fSmug', talk: talk(), rot: ans ? 10 : 0 } });
      if (ans) w += G(1040, 590, 0.5, PHONE_S(), 20);
      if (ans && t < AT('n5')) w += G(1420, 300, ob(lin(t, AT('n4') + 0.4, AT('n4') + 0.8)), BUBBLE('عندي سؤال صغير عن الواتساب', 640, 40));
      return camAt(w, 980, 560, t > AT('n5') - 0.2 ? 1.5 : 1.1);
    }
    // sign-off: the whole gang waves, the spray giggles from under the sink cabinet door (just a hand)
    let w = LIV(t, { noTable: 1 });
    ['egg', 'ice', 'cactus', 'falafel'].forEach((c, j) => { const wv = Math.sin(t * 8 + j) * 20; w += RG(c, { x: 420 + j * 360, y: 960, s: 1.1, arms: { l: [14, 8], r: [150 + wv, -10, 40] }, head: { face: 'fHappy', talk: c === 'cactus' ? talk() : 0, over: c === 'falafel' ? SHADES : '' } }); });
    return camAt(w, 960, 560, 1.0);
  },
});
