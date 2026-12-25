// 1. hook «أبوك في سنك» scoreboard + «وأنا كمان» + intro (catalog) + title
const BD = { x: 950, y: 520, s: 0.84 };
const DAD_T = [0.6, 1.0, 1.4, 1.8], YOU_T = [0.8, 1.2, 1.6];
function boardAt(t, o = {}) {
  const dad = DAD_T.map(a => lin(t, a, a + 0.25)), you = YOU_T.map(a => lin(t, a, a + 0.25));
  const ds = DAD_T.filter(a => t >= a).length;
  return G(BD.x, BD.y, BD.s, BOARD({ dad, you, ds, ys: 0, strike: o.strike || 0 }), -2);
}
Object.assign(SC, {
  hook(t) {
    const h2 = AT('h2'), h2e = END('h2'), h3 = AT('h3');
    const GRAB = 3.25, FLIP = 3.55;
    let w = LIV(t, { noTable: 1 }) + `<rect x="-3000" y="-2000" width="8000" height="5000" fill="#1C1B22" opacity="0.12"/>`;
    w += boardAt(t, { strike: lin(t, 3.6, 3.9) });
    // spray referee runs in from the right (2.2 .. 2.8), raises the red card
    const run = sm(lin(t, 2.15, 2.75)), sx = lerp(2400, 1500, run), ph = t * 14;
    const hasCard = t < GRAB;
    if (t > 2.1) {
      const legs = run < 1 ? walkLegs(ph, 1.2).legs : undefined;
      w += RG('spray', { x: sx, y: 1010, s: 1.15, flip: 1, legs, front: REF_VEST, arms: { l: [20, 8], r: hasCard ? [lerp(40, 168, sm(lin(t, 2.6, 2.9))), 8, 112] : [60, 10, 40] },
        hold: hasCard ? { r: REDCARD() } : undefined, holdS: 0.32, head: { face: t < GRAB ? 'fEvilSide' : 'fShock', rot: t < GRAB ? 4 : -8 }, bob: run < 1 ? Math.abs(Math.sin(ph)) * -6 : 0 });
    }
    // cactus walks in from the left (2.9 .. 3.25) and snatches the card
    if (t > 2.85) {
      const wk = sm(lin(t, 2.85, 3.25)), cx = lerp(-300, 640, wk);
      const fl = lin(t, GRAB, FLIP); // card flip 0..1
      const card = fl < 0.5 ? REDCARD() : REDCARD('الكتالوج غلط');
      const cardSvg = `<g transform="scale(${f2(Math.max(0.05, Math.abs(Math.cos(fl * Math.PI))))} 1)">${card}</g>`;
      w += RG('cactus', { x: cx, y: 1030, s: 1.2, legs: wk < 1 ? walkLegs(t * 14, 1.2).legs : undefined, arms: { l: [14, 8], r: t > GRAB ? [lerp(150, 120, sm(lin(t, GRAB, GRAB + 0.3))), 10, 60] : [40, 10, 40] },
        hold: t > GRAB ? { r: cardSvg } : undefined, holdS: 0.55, head: { face: t < h2e + 0.2 ? 'fDet' : 'fSkep', talk: t > h3 - 0.1 ? talk() : 0, rot: Math.sin(t * 1.7) * 2 } });
    }
    const intro = sm(lin(t, 0, 0.35)), sh = shake(t, 0.05, 0.3, 16) + shake(t, FLIP + 0.05, 0.25, 12);
    // camera: tight on the board for the score, opens up when the referee comes in, then pushes to the cactus for «وأنا كمان»
    let cx = 950, cy = 520, z = lerp(1.35, 1.22, intro);
    if (t > 2.05) { const k = sm(lin(t, 2.05, 2.6)); cx = lerp(950, 980, k); cy = lerp(520, 560, k); z = lerp(1.22, 1.0, k); }
    if (t > h2e + 0.3) { const k = sm(lin(t, h2e + 0.3, h3)); cx = lerp(980, 720, k); cy = lerp(560, 600, k); z = lerp(1.0, 1.45, k); }
    return camAt(w, cx + sh, cy + sh * 0.4, z) + FLASH(t, 0.02, 0.15, '#FFFFFF', 0.5) + FLASH(t, FLIP, 0.15, '#FFFFFF', 0.35);
  },
  intro(t) {
    const i1 = AT('i1'), i2 = AT('i2'), e2 = END('i2');
    if (t > e2 + 0.15) return TITLECARD(t - e2 - 0.15);
    let w = LIV(t);
    const open = sm(lin(t, i1 + 0.4, i1 + 1.2));
    // the catalog on the coffee table; it opens on the first page «اتبع الخطوات بالترتيب...»
    if (open < 0.5) w += G(1080, 722, 0.42, CATALOG({ dusty: 1 }), 0, 1);
    else w += G(1080, 700, 0.5, Rc('#F7EBD2', -500, -300, 1000, 600, 12) + L('M0,-300 L0,-180 M0,180 L0,300', 5, '#D9C49A') + TXa('اتبع الخطوات بالترتيب', 0, -30, 88, INK) + TXa('وهتعيش مبسوط', 0, 100, 88, INK), 0);
    w += DUST(t, lin(t, i1 - 0.2, i1 + 0.9), 1040, 640, 160);
    const close = t > i2 - 0.2;
    w += RG('cactus', { x: 720, y: 1000, s: 1.25, arms: { l: [14, 8], r: close ? [30, 10] : [70, 10, 44] }, head: { face: close ? 'fSkep' : 'fSmug', talk: talk(), rot: Math.sin(t * 1.7) * 2 } });
    const zin = sm(lin(t, i1 + 1.2, i1 + 1.8));
    const z = close ? lerp(1.15, 1.6, sm(lin(t, i2 - 0.2, i2 + 0.4))) : lerp(1.15, 1.5, zin);
    return camAt(w, close ? 760 : lerp(900, 1000, zin), close ? 560 : lerp(640, 660, zin), z);
  },
});
function TITLECARD(T) {
  const k = ob(cl(T / 0.45));
  let s = `<rect width="1920" height="1080" fill="#2F6E4E"/>` + [...Array(10)].map((_, j) => `<circle cx="${(j * 271) % 1920}" cy="${(j * 397) % 1080}" r="${60 + (j % 4) * 40}" fill="#3E8A62" opacity="0.45"/>`).join('');
  s += G(960, 380, k, TXa('صبّارة', 0, 0, 120, '#FFF4D6', 14, INK));
  s += G(960, 560, k, Rc(RED, -120, -80, 240, 150, 26) + NUMF('04', 0, 42, 110, '#FFFFFF', 12));
  s += G(960, 780, ob(cl((T - 0.2) / 0.45)), TXa('الكتالوج الغلط', 0, 0, 130, '#FFD45A', 16, INK));
  return s;
}
