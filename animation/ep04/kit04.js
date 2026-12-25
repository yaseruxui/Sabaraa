// Episode 04 kit: props drawn in code (catalog, pages, stamps, scoreboard, icons, sepia photos, screens, street, dinner, cassette, notebook).
const LIV = (t, o = {}) => PL.living(t, Object.assign({ noCal: 1 }, o));
const SEPIA = '#B07A4A', CREAM = '#FFF3DC', RED = '#C8433A', GOLD = '#E8B54A';
const NUMF = (n, x, y, size, c, sw = 18) => `<text x="${x}" y="${y}" font-family="Inter Display" font-weight="900" font-size="${size}" text-anchor="middle" fill="${c}" stroke="${INK}" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round">${n}</text>`;
const YRF = (n, x, y, size, c) => `<text x="${x}" y="${y}" font-family="Inter Display" font-weight="800" font-size="${size}" text-anchor="middle" fill="${c}">${n}</text>`;
const LAT = (s, x, y, size, c, w = 800) => `<text x="${x}" y="${y}" font-family="Inter Display" font-weight="${w}" font-size="${size}" text-anchor="middle" fill="${c}">${s}</text>`;
const DUST = (t, k, x = 0, y = 0, r = 260) => { if (k <= 0 || k >= 1) return ''; let s = ''; for (let i = 0; i < 16; i++) { const a = i * 2.4, d = r * (0.3 + 0.9 * k) * (0.6 + (i % 4) * 0.15); s += `<circle cx="${f2(x + Math.cos(a) * d)}" cy="${f2(y + Math.sin(a) * d * 0.6 - k * 40)}" r="${f2(40 + (i % 5) * 18)}" fill="#E8DCC4" opacity="${f2(0.85 * (1 - k))}"/>`; } return s; };

// ---------- the old catalog «دليل الحياة» ----------
function CATALOG(o = {}) { // closed book, ~460x600, centred. o.dusty, o.baby (no year line)
  let s = Rc('#6E4A2E', -230, -300, 460, 600, 18) + Rc('#5A3B24', -230, -300, 46, 600, 10);
  s += `<rect x="-160" y="-250" width="350" height="500" rx="10" fill="none" stroke="${GOLD}" stroke-width="6"/>`;
  s += TXa('دليل الحياة', 16, -120, 74, GOLD, 8, '#3A2414');
  if (!o.baby) s += TXa('طبعة', -10, 10, 54, GOLD, 6, '#3A2414') + YRF('1995', 120, 12, 56, GOLD) + TXa('صالح لمدة: ؟', 16, 140, 40, '#E7C79A', 0);
  if (o.dusty) for (let i = 0; i < 14; i++) s += `<circle cx="${-180 + (i * 61) % 380}" cy="${-260 + (i * 97) % 520}" r="${6 + (i % 4) * 4}" fill="#D9CDB4" opacity="0.55"/>`;
  return s;
}
// open catalog page with a step: n, title lines, stamp text + k
function PAGE(n, title, o = {}) { // ~620x420
  let s = Rc('#F7EBD2', -310, -210, 620, 420, 10) + `<rect x="-290" y="-190" width="580" height="380" fill="none" stroke="#D9C49A" stroke-width="4"/>`;
  s += TXa('الخطوة ' + ['', '١', '٢', '٣', '٤'][n], 0, -120, 56, '#6E4A2E');
  const ln = Array.isArray(title) ? title : [title];
  ln.forEach((l, j) => s += TXa(l, 0, -30 + j * 70, ln.length > 1 ? 50 : 58, INK));
  if (o.stamp && o.k > 0) s += STAMP(o.stamp, o.k, 0, 132, Math.min(40, o.sz || 40));
  return s;
}
function STAMP(txt, k, x = 0, y = 0, size = 52, rot = -12) { // red rubber stamp landing: k 0..1 (scale from big)
  if (k <= 0) return '';
  const sc = lerp(2.4, 1, sm(cl(k * 1.4))), op = cl(k * 3);
  let lines = [txt];
  if (txt.length > 14) { const sp = [...txt].map((c, i) => c === ' ' ? i : -1).filter(i => i > 0); const cut = sp.reduce((b, i) => Math.abs(i - txt.length / 2) < Math.abs(b - txt.length / 2) ? i : b, sp[0]); lines = [txt.slice(0, cut), txt.slice(cut + 1)]; }
  const mx = Math.max(...lines.map(l => l.length)); size = Math.min(size, 460 / (mx * 0.6)); const w = mx * size * 0.6 + 70, hh = size * (0.75 + lines.length * 1.0);
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${f2(sc)})" opacity="${f2(op)}"><rect x="${f2(-w / 2)}" y="${f2(-hh / 2)}" width="${f2(w)}" height="${f2(hh)}" rx="14" fill="#FFFFFF" fill-opacity="0.35" stroke="#D2302A" stroke-width="9"/>${lines.map((l, j) => TXa(l, 0, f2(size * 0.32 + (j - (lines.length - 1) / 2) * size * 1.05), size, '#D2302A', 2, '#D2302A')).join('')}</g>`;
}

