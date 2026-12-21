// Section 2 «القانون العلمي» props, drawn in code.
//   battery(x,y,pct,s)          : cartoon battery (body 64x30, centre at x,y), colour by level, % inside
//   phoneFront(x,y,pct,s,o)     : phone seen from the front, charging: screen shows a battery + %, cable out of the bottom
//   chargerPlug(x,y,r,s)        : USB plug end (for hands), cablePath(d) : charger cable stroke
//   chargerBrick(x,y,s)         : the wall-plug brick
//   lawCard()                   : 1920x1080 card «قانون الشاحن الظالم», scroll in the channel font (ids: law_frame = paper, law_rodL/law_rodR, law_emblem law_title law_rule law_seal)
// Outputs (approved 2026-12-18): props/prop_battery.svg, props/prop_phone_charging.svg, props/props_sec2_sheet.svg, locations/scene_charger_law.svg
const fs = require('fs'), path = require('path');
const INK = '#2A1810';
const o = (w = 1.6) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"`;
const RTL = t => `&#x202B;${t}&#x202C;`;
const FONT = 'Segoe UI,Tahoma,sans-serif';
const levelCol = p => p > 50 ? ['#6FCF5A', '#4FA83E', '#A8EC96'] : p > 15 ? ['#F2C230', '#D19A18', '#FBE38A'] : ['#E5483A', '#B52F25', '#F59A90'];

function battery(x, y, pct, s = 1, { text = true, bolt = false, id = '' } = {}) {
  const [c, cd, cl] = levelCol(pct), w = Math.max(0, Math.min(1, pct / 100)) * 54;
  return `<g transform="translate(${x},${y}) scale(${s})"${id ? ` id="${id}"` : ''}>
  <rect x="-32" y="-15" width="64" height="30" rx="7" fill="#FFFDF6" ${o(2.2)}/>
  <rect x="32" y="-7" width="7" height="14" rx="2.5" fill="#FFFDF6" ${o(2)}/>
  <rect class="bfill" x="-27" y="-10" width="${w.toFixed(1)}" height="20" rx="3.5" fill="${c}"/>
  ${w > 6 ? `<rect x="-25" y="-8" width="${Math.max(0, w - 4).toFixed(1)}" height="4" rx="2" fill="${cl}" opacity=".9"/><rect x="-27" y="4" width="${w.toFixed(1)}" height="6" rx="3" fill="${cd}" opacity=".5"/>` : ''}
  ${bolt ? `<path d="M3,-13 L-8,2 L-1,2 L-4,13 L8,-3 L1,-3Z" fill="#FFE14D" ${o(1.4)}/>` : ''}
  ${text ? `<text class="btxt" x="0" y="7" text-anchor="middle" font-family="${FONT}" font-size="19" font-weight="900" fill="#fff" stroke="${INK}" stroke-width="3.2" paint-order="stroke">${pct}%</text>` : ''}
</g>`;
}

const cablePath = (d, w = 1) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${7 * w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#F4F1E8" stroke-width="${4.2 * w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// plug pointing along +x (rotate to aim), origin = where the cable enters
const chargerPlug = (x, y, r = 0, s = 1) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${s})" stroke-linejoin="round">
  <path d="M0,-3 L6,-5 L6,5 L0,3Z" fill="#E6E2D6" stroke="${INK}" stroke-width="1.4"/>
  <rect x="5" y="-7" width="16" height="14" rx="4" fill="#FBFAF5" stroke="${INK}" stroke-width="1.6"/>
  <path d="M8,-4.2 h9" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/><path d="M8,4.4 h10" stroke="#D3CFC4" stroke-width="2" stroke-linecap="round"/>
  <rect x="20" y="-4.4" width="10" height="8.8" rx="2.6" fill="#C9CED4" stroke="${INK}" stroke-width="1.4"/>
  <rect x="22.4" y="-1.6" width="5.6" height="3.2" rx="1.4" fill="#3A3F47"/><path d="M21.6,-3 h6.6" stroke="#EEF2F5" stroke-width="1" stroke-linecap="round"/>
</g>`;

// wall-plug brick lying on the floor (3/4 view), origin = bottom centre; cable enters on the left side at (-16,-12)
const chargerBrick = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round">
  ${[-21, -11].map(py => `<rect x="20" y="${py}" width="13" height="4.4" rx="1.4" fill="#C9CED4"/><circle cx="29" cy="${py + 2.2}" r="1" fill="#3A3F47" stroke="none"/>`).join('')}
  <path d="M16,-26 L23,-32 L23,-6 L16,0Z" fill="#D9D5C8"/>
  <path d="M-16,-26 L-9,-32 L23,-32 L16,-26Z" fill="#FFFFFF"/>
  <rect x="-16" y="-26" width="32" height="26" rx="3" fill="#F2EFE6"/>
  <path d="M-12,-22 v14" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="9" cy="-19" r="1.8" fill="#7EE08A" stroke-width="1"/>
  <path d="M-16,-15 L-21,-14 L-21,-10 L-16,-9Z" fill="#E6E2D6" stroke-width="1.3"/>
</g>`;

