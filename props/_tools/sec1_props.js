// Episode 1, section 1: things that were missing (approved 2026-12-18).
//   alarmClock(x, y, s, h, m) : twin-bell alarm clock, origin = bottom centre (stands on the falafel's nightstand, top y=680)
//   scene_video_dog           : the sad video the ice watches (dog waiting for its owner at the station), 1920x1080
// Outputs: props/prop_alarm_clock_10.svg · locations/scene_video_dog.svg · locations/loc_bedroom_falafel_night_clock.svg
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const INK = '#2A1810';
const o = (w = 3) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const WOB = `<filter id="wob" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>`;

// ------------------------------------------------------------------ alarm clock
function alarmClock(x, y, s = 1, h = 10, m = 0) {
  const R = 30, cy = -44;
  const ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180;
  const ticks = Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180, r0 = i % 3 ? 22 : 19; return `<path d="M${(Math.sin(a) * r0).toFixed(1)},${(cy - Math.cos(a) * r0).toFixed(1)} L${(Math.sin(a) * 25).toFixed(1)},${(cy - Math.cos(a) * 25).toFixed(1)}" stroke="${INK}" stroke-width="${i % 3 ? 1.6 : 2.6}" stroke-linecap="round"/>`; }).join('');
  return `<g transform="translate(${x},${y}) scale(${s})">
  <path d="M-20,-14 L-28,0 M20,-14 L28,0" ${o(4)}/>
  <path d="M-30,${cy - 26} a15,15 0 0,1 22,-16 Z" fill="#E8B04A" ${o(2.6)}/><path d="M30,${cy - 26} a15,15 0 0,0 -22,-16 Z" fill="#E8B04A" ${o(2.6)}/>
  <path d="M-16,${cy - 30} L-20,${cy - 36} M16,${cy - 30} L20,${cy - 36}" ${o(3)}/><path d="M0,${cy - 30} V${cy - 40} M-5,${cy - 40} H5" ${o(3)}/>
  <circle cx="0" cy="${cy}" r="${R}" fill="#D9534A" ${o(3)}/>
  <path d="M-22,${cy - 18} A28,28 0 0,1 4,${cy - 29}" fill="none" stroke="#F08A7E" stroke-width="3" stroke-linecap="round"/>
  <circle cx="0" cy="${cy}" r="24" fill="#FFF8EC" ${o(2.2)}/>${ticks}
  <path d="M0,${cy} L${(Math.sin(ha) * 12).toFixed(1)},${(cy - Math.cos(ha) * 12).toFixed(1)}" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>
  <path d="M0,${cy} L${(Math.sin(ma) * 18).toFixed(1)},${(cy - Math.cos(ma) * 18).toFixed(1)}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
  <circle cx="0" cy="${cy}" r="2.6" fill="${INK}"/></g>`;
}

