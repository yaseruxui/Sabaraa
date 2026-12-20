// Extra poses (sitting / lying / melting) for egg, falafel, ice.
// Reuses each character's approved rig defs from <c>_poses.svg.
// Output: characters/<c>/<c>_poses_extra.svg   (approved 2026-12-18)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');

const CHAR = {
  egg:     { col: '#6EC3E8', dark: '#4A9CC4', hs: 1.15, title: 'البيضة: وضعيات إضافية' },
  falafel: { col: '#F2B84B', dark: '#D99A2B', hs: 1.3,  title: 'الفلافل: وضعيات إضافية' },
  ice:     { col: '#7B8FD6', dark: '#5E70B8', hs: 1.2,  title: 'التلج: وضعيات إضافية' },
};
const INK = '#2A1810';
const COUCH = '#6E7D4D', COUCH_D = '#5A6840', COUCH_L = '#87966A';

const limb = (d, col, w = 'lo', iw = 8) =>
  `<path class="${w}" d="${d}"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${iw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const hand = (x, y, col) => `<circle cx="${x}" cy="${y}" r="5" fill="${col}" stroke="${INK}" stroke-width="1.7"/>`;

// faces built on the shared eye layout (eyes at ±10,-189)
const FACE = {
  sleep: `<path class="ink" d="M-16,-199 Q-11,-201 -5,-200 M5,-200 Q11,-201 16,-199"/><path class="ink" d="M-16,-189 Q-10,-184 -4,-189 M4,-189 Q10,-184 16,-189" stroke-width="2.2"/><use href="#B"/><ellipse cx="0" cy="-170" rx="3" ry="3.6" class="m"/>`,
  stare: `<path class="ink" d="M-17,-205 Q-11,-209 -5,-206 M5,-206 Q11,-209 17,-205"/><ellipse cx="-10" cy="-189" rx="8" ry="9.5" class="w"/><ellipse cx="10" cy="-189" rx="8" ry="9.5" class="w"/><circle class="p" cx="-10" cy="-191" r="1.9"/><circle class="p" cx="10" cy="-191" r="1.9"/><path class="ink" d="M-17,-176 h1.5 M-6,-170 q6,-2 12,0"/><use href="#drop" transform="translate(27,-206) scale(1.1)"/>`,
};

// head assembly at neck (local y -150), optional extra transform for squash
const head = (c, face, extra = '') =>
  `<use href="#neck"/><g transform="translate(0,-150) scale(${CHAR[c].hs}) translate(0,150)"><g transform="${extra}"><use href="#shell"/>${face}<use href="#bow"/></g></g>`;

// ---------- couch block (seat top at y=-50) ----------
const couchBlock = `<g class="o" stroke-width="1.8"><rect x="-58" y="-108" width="116" height="62" rx="12" fill="${COUCH_L}"/><rect x="-62" y="-52" width="124" height="44" rx="9" fill="${COUCH}"/><rect x="-74" y="-80" width="20" height="74" rx="9" fill="${COUCH_L}"/><rect x="54" y="-80" width="20" height="74" rx="9" fill="${COUCH_L}"/><path d="M-60,-8 l-4,8 M60,-8 l4,8" stroke-width="3"/><path d="M-60,-46 H60" fill="none" stroke="${COUCH_D}" stroke-width="2"/></g>`;

// ---------- pose: sitting on couch, hands on knees ----------
function sitting(c, { face = '<use href="#fRest"/>', headExtra = '', drips = '', under = '' } = {}) {
  const { col } = CHAR[c], up = 24; // upper body drops by 24 so torso bottom sits on seat (-50)
  return `${couchBlock}${under}
  ${limb('M-6,-54 Q-14,-52 -19,-47 Q-21,-32 -17,-18', col)}${limb('M6,-54 Q14,-52 19,-47 Q21,-32 17,-18', col)}
  <use href="#shoe" transform="translate(-15,-9) rotate(14)"/><use href="#shoe" transform="translate(15,-9) rotate(-14) scale(-1,1)"/>
  <g transform="translate(0,${up})"><use href="#torso"/>
    ${limb('M-11,-130 Q-26,-104 -20,-76', col, 'ao', 7)}${hand(-19, -73, col)}
    ${limb('M11,-130 Q26,-104 20,-76', col, 'ao', 7)}${hand(19, -73, col)}
    ${head(c, face, headExtra)}${drips}</g>`;
}

// ---------- pose: lying on back under a blanket (head to the left) ----------
function lying(c, { face, cover = -150, zzz = true }) {
  const { col } = CHAR[c];
  // standing figure rotated -90deg: (x,y)->(y,-x). Lift by 34 so the back rests on the mattress line y=0.
  const fig = `<g transform="translate(120,-34) rotate(-90)">
      ${limb('M-6,-74 Q-7,-40 -8,-9', col)}${limb('M6,-74 Q7,-40 8,-9', col)}
      <use href="#shoe" transform="translate(-8,0)"/><use href="#shoe" transform="translate(8,0) scale(-1,1)"/>
      <use href="#torso"/>${head(c, face)}</g>`;
  // blanket from the feet up to x=cover (in rotated space the neck is at x≈120-146=-26)
  const bx = 120 + cover; // left edge of blanket in sheet space
  const blanket = `<path d="M${bx},-64 Q${bx + 40},-74 ${bx + 90},-66 Q${bx + 150},-60 140,-58 Q150,-30 140,-2 L${bx},-2 Q${bx - 8},-34 ${bx},-64Z" fill="#E08A8A" class="o" stroke-width="2"/><path d="M${bx + 6},-52 Q${bx + 70},-60 138,-46" fill="none" stroke="#F3B3B3" stroke-width="3" stroke-linecap="round"/><path d="M${bx + 30},-62 V-4 M${bx + 75},-66 V-4" fill="none" stroke="#C86E6E" stroke-width="1.6" stroke-dasharray="4 5"/>`;
  const bed = `<rect x="-150" y="-6" width="300" height="20" rx="8" fill="#C9B8E8" class="o"/><path d="M-148,-6 Q-150,-40 -120,-38 Q-92,-36 -94,-6Z" fill="#FFFFFF" class="o"/>`;
  const z = zzz ? `<g font-family="Segoe UI,Tahoma,sans-serif" font-weight="800" fill="#5A6DB8" stroke="${INK}" stroke-width="0.8"><text x="-70" y="-110" font-size="18">Z</text><text x="-56" y="-128" font-size="24">Z</text><text x="-38" y="-150" font-size="30">Z</text></g>` : '';
  return `${bed}${fig}${blanket}${z}`;
}

// ---------- ice specials ----------
const drips = `<use href="#drop" transform="translate(-30,-150) scale(1.3)"/><use href="#drop" transform="translate(31,-140) scale(1.1)"/><use href="#drop" transform="translate(-22,-118) scale(0.9)"/>`;
const puddleUnder = `<ellipse cx="0" cy="-49" rx="48" ry="6" fill="#9FD8F2" class="o" stroke-width="1.4" opacity=".9"/><use href="#drop" transform="translate(40,-30) scale(1.2)"/><use href="#drop" transform="translate(44,-12)"/>`;
function icePuddle() {
  return `${couchBlock}
  <path d="M-50,-50 Q-52,-62 -30,-64 Q-12,-72 10,-66 Q38,-70 50,-58 Q58,-50 40,-47 Q0,-42 -40,-47 Q-56,-46 -50,-50Z" fill="#BFE8F7" class="o" stroke-width="1.8"/>
  <path d="M-36,-58 Q-20,-63 -4,-60" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  <g transform="translate(6,74) scale(0.8)"><path class="ink" d="M-17,-200 Q-12,-197 -5,-201 M5,-201 Q12,-197 17,-200"/><use href="#W"/><circle class="p" cx="-10" cy="-186" r="2.4"/><circle class="p" cx="10" cy="-186" r="2.4"/></g>
  <use href="#drop" transform="translate(56,-34) scale(1.3)"/><use href="#drop" transform="translate(60,-14) scale(1.1)"/><use href="#drop" transform="translate(-58,-26)"/>
  <ellipse cx="62" cy="0" rx="16" ry="3" fill="#9FD8F2" class="o" stroke-width="1"/>`;
}

const POSES = {
  egg: [
    ['قاعدة على الكنبة', sitting('egg', { face: '<use href="#fNerv"/>' }), 1.45],
    ['نايمة وعينيها مفتوحة (3 الفجر)', lying('egg', { face: FACE.stare, cover: -140, zzz: false }), 1.05],
  ],
  falafel: [
    ['قاعد رايق على الكنبة', sitting('falafel', { face: '<use href="#fRest"/>' }), 1.45],
    ['نايم ومتغطّي لحد مناخيره', lying('falafel', { face: FACE.sleep, cover: -182 }), 1.0],
  ],
  ice: [
    ['قاعد على الكنبة حزين', sitting('ice', { face: '<use href="#fSad"/>' }), 1.45],
    ['بيدوب (نص ذايب)', sitting('ice', { face: '<use href="#fSad"/>', headExtra: 'translate(0,-150) scale(1.14,0.76) translate(0,150)', drips, under: puddleUnder }), 1.45],
    ['صار بركة على الكنبة (عينين بس)', icePuddle(), 1.6],
  ],
};

for (const c of Object.keys(POSES)) {
  const src = fs.readFileSync(path.join(root, c, `${c}_poses.svg`), 'utf8');
  const cut = src.indexOf('<rect width="1500"');
  const head = src.slice(0, cut).replace(/viewBox="0 0 1500 \d+" width="1500" height="\d+"/, 'VIEWBOX');
  const poses = POSES[c], n = poses.length, W = 15 + n * 370, H = 640;
  let body = `<rect width="${W}" height="${H}" fill="#FBEBD0"/><text class="ttl" x="${W / 2}" y="46">${CHAR[c].title}</text>`;
  poses.forEach(([label, g, sc], i) => {
    const x = 15 + i * 370, cx = x + 177;
    body += `<rect x="${x}" y="70" width="355" height="550" rx="22" fill="#F6DDB6"/>`;
    body += `<g transform="translate(${cx},520) scale(${sc})" filter="url(#wob)"><ellipse cx="0" cy="2" rx="70" ry="5" fill="#7A4A2A" opacity="0.22"/>${g}</g>`;
    body += `<text class="lbl" x="${cx}" y="595" style="font-size:22px">${label}</text>`;
  });
  const out = head.replace('VIEWBOX', `viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"`) + body + '\n</svg>\n';
  fs.writeFileSync(path.join(root, c, `${c}_poses_extra.svg`), out);
  console.log(c, n, 'poses');
}

