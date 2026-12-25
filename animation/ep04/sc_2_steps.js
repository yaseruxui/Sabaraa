// 2-3. step 1 «ذاكر» (egg) and step 2 «وظيفة لحد المعاش» (ice)
const STEPS = [null,
  { title: ['ذاكر، وخد مجموع', 'وهتبقى حاجة كبيرة'], who: 'egg', col: '#F2994A', stamp: 'الشهادة لوحدها مبقتش كفاية', face: 'fProud' },
  { title: ['اشتغل في مكان واحد', 'لحد المعاش'], who: 'ice', col: '#5B8BD6', stamp: 'المعاش: قريبًا', face: 'fRest' },
  { title: ['هات شقة', 'وبعدين اتجوّز'], who: 'falafel', col: '#C8433A', stamp: 'السعر اتحدّث', face: 'fProud' },
  { title: ['اتجوّز قبل ٢٥', 'وهات عيال'], who: 'cactus', col: '#5E9A4E', stamp: 'الميعاد بيتحدّد لاحقًا', face: 'fSkep' },
];
// the step's page flying in at the left, the character standing at the right
function STEPCARD(t, n, a) {
  const S = STEPS[n];
  let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#F3D9B1"/>` + [...Array(12)].map((_, j) => `<circle cx="${(j * 337) % 1920}" cy="${(j * 211) % 1080}" r="${40 + (j % 5) * 30}" fill="${S.col}" opacity="0.14"/>`).join('');
  const k = ob(lin(t, a - 0.5, a + 0.1));
  w += G(lerp(-500, 720, k), 500, 1.25, PAGE(n, S.title), lerp(-20, -3, k));
  const ck = sm(lin(t, a - 0.2, a + 0.4));
  w += RG(S.who, { x: lerp(2200, 1520, ck), y: 1000, s: 1.35, flip: 1, arms: { l: [20, 8], r: [20, 8] }, head: { face: S.face, talk: S.who === 'cactus' ? talk() : 0, over: S.who === 'falafel' ? SHADES : '' } });
  return camAt(w, 960, 540, lerp(1, 1.05, lin(t, a, a + 3)));
}
// the same page sliding in at the top-right corner and getting its red stamp (last beat of each step)
function STAMPINSET(t, n, a) {
  const S = STEPS[n], k = sm(lin(t, a, a + 0.35));
  if (k <= 0) return '';
  return G(lerp(2400, 1470, k), 300, 0.95, PAGE(n, S.title, { stamp: S.stamp, k: lin(t, a + 0.45, a + 0.75), sz: 48 }), 4);
}
// the cactus on the couch talking to the camera (📷 lines)
const CAM = (t, o = {}) => TALK(t, Object.assign({ room: LIV, roomO: { noTable: 1 } }, o));
Object.assign(SC, {
  study(t) {
    if (t < AT('s2') - 0.2) return STEPCARD(t, 1, AT('s1'));
    if (t < AT('s3') - 0.2) { // egg at the desk at 3 AM: tower of books, empty tea glass
      let w = `<rect x="-3000" y="-2000" width="8000" height="5000" fill="#3A3550"/>` + `<rect x="-3000" y="860" width="8000" height="1400" fill="#5B4A3E"/>` + L('M-3000,860 L5000,860', 6);
      w += G(1500, 260, 1, WALLCLOCK(3, 0)) + TXa('٣ الفجر', 1500, 380, 44, '#F4F1EA');
      w += Rc('#8A5230', 500, 700, 900, 40, 10) + Rc('#6E4A2E', 540, 740, 30, 120, 6) + Rc('#6E4A2E', 1330, 740, 30, 120, 6);
      w += G(1180, 690, 1, BOOKTOWER(8)) + G(700, 680, 1.1, TEAGLASS());
      w += CHAIR(940, 778) + RG('egg', { x: 920, y: 900, s: 1.2, sit: 30, arms: { l: [60, 10], r: [60, 10] }, head: { face: 'fNerv', rot: Math.sin(t * 2) * 3 } });
      w += G(900, 650, 0.9, BOOK(1));
      return camAt(w, 960, 560, lerp(1.05, 1.15, FR(t, 's2')));
    }
    if (t < AT('s4') - 0.2) { // graduation: the egg holds the diploma, the gang claps
      let w = LIV(t, { noTable: 1 }) + [...Array(14)].map((_, j) => { const p = (t * 0.5 + j / 14) % 1; return `<rect x="${(j * 137) % 1900}" y="${f2(-50 + p * 1100)}" width="18" height="10" fill="${['#F2994A', '#5B8BD6', '#FFD45A', '#C8433A'][j % 4]}" transform="rotate(${j * 40} ${(j * 137) % 1900} ${f2(-50 + p * 1100)})"/>`; }).join('');
      const cl2 = Math.sin(t * 16) * 18;
      [['cactus', 380], ['ice', 620], ['falafel', 1500]].forEach(([c, x]) => { w += RG(c, { x, y: 960, s: 1.0, flip: x > 960 ? 1 : 0, arms: { l: [60 + cl2, 10, 34], r: [60 - cl2, 10, 34] }, head: { face: c === 'cactus' ? 'fHappy' : 'fHappy', over: c === 'falafel' ? SHADES : '', talk: c === 'cactus' ? talk() : 0 } }); });
      w += RG('egg', { x: 1010, y: 980, s: 1.25, arms: { l: [150, -6, 44], r: [150, -6, 44] }, head: { face: 'fProud' } });
      w += G(1010, 470, 0.9 * ob(lin(t, AT('s3') + 0.3, AT('s3') + 0.8)), DIPLOMA(), -3);
      return camAt(w, 960, 560, 1.05);
    }
    if (t < AT('s5') - 0.2) { // the job ad: lines type out, the egg gets more scared
      const k = FR(t, 's4');
      let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#DCEFF6"/>`;
      w += G(780, 520, 1.05, JOBAD(lin(k, 0.18, 0.95)));
      w += RG('egg', { x: 1560, y: 1000, s: 1.3, flip: 1, arms: { l: [30, 10], r: [30, 10] }, head: { face: k < 0.4 ? 'fRest' : k < 0.75 ? 'fNerv' : 'fScared', rot: k > 0.75 ? Math.sin(t * 40) * 3 : 0 } });
      if (k > 0.75) w += SWEAT(1560, 330, t);
      return camAt(w, 960, 540, lerp(1, 1.08, k));
    }
    // 📷 the cactus counts on her fingers, then the stamp
    return CAM(t, { face: FR(t, 's5') < 0.6 ? 'fThink' : 'fSkep', arms: { l: [14, 8], r: [110, 20, 40] } }) + STAMPINSET(t, 1, lerp(AT('s5'), END('s5'), 0.55));
  },
  work(t) {
    if (t < AT('w2') - 0.2) return STEPCARD(t, 2, AT('w1'));
    if (t < AT('w3') - 0.2) { // dad's old photo: one desk, 30 years, a cake
      let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#E8D9BC"/>`;
      w += G(960, 500, 1.35, SEPIAPHOTO('desk'), lerp(-3, -1, FR(t, 'w2')));
      w += G(1010, 478, 0.55 * ob(lin(t, AT('w2') + 1.6, AT('w2') + 2.1)), CAKE() + `<rect x="-100" y="-100" width="200" height="145" fill="#8A6440" opacity="0.45"/>`, 0);
      return camAt(w, 960, 540, lerp(1, 1.08, FR(t, 'w2'))) + `<rect width="1920" height="1080" fill="#7A5A30" opacity="0.12"/>`;
    }
    if (t < AT('w4') - 0.2) { // the ice and his four screens
      const k = FR(t, 'w3');
      let w = LIV(t, { noTable: 1, noCouch: 1 }) + Rc('#8A5230', 640, 720, 640, 36, 8) + Rc('#6E4A2E', 680, 756, 28, 104, 6) + Rc('#6E4A2E', 1210, 756, 28, 104, 6);
      const sc = [['شغل الصبح', '#F2994A', 560, 300], ['شغل بالليل', '#3A3550', 1360, 300], ['شغلانة جانبية', '#5E9A4E', 420, 600], ['كورس', '#9B7BC8', 1500, 600]];
      sc.forEach(([lb, c, x, y], j) => w += G(x, y, 1, SCREEN(lb, c, lin(k, 0.08 + j * 0.2, 0.2 + j * 0.2))));
      w += CHAIR(980, 782) + RG('ice', { x: 960, y: 900, s: 1.15, sit: 30, arms: { l: [60, 10], r: [60, 10] }, head: { face: k < 0.6 ? 'fRest' : 'fNerv', rot: Math.sin(t * 3) * 6 } });
      w += Rc('#2B2B33', 860, 640, 200, 80, 10) + Rc('#9CB4C8', 872, 650, 176, 60, 6);
      return camAt(w, 960, 520, 1.05);
    }
    // the relative asks on the phone; ice breathes in... «حاجات كده على النت»; looks at the camera; stamp
    const k = FR(t, 'w4');
    let w = LIV(t, { noTable: 1 });
    w += RG('ice', { x: 960, y: 1000, s: 1.35, arms: { l: [14, 8], r: [150, 30, 30] }, hold: { r: PHONE_S() }, holdS: 0.5, head: { face: k < 0.75 ? 'fNerv' : 'fRest', rot: k > 0.8 ? 0 : -6 }, sq: 1 + Math.max(0, Math.sin(lin(k, 0.35, 0.6) * Math.PI)) * 0.05 });
    if (k < 0.45) w += G(1380, 260, ob(lin(k, 0.02, 0.1)), BUBBLE('إنت بتشتغل إيه؟', 500, 48));
    else if (k < 0.85) w += G(560, 260, ob(lin(k, 0.6, 0.68)), BUBBLE('حاجات كده على النت', 560, 44));
    return camAt(w, 960, 560, k > 0.85 ? lerp(1.1, 1.6, sm(lin(k, 0.85, 1))) : 1.1) + STAMPINSET(t, 2, END('w4') - 0.9);
  },
});