// ------------------------------------------------------------------ sad dog at the station (video content)
function dog(x, y, s = 1) {
  // sitting dog, 3/4 view looking to the right (toward the tracks); origin = between the front paws on the ground
  return `<g transform="translate(${x},${y}) scale(${s})">
  <ellipse cx="-10" cy="4" rx="70" ry="10" fill="${INK}" opacity=".18"/>
  <path d="M-58,-10 Q-96,-6 -92,-36 Q-90,-50 -78,-46" fill="none" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M-58,-10 Q-96,-6 -92,-36 Q-90,-50 -78,-46" fill="none" stroke="#D9A86A" stroke-width="10" stroke-linecap="round"/>
  <path d="M-62,0 Q-74,-60 -30,-92 Q4,-112 24,-84 Q36,-60 30,0 Z" fill="#E7B97A" ${o()}/>
  <path d="M-56,0 Q-66,-34 -40,-40 Q-14,-42 -18,0 Z" fill="#D9A86A" ${o(2.6)}/>
  <path d="M-4,-70 Q10,-52 8,0" fill="none" ${o(2.6)}/>
  <path d="M-4,0 L-4,-30 M14,0 L16,-30" ${o(2.6)}/><ellipse cx="2" cy="0" rx="11" ry="6" fill="#F4D3A3" ${o(2.4)}/><ellipse cx="22" cy="0" rx="11" ry="6" fill="#F4D3A3" ${o(2.4)}/>
  <path d="M-30,-60 Q-6,-42 22,-58" fill="none" stroke="#C0392B" stroke-width="7" stroke-linecap="round"/><path d="M-30,-60 Q-6,-42 22,-58" fill="none" ${o(1.6)}/>
  <circle cx="2" cy="-46" r="6" fill="#F2C94C" ${o(2)}/>
  <g transform="translate(14,-118)">
    <path d="M-36,-6 Q-38,-50 0,-54 Q40,-54 40,-12 Q40,22 4,26 Q-34,26 -36,-6Z" fill="#E7B97A" ${o()}/>
    <path d="M14,6 Q40,0 56,10 Q62,24 44,30 Q20,32 10,22Z" fill="#F4D3A3" ${o(2.6)}/>
    <ellipse cx="54" cy="10" rx="8" ry="6" fill="${INK}"/><circle cx="52" cy="8" r="2" fill="#fff" opacity=".7"/>
    <path d="M38,25 Q45,20 52,25" fill="none" ${o(2.2)}/>
    <path d="M-30,-40 Q-60,-34 -58,6 Q-56,22 -44,16 Q-34,-6 -22,-30Z" fill="#B9834A" ${o(2.6)}/>
    <path d="M20,-46 Q34,-62 44,-40 Q46,-26 36,-22Z" fill="#B9834A" ${o(2.4)}/>
    <ellipse cx="18" cy="-12" rx="9" ry="11" fill="#fff" ${o(2)}/><circle cx="21" cy="-9" r="6" fill="${INK}"/><circle cx="23" cy="-12" r="2.2" fill="#fff"/><circle cx="19" cy="-6" r="1" fill="#fff"/>
    <path d="M4,-27 Q16,-30 30,-38" fill="none" ${o(2.6)}/>
    <path d="M14,0 Q16,6 14,10" fill="none" stroke="#9FD8F2" stroke-width="3" stroke-linecap="round"/>
  </g></g>`;
}
function sceneVideoDog() {
  const leaves = [[420, 300, 20], [760, 210, -30], [1180, 360, 50], [1500, 250, 10], [980, 500, -60]].map(([x, y, r]) =>
    `<path transform="translate(${x},${y}) rotate(${r})" d="M0,-10 Q9,0 0,10 Q-9,0 0,-10Z" fill="#D9823B" ${o(1.6)}/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080"><defs>${WOB}
  <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6B5B9A"/><stop offset=".55" stop-color="#D98A7A"/><stop offset="1" stop-color="#F3C08A"/></linearGradient>
  <radialGradient id="dvig" cx="50%" cy="50%" r="75%"><stop offset=".6" stop-color="#2A1810" stop-opacity="0"/><stop offset="1" stop-color="#2A1810" stop-opacity=".45"/></radialGradient></defs>
  <g filter="url(#wob)">
  <rect width="1920" height="1080" fill="url(#dusk)"/>
  <circle cx="1460" cy="560" r="110" fill="#FBE0A0" opacity=".85"/>
  <path d="M0,620 L140,560 L260,600 L420,540 L560,590 L760,530 L980,590 L1180,540 L1400,600 L1620,550 L1920,600 V700 H0Z" fill="#8A6F9C" opacity=".7"/>
  <!-- the train leaving, far right -->
  <g transform="translate(1540,614)"><rect x="0" y="0" width="300" height="70" rx="14" fill="#5E6E9E" ${o()}/><rect x="16" y="14" width="40" height="26" rx="4" fill="#FBE0A0" ${o(2)}/><rect x="70" y="14" width="40" height="26" rx="4" fill="#FBE0A0" ${o(2)}/><rect x="124" y="14" width="40" height="26" rx="4" fill="#FBE0A0" ${o(2)}/><rect x="178" y="14" width="40" height="26" rx="4" fill="#FBE0A0" ${o(2)}/></g>
  <!-- tracks -->
  <rect x="0" y="680" width="1920" height="60" fill="#6E5A52"/><path d="M0,690 H1920 M0,726 H1920" ${o(4)}/>
  ${Array.from({ length: 24 }, (_, i) => `<rect x="${i * 84}" y="684" width="16" height="50" fill="#4A3A34"/>`).join('')}
  <!-- platform -->
  <path d="M0,740 H1920 V1080 H0Z" fill="#B8A79A" ${o()}/><rect x="0" y="740" width="1920" height="22" fill="#F2C94C" ${o()}/>
  ${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 170 + 60},762 L${i * 170 - 40},1080" class="t" stroke="${INK}" stroke-width="2" opacity=".25"/>`).join('')}
  <!-- pillar with clock + station sign -->
  <rect x="300" y="180" width="44" height="560" fill="#8C6F5E" ${o()}/><circle cx="322" cy="250" r="52" fill="#FFF8EC" ${o()}/><path d="M322,250 V214 M322,250 L346,262" ${o(4)}/>
  <rect x="420" y="380" width="300" height="90" rx="10" fill="#2E5E8C" ${o()}/><text x="570" y="440" font-family="Segoe UI,Tahoma,sans-serif" font-weight="800" font-size="46" text-anchor="middle" fill="#fff">&#x202B;المحطة&#x202C;</text>
  <path d="M470,380 V300 M670,380 V300" ${o(3)}/>
  <!-- bench -->
  <g transform="translate(1180,880)"><rect x="-150" y="-60" width="300" height="20" rx="6" fill="#A0643C" ${o()}/><rect x="-150" y="-110" width="300" height="18" rx="6" fill="#A0643C" ${o()}/><path d="M-130,-40 V0 M130,-40 V0 M-130,-92 V-60 M130,-92 V-60" ${o(5)}/></g>
  ${leaves}
  ${dog(820, 930, 2.3)}
  </g>
  <rect width="1920" height="1080" fill="url(#dvig)"/>
  </svg>`;
}

// ------------------------------------------------------------------ write
const draftP = path.join(ROOT, 'props'), draftL = path.join(ROOT, 'locations');
module.exports = { alarmClock, dog, sceneVideoDog };
if (require.main === module) {
fs.mkdirSync(draftP, { recursive: true }); fs.mkdirSync(draftL, { recursive: true });
fs.writeFileSync(path.join(draftP, 'prop_alarm_clock_10.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-80 -130 160 150" width="480" height="450"><defs>${WOB}</defs><rect x="-80" y="-130" width="160" height="150" fill="#FBEBD0"/><g filter="url(#wob)">${alarmClock(0, 0, 1)}</g></svg>`);
fs.writeFileSync(path.join(draftL, 'scene_video_dog.svg'), sceneVideoDog());
// falafel's night bedroom with the clock on the nightstand (top y=680, x 330..500), for checking scale/placement
const bed = fs.readFileSync(path.join(ROOT, 'locations', 'loc_bedroom_falafel_night.svg'), 'utf8');
fs.writeFileSync(path.join(draftL, 'loc_bedroom_falafel_night_clock.svg'), bed.replace(/<\/svg>\s*$/, `<g filter="url(#wob)">${alarmClock(378, 681, 1.25)}</g></svg>`));
console.log('ok');
}
