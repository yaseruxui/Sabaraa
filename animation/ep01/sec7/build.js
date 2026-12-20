// Episode 01 — section 7 «الحكمة والختام»: builds sec7.html (+ mixed audio) driven by window.render(t).
// Usage: node build.js   -> sec7.html, sec7_audio.wav
// Audio: Veda full 202.40–215.45 at T=0 · spray (Bodi 12.70–14.70, muffled from the kitchen) at T=14.3
//        Veda full 216.75–219.19 at T=17.0 · end card from T=20.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const here = __dirname, ROOT = path.join(here, '..', '..', '..'), ENG = path.join(here, '..', '..', 'engine');
const { character } = require(path.join(ENG, 'poselib.js'));
const DUR = 32.0;
const ff = args => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const V = f => path.join(ROOT, 'voices', 'ep01', f);

// ------------------------------------------------------------------ 1. audio
const piece = (file, a, b, at, extra = '') => `[${file}]atrim=${a}:${b},asetpts=N/SR/TB,aresample=48000,afade=t=in:d=0.03,afade=t=out:st=${(b - a - 0.08).toFixed(2)}:d=0.08${extra},adelay=${Math.round(at * 1000)}:all=1`;
ff(['-i', V('ep01_full_Veda.wav'), '-i', V('ep01_spray_Bodi.wav'), '-i', V('ep01_endcard_Veda.wav'), '-filter_complex',
  [piece(0, 202.40, 215.45, 0) + '[a]', piece(1, 12.70, 14.70, 14.3, ',lowpass=f=520,volume=1.6,aecho=0.6:0.5:24:0.3') + '[b]', piece(0, 216.75, 219.19, 17.0) + '[c]', piece(2, 0, 6.22, 20.7) + '[d]',
   `[a][b][c][d]amix=inputs=4:normalize=0,apad=whole_dur=${DUR}`].join(';'), '-t', DUR, '-ac', 1, path.join(here, 'voice.wav')]);
const bt = (a, b) => `between(t,${a},${b})`;
const note = (t0, f, a, d = 2.6, len = 1.6) => `${bt(t0, t0 + len)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*${d})*min(1,(t-${t0})*40)`;
const noise = (a, b, amp, decay = 0) => `${bt(a, b)}*${amp}*0*${decay ? `exp(-(t-${a})*${decay})` : `sin(PI*(t-${a})/${(b - a).toFixed(3)})`}`;
const whoosh = (a, b, amp) => `${bt(a, b)}*${amp}*0*pow(sin(PI*(t-${a})/${(b - a).toFixed(3)}),2)`;
const click = (t0, a = .25) => `${bt(t0, t0 + .05)}*${a}*0*exp(-(t-${t0})*90)`;
const womp = (t0, f) => `${bt(t0, t0 + .5)}*.07*sin(2*PI*(${f}-${f * .25}*(t-${t0}))*(t-${t0}))*sin(PI*(t-${t0})/0.5)`;
const crickets = (a, b) => `${bt(a, b)}*.016*sin(2*PI*4400*t)*gt(sin(2*PI*28*t),0.2)*gt(sin(2*PI*1.6*t),0)*min(1,(t-${a})*2)*min(1,(${b}-t)*2)`;
const shakes = [0.5, 0.85, 1.2, 1.6, 2.0, 2.6, 3.0, 4.1, 4.3, 4.5, 4.7].map(x => noise(x, x + .14, .07, 25));
const sfx = [
  ...shakes, note(2.5, 1568, .04, 4), note(2.62, 2093, .035, 4),                     // salt, "بتحلّي"
  womp(4.95, 392), womp(5.45, 370), womp(5.95, 311),                                  // "بيبوّظها"
  whoosh(5.8, 6.2, .1), noise(7.2, 7.6, .14, 6),                                      // flashback in, pfff
  whoosh(10.45, 10.75, .1), click(12.06, .3), crickets(12.2, 16.8),                   // cut to night, light switch
  note(18.2, 392, .03, 3), note(20.1, 523, .05, 2), note(20.25, 659, .05, 2), note(20.4, 784, .05, 1.6, 2.5), // blink, end card chime
  note(23.1, 1200, .1, 30, .08), note(23.25, 1568, .07, 3), note(23.4, 2093, .07, 3), note(23.5, 2637, .05, 3), // click «اشترك» + bell
  ...[0, .12, .24, .36, .48].map(k => note(23.6 + k, 2349, .035, 14, .12)),
].join('+');
ff(['-f', 'lavfi', '-i', `aevalsrc='${sfx.replace(/between\(t,([-0-9.e]+),([-0-9.e]+)\)/g, (m, a, b) => `between(t,${a},${b})*min(1,(${b}-t)*25)*min(1,(t-${a})*400)`)}':s=48000:d=${DUR}`, path.join(here, 'sfx.wav')]);
ff(['-i', path.join(here, 'voice.wav'), '-i', path.join(here, 'sfx.wav'), '-filter_complex',
  '[0]aresample=48000[n];[1]volume=0.9[s];[n][s]amix=inputs=2:normalize=0,alimiter=limit=0.95',
  '-ar', 48000, '-ac', 2, '-t', DUR, path.join(here, 'sec7_audio.wav')]);
