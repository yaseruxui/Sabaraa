// Episode 1 extra locations + special scenes, same ink style as the approved locations.
// Output: locations/  (approved 2026-12-18)
//   loc_kitchen_sink.svg / _open.svg : close camera on the sink cabinet. Floor y=940. Left door x 640..960 (ajar gap x 900..960 in _open)
//   loc_kitchen_fridge_open.svg      : kitchen at 4am, fridge open, light cone on the floor (stand-spot x≈600, floor y=900)
//   scene_dollhouse.svg              : the flat cut open like a dolls' house, 4 rooms with blue phone light
//   scene_bubble_2014.svg            : transparent overlay, thought bubble (top right) with the 2014 checkout; leave x 1010..1260 for the egg
//   scene_brain.svg / _dark.svg      : inside the head: the brain with a hard hat stacking "memories"
//   scene_save_game.svg              : "Save Game?" screen
//   scene_keys_hand.svg              : zoom on the egg's hand holding the keys
//   scene_eyes_dark.svg              : only the cactus' eyes in the dark
const fs = require('fs'), path = require('path');
const { P, INK } = require(path.join(__dirname, '..', '..', 'props', '_tools', 'ep01_props_lib.js'));
const out = path.join(__dirname, '..');
fs.mkdirSync(out, { recursive: true });

