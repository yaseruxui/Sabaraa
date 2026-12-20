// Episode 01 — section 6 «النصايح»: builds sec6.html (+ mixed audio) driven by window.render(t).
// Usage: node build.js   -> sec6.html, sec6_audio.wav
// Audio (sentence times from the Gemini transcript of ep01_full_Veda.wav, snapped to the pauses):
//   Veda full 166.40–174.48 at T=0 · spray (Bodi 8.10–12.05, muffled, inside the cupboard) at T=8.3
//   Veda full 177.10–186.30 at T=12.45 · falafel (Finn 5.90–14.89) at T=21.9 · Veda full 189.60–202.30 at T=31.1
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const here = __dirname, ROOT = path.join(here, '..', '..', '..'), ENG = path.join(here, '..', '..', 'engine');
const { character } = require(path.join(ENG, 'poselib.js'));
const DUR = 45.0, FINN_T = 21.9;
const ff = args => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const V = f => path.join(ROOT, 'voices', 'ep01', f);

// ------------------------------------------------------------------ 1. audio
const piece = (file, a, b, at, extra = '') => `[${file}]atrim=${a}:${b},asetpts=N/SR/TB,aresample=48000,afade=t=in:d=0.03,afade=t=out:st=${(b - a - 0.08).toFixed(2)}:d=0.08${extra},adelay=${Math.round(at * 1000)}:all=1`;
ff(['-i', V('ep01_full_Veda.wav'), '-i', V('ep01_spray_Bodi.wav'), '-i', V('ep01_falafel_Finn.wav'), '-filter_complex',
  [piece(0, 166.40, 174.48, 0) + '[a]', piece(1, 8.10, 12.05, 8.3, ',lowpass=f=650,volume=1.7,aecho=0.6:0.5:18:0.25') + '[b]',
   piece(0, 177.10, 186.30, 12.45) + '[c]', piece(2, 5.90, 14.89, FINN_T, ',volume=1.15') + '[d]', piece(0, 189.60, 202.30, 31.1) + '[e]',
   `[a][b][c][d][e]amix=inputs=5:normalize=0,apad=whole_dur=${DUR}`].join(';'), '-t', DUR, '-ac', 1, path.join(here, 'voice.wav')]);
// falafel loudness per 1/24 s (he bobs with his own voice)
ff(['-i', V('ep01_falafel_Finn.wav'), '-af', 'atrim=5.90:14.89,asetpts=N/SR/TB', '-ac', 1, '-ar', 24000, '-f', 's16le', path.join(here, 'finn.raw')]);
const pcm = fs.readFileSync(path.join(here, 'finn.raw')), FM = [];
for (let i = 0; i + 2000 <= pcm.length / 2; i += 1000) { let s = 0; for (let j = 0; j < 1000; j++) { const v = pcm.readInt16LE((i + j) * 2) / 32768; s += v * v; } FM.push(+(20 * Math.log10(Math.sqrt(s / 1000) + 1e-6)).toFixed(1)); }
fs.rmSync(path.join(here, 'finn.raw'));

