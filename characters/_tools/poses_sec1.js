// Episode 1, section 1 ("مش أنا لوحدي"): the poses that were missing.
//   ice:     sad on the couch holding the phone (1 tear) · half-melted still holding it · puddle with the phone floating in it
//   falafel: sleep-talking in bed (turned toward camera, blanket down to the chest so the mouth shows)
// Built on each character's approved rig defs from <c>_poses.svg, same helpers as poses_extra.js.
// Output: characters/<c>/<c>_poses_sec1.svg  (approved 2026-12-18)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const { P, INK } = require(path.join(root, '..', 'props', '_tools', 'ep01_props_lib.js'));

const CHAR = {
  falafel: { col: '#F2B84B', hs: 1.3, title: 'الفلافل: وضعيات الجزء 1' },
  ice: { col: '#7B8FD6', hs: 1.2, title: 'التلج: وضعيات الجزء 1' },
};
const COUCH = '#6E7D4D', COUCH_D = '#5A6840', COUCH_L = '#87966A';
const limb = (d, col, w = 'lo', iw = 8) =>
  `<path class="${w}" d="${d}"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${iw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const arm = (d, col) => limb(d, col, 'ao', 7);
const hand = (x, y, col) => `<circle cx="${x}" cy="${y}" r="5" fill="${col}" stroke="${INK}" stroke-width="1.7"/>`;
const head = (c, face, tilt = 0, squash = '') =>
  `<g transform="rotate(${tilt} 0 -146)"><use href="#neck"/><g transform="translate(0,-150) scale(${CHAR[c].hs}) translate(0,150)"><g transform="${squash}"><use href="#shell"/>${face}<use href="#bow"/></g></g></g>`;
const couchBlock = `<g class="o" stroke-width="1.8"><rect x="-58" y="-108" width="116" height="62" rx="12" fill="${COUCH_L}"/><rect x="-62" y="-52" width="124" height="44" rx="9" fill="${COUCH}"/><rect x="-74" y="-80" width="20" height="74" rx="9" fill="${COUCH_L}"/><rect x="54" y="-80" width="20" height="74" rx="9" fill="${COUCH_L}"/><path d="M-60,-8 l-4,8 M60,-8 l4,8" stroke-width="3"/><path d="M-60,-46 H60" fill="none" stroke="${COUCH_D}" stroke-width="2"/></g>`;
const sitLegs = col => `${limb('M-6,-54 Q-14,-52 -19,-47 Q-21,-32 -17,-18', col)}${limb('M6,-54 Q14,-52 19,-47 Q21,-32 17,-18', col)}
  <use href="#shoe" transform="translate(-15,-9) rotate(14)"/><use href="#shoe" transform="translate(15,-9) rotate(-14) scale(-1,1)"/>`;

// ---------------------------------------------------------------- ice
// sad face looking DOWN at the phone (eyes lowered), with tears on the cheeks (n = 0,1,2)
const tear = (x, y, s = 1) => `<path transform="translate(${x},${y}) scale(${s})" d="M0,-6 Q4,0 3,3 Q0,6 -3,3 Q-4,0 0,-6Z" fill="#9FD8F2" stroke="${INK}" stroke-width="1.2"/>`;
const iceSadDown = (n = 1) => `<path class="ink" d="M-17,-199 Q-11,-203 -5,-197 M5,-197 Q11,-203 17,-199"/><use href="#W"/>
  <circle class="p" cx="-10" cy="-184" r="2.5"/><circle class="p" cx="10" cy="-184" r="2.5"/><circle cx="-9" cy="-185" r=".9" fill="#fff"/><circle cx="11" cy="-185" r=".9" fill="#fff"/>
  <path class="ink" d="M-6,-167 Q0,-171 6,-167"/>${n >= 1 ? tear(-15, -172) : ''}${n >= 2 ? tear(15, -168, .9) : ''}`;
// faint blue phone light on the lower face (clipped to the ice block)
const glow = `<ellipse cx="0" cy="-160" rx="26" ry="16" fill="#BFE0FF" opacity=".28"/>`;
const phoneArms = (col, y = -117) => `${arm(`M-11,-130 Q-26,-106 -6,${y}`, col)}${arm(`M11,-130 Q26,-106 6,${y}`, col)}${P.phoneBack(0, y - 4)}${hand(-6.5, y, col)}${hand(6.5, y, col)}`;
const iceDrips = `<use href="#drop" transform="translate(-30,-150) scale(1.3)"/><use href="#drop" transform="translate(31,-140) scale(1.1)"/><use href="#drop" transform="translate(-22,-118) scale(0.9)"/>`;
const puddleUnder = `<ellipse cx="0" cy="-49" rx="48" ry="6" fill="#9FD8F2" class="o" stroke-width="1.4" opacity=".9"/><use href="#drop" transform="translate(40,-30) scale(1.2)"/><use href="#drop" transform="translate(44,-12)"/>`;

function iceSit({ tears = 1, melt = false, couch = true }) {
  const col = CHAR.ice.col;
  return `${couch ? couchBlock : ''}${melt ? puddleUnder : ''}${sitLegs(col)}
  <g transform="translate(0,24)"><use href="#torso"/>
    ${head('ice', iceSadDown(tears) + glow, 0, melt ? 'translate(0,-150) scale(1.14,0.76) translate(0,150)' : '')}
    ${phoneArms(col, melt ? -112 : -117)}${melt ? iceDrips : ''}</g>`;
}
// puddle on the couch, the phone floating in it still playing (blue light on the eyes)
function icePuddlePhone() {
  return `${couchBlock}
  <path d="M-50,-50 Q-52,-62 -30,-64 Q-12,-72 10,-66 Q38,-70 50,-58 Q58,-50 40,-47 Q0,-42 -40,-47 Q-56,-46 -50,-50Z" fill="#BFE8F7" class="o" stroke-width="1.8"/>
  <path d="M-36,-58 Q-20,-63 -4,-60" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <g transform="translate(-12,74) scale(0.8)"><path class="ink" d="M-17,-197 Q-11,-201 -5,-196 M5,-196 Q11,-201 17,-197"/><use href="#W"/><circle class="p" cx="-8" cy="-185" r="2.4"/><circle class="p" cx="12" cy="-185" r="2.4"/>${tear(-17, -176, 1.1)}</g>
  <g transform="translate(26,-58) rotate(-74) scale(1.15)"><rect x="-7" y="-12" width="14" height="24" rx="3" fill="#3A3A44" stroke="${INK}" stroke-width="1.5"/><rect x="-5.2" y="-10" width="10.4" height="19" rx="1.6" fill="#9CC8FF"/></g>
  <ellipse cx="22" cy="-62" rx="22" ry="9" fill="#BFE0FF" opacity=".35"/>
  <path d="M10,-52 q12,4 26,-1" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
  <use href="#drop" transform="translate(56,-34) scale(1.3)"/><use href="#drop" transform="translate(60,-14) scale(1.1)"/><use href="#drop" transform="translate(-58,-26)"/>
  <ellipse cx="62" cy="0" rx="16" ry="3" fill="#9FD8F2" class="o" stroke-width="1"/>`;
}

// ---------------------------------------------------------------- falafel: sleep-talking
// lying on the back (head left), turned a bit toward the camera; blanket pulled down to the chest
const sleepTalk = `<path class="ink" d="M-16,-199 Q-11,-201 -5,-200 M5,-200 Q11,-201 16,-199"/><path class="ink" d="M-16,-189 Q-10,-184 -4,-189 M4,-189 Q10,-184 16,-189" stroke-width="2.2"/>
  <use href="#B"/><ellipse cx="1" cy="-169" rx="4.6" ry="5.6" class="m"/><path d="M5,-165 q3,5 1,9" fill="none" stroke="#9FD8F2" stroke-width="1.8" stroke-linecap="round"/>`;
function falafelTalk({ withBed = true, withBubble = true } = {}) {
  // exactly the approved "نايم ومتغطّي لحد مناخيره" pose (poses_extra.js lying()), but the blanket stops just under the mouth
  const col = CHAR.falafel.col, cover = -160, bx = 120 + cover;
  const bed = `<rect x="-150" y="-6" width="300" height="20" rx="8" fill="#C9B8E8" class="o"/><path d="M-148,-6 Q-150,-40 -120,-38 Q-92,-36 -94,-6Z" fill="#FFFFFF" class="o"/>`;
  const fig = `<g transform="translate(120,-34) rotate(-90)">
      ${limb('M-6,-74 Q-7,-40 -8,-9', col)}${limb('M6,-74 Q7,-40 8,-9', col)}
      <use href="#shoe" transform="translate(-8,0)"/><use href="#shoe" transform="translate(8,0) scale(-1,1)"/>
      <use href="#torso"/>${head('falafel', sleepTalk)}</g>`;
  const blanket = `<path d="M${bx},-64 Q${bx + 40},-74 ${bx + 90},-66 Q${bx + 150},-60 140,-58 Q150,-30 140,-2 L${bx},-2 Q${bx - 8},-34 ${bx},-64Z" fill="#E08A8A" class="o" stroke-width="2"/><path d="M${bx + 6},-52 Q${bx + 70},-60 138,-46" fill="none" stroke="#F3B3B3" stroke-width="3" stroke-linecap="round"/><path d="M${bx + 30},-62 V-4 M${bx + 75},-66 V-4" fill="none" stroke="#C86E6E" stroke-width="1.6" stroke-dasharray="4 5"/>`;
  // mouth sits at about (-56,-34): small bubble right above it
  const bubble = `<g transform="translate(-40,-120)"><path d="M-62,-14 Q-62,-36 -30,-36 H30 Q62,-36 62,-14 Q62,8 30,8 H-6 L-18,24 L-18,8 H-30 Q-62,8 -62,-14Z" fill="#fff" class="o" stroke-width="1.6"/>
    <text x="0" y="-6" font-family="Segoe UI,Tahoma,sans-serif" font-size="19" font-weight="800" text-anchor="middle" fill="${INK}">&#x202B;مش طعمية&#x202C;</text></g>`;
  return `${withBed ? bed : ''}${fig}${blanket}${withBubble ? bubble : ''}`;
}

