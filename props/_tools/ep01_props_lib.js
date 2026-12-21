// Episode 1 hand props, drawn in RIG UNITS (a hand is a circle of r≈5), origin noted per prop.
// Used inside the pose sheets (so the hand really holds them) and exported big by props_ep01.js.
const INK = '#2A1810';
const o = (w = 1.6) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;

const P = {
  // Egyptian tea glass, origin = bottom centre, ~12 wide x 17 tall
  teaGlass: (x, y, r = 0, full = 1) => `<g transform="translate(${x},${y}) rotate(${r})">
    <path d="M-6,-17 L6,-17 L4.6,0 L-4.6,0Z" fill="#FFF7EA" fill-opacity=".55" ${o(1.5)}/>
    <path d="M${-6 + 1.4 * (1 - full) + .2},${-17 + 15 * (1 - full) + 1.5} L${6 - 1.4 * (1 - full) - .2},${-17 + 15 * (1 - full) + 1.5} L4.3,-.6 L-4.3,-.6Z" fill="#B5652A" opacity=".9"/>
    <path d="M-6.4,-17 H6.4" fill="none" stroke="#E0B23B" stroke-width="2"/><path d="M-3.6,-14 V-4" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".8"/></g>`,
  // salt shaker, origin = its centre, pointing up (rotate 180 to pour)
  saltShaker: (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})">
    <path d="M-5,-3 Q-5,-9 0,-9 Q5,-9 5,-3 L5,8 Q5,10 3,10 L-3,10 Q-5,10 -5,8Z" fill="#FFFFFF" ${o(1.5)}/>
    <path d="M-5,-4 Q-5,-11 0,-11 Q5,-11 5,-4Z" fill="#BFC6C8" ${o(1.4)}/>
    <g fill="${INK}"><circle cx="-2" cy="-8" r=".7"/><circle cx="2" cy="-8" r=".7"/><circle cx="0" cy="-6" r=".7"/></g>
    <path d="M-3,1 H3 M-3,4 H2" stroke="#9FB6C0" stroke-width="1.2" stroke-linecap="round"/></g>`,
  // falling salt from (x,y) down by len
  saltFall: (x, y, len = 16, dx = 0) => { let g = ''; for (let i = 0; i < 7; i++) { const t = i / 6; g += `<circle cx="${x + dx * t + ((i % 2) ? 1.6 : -1.4)}" cy="${y + len * t}" r=".9" fill="#FFFFFF" stroke="${INK}" stroke-width=".5"/>`; } return g; },
  // key ring with two keys + pink heart tag, origin = ring top (where the hand grips)
  keys: (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})">
    <circle cx="0" cy="5" r="5" fill="none" ${o(1.6)}/><circle cx="0" cy="5" r="5" fill="none" stroke="#C9CDD3" stroke-width="1"/>
    <g transform="rotate(18 0 9)"><path d="M-2,9 h4 v13 l2,1 v2 l-2,0 v2 h-4Z" fill="#E0B23B" ${o(1.2)}/><circle cx="0" cy="12" r="3.4" fill="#E0B23B" ${o(1.2)}/><circle cx="0" cy="12" r="1.1" fill="#fff"/></g>
    <g transform="rotate(-22 0 9)"><path d="M-1.8,9 h3.6 v11 l2,1 v2 h-2 v2 h-3.6Z" fill="#BFC6C8" ${o(1.2)}/><rect x="-3.6" y="8" width="7.2" height="6" rx="2" fill="#BFC6C8" ${o(1.2)}/></g>
    <path d="M3,9 q8,2 9,9" fill="none" stroke="#C9CDD3" stroke-width="1.2"/><path d="M12,18 q-3,-4 0,-5 q3,1 0,5Z" transform="translate(0,2) scale(1.2) translate(-2,-3)" fill="#FF7EA8" ${o(1)}/></g>`,
  // pickle, origin = centre, length ~22, bite at the top end
  pickle: (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})">
    <path d="M0,-11 Q-3.6,-12 -4.4,-8 Q-6,0 -4,8 Q-2,12 1,11 Q4.6,9 4.6,2 Q4.8,-6 3,-9 Q2.6,-10.5 1.6,-10.2 Q1,-12 0,-11Z" fill="#7FA83E" ${o(1.4)}/>
    <path d="M-2,-11.4 q1,1.6 2.4,0 q1,1.6 2.2,.4" fill="none" ${o(1)}/>
    <g fill="#5E8A2C"><circle cx="-2" cy="-3" r=".9"/><circle cx="1.6" cy="1" r=".9"/><circle cx="-1.6" cy="5" r=".9"/><circle cx="2" cy="-5" r=".8"/></g>
    <path d="M-2.6,-6 Q-3.4,0 -2.2,6" fill="none" stroke="#B5D879" stroke-width="1.2" stroke-linecap="round"/></g>`,
  // slice of roumi cheese (yellowish triangle), origin = point held
  cheese: (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})">
    <path d="M0,0 L16,-6 L15,4 Z" fill="#F2D06B" ${o(1.4)}/><path d="M16,-6 L15,4 L13,4.6 L14,-5.4Z" fill="#E0B23B"/>
    <g fill="#E0B23B"><circle cx="8" cy="-1.6" r="1.3"/><circle cx="12" cy="0" r="1"/></g></g>`,
  // bowl of ful (fava beans), origin = bowl bottom centre, ~30 wide
  fulBowl: (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})">
    <path d="M-15,-8 Q-15,0 0,0 Q15,0 15,-8Z" fill="#E88E5A" ${o(1.6)}/>
    <ellipse cx="0" cy="-8" rx="15" ry="3.6" fill="#8A5A2B" ${o(1.4)}/>
    <g fill="#A8692E" stroke="${INK}" stroke-width=".7"><ellipse cx="-7" cy="-8.6" rx="2.4" ry="1.5"/><ellipse cx="-1" cy="-9.4" rx="2.4" ry="1.5"/><ellipse cx="5" cy="-8.4" rx="2.4" ry="1.5"/><ellipse cx="9" cy="-7.8" rx="2" ry="1.3"/></g>
    <path d="M-9,-7 q5,-2 9,0 q4,2 8,-1" fill="none" stroke="#F2C94C" stroke-width="1.3" stroke-linecap="round"/>
    <g fill="#5FA346"><circle cx="-4" cy="-10" r=".9"/><circle cx="3" cy="-10.6" r=".8"/><circle cx="7" cy="-9.6" r=".8"/></g>
    <path d="M-10,-4 Q-6,-2 -2,-3" fill="none" stroke="#F6B98E" stroke-width="1.4" stroke-linecap="round"/></g>`,
  // spoon, origin = bowl of the spoon
  spoon: (x, y, r = 0, food = true) => `<g transform="translate(${x},${y}) rotate(${r})">
    <path d="M0,4 L0,22" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/><path d="M0,4 L0,22" stroke="#C9CDD3" stroke-width="1.8" stroke-linecap="round"/>
    <ellipse cx="0" cy="0" rx="3.4" ry="4.6" fill="#C9CDD3" ${o(1.3)}/>${food ? `<ellipse cx="0" cy="-.6" rx="2.2" ry="1.6" fill="#A8692E"/>` : ''}</g>`,
  // flat plate, origin = centre
  plate: (x, y, w = 30) => `<g transform="translate(${x},${y})"><ellipse cx="0" cy="0" rx="${w / 2}" ry="${w / 8}" fill="#FFFFFF" ${o(1.5)}/><ellipse cx="0" cy="-.5" rx="${w / 3}" ry="${w / 14}" fill="none" stroke="#9FB6C0" stroke-width="1"/></g>`,
  // small pot lid with knob, origin = knob (gripped)
  potLid: (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M-16,9 Q-16,1 0,1 Q16,1 16,9Z" fill="#6B93BB" ${o(1.5)}/><rect x="-4" y="-3" width="8" height="5" rx="2" fill="#2A2A30" ${o(1.2)}/><path d="M-11,6 Q-6,3 0,3" fill="none" stroke="#A9C6E3" stroke-width="1.3" stroke-linecap="round"/></g>`,
  // light switch plate, origin = centre (on the wall)
  lightSwitch: (x, y, on = false) => `<g transform="translate(${x},${y})"><rect x="-7" y="-10" width="14" height="20" rx="2.5" fill="#F4F1E8" ${o(1.5)}/><rect x="-2.6" y="${on ? -6 : 0}" width="5.2" height="6" rx="1.2" fill="#BFC6C8" ${o(1.1)}/></g>`,
  // phone held, screen facing the holder (we see the back), origin = centre
  phoneBack: (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="-7" y="-12" width="14" height="24" rx="3" fill="#3A3A44" ${o(1.5)}/><circle cx="-3" cy="-8" r="1.5" fill="#1d1d24" stroke="#6E6E7E" stroke-width=".8"/><path d="M-6,-11 Q-7,-14 -8,-16 M0,-12 V-16 M6,-11 Q7,-14 8,-16" stroke="#9CC8FF" stroke-width="1" opacity=".7"/></g>`,
  // blanket for lying on the couch (spans x0..x1, top y0 to y1)
  blanket: (x0, x1, y0, y1, col = '#E08A8A') => `<path d="M${x0},${y0 + 6} Q${x0 + 4},${y0} ${x0 + 14},${y0 + 1} Q${(x0 + x1) / 2},${y0 - 4} ${x1 - 6},${y0 + 4} Q${x1 + 4},${(y0 + y1) / 2} ${x1},${y1} L${x0 + 2},${y1} Q${x0 - 4},${(y0 + y1) / 2} ${x0},${y0 + 6}Z" fill="${col}" ${o(1.8)}/>
    <path d="M${x0 + 6},${y0 + 12} Q${(x0 + x1) / 2},${y0 + 6} ${x1 - 4},${y0 + 14}" fill="none" stroke="#F3B3B3" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M${x0 + 30},${y0 + 3} V${y1 - 1} M${x0 + 70},${y0 + 1} V${y1 - 1} M${x0 + 110},${y0 + 2} V${y1 - 1}" fill="none" stroke="#C86E6E" stroke-width="1.3" stroke-dasharray="3 4"/>`,
  // cobweb (behind the head), origin = corner
  cobweb: (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})" fill="none" stroke="#FFFFFF" stroke-width="1.1" stroke-linecap="round" opacity=".95">
    <path d="M0,0 L34,4 M0,0 L28,22 M0,0 L8,34 M0,0 L20,32"/>
    <path d="M8,1 Q9,6 7,6 Q5,7 2,8 M16,2 Q17,10 13,12 Q10,15 4,16 M25,3 Q25,15 20,18 Q15,24 6,25 M32,4 Q31,20 26,22 Q20,30 8,33"/>
    <circle cx="22" cy="20" r="2" fill="${INK}" stroke="none"/><path d="M22,20 l-3,-2 M22,20 l3,-2 M22,20 l-3,2 M22,20 l3,2 M22,18 V10" stroke="${INK}" stroke-width=".7"/></g>`,
};
// tea spray droplets coming out of a mouth at (x,y) toward +x
P.teaSpray = (x, y) => `<g><path d="M${x + 2},${y} q16,-10 34,-6 q-14,2 -34,8Z" fill="#C8823A" opacity=".55"/>
  ${[[14, -6, 2.2], [22, -9, 1.8], [30, -4, 2.4], [38, -8, 1.6], [26, 2, 1.8], [36, 3, 1.4], [44, -2, 1.6], [18, 4, 1.4]].map(([dx, dy, r]) => `<circle cx="${x + dx}" cy="${y + dy}" r="${r}" fill="#C8823A" stroke="${INK}" stroke-width=".7"/>`).join('')}
  <path d="M${x + 8},${y - 12} l6,-5 M${x + 12},${y + 8} l7,4" stroke="${INK}" stroke-width="1.4" stroke-linecap="round"/></g>`;
P.sparkles = (pts) => pts.map(([x, y, s]) => `<path transform="translate(${x},${y}) scale(${s})" d="M0,-6 Q1,-1 6,0 Q1,1 0,6 Q-1,1 -6,0 Q-1,-1 0,-6Z" fill="#FFD23F" stroke="${INK}" stroke-width=".9"/>`).join('');
module.exports = { P, INK };
