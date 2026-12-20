// Episode 01 — opening (shots 1–8): builds opening.html (+ mixed audio) driven by window.render(t).
// Usage: node build.js            -> opening.html, opening_audio.wav
// Timing is taken from the Veda narration (part1) and the spray recording, measured from their pauses.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const here = __dirname, ROOT = path.join(here, '..', '..', '..'), ENG = path.join(here, '..', '..', 'engine');
const { P, INK } = require(path.join(ROOT, 'props', '_tools', 'ep01_props_lib.js'));
const DUR = 46, MFPS = 24; // mouth timeline at 24 changes/s (animation itself renders at 60)
const NARR = path.join(ROOT, 'voices', 'ep01', 'ep01_part1_Veda.wav');
const SPRAY = path.join(ROOT, 'voices', 'ep01', 'ep01_spray_Bodi.wav');
const ff = args => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);

// ------------------------------------------------------------------ 1. audio
// narration: part1 0–26.5s at T=1.6 ; part1 31.6–35.8s ("وأنا طبعًا… بدوس التالي") at T=35.8
// spray whisper: spray 0–7.45s at T=28.1
ff(['-i', NARR, '-filter_complex',
  `[0]asplit[x][y];[x]atrim=0:26.5,asetpts=N/SR/TB,adelay=1600[a];[y]atrim=31.6:35.8,asetpts=N/SR/TB,adelay=35800[b];[a][b]amix=inputs=2:normalize=0,apad=whole_dur=${DUR}`,
  '-t', DUR, '-ar', 24000, '-ac', 1, path.join(here, 'narr.wav')]);
ff(['-i', SPRAY, '-af', `atrim=0:7.45,asetpts=N/SR/TB,adelay=28100,apad=whole_dur=${DUR}`, '-t', DUR, '-ar', 24000, '-ac', 1, path.join(here, 'spray.wav')]);
const tick = (t0, f, a) => `between(t,${t0},${t0 + 0.09})*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*70)`;
const note = (t0, f, a) => `between(t,${t0},${t0 + 1.8})*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*2.6)`;
const sfx = [
  note(0.02, 55, .55), note(0.02, 110, .25),                                                  // cold open: deep hit on the red-eyed flash-forward
  `between(t,2.8,3.15)*0.13*sin(2*PI*(1500-3200*(t-2.8))*(t-2.8))*sin(PI*(t-2.8)/0.35)`,        // rewind zip back to the start
  note(4.39, 70, .6), note(4.39, 140, .25), tick(4.39, 900, .5),                                 // «حصلت بجد»: stamp
  tick(0.2, 3200, .5), tick(0.85, 2300, .5), tick(1.45, 3200, .3),                              // تِك… تِك
  `between(t,12.8,13.95)*0.26*sin(2*PI*3000*t)*exp(-mod(t-12.8,0.065)*110)*sin(PI*(t-12.8)/1.15)`, // clock time-lapse whirr
  tick(13.95, 1800, .45), tick(39.5, 1400, .45),
  ...Array.from({ length: 10 }, (_, i) => tick(7.2 + i * .5, i % 2 ? 2300 : 3200, .32)).filter((_, i) => 7.2 + i * .5 < 12.7), tick(8.7, 1500, .6), // clock ticking at 12:00, clack when the hands land
  ...Array.from({ length: 4 }, (_, i) => tick(14.45 + i * .5, i % 2 ? 2300 : 3200, .32)),                       // ticking again at 3:07                                                // clunk at 3:07, phone tap
  `between(t,40.9,41.4)*0.10*sin(2*PI*(900-1200*(t-40.9))*(t-40.9))*sin(PI*(t-40.9)/0.5)*(0.6+0.4*sin(2*PI*37*t))`,  // page swish
  `between(t,41.45,41.85)*0.05*sin(2*PI*(1900+180*sin(2*PI*9*t))*t)*sin(PI*(t-41.45)/0.4)`,                  // highlighter squeak
  tick(42.62, 520, .55), tick(42.66, 260, .4),                                                  // tape slap
  note(43.15, 1046.5, .16), note(43.27, 1318.5, .15), note(43.39, 1568, .14), note(43.57, 2093, .12), // landing chime
  `between(t,43.1,43.3)*0.35*sin(2*PI*(220+1400*(t-43.1))*(t-43.1))*exp(-(t-43.1)*22)`,                  // pop
].join('+');
ff(['-f', 'lavfi', '-i', `aevalsrc='${sfx.replace(/between\(t,([-0-9.e]+),([-0-9.e]+)\)/g, (m, a, b) => `between(t,${a},${b})*min(1,(${b}-t)*25)*min(1,(t-${a})*400)`)}':s=48000:d=${DUR}`, path.join(here, 'sfx.wav')]);
ff(['-i', path.join(here, 'narr.wav'), '-i', path.join(here, 'spray.wav'), '-i', path.join(here, 'sfx.wav'), '-filter_complex',
  '[0]aresample=48000[n];[1]aresample=48000,volume=1.1[s];[2]volume=0.9[f];[n][s][f]amix=inputs=3:normalize=0,alimiter=limit=0.95',
  '-ar', 48000, '-ac', 2, '-t', DUR, path.join(here, 'opening_audio.wav')]);

