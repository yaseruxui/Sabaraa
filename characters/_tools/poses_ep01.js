// Episode 1 missing poses (cactus, egg, spray, ice), each built on the character's approved rig defs.
// Props come from props/_tools/ep01_props_lib.js so hands really hold them.
// Scenery bits that only give context in the sheet are wrapped in <g class="ctx">…</g><!--/ctx--> (storyboard strips them).
// Output: characters/<c>/<c>_poses_ep01.svg  (approved 2026-12-18)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const { P, INK } = require(path.join(root, '..', 'props', '_tools', 'ep01_props_lib.js'));

// ---------------------------------------------------------------- shared
const COUCH = '#6E7D4D', COUCH_D = '#5A6840', COUCH_L = '#87966A';
const ctx = g => `<g class="ctx">${g}</g><!--/ctx-->`;
const couchBlock = ctx(`<g class="o" stroke-width="1.8"><rect x="-58" y="-108" width="116" height="62" rx="12" fill="${COUCH_L}"/><rect x="-62" y="-52" width="124" height="44" rx="9" fill="${COUCH}"/><rect x="-74" y="-80" width="20" height="74" rx="9" fill="${COUCH_L}"/><rect x="54" y="-80" width="20" height="74" rx="9" fill="${COUCH_L}"/><path d="M-60,-8 l-4,8 M60,-8 l4,8" stroke-width="3"/><path d="M-60,-46 H60" fill="none" stroke="${COUCH_D}" stroke-width="2"/></g>`);
const longCouch = ctx(`<g class="o" stroke-width="1.8"><rect x="-150" y="-112" width="290" height="64" rx="14" fill="${COUCH_L}"/><rect x="-154" y="-52" width="300" height="44" rx="10" fill="${COUCH}"/><rect x="-168" y="-84" width="22" height="78" rx="10" fill="${COUCH_L}"/><rect x="138" y="-84" width="22" height="78" rx="10" fill="${COUCH_L}"/><path d="M-150,-8 l-4,8 M140,-8 l4,8" stroke-width="3"/></g>`);
const sparkles = pts => P.sparkles(pts);

// ---------------------------------------------------------------- cactus rig helpers
const CA = { col: '#F07E74', pot: '#D9703F' };
const cl = d => `<path class="lo" d="${d}"/><path class="li" d="${d}"/>`;
const ca = d => `<path class="ao" d="${d}"/><path class="ai" d="${d}"/>`;
const ch = (x, y, r = 5.2) => `<circle class="hd" cx="${x}" cy="${y}" r="${r}"/>`;
const cHead = (face, tilt = 0, under = '', over = '') => `<g transform="rotate(${tilt} 0 -146)"><use href="#neck"/>${under}<use href="#head"/>${face}${over}</g>`;
const cStand = (l = 'M-6,-74 Q-10,-38 -14,-9', r = 'M6,-74 Q10,-38 14,-9', sl = 'translate(-4,0)', sr = 'translate(4,0)') =>
  `${cl(l)}${cl(r)}<use href="#shoeL" transform="${sl}"/><use href="#shoeR" transform="${sr}"/>`;
