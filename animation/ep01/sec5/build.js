// Episode 01 — section 5 «اعتراض المشاهد»: builds sec5.html (+ mixed audio) driven by window.render(t).
// Usage: node build.js   -> sec5.html, sec5_audio.wav
// Narration = Veda full file 198.17 s → end (part3 31.6 → 52.62), placed at T=0. Sentence starts are in scene.js.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const here = __dirname, ROOT = path.join(here, '..', '..', '..'), ENG = path.join(here, '..', '..', 'engine');
const { character } = require(path.join(ENG, 'poselib.js'));
const DUR = 21.6;
const ff = args => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const V = f => path.join(ROOT, 'voices', 'ep01', f);

// ------------------------------------------------------------------ 1. audio
ff(['-i', V('ep01_full_Veda.wav'), '-af', `atrim=198.17,asetpts=N/SR/TB,apad=whole_dur=${DUR}`, '-t', DUR, '-ar', 24000, '-ac', 1, path.join(here, 'narr.wav')]);
const bt = (a, b) => `between(t,${a},${b})`;
const note = (t0, f, a, d = 2.6, len = 1.6) => `${bt(t0, t0 + len)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*${d})*min(1,(t-${t0})*40)`;
const noise = (a, b, amp, decay = 0) => `${bt(a, b)}*${amp}*0*${decay ? `exp(-(t-${a})*${decay})` : `sin(PI*(t-${a})/${(b - a).toFixed(3)})`}`;
const whoosh = (a, b, amp) => `${bt(a, b)}*${amp}*0*pow(sin(PI*(t-${a})/${(b - a).toFixed(3)}),2)`;
const thump = (t0, a = .45, f = 70) => `${bt(t0, t0 + .5)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*9)`;
const tick = t0 => `${bt(t0, t0 + .03)}*.12*sin(2*PI*2600*(t-${t0}))*exp(-(t-${t0})*150)`;
const boing = (t0, a = .14) => `${bt(t0, t0 + .7)}*${a}*sin(2*PI*(420+180*sin(2*PI*14*(t-${t0}))*exp(-(t-${t0})*4))*(t-${t0}))*exp(-(t-${t0})*4)`;
const crickets = (a, b) => `${bt(a, b)}*.018*sin(2*PI*4400*t)*gt(sin(2*PI*28*t),0.2)*gt(sin(2*PI*1.6*t),0)*min(1,(t-${a})*2)*min(1,(${b}-t)*2)`;
const sfx = [
  whoosh(0.15, 0.55, .1), note(6.7, 1318.5, .05, 5), note(6.82, 1568, .05, 5),                           // pointing / "8 ساعات"
  whoosh(8.1, 8.5, .1), crickets(8.3, 16.1), ...[9.6, 10.5, 11.4, 12.3, 13.4].map(x => noise(x, x + .08, .05, 40)), // night, spoon clinks
  note(13.3, 523, .05, 4), note(13.45, 659, .05, 4),                                                    // "بيشبّع"
  note(15.0, 392, .06, 2.4, 1.2), note(15.3, 370, .06, 2.0, 1.4),                                       // "بس مش هو"
  whoosh(16.2, 16.6, .12), ...Array.from({ length: 34 }, (_, i) => tick(16.6 + i * (0.1 - i * .0016))), // the clock spins faster and faster
  noise(19.74, 20.0, .3, 14), boing(19.8), boing(20.05, .1), thump(19.74, .4, 90), noise(19.9, 21.2, .025), // it breaks: crack, springs, smoke
].join('+');
ff(['-f', 'lavfi', '-i', `aevalsrc='${sfx.replace(/between\(t,([-0-9.e]+),([-0-9.e]+)\)/g, (m, a, b) => `between(t,${a},${b})*min(1,(${b}-t)*25)*min(1,(t-${a})*400)`)}':s=48000:d=${DUR}`, path.join(here, 'sfx.wav')]);
ff(['-i', path.join(here, 'narr.wav'), '-i', path.join(here, 'sfx.wav'), '-filter_complex',
  '[0]aresample=48000[n];[1]volume=0.9[s];[n][s]amix=inputs=2:normalize=0,alimiter=limit=0.95',
  '-ar', 48000, '-ac', 2, '-t', DUR, path.join(here, 'sec5_audio.wav')]);

