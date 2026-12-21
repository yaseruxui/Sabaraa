// Episode 1, section 2 («القانون العلمي»): the cactus poses that were missing.
//   tired, battery 30%  ·  empty, battery 3% (barely standing)  ·  morning wreck holding the charger out to camera
// Built on the approved cactus rig defs from cactus/cactus_poses.svg (same helpers as poses_ep01.js).
// The battery over the head is context only (<g class="ctx">), the animation draws its own.
// Output: characters/cactus/cactus_poses_sec2.svg  (approved 2026-12-18)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const S2 = require(path.join(root, '..', 'props', '_tools', 'sec2_props.js'));
const INK = S2.INK;
const RTL = t => `&#x202B;${t}&#x202C;`;
const ctx = g => `<g class="ctx">${g}</g><!--/ctx-->`;

// ---------------------------------------------------------------- cactus rig helpers
const POT = '#D9703F';
const cl = d => `<path class="lo" d="${d}"/><path class="li" d="${d}"/>`;
const ca = d => `<path class="ao" d="${d}"/><path class="ai" d="${d}"/>`;
const ch = (x, y, r = 5.2) => `<circle class="hd" cx="${x}" cy="${y}" r="${r}"/>`;
const eyeW = (x, y, rx = 6.2, ry = 7, fill = '#fff') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
const lidC = (y = -173) => `<path d="M-16.4,${y} Q-10,${y + 2} -3.6,${y} L-3.6,-182.4 L-16.4,-182.4Z M3.6,${y} Q10,${y + 2} 16.4,${y} L16.4,-182.4 L3.6,-182.4Z" fill="${POT}"/><path class="ink" d="M-16.4,${y} Q-10,${y + 2} -3.6,${y} M3.6,${y} Q10,${y + 2} 16.4,${y}" stroke-width="2"/>`;
const bags = (col = '#8E3B2A', op = .6, two = false) => `<path d="M-15.5,-165.4 q5.5,2.6 11,0 M4.5,-165.4 q5.5,2.6 11,0${two ? ' M-14.5,-162.4 q4.5,2 9,0 M5.5,-162.4 q4.5,2 9,0' : ''}" fill="none" stroke="${col}" stroke-width="1.4" stroke-linecap="round" opacity="${op}"/>`;

// flower / spines variants (from cactus_parts.svg: normal · wilted · dropping petals; spines normal · lying flat)
const FLOWER = {
  ok: '<use href="#flower"/>',
  wilt: '<g transform="rotate(70 4 -246)"><use href="#flower"/></g>',
  drop: `<g transform="rotate(70 4 -246)"><circle cx="11" cy="-248" r="3.4" fill="#FFD23F" stroke="${INK}" stroke-width="1.5"/><path d="M6,-250 q-7,-8 0,-12 q6,-2 7,7Z" fill="#C9A1A8" stroke="${INK}" stroke-width="1.5"/></g><path d="M22,-230 q4,3 2,8 q-5,0 -6,-4Z M16,-212 q4,3 2,8 q-5,0 -6,-4Z" fill="#C9A1A8" stroke="${INK}" stroke-width="1.2"/>`,
};
const SPINES = {
  ok: '<use href="#spines"/>',
  flat: `<g fill="none" stroke="${INK}" stroke-width="0.85" stroke-linecap="round"><path d="M-11,-236 l-3,1 M-12,-214 l-4,1 M0,-228 l-3,1 M0,-206 l-3,1 M11,-236 l3,1 M12,-214 l4,1"/></g>`,
};
const headX = (face, tilt = 0, flower = FLOWER.ok, spines = SPINES.ok) =>
  `<g transform="rotate(${tilt} 0 -146)"><use href="#neck"/><use href="#cactus"/>${spines}${flower}<use href="#potG"/>${face}</g>`;
const legs = (l, r, sl = 'translate(-4,0)', sr = 'translate(4,0)') => `${cl(l)}${cl(r)}<use href="#shoeL" transform="${sl}"/><use href="#shoeR" transform="${sr}"/>`;