const head = (extraDefs = '', vig = .28) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
<defs>
  <filter id="wob" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.16  0 0 0 0 0.09  0 0 0 0 0.06  0 0 0 0.07 0"/></filter>
  <radialGradient id="vig" cx="50%" cy="48%" r="75%"><stop offset="60%" stop-color="#2A1810" stop-opacity="0"/><stop offset="100%" stop-color="#2A1810" stop-opacity="${vig}"/></radialGradient>
  <style>
    .o{stroke:${INK};stroke-width:3;stroke-linejoin:round;stroke-linecap:round}
    .l{fill:none;stroke:${INK};stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
    .t{fill:none;stroke:${INK};stroke-width:1.8;stroke-linecap:round;opacity:.35}
    .s{fill:${INK};opacity:.16}
    .txt{font-family:Segoe UI,Tahoma,sans-serif;font-weight:800}
  </style>
  ${extraDefs}
</defs>`;
const tail = (grain = true) => `${grain ? '<rect width="1920" height="1080" filter="url(#grain)"/><rect width="1920" height="1080" fill="url(#vig)"/>' : ''}\n</svg>\n`;
const write = (f, s) => { fs.writeFileSync(path.join(out, f), s); console.log('wrote', f); };
const bigProp = (svg, x, y, s) => `<g transform="translate(${x},${y}) scale(${s})">${svg}</g>`;

// ------------------------------------------------------------------ kitchen sink (close camera)
const tileDefs = `<pattern id="tile" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#F4F1E8"/><path d="M0,0 H80 V80" fill="none" stroke="#D9CFB8" stroke-width="3"/><path d="M40,30 l10,10 -10,10 -10,-10Z" fill="#9CC3B4" opacity=".55"/></pattern>
  <pattern id="chk" width="120" height="120" patternUnits="userSpaceOnUse"><rect width="120" height="120" fill="#E9DCC0"/><rect width="60" height="60" fill="#CDBB98"/><rect x="60" y="60" width="60" height="60" fill="#CDBB98"/></pattern>`;
function sink(open) {
  const door = open
    ? `<rect x="642" y="572" width="318" height="356" fill="#26262E"/>
       <path d="M700,600 v120 q0,40 40,40 h60 q30,0 30,-30 v-130" fill="none" stroke="#7E8A90" stroke-width="16" stroke-linecap="round"/><path d="M700,600 v120 q0,40 40,40 h60 q30,0 30,-30 v-130" fill="none" stroke="#A9B3B8" stroke-width="7" stroke-linecap="round"/>
       <rect x="860" y="800" width="44" height="110" rx="10" fill="#4F7CA8" opacity=".75"/><path d="M642,572 H960 V600 H642Z" fill="#000" opacity=".35"/>
       <path d="M640,566 L902,548 L902,958 L640,932Z" fill="#6F9A86" class="o"/><path d="M666,592 L878,580 L878,926 L666,906Z" fill="none" class="t" opacity=".55"/>
       <rect x="872" y="720" width="14" height="52" rx="6" fill="#C9963F" class="o" stroke-width="2"/>`
    : `<rect x="640" y="570" width="320" height="360" rx="6" fill="#6F9A86" class="o"/><rect x="664" y="594" width="272" height="312" rx="6" fill="none" class="t" opacity=".55"/>
       <rect x="922" y="716" width="14" height="56" rx="6" fill="#C9963F" class="o" stroke-width="2"/>`;
  return `${head(tileDefs)}
<g filter="url(#wob)">
  <rect width="1920" height="560" fill="url(#tile)"/>
  <!-- shelf with plates + cups -->
  <rect x="160" y="150" width="420" height="20" rx="5" fill="#A8643A" class="o"/><path class="l" d="M190,170 l16,24 M550,170 l-16,24"/>
  <g class="o" stroke-width="2.5"><ellipse cx="240" cy="110" rx="18" ry="42" fill="#FFF7E6"/><ellipse cx="290" cy="110" rx="18" ry="42" fill="#E88E5A"/><ellipse cx="340" cy="110" rx="18" ry="42" fill="#FFF7E6"/>
  <path d="M420,150 v-44 h50 v44Z" fill="#6EC3E8"/><path d="M470,118 q20,0 20,14 q0,14 -20,14" fill="none"/><path d="M500,150 v-36 h44 v36Z" fill="#F2B84B"/></g>
  <!-- window piece (right) -->
  <rect x="1360" y="70" width="400" height="330" fill="#BFE2EA" class="o"/><path d="M1360,330 q80,-50 160,-10 q90,-40 240,10 V400 H1360Z" fill="#A9C79A"/><rect x="1360" y="70" width="400" height="330" fill="none" stroke="#FFF7E6" stroke-width="14"/><path d="M1560,70 V400" stroke="#FFF7E6" stroke-width="12"/><rect x="1360" y="70" width="400" height="330" class="l"/>
  <path d="M1350,70 h420 v40 q-52,30 -105,0 q-52,30 -105,0 q-52,30 -105,0 q-52,30 -105,0Z" fill="#E4572E" class="o"/>
  <!-- faucet -->
  <path d="M960,520 V380 q0,-60 60,-60 q60,0 60,60 v20" fill="none" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M960,520 V380 q0,-60 60,-60 q60,0 60,60 v20" fill="none" stroke="#C9D0D6" stroke-width="20" stroke-linecap="round"/>
  <path d="M968,500 V384" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>
  <g class="o" stroke-width="2.5"><rect x="890" y="470" width="44" height="24" rx="8" fill="#C9D0D6"/><rect x="986" y="470" width="44" height="24" rx="8" fill="#C9D0D6"/></g>
  <path d="M1080,420 q-4,20 0,30 q4,-10 0,-30Z" fill="#9FD8F2" class="o" stroke-width="1.8"/>
  <!-- counter + sink -->
  <rect x="0" y="520" width="1920" height="50" fill="#D9C3A0" class="o"/>
  <path d="M700,528 H1220 L1200,560 H720Z" fill="#A6ABB3" class="o"/><path d="M720,536 H1200" stroke="#fff" stroke-width="4" opacity=".6"/>
  <!-- soap + sponge -->
  <path d="M1300,520 v-64 q0,-14 14,-14 h24 q14,0 14,14 v64Z" fill="#8FC9A0" class="o"/><path d="M1318,442 v-16 h16 v16 M1326,426 h18" class="l"/>
  <rect x="1380" y="490" width="70" height="30" rx="8" fill="#F2C94C" class="o"/><rect x="1380" y="490" width="70" height="10" rx="4" fill="#6E9A3A"/>
  <!-- cabinets -->
  <rect x="0" y="570" width="1920" height="370" fill="#6F9A86" class="o"/>
  <rect x="320" y="570" width="320" height="360" rx="6" fill="#6F9A86" class="o"/><rect x="344" y="594" width="272" height="312" rx="6" fill="none" class="t" opacity=".55"/><rect x="584" y="716" width="14" height="56" rx="6" fill="#C9963F" class="o" stroke-width="2"/>
  <rect x="960" y="570" width="320" height="360" rx="6" fill="#6F9A86" class="o"/><rect x="984" y="594" width="272" height="312" rx="6" fill="none" class="t" opacity=".55"/><rect x="984" y="716" width="14" height="56" rx="6" fill="#C9963F" class="o" stroke-width="2"/>
  <rect x="1280" y="570" width="320" height="170" rx="6" fill="#6F9A86" class="o"/><rect x="1280" y="760" width="320" height="170" rx="6" fill="#6F9A86" class="o"/><rect x="1400" y="640" width="80" height="14" rx="6" fill="#C9963F" class="o" stroke-width="2"/><rect x="1400" y="830" width="80" height="14" rx="6" fill="#C9963F" class="o" stroke-width="2"/>
  ${door}
  <!-- floor -->
  <rect x="0" y="940" width="1920" height="140" fill="url(#chk)"/><path class="l" d="M0,940 H1920"/><rect x="0" y="940" width="1920" height="22" class="s"/>
</g>
${tail()}`;
}
write('loc_kitchen_sink.svg', sink(false));
write('loc_kitchen_sink_open.svg', sink(true));

// ------------------------------------------------------------------ kitchen at 4am, fridge open
write('loc_kitchen_fridge_open.svg', `${head(tileDefs + `
  <linearGradient id="cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF6D6" stop-opacity=".75"/><stop offset="1" stop-color="#FFF6D6" stop-opacity=".08"/></linearGradient>
  <radialGradient id="inner" cx="50%" cy="20%" r="80%"><stop offset="0" stop-color="#FFFFF4"/><stop offset="1" stop-color="#E2F0F2"/></radialGradient>`, .5)}
<g filter="url(#wob)">
  <rect width="1920" height="900" fill="#2B3156"/><rect x="0" y="330" width="1920" height="230" fill="url(#tile)" opacity=".22"/>
  <!-- counters left, dark -->
  <rect x="0" y="560" width="760" height="40" fill="#5B5770" class="o"/><rect x="0" y="600" width="760" height="300" fill="#3D4A5E" class="o"/>
  <g fill="none" class="t" opacity=".5"><rect x="30" y="620" width="220" height="260" rx="6"/><rect x="280" y="620" width="220" height="260" rx="6"/><rect x="530" y="620" width="210" height="260" rx="6"/></g>
  <rect x="80" y="60" width="560" height="220" rx="8" fill="#334055" class="o"/><path d="M360,60 V280" class="t"/>
  <!-- fridge body + bright interior -->
  <rect x="820" y="130" width="420" height="770" rx="26" fill="#D8D6CC" class="o"/>
  <rect x="846" y="156" width="368" height="718" rx="12" fill="url(#inner)" class="o"/>
  <rect x="980" y="164" width="100" height="18" rx="6" fill="#FFF8D6" class="o" stroke-width="2"/>
  <path d="M846,380 H1214 M846,600 H1214" class="l" stroke-width="5"/>
  <g class="o" stroke-width="2.5">
    <rect x="880" y="300" width="60" height="80" rx="12" fill="#B7D99B"/><rect x="884" y="286" width="52" height="18" rx="4" fill="#C9963F"/>
    <path d="M980,380 V340 L1080,326 V380Z" fill="#F2C94C"/>
    <path d="M1110,380 V250 L1130,230 H1170 L1190,250 V380Z" fill="#fff"/>
    <ellipse cx="960" cy="596" rx="70" ry="10" fill="#fff"/><circle cx="935" cy="582" r="14" fill="#9C5A2C"/><circle cx="965" cy="578" r="15" fill="#9C5A2C"/><circle cx="992" cy="584" r="12" fill="#9C5A2C"/>
    <path d="M1080,600 q0,-56 60,-56 q60,0 60,56Z" fill="#E88E5A"/>
    <rect x="870" y="720" width="320" height="120" rx="14" fill="#DDEFF2" fill-opacity=".8"/>
  </g>
  <!-- open door (to the right) with door shelves -->
  <path d="M1240,140 L1480,90 L1480,950 L1240,890Z" fill="#E9E7DE" class="o"/>
  <path d="M1262,170 L1458,130 L1458,910 L1262,868Z" fill="#F4F2EA" class="o" stroke-width="2"/>
  <g class="o" stroke-width="2.5"><path d="M1262,380 L1458,350 L1458,390 L1262,416Z" fill="#CFE3E8"/><path d="M1262,640 L1458,624 L1458,664 L1262,676Z" fill="#CFE3E8"/>
  <path d="M1290,380 V300 q0,-16 10,-22 V262 h18 v16 q10,6 10,22 V375Z" fill="#E86A5A" fill-opacity=".9"/><path d="M1350,372 V310 q0,-14 10,-18 V280 h16 v12 q10,4 10,18 V366Z" fill="#8FC9A0" fill-opacity=".9"/>
  <path d="M1300,640 v-56 h40 v52Z M1360,634 v-60 h46 v56Z" fill="#fff"/></g>
  <!-- light pouring out: on the floor + on the wall -->
  <path d="M846,874 L1214,874 L1500,1080 L420,1080Z" fill="url(#cone)"/>
  <path d="M846,160 L620,120 L560,900 L846,874Z" fill="#FFF6D6" opacity=".08"/>
  <!-- floor -->
  <rect x="0" y="900" width="1920" height="180" fill="url(#chk)" opacity=".35"/><path class="l" d="M0,900 H1920"/>
  <path d="M846,900 L1214,900 L1500,1080 L420,1080Z" fill="#FFF6D6" opacity=".35"/>
  <!-- right side: dark wall + clock 4:00 -->
  <circle cx="1700" cy="260" r="70" fill="#C8C6BC" class="o"/><path class="l" d="M1700,260 V214 M1700,260 L1740,284" stroke-width="5"/><circle cx="1700" cy="260" r="6" fill="${INK}"/>
</g>
${tail()}`);

// ------------------------------------------------------------------ dolls' house cut-away
const glow = id => `<radialGradient id="${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#8EC5FF" stop-opacity=".9"/><stop offset="1" stop-color="#8EC5FF" stop-opacity="0"/></radialGradient>`;
const sil = '#141834';
write('scene_dollhouse.svg', `${head(glow('g1'), .45)}
<g filter="url(#wob)">
  <rect width="1920" height="1080" fill="#151A3D"/>
  <g fill="#FFF3C4"><circle cx="160" cy="120" r="3"/><circle cx="320" cy="240" r="2.4"/><circle cx="1600" cy="160" r="3"/><circle cx="1780" cy="300" r="2.2"/><circle cx="1500" cy="80" r="2"/><circle cx="260" cy="420" r="2"/></g>
  <circle cx="1700" cy="140" r="56" fill="#FFF3C4"/><circle cx="1724" cy="126" r="50" fill="#151A3D"/>
  <!-- lifted roof -->
  <g transform="rotate(-9 600 240)"><path d="M420,300 L960,70 L1500,300Z" fill="#9E3D3A" class="o"/><path d="M470,290 L960,92 L1450,290" fill="none" class="t" stroke="#F1D29A" opacity=".4"/><rect x="1180" y="150" width="70" height="110" fill="#7E4524" class="o"/></g>
  <path class="l" d="M380,250 l-40,-30 M440,200 l-30,-40 M1560,330 l40,-20" stroke="#8EA0D8" stroke-width="4"/>
  <!-- building shell -->
  <rect x="440" y="330" width="1040" height="680" fill="#3B4270" class="o" stroke-width="5"/>
  <path class="l" d="M440,670 H1480 M960,330 V1010" stroke-width="10"/>
  <rect x="440" y="1000" width="1040" height="20" fill="#2A2F55" class="o"/>
  <!-- 4 rooms, each lit by a phone -->
  <g>
    <!-- egg room: bed + egg lying -->
    <rect x="460" y="350" width="480" height="304" fill="#232A55"/><ellipse cx="700" cy="560" rx="200" ry="110" fill="url(#g1)"/>
    <rect x="520" y="570" width="300" height="40" rx="10" fill="${sil}"/><rect x="510" y="520" width="24" height="90" rx="8" fill="${sil}"/>
    <ellipse cx="590" cy="548" rx="34" ry="26" fill="${sil}"/><path d="M620,540 h180 q14,0 14,14 v16 h-194Z" fill="${sil}"/>
    <rect x="640" y="508" width="16" height="26" rx="4" fill="#BFE0FF"/>
    <!-- cactus: couch -->
    <rect x="980" y="350" width="480" height="304" fill="#232A55"/><ellipse cx="1200" cy="520" rx="200" ry="120" fill="url(#g1)"/>
    <rect x="1060" y="540" width="300" height="80" rx="20" fill="${sil}"/><rect x="1060" y="500" width="300" height="60" rx="20" fill="${sil}"/>
    <path d="M1180,540 v-60 h40 v60Z M1170,480 l4,-30 h52 l4,30Z" fill="${sil}"/><path d="M1180,450 q-4,-40 20,-44 q24,4 20,44Z" fill="${sil}"/>
    <rect x="1190" y="498" width="16" height="26" rx="4" fill="#BFE0FF"/>
    <!-- ice: couch -->
    <rect x="460" y="690" width="480" height="300" fill="#232A55"/><ellipse cx="700" cy="860" rx="200" ry="120" fill="url(#g1)"/>
    <rect x="540" y="880" width="300" height="80" rx="20" fill="${sil}"/><rect x="540" y="840" width="300" height="60" rx="20" fill="${sil}"/>
    <path d="M684,880 v-50 h32 v50Z" fill="${sil}"/><rect x="664" y="770" width="72" height="66" rx="14" fill="${sil}"/>
    <rect x="690" y="838" width="16" height="26" rx="4" fill="#BFE0FF"/>
    <!-- falafel room: bed -->
    <rect x="980" y="690" width="480" height="300" fill="#232A55"/><ellipse cx="1220" cy="900" rx="200" ry="110" fill="url(#g1)"/>
    <rect x="1040" y="910" width="300" height="40" rx="10" fill="${sil}"/><rect x="1030" y="860" width="24" height="90" rx="8" fill="${sil}"/>
    <circle cx="1110" cy="880" r="32" fill="${sil}"/><path d="M1140,880 h180 q14,0 14,14 v16 h-194Z" fill="${sil}"/>
    <rect x="1160" y="848" width="16" height="26" rx="4" fill="#BFE0FF"/>
  </g>
  <!-- window frames on the cut -->
  <path class="t" d="M460,350 h480 v304 h-480Z M980,350 h480 v304 h-480Z M460,690 h480 v300 h-480Z M980,690 h480 v300 h-480Z" stroke="#8EA0D8" opacity=".5"/>
</g>
${tail()}`);

// ------------------------------------------------------------------ thought bubble 2014 (transparent overlay)
const sepia = `<filter id="sep"><feColorMatrix type="matrix" values=".45 .45 .2 0 .06  .38 .42 .18 0 .04  .3 .32 .16 0 .02  0 0 0 1 0"/></filter>`;
write('scene_bubble_2014.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
<defs>${sepia}<clipPath id="bub"><path d="M960,300 q-20,-170 150,-200 q60,-100 220,-60 q130,-60 240,30 q150,0 140,140 q80,120 -40,200 q0,130 -170,120 q-90,70 -220,20 q-150,40 -220,-70 q-140,-30 -100,-180Z"/></clipPath>
<style>.o{stroke:${INK};stroke-width:3;stroke-linejoin:round;stroke-linecap:round}.txt{font-family:Segoe UI,Tahoma,sans-serif;font-weight:800}</style>
<filter id="wob" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs>
<g filter="url(#wob)">
  <circle cx="760" cy="560" r="16" fill="#fff" class="o"/><circle cx="820" cy="500" r="24" fill="#fff" class="o"/><circle cx="890" cy="440" r="32" fill="#fff" class="o"/>
  <path d="M960,300 q-20,-170 150,-200 q60,-100 220,-60 q130,-60 240,30 q150,0 140,140 q80,120 -40,200 q0,130 -170,120 q-90,70 -220,20 q-150,40 -220,-70 q-140,-30 -100,-180Z" fill="#FFF6E2" class="o" stroke-width="5"/>
  <g clip-path="url(#bub)" filter="url(#sep)">
    <rect x="900" y="0" width="1000" height="700" fill="#F3E0BE"/>
    <!-- shop shelves -->
    <g class="o" stroke-width="2.5"><rect x="1300" y="90" width="380" height="16" fill="#A8643A"/>
    <rect x="1320" y="40" width="40" height="50" fill="#E4572E"/><rect x="1370" y="50" width="40" height="40" fill="#6EC3E8"/><rect x="1420" y="36" width="44" height="54" fill="#F2B84B"/><rect x="1480" y="44" width="40" height="46" fill="#8FC9A0"/><rect x="1540" y="40" width="40" height="50" fill="#E4572E"/>
    </g>
    <!-- cashier: a loaf of bread with a cap, behind the counter -->
    <g transform="translate(1500,330)">
      <path d="M-70,90 Q-80,-40 0,-50 Q80,-40 70,90Z" fill="#E8B873" class="o"/><path d="M-50,-30 q20,-10 30,6 M-6,-40 q20,-10 30,6 M30,-30 q16,0 22,14" fill="none" stroke="#B5652A" stroke-width="4" stroke-linecap="round"/>
      <path d="M-46,-46 Q0,-80 46,-46 L60,-40 Q0,-56 -60,-40Z" fill="#D8342C" class="o"/>
      <circle cx="-20" cy="10" r="7" fill="${INK}"/><circle cx="20" cy="10" r="7" fill="${INK}"/><circle cx="-18" cy="8" r="2" fill="#fff"/><circle cx="22" cy="8" r="2" fill="#fff"/>
      <path d="M-18,34 Q0,48 18,34" fill="none" class="o" stroke-width="4"/><ellipse cx="-36" cy="30" rx="9" ry="5" fill="#E88E5A" opacity=".7"/><ellipse cx="36" cy="30" rx="9" ry="5" fill="#E88E5A" opacity=".7"/>
      <path d="M-66,60 q-40,10 -60,40" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M-66,60 q-40,10 -60,40" fill="none" stroke="#E8B873" stroke-width="7" stroke-linecap="round"/><circle cx="-128" cy="102" r="9" fill="#E8B873" class="o"/>
    </g>
    <!-- counter + register -->
    <rect x="1260" y="420" width="520" height="200" fill="#6F9A86" class="o"/><rect x="1250" y="404" width="540" height="24" rx="6" fill="#D9C3A0" class="o"/>
    <path d="M1580,404 v-60 h110 v60Z" fill="#4A4A58" class="o"/><rect x="1592" y="356" width="86" height="26" fill="#9FD8F2" class="o" stroke-width="2"/>
    <rect x="1340" y="380" width="80" height="24" rx="6" fill="#F4F1E8" class="o"/>
    <!-- speech -->
    <g><path d="M1340,130 h230 q16,0 16,16 v40 q0,16 -16,16 h-80 l-10,30 -20,-30 h-120 q-16,0 -16,-16 v-40 q0,-16 16,-16Z" fill="#fff" class="o"/><text class="txt" x="1455" y="178" font-size="34" text-anchor="middle" fill="${INK}">&#x202B;بالهنا والشفا&#x202C;</text></g>
    <g><path d="M1010,160 h200 q16,0 16,16 v40 q0,16 -16,16 h-60 l6,24 -30,-24 h-116 q-16,0 -16,-16 v-40 q0,-16 16,-16Z" fill="#fff" class="o"/><text class="txt" x="1110" y="208" font-size="34" text-anchor="middle" direction="rtl" fill="${INK}">وإنت كمان!</text></g>
  </g>
  <path d="M960,300 q-20,-170 150,-200 q60,-100 220,-60 q130,-60 240,30 q150,0 140,140 q80,120 -40,200 q0,130 -170,120 q-90,70 -220,20 q-150,40 -220,-70 q-140,-30 -100,-180Z" fill="none" class="o" stroke-width="5"/>
  <g transform="rotate(-8 1720 100)"><rect x="1650" y="70" width="140" height="56" rx="10" fill="#D8342C" class="o"/><text class="txt" x="1720" y="112" font-size="36" text-anchor="middle" fill="#fff">2014</text></g>
</g>
</svg>
`);