const cSitLegs = `${cl('M-6,-54 Q-14,-52 -19,-47 Q-21,-32 -17,-16')}${cl('M6,-54 Q14,-52 19,-47 Q21,-32 17,-16')}<use href="#shoeL" transform="translate(-6,-8) rotate(10)"/><use href="#shoeR" transform="translate(6,-8) rotate(-10)"/>`;
const eyeW = (x, y, rx = 6.2, ry = 7, fill = '#fff') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
const blushC = `<ellipse cx="-17" cy="-163" rx="4" ry="2" fill="#F07E74" opacity="0.8"/><ellipse cx="17" cy="-163" rx="4" ry="2" fill="#F07E74" opacity="0.8"/>`;
const lidC = (y = -173) => `<path d="M-16.4,${y} Q-10,${y + 2} -3.6,${y} L-3.6,-182.4 L-16.4,-182.4Z M3.6,${y} Q10,${y + 2} 16.4,${y} L16.4,-182.4 L3.6,-182.4Z" fill="${CA.pot}"/><path class="ink" d="M-16.4,${y} Q-10,${y + 2} -3.6,${y} M3.6,${y} Q10,${y + 2} 16.4,${y}" stroke-width="2"/>`;
const CF = {
  awe: `${eyeW(-10, -175, 7, 8.4)}${eyeW(10, -175, 7, 8.4)}<circle cx="-10" cy="-174" r="4.3" fill="${INK}"/><circle cx="10" cy="-174" r="4.3" fill="${INK}"/>
    <circle cx="-8.3" cy="-176.6" r="1.6" fill="#fff"/><circle cx="-11.6" cy="-171.8" r=".8" fill="#fff"/><circle cx="11.7" cy="-176.6" r="1.6" fill="#fff"/><circle cx="8.4" cy="-171.8" r=".8" fill="#fff"/>
    <path class="ink" d="M-17,-189 Q-11,-193 -5,-190 M5,-190 Q11,-193 17,-189"/><path d="M-6,-161 Q0,-160 6,-161 Q5,-152 0,-151.5 Q-5,-152 -6,-161Z" fill="#7E2430" stroke="${INK}" stroke-width="1.5"/><path d="M-3.4,-154 Q0,-156 3.4,-154 Q0,-152 -3.4,-154Z" fill="#E8706A"/>${blushC}`,
  half: `${eyeW(-10, -174)}${eyeW(10, -174)}<circle cx="-10" cy="-170.6" r="2.7" fill="${INK}"/><circle cx="10" cy="-170.6" r="2.7" fill="${INK}"/>${lidC(-172)}
    <path d="M-15,-165.4 q5,2.2 10,0 M5,-165.4 q5,2.2 10,0" fill="none" stroke="#8E3B2A" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>
    <path class="ink" d="M-17,-183 Q-11,-182 -5,-183.5 M5,-183.5 Q11,-182 17,-183"/><ellipse cx="2" cy="-157.5" rx="2.6" ry="2" fill="#7E2430" stroke="${INK}" stroke-width="1.3"/>`,
  glued: `${eyeW(-10, -174)}${eyeW(10, -174)}<circle cx="-10" cy="-170.4" r="3" fill="${INK}"/><circle cx="10" cy="-170.4" r="3" fill="${INK}"/><circle cx="-9" cy="-171.6" r="1" fill="#fff"/><circle cx="11" cy="-171.6" r="1" fill="#fff"/>
    <path class="ink" d="M-17,-186 Q-11,-187 -5,-185.6 M5,-185.6 Q11,-187 17,-186 M-5,-158 H5"/>`,
  red: `${eyeW(-10, -174, 6.2, 7, '#FFE1DC')}${eyeW(10, -174, 6.2, 7, '#FFE1DC')}
    <path d="M-15.6,-175.4 l3,.8 M-15.4,-171 l3,-1 M-4.6,-176 l-2.6,1 M15.6,-175.4 l-3,.8 M15.4,-171 l-3,-1 M4.6,-176 l2.6,1" stroke="#D8342C" stroke-width=".9" stroke-linecap="round"/>
    <circle cx="-10" cy="-170.6" r="2.2" fill="${INK}"/><circle cx="10" cy="-170.6" r="2.2" fill="${INK}"/>${lidC(-173.6)}
    <path d="M-16,-165.6 q6,3 12,0 M4,-165.6 q6,3 12,0" fill="none" stroke="#6B2A3A" stroke-width="1.7" stroke-linecap="round" opacity=".7"/>
    <path class="ink" d="M-5,-157.6 q2.5,-1.4 5,0 q2.5,1.4 5,0"/>`,
  squint: `<path class="ink" d="M-16,-180 L-5,-175 L-16,-170 M16,-180 L5,-175 L16,-170" stroke-width="2.6"/><path class="ink" d="M-17,-188 L-6,-184 M17,-188 L6,-184" stroke-width="2.2"/>
    <ellipse cx="3" cy="-158" rx="6" ry="5.4" fill="#7E2430" stroke="${INK}" stroke-width="1.6"/>`,
  chew: `<path class="ink" d="M-16,-173 Q-10,-180 -4,-173 M4,-173 Q10,-180 16,-173" stroke-width="2.4"/><path class="ink" d="M-17,-185 Q-11,-188 -5,-186 M5,-186 Q11,-188 17,-185"/>
    <ellipse cx="-13" cy="-161" rx="7" ry="5.4" fill="#E58252" stroke="${INK}" stroke-width="1.4"/><ellipse cx="13" cy="-161" rx="7" ry="5.4" fill="#E58252" stroke="${INK}" stroke-width="1.4"/>
    <ellipse cx="-14" cy="-162" rx="4" ry="2" fill="#F07E74"/><ellipse cx="14" cy="-162" rx="4" ry="2" fill="#F07E74"/><path class="ink" d="M-4,-157 q2,-2 4,0 q2,2 4,0" stroke-width="1.8"/>
    <g fill="#7FA83E"><circle cx="7" cy="-151" r=".9"/><circle cx="10" cy="-148" r=".7"/></g>`,
  yum: `<path class="ink" d="M-16,-174 Q-10,-169 -4,-174 M4,-174 Q10,-169 16,-174" stroke-width="2.4"/><path class="ink" d="M-17,-185 Q-11,-188 -5,-186 M5,-186 Q11,-188 17,-185"/><ellipse cx="1" cy="-157" rx="3" ry="3.4" fill="#7E2430" stroke="${INK}" stroke-width="1.4"/>${blushC}`,
};
const greenFace = `<g clip-path="url(#pc)"><rect x="-32" y="-205" width="64" height="66" fill="#2F6B2A" opacity=".55"/></g>`;
const phoneGlow = `<defs><radialGradient id="pglow" cx="50%" cy="80%" r="60%"><stop offset="0" stop-color="#BFE0FF" stop-opacity=".55"/><stop offset="1" stop-color="#BFE0FF" stop-opacity="0"/></radialGradient></defs><g clip-path="url(#pc)"><rect x="-32" y="-195" width="64" height="50" fill="url(#pglow)"/></g>`;

