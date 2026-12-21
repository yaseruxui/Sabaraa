// Bedroom backgrounds (egg room + falafel room), day + night, same style as loc_living_room.svg.
// Output: locations/loc_bedroom_<room>[_night].svg   (approved 2026-12-18)
// Fixed anchors used by the storyboard / animation:
//   mattress top   : y = 640, x 566..1366 (centre 966)  -> lying poses (bed stripped) put their back here
//   pillow         : x 566..730
//   nightstand top : y = 680, x 330..500               -> alarm clock / phone go here
//   doorway        : x 1570..1830, floor y = 824
const fs = require('fs'), path = require('path');
const out = path.join(__dirname, '..');

const ROOMS = {
  egg: {
    wall: '#CFE6EE', wall2: '#BBDAE6', curtain: '#F2A7B5', curtainD: '#D9879A', rug: '#6EC3E8', rugD: '#4A9CC4',
    wood: '#B9774A', woodD: '#8E5530', sheet: '#E3F1F7',
    pattern: `<path d="M20,40 q4,-12 16,-9 q6,-9 16,-2 q10,0 9,10 q-1,8 -10,8 h-26 q-9,0 -5,-7Z" fill="#BBDAE6"/><circle cx="72" cy="78" r="3" fill="#BBDAE6"/>`,
    // framed picture: a hen + sun
    picture: `<rect x="700" y="230" width="250" height="190" rx="6" fill="#E8C99A" class="o"/><rect x="718" y="248" width="214" height="154" fill="#FFF6E2" class="o" stroke-width="2"/>
      <circle cx="890" cy="285" r="20" fill="#F2B84B"/><path d="M718,370 q100,-30 214,0 V402 H718Z" fill="#9DB27C"/>
      <path d="M780,370 q-6,-40 28,-46 q8,-22 26,-12 q12,6 4,20 q26,10 18,38Z" fill="#FFFFFF" class="o" stroke-width="2"/><path d="M832,312 l10,4 -10,4" fill="#F08A3A"/><circle cx="826" cy="316" r="2.4" fill="#2A1810"/><path d="M820,300 q4,-10 10,-4 q4,-8 8,0" fill="#D8342C"/>`,
  },
  falafel: {
    wall: '#F1D9A0', wall2: '#E6C47E', curtain: '#7F8E5C', curtainD: '#5A6840', rug: '#C8674F', rugD: '#A9483F',
    wood: '#A8643A', woodD: '#7E4524', sheet: '#C9B8E8',
    pattern: `<rect x="0" y="0" width="14" height="90" fill="#E9CB8C"/><rect x="45" y="0" width="5" height="90" fill="#E9CB8C"/>`,
    // poster: a big pita sandwich
    picture: `<rect x="700" y="220" width="250" height="210" rx="4" fill="#FFF3DC" class="o"/><path class="t" d="M714,234 h222 v182 h-222Z"/>
      <path d="M745,360 q80,-120 160,0Z" fill="#E8B873" class="o" stroke-width="2.5"/><g fill="#9C5A2C" class="o" stroke-width="2"><circle cx="795" cy="340" r="16"/><circle cx="830" cy="330" r="17"/><circle cx="862" cy="342" r="15"/></g>
      <path d="M770,352 q20,-10 40,0 q20,-10 40,0 q20,-10 40,0" stroke="#6E9A3A" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M745,360 h160" class="l" stroke-width="2.5"/>
      <text x="825" y="408" font-family="Segoe UI,Tahoma,sans-serif" font-size="26" font-weight="800" text-anchor="middle" fill="#B8322A">&#x202B;فلافل&#x202C;</text>`,
  },
};

const DEFS = (r, night) => `<defs>
  <filter id="wob" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.16  0 0 0 0 0.09  0 0 0 0 0.06  0 0 0 0.07 0"/></filter>
  <radialGradient id="vig" cx="50%" cy="48%" r="75%"><stop offset="60%" stop-color="#2A1810" stop-opacity="0"/><stop offset="100%" stop-color="#2A1810" stop-opacity="${night ? .45 : .28}"/></radialGradient>
  <style>
    .o{stroke:#2A1810;stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
    .l{fill:none;stroke:#2A1810;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
    .t{fill:none;stroke:#2A1810;stroke-width:1.8;stroke-linecap:round;opacity:.35}
    .s{fill:#2A1810;opacity:.16}
  </style>
  <pattern id="wp" width="90" height="90" patternUnits="userSpaceOnUse"><rect width="90" height="90" fill="${r.wall}"/>${r.pattern}</pattern>
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">${night
    ? '<stop offset="0" stop-color="#1B2152"/><stop offset="1" stop-color="#3B4486"/>'
    : '<stop offset="0" stop-color="#BFE2EA"/><stop offset="1" stop-color="#FBEFD3"/>'}</linearGradient>
  <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night ? '#AFC6FF' : '#FFF6DC'}" stop-opacity="${night ? .28 : .5}"/><stop offset="1" stop-color="${night ? '#AFC6FF' : '#FFF6DC'}" stop-opacity="0"/></linearGradient>
  <radialGradient id="hall" cx="50%" cy="60%" r="70%"><stop offset="0" stop-color="#FFE3A3"/><stop offset="1" stop-color="#E0A85A"/></radialGradient>
  <radialGradient id="lampG"><stop offset="0" stop-color="#FFE7A6" stop-opacity=".55"/><stop offset="1" stop-color="#FFE7A6" stop-opacity="0"/></radialGradient>
</defs>`;