// ------------------------------------------------------------------ inside the head: the brain
const limbB = (d) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#F4A6B8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
const box = (x, y, w = 150, h = 110, label = 'ذكريات') => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#C9963F" class="o"/><path d="M${x},${y + 22} H${x + w} M${x + w / 2},${y} V${y + 22}" class="l" stroke-width="2.4"/><rect x="${x + w / 2 - 6}" y="${y}" width="12" height="${h}" fill="#E8C99A" opacity=".6"/><text class="txt" x="${x + w / 2}" y="${y + h / 2 + 22}" font-size="${w / 5.4}" text-anchor="middle" fill="${INK}">&#x202B;${label}&#x202C;</text></g>`;
function brain(dark) {
  return `${head(`<radialGradient id="cave" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#FCD9D2"/><stop offset="1" stop-color="#E9A79A"/></radialGradient><radialGradient id="bulb" cx="50%" cy="0%" r="70%"><stop offset="0" stop-color="#FFF4C4" stop-opacity=".8"/><stop offset="1" stop-color="#FFF4C4" stop-opacity="0"/></radialGradient>`, dark ? .6 : .3)}
<g filter="url(#wob)">
  <rect width="1920" height="1080" fill="url(#cave)"/>
  <path d="M0,0 H1920 V180 Q1500,120 960,140 Q400,120 0,200Z" fill="#E28F80" class="o"/><path d="M0,1080 V920 Q500,960 960,940 Q1400,950 1920,900 V1080Z" fill="#E28F80" class="o"/>
  <path class="t" d="M200,90 q60,30 120,0 q60,-30 120,0 M1500,80 q60,30 120,0" opacity=".3"/>
  <!-- bulb -->
  <path class="l" d="M960,140 V250" stroke-width="5"/><path d="M930,250 h60 v20 h-60Z" fill="#BFC6C8" class="o"/><circle id="bulbC" cx="960" cy="300" r="36" fill="${dark ? '#8A8676' : '#FFF4C4'}" class="o"/>
  ${dark ? '' : '<path id="cone" d="M960,300 L700,1000 H1220Z" fill="url(#bulb)"/>'}
  <!-- shelves full of memory boxes -->
  <g><rect x="120" y="420" width="560" height="22" fill="#A8643A" class="o"/><rect x="120" y="700" width="560" height="22" fill="#A8643A" class="o"/><path class="l" d="M140,442 V920 M660,442 V920" stroke-width="10"/>
  ${box(140, 310)}${box(300, 320, 140, 100)}${box(460, 300, 160, 120, 'ذكريات')}${box(150, 590)}${box(320, 600, 150, 100, '2014')}${box(490, 586, 150, 114, 'ذكريات')}
  <rect x="1240" y="420" width="560" height="22" fill="#A8643A" class="o"/><rect x="1240" y="700" width="560" height="22" fill="#A8643A" class="o"/><path class="l" d="M1260,442 V920 M1780,442 V920" stroke-width="10"/>
  ${box(1260, 310)}${box(1420, 320, 140, 100, 'أسماء')}${box(1260, 590, 150, 110, 'فيديوهات')}${box(1430, 600, 140, 100)}</g>
  <!-- the brain worker carrying a box to the empty slot -->
  <g id="bw" transform="translate(1660,700)">
    ${limbB('M-20,-60 Q-30,-30 -36,0')}${limbB('M20,-60 Q30,-30 36,0')}<path d="M-50,0 q0,-12 14,-12 h12 q4,12 -6,14Z M50,0 q0,-12 -14,-12 h-12 q-4,12 6,14Z" fill="#E4572E" class="o"/>
    <path d="M-110,-150 Q-130,-250 -40,-270 Q0,-300 60,-268 Q140,-250 116,-150 Q120,-60 40,-56 Q0,-40 -40,-56 Q-120,-60 -110,-150Z" fill="#F4A6B8" class="o"/>
    <path d="M-80,-200 q20,-20 40,0 q20,20 40,0 M-90,-130 q30,20 60,0 M30,-140 q24,-24 50,0 M0,-250 v60" fill="none" stroke="#D97A93" stroke-width="5" stroke-linecap="round"/>
    <path d="M-100,-240 Q0,-320 100,-240 L110,-226 Q0,-270 -110,-226Z" fill="#F2C94C" class="o"/><path d="M-120,-228 H124" class="l" stroke-width="7"/><path d="M-120,-228 H124" stroke="#F2C94C" stroke-width="3"/>
    ${dark ? `<ellipse cx="-30" cy="-160" rx="16" ry="20" fill="#fff" class="o"/><ellipse cx="30" cy="-160" rx="16" ry="20" fill="#fff" class="o"/><circle cx="-30" cy="-158" r="4" fill="${INK}"/><circle cx="30" cy="-158" r="4" fill="${INK}"/>`
           : `<ellipse cx="-30" cy="-160" rx="14" ry="17" fill="#fff" class="o"/><ellipse cx="30" cy="-160" rx="14" ry="17" fill="#fff" class="o"/><circle cx="-26" cy="-164" r="7" fill="${INK}"/><circle cx="34" cy="-164" r="7" fill="${INK}"/><path d="M-20,-112 Q0,-96 20,-112" fill="none" class="o" stroke-width="4"/>`}
    ${limbB('M-100,-130 Q-150,-170 -170,-230')}${limbB('M100,-130 Q60,-200 -60,-250')}
    <g id="bbox">${box(-250, -330, 170, 120)}</g>
    <circle cx="-172" cy="-236" r="13" fill="#F4A6B8" class="o"/><circle cx="-80" cy="-250" r="13" fill="#F4A6B8" class="o"/>
  </g>
  ${dark ? '<rect width="1920" height="1080" fill="#0B0D22" opacity=".86"/><g transform="translate(1660,700)"><ellipse cx="-30" cy="-160" rx="16" ry="20" fill="#fff"/><ellipse cx="30" cy="-160" rx="16" ry="20" fill="#fff"/><circle cx="-30" cy="-158" r="5" fill="#0B0D22"/><circle cx="30" cy="-158" r="5" fill="#0B0D22"/></g>' : ''}
</g>
${tail()}`;
}
write('scene_brain.svg', brain(false));
write('scene_brain_dark.svg', brain(true));

// ------------------------------------------------------------------ save game screen
write('scene_save_game.svg', `${head(`<pattern id="scan" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="3" fill="#000" opacity=".22"/></pattern>`, .5)}
<rect width="1920" height="1080" fill="#2B2340"/>
<g filter="url(#wob)">
  <rect x="460" y="200" width="1000" height="640" rx="24" fill="#11131F" class="o" stroke-width="6"/>
  <rect x="490" y="230" width="940" height="580" rx="10" fill="none" stroke="#6FB25C" stroke-width="6" stroke-dasharray="24 10"/>
  <text x="960" y="430" font-family="Consolas, Courier New, monospace" font-weight="900" font-size="120" text-anchor="middle" fill="#FFFFFF">Save Game?</text>
  <rect id="sg_btn" x="610" y="540" width="300" height="120" rx="14" fill="#6FB25C" class="o"/><text class="txt" x="760" y="622" font-size="64" text-anchor="middle" fill="${INK}">&#x202B;حفظ&#x202C;</text>
  <rect x="1010" y="540" width="300" height="120" rx="14" fill="#3A3A50" class="o"/><text class="txt" x="1160" y="622" font-size="64" text-anchor="middle" fill="#9AA0C0">&#x202B;لا&#x202C;</text>
  <path id="sg_cur" d="M560,600 l40,-26 v52Z" fill="#FFD23F" class="o"/>
  <g id="sg_bar" fill="#6FB25C"><rect x="520" y="740" width="40" height="40"/><rect x="570" y="740" width="40" height="40"/><rect x="620" y="740" width="40" height="40"/><rect x="670" y="740" width="40" height="40" opacity=".4"/></g>
</g>
<rect width="1920" height="1080" fill="url(#scan)"/>
${tail()}`);

// ------------------------------------------------------------------ zoom on the egg's hand with the keys
write('scene_keys_hand.svg', `${head(`<radialGradient id="burst" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#FFF3B0"/><stop offset="1" stop-color="#F2B84B"/></radialGradient>`)}
<g filter="url(#wob)">
  <rect width="1920" height="1080" fill="url(#burst)"/>
  <g fill="#FFE27A" opacity=".8">${Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2, b = a + Math.PI / 22; return `<path d="M960,480 L${960 + Math.cos(a) * 1400},${480 + Math.sin(a) * 1400} L${960 + Math.cos(b) * 1400},${480 + Math.sin(b) * 1400}Z"/>`; }).join('')}</g>
  <!-- arm from bottom-left + round hand (rig style) -->
  <path d="M220,1120 Q520,820 880,420" fill="none" stroke="${INK}" stroke-width="128" stroke-linecap="round"/><path d="M220,1120 Q520,820 880,420" fill="none" stroke="#6EC3E8" stroke-width="96" stroke-linecap="round"/>
  <path d="M300,1040 Q560,780 840,470" fill="none" stroke="#9FDAF2" stroke-width="16" stroke-linecap="round" opacity=".7"/>
  ${bigProp(P.keys(0, 0, -6), 960, 420, 13)}
  <circle cx="940" cy="400" r="104" fill="#6EC3E8" stroke="${INK}" stroke-width="22"/><path d="M880,350 q30,-30 70,-26" fill="none" stroke="#9FDAF2" stroke-width="16" stroke-linecap="round"/>
  ${bigProp(P.sparkles([[-38, -30, 1], [44, 28, .8], [30, -46, .6]]), 1180, 520, 9)}
</g>
${tail()}`);

// ------------------------------------------------------------------ only the eyes in the dark
write('scene_eyes_dark.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
<rect width="1920" height="1080" fill="#05060D"/>
<g transform="translate(960,540) scale(9) translate(0,174)">
  <path d="M-27,-192 L27,-192 L21,-149 Q0,-145 -21,-149Z" fill="none" stroke="#1A1D30" stroke-width="1.2"/>
  <ellipse cx="-10" cy="-174" rx="6.2" ry="7" fill="#F4F1E8"/><ellipse cx="10" cy="-174" rx="6.2" ry="7" fill="#F4F1E8"/>
  <circle cx="-9" cy="-173" r="3" fill="#05060D"/><circle cx="11" cy="-173" r="3" fill="#05060D"/><circle cx="-8" cy="-174.3" r="1" fill="#fff"/><circle cx="12" cy="-174.3" r="1" fill="#fff"/>
  <path d="M-17,-176 Q-10,-178.5 -3,-176 L-3,-181.4 L-17,-181.4Z M3,-176 Q10,-178.5 17,-176 L17,-181.4 L3,-181.4Z" fill="#05060D"/>
</g>
</svg>
`);
