// 4-5. step 3 «هات شقة» (falafel) and step 4 «اتجوّز قبل 25» (cactus + the spray as «أبوك في سنك»)
Object.assign(SC, {
  flat(t) {
    if (t < AT('a2') - 0.2) return STEPCARD(t, 3, AT('a1'));
    if (t < AT('a3') - 0.2) { // the street: the sale sign whose zeros run off onto the wall
      const k = FR(t, 'a2');
      let w = STREET(t);
      w += G(820, 520, 1, SALESIGN(Math.round(lerp(3, 11, sm(lin(k, 0.3, 1)))), 1));
      w += RG('falafel', { x: 1480, y: 1000, s: 1.25, flip: 1, arms: { l: [20, 8], r: [20, 8] }, head: { face: k < 0.5 ? 'fRest' : 'fShock', over: SHADES, rot: -4 } });
      return camAt(w, 960, 560, 1.05);
    }
    if (t < AT('a4') - 0.2) { // the calculator fills up and says Error
      const k = FR(t, 'a3');
      let w = STREET(t) + `<rect x="-3000" y="-2000" width="8000" height="5000" fill="#1C1B22" opacity="0.25"/>`;
      const digits = '9' + '0'.repeat(Math.min(7, Math.floor(k * 12)));
      w += RG('falafel', { x: 1100, y: 1010, s: 1.4, flip: 1, arms: { l: [30, 10], r: [70, 20, 36] }, hold: { r: `<g transform="scale(-1,1)">${CALC(k < 0.62 ? digits : 'Error', k >= 0.62)}</g>` }, holdS: 0.34, holdRot: { r: -8 }, head: { face: k < 0.55 ? 'fNerv' : k < 0.8 ? 'fShock' : 'fSad', over: SHADES } });
      if (k > 0.8) w += G(1460, 300, ob(lin(k, 0.8, 0.88)), TXa('٨٠ سنة', 0, 0, 90, RED, 12, '#FFFFFF'), 6);
      return camAt(w, 940, 560, lerp(1.05, 1.15, k));
    }
    if (t < AT('a5') - 0.2) { // dad's photo in front of the new building
      let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#E8D9BC"/>`;
      w += G(960, 500, 1.35, SEPIAPHOTO('building'), -2);
      return camAt(w, 960, 520, lerp(1, 1.1, FR(t, 'a4'))) + `<rect width="1920" height="1080" fill="#7A5A30" opacity="0.12"/>`;
    }
    return CAM(t, { face: 'fSkep', arms: { l: [14, 8], r: [60, 10, 40] } }) + STAMPINSET(t, 3, lerp(AT('a5'), END('a5'), 0.7));
  },
  marry(t) {
    if (t < AT('m2') - 0.2) return STEPCARD(t, 4, AT('m1'));
    if (t < AT('m3') - 0.2) { // family dinner: every head turns to the cactus, question marks
      const k = FR(t, 'm2');
      let w = LIV(t, { noTable: 1 });
      w += Rc('#A8673A', 420, 760, 1080, 50, 12) + Rc('#F4F1EA', 440, 742, 1040, 24, 8);
      const rel = [[560, '#5B8BD6'], [760, '#9B7BC8'], [1160, '#5E9A4E'], [1360, '#F2994A']];
      const turn = sm(lin(k, 0.45, 0.6));
      rel.forEach(([x, c], j) => w += RELATIVE(x, 700, 1.1, c, (x < 960 ? 1 : -1) * turn, lin(k, 0.6 + j * 0.05, 0.7 + j * 0.05), t));
      w += RG('cactus', { x: 960, y: 900, s: 1.1, sit: 30, arms: { l: [40, 10], r: [40, 10] }, head: { face: turn > 0.5 ? 'fShock' : 'fSmug', talk: talk() } });
      w += Rc('#A8673A', 420, 760, 1080, 50, 12) + Rc('#F4E3B0', 440, 790, 1040, 125, 6) + [600, 800, 1120, 1320].map(x => E('#FFFFFF', x, 748, 50, 12)).join('');
      return camAt(w, 960, 560, lerp(1.05, 1.15, k));
    }
    if (t < AT('m4') - 0.2) { // the spray pops up behind the couch in an old jacket + big glasses and whispers
      const k = FR(t, 'm3');
      let w = LIV(t, { noTable: 1 });
      const up = sm(lin(k, 0, 0.12));
      w += RG('spray', { x: 1180, y: lerp(1300, 980, up), s: 1.2, flip: 1, front: OLD_JACKET, arms: { l: [30, 10], r: [120, 20, 40] }, head: { face: 'fEvilSide', over: BIG_GLASSES, rot: 8 } });
      w += RG('cactus', { x: 860, y: 1000, s: 1.25, arms: { l: [14, 8], r: [14, 8] }, head: { face: k < 0.4 ? 'fSmug' : 'fSkep', rot: -6 } });
      if (k > 0.45) w += G(1460, 300, ob(lin(k, 0.45, 0.52)), BUBBLE('أبوك في سنك كان...', 560, 44));
      return camAt(w, 1000, 560, 1.15);
    }
    return CAM(t, { face: 'fSkep', flip: 0, arms: { l: [14, 8], r: [14, 8] }, rot: FR(t, 'm4') < 0.3 ? -10 : 0 }) + STAMPINSET(t, 4, lerp(AT('m4'), END('m4'), 0.6));
  },
});