fs.rmSync(path.join(here, 'voice.wav'));

// ------------------------------------------------------------------ 2. art
const img = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, f)).toString('base64');
const fontB64 = fs.readFileSync(path.join(ROOT, 'brand', 'fonts', 'Graphic_School_Regular.ttf')).toString('base64');
const CAC = character('c', 'characters/cactus/cactus_poses.svg');
const SPR = character('s', 'characters/spray/spray_poses.svg');
const C0 = 'characters/cactus/cactus_poses.svg', C1 = 'characters/cactus/cactus_poses_ep01.svg', C4 = 'characters/cactus/cactus_poses_sec4.svg';
const g = (id, inner, on = false) => `<g id="${id}"${on ? '' : ' style="display:none"'} filter="url(#c_wob)">${inner}</g>`;
const ar = s => `&#x202B;${s}&#x202C;`;

// shot K: kitchen, salting a plate. Shaker ≈ pose (-23,-130), plate ≈ (-35,-100) → world below.
const KX = 700, KY = 985, KS = 2.6, SHK = [KX - 23 * KS, KY - 128 * KS], PLT = [KX - 35 * KS, KY - 101 * KS];
const shotK = `<svg viewBox="0 0 1920 1080">
  <ellipse cx="${KX}" cy="${KY + 4}" rx="150" ry="15" fill="#5A3A1A" opacity=".22"/>
  <g id="cK" transform="translate(${KX},${KY}) scale(${KS})">${g('kSalt', CAC.pose(C1, 6), true)}</g>
  <ellipse id="pile" cx="${PLT[0]}" cy="${PLT[1]}" rx="4" ry="2" fill="#FFFFFF" stroke="#2A1810" stroke-width="2.5"/>
  <g id="grains" fill="#fff" stroke="#2A1810" stroke-width="1">${Array.from({ length: 10 }, (_, i) => `<circle id="gr${i}" r="3.2"/>`).join('')}</g>
  <g id="yuck" opacity="0" fill="none" stroke="#7A8B4A" stroke-width="5" stroke-linecap="round">${[-28, 0, 28].map(d => `<path d="M${PLT[0] + d},${PLT[1] - 20} q-10,-18 0,-34 q10,-16 0,-32"/>`).join('')}</g>
  <defs><clipPath id="fbClip"><circle cx="1480" cy="360" r="230"/></clipPath><radialGradient id="fbG"><stop offset=".6" stop-color="#F7E6C4"/><stop offset="1" stop-color="#D9B98A"/></radialGradient></defs>
  <g id="fb" opacity="0" transform="translate(1480,360) scale(0) translate(-1480,-360)">
    <circle cx="1480" cy="360" r="236" fill="#fff" stroke="#2A1810" stroke-width="8"/>
    <g clip-path="url(#fbClip)"><rect x="1240" y="120" width="480" height="480" fill="url(#fbG)"/>
      <g transform="translate(1480,${360 + 175 * 2.3}) scale(2.3)" filter="url(#c_wob)">${CAC.pose(C4, 1)}</g></g>
    <g transform="translate(1480,640)"><rect x="-120" y="-40" width="240" height="80" rx="40" fill="#FFF6DC" stroke="#2A1810" stroke-width="5"/><text y="18" text-anchor="middle" font-family="GS" font-size="48" fill="#2A1810">${ar('جربتها')}</text></g>
  </g>
</svg>`;

