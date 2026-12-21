// YouTube channel banner v2, 2560x1440. Safe area on every device: centre 1546x423 (x 507–2053, y 508–931).
// Bold flat style: green field with spine doodles, big name with logo-style outline, cast arranged around it.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..');
const { character } = require(path.join(ROOT, 'animation', 'engine', 'poselib.js'));
const P = { c: 'characters/cactus/cactus_poses.svg', e: 'characters/egg/egg_poses.svg', f: 'characters/falafel/falafel_poses.svg', i: 'characters/ice/ice_poses.svg', s: 'characters/spray/spray_poses.svg' };
const CH = Object.fromEntries(Object.entries(P).map(([k, f]) => [k, character(k, f)]));
// cactus head from the opening title card (it sits on the alef of «صبارة», like in the video)
const cDefs = fs.readFileSync(path.join(ROOT, 'animation', 'engine', 'cactus_defs.part'), 'utf8');
const potG = cDefs.slice(cDefs.indexOf('<g id="potG">'), cDefs.indexOf('</g>', cDefs.indexOf('<rect x="-6" y="-150"')) + 4);
const potNN = potG.replace('id="potG"', 'id="potNN"').replace(/<rect x="-6" y="-150"[^>]*>/, '').replace(/<path d="M-6,-150 V-141 M6,-150 V-141"[^>]*>/, '');
const K = 250 / 230, AX = 1280 + (914.4 - 960) * K, ATOP = 755 + (618 - 770) * K;
// drawn as its own image so its unprefixed ids can't clash with the other characters' faces
const headSvg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="-250 -500 500 500" width="500" height="500">${cDefs}<defs>${potNN}</defs><g transform="translate(0,0)"><g transform="scale(${(3.6 * K).toFixed(3)}) translate(0,147)"><use href="#cactus"/><use href="#spines"/><use href="#flower"/><use href="#potNN"/><use href="#fHappy"/></g></g></svg>`;
const HS = 500; // px box for the head image
const head = `<image href="data:image/svg+xml;base64,${Buffer.from(headSvg).toString('base64')}" x="${(AX - HS / 2).toFixed(1)}" y="${(ATOP + 14 * K - HS).toFixed(1)}" width="${HS}" height="${HS}"/>`;
const font = fs.readFileSync(path.join(ROOT, 'brand', 'fonts', 'Graphic_School_Regular.ttf')).toString('base64');
const ar = s => `&#x202B;${s}&#x202C;`;
const put = (k, i, x, y, s, rot = 0, flip = false) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})" filter="url(#${k}_wob)">${CH[k].pose(P[k], i)}</g>`;
// doodle spines / sparkles scattered on the field (fixed seed)
let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const doodles = Array.from({ length: 70 }, () => {
  const x = rnd() * 2560, y = rnd() * 1440, r = rnd() * 360, t = rnd();
  return t < .5 ? `<path transform="translate(${x.toFixed(0)},${y.toFixed(0)}) rotate(${r.toFixed(0)})" d="M-14,10 L0,-14 L14,10" fill="none" stroke="#ffffff33" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`
    : t < .8 ? `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(8 + rnd() * 10).toFixed(0)}" fill="#ffffff22"/>`
    : `<path transform="translate(${x.toFixed(0)},${y.toFixed(0)}) rotate(${r.toFixed(0)})" d="M0,-18 L5,-5 L18,0 L5,5 L0,18 L-5,5 L-18,0 L-5,-5Z" fill="#FFF6DC55"/>`;
}).join('');
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{font-family:GS;src:url(data:font/ttf;base64,${font})}html,body{margin:0;background:#000}</style></head><body>
${Object.values(CH).map(c => c.defs).join('')}
<svg width="2560" height="1440" viewBox="0 0 2560 1440" style="display:block">
 <defs><radialGradient id="bg" cx=".5" cy=".55" r=".75"><stop offset="0" stop-color="#9BD67F"/><stop offset=".6" stop-color="#6FB25C"/><stop offset="1" stop-color="#3F7F3A"/></radialGradient></defs>
 <rect width="2560" height="1440" fill="url(#bg)"/>
 ${doodles}
 <circle cx="1280" cy="720" r="380" fill="#FFF6DC" opacity=".18"/>
<!-- cast: two on each side -->
 ${put('e', 0, 560, 930, 2.3, -4)}
 ${put('i', 0, 790, 930, 2.3, 3)}
 ${put('f', 0, 1780, 930, 2.4, -3)}
 ${put('s', 1, 2110, 960, 2.3, 0, true)}
 <!-- name: logo-style lettering, dark outline + drop shadow -->
 <text x="1290" y="770" text-anchor="middle" font-family="GS" font-size="250" fill="#2A1810" opacity=".35">${ar('صبارة')}</text>
 <text x="1280" y="755" text-anchor="middle" font-family="GS" font-size="250" fill="#FFF6DC" stroke="#2A1810" stroke-width="22" paint-order="stroke">${ar('صبارة')}</text>
 ${head}
 <!-- tagline ribbon -->
 <g transform="translate(1280,850) rotate(-2)">
  <path d="M-420,-48 H420 L380,0 L420,48 H-420 L-380,0Z" fill="#D93A3A" stroke="#2A1810" stroke-width="9" stroke-linejoin="round"/>
  <text y="20" text-anchor="middle" font-family="GS" font-size="58" fill="#FFF6DC">${ar('حكايات لازم نصبر عليها')}</text></g>
 <rect x="0" y="925" width="2560" height="515" fill="#2A1810" opacity=".0"/>
</svg></body></html>`;
fs.writeFileSync(path.join(__dirname, 'banner.html'), html);
console.log('ok');
