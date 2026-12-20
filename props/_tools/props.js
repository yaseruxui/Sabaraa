// Props for episode 1, same ink style as the locations.
//   prop_whiteboard.svg   : easel whiteboard, viewBox 0 0 600 700, feet on y=700. Writing area x 50..550, y 40..400.
//   fridge_food_faces.svg : 1920x1080 transparent overlay for loc_fridge.svg -> cheese, pickles and falafel balls get scared faces.
// Output: props/   (approved 2026-12-18)
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '..');
const INK = '#2A1810';
const STYLE = `<style>
    .o{stroke:${INK};stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
    .l{fill:none;stroke:${INK};stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
    .t{fill:none;stroke:${INK};stroke-width:1.8;stroke-linecap:round;opacity:.35}
    .s{fill:${INK};opacity:.16}
  </style>
  <filter id="wob" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>`;

// ---------- whiteboard on an easel ----------
const board = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 700" width="600" height="700">
<defs>${STYLE}<linearGradient id="wb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E9F1F3"/></linearGradient></defs>
<g filter="url(#wob)">
  <ellipse cx="300" cy="694" rx="250" ry="12" class="s"/>
  <!-- legs -->
  <path d="M120,400 L70,694 M480,400 L530,694 M300,420 L300,640" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
  <path d="M120,400 L70,694 M480,400 L530,694 M300,420 L300,640" stroke="#B9774A" stroke-width="7" stroke-linecap="round"/>
  <path d="M95,560 H505" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M95,560 H505" stroke="#A8643A" stroke-width="4"/>
  <!-- board -->
  <rect x="30" y="20" width="540" height="400" rx="12" fill="#C9CDD3" class="o"/>
  <rect x="48" y="38" width="504" height="364" rx="6" fill="url(#wb)" class="o" stroke-width="2"/>
  <path d="M70,70 l60,-20 M480,380 l50,-24" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"/>
  <path class="t" d="M90,370 q40,-12 90,-4 M400,80 q50,8 110,-4" opacity=".18"/>
  <!-- tray + markers + eraser -->
  <rect x="80" y="420" width="440" height="18" rx="5" fill="#A6ABB3" class="o"/>
  <g class="o" stroke-width="2"><rect x="150" y="408" width="54" height="12" rx="4" fill="#D8342C"/><rect x="214" y="408" width="54" height="12" rx="4" fill="#2E6FB8"/><rect x="390" y="402" width="70" height="18" rx="4" fill="#3A3A44"/></g>
  <rect x="390" y="402" width="70" height="8" rx="3" fill="#F2B84B"/>
</g>
</svg>
`;
fs.writeFileSync(path.join(out, 'prop_whiteboard.svg'), board);

// ---------- scared faces for the food inside loc_fridge.svg ----------
// eye(x,y,r): wide white eye + tiny pupil looking at camera
const eye = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.18}" fill="#fff" stroke="${INK}" stroke-width="${Math.max(1.6, r / 5)}"/><circle cx="${x}" cy="${y + r * .1}" r="${Math.max(1.6, r * .28)}" fill="${INK}"/>`;
const brows = (x1, x2, y, r) => `<path d="M${x1 - r},${y - r * 1.9} q${r * .7},-${r * .7} ${r * 1.4},-${r * .2} M${x2 + r},${y - r * 1.9} q-${r * .7},-${r * .7} -${r * 1.4},-${r * .2}" fill="none" stroke="${INK}" stroke-width="${Math.max(1.6, r / 4.5)}" stroke-linecap="round"/>`;
const mouthO = (x, y, w, h) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="#7E2430" stroke="${INK}" stroke-width="2"/>`;
const wavy = (x, y, w) => `<path d="M${x - w},${y} q${w / 4},-${w / 4} ${w / 2},0 t${w / 2},0 t${w / 2},0 t${w / 2},0" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
const drop = (x, y, s = 1) => `<path transform="translate(${x},${y}) scale(${s})" d="M0,-12 Q8,0 6,6 A6,6 0 0 1 -6,6 Q-8,0 0,-12Z" fill="#9FD8F2" stroke="${INK}" stroke-width="1.6"/>`;
const shake = (x, y, s = 1) => `<path transform="translate(${x},${y}) scale(${s})" d="M0,-14 l-6,-6 M10,-16 l0,-9 M20,-14 l6,-6" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
function face(x, y, r, mouth) {
  return `${eye(x - r * 1.15, y, r)}${eye(x + r * 1.15, y, r)}${brows(x - r * 1.15, x + r * 1.15, y, r)}${mouth}`;
}
const food = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
<defs>${STYLE}</defs>
<g filter="url(#wob)">
  <!-- cheese wedge (780..960, 320..420) -->
  <g id="cheese">${face(868, 368, 13, wavy(868, 398, 26))}${drop(952, 340, 1.3)}${shake(840, 314, 1.2)}</g>
  <!-- pickles in the jar (600,360) + (640,370) -->
  <g id="pickles">${face(600, 352, 5.5, mouthO(600, 371, 3.4, 4.2))}${face(641, 362, 5.5, mouthO(641, 381, 3.4, 4.2))}${shake(608, 262, 1.1)}</g>
  <!-- falafel balls on the plate (1390,672) (1450,666) (1505,676) -->
  <g id="falafel_plate">
    ${face(1390, 668, 6.5, mouthO(1390, 686, 4, 4.6))}${face(1450, 660, 7, mouthO(1450, 680, 4.4, 5))}${face(1505, 673, 5.8, mouthO(1505, 689, 3.6, 4.2))}
    ${drop(1540, 640, 1.2)}${shake(1428, 612, 1.3)}
  </g>
</g>
</svg>
`;
fs.writeFileSync(path.join(out, 'fridge_food_faces.svg'), food);
console.log('wrote prop_whiteboard.svg, fridge_food_faces.svg');