// shot N: living room at night. Clock face (900,200) r46 gets 11:00 hands; switch wall left of the window.
const NX = 1060, NY = 905, NS = 2.4, BX = 410, BY = 744, BS = 2.0;
const shotN = `<svg viewBox="0 0 1920 1080">
  <g transform="translate(900,200)"><circle r="44" fill="#928F92"/><path d="M0,0 L-14,-24 M0,0 V-36" stroke="#2A1810" stroke-width="5" stroke-linecap="round"/><circle r="5" fill="#2A1810"/></g>
  <g id="cSw" transform="translate(${NX},${NY}) scale(${NS})">${g('nSwitch', CAC.pose(C1, 7), true)}</g>
  <g id="cBed" style="display:none" transform="translate(${BX},${BY}) scale(${BS})">${g('nBed', CAC.pose(C1, 8), true)}</g>
</svg>`;
const shotNtop = `<svg viewBox="0 0 1920 1080"><g id="muff" opacity="0" transform="translate(1680,520)">
  <text text-anchor="middle" font-family="GS" font-size="64" fill="#9AA3B5" stroke="#0E1538" stroke-width="6" paint-order="stroke" opacity=".85">${ar('فيديو... كمان...')}</text></g></svg>`;

// eyes in the dark: eyes at (848,539) and (1048,539), r ≈ 60 → lids slide over them
const shotE = `<svg viewBox="0 0 1920 1080"><g fill="#05060D">${[848, 1048].map((x, i) => `<rect id="lid${i}" x="${x - 80}" y="${539 - 72}" width="160" height="0"/>`).join('')}</g></svg>`;

// end card: cactus points at the subscribe button; two empty frames where YouTube's end-screen videos go
const slot = (x, y, label, art, id) => `<g transform="translate(${x},${y})"><clipPath id="${id}"><rect x="-300" y="-170" width="600" height="340" rx="28"/></clipPath>
  <g clip-path="url(#${id})">${art}</g><rect x="-300" y="-170" width="600" height="340" rx="28" fill="none" stroke="#FFF6DC" stroke-width="9"/>
  <text y="-205" text-anchor="middle" font-family="GS" font-size="54" fill="#FFF6DC" stroke="#2A1810" stroke-width="10" paint-order="stroke">${ar(label)}</text></g>`;
// «الحلقة الجاية»: teaser of ep02 «واسطة خير» — the spray scheming next to an envelope marked «واسطة»
const artNext = `<rect x="-300" y="-170" width="600" height="340" fill="#3D5A80"/>
  <g fill="#ffffff14">${[-240,-120,0,120,240].map(x => `<rect x="${x - 40}" y="-170" width="40" height="340"/>`).join('')}</g>
  <g transform="translate(-150,185) scale(0.92)" filter="url(#s_wob)">${SPR.pose('characters/spray/spray_poses.svg', 0)}</g>
  <g transform="translate(140,-15) rotate(-8)"><rect x="-120" y="-75" width="240" height="150" rx="10" fill="#F4E3C1" stroke="#2A1810" stroke-width="6"/>
    <path d="M-120,-75 L0,10 L120,-75" fill="none" stroke="#2A1810" stroke-width="6"/><circle cy="10" r="20" fill="#C8372D" stroke="#2A1810" stroke-width="4"/>
    <text y="62" text-anchor="middle" font-family="GS" font-size="40" fill="#2A1810">${ar('واسطة')}</text></g>
  <rect x="-300" y="95" width="600" height="75" fill="#2A1810cc"/>
  <text x="0" y="148" text-anchor="middle" font-family="GS" font-size="54" fill="#FFD54A">${ar('واسطة خير')}</text>
  <g transform="translate(205,-125) rotate(10)"><rect x="-85" y="-32" width="170" height="64" rx="32" fill="#C8372D" stroke="#FFF6DC" stroke-width="5"/><text y="16" text-anchor="middle" font-family="GS" font-size="40" fill="#fff">${ar('قريبًا')}</text></g>`;
