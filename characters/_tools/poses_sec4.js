// Episode 1, section 4 «ومش بس كده»: the cactus sipping the salty tea (half-asleep, then green and still drinking).
// Built on the cactus' approved rig (cactus_poses.svg defs) with the same helpers as poses_ep01.js.
// Output: characters/cactus/cactus_poses_sec4.svg  (approved 2026-12-18)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const { P, INK } = require(path.join(root, '..', 'props', '_tools', 'ep01_props_lib.js'));
const CA = { pot: '#D9703F' };
const cl = d => `<path class="lo" d="${d}"/><path class="li" d="${d}"/>`;
const ca = d => `<path class="ao" d="${d}"/><path class="ai" d="${d}"/>`;
const ch = (x, y, r = 5.2) => `<circle class="hd" cx="${x}" cy="${y}" r="${r}"/>`;
const cHead = (face, tilt = 0) => `<g transform="rotate(${tilt} 0 -146)"><use href="#neck"/><use href="#head"/>${face}</g>`;
const cStand = `${cl('M-6,-74 Q-10,-38 -14,-9')}${cl('M6,-74 Q10,-38 14,-9')}<use href="#shoeL" transform="translate(-4,0)"/><use href="#shoeR" transform="translate(4,0)"/>`;
const eyeW = (x, y, rx = 6.2, ry = 7) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
const lidC = y => `<path d="M-16.4,${y} Q-10,${y + 2} -3.6,${y} L-3.6,-182.4 L-16.4,-182.4Z M3.6,${y} Q10,${y + 2} 16.4,${y} L16.4,-182.4 L3.6,-182.4Z" fill="${CA.pot}"/><path class="ink" d="M-16.4,${y} Q-10,${y + 2} -3.6,${y} M3.6,${y} Q10,${y + 2} 16.4,${y}" stroke-width="2"/>`;
// half-asleep eyes (as in «نص نايمة بتحط ملح بالشاي»), mouth hidden by the glass
const fSleepy = `${eyeW(-10, -174)}${eyeW(10, -174)}<circle cx="-10" cy="-170.6" r="2.7" fill="${INK}"/><circle cx="10" cy="-170.6" r="2.7" fill="${INK}"/>${lidC(-172)}
  <path d="M-15,-165.4 q5,2.2 10,0 M5,-165.4 q5,2.2 10,0" fill="none" stroke="#8E3B2A" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>
  <path class="ink" d="M-17,-183 Q-11,-182 -5,-183.5 M5,-183.5 Q11,-182 17,-183"/>`;
// green, eyes squeezed shut, but still drinking
const greenFace = `<g clip-path="url(#pc)"><rect x="-32" y="-205" width="64" height="66" fill="#2F6B2A" opacity=".55"/></g>`;
const fGreen = `${greenFace}<path class="ink" d="M-16,-178 L-5,-174 L-16,-170 M16,-178 L5,-174 L16,-170" stroke-width="2.6"/><path class="ink" d="M-17,-187 L-6,-183 M17,-187 L6,-183" stroke-width="2.2"/>
  <path d="M-22,-196 q-3,5 0,7 q3,-2 0,-7Z M24,-192 q-3,5 0,7 q3,-2 0,-7Z" fill="#8FD0F0" stroke="${INK}" stroke-width=".8"/>`;
// glass (×1.4) tipped to the mouth: bottom at (16,-142), rotated −50° so the rim meets the lips (≈−2,−157)
const sip = (full) => `${ca('M11,-130 Q34,-128 19,-146')}<g transform="translate(16,-142) scale(1.4)">${P.teaGlass(0, 0, -50, full)}</g>${ch(18, -147)}`;
const gulp = `<path class="ink" d="M24,-166 q5,-3 9,0 M26,-158 q5,-2 9,1" stroke-width="1.4"/>`;

const POSES = [
  ['بتشرب الشاي وهي نص نايمة', `${cStand}<use href="#torsoG"/>${ca('M-11,-130 Q-22,-110 -20,-94')}${ch(-20, -91)}${cHead(fSleepy, -4)}${sip(.7)}${gulp}
    <text x="-40" y="-214" font-family="Segoe UI,Tahoma,sans-serif" font-size="13" font-weight="800" fill="#5A6DB8">z</text><text x="-32" y="-226" font-family="Segoe UI,Tahoma,sans-serif" font-size="17" font-weight="800" fill="#5A6DB8">z</text>`, 1.42],
  ['وشها أخضر وبتكمّل شرب', `${cStand}<use href="#torsoG"/>${ca('M-11,-130 Q-26,-118 -22,-100')}${ch(-22, -98)}${cHead(fGreen, -4)}${sip(.35)}${gulp}
    <path class="ink" d="M-34,-150 q-6,-2 -9,2 M-36,-140 q-7,0 -9,4" stroke-width="1.4"/>`, 1.42],
];

// ---------------------------------------------------------------- sheet (same layout as the other pose sheets)
const src = fs.readFileSync(path.join(root, 'cactus', 'cactus_poses.svg'), 'utf8');
const cut = src.indexOf('<rect width="1500"');
const hd = src.slice(0, cut).replace(/viewBox="0 0 1500 \d+" width="1500" height="\d+"/, 'VIEWBOX');
const n = POSES.length, W = 15 + n * 370, H = 70 + 565, title = 'الصبّارة: وضعيات الجزء 4 (الشاي بالملح)';
let body = `<rect width="${W}" height="${H}" fill="#FBEBD0"/><text x="${W / 2}" y="46" style="font-family:Segoe UI,Tahoma,sans-serif;font-size:30px;fill:#3A2418;font-weight:bold;text-anchor:middle">&#x202B;${title}&#x202C;</text>`;
POSES.forEach(([label, g, sc], i) => {
  const x = 15 + i * 370, y = 70, cx = x + 177;
  body += `<rect x="${x}" y="${y}" width="355" height="550" rx="22" fill="#F6DDB6"/>`;
  body += `<g transform="translate(${cx},${y + 450}) scale(${sc})" filter="url(#wob)"><ellipse cx="0" cy="2" rx="60" ry="5" fill="#7A4A2A" opacity="0.2"/>${g}</g>`;
  body += `<text class="lbl" x="${cx}" y="${y + 525}" style="font-size:19px">&#x202B;${label}&#x202C;</text>`;
});
const out = path.join(root, 'cactus', 'cactus_poses_sec4.svg');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, hd.replace('VIEWBOX', `viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"`) + body + '\n</svg>\n');
console.log('cactus', n, 'poses ->', out, W + 'x' + H);
