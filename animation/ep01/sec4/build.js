// Episode 01 — section 4 «ومش بس كده...»: builds sec4.html (+ mixed audio) driven by window.render(t).
// Usage: node build.js   -> sec4.html, sec4_audio.wav
// Narration = Veda full file 151.10–198.30 s (part2 51.31 → part3 31.73), placed at T=0. Sentence starts are in scene.js.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const here = __dirname, ROOT = path.join(here, '..', '..', '..'), ENG = path.join(here, '..', '..', 'engine');
const { character, prefixer } = require(path.join(ENG, 'poselib.js'));
const DUR = 47.2;
const ff = args => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const V = f => path.join(ROOT, 'voices', 'ep01', f);

// ------------------------------------------------------------------ 1. audio
ff(['-i', V('ep01_full_Veda.wav'), '-af', `atrim=151.10:198.30,asetpts=N/SR/TB,afade=t=out:st=46.85:d=0.35,apad=whole_dur=${DUR}`, '-t', DUR, '-ar', 24000, '-ac', 1, path.join(here, 'narr.wav')]);
const bt = (a, b) => `between(t,${a},${b})`;
const note = (t0, f, a, d = 2.6, len = 1.6) => `${bt(t0, t0 + len)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*${d})*min(1,(t-${t0})*40)`;
const noise = (a, b, amp, decay = 0) => `${bt(a, b)}*${amp}*0*${decay ? `exp(-(t-${a})*${decay})` : `sin(PI*(t-${a})/${(b - a).toFixed(3)})`}`;
const whoosh = (a, b, amp) => `${bt(a, b)}*${amp}*0*pow(sin(PI*(t-${a})/${(b - a).toFixed(3)}),2)`;
const thump = (t0, a = .45, f = 70) => `${bt(t0, t0 + .5)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*9)`;
const shake = t0 => noise(t0, t0 + .07, .09, 45);                                                    // salt shaker "chk"
const slurp = (t0, len = .7) => `${bt(t0, t0 + len)}*.07*0*sin(PI*(t-${t0})/${len})*(0.5+0.5*sin(2*PI*9*t))`;
const crunch = t0 => noise(t0, t0 + .12, .16, 30);
// angelic choir "aaah": soft major chord with vibrato and slow swell
const choir = (a, b, amp) => {
  const env = `min(1,(t-${a})*1.4)*min(1,(${b}-t)*1.2)`;
  const v = f => `(sin(2*PI*${f}*t+0.6*sin(2*PI*5.2*t))+0.35*sin(2*PI*${2 * f}*t)+0.18*sin(2*PI*${3 * f}*t))`;
  return `${bt(a, b)}*${amp}*${env}*(${v(523.25)}+${v(659.25)}+${v(783.99)}+0.6*${v(1046.5)})`;
};
const growl = (t0, len) => `${bt(t0, t0 + len)}*.22*0*sin(2*PI*(38+18*sin(2*PI*3*(t-${t0})))*(t-${t0}))*sin(PI*(t-${t0})/${len})`;
const womp = (t0, f0, a = .14, len = .55) => `${bt(t0, t0 + len)}*${a}*sin(2*PI*(${f0}*(t-${t0})-${f0 * .18}*(t-${t0})*(t-${t0})))*(0.6+0.4*sin(2*PI*6*t))*min(1,(t-${t0})*30)*min(1,(${t0 + len}-t)*6)`;
const sfx = [
  ...[0.9, 1.15, 1.4, 2.6, 2.85, 3.1, 4.4, 4.65, 6.2, 6.45, 6.7].map(shake), noise(8.63, 9.3, .05),    // salt into the tea (a lot)
  slurp(9.95), noise(10.95, 11.35, .22, 6), whoosh(10.95, 11.3, .1), slurp(11.75, 1.0), slurp(13.2, .8), // sip → pfff → keeps drinking
  whoosh(15.5, 16.4, .06), choir(16.0, 22.8, .018),                                                   // fridge opens, the angels sing
  growl(25.4, 1.1), note(23.95, 880, .05, 9, .2), note(24.15, 988, .05, 9, .2), note(24.35, 1175, .05, 9, .2), // food gets scared + tummy
  thump(27.15, .5, 75), thump(28.55, .5, 80), thump(29.75, .6, 65),                                   // أكل. أي أكل. دلوقتي حالًا.
  ...[31.7, 32.1, 32.5, 33.6, 34.0, 35.2, 35.6, 36.7].map(crunch), thump(37.45, .3, 90),              // pickle crunch, "واقفة"
  noise(38.9, 41.5, .035), whoosh(38.9, 40.0, .05),                                                   // the plate slides away
  ...[43.1, 43.65, 44.2].map(crunch), womp(44.9, 233), womp(45.45, 220), womp(46.0, 196, .14, 1.0),    // "قرار سيّئ بس" womp womp
].join('+');
ff(['-f', 'lavfi', '-i', `aevalsrc='${sfx.replace(/between\(t,([-0-9.e]+),([-0-9.e]+)\)/g, (m, a, b) => `between(t,${a},${b})*min(1,(${b}-t)*25)*min(1,(t-${a})*400)`)}':s=48000:d=${DUR}`, path.join(here, 'sfx.wav')]);
ff(['-i', path.join(here, 'narr.wav'), '-i', path.join(here, 'sfx.wav'), '-filter_complex',
  '[0]aresample=48000[n];[1]volume=0.9[s];[n][s]amix=inputs=2:normalize=0,alimiter=limit=0.95',
  '-ar', 48000, '-ac', 2, '-t', DUR, path.join(here, 'sec4_audio.wav')]);