// «تابعنا»: the cactus jumping for joy + channel name + bell
const artFollow = `<rect x="-300" y="-170" width="600" height="340" fill="#FFF6DC"/>
  <rect x="-300" y="-170" width="600" height="120" fill="#6FB25C"/>
  <g fill="#ffffff30">${[[-250,-140,18],[-60,-120,12],[120,-150,16],[250,-95,22]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
  <clipPath id="avC"><circle cx="-170" cy="-20" r="108"/></clipPath>
  <circle cx="-170" cy="-20" r="116" fill="#FFF6DC"/><circle cx="-170" cy="-20" r="108" fill="#BFE3A8"/>
  <g clip-path="url(#avC)"><g transform="translate(-170,300) scale(1.75)" filter="url(#c_wob)">${CAC.pose(C0, 0)}</g></g>
  <circle cx="-170" cy="-20" r="108" fill="none" stroke="#2A1810" stroke-width="7"/>
  <text x="105" y="20" text-anchor="middle" font-family="GS" font-size="92" fill="#2A1810">${ar('صبارة')}</text>
  <text x="105" y="70" text-anchor="middle" font-family="GS" font-size="32" fill="#6B5A48">${ar('حكايات لازم نصبر عليها')}</text>
  <g transform="translate(105,125)"><rect x="-120" y="-30" width="240" height="60" rx="30" fill="#D93A3A" stroke="#2A1810" stroke-width="5"/>
    <text x="18" y="13" text-anchor="middle" font-family="GS" font-size="36" fill="#fff">${ar('تابعنا')}</text>
    <g transform="translate(-82,-2) scale(.62)"><path d="M0,-30 c-20,0 -27,16 -27,32 v12 l-9,11 h72 l-9,-11 v-12 c0,-16 -7,-32 -27,-32z" fill="#FFD54A" stroke="#2A1810" stroke-width="6"/><circle cy="31" r="7" fill="#FFD54A" stroke="#2A1810" stroke-width="6"/></g></g>`;
const shotX = `<svg viewBox="0 0 1920 1080">
  <defs><radialGradient id="xVig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#1B1430" stop-opacity=".35"/><stop offset="1" stop-color="#1B1430" stop-opacity=".85"/></radialGradient></defs>
  <rect width="1920" height="1080" fill="url(#xVig)"/>
  <g id="xSlots" opacity="0">${slot(1530, 330, 'الحلقة الجاية', artNext, 'clN')}${slot(1530, 800, 'تابعنا', artFollow, 'clF')}</g>
  <ellipse cx="520" cy="1004" rx="170" ry="18" fill="#000" opacity=".25"/>
  <g id="xCac" transform="translate(520,1000) scale(2.7)" filter="url(#c_wob)">${CAC.pose(C0, 5)}</g>
  <g id="xBub" opacity="0"><path d="M700,170 h420 a40,40 0 0 1 40,40 v120 a40,40 0 0 1 -40,40 h-300 l-110,70 l30,-70 h-40 a40,40 0 0 1 -40,-40 v-120 a40,40 0 0 1 40,-40z" fill="#FFF6DC" stroke="#2A1810" stroke-width="7"/>
    <text x="910" y="295" text-anchor="middle" font-family="GS" font-size="62" fill="#2A1810">${ar('اشترك... وإنت حر')}</text></g>
  <g id="xSub" opacity="0" transform="translate(960,600)">
    <rect id="xSubR" x="-190" y="-62" width="380" height="124" rx="62" fill="#D93A3A" stroke="#2A1810" stroke-width="7"/>
    <text id="xSubT" x="22" y="22" text-anchor="middle" font-family="GS" font-size="62" fill="#fff">${ar('اشترك')}</text>
    <g id="xBell" transform="translate(-118,0)"><path d="M0,-34 c-22,0 -30,18 -30,36 v14 l-10,12 h80 l-10,-12 v-14 c0,-18 -8,-36 -30,-36z" fill="#FFD54A" stroke="#2A1810" stroke-width="5"/><circle cy="34" r="8" fill="#FFD54A" stroke="#2A1810" stroke-width="5"/></g></g>
  <g id="xCur" opacity="0"><path d="M0,0 l0,70 l18,-17 l14,30 l14,-6 l-14,-30 l24,-2z" fill="#fff" stroke="#2A1810" stroke-width="5" stroke-linejoin="round"/></g>
  <g id="xLogo" opacity="0"><text x="520" y="140" text-anchor="middle" font-family="GS" font-size="110" fill="#6FB25C" stroke="#FFF6DC" stroke-width="12" paint-order="stroke">${ar('صبارة')}</text></g>
</svg>`;