// loudness per 1/24 s -> mouth shapes
function rmsList(file) {
  const r = require('child_process').spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'asetnsamples=n=1000,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level', '-f', 'null', '-'], { encoding: 'utf8' });
  return (r.stdout + r.stderr).split('\n').filter(l => l.includes('RMS_level')).map(l => { const v = parseFloat(l.split('=')[1]); return isFinite(v) ? v : -100; });
}
const NM = DUR * MFPS;
function mouthTrack(db, set) {
  while (db.length < NM + 2) db.push(-100);
  const out = []; let prev = 'rest', hold = 0;
  for (let i = 0; i < NM; i++) {
    const d = Math.max(db[i], db[i + 1]), k = Math.floor(i / 2);
    let m = d < -38 ? 'rest' : d < -28 ? set[0][k % set[0].length] : d < -19 ? set[1][k % set[1].length] : d < -12 ? set[2][k % set[2].length] : set[3][k % set[3].length];
    if (hold > 0 && m !== 'rest') { m = prev; hold--; } else if (m !== prev) hold = 1;
    out.push(m); prev = m;
  }
  return out;
}
const cMouth = mouthTrack(rmsList(path.join(here, 'narr.wav')), [['M', 'S', 'S'], ['E', 'S', 'L', 'U'], ['E', 'O', 'A', 'F'], ['A', 'A', 'O', 'E']]);
const sMouth = mouthTrack(rmsList(path.join(here, 'spray.wav')), [['s'], ['s', 'o'], ['m', 'o', 's'], ['m', 'm', 'o']]);

// ------------------------------------------------------------------ 2. art
const cactusDefs = fs.readFileSync(path.join(ENG, 'cactus_defs.part'), 'utf8');
const sprSrc = fs.readFileSync(path.join(ROOT, 'characters', 'spray', 'spray_poses.svg'), 'utf8');
const sprayDefs = sprSrc.slice(sprSrc.indexOf('<defs>'), sprSrc.indexOf('</style>') + 8)
  .replace(/id="([^"]+)"/g, 'id="s_$1"').replace(/href="#([^"]+)"/g, 'href="#s_$1"').replace(/url\(#([^)]+)\)/g, 'url(#s_$1)')
  .replace(/\.lbl\{[^}]*\}|\.ttl\{[^}]*\}/g, '');
const clock = fs.readFileSync(path.join(ENG, 'clock_overlay.part'), 'utf8');
const bg = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'locations', 'loc_living_room.svg')).toString('base64');
const au = 'data:audio/wav;base64,' + fs.readFileSync(path.join(here, 'opening_audio.wav')).toString('base64');