// =====================================================================
// Poses WITH PROPS (glasses + pointer, book). Approved 2026-12-18.
// Output: characters/<c>/<c>_poses_props.svg
// =====================================================================
const GLASSES = `<g><circle cx="-10" cy="-189" r="9" fill="#DFF3FA" fill-opacity=".28" stroke="${INK}" stroke-width="2.4"/><circle cx="10" cy="-189" r="9" fill="#DFF3FA" fill-opacity=".28" stroke="${INK}" stroke-width="2.4"/>
  <path d="M-1.2,-190 Q0,-193 1.2,-190 M-19,-191 L-28,-195 M19,-191 L28,-195" fill="none" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M-15,-193 q3,-4 7,-4 M5,-193 q3,-4 7,-4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></g>`;
const FACE2 = {
  teach: `<path class="ink" d="M-17,-204 Q-11,-208 -5,-205 M5,-206 Q11,-210 17,-206"/><use href="#W"/><circle class="p" cx="-8" cy="-189" r="2.4"/><circle class="p" cx="12" cy="-189" r="2.4"/><path class="m" d="M-6,-172 Q1,-160 8,-172Z"/><use href="#B"/>`,
  read: `<path class="ink" d="M-16,-201 Q-11,-203 -5,-201 M5,-201 Q11,-203 16,-201"/><use href="#W"/><circle class="p" cx="-10" cy="-184" r="2.4"/><circle class="p" cx="10" cy="-184" r="2.4"/><path class="lid" d="M-16.8,-189 A6.8,8 0 0 1 -3.2,-189Z M3.2,-189 A6.8,8 0 0 1 16.8,-189Z"/><path class="ink" d="M-4,-169 Q0,-166 4,-169"/><use href="#B"/>`,
  puzzled: `<path class="ink" d="M-17,-200 Q-11,-202 -5,-200 M5,-206 Q11,-212 17,-207"/><ellipse cx="-10" cy="-189" rx="7.4" ry="8.8" class="w"/><ellipse cx="10" cy="-189" rx="7.4" ry="8.8" class="w"/><circle class="p" cx="-12" cy="-184" r="2.2"/><circle class="p" cx="8" cy="-184" r="2.2"/><ellipse class="m" cx="2" cy="-168" rx="2.6" ry="3.2"/>`,
};