const bt = (a, b) => `between(t,${a},${b})`;
const note = (t0, f, a, d = 2.6, len = 1.6) => `${bt(t0, t0 + len)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*${d})*min(1,(t-${t0})*40)`;
const noise = (a, b, amp, decay = 0) => `${bt(a, b)}*${amp}*0*${decay ? `exp(-(t-${a})*${decay})` : `sin(PI*(t-${a})/${(b - a).toFixed(3)})`}`;
const whoosh = (a, b, amp) => `${bt(a, b)}*${amp}*0*pow(sin(PI*(t-${a})/${(b - a).toFixed(3)}),2)`;
const thump = (t0, a = .45, f = 70) => `${bt(t0, t0 + .5)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*9)`;
const pop = (t0, a = .1) => `${bt(t0, t0 + .12)}*${a}*sin(2*PI*(900-3000*(t-${t0}))*(t-${t0}))*exp(-(t-${t0})*30)`;
const squeak = (a, b) => `${bt(a, b)}*.035*sin(2*PI*(1900+300*sin(2*PI*7*t))*t)*gt(sin(2*PI*5*t),-0.3)`;
const crickets = (a, b) => `${bt(a, b)}*.014*sin(2*PI*4400*t)*gt(sin(2*PI*28*t),0.2)*gt(sin(2*PI*1.6*t),0)*min(1,(t-${a})*2)*min(1,(${b}-t)*2)`;
const sfx = [
  note(0.2, 523, .05, 3), note(0.35, 659, .05, 3), note(1.15, 784, .045, 3),                       // title
  whoosh(2.25, 2.6, .1), note(2.5, 1046, .04, 4), whoosh(3.0, 3.7, .08), thump(3.75, .2, 140),      // banner 1, phone flies in
  pop(5.39, .12), noise(5.5, 5.6, .04, 30),                                                         // spray pops out
  whoosh(7.45, 7.62, .12), thump(7.62, .6, 60), noise(7.62, 7.9, .25, 18),                          // KICK, door slams
  ...[8.45, 9.35, 10.2, 11.0, 11.7].map(x => thump(x, .3, 85)),                                     // banging from inside
  thump(12.55, .25, 110), note(12.6, 196, .05, 3),                                                  // "لأ."
  whoosh(13.25, 13.6, .1), note(13.6, 1046, .04, 4), squeak(13.9, 15.0), squeak(15.1, 15.8), squeak(16.0, 16.9), // banner 2, marker
  note(15.0, 1568, .05, 3), ...[28.2, 28.6].map(x => thump(x, .15, 160)),                           // ding, pointer taps on «فلافل»
  whoosh(31.0, 31.35, .1), note(31.4, 1046, .04, 4), crickets(31.4, 44.5),                          // banner 3, quiet night
  ...[35.21, 36.11, 36.77, 37.76].map(x => pop(x, .1)),                                             // tip chips
  noise(39.99, 40.4, .06, 8), note(42.6, 1318.5, .05, 4), note(42.75, 1568, .05, 4), note(42.9, 2093, .04, 4), // page flip, «مش بيدوب»
].join('+');
ff(['-f', 'lavfi', '-i', `aevalsrc='${sfx.replace(/between\(t,([-0-9.e]+),([-0-9.e]+)\)/g, (m, a, b) => `between(t,${a},${b})*min(1,(${b}-t)*25)*min(1,(t-${a})*400)`)}':s=48000:d=${DUR}`, path.join(here, 'sfx.wav')]);
ff(['-i', path.join(here, 'voice.wav'), '-i', path.join(here, 'sfx.wav'), '-filter_complex',
  '[0]aresample=48000[n];[1]volume=0.9[s];[n][s]amix=inputs=2:normalize=0,alimiter=limit=0.95',
  '-ar', 48000, '-ac', 2, '-t', DUR, path.join(here, 'sec6_audio.wav')]);

// ------------------------------------------------------------------ 2. art
const img = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, f)).toString('base64');
const fontB64 = fs.readFileSync(path.join(ROOT, 'brand', 'fonts', 'Graphic_School_Regular.ttf')).toString('base64');
const CAC = character('c', 'characters/cactus/cactus_poses.svg'), SPR = character('s', 'characters/spray/spray_poses.svg');
const FAL = character('f', 'characters/falafel/falafel_poses.svg'), ICE = character('i', 'characters/ice/ice_poses.svg');
const C0 = 'characters/cactus/cactus_poses.svg', C1 = 'characters/cactus/cactus_poses_ep01.svg';
const g = (id, inner, on = false, f = 'c') => `<g id="${id}"${on ? '' : ' style="display:none"'} filter="url(#${f}_wob)">${inner}</g>`;
const ar = s => `&#x202B;${s}&#x202C;`;

// title card: the cactus thinking under the question
const TX = 960, TY = 1010, TS = 2.4;
const shotT = `<svg viewBox="0 0 1920 1080"><ellipse cx="${TX}" cy="${TY + 4}" rx="140" ry="14" fill="#5A2A1A" opacity=".25"/>
  <g id="cT" transform="translate(${TX},${TY}) scale(${TS})">${g('pT', CAC.pose(C0, 8), true)}</g>
  <g id="ttl" transform="translate(960,190)"><text text-anchor="middle" font-family="GS" font-size="128" fill="#FFD25A" stroke="#2A1810" stroke-width="12" paint-order="stroke">${ar('طب أعمل إيه؟')}</text></g>
  <g id="ttl2" transform="translate(960,300)" opacity="0"><text text-anchor="middle" font-family="GS" font-size="70" fill="#fff" stroke="#2A1810" stroke-width="9" paint-order="stroke">${ar('تعالوا نشوف')}</text></g>
</svg>`;

// tip banner (one per tip; slides down from the top)
const banner = (id, n, line) => `<g id="${id}" transform="translate(960,-200)">
  <rect x="-640" y="-62" width="1280" height="124" rx="30" fill="#FFF6DC" stroke="#2A1810" stroke-width="7"/>
  <rect x="330" y="-50" width="290" height="100" rx="24" fill="#6FB25C" stroke="#2A1810" stroke-width="5"/>
  <text x="475" y="26" text-anchor="middle" font-family="GS" font-size="64" fill="#fff" stroke="#2A1810" stroke-width="7" paint-order="stroke">${ar('نصيحة ' + n)}</text>
  <text x="-20" y="24" text-anchor="middle" font-family="GS" font-size="56" fill="#2A1810">${ar(line)}</text></g>`;

