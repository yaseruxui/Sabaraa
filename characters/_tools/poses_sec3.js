// Episode 1, section 3 «شو بيحصل في المخ»: the egg hunting for her keys (drawer + under the couch).
// Built on the egg's approved rig (egg_poses.svg defs). Context scenery is wrapped in <g class="ctx">…<!--/ctx--> so poselib strips it.
// Output: characters/egg/egg_poses_sec3.svg  (approved 2026-12-18)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const { P, INK } = require(path.join(root, '..', 'props', '_tools', 'ep01_props_lib.js'));
const COL = '#6EC3E8';
const ctx = g => `<g class="ctx">${g}</g><!--/ctx-->`;
const limb = (d, w = 'lo', iw = 8) => `<path class="${w}" d="${d}"/><path d="${d}" fill="none" stroke="${COL}" stroke-width="${iw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const arm = d => limb(d, 'ao', 7);
const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="${COL}" stroke="${INK}" stroke-width="1.7"/>`;
const head = (face, tilt = 0) => `<g transform="rotate(${tilt} 0 -146)"><use href="#neck"/><g transform="translate(0,-150) scale(1.15) translate(0,150)"><use href="#shell"/>${face}<use href="#bow"/></g></g>`;
const Q = (x, y, s = 28, r = 0) => `<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" font-family="Segoe UI,Tahoma,sans-serif" font-size="${s}" font-weight="800" fill="#4A9CC4" stroke="${INK}" stroke-width="1.1">&#x202B;؟&#x202C;</text>`;

// worried, searching face (eyes looking down-right)
const fHunt = `<path class="ink" d="M-17,-201 Q-11,-206 -5,-204 M5,-204 Q11,-206 17,-201"/><use href="#W"/><circle class="p" cx="-7" cy="-185.5" r="2.5"/><circle class="p" cx="13" cy="-185.5" r="2.5"/>
  <path class="ink" d="M-5,-169 q2.5,-3 5,0 q2.5,3 5,0" stroke-width="1.7"/><use href="#drop" transform="translate(-27,-204) scale(1.2)"/>`;