// standing figure with custom arms (drawn after the head so a raised arm can cross in front)
function standWith(c, { face, armsBack = '', armsFront = '', tilt = 0, extraFace = '' }) {
  const { col } = CHAR[c];
  return `${limb('M-6,-74 Q-10,-40 -14,-9', col)}${limb('M6,-74 Q10,-40 14,-9', col)}
  <use href="#shoe" transform="translate(-14,0)"/><use href="#shoe" transform="translate(14,0) scale(-1,1)"/>
  ${armsBack}<use href="#torso"/>
  <g transform="rotate(${tilt} 0 -146)">${head(c, face + extraFace)}</g>${armsFront}`;
}
// sitting on the couch with custom arms + something held in front of the body
function sitWith(c, { face, arms, front = '', over = '' }) {
  const { col } = CHAR[c], up = 24;
  return `${couchBlock}
  ${limb('M-6,-54 Q-14,-52 -19,-47 Q-21,-32 -17,-18', col)}${limb('M6,-54 Q14,-52 19,-47 Q21,-32 17,-18', col)}
  <use href="#shoe" transform="translate(-15,-9) rotate(14)"/><use href="#shoe" transform="translate(15,-9) rotate(-14) scale(-1,1)"/>
  <g transform="translate(0,${up})"><use href="#torso"/>${head(c, face)}${arms(col)}${front}</g>${over}`;
}