// sitting on a couch: legs + upper body (raised group) with custom arms/props
const cSit = ({ face, arms = '', before = '', after = '', tilt = 0, underHead = '' }) => `${couchBlock}${cSitLegs}
  <g transform="translate(0,24)">${before}<use href="#torsoG"/>${cHead(face, tilt, '', underHead)}${arms}${after}</g>`;

const CACTUS = [
  ['مبهورة وإيديها مضمومة', `${cStand('M-6,-74 Q-8,-38 -9,-9', 'M6,-74 Q8,-38 9,-9', 'translate(1,0)', 'translate(-1,0)')}<use href="#torsoG"/>${cHead(CF.awe, 6)}
    ${ca('M-11,-130 Q-28,-120 -4,-145')}${ca('M11,-130 Q28,-120 4,-145')}${ch(-3, -146)}${ch(3.4, -145.4)}${sparkles([[-34, -232, 1], [38, -214, .8], [30, -258, .7]])}`, 1.42],
  ['نص نايمة بتحط ملح بالشاي', `${cStand()}<use href="#torsoG"/>
    ${ca('M-11,-130 Q-30,-114 -21,-100')}${P.teaGlass(-21, -91)}${ch(-21, -99)}
    ${cHead(CF.half, -9)}
    ${ca('M11,-130 Q24,-150 -6,-133')}${P.saltShaker(-14, -128, 150)}${P.saltFall(-19, -121, 12, -1)}${ch(-7, -133)}
    <text x="22" y="-212" font-family="Segoe UI,Tahoma,sans-serif" font-size="13" font-weight="800" fill="#5A6DB8">z</text><text x="30" y="-224" font-family="Segoe UI,Tahoma,sans-serif" font-size="17" font-weight="800" fill="#5A6DB8">z</text>`, 1.42],
  ['بترشّ الشاي ووشها أخضر', `${cStand('M-6,-74 Q-14,-40 -20,-9', 'M6,-74 Q14,-40 20,-9', 'translate(-10,0)', 'translate(10,0)')}<use href="#torsoG"/>
    ${ca('M-11,-130 Q-28,-112 -6,-110')}${ch(-6, -110)}
    ${cHead(greenFace + CF.squint + P.teaSpray(8, -158), 10, '', '')}
    ${ca('M11,-130 Q30,-118 35,-100')}${P.teaGlass(36, -90, 24, .5)}${ch(35, -98)}`, 1.42],
  ['بتاكل مخلل بالجبنة', `${cStand()}<use href="#torsoG"/>
    ${ca('M11,-130 Q28,-118 24,-104')}${P.cheese(25, -103, -24)}${ch(24, -102)}
    ${cHead(CF.chew, 0)}
    ${ca('M-11,-130 Q-32,-140 -16,-155')}${P.pickle(-9, -158, 78)}${ch(-16, -156)}`, 1.42],
  ['قاعدة بتاكل فول بالليل', cSit({
    face: CF.yum,
    arms: `${ca('M-11,-130 Q-30,-104 -21,-86')}${P.fulBowl(-6, -76)}${ch(-21, -84)}${ca('M11,-130 Q28,-126 11,-142')}${P.spoon(2, -156, -35)}${ch(10, -142)}`,
  }), 1.45],
  ['بتسكّر الخزانة برجلها', `${cl('M-6,-74 Q-8,-38 -9,-9')}<use href="#shoeL" transform="translate(1,0)"/>
    ${cl('M6,-74 Q26,-72 44,-62')}<use href="#shoeR" transform="translate(45,-60) rotate(-90)"/>
    <g transform="rotate(-7 0 -74)"><use href="#torsoG"/>${cHead('<use href="#fSmug"/>', -4)}
    ${ca('M-11,-130 Q-26,-110 -5,-109')}${ca('M11,-130 Q24,-114 5,-113')}${ch(-4, -109)}${ch(5, -114)}
    <g fill="#E8D3B0" stroke="${INK}" stroke-width=".8"><circle cx="-14" cy="-122" r="2"/><circle cx="12" cy="-126" r="1.6"/><circle cx="-2" cy="-127" r="1.3"/></g></g>
    <path class="ink" d="M54,-78 l8,-4 M56,-62 l10,0 M54,-46 l8,4" stroke-width="1.6"/>`, 1.42],
  ['بترشّ ملح على طبق', `${cStand()}<use href="#torsoG"/>
    ${ca('M-11,-130 Q-30,-120 -31,-104')}${ch(-31, -102)}${P.plate(-31, -99, 30)}
    ${cHead('<use href="#fSmug"/>', -6)}
    ${ca('M11,-130 Q4,-108 -22,-127')}${P.saltShaker(-28, -131, 160)}${P.saltFall(-31, -120, 18, -1)}${ch(-22, -127)}`, 1.42],
  ['بتطفّي النور', `${P.lightSwitch(43, -163, false)}${cStand()}<use href="#torsoG"/>
    ${ca('M-11,-130 Q-20,-110 -20,-94')}${ch(-20, -91)}${cHead(CF.half, 6)}
    ${ca('M11,-130 Q30,-140 39,-158')}${ch(40, -160, 4.8)}`, 1.42],
  ['نايمة عالكنبة وبتشد البطانية', `${longCouch}
    <g transform="translate(120,-84) rotate(-90)">${cl('M-6,-74 Q-7,-40 -8,-9')}${cl('M6,-74 Q7,-40 8,-9')}<use href="#torsoG"/>${cHead('<use href="#fDroop"/>', 0)}</g>
    ${ctx(`<path d="M-92,-50 Q-96,-66 -70,-68 Q-44,-70 -36,-50Z" fill="#D9A94F" class="o"/>`)}
    ${P.blanket(-26, 134, -104, -50)}${ch(-24, -92)}${ch(-24, -79)}
    <g font-family="Segoe UI,Tahoma,sans-serif" font-weight="800" fill="#5A6DB8" stroke="${INK}" stroke-width=".8"><text x="-90" y="-128" font-size="18">Z</text><text x="-74" y="-148" font-size="24">Z</text></g>`, 1.0],
  ['قاعدة ماسكة الموبايل', cSit({
    face: CF.glued,
    arms: `${ca('M-11,-130 Q-26,-106 -6,-117')}${ca('M11,-130 Q26,-106 6,-117')}${P.phoneBack(0, -121)}${ch(-6.5, -117)}${ch(6.5, -117)}`,
  }), 1.45],
  ['قاعدة بالموبايل عينيها حمرا وشبكة عنكبوت', cSit({
    face: CF.red,
    before: P.cobweb(-62, -232, 1.1),
    arms: `${ca('M-11,-130 Q-26,-106 -6,-117')}${ca('M11,-130 Q26,-106 6,-117')}${P.phoneBack(0, -121)}${ch(-6.5, -117)}${ch(6.5, -117)}`,
  }), 1.45],
];