// ---------------------------------------------------------------- faces
const F = {
  // 30%: heavy lids, bags, sad brows, small frown
  tired: `${eyeW(-10, -174)}${eyeW(10, -174)}<circle cx="-10" cy="-170.8" r="2.7" fill="${INK}"/><circle cx="10" cy="-170.8" r="2.7" fill="${INK}"/>${lidC(-172.6)}${bags()}
    <path class="ink" d="M-17,-182.5 Q-11,-183.5 -5,-186.5 M5,-186.5 Q11,-183.5 17,-182.5"/><path class="ink" d="M-5,-156.4 Q0,-159.6 5,-156.4" stroke-width="2"/>`,
  // 3%: eyes nearly shut, double bags, slack open mouth, drool
  empty: `${eyeW(-10, -174)}${eyeW(10, -174)}<circle cx="-10" cy="-168.6" r="2.2" fill="${INK}"/><circle cx="10" cy="-168.6" r="2.2" fill="${INK}"/>${lidC(-169.6)}${bags('#6B2A3A', .75, true)}
    <path class="ink" d="M-17,-179.5 Q-11,-178.5 -5,-180.5 M5,-180.5 Q11,-178.5 17,-179.5"/>
    <path d="M-4.2,-158.6 Q0,-160.6 4.2,-158.6 Q4.6,-151.6 0,-150.8 Q-4.6,-151.6 -4.2,-158.6Z" fill="#7E2430" stroke="${INK}" stroke-width="1.4"/>
    <path d="M3.2,-152.4 q1.8,3.2 0,5.8 q-1.8,-2.6 0,-5.8Z" fill="#BFE6FF" stroke="${INK}" stroke-width=".9"/>`,
  // morning, pleading: big glossy pupils in red-veined eyes, worried brows, wobbly mouth
  plead: `${eyeW(-10, -174, 6.6, 7.6, '#FFE6E1')}${eyeW(10, -174, 6.6, 7.6, '#FFE6E1')}
    <path d="M-16,-175.6 l3,.8 M-15.8,-170.6 l3,-1 M16,-175.6 l-3,.8 M15.8,-170.6 l-3,-1" stroke="#D8342C" stroke-width=".9" stroke-linecap="round"/>
    <circle cx="-9.4" cy="-172.6" r="4.3" fill="${INK}"/><circle cx="9.4" cy="-172.6" r="4.3" fill="${INK}"/>
    <circle cx="-7.8" cy="-175" r="1.7" fill="#fff"/><circle cx="-11" cy="-170.4" r=".9" fill="#fff"/><circle cx="11" cy="-175" r="1.7" fill="#fff"/><circle cx="7.8" cy="-170.4" r=".9" fill="#fff"/>
    ${bags('#6B2A3A', .7)}<path d="M-16.6,-168 q-1.4,2.4 0,4 q1.4,-1.6 0,-4Z" fill="#BFE6FF" stroke="${INK}" stroke-width=".8"/>
    <path class="ink" d="M-17,-184 Q-12,-186 -5,-190.5 M5,-190.5 Q12,-186 17,-184"/>
    <path class="ink" d="M-6,-157 q1.5,-1.8 3,0 q1.5,1.8 3,0 q1.5,-1.8 3,0 q1.5,1.8 3,0" stroke-width="1.8"/>`,
};

const bat = p => ctx(S2.battery(0, -284, p, 0.95));
const blink = ctx(`<path d="M-44,-296 l-8,-5 M-46,-282 h-9 M44,-296 l8,-5 M46,-282 h9" stroke="#E5483A" stroke-width="2.4" stroke-linecap="round"/>`);

