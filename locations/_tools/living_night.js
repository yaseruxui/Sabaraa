// Night version of the approved living room (loc_living_room.svg): dark sky with a moon and stars in the window,
// city windows lit, no sun beam, room tinted blue, the lamp on with a warm glow, moonlight on the floor.
// Output: locations/loc_living_room_night.svg   (approved 2026-12-18)
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '..');
let s = fs.readFileSync(path.join(dir, 'loc_living_room.svg'), 'utf8').replace(/\r\n/g, '\n');
const R = (a, b) => { if (!s.includes(a)) throw new Error('not found: ' + a.slice(0, 60)); s = s.replace(a, b); };

// sky + moon + stars
R('<linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFE2EA"/><stop offset="1" stop-color="#FBEFD3"/></linearGradient>',
  '<linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121A44"/><stop offset="1" stop-color="#3A3F78"/></linearGradient>' +
  '<radialGradient id="moonG"><stop offset=".55" stop-color="#FFF4C8" stop-opacity=".55"/><stop offset="1" stop-color="#FFF4C8" stop-opacity="0"/></radialGradient>' +
  '<radialGradient id="lampN" cx="50%" cy="40%" r="50%"><stop offset="0" stop-color="#FFD98A" stop-opacity=".55"/><stop offset="1" stop-color="#FFD98A" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="moonBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AFC6FF" stop-opacity=".22"/><stop offset="1" stop-color="#AFC6FF" stop-opacity="0"/></linearGradient>');
R('<circle cx="1470" cy="250" r="44" fill="#FFE7A6" opacity=".9"/>',
  '<circle cx="1470" cy="250" r="95" fill="url(#moonG)"/>' +
  '<g id="moon"><path d="M1478,206 A44,44 0 0,0 1478,294 A24,44 0 0,1 1478,206Z" fill="#FFF1B8" class="o" stroke-width="2.6"/>' +
  '<circle cx="1452" cy="240" r="5" fill="#EBD58A"/><circle cx="1448" cy="272" r="3.6" fill="#EBD58A"/></g>' +
  '<g fill="#FFF6D6">' + [[1220, 200, 3], [1300, 250, 2.4], [1250, 330, 2], [1420, 190, 2.2], [1530, 330, 2.6], [1340, 205, 1.8], [1395, 340, 2]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('') +
  '<path d="M1270,300 l3,-9 3,9 9,3 -9,3 -3,9 -3,-9 -9,-3Z"/><path d="M1540,212 l2,-7 2,7 7,2 -7,2 -2,7 -2,-7 -7,-2Z"/></g>');
R('<path d="M1200,240 q20,-18 44,-6 q18,-16 40,0 q18,2 14,14 h-100Z M1380,300 q16,-14 36,-4 q16,-12 32,0 q12,2 10,12 h-80Z" fill="#fff" opacity=".9"/>',
  '<path d="M1200,240 q20,-18 44,-6 q18,-16 40,0 q18,2 14,14 h-100Z" fill="#6A6FA8" opacity=".6"/>');
R('fill="#B9CBC3"/>', 'fill="#2C3366"/>');
R('fill="#9FB6AC"/>', 'fill="#232A57"/><g fill="#FFD98A" opacity=".85">' + [[1232, 478], [1290, 455], [1350, 470], [1440, 492], [1508, 510], [1262, 560], [1328, 545], [1420, 572], [1490, 560]].map(([x, y]) => `<rect x="${x}" y="${y}" width="9" height="11"/>`).join('') + '</g>');
// no sun beam; a soft moonbeam instead
R('<path d="M1218,628 L1532,628 L1690,1080 L1070,1080Z" fill="url(#beam)"/>', '<path d="M1218,628 L1532,628 L1690,1080 L1070,1080Z" fill="url(#moonBeam)"/>');
// lamp on + night tint (tint goes over the room but under the lamp glow and the window)
R('<ellipse cx="1730" cy="640" rx="120" ry="90" fill="#FFE7A6" opacity=".18"/>', '');
R('</g>\n<rect width="1920" height="1080" filter="url(#grain)"/>',
  '  <!-- night tint -->\n  <path d="M0,0 H1920 V1080 H0Z M1180,160 V600 H1570 V160Z" fill-rule="evenodd" fill="#0E1538" opacity=".45"/>\n' +
  '  <ellipse cx="1730" cy="620" rx="330" ry="260" fill="url(#lampN)"/><path d="M1683,600 L1700,520 H1760 L1777,600Z" fill="#FFD27A" opacity=".55"/>\n' +
  '</g>\n<rect width="1920" height="1080" filter="url(#grain)"/>');
R('stop-opacity="0.28"/></radialGradient>', 'stop-opacity="0.5"/></radialGradient>');
fs.writeFileSync(path.join(dir, 'loc_living_room_night.svg'), s);
console.log('wrote loc_living_room_night.svg');