// ---------------------------------------------------------------- egg-family rig helpers (egg, spray, ice)
const CHAR = {
  egg: { col: '#6EC3E8', hs: 1.15 }, spray: { col: '#4A4A58', hs: 1.15 }, ice: { col: '#7B8FD6', hs: 1.2 },
};
const limb = (d, col, w = 'lo', iw = 8) => `<path class="${w}" d="${d}"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${iw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const arm = (d, col) => limb(d, col, 'ao', 7);
const hand = (x, y, col) => `<circle cx="${x}" cy="${y}" r="5" fill="${col}" stroke="${INK}" stroke-width="1.7"/>`;
const head = (c, face, tilt = 0, extra = '') => `<g transform="rotate(${tilt} 0 -146)"><use href="#neck"/><g transform="translate(0,-150) scale(${CHAR[c].hs}) translate(0,150)"><use href="#shell"/>${extra}${face}<use href="#bow"/></g></g>`;
const stand = (c, l = 'M-6,-74 Q-10,-40 -14,-9', r = 'M6,-74 Q10,-40 14,-9', sx = 14) =>
  `${limb(l, CHAR[c].col)}${limb(r, CHAR[c].col)}<use href="#shoe" transform="translate(${-sx},0)"/><use href="#shoe" transform="translate(${sx},0) scale(-1,1)"/>`;
const EF = {
  awe: `<path class="ink" d="M-17,-205 Q-11,-209 -5,-206 M5,-206 Q11,-209 17,-205"/><ellipse cx="-10" cy="-189" rx="7.2" ry="8.8" class="w"/><ellipse cx="10" cy="-189" rx="7.2" ry="8.8" class="w"/>
    <circle class="p" cx="-10" cy="-188" r="4.4"/><circle class="p" cx="10" cy="-188" r="4.4"/><circle cx="-8.2" cy="-190.6" r="1.6" fill="#fff"/><circle cx="-11.6" cy="-186" r=".8" fill="#fff"/><circle cx="11.8" cy="-190.6" r="1.6" fill="#fff"/><circle cx="8.4" cy="-186" r=".8" fill="#fff"/>
    <path class="m" d="M-6,-174 Q0,-173 6,-174 Q5,-165 0,-164.5 Q-5,-165 -6,-174Z"/><use href="#B"/>`,
  search: `<path class="ink" d="M-17,-200 Q-12,-205 -5,-204 M5,-206 Q12,-209 17,-203"/><use href="#W"/><circle class="p" cx="-6.6" cy="-192" r="2.4"/><circle class="p" cx="13.4" cy="-192" r="2.4"/>
    <path class="ink" d="M-6,-169 q2,-3 4,0 q2,3 4,0 q2,-3 4,0" stroke-width="1.7"/><use href="#drop" transform="translate(-27,-204) scale(1.2)"/>`,
  awk: `<path class="ink" d="M-17,-201 Q-12,-205 -5,-203 M5,-203 Q12,-205 17,-201"/><use href="#W"/><circle class="p" cx="-10" cy="-188" r="2.3"/><circle class="p" cx="10" cy="-188" r="2.3"/>
    <path d="M-9,-174 Q0,-170 9,-175 Q8,-166 0,-166 Q-8,-166 -9,-174Z" fill="#fff" stroke="${INK}" stroke-width="1.5"/><path class="ink" d="M-4.5,-173 V-166.6 M0,-172 V-166 M4.5,-173.4 V-166.6" stroke-width="1"/><use href="#B"/><use href="#drop" transform="translate(27,-204) scale(1.2)"/>`,
  stare: `<path class="ink" d="M-17,-205 Q-11,-209 -5,-206 M5,-206 Q11,-209 17,-205"/><ellipse cx="-10" cy="-189" rx="8" ry="9.5" class="w"/><ellipse cx="10" cy="-189" rx="8" ry="9.5" class="w"/><circle class="p" cx="-10" cy="-191" r="1.9"/><circle class="p" cx="10" cy="-191" r="1.9"/><path class="ink" d="M-17,-176 h1.5 M-6,-170 q6,-2 12,0"/><use href="#drop" transform="translate(27,-206) scale(1.1)"/>`,
};
const longCrack = `<path class="ink" d="M15,-224 l-4,4 l3,3 l-3,3 l5,4 l-4,4 l4,3 l-3,4" stroke-width="1.6"/><path d="M20,-212 l3,-2 M8,-206 l-3,1" stroke="${INK}" stroke-width="1" stroke-linecap="round"/>`;
// lying on the back (head left); bed is drawn so the sheet reads, the storyboard strips it
function lyingEgg(face, extra) {
  const col = CHAR.egg.col, bx = -20;
  return `<rect x="-150" y="-6" width="300" height="20" rx="8" fill="#C9B8E8" class="o"/><path d="M-148,-6 Q-150,-40 -120,-38 Q-92,-36 -94,-6Z" fill="#FFFFFF" class="o"/>
  <g transform="translate(120,-34) rotate(-90)">${limb('M-6,-74 Q-7,-40 -8,-9', col)}${limb('M6,-74 Q7,-40 8,-9', col)}<use href="#shoe" transform="translate(-8,0)"/><use href="#shoe" transform="translate(8,0) scale(-1,1)"/><use href="#torso"/>${head('egg', face, 0, extra)}</g>
  <path d="M${bx},-64 Q${bx + 40},-74 ${bx + 90},-66 Q${bx + 150},-60 140,-58 Q150,-30 140,-2 L${bx},-2 Q${bx - 8},-34 ${bx},-64Z" fill="#E08A8A" class="o" stroke-width="2"/><path d="M${bx + 6},-52 Q${bx + 70},-60 138,-46" fill="none" stroke="#F3B3B3" stroke-width="3" stroke-linecap="round"/>`;
}
const EGG = [
  ['مبهورة وإيديها مضمومة', `${stand('egg', 'M-6,-74 Q-8,-40 -9,-9', 'M6,-74 Q8,-40 9,-9', 9)}<use href="#torso"/>${head('egg', EF.awe, 6)}
    ${arm('M-11,-130 Q-28,-122 -4,-146', CHAR.egg.col)}${arm('M11,-130 Q28,-122 4,-146', CHAR.egg.col)}${hand(-3, -147, CHAR.egg.col)}${hand(3.4, -146.4, CHAR.egg.col)}${sparkles([[-38, -244, 1], [40, -226, .8]])}`, 1.42],
  ['بتدوّر عالمفاتيح (رافعة غطا حلّة)', `${limb('M-6,-54 Q-32,-36 -14,-9', CHAR.egg.col)}${limb('M6,-54 Q32,-36 14,-9', CHAR.egg.col)}<use href="#shoe" transform="translate(-14,0)"/><use href="#shoe" transform="translate(14,0) scale(-1,1)"/>
    <g transform="translate(0,20)"><use href="#torso"/>${arm('M-11,-130 Q-30,-106 -24,-92', CHAR.egg.col)}${hand(-24, -90, CHAR.egg.col)}${head('egg', EF.search, 8)}
    ${arm('M11,-130 Q30,-142 32,-160', CHAR.egg.col)}${P.potLid(33, -163, 12)}${hand(33, -162, CHAR.egg.col)}</g>
    <text x="-44" y="-200" font-family="Segoe UI,Tahoma,sans-serif" font-size="28" font-weight="800" fill="#4A9CC4" stroke="${INK}" stroke-width="1.1">&#x202B;؟&#x202C;</text>`, 1.42],
  ['بتلوّح بإحراج (وإنت كمان)', `${stand('egg')}<use href="#torso"/>${arm('M-11,-130 Q-20,-110 -18,-96', CHAR.egg.col)}${hand(-18, -93, CHAR.egg.col)}${head('egg', EF.awk, -5)}
    ${arm('M11,-130 Q30,-140 30,-164', CHAR.egg.col)}${hand(31, -166, CHAR.egg.col)}<path class="ink" d="M40,-178 q6,6 2,14 M46,-182 q8,9 3,20" stroke-width="1.6"/>`, 1.42],
  ['نايمة وعينيها مفتوحة والشق بيطول', `${lyingEgg(EF.stare, longCrack)}
    <text x="-130" y="-118" font-family="Segoe UI,Tahoma,sans-serif" font-size="26" font-weight="800" fill="#FFD23F" stroke="${INK}" stroke-width="1.2" transform="rotate(-10 -100 -120)">&#x202B;كراك!&#x202C;</text>`, 1.05],
];

