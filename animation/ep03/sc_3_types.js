// 3-5. the scared one (egg), the editor (ice), the last-night one (falafel)
const CRACK = (k) => k <= 0 ? '' : `<path d="M14,-224 L8,-212 L16,-204 L6,-192 L14,-182 L4,-170" fill="none" stroke="#2A1810" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="80" stroke-dashoffset="${f2(80 * (1 - k))}"/>`;
const BENCH = (x, y, w, floor) => Rc('#A8673A', x - w / 2, y, w, 30, 8) + Rc('#8A5230', x - w / 2 + 26, y + 30, 22, floor - y - 30, 6) + Rc('#8A5230', x + w / 2 - 48, y + 30, 22, floor - y - 30, 6);
// the laptop from behind (its screen faces the one typing): lid back with a small logo, screen light on the face
const LAPTOP_BACK = (x, y) => `<path d="M${x - 120},${y - 300} L${x + 120},${y - 300} L${x + 190},${y - 440} L${x - 190},${y - 440}Z" fill="#BFE7FF" opacity="0.12"/>` +
  `<g transform="translate(${x} ${y})"><path d="M-150,-215 H150 V-8 H-150Z" fill="#AEB4BE" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
  `<path d="M-150,-215 H150 V-195 H-150Z" fill="#C9CED6" opacity="0.7"/><circle cx="0" cy="-112" r="22" fill="#D7DBE2" stroke="${INK}" stroke-width="4"/>` +
  `<path d="M-185,-8 H185 L175,4 H-175Z" fill="#8F877B" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`;
const DESK = (x, y) => Rc('#A8673A', x - 300, y, 600, 34, 8) + Rc('#8A5230', x - 270, y + 34, 26, 170, 6) + Rc('#8A5230', x + 244, y + 34, 26, 170, 6);
function ROOM2(t, o = {}) { // a plain bedroom/desk corner
  let s = `<rect x="-3000" y="-2000" width="8000" height="5000" fill="${o.night ? '#2E3150' : '#DCE8D0'}"/>`;
  for (let x = -1000; x < 3000; x += 160) s += `<rect x="${x}" y="-600" width="80" height="1460" fill="${o.night ? '#32365A' : '#D3E1C5'}"/>`;
  s += `<rect x="-3000" y="860" width="8000" height="1400" fill="${o.night ? '#4A3E38' : '#B98A5E'}"/>` + L('M-3000,860 L5000,860', 6);
  return s;
}
function MSGCARD(title, lines, col) { return Rc('#FFFFFF', -220, -260, 440, 520, 24) + `<path d="M-220,-170 L-220,-236 Q-220,-260 -196,-260 L196,-260 Q220,-260 220,-236 L220,-170Z" fill="${col}" stroke="${INK}" stroke-width="${LW}"/>` + TXa(title, 0, -196, 50, '#FFFFFF') + lines.map((l, j) => TXa(l, 0, -80 + j * 70, 40, INK)).join(''); }
const MSG1 = ['صباح الخير يا فندم،', 'بخصوص الملف اللي', 'حضرتك طلبته...'];
const MSGV = [['صباح الخير يا فندم'], ['مساء الخير يا فندم'], ['أهلًا يا فندم'], ['صباح الخير يا فندم']];
Object.assign(SC, {
  egg(t) {
    const e1 = AT('e1'), e2 = AT('e2'), e3 = AT('e3'), e4 = AT('e4'), e5 = AT('e5'), e6 = AT('e6');
    if (t < e2 - 0.2) return TYPEINTRO(t, 1, e1, { who: RG('egg', { x: 1460, y: 960, s: 1.35, arms: { l: [20, 8], r: [20, 8] }, head: { face: 'fNerv', rot: Math.sin(t * 9) * 3 } }) });
    let w = ROOM2(t) + DESK(900, 760);
    let cal = ['بعد أسبوعين', 'بعد أسبوعين', 'بعد أسبوع'][0], face = 'fNerv', crack = 0, arms = { l: [30, 8], r: [30, 8] }, hold = null, extra = '';
    if (t >= e3 - 0.2) { cal = 'بعد أسبوعين'; face = 'fHappy'; arms = { l: [20, 8], r: [70, 26] }; hold = { r: JUICE() }; }
    if (t >= e4 - 0.2) { cal = 'بكرة!'; face = 'fScared'; crack = seg(t, e4, e4 + 1.5); arms = { l: [40, 20], r: [40, 20] }; hold = null; }
    if (t >= e5 - 0.2) { face = 'fNerv'; crack = 1; const put = t > e6 - 0.4; arms = put ? { l: [20, 8], r: [20, 8] } : { l: [70 + Math.sin(t * 50) * 6, 30], r: [70 + Math.sin(t * 47) * 6, 30] }; hold = put ? null : { r: BOOK(0) }; }
    if (t >= e6 - 0.1) { face = FR(t, 'e6') > 0.7 ? 'fProud' : 'fRest'; arms = { l: [30, 30], r: [30, 30] }; }
    const flip = t >= e3 - 0.2 && t < e3 + 0.3 || t >= e4 - 0.2 && t < e4 + 0.3;
    w += G(1460, 330, 0.75, CALPAGE('الامتحان', cal, { col: '#F2994A', subSize: cal.length > 6 ? 50 : 96, subCol: cal === 'بكرة!' ? '#C8433A' : INK }), flip ? Math.sin(t * 40) * 10 : -3);
    if (t < e5 - 0.2 || t > e6 - 0.4) w += G(780, 740, 0.9, BOOK(0), -6);
    w += RG('egg', { x: 960, y: 860, s: 1.3, sit: 42, arms, hold, holdS: hold && hold.r && hold.r.includes('#F2A23A') ? 0.9 : 0.8, head: { face, rot: Math.sin(t * 2) * 3, over: CRACK(crack) } });
    if (t >= e4 - 0.2 && t < e5 - 0.2) { w += SWEAT(960, 230, t, 3, 1.2); const nk = lin(t, AT('e4') + (END('e4') - AT('e4')) * 0.6, END('e4')); if (nk > 0) w += G(1500, 700, 0.8 * ob(nk), [['امبارح', -230], ['؟', 0], ['بكرة', 230]].map(([d, x]) => Rc(d === '؟' ? '#FFE15A' : '#FFFFFF', x - 105, -70, 210, 140, 16) + TXa(d, x, 20, d === '؟' ? 90 : 48, d === '؟' ? '#C8433A' : INK)).join('')); }
    if (t >= e6 - 0.1) extra = TAG(1450, 760, lin(t, e6 + (END('e6') - e6) * 0.7, e6 + (END('e6') - e6) * 0.8), 'عبقري', 80, '#FFE15A', INK, -6);
    return camAt(w, 1050, 520, t < e4 ? 1.15 : 1.3) + extra;
  },
  ice(t) {
    const c1 = AT('c1'), c2 = AT('c2'), c3 = AT('c3'), c4 = AT('c4'), c5 = AT('c5');
    if (t < c2 - 0.2) { // the face-down card from the hook finally flips
      let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#DCEBF6"/>`;
      const fl = seg(t, c1 - 0.6, c1 + 0.2);
      w += FLIPCARD(2, 640, 540, 1.35, fl, { glow: 1 - fl });
      w += RG('ice', { x: 1460, y: 960, s: 1.35, arms: { l: [20, 8], r: [20, 8] }, head: { face: fl > 0.6 ? 'fRest' : 'fShock' } });
      return camAt(w, 960, 540, 1) + FLASH(t, c1 - 0.2, 0.2, '#FFE15A', 0.4);
    }
    if (t < c3 - 0.2) { // ice at the desk with the phone
      let w = ROOM2(t) + DESK(960, 760) + RG('ice', { x: 960, y: 860, s: 1.3, sit: 42, arms: { l: [60, 26], r: [60, 26] }, hold: { r: PHONE_S() }, holdS: 0.7, head: { face: 'fNerv', rot: 10 } });
      w += G(1500, 420, 0.42, PHONEBIG({ msg: MSG1 }), 4);
      return camAt(w, 1100, 520, 1.15);
    }
    if (t < c4 - 0.2) { // write, delete, «صباح» -> «مساء» -> «أهلًا», counter to 12, the wall clock spins
      const k = FR(t, 'c3'), v = Math.min(3, Math.floor(k * 4)), cnt = Math.max(1, Math.round(1 + 11 * k));
      let w = ROOM2(t) + PROP('p_wall_clock_spin', 1560, 260, 0.9, t * 400);
      w += G(820, 600, 0.78, PHONEBIG({ msg: MSGV[v], count: cnt, cursor: Math.sin(t * 12) > 0 }));
      w += BENCH(1400, 883, 300, 1000) + RG('ice', { x: 1420, y: 960, s: 1.0, sit: 42, arms: { l: [60, 26], r: [60, 26] }, head: { face: 'fNerv', rot: 8 } });
      return camAt(w, 960, 540, 1);
    }
    if (t < c5 - 0.3) { // version 1 vs version 12: identical, the stamp «مطابق»
      let w = `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#DCEBF6"/>`;
      w += G(560, 540, 1, MSGCARD('النسخة 1', MSG1, '#5B8BD6'), -3) + G(1360, 540, 1, MSGCARD('النسخة 12', MSG1, '#C8433A'), 3);
      const st = lin(t, c4 + (END('c4') - c4) * 0.55, c4 + (END('c4') - c4) * 0.62);
      if (st > 0) w += G(960, 560, lerp(3, 1, st), `<g opacity="${f2(st)}"><rect x="-300" y="-95" width="600" height="190" rx="22" fill="none" stroke="#E8433A" stroke-width="16"/>${TXa('مطابق', 0, 48, 150, '#E8433A')}</g>`, -10);
      return camAt(w, 960, 540, 1 + shake(t, c4 + (END('c4') - c4) * 0.62, 0.3, 0.02));
    }
    // sent, and the boss answers in two seconds: 👍
    const sent = t > c5 - 0.3, rep = lin(t, c5 + 1.0, c5 + 1.3);
    let w = ROOM2(t) + G(760, 560, 0.85, PHONEBIG({ sent: sent ? MSG1 : null, reply: rep > 0 ? rep : 0 }));
    if (rep > 0) w += G(612, 540, 0.85 * ob(rep), ICON.thumb());
    w += BENCH(1340, 875, 330, 1000) + RG('ice', { x: 1360, y: 960, s: 1.1, sit: 42, arms: { l: [40, 20], r: [40, 20] }, head: { face: rep > 0 ? 'fShock' : 'fNerv', rot: rep > 0 ? -6 : 4 } });
    return camAt(w, 960, 540, lerp(1, 1.1, lin(t, c5, END('c5'))));
  },
  ice2(t) { // the cactus looks at the ice, then at the camera
    const c6 = AT('c6'), c7 = AT('c7');
    let w = PL.living(t, { noCal: 1 });
    w += RG('ice', { x: 600, y: 900, s: 1.3, head: { face: 'fNerv' }, hold: { r: PHONE_S() }, holdS: 1.2, arms: { l: [20, 8], r: [60, 26] } });
    const ec = 13 + Math.floor((t - c6) * 1.3);
    w += G(600, 230, 1, Rc('#C8433A', -120, -40, 240, 80, 40) + TXa('تعديل ' + ec, 0, 16, 42, '#FFFFFF'), Math.sin(t * 3) * 3);
    const look = t < c6 + 1.4;
    w += RG('cactus', { x: 1250, y: 900, s: 1.45, flip: look ? 1 : 0, arms: { l: [14, 8], r: [look ? 60 : 14, 8] }, head: { face: look ? 'fSkep' : 'fSmug', talk: talk(), rot: Math.sin(t * 2) * 2 } });
    let top = '';
    if (t > c7 - 0.2) { const k = FR(t, 'c7');
      top += G(960, 970, 1, Rc('#FFFFFF', -420, -70, 840, 140, 24) + TXa(k < 0.5 ? 'بيأجّل البداية' : 'بيأجّل النهاية', 0, 26, 74, k < 0.5 ? INK : '#C8433A'));
      if (k > 0.35 && k < 0.5) top += L('M560,970 L1360,970', 12, '#C8433A'); }
    return camAt(w, 960, 520, 1.1) + top;
  },
  fal(t) {
    const f1 = AT('f1'), f2_ = AT('f2'), f3 = AT('f3'), f4 = AT('f4'), f5 = AT('f5');
    if (t < f3 - 0.2) { // card 4, «...الطعمية» -> he slowly lifts the glasses: «فلافل!»
      const ta = END('f1') - 0.4, up = seg(t, ta, ta + 0.9), mad = t > ta;
      const who = RG('falafel', { x: 1460, y: 960, s: 1.35, arms: { l: [20, 8], r: mad && t < f2_ ? [lerp(20, 160, up), -20, 40] : [20, 8] }, head: { face: mad ? 'fAngry' : 'fProud', rot: 0, over: `<g transform="translate(0 ${f2(-26 * up)})">${SHADES}</g>` } });
      let s = TYPEINTRO(t, 3, f1, { who });
      if (t > ta + 0.9) s += TAG(1100, 200, lin(t, ta + 0.9, ta + 1.1), 'فلافل!', 96, '#C8433A', '#FFFFFF', -5);
      if (t > ta && t < ta + 0.3) s += `<rect width="1920" height="1080" fill="#000" opacity="0.15"/>`;
      return s;
    }
    if (t < f4 - 0.2) { // all week in the hammock; the deadline days fly off the calendar
      const k = FR(t, 'f3');
      let w = ROOM2(t) + PROP('p_hammock', 960, 640, 1.9);
      const sway = Math.sin(t * 1.5);
      w += `<g transform="rotate(${f2(sway * 1.5)} 960 450)">`; // lying inside the sling: feet at the right end, head toward the left pole, the sling's front edge over the body
      w += G(1225, 648 + sway * 4, 1, RG('falafel', { s: 1.0, noShadow: 1, arms: { l: [150, -10, 40], r: [150, -10, 40] }, head: { face: 'fHappy', over: SHADES } }), -86);
      w += `<clipPath id="slingClip"><rect x="840" y="300" width="700" height="600"/></clipPath><g clip-path="url(#slingClip)"><g transform="translate(960 640) scale(1.9)"><path d="M-150,-30 Q0,110 150,-30 Q0,48 -150,-30Z" fill="#F0568B" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-115,-6 Q0,78 115,-6" fill="none" stroke="#C93D6E" stroke-width="2" opacity="0.6"/></g></g></g>`;
      const days = ['السبت', 'الحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس'], d = Math.min(5, Math.floor(k * 6));
      w += G(1640, 300, 0.6, CALPAGE(days[d], d === 5 ? 'آخر ميعاد' : '', { col: d === 5 ? '#C8433A' : '#5E9A4E', subSize: 60, subCol: '#C8433A' }), -4);
      const fly = (k * 6) % 1; if (d < 5) w += G(1640 + fly * 500, 300 - fly * 300, 0.6, CALPAGE(days[d], '', { col: '#5E9A4E' }), fly * 80, 1 - fly);
      return camAt(w, 1080, 520, 1.05);
    }
    if (t < f5 - 0.2) { // the night before: a week's work in two hours, sesame flying, countdown
      const k = FR(t, 'f4'), cosmic = k > 0.25 && k < 0.6;
      let w = cosmic ? `<rect x="-2000" y="-2000" width="6000" height="5000" fill="#141433"/>` + [...Array(40)].map((_, j) => `<circle cx="${(j * 173) % 1920}" cy="${(j * 97) % 1080}" r="${2 + j % 3}" fill="#FFF6C8" opacity="${f2(0.5 + 0.5 * Math.sin(t * 5 + j))}"/>`).join('') : ROOM2(t, { night: 1 });
      w += RG('falafel', { x: 960, y: 900, s: 1.3, arms: { l: [75 + Math.sin(t * 40) * 14, 20], r: [75 + Math.cos(t * 43) * 14, 20] }, head: { face: 'fNerv', rot: Math.sin(t * 25) * 2 } });
      w += DESK(960, 720) + LAPTOP_BACK(960, 720);
      for (let j = 0; j < 12; j++) { const p = (t * 1.5 + j / 12) % 1, a = j * 0.52; w += E('#F4E3B0', 960 + Math.cos(a) * p * 500, 560 + Math.sin(a) * p * 400, 8, 5, `stroke="none" transform="rotate(${j * 30} ${f2(960 + Math.cos(a) * p * 500)} ${f2(560 + Math.sin(a) * p * 400)})"`); }
      const hh = Math.max(0, 2 - 2 * k);
      w += G(1560, 230, 1, Rc('#2B2B33', -170, -70, 340, 140, 20) + `<text x="0" y="30" text-anchor="middle" font-family="monospace" font-weight="bold" font-size="80" fill="#FF5A4A">${'0' + Math.floor(hh)}:${String(Math.floor((hh % 1) * 60)).padStart(2, '0')}</text>`);
      if (cosmic) w += TAG(960, 160, lin(k, 0.25, 0.32), 'الحدث الكوني العظيم', 64, '#FFE15A');
      return camAt(w, 960, 540, cosmic ? 1.15 : 1.05, cosmic ? Math.sin(t * 2) * 3 : 0) + FLASH(t, AT('f4') + (END('f4') - AT('f4')) * 0.25, 0.2, '#FFFFFF', 0.7);
    }
    // proud: «طب ما أنا شاطر أهو!»
    let w = ROOM2(t, { night: 1 }) + DESK(760, 760) + PROP('p_laptop', 760, 700, 0.9);
    w += RG('falafel', { x: 1200, y: 900, s: 1.45, arms: { l: [60, -30], r: [150, -10, 40] }, head: { face: 'fProud', rot: 6, over: SHADES } }) + SWEAT(1200, 250, t, 2, 1);
    return camAt(w, 1080, 520, 1.15);
  },
  fal2(t) { // the cactus in sunglasses, pointing at the viewer
    const f6 = AT('f6');
    return TALK(t, { face: 'fSkep', over: C_SHADES(), z: 1.25, cy: 460, arms: { l: [14, 8], r: [lerp(14, 115, seg(t, f6 + 0.2, f6 + 0.6)), -14, 40] } });
  },
});