// ------------------------------------------------------------------ 2. art
const img = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'locations', f)).toString('base64');
function inline(file, pre, edit = s => s) {
  let src = fs.readFileSync(path.join(ROOT, file), 'utf8');
  src = edit(src.slice(src.indexOf('<svg')));
  let css = '';
  src = src.replace(/<style>([\s\S]*?)<\/style>/g, (m, c) => { css += c; return ''; });
  const scoped = css.replace(/([^{}]+)\{/g, (m, sel) => sel.split(',').map(x => `.L_${pre} ${x.trim()}`).join(',') + '{');
  return prefixer(pre)(src).replace('<svg ', `<svg class="L_${pre}" `).replace(/<\/svg>\s*$/, `<style>${scoped}</style></svg>`);
}
const CAC = character('c', 'characters/cactus/cactus_poses.svg');
const C1 = 'characters/cactus/cactus_poses_ep01.svg', C4 = 'characters/cactus/cactus_poses_sec4.svg';
const noZ = s => s.replace(/<text[\s\S]*?<\/text>/g, '');      // drop the little "z z" (we animate our own)
const P = { awe: CAC.pose(C1, 0), salt: CAC.pose(C1, 1, noZ), spray: CAC.pose(C1, 2), pickle: CAC.pose(C1, 3), sip: CAC.pose(C4, 0, noZ), sipG: CAC.pose(C4, 1) };
const g = (id, inner, on = false) => `<g id="${id}"${on ? '' : ' style="display:none"'} filter="url(#c_wob)">${inner}</g>`;

// shot K: morning kitchen, the cactus in front of the counter (feet y=985, x=700)
const KX = 700, KY = 985, KS = 2.6;
const kitchen = `<svg viewBox="0 0 1920 1080">
  <g id="stain" opacity="0">${[[880, 520, 14], [905, 548, 9], [940, 505, 11], [968, 560, 7], [1000, 528, 9], [925, 585, 6], [1030, 500, 5], [860, 570, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#B5652A" opacity=".75"/><path d="M${x},${y + r - 2} v${r * 1.6}" stroke="#B5652A" stroke-width="${r * .5}" stroke-linecap="round" opacity=".6"/>`).join('')}</g>
  <ellipse cx="${KX}" cy="${KY + 4}" rx="150" ry="15" fill="#5A3A1A" opacity=".22"/>
  <g id="cK" transform="translate(${KX},${KY}) scale(${KS})">${g('kSalt', P.salt, true)}${g('kSip', P.sip)}${g('kSpray', P.spray)}${g('kSipG', P.sipG)}</g>
  <g id="zz" font-family="Segoe UI,Tahoma,sans-serif" font-weight="800" fill="#5A6DB8" stroke="#2A1810" stroke-width="1.5"><text id="z1" x="0" y="0" font-size="44">z</text><text id="z2" x="0" y="0" font-size="58">z</text></g>