const C_MOUTHS = {
  rest: `<path d="M-6,-159 Q0,-156 6,-159" fill="none" stroke-width="1.9"/>`,
  A: `<path d="M-9,-164 Q0,-166 9,-164 Q9,-149 0,-148 Q-9,-149 -9,-164Z" fill="#7E2430" stroke-width="1.6"/><path d="M-7.5,-164.5 H7.5 V-162 Q0,-161 -7.5,-162Z" fill="#fff" stroke="none"/><path d="M-5,-151 Q0,-155 5,-151 Q0,-148.5 -5,-151Z" fill="#E8706A" stroke="none"/>`,
  E: `<path d="M-11,-162 Q0,-165 11,-162 Q9,-153 0,-152 Q-9,-153 -11,-162Z" fill="#7E2430" stroke-width="1.6"/><path d="M-9,-162.5 Q0,-164.5 9,-162.5 L8.5,-159.5 Q0,-161 -8.5,-159.5Z" fill="#fff" stroke="none"/><path d="M-7,-154 Q0,-155.5 7,-154 L6.5,-155.8 Q0,-157 -6.5,-155.8Z" fill="#fff" stroke="none"/>`,
  O: `<ellipse cx="0" cy="-157" rx="5.5" ry="7" fill="#7E2430" stroke-width="1.6"/><path d="M-3,-152 Q0,-154.5 3,-152 Q0,-150.5 -3,-152Z" fill="#E8706A" stroke="none"/>`,
  U: `<ellipse cx="0" cy="-157" rx="4.2" ry="4" fill="#D9703F" stroke-width="1.8"/><ellipse cx="0" cy="-157" rx="1.8" ry="1.7" fill="#7E2430" stroke="none"/>`,
  M: `<path d="M-7,-158 Q0,-155.5 7,-158" fill="none" stroke-width="2.4"/><path d="M-7,-158 l-1.5,-1 M7,-158 l1.5,-1" stroke-width="1.2"/>`,
  F: `<path d="M-8,-161 Q0,-163 8,-161 Q7,-154 0,-153.5 Q-7,-154 -8,-161Z" fill="#7E2430" stroke-width="1.6"/><path d="M-6.5,-161.5 H6.5 V-157.5 Q0,-156.5 -6.5,-157.5Z" fill="#fff" stroke-width="0.9"/><path d="M-7,-156.5 Q0,-154 7,-156.5" fill="none" stroke="#C44C5A" stroke-width="2"/>`,
  L: `<path d="M-8,-163 Q0,-165 8,-163 Q8,-150 0,-149.5 Q-8,-150 -8,-163Z" fill="#7E2430" stroke-width="1.6"/><path d="M-6.5,-163.5 H6.5 V-161 Q0,-160 -6.5,-161Z" fill="#fff" stroke="none"/><path d="M-3.5,-151 Q-4,-158 0,-160.5 Q4,-158 3.5,-151Z" fill="#E8706A" stroke-width="1"/>`,
  S: `<path d="M-10,-161 Q0,-163.5 10,-161 Q8,-153.5 0,-153 Q-8,-153.5 -10,-161Z" fill="#fff" stroke-width="1.6"/><path d="M-9,-157.3 Q0,-158.5 9,-157.3" fill="none" stroke-width="1"/><path d="M-4,-161.8 V-153.5 M4,-161.8 V-153.5" stroke-width="0.8"/>`,
  zz: `<path d="M-5,-157.6 q2.5,-1.4 5,0 q2.5,1.4 5,0" fill="none" stroke-width="1.8"/>`, // tired squiggle (red-eye state, silent)
};
const cMouthSvg = Object.entries(C_MOUTHS).map(([k, v]) => `<g id="cm_${k}" style="display:none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${v}</g>`).join('');
// spray mouths (head-local, unscaled): smirk / small / mid / round / evil grin
const S_MOUTHS = {
  rest: `<path d="M-8,-172 Q0,-168 9,-175" fill="none" stroke-width="2.2"/>`,
  s: `<path d="M-6,-173 Q0,-171 7,-174 Q5,-167.5 0,-167 Q-4,-167.5 -6,-173Z" fill="#7E2430" stroke-width="1.6"/>`,
  m: `<path d="M-7,-174 Q0,-172 8,-175 Q7,-164 0,-163.5 Q-6,-164 -7,-174Z" fill="#7E2430" stroke-width="1.6"/><path d="M-3,-166 Q1,-168.5 4,-166 Q1,-164.5 -3,-166Z" fill="#E8706A" stroke="none"/>`,
  o: `<ellipse cx="0.5" cy="-169.5" rx="3.6" ry="4.6" fill="#7E2430" stroke-width="1.6"/>`,
  grin: `<path d="M-10,-175 Q0,-169 11,-176 Q1,-160 -10,-175Z" fill="#fff" stroke-width="1.6"/><path d="M-6,-173 V-167.5 M-1,-171.6 V-164.6 M4,-172.4 V-165.2" stroke-width="1"/>`,
};
const sMouthSvg = pre => Object.entries(S_MOUTHS).map(([k, v]) => `<g id="${pre}_${k}" style="display:none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">${v}</g>`).join('');
const SP = '#4A4A58';
const limb = (id, col, w = 'lo', iw = 8) => `<path id="${id}o" class="${w}"/><path id="${id}i" fill="none" stroke="${col}" stroke-width="${iw}" stroke-linecap="round" stroke-linejoin="round"/>`;
const sHead = pre => `<g id="${pre}_head"><use href="#s_neck"/><g transform="translate(0,-150) scale(1.15) translate(0,150)"><use href="#s_shell"/><use href="#s_fEvilRest"/>${sMouthSvg(pre)}<use href="#s_bow"/></g></g>`;