// phone from the front, charging. Origin = phone centre. Body 120x232.
function phoneFront(x, y, pct, s = 1, { id = 'ph', cable = true, glow = true, cableLen = 1 } = {}) {
  const [c, cd, cl] = levelCol(pct), h = Math.max(0, Math.min(1, pct / 100)) * 92;
  return `<g transform="translate(${x},${y}) scale(${s})" id="${id}">
  ${cable ? cablePath(cableLen < 1 ? 'M0,118 C0,140 -6,150 4,166 S18,180 30,184' : 'M0,118 C0,150 -6,176 6,206 S30,250 22,300', 1.4) : ''}
  <rect x="-60" y="-116" width="120" height="232" rx="20" fill="#2B2B33" ${o(2.4)}/>
  <rect x="-52" y="-104" width="104" height="208" rx="12" fill="#13233F"/>
  ${glow ? `<rect x="-52" y="-104" width="104" height="208" rx="12" fill="url(#${id}_scr)"/>` : ''}
  <rect x="-14" y="-110" width="28" height="5" rx="2.5" fill="#111118"/>
  <path d="M-46,-98 L-30,-98" stroke="#3E5A8C" stroke-width="3" stroke-linecap="round"/><path d="M34,-98 h12" stroke="#3E5A8C" stroke-width="3" stroke-linecap="round"/>
  <g id="${id}_bat">
    <rect x="-8" y="-70" width="16" height="7" rx="2" fill="#E8EEF8" ${o(1.6)}/>
    <rect x="-24" y="-64" width="48" height="104" rx="9" fill="#E8EEF8" ${o(2.2)}/>
    <clipPath id="${id}_cl"><rect x="-19" y="-59" width="38" height="94" rx="5"/></clipPath>
    <g clip-path="url(#${id}_cl)"><rect id="${id}_fill" x="-19" y="${(35 - h).toFixed(1)}" width="38" height="${(h + 2).toFixed(1)}" fill="${c}"/>
      <rect id="${id}_fillL" x="-15" y="${(35 - h).toFixed(1)}" width="6" height="${(h + 2).toFixed(1)}" fill="${cl}" opacity=".85"/><rect id="${id}_fillD" x="10" y="${(35 - h).toFixed(1)}" width="9" height="${(h + 2).toFixed(1)}" fill="${cd}" opacity=".45"/></g>
    <path d="M4,-34 L-11,-6 L-1,-6 L-6,20 L11,-12 L1,-12Z" fill="#FFE14D" ${o(1.8)}/>
  </g>
  <text id="${id}_pct" x="0" y="80" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="900" fill="#fff">${pct}%</text>
  <rect x="-16" y="94" width="32" height="4" rx="2" fill="#5D6E92"/>
  <path d="M-55,-90 Q-56,-40 -55,40" stroke="#4B4B57" stroke-width="2.4" fill="none" stroke-linecap="round"/>
  <rect x="-10" y="114" width="20" height="6" rx="2" fill="#F4F1E8" ${o(1.4)}/>
</g>`;
}
const phoneDefs = (id = 'ph') => `<radialGradient id="${id}_scr" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#3D6BB5" stop-opacity=".9"/><stop offset="1" stop-color="#13233F" stop-opacity="0"/></radialGradient>`;