// ------------------------------------------------------------------ 2. art
const img = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'locations', f)).toString('base64');
const fontB64 = fs.readFileSync(path.join(ROOT, 'brand', 'fonts', 'Graphic_School_Regular.ttf')).toString('base64');
const CAC = character('c', 'characters/cactus/cactus_poses.svg');
const C0 = 'characters/cactus/cactus_poses.svg', C1 = 'characters/cactus/cactus_poses_ep01.svg';
const g = (id, inner, on = true) => `<g id="${id}"${on ? '' : ' style="display:none"'} filter="url(#c_wob)">${inner}</g>`;

// shot A: day, she points at us (camera-right). feet y=985
const AX = 820, AY = 985, AS = 2.7;
const shotA = `<svg viewBox="0 0 1920 1080"><ellipse cx="${AX}" cy="${AY + 4}" rx="160" ry="16" fill="#5A2A1A" opacity=".25"/>
  <g id="cA" transform="translate(${AX},${AY}) scale(${AS})">${g('pA', CAC.pose(C0, 5))}</g>
  <g id="eight" opacity="0" transform="translate(1340,330)"><circle r="160" fill="#FFF6DC" stroke="#2A1810" stroke-width="6"/>
    <g transform="translate(38,-20)"><circle cx="-38" cy="-30" r="30" fill="#F2B84B" stroke="#2A1810" stroke-width="4"/><g stroke="#2A1810" stroke-width="4" stroke-linecap="round"><path d="M-38,-72 v-12 M-80,-30 h-12 M4,-30 h12 M-68,-60 l-8,-8 M-8,-60 l8,-8"/></g></g>
    <text x="0" y="82" text-anchor="middle" font-family="GS" font-size="74" fill="#C8372D" stroke="#2A1810" stroke-width="7" paint-order="stroke">&#x202B;8 ساعات&#x202C;</text></g>
</svg>`;

// shot B: night, on the couch eating ful (pose couch stripped; real couch: seat top y≈640, floor y≈800, x 96..724)
const BX = 420, BY = 800, BS = 3.0;
const shotB = `<svg viewBox="0 0 1920 1080"><g id="cB" transform="translate(${BX},${BY}) scale(${BS})">${g('pB', CAC.pose(C1, 4))}</g></svg>`;

// shot C: the body clock seen through an x-ray lens on her chest (bio-clock prop: hands + broken bits wrapped so they animate)
let clock = fs.readFileSync(path.join(ROOT, 'props', 'prop_bio_clock.svg'), 'utf8').replace(/\r\n/g, '\n');
const RC = (a, b) => { if (!clock.includes(a)) throw new Error('clock: ' + a.slice(0, 40)); clock = clock.replace(a, b); };
RC('<path d="M300,330 Q340,260 330,200" fill="none" stroke="#2A1810" stroke-width="14" stroke-linecap="round"/><path d="M300,330 L360,360 Q400,380 410,420" fill="none" stroke="#D8342C" stroke-width="10" stroke-linecap="round"/>',
  '<g id="hH"><path d="M300,330 Q340,260 330,200" fill="none" stroke="#2A1810" stroke-width="14" stroke-linecap="round"/></g><g id="mH"><path d="M300,330 L360,360 Q400,380 410,420" fill="none" stroke="#D8342C" stroke-width="10" stroke-linecap="round"/></g>');