// ---- phone video (shot 4), drawn in frame space; the video content lives in screen space shifted by -80
const vid = `
<svg id="vid" viewBox="0 0 1920 1080" width="1920" height="1080" style="display:none">
 <defs>
  <radialGradient id="vSpill" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#6FA4FF" stop-opacity=".35"/><stop offset="1" stop-color="#6FA4FF" stop-opacity="0"/></radialGradient>
  <clipPath id="vclip"><rect x="712" y="52" width="496" height="1016" rx="46"/></clipPath>
  <linearGradient id="vTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
 </defs>
 <rect width="1920" height="1080" fill="#080B1E"/>
 <ellipse cx="960" cy="560" rx="760" ry="620" fill="url(#vSpill)"/>
 <g id="vPhone">
  <rect x="690" y="30" width="540" height="1060" rx="64" fill="#1E1E26" stroke="${INK}" stroke-width="6"/>
  <g clip-path="url(#vclip)">
   <rect x="712" y="52" width="496" height="1016" fill="#45B8A6"/>
   <g id="vContent"><g transform="translate(0,-80)">
    <rect x="700" y="132" width="520" height="760" fill="#45B8A6"/>
    <path d="M700,600 H1220" stroke="#3CA191" stroke-width="3"/>
    <g transform="translate(790,330) rotate(-6)"><rect x="-80" y="-56" width="160" height="112" fill="#2FA84F" stroke="${INK}" stroke-width="4"/><path d="M-66,0 L0,-46 L66,0 L0,46Z" fill="#FFD23F" stroke="${INK}" stroke-width="2"/><circle r="26" fill="#2D4FA0" stroke="${INK}" stroke-width="2"/><path d="M-25,-6 Q0,-14 25,4" fill="none" stroke="#fff" stroke-width="5"/><rect x="-92" y="-66" width="26" height="12" fill="#F3E6C4" opacity=".9" transform="rotate(-30 -79 -60)"/><rect x="66" y="-66" width="26" height="12" fill="#F3E6C4" opacity=".9" transform="rotate(30 79 -60)"/></g>
    <g transform="translate(1150,560)"><path d="M-22,60 L22,60 L16,110 L-16,110Z" fill="#C9673A" stroke="${INK}" stroke-width="4"/><path d="M0,60 Q-30,20 -24,-20 M0,60 Q4,10 0,-34 M0,60 Q30,24 30,-12" fill="none" stroke="#2E8B3E" stroke-width="10" stroke-linecap="round"/></g>
    <!-- stickman -->
    <g stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">
     <path d="M1000,556 V900"/>
     <path id="vArmL" d="M1000,628 Q940,700 926,792"/>
     <path id="vArmR" d="M1000,628 Q1080,720 1100,760"/>
    </g>
    <circle cx="1000" cy="498" r="58" fill="#fff" stroke="${INK}" stroke-width="7"/>
    <path d="M944,486 Q960,436 1008,440 Q1052,444 1058,486 Q1030,462 990,466 Q960,468 944,486Z" fill="${INK}"/>
    <g id="vFaceBusy"><circle cx="980" cy="502" r="6.5" fill="${INK}"/><circle cx="1012" cy="502" r="6.5" fill="${INK}"/><path d="M966,484 L990,492 M1004,492 L1026,484" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M984,534 Q1000,530 1014,535" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><ellipse cx="1016" cy="540" rx="8" ry="6.5" fill="#F07E8A" stroke="${INK}" stroke-width="3"/><path d="M1052,462 q-7,10 0,14 q7,-4 0,-14Z" fill="#9FD8FF" stroke="${INK}" stroke-width="2.5"/></g>
    <g id="vFaceProud" style="display:none"><path d="M974,500 q7,-8 14,0 M1006,500 q7,-8 14,0" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M980,526 Q1000,550 1020,526Z" fill="#7E2430" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
    <!-- banana: fruit + three peel strips (pivot at the bottom) -->
    <path d="M908,772 C904,700 902,650 912,604 Q920,592 930,604 C942,650 942,700 940,772 Z" fill="#FFF1C1" stroke="${INK}" stroke-width="4"/>
    <g id="vStripM"><path d="M920,772 C918,700 916,650 920,598 L930,600 C932,650 932,700 930,772 Z" fill="#FFD84A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="919" y="586" width="12" height="16" rx="3" fill="#6B4A2A" stroke="${INK}" stroke-width="3"/></g>
    <g id="vStripL"><path d="M908,772 C902,700 898,650 910,602 L920,598 C916,650 918,700 922,772 Z" fill="#FFD84A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
    <g id="vStripR"><path d="M928,772 C930,700 934,650 932,602 Q930,598 938,604 C946,650 946,700 942,772 Z" fill="#F7CC3A" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
    <circle cx="926" cy="794" r="14" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <!-- pliers: jaw tip at origin, pointing -x; rivet at 40,0 -->
    <g id="vPliers">
     <g id="vJawU"><path d="M42,-5 Q20,-9 0,-3 L1,1 Q20,-2 42,3Z" fill="#A9AFB8" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M44,-3 Q90,-12 134,-20 L136,-9 Q92,-1 46,5Z" fill="#D8342C" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>
     <g id="vJawD"><path d="M42,5 Q20,9 0,3 L1,-1 Q20,2 42,-3Z" fill="#9097A1" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/><path d="M44,3 Q90,12 134,20 L136,9 Q92,1 46,-5Z" fill="#B82A24" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></g>
     <circle cx="42" cy="0" r="6" fill="#C9CED6" stroke="${INK}" stroke-width="3"/>
    </g>
    <circle id="vHandR" r="14" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <rect x="700" y="880" width="520" height="300" fill="#C98A4B"/><path d="M700,880 H1220" stroke="${INK}" stroke-width="6"/><path d="M700,896 H1220" stroke="#A86E36" stroke-width="5"/>
   </g></g>
   <rect x="712" y="52" width="496" height="170" fill="url(#vTop)"/>
   <text x="1186" y="112" font-family="Segoe UI,Tahoma,sans-serif" font-weight="800" font-size="31" fill="#fff" text-anchor="start" direction="rtl">تقشير موزة بالكمّاشة (الجزء ٣)</text>
   <text x="1186" y="150" font-family="Segoe UI,Tahoma,sans-serif" font-weight="600" font-size="22" fill="#E8F4F2" text-anchor="start" direction="rtl">جوزيه · ٣ مشاهدات</text>
   <g transform="translate(1166,800)" stroke="${INK}" stroke-width="3"><path d="M0,10 C-28,-8 -16,-30 0,-16 C16,-30 28,-8 0,10Z" fill="#fff"/><text y="44" font-family="Segoe UI,Tahoma" font-weight="800" font-size="22" fill="#fff" stroke="none" text-anchor="middle">&#x202B;٢&#x202C;</text>
    <path d="M-18,76 h36 v26 h-20 l-10,10 v-10 h-6Z" fill="#fff" transform="translate(0,4)"/><text y="146" font-family="Segoe UI,Tahoma" font-weight="800" font-size="22" fill="#fff" stroke="none" text-anchor="middle">&#x202B;٠&#x202C;</text></g>
   <rect x="736" y="1036" width="448" height="7" rx="3.5" fill="#ffffff" opacity=".35"/><rect id="vProg" x="736" y="1036" width="120" height="7" rx="3.5" fill="#FF5A5A"/><circle id="vProgDot" cx="856" cy="1039.5" r="9" fill="#FF5A5A" stroke="#fff" stroke-width="2"/>
  </g>
  <rect x="900" y="56" width="120" height="22" rx="11" fill="#1E1E26"/>
 </g>
 <g id="vHands" stroke="${INK}" stroke-width="7" stroke-linecap="round">
  <path d="M520,1130 Q600,980 690,900" fill="none" stroke-width="44"/><path d="M520,1130 Q600,980 690,900" fill="none" stroke="#F07E74" stroke-width="30"/><circle cx="700" cy="890" r="44" fill="#F07E74"/>
  <path d="M1400,1130 Q1320,990 1232,910" fill="none" stroke-width="44"/><path d="M1400,1130 Q1320,990 1232,910" fill="none" stroke="#F07E74" stroke-width="30"/><circle cx="1222" cy="902" r="44" fill="#F07E74"/>
 </g>
</svg>`;

