// Exports the episode-1 hand props big (for animation) + the biological clock, and a review sheet.
// Output: props/  (approved 2026-12-18)
const fs = require('fs'), path = require('path');
const { P, INK } = require('./ep01_props_lib.js');
const out = path.join(__dirname, '..');
fs.mkdirSync(out, { recursive: true });
const WOB = `<filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="2"/></filter>`;

// name, label, drawing (rig units), viewBox in rig units
const ITEMS = [
  ['keys', 'مفاتيح البيضة', P.keys(0, 0), '-14 -4 34 36'],
  ['tea_glass', 'كاسة شاي', P.teaGlass(0, 0), '-10 -21 20 24'],
  ['salt_shaker', 'مملحة', P.saltShaker(0, 0), '-8 -14 16 27'],
  ['pickle', 'خيارة مخلل', P.pickle(0, 0), '-8 -14 16 28'],
  ['cheese', 'شريحة جبنة رومي', P.cheese(0, 0), '-3 -9 22 16'],
  ['ful_bowl', 'طبق فول', P.fulBowl(0, 0), '-18 -15 36 18'],
  ['spoon', 'معلقة', P.spoon(0, 0, 0, false), '-6 -7 12 32'],
  ['pot_lid', 'غطا حلّة', P.potLid(0, 0), '-19 -6 38 18'],
  ['light_switch', 'زر النور', P.lightSwitch(0, 0), '-10 -13 20 26'],
  ['phone_back', 'موبايل (من ورا)', P.phoneBack(0, 0), '-11 -19 22 34'],
];
// cartoon biological clock: cracked, hands bent, spring popping (drawn at 1:1, viewBox 0 0 600 600)
const bioClock = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600"><defs>${WOB}</defs><g filter="url(#wob)">
  <path d="M150,520 l-40,50 M450,520 l40,50" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>
  <circle cx="190" cy="120" r="50" fill="#D8342C" stroke="${INK}" stroke-width="8"/><circle cx="410" cy="120" r="50" fill="#D8342C" stroke="${INK}" stroke-width="8"/><path d="M300,90 v-40 M270,50 h60" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  <circle cx="300" cy="330" r="220" fill="#F2B84B" stroke="${INK}" stroke-width="9"/><circle cx="300" cy="330" r="180" fill="#FFF7E6" stroke="${INK}" stroke-width="6"/>
  <g fill="${INK}">${Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<circle cx="${300 + Math.sin(a) * 155}" cy="${330 - Math.cos(a) * 155}" r="${i % 3 ? 6 : 10}"/>`; }).join('')}</g>
  <path d="M300,330 Q340,260 330,200" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M300,330 L360,360 Q400,380 410,420" fill="none" stroke="#D8342C" stroke-width="10" stroke-linecap="round"/>
  <circle cx="300" cy="330" r="14" fill="${INK}"/>
  <path d="M190,190 L260,280 L230,300 L320,420 M260,280 L330,250 M230,300 L170,330" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
  <path d="M460,230 q40,-30 20,-60 q-30,-20 -10,-50 q30,-20 10,-50" fill="none" stroke="#9AA3B5" stroke-width="9" stroke-linecap="round"/><path d="M460,230 q40,-30 20,-60 q-30,-20 -10,-50 q30,-20 10,-50" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".5"/>
  <path d="M120,220 a200,200 0 0 1 80,-90 M480,440 a200,200 0 0 1 -80,90" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-dasharray="20 14"/>
  <g stroke="${INK}" stroke-width="6" stroke-linecap="round"><path d="M70,330 h-40 M80,280 l-34,-14 M80,380 l-34,14"/></g>
  <circle cx="510" cy="300" r="10" fill="#F2B84B" stroke="${INK}" stroke-width="4"/><circle cx="535" cy="350" r="7" fill="#BFC6C8" stroke="${INK}" stroke-width="3"/>
</g></svg>
`;
fs.writeFileSync(path.join(out, 'prop_bio_clock.svg'), bioClock);

for (const [name, , g, vb] of ITEMS) {
  const [, , w, h] = vb.split(' ').map(Number), S = 16;
  fs.writeFileSync(path.join(out, `prop_${name}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w * S}" height="${h * S}">${g}</svg>\n`);
}
// review sheet
const cols = 5, cw = 300, chh = 300, W = cols * cw + 30, rows = Math.ceil((ITEMS.length + 1) / cols), H = 90 + rows * (chh + 20);
let body = `<rect width="${W}" height="${H}" fill="#FBEBD0"/><text x="${W / 2}" y="56" font-family="Segoe UI,Tahoma,sans-serif" font-size="36" font-weight="800" text-anchor="middle" fill="#3A2418">&#x202B;أغراض الحلقة 1&#x202C;</text>`;
ITEMS.forEach(([, label, g, vb], i) => {
  const [vx, vy, w, h] = vb.split(' ').map(Number), x = 15 + (i % cols) * cw, y = 80 + Math.floor(i / cols) * (chh + 20), s = Math.min(200 / w, 190 / h);
  body += `<rect x="${x}" y="${y}" width="${cw - 15}" height="${chh}" rx="20" fill="#F6DDB6"/><g transform="translate(${x + (cw - 15) / 2 - (vx + w / 2) * s},${y + 125 - (vy + h / 2) * s}) scale(${s})" filter="url(#wob)">${g}</g>`;
  body += `<text x="${x + (cw - 15) / 2}" y="${y + chh - 24}" font-family="Segoe UI,Tahoma,sans-serif" font-size="22" text-anchor="middle" fill="#5A3A28">${label}</text>`;
});
const i = ITEMS.length, x = 15 + (i % cols) * cw, y = 80 + Math.floor(i / cols) * (chh + 20);
body += `<rect x="${x}" y="${y}" width="${cw - 15}" height="${chh}" rx="20" fill="#F6DDB6"/><image href="prop_bio_clock.svg" x="${x + 52}" y="${y + 20}" width="180" height="180"/><text x="${x + (cw - 15) / 2}" y="${y + chh - 24}" font-family="Segoe UI,Tahoma,sans-serif" font-size="22" text-anchor="middle" fill="#5A3A28">&#x202B;الساعة البيولوجية&#x202C;</text>`;
fs.writeFileSync(path.join(out, 'props_ep01_sheet.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${WOB}</defs>${body}</svg>\n`);
console.log('props:', ITEMS.length + 1, '+ sheet');