const SP = CHAR.spray.col;
const couchBack = `<rect x="-50" y="-108" width="100" height="56" rx="16" fill="#7F8E5C" stroke="${INK}" stroke-width="1.8"/><g fill="#94A36D"><circle cx="-34" cy="-92" r="2.6"/><circle cx="-12" cy="-74" r="2.6"/><circle cx="10" cy="-94" r="2.6"/><circle cx="32" cy="-76" r="2.6"/></g>`;
const SPRAY = [
  ['بيوشوش من ورا الكنبة', `<use href="#torso"/>${head('spray', '<use href="#fEvilRest"/>', -20)}
    ${arm('M-11,-130 Q-32,-146 -28,-170', SP)}${hand(-28, -172, SP)}
    <path class="ink" d="M-38,-176 q-6,2 -8,8 M-40,-166 q-6,0 -9,5 M-36,-184 q-5,-2 -9,0" stroke-width="1.4"/>
    ${couchBack}${arm('M11,-130 Q24,-122 22,-108', SP)}${hand(22, -108, SP)}`, 1.45],
  ['راسه طالع من باب الخزانة', `${ctx(`<rect x="-26" y="-230" width="34" height="150" fill="#2A2A30"/><rect x="8" y="-236" width="48" height="160" rx="4" fill="#6F9A86" stroke="${INK}" stroke-width="1.8"/><rect x="-70" y="-236" width="44" height="160" rx="4" fill="#6F9A86" stroke="${INK}" stroke-width="1.8"/>`)}
    <use href="#neck" transform="translate(-6,0)"/>${head('spray', '<use href="#fScared"/>', -24)}
    ${arm('M-4,-140 Q14,-150 12,-176', SP)}${hand(12, -178, SP)}<path class="ink" d="M22,-190 l6,-4 M24,-178 l8,0" stroke-width="1.5"/>`, 1.45],
];
const ICE = [
  ['بركة عالأرض (عينين بس)', `<path d="M-48,-2 Q-52,-14 -30,-16 Q-12,-24 10,-18 Q38,-22 50,-10 Q58,-2 40,1 Q0,6 -40,1 Q-56,2 -48,-2Z" fill="#BFE8F7" class="o" stroke-width="1.8"/>
    <path d="M-36,-10 Q-20,-15 -4,-12" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(6,142) scale(0.8)"><path class="ink" d="M-17,-200 Q-12,-197 -5,-201 M5,-201 Q12,-197 17,-200"/><use href="#W"/><circle class="p" cx="-10" cy="-189" r="3"/><circle class="p" cx="10" cy="-189" r="3"/><circle cx="-8.6" cy="-190.6" r="1.1" fill="#fff"/><circle cx="11.4" cy="-190.6" r="1.1" fill="#fff"/></g>
    <use href="#drop" transform="translate(58,-6) scale(1.2)"/><use href="#drop" transform="translate(-58,-4)"/>`, 2.0],
];