// ------------------------------------------------------------------ 3. page
const au = 'data:audio/wav;base64,' + fs.readFileSync(path.join(here, 'sec7_audio.wav')).toString('base64');
const html = `<!DOCTYPE html>
<html lang="ar"><head><meta charset="utf-8"><title>صبّارة 01 | الجزء 7: الحكمة والختام</title>
<style>
 @font-face{font-family:GS;src:url(data:font/ttf;base64,${fontB64}) format('truetype')}
 html,body{margin:0;height:100%;background:#000;overflow:hidden}
 #wrap{position:absolute;left:50%;top:50%;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:#000}
 .L{position:absolute;inset:0;overflow:hidden;display:none}
 .cam{position:absolute;inset:0;transform-origin:0 0}
 .cam>img,.cam>svg,.top>svg{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible}
 .top{position:absolute;inset:0;pointer-events:none}
 #night{position:absolute;inset:0;background:#05061A;opacity:0}
 #black,#flash{position:absolute;inset:0;pointer-events:none} #black{background:#000} #flash{background:#fff;opacity:0}
 #play{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);font:700 34px Segoe UI,Tahoma;padding:22px 46px;border:0;border-radius:40px;background:#6FB25C;color:#2A1810;cursor:pointer;z-index:9}
</style></head><body>
${CAC.defs}${SPR.defs}
<div id="wrap">
 <div class="L" id="LK"><div class="cam" id="CK"><img src="${img('locations/loc_kitchen.svg')}">${shotK}</div></div>
 <div class="L" id="LN"><div class="cam" id="CN"><img src="${img('locations/loc_living_room_night.svg')}">${shotN}<div id="night"></div></div><div class="top">${shotNtop}</div></div>
 <div class="L" id="LE"><div class="cam" id="CE"><img src="${img('locations/scene_eyes_dark.svg')}">${shotE}</div></div>
 <div class="L" id="LX"><div class="cam" id="CX"><img src="${img('locations/loc_living_room.svg')}">${shotX}</div></div>
 <div id="flash"></div><div id="black"></div>
</div>
<button id="play">▶ شغّل</button><audio id="au" src="${au}" preload="auto"></audio>
<script>
const DUR=${DUR}, KX=${KX}, KY=${KY}, KS=${KS}, SHK=${JSON.stringify(SHK)}, PLT=${JSON.stringify(PLT)}, NX=${NX}, NY=${NY}, NS=${NS}, BX=${BX}, BY=${BY}, BS=${BS};
${fs.readFileSync(path.join(here, 'scene.js'), 'utf8')}
</script></body></html>`;
fs.writeFileSync(path.join(here, 'sec7.html'), html);
console.log('ok  html', (html.length / 1e6).toFixed(1) + 'MB');