// ---------- scoreboard «أبوك في سنك» vs «إنت» ----------
const ICO = {
  house: () => P('#F2C29A', 'M-40,0 L0,-36 L40,0 L40,40 L-40,40Z') + P(RED, 'M-50,4 L0,-46 L50,4') + Rc('#8A5230', -10, 14, 20, 26, 3),
  car: () => P('#5B8BD6', 'M-56,10 L-44,-14 L30,-14 L50,10 L56,10 L56,30 L-56,30Z') + Rc('#DCEFF6', -36, -8, 30, 16, 3) + Rc('#DCEFF6', 0, -8, 26, 16, 3) + E('#2B2B33', -30, 32, 12, 12) + E('#2B2B33', 32, 32, 12, 12),
  ring: () => `<circle r="30" fill="none" stroke="${INK}" stroke-width="18"/><circle r="30" fill="none" stroke="${GOLD}" stroke-width="9"/>` + P('#9CE0F0', 'M-14,-34 L0,-52 L14,-34 L0,-24Z'),
  kids: () => E('#F2C29A', -20, -10, 16, 16) + Rc('#5E9A4E', -32, 6, 24, 30, 8) + E('#F2C29A', 22, -4, 13, 13) + Rc('#F2994A', 12, 10, 20, 26, 7),
  charger: () => Rc('#F4F1EA', -22, -30, 44, 40, 8) + L('M-8,-30 L-8,-46 M8,-30 L8,-46', 7) + L('M0,10 Q0,40 30,40', 6, '#F4F1EA'),
  bill: () => Rc('#FFFFFF', -30, -40, 60, 80, 6) + `<g transform="translate(0 -6) scale(0.32)">${ICON.wifi(0)}</g>` + L('M-16,24 h32', 5, RED),
  jobs: () => [-34, 0, 34].map((x, j) => Rc(['#8A5230', '#3E7BD6', '#5E9A4E'][j], x - 16, -16 + (j % 2) * 8, 32, 26, 5)).join(''),
};
// pop: k per icon slot (0..1), dad 4 icons, you 3 icons; score numbers given
function BOARD(o = {}) { // centred, 1120x420 frame
  const dk = o.dad || [0, 0, 0, 0], yk = o.you || [0, 0, 0];
  let s = `<rect x="-560" y="-210" width="1120" height="420" rx="34" fill="#1C1B22"/>`;
  if (o.pole !== false) { const fl = o.floor || 366; s += `<ellipse cx="0" cy="${fl + 2}" rx="190" ry="14" fill="#000" opacity="0.18"/><rect x="-26" y="190" width="52" height="${fl - 220}" fill="#1C1B22"/><path d="M-26,${fl - 90} L-150,${fl - 22} M26,${fl - 90} L150,${fl - 22}" stroke="#1C1B22" stroke-width="22" stroke-linecap="round"/><rect x="-170" y="${fl - 32}" width="340" height="34" rx="12" fill="#1C1B22"/>`; }
  s += Rc(SEPIA, 20, -180, 510, 360, 22) + `<rect x="34" y="-166" width="482" height="332" rx="16" fill="none" stroke="#E7C79A" stroke-width="5" stroke-dasharray="14 10"/>`;
  s += TXa('أبوك في سنك', 275, -110, 64, '#FFF3DC', 12, INK);
  s += Rc('#3D7FD6', -530, -180, 510, 360, 22) + TXa('إنت', -275, -110, 72, '#FFFFFF', 12, INK);
  s += NUMF(o.ds != null ? o.ds : 0, 275, 70, 170, '#FFD45A') + NUMF(o.ys != null ? o.ys : 0, -275, 70, 170, '#FFFFFF');
  ['house', 'car', 'ring', 'kids'].forEach((k, j) => { if (dk[j] > 0) s += G(110 + j * 110, 128, ob(dk[j]) * 1.15, `<circle r="44" fill="#F7EBD2" stroke="${INK}" stroke-width="5"/>` + G(0, 0, 0.7, ICO[k]())); });
  ['charger', 'bill', 'jobs'].forEach((k, j) => { if (yk[j] > 0) s += G(-400 + j * 125, 128, ob(yk[j]) * 1.15, `<circle r="44" fill="#DCE8FF" stroke="${INK}" stroke-width="5"/>` + G(0, 0, 0.7, ICO[k]())); });
  if (o.strike > 0) s += `<path d="M-540,${-150} L${-540 + 1080 * cl(o.strike)},${150 - 300 * (1 - cl(o.strike)) * 0}" stroke="#E23B32" stroke-width="30" stroke-linecap="round" opacity="0.9"/>`;
  return s;
}
const REDCARD = (txt = '') => `<rect x="-70" y="-100" width="140" height="190" rx="14" fill="#E23B32" stroke="${INK}" stroke-width="9"/><rect x="-52" y="-84" width="34" height="150" rx="10" fill="#FFFFFF" opacity="0.25"/>` + (txt ? txt.split(' ').map((w, j, a) => TXa(w, 0, 10 + (j - (a.length - 1) / 2) * 50, 38, '#FFFFFF', 6, INK)).join('') : '');
// spray dressed as a referee (body-local, drawn in front): striped vest + whistle on a cord
const REF_VEST = `<g><path d="M-14,-134 L14,-134 L13,-80 L-13,-80Z" fill="#F4F1EA" stroke="${OL}" stroke-width="1.6"/>${[-9, -3, 3, 9].map(x => `<rect x="${x - 1.6}" y="-133" width="3.2" height="52" fill="#1E1E24"/>`).join('')}<path d="M-6,-134 Q0,-112 6,-134" fill="none" stroke="#C8433A" stroke-width="1.4"/><rect x="2" y="-114" width="9" height="5" rx="2" fill="#C9D3D8" stroke="${OL}" stroke-width="1.1"/></g>`;
// spray as «أبوك في سنك»: old jacket + big glasses (head-local / body-local)
const OLD_JACKET = `<path d="M-15,-136 L15,-136 L14,-80 L-14,-80Z" fill="#7A6A4E" stroke="${OL}" stroke-width="1.6"/><path d="M-6,-136 L0,-112 L6,-136" fill="#F4F1EA" stroke="${OL}" stroke-width="1.2"/><path d="M0,-112 L0,-82" stroke="${OL}" stroke-width="1"/>`;
const BIG_GLASSES = `<g fill="#FFFFFF" fill-opacity="0.2" stroke="#2A1810" stroke-width="2.2"><rect x="-26" y="-196" width="22" height="18" rx="5"/><rect x="2" y="-196" width="22" height="18" rx="5"/><path d="M-4,-189 L2,-189" fill="none"/></g>`;