// ---------------------------------------------------------------- sheet writer
function writeSheet(c, poses, title, cols = 4) {
  const src = fs.readFileSync(path.join(root, c, `${c}_poses.svg`), 'utf8');
  const cut = src.indexOf('<rect width="1500"');
  let hd = src.slice(0, cut).replace(/viewBox="0 0 1500 \d+" width="1500" height="\d+"/, 'VIEWBOX');
  if (!/\.o\{/.test(hd)) hd += `<style>.o{stroke:${INK};stroke-width:1.8;stroke-linejoin:round}.w{fill:#fff;stroke:${INK};stroke-width:1.5}.p{fill:${INK}}.m{fill:#7E2430;stroke:${INK};stroke-width:1.6}</style>`;
  const n = poses.length, nc = Math.min(cols, n), rows = Math.ceil(n / nc), W = 15 + nc * 370, H = 70 + rows * 565;
  let body = `<rect width="${W}" height="${H}" fill="#FBEBD0"/><text x="${W / 2}" y="46" style="font-family:Segoe UI,Tahoma,sans-serif;font-size:34px;fill:#3A2418;font-weight:bold;text-anchor:middle">${title}</text>`;
  poses.forEach(([label, g, sc], i) => {
    const x = 15 + (i % nc) * 370, y = 70 + Math.floor(i / nc) * 565, cx = x + 177;
    body += `<rect x="${x}" y="${y}" width="355" height="550" rx="22" fill="#F6DDB6"/>`;
    body += `<g transform="translate(${cx},${y + 450}) scale(${sc})" filter="url(#wob)"><ellipse cx="0" cy="2" rx="60" ry="5" fill="#7A4A2A" opacity="0.2"/>${g}</g>`;
    body += `<text class="lbl" x="${cx}" y="${y + 525}" style="font-size:19px">${label}</text>`;
  });
  
  fs.writeFileSync(path.join(root, c, `${c}_poses_ep01.svg`), hd.replace('VIEWBOX', `viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"`) + body + '\n</svg>\n');
  console.log(c, n, 'poses ->', `${c}/${c}_poses_ep01.svg`, W + 'x' + H);
}
writeSheet('cactus', CACTUS, 'الصبّارة: وضعيات الحلقة 1');
writeSheet('egg', EGG, 'البيضة: وضعيات الحلقة 1');
writeSheet('spray', SPRAY, 'البخّاخ: وضعيات الحلقة 1');
writeSheet('ice', ICE, 'التلج: وضعيات الحلقة 1');
