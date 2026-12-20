// Episode 01 — section 3 «شو بيحصل في المخ»: builds sec3.html (+ mixed audio) driven by window.render(t).
// Usage: node build.js   -> sec3.html, sec3_audio.wav
// Narration = Veda part 2, 15.0–51.3 s, placed at T=0 (T = part2 time − 15). Sentence starts are in scene.js.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const here = __dirname, ROOT = path.join(here, '..', '..', '..'), ENG = path.join(here, '..', '..', 'engine');
const { character, sheet, prefixer } = require(path.join(ENG, 'poselib.js'));
const INK = '#2A1810';
const DUR = 36.3;
const ff = args => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const V = f => path.join(ROOT, 'voices', 'ep01', f);

// ------------------------------------------------------------------ 1. audio
ff(['-i', V('ep01_part2_Veda.wav'), '-af', `atrim=15.0:51.3,asetpts=N/SR/TB,afade=t=out:st=35.9:d=0.35,apad=whole_dur=${DUR}`, '-t', DUR, '-ar', 24000, '-ac', 1, path.join(here, 'narr.wav')]);
const bt = (a, b) => `between(t,${a},${b})`;
const note = (t0, f, a, d = 2.6, len = 1.6) => `${bt(t0, t0 + len)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*${d})*min(1,(t-${t0})*40)`;
const sq = (t0, f, a, len = .12) => `${bt(t0, t0 + len)}*${a}*(2*gt(sin(2*PI*${f}*(t-${t0})),0)-1)*min(1,(${t0 + len}-t)*60)`;      // chiptune square
const noise = (a, b, amp, decay = 0) => `${bt(a, b)}*${amp}*0*${decay ? `exp(-(t-${a})*${decay})` : `sin(PI*(t-${a})/${(b - a).toFixed(3)})`}`;
const whoosh = (a, b, amp) => `${bt(a, b)}*${amp}*0*pow(sin(PI*(t-${a})/${(b - a).toFixed(3)}),2)`;
const thump = (t0, a = .45, f = 70) => `${bt(t0, t0 + .5)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*9)`;
const sweep = (t0, len, f0, f1, a) => `${bt(t0, t0 + len)}*${a}*sin(2*PI*(${f0}*(t-${t0})+${(f1 - f0) / (2 * len)}*(t-${t0})*(t-${t0})))*min(1,(${t0 + len}-t)*8)`;
const jingle = t0 => [0, .07, .13, .21, .3].map((d, i) => note(t0 + d, [2637, 3136, 2794, 3520, 2960][i], .05, 14, .35)).join('+');
const sfx = [
  whoosh(1.1, 1.75, .18), note(1.72, 1568, .06, 6),                                              // dive into the head
  sq(4.05, 523, .05), sq(4.18, 659, .05), sq(4.31, 784, .05, .2),                                  // menu pops up
  sq(5.6, 880, .045, .06), sq(5.9, 880, .045, .06), sq(6.55, 1046, .06, .09), noise(6.55, 6.62, .12, 40), // cursor + press "حفظ"
  ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => sq(6.9 + i * .22, 660 + i * 70, .035, .07)),               // save bar filling
  sq(8.62, 1318, .05, .22),                                                                       // saved!
  thump(10.35, .4, 85), noise(10.35, 10.45, .1, 30), whoosh(11.75, 12.2, .08), thump(12.25, .35, 95), // boxes on the shelf / dropped in her arms
  thump(14.3, .38, 80), noise(14.3, 14.4, .1, 30),
  noise(16.23, 16.6, .06), sq(16.25, 120, .04, .08), sq(16.42, 120, .04, .08), sweep(16.58, .7, 300, 40, .25), // flicker + power down
  noise(18.55, 20.3, .05), sq(18.6, 98, .05, .14), sq(19.1, 82, .05, .14), sweep(20.2, .45, 1800, 60, .12),      // game freezes, CRT off
  sq(22.25, 523, .05, .1), sq(22.37, 659, .05, .1), sq(22.49, 784, .05, .1), sq(22.61, 1046, .05, .3),           // "المرحلة 1"
  noise(26.3, 26.75, .18, 8), note(26.4, 2400, .05, 12, .3), note(26.55, 2900, .04, 12, .3),                     // drawer + cutlery
  whoosh(27.95, 28.3, .1), noise(28.3, 28.8, .07),                                                               // crawling
  note(29.85, 1760, .09, 5), note(29.85, 2650, .05, 7),                                                          // pot lid clang
  whoosh(32.25, 32.55, .12), jingle(32.5), note(32.6, 1046.5, .06, 2.5), note(32.72, 1318.5, .06, 2.5), note(32.84, 1568, .07, 2.2), // the keys!
].join('+');
ff(['-f', 'lavfi', '-i', `aevalsrc='${sfx.replace(/between\(t,([-0-9.e]+),([-0-9.e]+)\)/g, (m, a, b) => `between(t,${a},${b})*min(1,(${b}-t)*25)*min(1,(t-${a})*400)`)}':s=48000:d=${DUR}`, path.join(here, 'sfx.wav')]);
ff(['-i', path.join(here, 'narr.wav'), '-i', path.join(here, 'sfx.wav'), '-filter_complex',
  '[0]aresample=48000[n];[1]volume=0.9[s];[n][s]amix=inputs=2:normalize=0,alimiter=limit=0.95',
  '-ar', 48000, '-ac', 2, '-t', DUR, path.join(here, 'sec3_audio.wav')]);