// shot S: kitchen sink. Door gap (open) ≈ x 903–968, cupboard y 563–933; floor ≈ 935.
const SX = 640, SY = 1000, SS = 2.6;
const shotS = `<svg viewBox="0 0 1920 1080">
  <g id="sprH" style="display:none" transform="translate(990,1080) scale(2.3)" filter="url(#s_wob)">${SPR.pose('characters/spray/spray_poses_ep01.svg', 1)}</g>
  <g id="phone" opacity="0"><rect x="-26" y="-46" width="52" height="92" rx="10" fill="#2D3A55" stroke="#2A1810" stroke-width="5"/><rect x="-18" y="-36" width="36" height="66" rx="4" fill="#7FD3FF"/></g>
  <ellipse cx="${SX}" cy="${SY + 4}" rx="150" ry="15" fill="#5A3A1A" opacity=".22"/>
  <g id="cS" transform="translate(${SX},${SY}) scale(${SS})">${g('sPoint', CAC.pose(C0, 5), true)}${g('sKick', CAC.pose(C1, 5))}${g('sCross', CAC.pose(C0, 6))}</g>
  <g id="bang" opacity="0" stroke="#2A1810" stroke-width="7" stroke-linecap="round"><path d="M990,640 l40,-30 M1000,700 l52,0 M990,760 l40,30 M880,640 l-40,-30 M870,700 l-52,0"/>
    <text x="1080" y="600" font-family="GS" font-size="70" fill="#C8372D" stroke="#2A1810" stroke-width="6" paint-order="stroke">${ar('دُق دُق')}</text></g>
</svg>`;

// shot W: whiteboard lesson. Board writing area at translate(980,220) scale 1.2 → x 1038–1642, y 266–702.
const WX = 600, WY = 1000, WS = 2.6;
const board = fs.readFileSync(path.join(ROOT, 'props', 'prop_whiteboard.svg'), 'utf8').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
  .replace(/id="([^"]+)"/g, 'id="wb_$1"').replace(/url\(#([^)]+)\)/g, 'url(#wb_$1)').replace(/\.(o|l|t|s)\{/g, '.wbx .$1{');
const shotW = `<svg viewBox="0 0 1920 1080">
  <g class="wbx" transform="translate(980,220) scale(1.2)">${board}
    <g id="wClock" transform="translate(170,190)" fill="none" stroke="#2A63C8" stroke-width="7" stroke-linecap="round">
      <path id="wRing" d="M0,-105 A105,105 0 1,1 -0.1,-105" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <g id="wTicks" opacity="0">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${(88 * Math.sin(a)).toFixed(1)},${(-88 * Math.cos(a)).toFixed(1)} L${(78 * Math.sin(a)).toFixed(1)},${(-78 * Math.cos(a)).toFixed(1)}"/>`; }).join('')}</g>
      <path id="wHands" opacity="0" d="M0,0 L-34,-58 M0,0 L0,-82" stroke="#C8372D" stroke-width="9"/></g>
    <text id="w11" x="400" y="225" text-anchor="middle" font-family="GS" font-size="110" fill="#C8372D" opacity="0">11:00</text>
    <text id="wThu" x="300" y="350" text-anchor="middle" font-family="GS" font-size="50" fill="#2A63C8" opacity="0">${ar('كل يوم.. حتى الخميس!')}</text>
  </g>
  <ellipse cx="${WX}" cy="${WY + 4}" rx="140" ry="14" fill="#5A2A1A" opacity=".25"/>
  <g id="fW" transform="translate(${WX},${WY}) scale(${WS})">${g('fTeach', FAL.pose('characters/falafel/falafel_poses_props.svg', 0), true, 'f')}</g>