// ---------- study (egg) ----------
function BOOKTOWER(n = 7) { let s = ''; for (let i = 0; i < n; i++) s += Rc(['#C8433A', '#3E7BD6', '#5E9A4E', '#F2994A', '#9B7BC8'][i % 5], -110 + (i % 2) * 14, -i * 46, 220 - (i % 3) * 20, 40, 6); return s; }
const WALLCLOCK = (h = 3, m = 0) => `<circle r="70" fill="#FFFFFF" stroke="${INK}" stroke-width="7"/>` + L(`M0,0 L${f2(Math.sin(h / 12 * 2 * Math.PI) * 38)},${f2(-Math.cos(h / 12 * 2 * Math.PI) * 38)}`, 9) + L(`M0,0 L${f2(Math.sin(m / 60 * 2 * Math.PI) * 54)},${f2(-Math.cos(m / 60 * 2 * Math.PI) * 54)}`, 6) + `<circle r="8" fill="${INK}"/>`;
const TEAGLASS = () => P('#FFFFFF', 'M-18,-30 L18,-30 L14,26 L-14,26Z') + L('M-12,18 h24', 4, '#E7C79A');
function DIPLOMA(k = 1) { return Rc('#FFF8E6', -150, -100, 300, 200, 8) + `<rect x="-134" y="-84" width="268" height="168" fill="none" stroke="${GOLD}" stroke-width="5"/>` + TXa('شهادة', 0, -26, 46, '#6E4A2E') + L('M-90,20 h180 M-70,48 h140', 5, '#D9C49A') + E(RED, 96, 66, 24, 24) + [0, 1, 2].map(i => `<path transform="translate(${-60 + i * 60} -62) scale(0.6)" d="M0,-20 L6,-6 L21,-6 L9,3 L13,18 L0,9 L-13,18 L-9,3 L-21,-6 L-6,-6Z" fill="#FFD45A" stroke="${INK}" stroke-width="4"/>`).join(''); }
function JOBAD(k) { // job ad paper, bullet lines revealed by k (0..1 over 3 lines)
  let s = Rc('#FFFFFF', -380, -300, 760, 600, 12) + Rc('#2F6E4E', -380, -300, 760, 110, 12) + `<rect x="-380" y="-206" width="760" height="16" fill="#2F6E4E"/>` + TXa('مطلوب موظف', 0, -225, 62, '#FFFFFF');
  const items = ['خبرة ٥ سنين', 'السن أقل من ٢٥', 'بيعرف يعمل كل حاجة'];
  items.forEach((it, j) => { const kk = cl(k * 3 - j); if (kk <= 0) return; const shown = Math.ceil(it.length * kk); s += `<circle cx="300" cy="${-90 + j * 130}" r="14" fill="${RED}"/>` + `<text x="270" y="${-72 + j * 130}" font-family="GS" font-size="56" fill="${INK}" text-anchor="start" direction="rtl">&#x202B;${it.slice(0, shown)}&#x202C;</text>`; });
  return s;
}
// ---------- work (ice) ----------
function SEPIAPHOTO(kind, w = 520, h = 380) { // old brown photo with a white border
  let s = Rc('#F4EEDC', -w / 2 - 24, -h / 2 - 24, w + 48, h + 72, 6) + `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" fill="#C9A57A" stroke="${INK}" stroke-width="4"/>`;
  const S = '#8A6440', D = '#6E4A2E';
  if (kind === 'desk') s += `<rect x="${-w / 2}" y="40" width="${w}" height="${h / 2 - 40}" fill="${S}"/>` + `<rect x="-150" y="-10" width="300" height="60" fill="${D}"/>` + `<rect x="-60" y="-50" width="90" height="40" fill="#F4EEDC" opacity="0.8"/>` + `<rect x="-200" y="-150" width="160" height="70" fill="#F4EEDC" opacity="0.85"/>` + `<text x="-120" y="-105" font-family="GS" font-size="26" fill="${D}" text-anchor="middle">&#x202B;٣٠ سنة خدمة&#x202C;</text>` + `<circle cx="120" cy="-60" r="40" fill="${D}"/><rect x="88" y="-22" width="64" height="70" rx="10" fill="${D}"/>`;
  if (kind === 'building') s += `<rect x="-120" y="-150" width="240" height="${h / 2 + 150}" fill="${S}"/>` + [0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${-96 + c * 72}" y="${-130 + r * 70}" width="44" height="44" fill="#F4EEDC" opacity="0.7"/>`).join('')).join('') + `<circle cx="180" cy="40" r="34" fill="${D}"/><rect x="150" y="74" width="60" height="110" rx="10" fill="${D}"/>`;
  if (kind === 'parents') s += `<rect x="${-w / 2}" y="60" width="${w}" height="${h / 2 - 60}" fill="${S}"/>` + `<circle cx="-70" cy="-40" r="46" fill="${D}"/><rect x="-110" y="6" width="80" height="120" rx="14" fill="${D}"/><circle cx="70" cy="-30" r="42" fill="${D}"/><rect x="34" y="12" width="72" height="114" rx="14" fill="${D}"/><circle cx="0" cy="40" r="26" fill="#A88458"/><rect x="-20" y="64" width="40" height="60" rx="8" fill="#A88458"/>`;
  return s;
}
function SCREEN(label, col, k = 1) { return k <= 0 ? '' : G(0, 0, ob(k), Rc('#2B2B33', -130, -90, 260, 180, 16) + Rc(col, -114, -74, 228, 120, 8) + TXa(label, 0, -2, 34, '#FFFFFF', 6, INK) + Rc('#2B2B33', -20, 90, 40, 26, 4)); }
const CAKE = () => Rc('#F7D6E0', -90, -40, 180, 80, 10) + Rc('#F4F1EA', -90, -40, 180, 22, 8) + [-40, 0, 40].map(x => Rc('#5B8BD6', x - 5, -80, 10, 40, 3) + E('#FFD45A', x, -88, 7, 10, 'stroke-width="3"')).join('');
const BUBBLE = (txt, w = 520, size = 46) => Rc('#FFFFFF', -w / 2, -70, w, 120, 40) + P('#FFFFFF', 'M-40,48 L-70,100 L0,48Z', 'stroke-linejoin="round"') + `<rect x="-60" y="38" width="70" height="16" fill="#FFFFFF"/>` + TXa(txt, 0, 10, size, INK);
// ---------- flat (falafel) ----------
function STREET(t) { // sky, two buildings, sidewalk; floor line y = 860
  let s = `<rect x="-3000" y="-2000" width="8000" height="5000" fill="#BFE3F2"/>` + `<circle cx="1600" cy="180" r="80" fill="#FFE15A"/>`;
  [[-400, 260, '#E8C9A0'], [260, 120, '#D9B48A'], [1200, 200, '#E3BE96'], [1800, 300, '#CFA77E']].forEach(([x, y, c]) => { s += Rc(c, x, y, 560, 860 - y, 6); for (let r = 0; r < 8; r++) for (let q = 0; q < 4; q++) if (y + 60 + r * 110 < 800) s += Rc('#8FCBEA', x + 50 + q * 125, y + 60 + r * 110, 70, 70, 4); });
  s += `<rect x="-3000" y="860" width="8000" height="1400" fill="#B8B0A0"/>` + L('M-3000,860 L5000,860', 6) + `<rect x="-3000" y="960" width="8000" height="1400" fill="#8C8478"/>`;
  return s;
}
function SALESIGN(k = 1) { // «شقة للبيع» sign: the price pops in, «٩ مليون» written as a word
  let s = Rc('#FFFFFF', -260, -160, 520, 320, 12) + Rc(RED, -260, -160, 520, 100, 12) + `<rect x="-260" y="-76" width="520" height="16" fill="${RED}"/>` + TXa('شقة للبيع', 0, -88, 58, '#FFFFFF');
  if (k > 0) s += G(0, 50, ob(k), TXa('٩ مليون', 0, 10, 100, INK) + TXa('جنيه', 0, 74, 40, '#6E4A2E'));
  return s;
}
function SALESIGN_OLD(zeros = 6, k = 1) {
  let s = '';
  const n = Math.round(zeros * k); let str = '9'; for (let i = 0; i < n; i++) str += '0';
  s += `<text x="200" y="70" font-family="Inter Display" font-weight="900" font-size="96" fill="${INK}" text-anchor="end" direction="ltr" style="letter-spacing:-4px">${str.split('').reverse().join('')}</text>`.replace(/>([0-9]+)</, (m, d) => '>' + d.split('').reverse().join('') + '<');
  return s;
}
function CALC(txt = '0', err = 0) { return Rc('#3A3A44', -110, -170, 220, 340, 22) + Rc(err ? '#F7C6C0' : '#CFE7C8', -86, -146, 172, 80, 8) + (err ? `<text x="0" y="-86" font-family="Inter Display" font-weight="800" font-size="52" text-anchor="middle" fill="${RED}">${txt}</text>` : TXa(txt, 0, -88, 44, INK)) + [0, 1, 2, 3].map(r => [0, 1, 2].map(c => Rc(r === 3 && c === 2 ? '#F2994A' : '#5A5A66', -82 + c * 58, -46 + r * 52, 48, 40, 8)).join('')).join(''); }
// ---------- marry (cactus) ----------
function RELATIVE(x, y, s, col, turn = 0, q = 0, t = 0) { // a seated aunt/uncle silhouette that turns to look, with «؟»
  let g = Rc(col, -40, -10, 80, 110, 26) + E('#E8C29A', 0, -50, 42, 44) + E(INK, -12 + turn * 14, -54, 5, 7, 'stroke="none"') + E(INK, 12 + turn * 14, -54, 5, 7, 'stroke="none"') + L(`M${-10 + turn * 14},-30 q10,6 20,0`, 4);
  if (q > 0) g += G(0, -130 - Math.sin(t * 6 + x) * 6, ob(q) * 0.9, `<circle r="34" fill="#FFFFFF" stroke="${INK}" stroke-width="5"/>` + TXa('؟', 0, 18, 56, RED));
  return G(x, y, s, g);
}
// ---------- truth ----------
const LATE_TAG = (k = 1, rot = -6) => k <= 0 ? '' : G(0, 0, ob(k), Rc('#FFE3B0', -80, -34, 160, 68, 10) + TXa('متأخر', 0, 16, 46, RED), rot);
function CHALK(lines, o = {}) { // chalkboard, 1100x620
  let s = Rc('#8A5230', -560, -320, 1120, 640, 18) + `<rect x="-530" y="-290" width="1060" height="580" rx="8" fill="#2F4A3A"/>`;
  lines.forEach((l, j) => { if (!l) return; s += TXa(l[0], 0, -170 + j * 120, l[1] || 64, l[2] || '#F4F1EA'); });
  return s;
}
function CASSETTE(t, wind = 0, tangle = 0, pencil = 0) { // cassette with spinning reels, optional tangled tape loop and a pencil in the reel
  let s = Rc('#2B2B33', -300, -190, 600, 380, 24) + Rc('#F4F1EA', -250, -160, 500, 150, 10) + TXa('حياتك', 60, -70, 54, INK) + YRF('1995', -120, -70, 46, INK);
  s += Rc('#55555F', -200, 0, 400, 130, 60);
  [-110, 110].forEach((x, j) => { s += `<circle cx="${x}" cy="65" r="52" fill="#1E1E24" stroke="${INK}" stroke-width="5"/><g transform="translate(${x} 65) rotate(${f2((t * 300 + j * 30) * (wind ? 3 : 1))})">${[0, 60, 120].map(a => `<rect x="-6" y="-34" width="12" height="20" rx="3" fill="#F4F1EA" transform="rotate(${a})"/>`).join('')}</g>`; });
  if (tangle > 0) s += `<path d="M-60,180 C-180,${260 + 60 * tangle} 120,${330 + 40 * tangle} 20,${220} C-60,${150 + 60 * tangle} 160,${260 * tangle + 120} 60,180" fill="none" stroke="#6E4A2E" stroke-width="12" opacity="${f2(tangle)}"/>`;
  if (pencil > 0) s += `<g transform="translate(110 65) rotate(${f2(t * 900)})"><g transform="translate(0 0) rotate(-30)">${P('#F2B84B', 'M-12,-260 L12,-260 L12,-20 L0,0 L-12,-20Z')}${P('#FFE3B0', 'M-12,-20 L12,-20 L0,0Z')}${Rc('#E89AA6', -12, -290, 24, 30, 6)}</g></g>`;
  return s;
}
function NOTEBOOK(k = 1, txt = 'دليلي أنا') { return Rc('#5E9A4E', -230, -300, 460, 600, 18) + Rc('#4A7E3C', -230, -300, 40, 600, 10) + Rc('#F4F1EA', -150, -130, 330, 150, 12) + TXa(txt, 16, -54, 60, INK) + TXa('الطبعة الأولى', 16, 0, 34, '#6E4A2E'); }
function NBPAGE(n, title, o = {}) { // notebook page with the tip number
  return Rc('#FFFDF6', -320, -220, 640, 440, 12) + [...Array(6)].map((_, j) => L(`M-290,${-120 + j * 60} L290,${-120 + j * 60}`, 3, '#BFD7EA')).join('') + L('M-250,-210 L-250,210', 3, '#E8A0A0') + TXa('صفحة ' + ['', '١', '٢', '٣', '٤'][n], 0, -140, 64, '#5E9A4E') + TXa(title, 0, 30, o.size || 60, INK);
}
const RULER = () => Rc('#F2D45A', -20, -200, 40, 400, 6) + [...Array(9)].map((_, j) => L(`M-20,${-180 + j * 45} l14,0`, 4)).join('');
const HEADSET = `<g><path d="M-30,-186 Q0,-232 30,-186" fill="none" stroke="#2B2B33" stroke-width="5"/><rect x="-36" y="-192" width="12" height="20" rx="5" fill="#2B2B33"/><rect x="24" y="-192" width="12" height="20" rx="5" fill="#2B2B33"/></g>`;
function PHONECALL(name = 'ماما', k = 1) { return Rc('#2B2B33', -130, -230, 260, 460, 34) + Rc('#5E9A4E', -110, -200, 220, 400, 20) + E('#F4F1EA', 0, -80, 50, 50) + TXa(name, 0, 40, 58, '#FFFFFF') + E('#3BB54A', -50, 140, 30, 30) + E(RED, 50, 140, 30, 30); }
// a chair under a seated character (x = character x, seat y): back behind, seat + legs to the floor (860)
const CHAIR = (x, sy, col = '#8A5230') => Rc(col, x - 30, sy - 170, 60, 170, 10) + Rc(col, x - 70, sy - 6, 150, 24, 8) + Rc('#6E4A2E', x - 62, sy + 18, 18, 860 - sy - 18, 4) + Rc('#6E4A2E', x + 54, sy + 18, 18, 860 - sy - 18, 4);
// ---------- a small ring around anything to pulse it ----------
const RINGS = (t, r = 160) => [0, 1, 2].map(i => { const p = (t * 1.6 + i / 3) % 1; return `<circle r="${f2(r * (0.7 + p * 0.6))}" fill="none" stroke="#FFFFFF" stroke-width="${f2(10 * (1 - p))}" opacity="${f2(0.8 * (1 - p))}"/>`; }).join('');