// ------------------------------------------------------------------ 2. art
const img = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'locations', f)).toString('base64');
const fontB64 = fs.readFileSync(path.join(ROOT, 'brand', 'fonts', 'Graphic_School_Regular.ttf')).toString('base64');
function inline(file, pre, attrs = '') {
  let src = fs.readFileSync(path.join(ROOT, 'locations', file), 'utf8');
  src = src.slice(src.indexOf('<svg'));
  let css = '';
  src = src.replace(/<style>([\s\S]*?)<\/style>/g, (m, c) => { css += c; return ''; });
  const scoped = css.replace(/([^{}]+)\{/g, (m, sel) => sel.split(',').map(x => `.L_${pre} ${x.trim()}`).join(',') + '{');
  return prefixer(pre)(src).replace('<svg ', `<svg class="L_${pre}" ${attrs} `).replace(/<\/svg>\s*$/, `<style>${scoped}</style></svg>`);
}
const CAC = character('c', 'characters/cactus/cactus_poses.svg');
const EGG = character('e', 'characters/egg/egg_poses.svg');
const E3 = 'characters/egg/egg_poses_sec3.svg', E1 = 'characters/egg/egg_poses_ep01.svg';
const noText = s => s.replace(/<text[\s\S]*?<\/text>/g, '');
// drawer pose keeps its own pulled-out drawer (only the free-standing cabinet is stripped)
const eDrawer = EGG.pose(E3, 0), eCouch = EGG.pose(E3, 1, noText), ePot = EGG.pose(E1, 1);

// intro: the cactus in the living room (camera dives into her head)
const CX = 1000, CY = 975, CS = 2.55;
const livIntro = `<svg viewBox="0 0 1920 1080"><ellipse cx="${CX}" cy="${CY + 4}" rx="170" ry="17" fill="#5A2A1A" opacity=".25"/>
  <g id="cacI" transform="translate(${CX},${CY}) scale(${CS})"><g filter="url(#c_wob)">${CAC.pose('characters/cactus/cactus_poses.svg', 0)}</g></g></svg>`;

// "المرحلة 1" retro card (channel font)
const levelCard = `<svg id="Slvl" viewBox="0 0 1920 1080"><rect width="1920" height="1080" fill="#0E0F1A"/>
  <g opacity=".08" fill="#fff">${Array.from({ length: 60 }, (_, i) => `<rect x="${(i * 337) % 1920}" y="${(i * 211) % 1080}" width="6" height="6"/>`).join('')}</g>
  <g id="lvT" transform="translate(960,470)"><text x="0" y="0" text-anchor="middle" font-family="GS" font-size="170" fill="#FFD23F" stroke="#2A1810" stroke-width="14" paint-order="stroke">&#x202B;المرحلة 1&#x202C;</text></g>
  <g id="lvB" transform="translate(960,640)"><rect x="-300" y="-26" width="600" height="52" rx="8" fill="none" stroke="#6FB25C" stroke-width="6"/>
    <rect id="lvFill" x="-290" y="-16" width="0" height="32" fill="#6FB25C"/></g>
  <g id="lvP" transform="translate(960,780)"><path d="M-40,-28 L-40,28 L20,0Z" fill="#fff"/><text x="80" y="20" text-anchor="middle" font-family="GS" font-size="54" fill="#fff">&#x202B;ابدأ&#x202C;</text></g>
  <rect width="1920" height="1080" fill="url(#scanL)"/>
  <defs><pattern id="scanL" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="3" fill="#000" opacity=".25"/></pattern></defs></svg>`;

// egg shots: kitchen (drawer, pot) and living room (couch)
const eggSvg = (id, inner) => `<svg viewBox="0 0 1920 1080"><g id="${id}">${inner}</g></svg>`;
const shadow = (x, y, rx) => `<ellipse cx="${x}" cy="${y + 3}" rx="${rx}" ry="${rx / 9}" fill="#5A3A1A" opacity=".22"/>`;
const kDrawer = eggSvg('eD', `${shadow(470, 955, 110)}<g transform="translate(470,955) scale(2.6)">${eDrawer}</g>`);
const kPot = eggSvg('eP', `${shadow(1199, 868, 90)}<g id="ePg" transform="translate(1199,868) scale(2.45)">${ePot}</g>`);
const lCouch = eggSvg('eC', `${shadow(960, 850, 140)}<g id="eCg" transform="translate(960,850) scale(-2.3,2.3)">${eCouch}</g>`);

// ------------------------------------------------------------------ 3. page
const au = 'data:audio/wav;base64,' + fs.readFileSync(path.join(here, 'sec3_audio.wav')).toString('base64');
const html = `<!DOCTYPE html>
<html lang="ar"><head><meta charset="utf-8"><title>صبّارة 01 | الجزء 3: شو بيحصل في المخ</title>
<style>
 @font-face{font-family:GS;src:url(data:font/ttf;base64,${fontB64}) format('truetype')}
 html,body{margin:0;height:100%;background:#000;overflow:hidden}
 #wrap{position:absolute;left:50%;top:50%;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:#000}
 .L{position:absolute;inset:0;overflow:hidden;display:none}
 .cam{position:absolute;inset:0;transform-origin:0 0}
 .cam>img,.cam>svg,.cam>div>svg,.L>svg{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible}
 .ov{position:absolute;inset:0}
 #flash,#black{position:absolute;inset:0;pointer-events:none}
 #flash{background:#fff;opacity:0} #black{background:#000}
 #play{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);font:700 34px Segoe UI,Tahoma;padding:22px 46px;border:0;border-radius:40px;background:#6FB25C;color:#2A1810;cursor:pointer;z-index:9}
</style></head><body>
${CAC.defs}${EGG.defs}
<div id="wrap">
 <div class="L" id="LI"><div class="cam" id="CI"><img src="${img('loc_living_room.svg')}">${livIntro}</div></div>
 <div class="L" id="LS"><div class="cam" id="CS">${inline('scene_save_game.svg', 'sg')}</div></div>
 <div class="L" id="LBr"><div class="cam" id="CBr">${inline('scene_brain.svg', 'br')}<div class="ov" id="darkOv" style="opacity:0">${inline('scene_brain_dark.svg', 'bd')}</div></div></div>
 <div class="L" id="LV"><div class="cam" id="CV">${levelCard}</div></div>
 <div class="L" id="LK"><div class="cam" id="CK"><img src="${img('loc_kitchen.svg')}">${kDrawer}${kPot}</div></div>
 <div class="L" id="LC"><div class="cam" id="CC"><img src="${img('loc_living_room.svg')}">${lCouch}</div></div>
 <div class="L" id="LH"><div class="cam" id="CH">${inline('scene_keys_hand.svg', 'kh')}</div></div>
 <div id="flash"></div><div id="black"></div>
</div>
<button id="play">▶ شغّل</button><audio id="au" src="${au}" preload="auto"></audio>
<script>
const DUR=${DUR};
${fs.readFileSync(path.join(here, 'scene.js'), 'utf8')}
</script></body></html>`;
fs.writeFileSync(path.join(here, 'sec3.html'), html);
console.log('ok  html', (html.length / 1e6).toFixed(1) + 'MB');

// ---- retime onto the real narration (sentence times from the Gemini transcript of ep01_full_Veda.wav)
require(path.join(__dirname, '..', '..', 'engine', 'retime.js'))(here, 'sec3', {"narr":[99.6,120.1],"tail":1.6,"oldDur":36.3,"anchors":[[100.1,0.34],[105.2,8.68],[109.4,16.23],[110.5,18.52],[112.7,22.17],[115.2,26.24],[119.8,32.53]]});