</svg>`;

// shot I: night, the ice in his armchair reading (armchair is part of the pose). Floor ≈ y 900.
const IX = 1240, IY = 905, IS = 2.3;
const chip = (id, x, y, s, col) => `<g id="${id}" transform="translate(${x},${y}) scale(0)"><rect x="-${s.length * 17 + 40}" y="-48" width="${s.length * 34 + 80}" height="96" rx="48" fill="${col}" stroke="#2A1810" stroke-width="6"/><text y="20" text-anchor="middle" font-family="GS" font-size="54" fill="#2A1810">${ar(s)}</text></g>`;
const shotI = `<svg viewBox="0 0 1920 1080"><ellipse cx="${IX}" cy="${IY + 4}" rx="190" ry="18" fill="#0E1538" opacity=".35"/>
  <g id="iI" transform="translate(${IX},${IY}) scale(${IS})">${g('iRead', ICE.pose('characters/ice/ice_poses_props.svg', 0), true, 'i')}${g('iTurn', ICE.pose('characters/ice/ice_poses_props.svg', 1), false, 'i')}</g>
  ${chip('ch0', 470, 300, 'اقرا كتاب', '#FFE6A8')}${chip('ch1', 420, 430, 'اكتب', '#CDEBC0')}${chip('ch2', 500, 560, 'بص للسقف', '#CFE3FF')}${chip('ch3', 560, 690, 'اتكلم مع البيضة عن 2014', '#FFD3C9')}
  <g id="noMelt" transform="translate(${IX},${IY - 640}) scale(0)"><text text-anchor="middle" font-family="GS" font-size="84" fill="#7FD3FF" stroke="#2A1810" stroke-width="9" paint-order="stroke">${ar('مش بيدوب!')}</text></g>
  <g id="spk" opacity="0">${[[-230, -420], [230, -470], [-170, -620], [260, -260], [-280, -230]].map(([x, y], i) => `<path id="sk${i}" transform="translate(${IX + x},${IY + y})" d="M0,-24 Q4,-4 24,0 Q4,4 0,24 Q-4,4 -24,0 Q-4,-4 0,-24Z" fill="#BFF0FF" stroke="#2A1810" stroke-width="2.4"/>`).join('')}</g>
</svg>`;

// ------------------------------------------------------------------ 3. page
const au = 'data:audio/wav;base64,' + fs.readFileSync(path.join(here, 'sec6_audio.wav')).toString('base64');
const html = `<!DOCTYPE html>
<html lang="ar"><head><meta charset="utf-8"><title>صبّارة 01 | الجزء 6: النصايح</title>
<style>
 @font-face{font-family:GS;src:url(data:font/ttf;base64,${fontB64}) format('truetype')}
 html,body{margin:0;height:100%;background:#000;overflow:hidden}
 #wrap{position:absolute;left:50%;top:50%;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:#000}
 .L{position:absolute;inset:0;overflow:hidden;display:none}
 .cam{position:absolute;inset:0;transform-origin:0 0}
 .cam>img,.cam>svg,.top>svg{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible}
 .top{position:absolute;inset:0;pointer-events:none}
 #dim{position:absolute;inset:0;background:#2A1810;opacity:.35}
 #black,#flash{position:absolute;inset:0;pointer-events:none} #black{background:#000} #flash{background:#fff;opacity:0}
 #play{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);font:700 34px Segoe UI,Tahoma;padding:22px 46px;border:0;border-radius:40px;background:#6FB25C;color:#2A1810;cursor:pointer;z-index:9}
</style></head><body>
${CAC.defs}${SPR.defs}${FAL.defs}${ICE.defs}
<div id="wrap">
 <div class="L" id="LT"><div class="cam" id="CT"><img src="${img('locations/loc_living_room.svg')}"><div id="dim"></div>${shotT}</div></div>
 <div class="L" id="LS"><div class="cam" id="CS"><img id="sinkOpen" src="${img('locations/loc_kitchen_sink_open.svg')}"><img id="sinkShut" style="display:none" src="${img('locations/loc_kitchen_sink.svg')}">${shotS}</div></div>
 <div class="L" id="LW"><div class="cam" id="CW"><img src="${img('locations/loc_living_room.svg')}">${shotW}</div></div>
 <div class="L" id="LI"><div class="cam" id="CI"><img src="${img('locations/loc_living_room_night.svg')}">${shotI}</div></div>
 <div class="top"><svg viewBox="0 0 1920 1080">${banner('b1', 1, 'الموبايل برا أوضة النوم')}${banner('b2', 2, 'نفس الميعاد كل يوم')}${banner('b3', 3, 'مفيش شاشات آخر نص ساعة')}</svg></div>
 <div id="flash"></div><div id="black"></div>
</div>
<button id="play">▶ شغّل</button><audio id="au" src="${au}" preload="auto"></audio>
<script>
const DUR=${DUR}, FINN_T=${FINN_T}, FM=${JSON.stringify(FM)}, SX=${SX}, SY=${SY}, SS=${SS}, WX=${WX}, WY=${WY}, WS=${WS}, IX=${IX}, IY=${IY}, IS=${IS}, TX=${TX}, TY=${TY}, TS=${TS};
${fs.readFileSync(path.join(here, 'scene.js'), 'utf8')}
</script></body></html>`;
fs.writeFileSync(path.join(here, 'sec6.html'), html);
for (const f of ['voice.wav']) fs.rmSync(path.join(here, f), { force: true });
console.log('ok  html', (html.length / 1e6).toFixed(1) + 'MB');
