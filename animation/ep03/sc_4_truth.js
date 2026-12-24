// 6. what they all share: the spray's «بكرة», the law, the dishes, the hard truth
const WHO4 = ['cactus', 'egg', 'ice', 'falafel'];
const FACE4 = { cactus: 'fSmug', egg: 'fNerv', ice: 'fRest', falafel: 'fProud' };
Object.assign(SC, {
  all(t) {
    const a1 = AT('a1'), a2 = AT('a2');
    if (t < a2 - 0.2) { // at the table, closing the folder «الأنواع الأربعة»
      const k = FR(t, 'a1'), close = seg(k, 0.05, 0.2);
      let w = PL.living(t) + RG('cactus', { x: 1000, y: 860, s: 1.3, sit: 30, arms: { l: [55, 14], r: [55, 14] }, head: { face: k < 0.25 ? 'fLaugh' : 'fSmug', talk: talk(), rot: Math.sin(t * 2) * 2 } });
      w += G(1000, 800, 0.75, `<use href="#p_folder_types"/>`, 0, 1) ;
      if (close < 1) w += G(1000, 770, 0.75 * (1 - close), Rc('#F4E3B0', -120, -80, 240, 160, 10), -10);
      return camAt(w, 1000, 560, lerp(1.2, 1.4, k));
    }
    // a mirror: the viewer's reflection is a question mark
    const k = FR(t, 'a2');
    let w = ROOM2(t) + Rc('#C99A68', 700, 140, 520, 700, 260) + `<rect x="730" y="170" width="460" height="640" rx="230" fill="#CFE7F0"/>` + `<path d="M800,260 L880,200 M820,330 L960,220" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" opacity="0.7"/>`;
    const r = ob(lin(k, 0.45, 0.6));
    w += G(960, 520, r, `<circle r="150" fill="#9CB4C8"/>` + TXa('؟', 0, 70, 220, '#FFFFFF', 12, INK));
    w += RG('cactus', { x: 1500, y: 900, s: 1.2, flip: 1, arms: { l: [14, 8], r: [70, 10] }, head: { face: 'fSmug', talk: talk() } });
    return camAt(w, 1000, 520, lerp(1.05, 1.2, k));
  },
  lineup(t) {
    const a3 = AT('a3'), a4 = AT('a4'), a5 = AT('a5');
    let w = PL.living(t, { noCal: 1, noTable: 1 });
    const k3 = FR(t, 'a3'), spray = t > a4 - 0.3, wh = t > a5 - 0.2;
    WHO4.forEach((who, j) => {
      const sleepy = wh && FR(t, 'a5') > 0.2 + j * 0.12;
      const tagK = lin(k3, j * 0.12, j * 0.12 + 0.08);
      w += RG(who, { x: 420 + j * 360, y: 900, s: 1.15, lean: sleepy ? 8 + Math.sin(t * 2 + j) * 3 : 0, arms: { l: [14, 8], r: [14, 8] }, head: { face: sleepy ? (who === 'cactus' ? 'fDroop' : 'fHappy') : FACE4[who], over: who === 'falafel' ? SHADES : '', rot: sleepy ? 12 : 0 } });
      w += TAG(420 + j * 360, 255, tagK, TYPES[j].name.split(' ')[0] + (j === 2 ? ' التعديلات' : ''), 34, TYPES[j].col, '#FFFFFF', 0);
      if (sleepy) w += ZZZ(470 + j * 360, 330, t + j);
    });
    if (spray) { // the spray rises from behind the line, waving
      const up = seg(t, a4 - 0.3, a4 + 0.8), wv = Math.sin(t * 7) * 18;
      w = w.replace(/^/, '') ;
      const sp = RG('spray', { x: 1740, y: 900 + (1 - up) * 500, s: 1.4, arms: { l: [20, 8], r: [150 + wv, -10, 40] }, head: { face: wh ? 'fEvilSide' : 'fEvilRest', talk: wh && t < END('a5') ? talk() : 0, rot: wh ? -10 : 0 } }); // the spray says a5 himself (his own voice, voices/ep03/fix/a5.wav)
      w = PL.living(t, { noCal: 1, noTable: 1 }) + sp + w.slice(PL.living(t, { noCal: 1, noTable: 1 }).length);
    }
    if (wh) { // the whispers float to each of them
      const kk = FR(t, 'a5');
      ['بكرة...', 'هتبقى فايق...', 'النهارده ريّح'].forEach((txt, j) => { const p = lin(kk, j * 0.3, j * 0.3 + 0.35); if (p > 0 && p < 1) w += G(lerp(1450, 500 + j * 380, p), 260 - Math.sin(p * Math.PI) * 80, 1, `<g opacity="${f2(Math.sin(p * Math.PI))}">${Rc('#EDE3FF', -150, -48, 300, 96, 48)}${TXa(txt, 0, 18, 40, '#5A3E8A')}</g>`); });
    }
    const cx = t < a4 ? lerp(700, 1220, k3) : 1100;
    return camAt(w, cx, 560, t < a4 ? 1.35 : 1.0) + (wh ? `<rect width="1920" height="1080" fill="#5A3E8A" opacity="0.12"/>` : '');
  },
  law(t) {
    const l1 = AT('l1'), l2 = AT('l2'), l3 = AT('l3');
    if (t < l3 - 0.2) {
      let w = ROOM2(t) + PROP('p_chalkboard_law', 820, 470, 2.0);
      w += RG('cactus', { x: 1480, y: 900, s: 1.3, flip: 1, arms: { l: [14, 8], r: [110, -10, 44] }, head: { face: 'fThink', talk: talk(), over: C_SPECS } });
      w += t < l1 + 1 ? PROP('p_bell_battery', 1700, 200, 0.6, Math.sin(t * 40) * 12) : '';
      return camAt(w, 1000, 520, t < l2 ? 1.05 : 1.2);
    }
    // one hour of work vs a mountain of guilt
    const k = FR(t, 'l3'), m = ob(lin(k, 0.35, 0.7));
    let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#2E4A3E"/>` + L('M960,120 L960,960', 8, '#FFFFFF');
    w += G(480, 520, 1.6, `<circle r="80" fill="#FFFFFF" stroke="${INK}" stroke-width="6"/>` + L('M0,0 L0,-50 M0,0 L34,18', 8)) + TXa('ساعة شغل', 480, 800, 70, '#FFFFFF');
    w += G(1440, 900, 0.6 + 1.4 * m, `<use href="#p_guilt_mountain"/>`, 0) ;
    w += TXa('أسبوع تأنيب ضمير', 1440, 200, 64, '#FFE15A');
    return camAt(w, 960, 540, 1);
  },
  dish(t) {
    const d2 = AT('d2'), many = t > d2 + (END('d2') - d2) * 0.45;
    let w = PL.kitchen(t);
    if (!many) w += E('#FFFFFF', 960, 640, 120, 22) + E('#E8EEF0', 960, 636, 70, 12, 'stroke="none"');
    else { const gk = ob(lin(t, d2 + (END('d2') - d2) * 0.45, d2 + (END('d2') - d2) * 0.58)); w += G(960, 745, 1, `<g transform="scale(1.6 ${f2(1.6 * gk)}) translate(0 -260)"><use href="#p_dish_tower"/></g>`) + TAG(1180, 120, lin(t, d2 + (END('d2') - d2) * 0.6, d2 + (END('d2') - d2) * 0.68), '!!', 70, '#C8433A', '#FFFFFF', 8); }
    w += RG('cactus', { x: 1500, y: 1000, s: 1.2, flip: 1, arms: { l: [14, 8], r: [many ? 140 : 50, 8] }, head: { face: many ? 'fShock' : 'fSmug', talk: talk() } });
    return camAt(w, 1080, many ? 380 : 560, many ? 0.9 : 1.3) + FLASH(t, d2 + (END('d2') - d2) * 0.45, 0.15, '#FFFFFF', 0.5);
  },
  alert(t) {
    let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="${Math.sin(t * 10) > 0 ? '#C8433A' : '#8E2A22'}"/>` + PROP('p_alert_screen', 760, 500, 1.6);
    w += RG('ice', { x: 1460, y: 960, s: 1.3, arms: { l: [165, 40, 30], r: [165, 40, 30] }, head: { face: 'fScared', rot: -6 } });
    return camAt(w, 960, 540, 1 + shake(t, AT('r1'), 0.5, 0.02));
  },
  sink(t) { // under the sink: the spray alone with a pillow, offering it
    const r2 = AT('r2'), r3 = AT('r3');
    let w = PL.sink(t);
    const offer = t > r2 + (END('r2') - r2) * 0.5;
    const bob = Math.sin(t * 3) * (offer ? 6 : 2);
    // he sits on an old sponge, not on air
    w += `<g transform="translate(760 0)"><rect x="-120" y="752" width="240" height="70" rx="14" fill="#F2C94C" stroke="${INK}" stroke-width="6"/><rect x="-120" y="808" width="240" height="56" rx="12" fill="#5E9A4E" stroke="${INK}" stroke-width="6"/>` +
      [...Array(6)].map((_, j) => `<circle cx="${-80 + j * 32}" cy="${775 + (j % 2) * 18}" r="6" fill="#D9A92E"/>`).join('') + `</g>`;
    w += RG('spray', { x: 780, y: 860, bob, s: 1.35, sit: 40, lean: offer ? 6 + Math.sin(t * 2) * 3 : -4, arms: { l: [offer ? 80 + Math.sin(t * 4) * 6 : 30, 20], r: [offer ? 80 + Math.sin(t * 4) * 6 : 50, 20] }, hold: { r: PILLOW() }, holdS: 0.55, holdRot: { r: Math.sin(t * 3) * 6 }, head: { face: offer ? 'fHappy' : 'fSad', rot: offer ? 0 : -8 } });
    let top = '';
    if (t > r3 - 0.2) { const k = FR(t, 'r3'); ['الملل', 'الفشل', 'كلام الناس', 'مجهود البداية'].forEach((f, j) => { const p = lin(k, j * 0.22, j * 0.22 + 0.08); top += G(270 + j * 460, 790, ob(p) * 0.92, `<rect x="-205" y="-205" width="410" height="330" rx="26" fill="#FFF6E8" stroke="${INK}" stroke-width="6"/>` + G(0, -60, 0.42, CARD(j)) + TXa('بيهرب من', 0, 72, 34, INK) + TXa(f, 0, 112, f.length > 5 ? 40 : 46, '#C8433A')); }); }
    return camAt(w, 860, t > r3 - 0.2 ? 330 : 520, t > r3 - 0.2 ? 0.95 : 1.15) + (top ? `<rect y="560" width="1920" height="520" fill="#000" opacity="0.3"/>` + top : '');
  },
  truth(t) { // calm, warm, close
    const r5 = AT('r5'), k = FR(t, 'r5');
    let s = TALK(t, { face: t > r5 ? 'fThink' : 'fSmug', z: 1.35, cy: 460, arms: { l: [14, 8], r: [14, 8] } }) + `<rect width="1920" height="1080" fill="#FFB65C" opacity="0.08"/>`;
    if (t > r5) { const g = 0.5 + 1.2 * seg(k, 0.5, 1); s += G(1560, 820, g, E('#7A7A88', 0, 0, 110, 80) + E('#8E8E9C', -30, -26, 40, 22, 'stroke="none"') + TXa('إحساس', 0, 22, 44, '#FFFFFF')); s += TAG(1560, 600, lin(k, 0.55, 0.65), 'بكرة: أتقل', 48, '#FFFFFF'); }
    return s;
  },
});