const CACTUS = [
  ['تعبانة ومهدّلة (بطارية 30%)', `${bat(30)}
    ${legs('M-6,-74 Q-12,-42 -11,-9', 'M6,-74 Q12,-42 11,-9', 'translate(-3,0)', 'translate(3,0)')}
    <g transform="translate(0,3) rotate(-3 0 -74)"><use href="#torsoG"/>
    ${headX(F.tired, 9, FLOWER.wilt)}
    ${ca('M-11,-130 Q-19,-104 -17,-84')}${ch(-17, -82)}${ca('M11,-130 Q19,-106 18,-86')}${ch(18, -84)}</g>`, 1.42],
  ['فاضية وبالكاد واقفة (بطارية 3%)', `${bat(3)}${blink}
    ${legs('M-6,-68 Q3,-40 -13,-9', 'M6,-68 Q-3,-40 13,-9', 'translate(-5,0)', 'translate(5,0)')}
    <g transform="translate(0,6) rotate(7 0 -74)"><use href="#torsoG"/>
    ${headX(F.empty, -24, FLOWER.drop, SPINES.flat)}
    ${ca('M-11,-130 Q-14,-100 -13,-78')}${ch(-13, -76)}${ca('M11,-130 Q15,-100 15,-78')}${ch(15, -76)}</g>`, 1.42],
  ['صاحية الصبح ورافعة الشاحن (حد يشحنّي)', `${bat(3)}
    ${legs('M-6,-74 Q-10,-40 -13,-9', 'M6,-74 Q10,-40 13,-9')}
    <g transform="translate(0,2)"><use href="#torsoG"/>
    ${headX(F.plead, 4, FLOWER.wilt)}
    ${ca('M-11,-130 Q-19,-106 -17,-86')}${ch(-17, -84)}
    ${S2.cablePath('M30,-146 C38,-118 42,-88 35,-58 S20,-14 44,-6 S74,-14 84,-12', .75)}
    ${ca('M11,-130 Q38,-128 43,-157')}${S2.chargerPlug(30, -146, -50, 1.8)}${ch(44, -162, 5.6)}</g>
    ${S2.chargerBrick(100, 0, .9)}`, 1.3],
];

// ---------------------------------------------------------------- sheet writer (same layout as the other pose sheets)
function writeSheet(c, poses, title, cols = 3) {
  const src = fs.readFileSync(path.join(root, c, `${c}_poses.svg`), 'utf8');
  const cut = src.indexOf('<rect width="1500"');
  let hd = src.slice(0, cut).replace(/viewBox="0 0 1500 \d+" width="1500" height="\d+"/, 'VIEWBOX');
  if (!/\.o\{/.test(hd)) hd += `<style>.o{stroke:${INK};stroke-width:1.8;stroke-linejoin:round}</style>`;
  const n = poses.length, nc = Math.min(cols, n), rows = Math.ceil(n / nc), W = 15 + nc * 370, H = 70 + rows * 565;
  let body = `<rect width="${W}" height="${H}" fill="#FBEBD0"/><text x="${W / 2}" y="46" style="font-family:Segoe UI,Tahoma,sans-serif;font-size:34px;fill:#3A2418;font-weight:bold;text-anchor:middle">${RTL(title)}</text>`;
  poses.forEach(([label, g, sc], i) => {
    const x = 15 + (i % nc) * 370, y = 70 + Math.floor(i / nc) * 565, cx = x + 177;
    body += `<rect x="${x}" y="${y}" width="355" height="550" rx="22" fill="#F6DDB6"/>`;
    body += `<g transform="translate(${cx},${y + 450}) scale(${sc})" filter="url(#wob)"><ellipse cx="0" cy="2" rx="60" ry="5" fill="#7A4A2A" opacity="0.2"/>${g}</g>`;
    body += `<text class="lbl" x="${cx}" y="${y + 525}" style="font-size:19px">${RTL(label)}</text>`;
  });
  const dir = path.join(root, c);
  fs.writeFileSync(path.join(dir, `${c}_poses_sec2.svg`), hd.replace('VIEWBOX', `viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"`) + body + '\n</svg>\n');
  console.log(c, n, 'poses ->', `${c}/${c}_poses_sec2.svg`, W + 'x' + H);
}

module.exports = { F, FLOWER, SPINES, headX, CACTUS };
if (require.main === module) writeSheet('cactus', CACTUS, 'الصبّارة: وضعيات الجزء 2');