const POSES = {
  ice: [
    ['قاعد حزين ماسك الموبايل (دمعة)', iceSit({ tears: 1 }), 1.45],
    ['ماسك الموبايل ودمعتين', iceSit({ tears: 2 }), 1.45],
    ['نص ذايب ولسا ماسك الموبايل', iceSit({ tears: 2, melt: true }), 1.45],
    ['بركة على الكنبة والموبايل طافي فيها', icePuddlePhone(), 1.6],
  ],
  falafel: [['بيحكي وهو نايم (تمّه باين)', falafelTalk(), 1.0]],
};

module.exports = { CHAR, couchBlock, iceSit, icePuddlePhone, falafelTalk, sleepTalk, iceSadDown, tear };
if (require.main === module) for (const c of Object.keys(POSES)) {
  const src = fs.readFileSync(path.join(root, c, `${c}_poses.svg`), 'utf8');
  const cut = src.indexOf('<rect width="1500"');
  const hd = src.slice(0, cut).replace(/viewBox="0 0 1500 \d+" width="1500" height="\d+"/, 'VIEWBOX');
  const poses = POSES[c], n = poses.length, W = 15 + n * 370, H = 640;
  let body = `<rect width="${W}" height="${H}" fill="#FBEBD0"/><text class="ttl" x="${W / 2}" y="46">${CHAR[c].title}</text>`;
  poses.forEach(([label, g, sc], i) => {
    const x = 15 + i * 370, cx = x + 177;
    body += `<rect x="${x}" y="70" width="355" height="550" rx="22" fill="#F6DDB6"/>`;
    body += `<g transform="translate(${cx},520) scale(${sc})" filter="url(#wob)"><ellipse cx="0" cy="2" rx="70" ry="5" fill="#7A4A2A" opacity="0.22"/>${g}</g>`;
    body += `<text class="lbl" x="${cx}" y="595" style="font-size:20px">${label}</text>`;
  });
  fs.writeFileSync(path.join(root, c, `${c}_poses_sec1.svg`), hd.replace('VIEWBOX', `viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"`) + body + '\n</svg>\n');
  console.log(c, n, 'poses');
}
