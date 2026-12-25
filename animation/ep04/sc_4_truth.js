// 6. what nobody told you: the «متأخر» tags, the law of the old edition, the cassette + pencil, the parents
const GANG = ['egg', 'ice', 'falafel', 'cactus'];
function LINEUP(t, tags, o = {}) { // tags: k per member (0 off .. 1 stuck); o.off: k per member removing it
  let w = LIV(t, { noTable: 1 });
  GANG.forEach((c, j) => {
    const x = 420 + j * 360, tk = tags[j] || 0, off = (o.off || [])[j] || 0;
    w += RG(c, { x, y: 950, s: 1.15, arms: { l: off > 0 ? [lerp(14, 160, sm(off)), -10, 44] : [14, 8], r: [14, 8] }, head: { face: off > 0.6 ? 'fHappy' : tk > 0.5 ? 'fSad' : 'fRest', over: c === 'falafel' ? SHADES : '' } });
    if (tk > 0 && off < 1) w += G(x + lerp(0, 120, sm(off)), lerp(560, 420, sm(off)), 1, LATE_TAG(tk, -6 + j * 4 + off * 40));
  });
  return w;
}
Object.assign(SC, {
  truth(t) {
    if (t < AT('t2') - 0.2) { // the cactus on the couch, the four stamped pages pinned on the wall behind her
      let w = LIV(t, { noTable: 1 });
      [1, 2, 3, 4].forEach((n, j) => w += G(380 + j * 390, 260, 0.46, PAGE(n, STEPS[n].title, { stamp: STEPS[n].stamp, k: 1, sz: STEPS[n].stamp.length > 16 ? 34 : 44 }), -4 + j * 3));
      w += RG('cactus', { x: 960, y: 900, s: 1.2, sit: 30, arms: { l: [20, 8], r: [20, 8] }, head: { face: FR(t, 't1') < 0.15 ? 'fLaugh' : 'fSmug', talk: talk() } });
      return camAt(w, 960, 520, lerp(1.0, 1.12, FR(t, 't1')));
    }
    if (t < AT('t3') - 0.2) { // the spray sticks «متأخر» on everyone's back
      const k = FR(t, 't2');
      let w = LINEUP(t, GANG.map((_, j) => lin(k, 0.1 + j * 0.18, 0.2 + j * 0.18)));
      const j = Math.min(3, Math.floor(lin(k, 0.05, 0.85) * 4)), sx = 420 + j * 360 + 190;
      w += RG('spray', { x: sx, y: 950, s: 1.1, flip: 1, arms: { l: [20, 8], r: [110, 20, 40] }, head: { face: 'fEvilSide' } });
      return camAt(w, 960, 560, 1.0);
    }
    if (t < AT('t4') - 0.2) { // chalkboard: «قانون الطبعة القديمة»
      const k = FR(t, 't3');
      let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#F3D9B1"/>`;
      w += G(860, 470, 1, CHALK([['قانون الطبعة القديمة', 70, '#FFD45A'], lin(k, 0.3, 0.4) > 0 ? ['كتالوج ١٩٩٥ + حياة ٢٠٢٦', 56] : null, lin(k, 0.7, 0.8) > 0 ? ['= متأخر دايمًا', 72, '#F7A8A0'] : null]));
      w += RG('cactus', { x: 1640, y: 1000, s: 1.2, flip: 1, arms: { l: [20, 8], r: [130, 10, 44] }, head: { face: 'fDet', talk: talk(), over: C_SPECS } });
      return camAt(w, 960, 540, 1.02);
    }
    if (t < AT('t5') - 0.2) { // the cassette with tangled tape; a pencil goes in and winds it back
      const k = FR(t, 't4');
      let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#3A3550"/>`;
      w += G(960, 520, 1.3, CASSETTE(t, k > 0.3, 1 - sm(lin(k, 0.35, 1)), k > 0.25));
      return camAt(w, 960, 560, lerp(1.0, 1.15, k));
    }
    if (t < AT('t6') - 0.2) return CAM(t, { face: 'fHappy', z: 1.35, cy: 520 });
    if (t < AT('t7') - 0.2) { // everyone peels the tag off their back
      const k = FR(t, 't6');
      return camAt(LINEUP(t, [1, 1, 1, 1], { off: GANG.map((_, j) => lin(k, 0.15 + j * 0.12, 0.35 + j * 0.12)) }), 960, 560, 1.0);
    }
    // the parents' old photo, the camera moves in gently
    let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#E8D9BC"/>`;
    w += G(960, 520, 1.4, SEPIAPHOTO('parents'), -2) + `<circle cx="960" cy="520" r="700" fill="#FFE9A0" opacity="0.12"/>`;
    return camAt(w, 960, 520, lerp(1.0, 1.18, FR(t, 't7')));
  },
});
