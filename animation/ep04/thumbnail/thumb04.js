// Episode 04 cover 1920x1080 (shot at 1280x720): «جيل التسعينات» + scoreboard «أبوك في سنك 4 – 0 إنت» + spray referee with a red card + shocked cactus.

const NUM=(n,x,y,c)=>`<text x="${x}" y="${y}" font-family="Inter Display" font-weight="900" font-size="250" text-anchor="middle" fill="${c}" stroke="#1C1B22" stroke-width="20" paint-order="stroke" stroke-linejoin="round">${n}</text>`;
const YR=(n,x,y,c)=>`<text x="${x}" y="${y}" font-family="Inter Display" font-weight="800" font-size="36" text-anchor="middle" fill="${c}">${n}</text>`;
function BOARD() {
  let s = '';
  s += `<rect x="-560" y="-210" width="1120" height="420" rx="34" fill="#1C1B22"/>`; // frame
  s += `<rect x="-24" y="190" width="48" height="160" fill="#1C1B22"/><rect x="-110" y="338" width="220" height="28" rx="12" fill="#1C1B22"/>`; // post down to the floor + foot
  // right: dad 1995 (sepia)
  s += Rc('#B07A4A', 20, -180, 510, 360, 22) + `<rect x="34" y="-166" width="482" height="332" rx="16" fill="none" stroke="#E7C79A" stroke-width="5" stroke-dasharray="14 10"/>`;
  s += TXa('أبوك في سنك', 275, -95, 70, '#FFF3DC', 12, '#1C1B22');
  s += NUM('4', 275, 140, '#FFD45A');
  // left: you 2026
  s += Rc('#3D7FD6', -530, -180, 510, 360, 22);
  s += TXa('إنت', -275, -95, 76, '#FFFFFF', 12, '#1C1B22');
  s += NUM('0', -275, 140, '#FFFFFF');
  s += YR('1995', 470, 160, '#3A2414') + YR('2026', -80, 160, '#DCE8FF');
  return s;
}
const CARD_R = `<g transform="rotate(-8)"><rect x="-70" y="-180" width="140" height="190" rx="14" fill="#E23B32" stroke="#1C1B22" stroke-width="10"/><rect x="-48" y="-160" width="40" height="150" rx="10" fill="#FFFFFF" opacity="0.25"/></g>`;
function render(t) {
  NOW = 0;
  let w = PL.living(0, { noCal: 1, noTable: 1, noCouch: 1 });
  w += `<rect x="-3000" y="-2000" width="8000" height="5000" fill="#1C1B22" opacity="0.18"/>`;
  w += G(950, 555, 0.84, BOARD(), -2);
  w += G(960, 966, 0.97, Rc('#C8433A', -350, -80, 700, 160, 32, 'stroke-width="13"') + TXa('الكتالوج غلط!', 0, 22, 84, '#FFFFFF', 3, '#FFFFFF'), -3);
  // cactus (left), shocked at the score
  w += RG('cactus', { x: 300, y: 1170, s: 1.6, arms: { l: [120, 30], r: [120, 30] }, head: { face: 'fShock', rot: 6 } });
  // top band + headline
  w += `<rect width="1920" height="270" fill="#2F6E4E"/><rect y="258" width="1920" height="16" fill="#1C1B22"/>`;
  w += TXa('جيل التسعينات', 960, 212, 210, '#FFD45A', 22, '#1C1B22');
  // spray drawn last so the card rises over the band
  // spray referee (right), red card raised high
  w += RG('spray', { x: 1700, y: 1190, s: 1.3, flip: 1, arms: { l: [20, 8], r: [145, 14, 112] }, hold: { r: CARD_R }, holdS: 0.32, head: { face: 'fEvilSide', rot: 4 } });
  document.getElementById('v').innerHTML = '<defs><clipPath id="eyeClip"><rect x="-80" y="-280" width="160" height="103"/></clipPath></defs>' + w;
}
render(0);