// ---- logo (shot 8): a notebook page slides in; highlighter, the word written right-to-left, tape, cactus lands on the alef
// font: Graphic School (brand/fonts). Alef stem / shadda positions were measured in Chrome for x=960 y=770 size 230.
const GS_FONT = fs.readFileSync(path.join(ROOT, 'brand', 'fonts', 'Graphic_School_Regular.ttf')).toString('base64');
const potG = cactusDefs.slice(cactusDefs.indexOf('<g id="potG">'), cactusDefs.indexOf('</g>', cactusDefs.indexOf('<rect x="-6" y="-150"')) + 4);
const potNN = potG.replace('id="potG"', 'id="potNN"').replace(/<rect x="-6" y="-150"[^>]*>/, '').replace(/<path d="M-6,-150 V-141 M6,-150 V-141"[^>]*>/, '');
const LG = { ax: 914.4, atop: 618, sh: { x: 974, y: 615, w: 46, h: 33, dx: 48, dy: 22 } };
const DOOD = {
  moon: '<path d="M14,-22 A24,24 0 1,0 22,14 A18,18 0 1,1 14,-22Z"/>',
  zzz: '<path d="M-20,-18 H0 L-20,2 H0 M6,-30 H20 L6,-16 H20 M24,-40 H33 L24,-31 H33"/>',
  clock: '<circle r="22"/><path d="M0,0 V-13 M0,0 L9,5 M-14,-26 l-6,-6 M14,-26 l6,-6"/><path d="M-12,22 l-5,7 M12,22 l5,7"/>',
  phone: '<rect x="-13" y="-22" width="26" height="44" rx="5"/><path d="M-4,16 H4"/>',
  star: '<path d="M0,-18 L5,-6 L18,-5 L8,4 L11,17 L0,10 L-11,17 L-8,4 L-18,-5 L-5,-6Z"/>',
};
const doodles = [['moon',230,170,1.4,-12],['zzz',420,300,1.2,0],['clock',180,520,1.5,8],['phone',330,800,1.3,-14],['star',560,120,1,10],['star',120,880,0.9,0],
 ['clock',1720,190,1.3,-10],['moon',1560,420,1.1,18],['zzz',1760,640,1.3,0],['phone',1610,860,1.4,12],['star',1380,110,1.1,-8],['star',1830,950,0.9,0],['zzz',700,960,1,0],['moon',1250,980,1,0]]
 .map(([k, x, y, sc, r]) => '<g transform="translate(' + x + ',' + y + ') rotate(' + r + ') scale(' + sc + ')">' + DOOD[k] + '</g>').join('');