// ---------------------------------------------------------------- the official card (channel font: brand/fonts/Graphic_School_Regular.ttf, embedded)
function lawCard() {
  const W = 1920, H = 1080, cx = 960;
  const font = fs.readFileSync(path.join(__dirname, '..', '..', 'brand', 'fonts', 'Graphic_School_Regular.ttf')).toString('base64');
  let rays = '';
  for (let i = 0; i < 24; i++) { const a0 = i / 24 * Math.PI * 2, a1 = (i + .5) / 24 * Math.PI * 2, R = 1500;
    rays += `<path d="M${cx},520 L${(cx + Math.cos(a0) * R).toFixed(0)},${(520 + Math.sin(a0) * R).toFixed(0)} L${(cx + Math.cos(a1) * R).toFixed(0)},${(520 + Math.sin(a1) * R).toFixed(0)}Z"/>`; }
  const X0 = 330, X1 = 1590, Y0 = 200, Y1 = 830;
  const wave = (y, d) => { let p = ''; for (let x = X0; x <= X1; x += 70) p += ` Q${x + 35},${y + d * ((x / 70) % 2 ? 7 : -7)} ${Math.min(x + 70, X1)},${y}`; return p; };
  const rod = x => `<g><rect x="${x - 34}" y="${Y0 - 40}" width="68" height="${Y1 - Y0 + 80}" rx="30" fill="url(#law_rod)" ${o(4)}/>
    <path d="M${x - 14},${Y0 - 20} V${Y1 + 20}" stroke="#E7B987" stroke-width="7" stroke-linecap="round" opacity=".7"/>
    ${[Y0 - 52, Y1 + 52].map(y => `<ellipse cx="${x}" cy="${y}" rx="30" ry="20" fill="url(#law_gold)" ${o(3.5)}/><ellipse cx="${x - 8}" cy="${y - 6}" rx="9" ry="5" fill="#FFF3B0" opacity=".8"/>`).join('')}</g>`;
  const title = 'قانون الشاحن الظالم', rule = 'كل ما الموبايل يتشحن… إنت بتفضى';
  const T = (txt, y, size, fill, sw, cls = '') => `<text x="${cx}" y="${y}" text-anchor="middle" font-family="GS" font-size="${size}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke"${cls}>${RTL(txt)}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <style>@font-face{font-family:GS;src:url(data:font/ttf;base64,${font}) format('truetype')}</style>
  <radialGradient id="law_bg" cx="50%" cy="48%" r="70%"><stop offset="0" stop-color="#3B5A9A"/><stop offset="1" stop-color="#16213F"/></radialGradient>
  <radialGradient id="law_glow" cx="50%" cy="48%" r="45%"><stop offset="0" stop-color="#FFE9A8" stop-opacity=".55"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></radialGradient>
  <linearGradient id="law_paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6DC"/><stop offset="1" stop-color="#F2DDA9"/></linearGradient>
  <linearGradient id="law_shade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#B07A3E" stop-opacity=".45"/><stop offset=".07" stop-color="#B07A3E" stop-opacity="0"/><stop offset=".93" stop-color="#B07A3E" stop-opacity="0"/><stop offset="1" stop-color="#B07A3E" stop-opacity=".45"/></linearGradient>
  <linearGradient id="law_rod" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C98A52"/><stop offset=".45" stop-color="#9A5A2E"/><stop offset="1" stop-color="#6B3A1E"/></linearGradient>
  <linearGradient id="law_red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8C6B"/><stop offset=".55" stop-color="#FF5A45"/><stop offset="1" stop-color="#F0402F"/></linearGradient>
  <linearGradient id="law_gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE07A"/><stop offset=".55" stop-color="#E0A93A"/><stop offset="1" stop-color="#B9832A"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="url(#law_bg)"/>
<g fill="#FFFFFF" opacity=".06">${rays}</g>
<rect width="${W}" height="${H}" fill="url(#law_glow)"/>
<g id="law_frame">
  <path d="M${X0 + 16},${Y0 + 26}${wave(Y0 + 26, 1)} V${Y1 + 26}${wave(Y1 + 26, -1).replace(/Q/g, 'Q')} Z" fill="#000" opacity=".3" transform="translate(${0},0)"/>
  <path d="M${X0},${Y0}${wave(Y0, 1)} L${X1},${Y1}${(() => { let p = ''; for (let x = X1; x > X0; x -= 70) p += ` Q${x - 35},${Y1 + ((x / 70) % 2 ? 7 : -7)} ${Math.max(x - 70, X0)},${Y1}`; return p; })()} Z" fill="url(#law_paper)" ${o(4)}/>
  <rect x="${X0}" y="${Y0 - 10}" width="${X1 - X0}" height="${Y1 - Y0 + 20}" fill="url(#law_shade)"/>
  <rect x="${X0 + 70}" y="${Y0 + 40}" width="${X1 - X0 - 140}" height="${Y1 - Y0 - 80}" rx="18" fill="none" stroke="#B5552C" stroke-width="4"/>
  <rect x="${X0 + 84}" y="${Y0 + 54}" width="${X1 - X0 - 168}" height="${Y1 - Y0 - 108}" rx="12" fill="none" stroke="#D9A066" stroke-width="2" stroke-dasharray="1 9" stroke-linecap="round"/>
</g>
<g id="law_rodL">${rod(X0)}</g><g id="law_rodR">${rod(X1)}</g>
<g id="law_emblem" transform="translate(${cx},300)">
  ${[-1, 1].map(sd => Array.from({ length: 5 }, (_, i) => { const a = (-35 + i * 30) * Math.PI / 180, x = sd * (70 + Math.cos(a) * 12) , y = Math.sin(a) * 40; return `<ellipse cx="${(sd * (58 + i * 4)).toFixed(0)}" cy="${(-30 + i * 16).toFixed(0)}" rx="18" ry="8" transform="rotate(${sd * (-40 + i * 22)} ${(sd * (58 + i * 4)).toFixed(0)} ${(-30 + i * 16).toFixed(0)})" fill="#7FB04A" ${o(2.4)}/>`; }).join('')).join('')}
  <circle r="54" fill="#2F5D8C" ${o(4)}/><circle r="43" fill="#3E74AE" stroke="#9CC8FF" stroke-width="3"/>
  <path d="M9,-36 L-19,6 L-3,6 L-11,38 L20,-8 L4,-8Z" fill="#FFE14D" ${o(3)}/>
  <path d="M-30,-28 q12,-14 30,-17" stroke="#BFE0FF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/>
</g>
<g id="law_title">${T(title, 498, 118, 'url(#law_red)', 11)}
  <path d="M640,548 Q800,532 960,548 T1280,548" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  <path d="M960,536 l12,12 -12,12 -12,-12Z" fill="#E0A93A" ${o(2.4)}/></g>
<g id="law_rule">${T(rule, 660, 64, '#3A2418', 0)}</g>
<g id="law_seal" transform="translate(${cx},826)">
  <path d="M-20,30 L-40,104 L-16,88 L-2,112 L4,36Z M20,30 L40,104 L16,88 L2,112 L-4,36Z" fill="#C8372D" ${o(3)}/>
  <path d="M0,-62 ${Array.from({ length: 22 }, (_, i) => { const a = (i + .5) / 22 * Math.PI * 2, r = i % 2 ? 62 : 55; return `L${(Math.sin(a) * r).toFixed(1)},${(-Math.cos(a) * r).toFixed(1)}`; }).join(' ')}Z" fill="#D8342C" ${o(3.5)}/>
  <circle r="40" fill="#B92A22" stroke="#7E1A14" stroke-width="3"/>
  <path d="M6,-25 L-13,4 L-2,4 L-8,25 L13,-6 L2,-6Z" fill="#F7B6AE" stroke="#7E1A14" stroke-width="2.4"/>
  <path d="M-34,-24 q12,-14 28,-17" stroke="#F07E74" stroke-width="5" fill="none" stroke-linecap="round"/>
</g>
</svg>
`;
}

