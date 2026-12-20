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