const ruled = Array.from({ length: 19 }, (_, k) => '<line x1="0" x2="1920" y1="' + (150 + k * 52) + '" y2="' + (150 + k * 52) + '" stroke="#AFC8E0" stroke-width="2.5"/>').join('');
const rings = Array.from({ length: 20 }, (_, k) => { const x = 70 + k * 94; return '<ellipse cx="' + x + '" cy="62" rx="13" ry="11" fill="#3A3A48"/><path d="M' + (x - 6) + ',62 C' + (x - 30) + ',20 ' + (x + 30) + ',-10 ' + (x + 8) + ',58" fill="none" stroke="#9097A6" stroke-width="7" stroke-linecap="round"/>'; }).join('');
const WORD_T = (w) => '<text x="960" y="770" font-family="GS" font-size="230" text-anchor="middle" fill="#6DBE5A" filter="url(#lgOut)">' + w + '</text>';
const logoInner = `
 <defs>${potNN}
  <filter id="lgOut" x="-10%" y="-30%" width="120%" height="170%"><feMorphology in="SourceAlpha" operator="dilate" radius="8" result="d"/><feFlood flood-color="${INK}"/><feComposite in2="d" operator="in" result="ol"/><feMerge><feMergeNode in="ol"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="lgBrush" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.018 0.09" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="34" xChannelSelector="R" yChannelSelector="G"/></filter>
  <filter id="lgWob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence id="lgWobT" type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>
  <filter id="lgGrain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.07 0"/></filter>
  <linearGradient id="lgEdge" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
  <clipPath id="lgHlClip"><rect id="lgHlR" x="1400" y="560" width="0" height="320"/></clipPath>
  <clipPath id="lgWClip"><rect id="lgWR" x="1360" y="540" width="0" height="380"/></clipPath>
  <clipPath id="lgShC"><rect x="${LG.sh.x - 9}" y="${LG.sh.y - 9}" width="${LG.sh.w + 18}" height="${LG.sh.h + 18}"/></clipPath>
 </defs>
 <g id="lgAll">
  <rect x="-70" y="0" width="70" height="1080" fill="url(#lgEdge)"/>
  <rect width="1920" height="1080" fill="#FBF6EA"/>${ruled}
  <line x1="1740" x2="1740" y1="100" y2="1080" stroke="#E58A8A" stroke-width="3"/><line x1="1750" x2="1750" y1="100" y2="1080" stroke="#E58A8A" stroke-width="2"/>
  <rect width="1920" height="1080" filter="url(#lgGrain)"/>${rings}
  <g fill="none" stroke="#8E96A6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" filter="url(#lgWob)" opacity=".8">${doodles}</g>
  <g clip-path="url(#lgHlClip)"><g filter="url(#lgBrush)" transform="rotate(-3 960 730)"><path d="M590,660 L1330,648 L1345,800 L600,815Z" fill="#FFE45C" opacity=".92"/></g></g>
  <g clip-path="url(#lgWClip)">${WORD_T("صبارة")}<g transform="translate(${LG.sh.dx},${LG.sh.dy})"><g clip-path="url(#lgShC)">${WORD_T("صبّارة")}</g></g></g>
  <g id="lgTape" transform="translate(960,925)"><g transform="translate(-960,-925)"><g filter="url(#lgBrush)" transform="rotate(2 960 930)"><path d="M700,880 L1225,872 L1232,965 L706,972Z" fill="#E7D6A8" opacity=".95"/></g></g>
   <text id="lgNum" x="-250" y="4" font-family="GS" font-size="74" text-anchor="middle" fill="#D93A3A">01</text>
   <text id="lgTtl" x="90" y="4" font-family="GS" font-size="74" text-anchor="middle" fill="${INK}">&#x202B;نوم الظالمين&#x202C;</text></g>
  <g id="lgHead" transform="translate(${LG.ax},${LG.atop + 14})"><g transform="scale(3.6) translate(0,147)"><use href="#cactus"/><use href="#spines"/><use href="#flower"/><use href="#potNN"/><use href="#fHappy"/></g></g>
 </g>`;