module.exports = { battery, phoneFront, phoneDefs, chargerPlug, chargerBrick, cablePath, levelCol, lawCard, INK };

if (require.main === module) {
  const root = path.join(__dirname, '..', '..');
  const svg = (w, h, defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>${defs}</defs>${body}</svg>\n`;
  fs.writeFileSync(path.join(root, 'props', 'prop_battery.svg'), svg(240, 120, '', battery(116, 60, 80, 3)));
  fs.writeFileSync(path.join(root, 'props', 'prop_phone_charging.svg'), svg(300, 620, phoneDefs('ph'), phoneFront(150, 260, 60, 1.6)));
  fs.writeFileSync(path.join(root, 'locations', 'scene_charger_law.svg'), lawCard());
  // review sheet
  const W = 1500, H = 760;
  let b = `<rect width="${W}" height="${H}" fill="#FBEBD0"/><text x="${W / 2}" y="54" text-anchor="middle" font-family="${FONT}" font-size="36" font-weight="bold" fill="#3A2418">${RTL('أغراض الجزء 2: القانون العلمي')}</text>`;
  const card = (x, y, w, h, lbl) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#F6DDB6"/><text x="${x + w / 2}" y="${y + h - 22}" text-anchor="middle" font-family="${FONT}" font-size="22" fill="#5A3A28">${RTL(lbl)}</text>`;
  [[20, 'موبايل بيشحن (أوله)'], [60, 'بيشحن (نصه)'], [100, 'اتشحن (آخره)']].forEach(([p, l], i) => { const x = 20 + i * 250; b += card(x, 80, 236, 660, l) + phoneFront(x + 118, 330, p, 1.45, { id: 'pp' + p, cableLen: .5 }); });
  b += card(780, 80, 340, 660, 'بطارية فوق الراس (بتنزل)');
  [80, 30, 3].forEach((p, i) => { b += battery(950, 200 + i * 150, p, 2.6); });
  b += card(1140, 80, 340, 660, 'سلك الشاحن');
  b += cablePath('M1236,598 C1200,560 1220,470 1280,420 S1360,330 1330,250', 1.6) + chargerPlug(1330, 250, -70, 3.4) + chargerBrick(1290, 640, 3);
  fs.writeFileSync(path.join(root, 'props', 'props_sec2_sheet.svg'), svg(W, H, phoneDefs('pp20') + phoneDefs('pp60') + phoneDefs('pp100'), b));
  console.log('wrote prop_battery, prop_phone_charging, props_sec2_sheet, scene_charger_law');
}