// pointer stick from the raised hand, aimed up-right
const pointer = `<path d="M38,-160 L112,-236" stroke="${INK}" stroke-width="6.4" stroke-linecap="round"/><path d="M38,-160 L112,-236" stroke="#B9774A" stroke-width="3.6" stroke-linecap="round"/><circle cx="113" cy="-237" r="4" fill="#D8342C" stroke="${INK}" stroke-width="1.6"/>`;
const falafelTeach = (col) => standWith('falafel', {
  face: FACE2.teach, extraFace: GLASSES, tilt: 5,
  armsBack: `${limb('M-11,-130 Q-32,-114 -16,-100', col, 'ao', 7)}${hand(-15, -100, col)}`,
  armsFront: `${pointer}${limb('M11,-130 Q32,-136 39,-158', col, 'ao', 7)}${hand(40, -160, col)}`,
});

// book held up in front of the chest (cover to camera), upper-body coords
const bookUp = `<g class="o" stroke-width="1.8">
  <path d="M-30,-140 Q-15,-146 0,-141 Q15,-146 30,-140 L30,-137 Q15,-142 0,-138 Q-15,-142 -30,-137Z" fill="#FFF8EC"/>
  <path d="M0,-138 L-31,-136 L-33,-95 L0,-98Z" fill="#C8674F"/><path d="M0,-138 L31,-136 L33,-95 L0,-98Z" fill="#B85A43"/>
  <path d="M-24,-126 L-8,-127 M-24,-119 L-12,-120" fill="none" stroke="#FFE3A3" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M0,-138 V-98" fill="none" stroke-width="2.2"/></g>`;