const logo = `<svg id="logo" viewBox="0 0 1920 1080" width="1920" height="1080" style="display:none">${logoInner}</svg>`;
fs.mkdirSync(path.join(ROOT, 'brand', 'draft'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'brand', 'draft', 'logo_sabbara_v3.svg'),
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080"><style>@font-face{font-family:GS;src:url(data:font/ttf;base64,${GS_FONT})}</style>${cactusDefs}${logoInner.replace('width="0" height="320"', 'width="900" height="320"').replace('width="0" height="380"', 'width="900" height="380"').replace(/x="1400" y="560"/, 'x="500" y="560"').replace(/x="1360" y="540"/, 'x="460" y="540"')}</svg>`);

// ---- world (living room) layer: clock, spray behind the couch, cactus, spray standing
// cobweb spun ON the cactus (script: she hasn't moved for hours): hub on her upper-left side,
// threads to the top of the cactus, down its side and to the corner of the pot rim. Drawn in front of the body.
const cobweb = (() => {
  const H = [-15, -222], ends = [[-2, -246], [-17, -242], [-24, -225], [-28, -193], [-8, -204]];
  const at = (e, f) => [H[0] + (e[0] - H[0]) * f, H[1] + (e[1] - H[1]) * f];
  let d = ends.map(e => 'M' + H + ' L' + e).join(' ');
  for (const f of [0.32, 0.6, 0.86]) for (let i = 0; i < ends.length - 1; i++) {
    const p = at(ends[i], f), q = at(ends[i + 1], f), m = at([(ends[i][0] + ends[i + 1][0]) / 2, (ends[i][1] + ends[i + 1][1]) / 2], f * 0.8);
    d += ' M' + p.map(v => v.toFixed(1)) + ' Q' + m.map(v => v.toFixed(1)) + ' ' + q.map(v => v.toFixed(1));
  }
  return '<g fill="none" stroke="#FFFFFF" stroke-width=".7" stroke-linecap="round" opacity=".9"><path d="' + d + '"/>' +
    '<path d="M-27,-196 V-186" stroke-width=".5"/><g transform="translate(-27,-185)" stroke="' + INK + '" stroke-width=".55"><path d="M0,0 l-2.6,-1.6 M0,0 l2.6,-1.6 M0,0 l-2.8,1 M0,0 l2.8,1 M0,0 l-2.2,2.4 M0,0 l2.2,2.4"/><circle r="1.6" fill="' + INK + '" stroke="none"/></g></g>';
})();
const world = `
<svg id="world" viewBox="0 0 1920 1080" width="1920" height="1080">
 ${cactusDefs}${sprayDefs}
 <defs><radialGradient id="glow"><stop offset="0" stop-color="#9CC8FF" stop-opacity=".75"/><stop offset="1" stop-color="#9CC8FF" stop-opacity="0"/></radialGradient>
  <clipPath id="cbk"><rect x="0" y="0" width="1920" height="470"/></clipPath></defs>
 ${clock}
 <g clip-path="url(#cbk)"><g id="spB" style="display:none" stroke-linecap="round" stroke-linejoin="round">
  <use href="#s_torso"/>
  ${sHead('sb')}
  ${limb('sbA1', SP, 'ao', 7)}<circle id="sbH1" r="5" fill="${SP}" stroke="${INK}" stroke-width="1.7"/>
  ${limb('sbA2', SP, 'ao', 7)}<circle id="sbH2" r="5" fill="${SP}" stroke="${INK}" stroke-width="1.7"/>
  <path id="sbLines" class="ink" d="M-38,-176 q-6,2 -8,8 M-40,-166 q-6,0 -9,5 M-36,-184 q-5,-2 -9,0" stroke-width="1.4"/>
 </g></g>
 <g id="actor" stroke-linecap="round" stroke-linejoin="round" stroke="${INK}">
  <ellipse cx="0" cy="2" rx="52" ry="7" fill="#000" opacity=".28" stroke="none"/>
  <g id="body" filter="url(#wob)">
   <g transform="translate(0,62)"><use href="#torsoG"/></g>
   <path class="lo" d="M-6,-14 Q-44,-24 -38,-6 Q-32,2 -2,-3"/><path class="li" d="M-6,-14 Q-44,-24 -38,-6 Q-32,2 -2,-3"/>
   <path class="lo" d="M6,-14 Q44,-24 38,-6 Q32,2 2,-5"/><path class="li" d="M6,-14 Q44,-24 38,-6 Q32,2 2,-5"/>
   <use href="#shoeSide" transform="translate(4,-1) scale(0.85)"/><use href="#shoeSide" transform="translate(-4,-3) scale(-0.85,0.85)"/>
   <g transform="translate(0,62)">
    <g id="cHead">
     <use href="#neck"/><use href="#head"/>
     <ellipse id="ewL" cx="-10" cy="-174" rx="6.2" ry="7" fill="#fff" stroke="${INK}" stroke-width="1.5"/><ellipse id="ewR" cx="10" cy="-174" rx="6.2" ry="7" fill="#fff" stroke="${INK}" stroke-width="1.5"/>
     <path id="cVeins" style="display:none" d="M-15.6,-175.4 l3,.8 M-15.4,-171 l3,-1 M-4.6,-176 l-2.6,1 M15.6,-175.4 l-3,.8 M15.4,-171 l-3,-1 M4.6,-176 l2.6,1" stroke="#D8342C" stroke-width=".9"/>
     <circle id="pL" r="3" fill="${INK}" stroke="none"/><circle id="pR" r="3" fill="${INK}" stroke="none"/>
     <circle id="hL" r="1" fill="#fff" stroke="none"/><circle id="hR" r="1" fill="#fff" stroke="none"/>
     <path id="cLid" fill="#D9703F" stroke="none"/><path id="cLidLn" fill="none" stroke="${INK}" stroke-width="2"/>
     <path id="cBags" style="display:none" d="M-16,-165.6 q6,3 12,0 M4,-165.6 q6,3 12,0" fill="none" stroke="#6B2A3A" stroke-width="1.7" opacity=".7"/>
     <g id="cBlush" stroke="none"><ellipse cx="-17" cy="-163" rx="4" ry="2" fill="#F07E74" opacity="0.7"/><ellipse cx="17" cy="-163" rx="4" ry="2" fill="#F07E74" opacity="0.7"/></g>
     <path id="cBrow" fill="none" stroke="${INK}" stroke-width="1.8"/>
     ${cMouthSvg}
    </g>
    <g id="cPhone"><rect x="-11" y="-121" width="22" height="34" rx="3.5" fill="#222" stroke="${INK}" stroke-width="1.6"/><rect id="cScreen" x="-8.5" y="-117.5" width="17" height="26" rx="1.5" fill="#BFE0FF" stroke="none"/></g>
    <path id="cALo" class="ao"/><path id="cALi" class="ai"/><circle id="cHL" class="hd" r="5.2"/>
    <path id="cARo" class="ao"/><path id="cARi" class="ai"/><circle id="cHR" class="hd" r="5.2"/>
    <g id="cTap" style="display:none" transform="translate(0,-150)"><rect x="-26" y="-14" width="52" height="24" rx="12" fill="#FFF4D6" stroke="${INK}" stroke-width="1.6"/><path d="M-12,-7 L-2,-1 L-12,5Z M-2,-7 L8,-1 L-2,5Z M9,-7 V5" fill="${INK}" stroke="${INK}" stroke-width="1.2"/></g>
   </g>
  </g>
  <circle id="glowC" cx="0" cy="-95" r="48" stroke="none" fill="url(#glow)" style="mix-blend-mode:screen"/>
 </g>
 <ellipse id="spGlow" cx="790" cy="560" rx="190" ry="290" fill="url(#glow)" opacity=".5" style="display:none;mix-blend-mode:screen"/>
 <g id="spS" style="display:none" filter="url(#s_wob)" stroke-linecap="round" stroke-linejoin="round">
  <ellipse cx="0" cy="0" rx="34" ry="4" fill="#000" opacity=".3"/>
  <path class="lo" d="M-6,-74 Q-10,-40 -14,-9"/><path d="M-6,-74 Q-10,-40 -14,-9" fill="none" stroke="${SP}" stroke-width="8"/>
  <path class="lo" d="M6,-74 Q10,-40 14,-9"/><path d="M6,-74 Q10,-40 14,-9" fill="none" stroke="${SP}" stroke-width="8"/>
  <use href="#s_shoe" transform="translate(-14,0)"/><use href="#s_shoe" transform="translate(14,0) scale(-1,1)"/>
  <g id="ssUp"><use href="#s_torso"/>${sHead('ss')}
   ${limb('ssA1', SP, 'ao', 7)}<circle id="ssH1" r="5" fill="${SP}" stroke="${INK}" stroke-width="1.7"/>
   ${limb('ssA2', SP, 'ao', 7)}<circle id="ssH2" r="5" fill="${SP}" stroke="${INK}" stroke-width="1.7"/>
   <path id="ssRub" class="ink" d="M-14,-118 q-4,-3 -2,-7 M14,-116 q4,-3 2,-7" stroke-width="1.4"/></g>
 </g>
</svg>`;

// ------------------------------------------------------------------ 3. page
const html = `<!DOCTYPE html>
<html lang="ar"><head><meta charset="utf-8"><title>صبّارة 01 | الافتتاحية</title>
<style>
 @font-face{font-family:GS;src:url(data:font/ttf;base64,${GS_FONT})}
 html,body{margin:0;height:100%;background:#000;overflow:hidden}
 #wrap{position:absolute;left:50%;top:50%;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:#000}
 #cam{position:absolute;inset:0;transform-origin:0 0}
 #bg{position:absolute;inset:0;width:1920px;height:1080px}
 #night{position:absolute;inset:0;background:radial-gradient(ellipse var(--rx) var(--ry) at var(--gx) var(--gy),rgba(90,150,255,0),rgba(8,12,40,.8) 70%);mix-blend-mode:multiply;pointer-events:none}
 #tint{position:absolute;inset:0;background:#0b1440;opacity:.35;mix-blend-mode:color;pointer-events:none}
 svg{position:absolute;inset:0;overflow:visible}
 #vid,#logo{overflow:hidden}
 #black{position:absolute;inset:0;background:#000;pointer-events:none}
 #play{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);font:700 34px Segoe UI,Tahoma;padding:22px 46px;border:0;border-radius:40px;background:#6FB25C;color:#2A1810;cursor:pointer;z-index:9}
</style></head><body>
<div id="wrap"><div id="cam"><img id="bg" src="${bg}"><div id="tint"></div><div id="night"></div>${world}</div>
${vid}${logo}<svg id="stamp" viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;left:0;top:0;opacity:0;pointer-events:none">
 <g id="stampG" transform="translate(1380,300) rotate(-8)">
  <rect x="-330" y="-110" width="660" height="220" rx="26" fill="none" stroke="#D93A3A" stroke-width="16"/>
  <rect x="-306" y="-86" width="612" height="172" rx="16" fill="none" stroke="#D93A3A" stroke-width="5"/>
  <text y="-8" text-anchor="middle" font-family="GS" font-size="70" fill="#D93A3A">&#x202B;قصة حقيقية&#x202C;</text>
  <text y="62" text-anchor="middle" font-family="GS" font-size="40" fill="#D93A3A">&#x202B;والله العظيم!&#x202C;</text></g></svg>
<div id="flash" style="position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none"></div><div id="black"></div></div>
<button id="play">▶ شغّل</button><audio id="au" src="${au}" preload="auto"></audio>
<script>
const CM=${JSON.stringify(cMouth)}, SM=${JSON.stringify(sMouth)}, DUR=${DUR};
${fs.readFileSync(path.join(here, 'scene.js'), 'utf8')}
</script></body></html>`;
fs.writeFileSync(path.join(here, 'opening.html'), html);
console.log('ok  html', (html.length / 1e6).toFixed(1) + 'MB', ' cactus mouth changes', cMouth.filter((m, i) => m !== cMouth[i - 1]).length, ' spray', sMouth.filter((m, i) => m !== sMouth[i - 1]).length);