RC('<path d="M190,190 L260,280', '<g id="brk" style="display:none"><path d="M190,190 L260,280');
RC('<path d="M120,220 a200,200', '</g><g id="ring"><path d="M120,220 a200,200');
RC('<circle cx="510" cy="300"', '</g><g id="scr" style="display:none"><circle cx="510" cy="300"');
RC('</g></svg>', '</g></g></svg>');
clock = clock.replace(/id="wob"/g, 'id="ckwob"').replace('url(#wob)', 'url(#ckwob)');
const CX = 960, CY = 1000, CS = 2.6, LENS = [CX, CY - 108 * CS];
const shotC = `<svg viewBox="0 0 1920 1080">
  <defs><clipPath id="lensClip"><circle cx="0" cy="0" r="150"/></clipPath>
    <radialGradient id="xr"><stop offset="0" stop-color="#2D6E8E"/><stop offset="1" stop-color="#123049"/></radialGradient></defs>
  <ellipse cx="${CX}" cy="${CY + 4}" rx="160" ry="16" fill="#5A2A1A" opacity=".25"/>
  <g id="cC" transform="translate(${CX},${CY}) scale(${CS})">${g('pC', CAC.pose(C0, 0))}</g>
  <g id="lens" transform="translate(${LENS[0]},${LENS[1]}) scale(0)">
    <circle r="162" fill="#E8F6FF" stroke="#2A1810" stroke-width="8"/><circle r="150" fill="url(#xr)"/>
    <g clip-path="url(#lensClip)"><g opacity=".18" stroke="#BFE8FF" stroke-width="3">${Array.from({ length: 9 }, (_, i) => `<path d="M-160,${-160 + i * 40} H160"/>`).join('')}</g>
      <g id="ckBox" transform="scale(.42) translate(-300,-330)">${clock.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</g></g>
    <path d="M-150,-30 A150,150 0 0,1 -60,-138" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".5"/></g>
  <g id="smoke" opacity="0">${[0, 1, 2, 3].map(i => `<circle id="sm${i}" cx="0" cy="0" r="${26 + i * 8}" fill="#C9CED8" stroke="#2A1810" stroke-width="3" opacity=".85"/>`).join('')}</g>
</svg>`;

// ------------------------------------------------------------------ 3. page
const au = 'data:audio/wav;base64,' + fs.readFileSync(path.join(here, 'sec5_audio.wav')).toString('base64');
const html = `<!DOCTYPE html>
<html lang="ar"><head><meta charset="utf-8"><title>صبّارة 01 | الجزء 5: اعتراض المشاهد</title>
<style>
 @font-face{font-family:GS;src:url(data:font/ttf;base64,${fontB64}) format('truetype')}
 html,body{margin:0;height:100%;background:#000;overflow:hidden}
 #wrap{position:absolute;left:50%;top:50%;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:#000}
 .L{position:absolute;inset:0;overflow:hidden;display:none}
 .cam{position:absolute;inset:0;transform-origin:0 0}
 .cam>img,.cam>svg{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible}
 .tint{position:absolute;inset:0;background:#0E1538;pointer-events:none;opacity:0}
 #black,#flash{position:absolute;inset:0;pointer-events:none} #black{background:#000} #flash{background:#fff;opacity:0}
 #play{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);font:700 34px Segoe UI,Tahoma;padding:22px 46px;border:0;border-radius:40px;background:#6FB25C;color:#2A1810;cursor:pointer;z-index:9}
</style></head><body>
${CAC.defs}
<div id="wrap">
 <div class="L" id="LA"><div class="cam" id="CA"><img src="${img('loc_living_room.svg')}">${shotA}</div></div>
 <div class="L" id="LB"><div class="cam" id="CB"><img src="${img('loc_living_room_night.svg')}">${shotB}</div></div>
 <div class="L" id="LC"><div class="cam" id="CC"><img src="${img('loc_living_room.svg')}"><div class="tint" id="xtint"></div>${shotC}</div></div>
 <div id="flash"></div><div id="black"></div>
</div>
<button id="play">▶ شغّل</button><audio id="au" src="${au}" preload="auto"></audio>
<script>
const DUR=${DUR}, AX=${AX}, AY=${AY}, AS=${AS}, BX=${BX}, BY=${BY}, BS=${BS}, CX=${CX}, CY=${CY}, CS=${CS}, LENS=${JSON.stringify(LENS)};
${fs.readFileSync(path.join(here, 'scene.js'), 'utf8')}
</script></body></html>`;
fs.writeFileSync(path.join(here, 'sec5.html'), html);
console.log('ok  html', (html.length / 1e6).toFixed(1) + 'MB');

// ---- retime onto the real narration (sentence times from the Gemini transcript of ep01_full_Veda.wav)
require(path.join(__dirname, '..', '..', 'engine', 'retime.js'))(here, 'sec5', {"narr":[151,166.5],"tail":1.6,"oldDur":21.6,"anchors":[[151.2,0.32],[154,6.65],[155.6,8.27],[159.5,13.24],[161,14.96],[161.8,16.3],[165.85,19.74]]});