function room(key, night) {
  const r = ROOMS[key];
  const sky0 = night
    ? `<circle cx="420" cy="250" r="38" fill="#FFF3C4"/><circle cx="436" cy="240" r="34" fill="#2A3270"/>
       <g fill="#FFF3C4"><circle cx="220" cy="230" r="3"/><circle cx="300" cy="300" r="2.4"/><circle cx="250" cy="420" r="2.6"/><circle cx="460" cy="380" r="2.2"/><circle cx="360" cy="210" r="2"/></g>
       <path d="M150,520 V470 h40 v-40 h50 v60 h40 v-80 h60 v50 h50 v-30 h60 V520Z" fill="#141A3E"/>
       <g fill="#FFD36B" opacity=".85"><rect x="200" y="450" width="10" height="12"/><rect x="300" y="430" width="10" height="12"/><rect x="420" y="470" width="10" height="12"/></g>`
    : `<circle cx="420" cy="250" r="40" fill="#FFE7A6" opacity=".9"/>
       <path d="M170,250 q20,-18 44,-6 q18,-16 40,0 q18,2 14,14 h-100Z" fill="#fff" opacity=".9"/>
       <path d="M150,520 V470 h40 v-40 h50 v60 h40 v-80 h60 v50 h50 v-30 h60 V520Z" fill="#B9CBC3"/>`;
  const sky = `<svg x="120" y="150" width="320" height="340" viewBox="150 170 360 350" preserveAspectRatio="none">${sky0}</svg>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
${DEFS(r, night)}
<g filter="url(#wob)">
  <!-- wall -->
  <rect width="1920" height="820" fill="url(#wp)"/>
  <rect width="1920" height="46" fill="${r.wood}" class="o"/><path class="t" d="M0,34 H1920"/>
  <!-- window (left) -->
  <rect x="120" y="150" width="320" height="340" fill="url(#sky)" class="o"/>
  ${sky}
  <rect x="120" y="150" width="320" height="340" fill="none" stroke="#FFF3DC" stroke-width="16"/>
  <path d="M280,150 V490 M120,320 H440" stroke="#FFF3DC" stroke-width="12"/>
  <rect x="120" y="150" width="320" height="340" class="l"/><rect x="102" y="488" width="356" height="24" rx="4" fill="#E8C99A" class="o"/>
  <path class="l" d="M64,128 H496" stroke-width="6"/><circle cx="62" cy="128" r="10" fill="${r.wood}" class="o"/><circle cx="498" cy="128" r="10" fill="${r.wood}" class="o"/>
  <path d="M70,130 h92 q-16,96 8,184 q-22,96 12,166 q-56,8 -112,0Z" fill="${r.curtain}" class="o"/>
  <path d="M490,130 h-92 q16,96 -8,184 q22,96 -12,166 q56,8 112,0Z" fill="${r.curtain}" class="o"/>
  <path class="t" d="M98,140 q-8,170 0,330 M462,140 q8,170 0,330" stroke="${r.curtainD}" opacity=".7"/>
  <!-- picture / poster above bed -->
  ${r.picture}
  <!-- small shelf with books + plant -->
  <rect x="1080" y="300" width="230" height="18" rx="4" fill="${r.wood}" class="o"/><path class="l" d="M1100,318 l14,20 M1290,318 l-14,20"/>
  <g class="o" stroke-width="2.5"><rect x="1096" y="230" width="22" height="70" fill="#C8674F"/><rect x="1120" y="240" width="20" height="60" fill="#6E9C9A"/><rect x="1142" y="226" width="24" height="74" fill="#F2B84B"/><rect x="1170" y="246" width="18" height="54" rx="2" fill="#9E3D3A" transform="rotate(12 1179 300)"/></g>
  <path d="M1250,300 v-30 q0,-6 6,-6 h28 q6,0 6,6 v30Z" fill="#C9963F" class="o"/><path d="M1270,264 q-30,-30 -10,-50 q14,20 10,50 q6,-36 30,-40 q4,26 -30,40Z" fill="#7F9862" class="o" stroke-width="2"/>
  <!-- door (right), open, hallway light behind -->
  <rect x="1550" y="236" width="300" height="590" fill="${r.wood}" class="o"/>
  <rect x="1570" y="256" width="260" height="568" fill="${night ? '#E9B866' : 'url(#hall)'}" class="o"/>
  <path d="M1570,824 L1700,824 L1830,824 L1830,256 Z" fill="#2A1810" opacity=".08"/>
  <path d="M1570,256 L1640,290 L1640,840 L1570,824Z" fill="${r.wood}" class="o"/><path d="M1580,290 l50,22 v120 l-50,-20Z M1580,470 l50,20 v300 l-50,-14Z" fill="none" class="t"/>
  <circle cx="1628" cy="560" r="8" fill="#F2C94C" class="o" stroke-width="2"/>
  
  <!-- baseboard + floor -->
  <rect x="0" y="790" width="1550" height="34" fill="${r.woodD}" class="o"/><rect x="1850" y="790" width="70" height="34" fill="${r.woodD}" class="o"/>
  <rect x="0" y="824" width="1920" height="256" fill="#C58A55"/>
  <path class="t" d="M0,868 H1920 M0,922 H1920 M0,990 H1920 M0,1062 H1920 M210,824 v44 M760,824 v44 M1340,824 v44 M480,868 v54 M1060,868 v54 M1650,868 v54 M120,922 v68 M820,922 v68 M1500,922 v68 M400,990 v72 M1180,990 v72"/>
  <!-- light beam from window -->
  <path d="M140,512 L430,512 L700,1080 L90,1080Z" fill="url(#beam)"/>
  <!-- rug -->
  <ellipse cx="980" cy="960" rx="520" ry="80" fill="${r.rugD}" class="o"/><ellipse cx="980" cy="960" rx="460" ry="60" fill="${r.rug}"/>
  <ellipse cx="980" cy="960" rx="400" ry="44" fill="none" stroke="#FFF3DC" stroke-width="4" stroke-dasharray="16 12" opacity=".7"/>
  <!-- nightstand (left of bed): top y=680 -->
  <ellipse cx="400" cy="814" rx="100" ry="12" class="s"/>
  <rect x="330" y="680" width="170" height="20" rx="6" fill="${r.wood}" class="o"/><rect x="342" y="700" width="146" height="100" rx="6" fill="${r.woodD}" class="o"/>
  <path class="l" d="M342,750 H488"/><circle cx="415" cy="726" r="5" fill="#F2C94C" class="o" stroke-width="2"/><circle cx="415" cy="776" r="5" fill="#F2C94C" class="o" stroke-width="2"/>
  <path class="l" d="M350,800 v14 M480,800 v14" stroke-width="6"/>
  <!-- lamp on nightstand -->
  <path d="M460,680 v-10 h30 v10Z" fill="#E8C99A" class="o" stroke-width="2"/><path d="M475,670 V610" class="l" stroke-width="5"/>
  <path d="M440,612 L452,560 H498 L510,612Z" fill="${night ? '#C9A050' : '#F2B84B'}" class="o"/>
  ${night ? '' : '<ellipse cx="475" cy="620" rx="90" ry="70" fill="url(#lampG)"/>'}
  <!-- bed: headboard left, frame top y=700 (mattress comes from the pose) -->
  <ellipse cx="970" cy="816" rx="460" ry="18" class="s"/>
  <path d="M520,800 V520 q0,-46 46,-46 h4 q46,0 46,46 V800Z" fill="${r.wood}" class="o"/>
  <path d="M542,700 V540 q0,-30 28,-30 q28,0 28,30 V700" fill="none" class="t"/>
  <rect x="560" y="700" width="830" height="62" rx="8" fill="${r.wood}" class="o"/><path class="t" d="M576,730 H1374"/>
  <rect x="566" y="640" width="800" height="62" rx="20" fill="${r.sheet}" class="o"/><path class="t" d="M590,668 H1340"/>
  <path d="M572,642 Q560,560 610,552 Q680,544 722,558 Q738,600 730,642Z" fill="#FFFFFF" class="o"/><path class="t" d="M600,600 q40,-12 100,-4"/>
  <path d="M1360,800 V640 q0,-22 22,-22 h12 q22,0 22,22 V800Z" fill="${r.wood}" class="o"/>
  <path class="l" d="M600,762 v46 M1340,762 v46" stroke-width="10"/>
  <!-- plant by the door -->
  <path d="M1452,812 l-12,-80 h84 l-12,80Z" fill="#C8674F" class="o"/>
  <path d="M1482,732 q-50,-60 -30,-120 q30,40 30,120 q0,-90 40,-130 q20,70 -40,130 q20,-50 60,-60 q-10,50 -60,60Z" fill="#7F9862" class="o" stroke-width="2.5"/>
  ${night ? '<!-- night tint -->\n  <rect width="1920" height="1080" fill="#0E1538" opacity=".42"/>\n  <path d="M140,512 L430,512 L700,1080 L90,1080Z" fill="#AFC6FF" opacity=".10"/>\n  <path d="M1640,840 L1830,824 L1880,1080 L1560,1080Z" fill="#FFD98A" opacity=".10"/><rect x="1640" y="290" width="190" height="534" fill="#FFD98A" opacity=".18"/>' : ''}
</g>
<rect width="1920" height="1080" filter="url(#grain)"/>
<rect width="1920" height="1080" fill="url(#vig)"/>
</svg>
`;
  const f = path.join(out, `loc_bedroom_${key}${night ? '_night' : ''}.svg`);
  fs.writeFileSync(f, svg); console.log('wrote', path.basename(f));
}
for (const k of Object.keys(ROOMS)) { room(k, false); room(k, true); }