const armsHoldUp = (col) => `${limb('M-11,-130 Q-30,-100 -33,-116', col, 'ao', 7)}${limb('M11,-130 Q30,-100 33,-116', col, 'ao', 7)}`;
const handsHoldUp = (col) => `${hand(-33, -116, col)}${hand(33, -116, col)}`;
// open book lying on the lap, one page flipping; upper-body coords (lap ≈ -76)
const bookLap = `<g class="o" stroke-width="1.8">
  <path d="M-34,-76 L0,-72 L34,-76 L31,-96 L0,-92 L-31,-96Z" fill="#B85A43"/>
  <path d="M-31,-79 L0,-75 L0,-93 L-29,-97Z" fill="#FFF8EC"/><path d="M31,-79 L0,-75 L0,-93 L29,-97Z" fill="#FFF3DC"/>
  <path d="M-25,-89 L-6,-86 M-25,-84 L-6,-81 M6,-86 L23,-89" fill="none" stroke="#2A1810" stroke-width="1" opacity=".45"/>
  <path d="M0,-93 Q6,-118 24,-120 L26,-110 Q10,-106 0,-93Z" fill="#FFFFFF"/></g>`;
const iceRead = sitWith('ice', {
  face: FACE2.read,
  arms: (col) => armsHoldUp(col),
  front: bookUp + handsHoldUp(CHAR.ice.col),
});
const iceFlip = sitWith('ice', {
  face: FACE2.puzzled,
  arms: (col) => `${limb('M-11,-130 Q-34,-104 -32,-86', col, 'ao', 7)}${limb('M11,-130 Q34,-122 26,-118', col, 'ao', 7)}`,
  front: bookLap + hand(-31, -86, CHAR.ice.col) + hand(25, -117, CHAR.ice.col),
  over: `<text x="34" y="-196" font-family="Segoe UI,Tahoma,sans-serif" font-size="30" font-weight="800" fill="#5E70B8" stroke="${INK}" stroke-width="1.2">?</text>`,
});

const PROP_POSES = {
  falafel: [['بيشرح بالنضارة والعصاية', falafelTeach(CHAR.falafel.col), 1.3]],
  ice: [['قاعد بيقرا كتاب', iceRead, 1.45], ['بيقلب صفحة ومستغرب إنه مش بيدوب', iceFlip, 1.45]],
};
for (const c of Object.keys(PROP_POSES)) {
  const src = fs.readFileSync(path.join(root, c, `${c}_poses.svg`), 'utf8');
  const cut = src.indexOf('<rect width="1500"');
  const hd = src.slice(0, cut).replace(/viewBox="0 0 1500 \d+" width="1500" height="\d+"/, 'VIEWBOX');
  const poses = PROP_POSES[c], n = poses.length, W = 15 + n * 370, H = 640;
  let body = `<rect width="${W}" height="${H}" fill="#FBEBD0"/><text class="ttl" x="${W / 2}" y="46">&#x202B;${CHAR[c].title.replace('إضافية', 'مع أغراض')}&#x202C;</text>`;
  poses.forEach(([label, g, sc], i) => {
    const x = 15 + i * 370, cx = x + 177;
    body += `<rect x="${x}" y="70" width="355" height="550" rx="22" fill="#F6DDB6"/>`;
    body += `<g transform="translate(${cx},520) scale(${sc})" filter="url(#wob)"><ellipse cx="0" cy="2" rx="70" ry="5" fill="#7A4A2A" opacity="0.22"/>${g}</g>`;
    body += `<text class="lbl" x="${cx}" y="595" style="font-size:20px">${label}</text>`;
  });
  fs.writeFileSync(path.join(root, c, `${c}_poses_props.svg`), hd.replace('VIEWBOX', `viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"`) + body + '\n</svg>\n');
  console.log(c, n, 'prop poses');
}