// small kitchen things that fly out of the drawer
const fork = (x, y, r) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M0,0 V22" stroke="${INK}" stroke-width="4.6" stroke-linecap="round"/><path d="M0,0 V22" stroke="#C9D2DA" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M-4,-10 V-1 Q0,3 4,-1 V-10 M0,-10 V0" fill="none" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M-4,-10 V-1 Q0,3 4,-1 V-10 M0,-10 V0" fill="none" stroke="#C9D2DA" stroke-width="1.4" stroke-linecap="round"/></g>`;
const whisk = (x, y, r) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M0,0 V14" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M0,0 V14" stroke="#E0A93A" stroke-width="2.8" stroke-linecap="round"/>
  <path d="M0,0 Q-9,-14 0,-24 Q9,-14 0,0 M0,0 Q-3,-14 0,-24 Q3,-14 0,0" fill="none" stroke="${INK}" stroke-width="1.6"/></g>`;
const motion = (x, y, r) => `<path transform="translate(${x},${y}) rotate(${r})" class="ink" d="M0,0 q-6,-4 -12,-2 M2,7 q-7,-2 -13,1" stroke-width="1.4"/>`;

// ---- pose 1: bent over an open kitchen drawer, one hand rummaging inside, a fork flying out behind her
const cab = ctx(`<rect x="62" y="-128" width="150" height="128" fill="#5E8F74" stroke="${INK}" stroke-width="1.8"/><rect x="56" y="-136" width="162" height="10" rx="3" fill="#E9DDC6" stroke="${INK}" stroke-width="1.8"/>
  <rect x="74" y="-66" width="126" height="56" rx="4" fill="#6E9F84" stroke="${INK}" stroke-width="1.6"/><rect x="126" y="-42" width="22" height="5" rx="2.5" fill="#E0A93A" stroke="${INK}" stroke-width="1.2"/>`);
// the drawer is pulled out toward her: open box seen from slightly above
const drawerBack = `<path d="M40,-124 L180,-124 L190,-112 L50,-112Z" fill="#2E3A33" stroke="${INK}" stroke-width="1.6"/>
  ${fork(92, -116, 80)}<path d="M120,-118 l18,-2" stroke="#C9D2DA" stroke-width="3" stroke-linecap="round"/>`;
const drawerFront = `<path d="M40,-124 L50,-112 L50,-90 L40,-102Z" fill="#4E7C63" stroke="${INK}" stroke-width="1.6"/>
  <rect x="50" y="-112" width="140" height="22" fill="#6E9F84" stroke="${INK}" stroke-width="1.8"/><rect x="108" y="-104" width="24" height="5" rx="2.5" fill="#E0A93A" stroke="${INK}" stroke-width="1.2"/>`;
const pose1 = `${cab}${drawerBack}
  ${limb('M-6,-74 Q-14,-40 -20,-9')}${limb('M6,-74 Q8,-40 10,-9')}<use href="#shoe" transform="translate(-20,0)"/><use href="#shoe" transform="translate(10,0) scale(-1,1)"/>
  <g transform="rotate(34 0 -74)"><use href="#torso"/>${arm('M-11,-130 Q-32,-140 -44,-160')}${hand(-45, -162)}${head(fHunt, 18)}
    ${arm('M11,-130 Q34,-124 52,-108')}${hand(53, -106)}</g>
  ${drawerFront}
  ${fork(-62, -150, -40)}${motion(-46, -148, 20)}${whisk(-34, -196, 30)}${motion(-24, -200, 40)}${Q(-20, -232, 30, -10)}`;

// ---- pose 2: on her knees, cheek almost on the floor, peering under the couch; one hand reaching in
const couch = ctx(`<g stroke="${INK}" stroke-width="1.8"><rect x="86" y="-118" width="190" height="62" rx="14" fill="#87966A"/><rect x="80" y="-60" width="200" height="40" rx="10" fill="#6E7D4D"/>
  <rect x="70" y="-90" width="22" height="70" rx="10" fill="#87966A"/><path d="M92,-20 l-4,20 M266,-20 l4,20" stroke-width="4" stroke-linecap="round"/></g>
  <rect x="94" y="-20" width="172" height="18" fill="#2E3A33" opacity=".55"/>`);
const dust = `<g fill="#B9B2A6" stroke="${INK}" stroke-width="1"><circle cx="196" cy="-8" r="6"/><circle cx="204" cy="-10" r="4.5"/><circle cx="232" cy="-7" r="4"/></g><path d="M150,-6 l10,-2" stroke="#E0A93A" stroke-width="3" stroke-linecap="round"/>`;
const pose2 = `<g transform="translate(-70,0)"><g transform="translate(70,0)">${couch}${dust}</g>${arm('M54,-46 Q110,-34 182,-11')}${hand(184, -10)}
  ${limb('M-4,-48 Q2,-30 0,-10 Q-20,-8 -40,-8')}${limb('M4,-48 Q12,-30 12,-10 Q-6,-8 -26,-8')}
  <use href="#shoe" transform="translate(-46,-4) rotate(-90)"/><use href="#shoe" transform="translate(-32,-4) rotate(-90)"/>
  <g transform="translate(0,26) rotate(94 0 -74)"><use href="#torso"/>${head(fHunt, -58)}</g>
  ${arm('M52,-46 Q40,-26 46,-8')}${hand(46, -6)}
  
  ${Q(112, -158, 30, 8)}</g>`;

const POSES = [
  ['بتفتّش بالجارور وبتكبّ الأغراض', pose1, 1.12],
  ['راكعة بتطلّ تحت الكنبة', pose2, 0.95],
];

// ---------------------------------------------------------------- sheet
const src = fs.readFileSync(path.join(root, 'egg', 'egg_poses.svg'), 'utf8');
const cut = src.indexOf('<rect width="1500"');
let hd = src.slice(0, cut).replace(/viewBox="0 0 1500 \d+" width="1500" height="\d+"/, 'VIEWBOX');
if (!/\.o\{/.test(hd)) hd += `<style>.o{stroke:${INK};stroke-width:1.8;stroke-linejoin:round}.w{fill:#fff;stroke:${INK};stroke-width:1.5}.p{fill:${INK}}.m{fill:#7E2430;stroke:${INK};stroke-width:1.6}</style>`;
const CW = 470, W = 15 + POSES.length * (CW + 15), H = 70 + 565, title = 'البيضة: وضعيات الجزء 3 (بتدوّر عالمفاتيح)';
let body = `<rect width="${W}" height="${H}" fill="#FBEBD0"/><text x="${W / 2}" y="46" style="font-family:Segoe UI,Tahoma,sans-serif;font-size:34px;fill:#3A2418;font-weight:bold;text-anchor:middle">&#x202B;${title}&#x202C;</text>`;
POSES.forEach(([label, g, sc], i) => {
  const x = 15 + i * (CW + 15), y = 70, cx = x + 130;
  body += `<rect x="${x}" y="${y}" width="${CW}" height="550" rx="22" fill="#F6DDB6"/>`;
  body += `<g transform="translate(${cx},${y + 450}) scale(${sc})" filter="url(#wob)"><ellipse cx="0" cy="2" rx="60" ry="5" fill="#7A4A2A" opacity="0.2"/>${g}</g>`;
  body += `<text class="lbl" x="${x + CW / 2}" y="${y + 525}" style="font-size:19px">&#x202B;${label}&#x202C;</text>`;
});
const out = path.join(root, 'egg', 'egg_poses_sec3.svg');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, hd.replace('VIEWBOX', `viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"`) + body + '\n</svg>\n');
console.log('egg', POSES.length, 'poses ->', out, W + 'x' + H);
module.exports = { POSES };