</svg>`;

// shot F: 4am, fridge open (stand-spot x≈600 → we use x=1020 in the light, floor y=920)
const FX = 780, FY = 1035, FS = 3.0;
const fridgeOpen = `<svg viewBox="0 0 1920 1080">
  <defs><radialGradient id="spot" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#FFF8DC" stop-opacity=".6"/><stop offset="1" stop-color="#FFF8DC" stop-opacity="0"/></radialGradient></defs>
  <path id="beam" d="M${FX - 120},-20 L${FX + 120},-20 L${FX + 330},${FY + 40} L${FX - 330},${FY + 40}Z" fill="url(#spot)" opacity="0"/>
  <ellipse cx="${FX}" cy="${FY + 4}" rx="140" ry="14" fill="#1A1A30" opacity=".35"/>
  <g id="cF" transform="translate(${FX},${FY}) scale(${FS})">${g('fAwe', P.awe, true)}${g('fPickle', P.pickle)}</g>
  <g id="halo" opacity="0">${[[-150, -560], [160, -600], [-60, -690], [230, -430], [-250, -420]].map(([x, y], i) => `<path id="sp${i}" transform="translate(${FX + x},${FY + y})" d="M0,-26 Q4,-4 26,0 Q4,4 0,26 Q-4,4 -26,0 Q-4,-4 0,-26Z" fill="#FFE57A" stroke="#2A1810" stroke-width="2.4"/>`).join('')}</g>
</svg>`;

// shot I: inside the fridge, food with scared faces; the falafel plate is wrapped so it can back away
const inside = inline('locations/loc_fridge.svg', 'fr', s => s.replace('<!-- falafel plate -->', '<!-- falafel plate --><g id="fplate">').replace('<!-- crisper drawers', '</g><!-- crisper drawers'));
const faces = inline('props/fridge_food_faces.svg', 'ffc');

// ------------------------------------------------------------------ 3. page
const au = 'data:audio/wav;base64,' + fs.readFileSync(path.join(here, 'sec4_audio.wav')).toString('base64');
const html = `<!DOCTYPE html>
<html lang="ar"><head><meta charset="utf-8"><title>صبّارة 01 | الجزء 4: ومش بس كده</title>
<style>
 html,body{margin:0;height:100%;background:#000;overflow:hidden}
 #wrap{position:absolute;left:50%;top:50%;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:#000}
 .L{position:absolute;inset:0;overflow:hidden;display:none}
 .cam{position:absolute;inset:0;transform-origin:0 0}
 .cam>img,.cam>svg{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible}
 .morn{position:absolute;inset:0;background:radial-gradient(ellipse 1000px 700px at 980px 200px,rgba(255,240,200,.28),rgba(255,240,200,0));pointer-events:none}
 #black{position:absolute;inset:0;background:#000;pointer-events:none}
 #play{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);font:700 34px Segoe UI,Tahoma;padding:22px 46px;border:0;border-radius:40px;background:#6FB25C;color:#2A1810;cursor:pointer;z-index:9}
</style></head><body>
${CAC.defs}
<div id="wrap">
 <div class="L" id="LK"><div class="cam" id="CK"><img src="${img('loc_kitchen.svg')}"><div class="morn"></div>${kitchen}</div></div>
 <div class="L" id="LF"><div class="cam" id="CF"><img src="${img('loc_kitchen_fridge_open.svg')}"><div id="dark" style="position:absolute;inset:0;background:#05060D"></div>${fridgeOpen}</div></div>
 <div class="L" id="LI"><div class="cam" id="CI">${inside}${faces}</div></div>
 <div id="black"></div>
</div>
<button id="play">▶ شغّل</button><audio id="au" src="${au}" preload="auto"></audio>
<script>
const DUR=${DUR}, KX=${KX}, KY=${KY}, KS=${KS}, FX=${FX}, FY=${FY}, FS=${FS};
${fs.readFileSync(path.join(here, 'scene.js'), 'utf8')}
</script></body></html>`;
fs.writeFileSync(path.join(here, 'sec4.html'), html);
console.log('ok  html', (html.length / 1e6).toFixed(1) + 'MB');

// ---- retime onto the real narration (sentence times from the Gemini transcript of ep01_full_Veda.wav)
require(path.join(__dirname, '..', '..', 'engine', 'retime.js'))(here, 'sec4', {"narr":[120.1,151],"tail":1.2,"oldDur":47.2,"anchors":[[120.3,0.25],[122,2.94],[124.5,5.8],[125.9,8.63],[126.5,9.88],[130.9,15.47],[133.4,17.74],[137.1,23.88],[139.9,27.12],[143,31.4],[147,38.77],[148.9,44.6]]});
