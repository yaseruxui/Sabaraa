// Episode 01 — section 2 «القانون العلمي»: builds sec2.html (+ mixed audio) driven by window.render(t).
// Usage: node build.js   -> sec2.html, sec2_audio.wav
// Narration = Veda full 95.5–114.95 s (end of part1 + start of part2), placed at T=0. Sentence starts are in scene.js.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const here = __dirname, ROOT = path.join(here, '..', '..', '..'), ENG = path.join(here, '..', '..', 'engine');
const { character, prefixer } = require(path.join(ENG, 'poselib.js'));
const S2 = require(path.join(ROOT, 'props', '_tools', 'sec2_props.js'));
const INK = S2.INK;
const DUR = 19.8;
const ff = args => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const V = f => path.join(ROOT, 'voices', 'ep01', f);

// ------------------------------------------------------------------ 1. audio
ff(['-i', V('ep01_full_Veda.wav'), '-af', `atrim=95.5:114.95,asetpts=N/SR/TB,afade=t=out:st=19.25:d=0.2,apad=whole_dur=${DUR}`, '-t', DUR, '-ar', 24000, '-ac', 1, path.join(here, 'narr.wav')]);
const bt = (a, b) => `between(t,${a},${b})`;
const note = (t0, f, a, d = 2.6, len = 1.6) => `${bt(t0, t0 + len)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*${d})*min(1,(t-${t0})*40)`;
const womp = (t0, a = .16) => `${bt(t0, t0 + 0.5)}*${a}*sin(2*PI*(330-280*(t-${t0}))*(t-${t0}))*exp(-(t-${t0})*4)*min(1,(t-${t0})*30)`;
const noise = (a, b, amp, decay = 0) => `${bt(a, b)}*${amp}*0*${decay ? `exp(-(t-${a})*${decay})` : `sin(PI*(t-${a})/${(b - a).toFixed(3)})`}`;
const whoosh = (a, b, amp) => `${bt(a, b)}*${amp}*0*pow(sin(PI*(t-${a})/${(b - a).toFixed(3)}),2)`;
const timp = (t0, a = .5, f = 62) => `${bt(t0, t0 + 1.4)}*${a}*sin(2*PI*${f}*(t-${t0})*(1+0.25*exp(-(t-${t0})*20)))*exp(-(t-${t0})*3.2)*min(1,(t-${t0})*200)`;
const pop = (t0, a = .3) => `${bt(t0, t0 + 0.16)}*${a}*sin(2*PI*(260+1500*(t-${t0}))*(t-${t0}))*exp(-(t-${t0})*24)`;
// serious brass-ish chord (D minor) under the law card, swelling in, out before the morning
const chord = (a, b, amp) => {
  const env = `min(1,(t-${a})*2.2)*min(1,(${b}-t)*2)`;
  const voice = f => `(sin(2*PI*${f}*t)+0.5*sin(2*PI*${2 * f}*t)+0.3*sin(2*PI*${3 * f}*t)+0.15*sin(2*PI*${4 * f}*t))`;
  return `${bt(a, b)}*${amp}*${env}*(0.85+0.15*sin(2*PI*5.5*t))*(${voice(73.42)}+0.8*${voice(110)}+0.6*${voice(146.83)}+0.5*${voice(174.61)})`;
};
const beep = t0 => `${note(t0, 440, .07, 9, .18)}+${note(t0 + .16, 330, .07, 9, .2)}`;
const sfx = [
  note(0.4, 1046.5, .11), note(1.7, 1318.5, .11), note(3.0, 1568, .11), note(3.08, 2093, .08),   // phone charges up: dings
  womp(0.5), womp(1.8), womp(3.1, .19),                                                          // cactus drains: womps
  whoosh(4.3, 4.85, .16), noise(4.4, 4.9, .06),                                                  // scroll unrolls
  timp(4.9, .55), noise(4.9, 5.05, .3, 25), chord(4.95, 11.0, .022),                             // title slam + serious chord
  timp(9.5, .5, 55), noise(9.5, 9.62, .35, 30),                                                  // the seal stamps
  note(11.15, 1046.5, .09, 3), note(11.25, 1318.5, .09, 3), note(11.35, 1568, .09, 3), note(11.45, 2093, .1, 2.5), // morning: phone at 100%
  beep(14.3), beep(15.4), beep(16.5),                                                            // low battery beeps
  pop(17.2, .26), note(17.3, 784, .06, 5),                                                       // she raises the charger
].join('+');
ff(['-f', 'lavfi', '-i', `aevalsrc='${sfx.replace(/between\(t,([-0-9.e]+),([-0-9.e]+)\)/g, (m, a, b) => `between(t,${a},${b})*min(1,(${b}-t)*25)*min(1,(t-${a})*400)`)}':s=48000:d=${DUR}`, path.join(here, 'sfx.wav')]);
ff(['-i', path.join(here, 'narr.wav'), '-i', path.join(here, 'sfx.wav'), '-filter_complex',
  '[0]aresample=48000[n];[1]volume=0.9[s];[n][s]amix=inputs=2:normalize=0,alimiter=limit=0.95',
  '-ar', 48000, '-ac', 2, '-t', DUR, path.join(here, 'sec2_audio.wav')]);

// ------------------------------------------------------------------ 2. art
const img = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'locations', f)).toString('base64');
let globalCss = '';
function inline(file, pre, edit = s => s, attrs = '') {
  let src = fs.readFileSync(path.join(ROOT, 'locations', file), 'utf8');
  src = edit(src.slice(src.indexOf('<svg')));
  let css = '';
  src = src.replace(/<style>([\s\S]*?)<\/style>/g, (m, c) => { css += c; return ''; });
  css = css.replace(/@font-face\{[^}]*\}/g, m => { globalCss += m; return ''; });
  const scoped = css.replace(/([^{}]+)\{/g, (m, sel) => sel.split(',').map(x => `.L_${pre} ${x.trim()}`).join(',') + '{');
  return prefixer(pre)(src).replace('<svg ', `<svg class="L_${pre}" ${attrs} `).replace(/<\/svg>\s*$/, `<style>${scoped}</style></svg>`);
}
const CAC = character('c', 'characters/cactus/cactus_poses.svg');
const P2 = 'characters/cactus/cactus_poses_sec2.svg';
const poseConf = CAC.pose('characters/cactus/cactus_poses.svg', 0), poseTired = CAC.pose(P2, 0), poseEmpty = CAC.pose(P2, 1), posePlead = CAC.pose(P2, 2);

// ---- shot A: split screen. Left (warm): the cactus drains 80→30→3. Right (cool): the phone charges 20→60→100.
const bolt = (x, y, s) => `<path transform="translate(${x},${y}) scale(${s})" d="M7,-30 L-16,4 L-3,4 L-9,30 L16,-6 L3,-6Z" fill="#FFE14D" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
const split = `<svg id="Ssplit" viewBox="0 0 1920 1080">
  <defs>${S2.phoneDefs('ph')}
    <linearGradient id="spL" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE3CF"/><stop offset="1" stop-color="#F0BFA2"/></linearGradient>
    <linearGradient id="spR" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9ECFA"/><stop offset="1" stop-color="#A9CBEB"/></linearGradient></defs>
  <rect width="960" height="1080" fill="url(#spL)"/><rect x="960" width="960" height="1080" fill="url(#spR)"/>
  <g opacity=".18" fill="#fff">${Array.from({ length: 7 }, (_, i) => `<circle cx="${120 + i * 130}" cy="${150 + (i % 3) * 300}" r="${30 + (i % 2) * 20}"/><circle cx="${1050 + i * 125}" cy="${260 + (i % 3) * 280}" r="${24 + (i % 2) * 26}"/>`).join('')}</g>
  <rect y="940" width="960" height="140" fill="#E2A688"/><rect x="960" y="940" width="960" height="140" fill="#8FB4DA"/><path d="M0,940 H1920" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="480" cy="942" rx="160" ry="16" fill="#7A4A2A" opacity=".22"/><ellipse cx="1440" cy="942" rx="150" ry="14" fill="#1E3A66" opacity=".2"/>
  <g id="cacA" transform="translate(480,940) scale(2.45)">
    <g id="cA0" filter="url(#c_wob)">${poseConf}</g><g id="cA1" style="display:none" filter="url(#c_wob)">${poseTired}</g><g id="cA2" style="display:none" filter="url(#c_wob)">${poseEmpty}</g></g>
  <g id="hbA" transform="translate(480,215) scale(2.3)"></g>
  <g id="phA" transform="translate(1440,470)">${S2.phoneFront(0, 0, 20, 2.15, { id: 'ph' }).replace('<g transform="translate(0,0) scale(2.15)" id="ph">', '<g id="ph" transform="scale(2.15)">')}</g>
  <g id="divider"><path d="M960,-10 L944,250 L978,262 L940,540 L980,556 L946,820 L976,832 L960,1090" fill="none" stroke="#fff" stroke-width="18" stroke-linejoin="round"/>
    <path d="M960,-10 L944,250 L978,262 L940,540 L980,556 L946,820 L976,832 L960,1090" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="960" cy="540" r="56" fill="#2F5D8C" stroke="${INK}" stroke-width="5"/>${bolt(960, 540, 1.2)}</g>
</svg>`;

// ---- shot B: the official scroll (channel font, embedded)
const law = inline('scene_charger_law.svg', 'lw', s => s
  .replace('<g id="law_rule">', '<clipPath id="law_ruleClip"><rect id="law_ruleRect" x="1500" y="560" width="0" height="140"/></clipPath><g id="law_rule" clip-path="url(#law_ruleClip)">'), 'id="Slaw"');

// ---- shot C: the phone wakes up at 100% on the nightstand, morning light
const morningPhone = `<svg id="Smorn" viewBox="0 0 1920 1080">
  <defs>${S2.phoneDefs('pm')}
    <linearGradient id="mnBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF1C6"/><stop offset="1" stop-color="#F7CF8E"/></linearGradient>
    <radialGradient id="mnSun" cx="18%" cy="8%" r="80%"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".85"/><stop offset=".5" stop-color="#FFF3C8" stop-opacity=".2"/><stop offset="1" stop-color="#FFF3C8" stop-opacity="0"/></radialGradient>
    <radialGradient id="pmGlow"><stop offset="0" stop-color="#9CFF8A" stop-opacity=".7"/><stop offset="1" stop-color="#9CFF8A" stop-opacity="0"/></radialGradient></defs>
  <rect width="1920" height="1080" fill="url(#mnBg)"/>
  <g fill="#FFFFFF" opacity=".22">${Array.from({ length: 6 }, (_, i) => `<path d="M${-60 + i * 170},-20 L${80 + i * 170},-20 L${720 + i * 260},1100 L${520 + i * 260},1100Z"/>`).join('')}</g>
  <rect width="1920" height="1080" fill="url(#mnSun)"/>
  <rect y="860" width="1920" height="220" fill="#B97A4A"/><path d="M0,860 H1920" stroke="${INK}" stroke-width="5"/>
  <g id="stand"><rect x="660" y="790" width="600" height="80" rx="14" fill="#C98A52" stroke="${INK}" stroke-width="5"/><rect x="700" y="870" width="520" height="230" fill="#A86A3C" stroke="${INK}" stroke-width="5"/>
    <rect x="760" y="910" width="400" height="80" rx="10" fill="#B97A4A" stroke="${INK}" stroke-width="4"/><circle cx="960" cy="950" r="11" fill="#E0A93A" stroke="${INK}" stroke-width="3"/>
    <path d="M680,804 H1240" stroke="#E7B987" stroke-width="6" stroke-linecap="round" opacity=".7"/></g>
  <ellipse id="pmHalo" cx="960" cy="480" rx="430" ry="430" fill="url(#pmGlow)"/>
  <g id="pmBox" transform="translate(960,795)"><g id="pmIn">${S2.phoneFront(0, -283, 100, 2.4, { id: 'pm', cableLen: .5 })}</g></g>
  <g id="pmStars">${[[640, 300, 1.2], [1290, 260, 1], [1350, 560, .8], [590, 600, .9], [760, 150, .7], [1180, 120, .8]].map(([x, y, s], i) => `<path id="st${i}" transform="translate(${x},${y}) scale(${s})" d="M0,-34 L9,-9 L34,0 L9,9 L0,34 L-9,9 L-34,0 L-9,-9Z" fill="#FFE14D" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`).join('')}</g>
</svg>`;

// ---- shot D: the living room in the morning, the cactus on the rug (feet y≈975, x≈1000)
const CAC_D = { x: 1000, y: 975, s: 2.55 };
const livD = `<svg id="Sliv" viewBox="0 0 1920 1080">
  <ellipse cx="${CAC_D.x}" cy="${CAC_D.y + 4}" rx="170" ry="17" fill="#5A2A1A" opacity=".25"/>
  <g id="cacD" transform="translate(${CAC_D.x},${CAC_D.y}) scale(${CAC_D.s})">
    <g id="cD0" filter="url(#c_wob)">${poseEmpty}</g><g id="cD1" style="display:none" filter="url(#c_wob)">${posePlead}</g></g>
  <g id="hbD" transform="translate(${CAC_D.x},${CAC_D.y - 300 * CAC_D.s}) scale(2.2)"></g>
  <g id="lowFlash" stroke="#E5483A" stroke-width="7" stroke-linecap="round"><path d="M-94,-26 l-20,-14 M-100,4 h-24 M94,-26 l20,-14 M100,4 h24"/></g>
</svg>`;

// ------------------------------------------------------------------ 3. page
const au = 'data:audio/wav;base64,' + fs.readFileSync(path.join(here, 'sec2_audio.wav')).toString('base64');
const html = `<!DOCTYPE html>
<html lang="ar"><head><meta charset="utf-8"><title>صبّارة 01 | الجزء 2: القانون العلمي</title>
<style>
 ${globalCss}
 html,body{margin:0;height:100%;background:#000;overflow:hidden}
 #wrap{position:absolute;left:50%;top:50%;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:#000}
 .L{position:absolute;inset:0;overflow:hidden;display:none}
 .cam{position:absolute;inset:0;transform-origin:0 0}
 .cam>img,.cam>svg,.L>svg{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible}
 .sun{position:absolute;inset:0;background:radial-gradient(ellipse 900px 700px at 1300px 380px,rgba(255,236,180,.35),rgba(255,236,180,0));pointer-events:none}
 #black{position:absolute;inset:0;background:#000;pointer-events:none}
 #play{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);font:700 34px Segoe UI,Tahoma;padding:22px 46px;border:0;border-radius:40px;background:#6FB25C;color:#2A1810;cursor:pointer;z-index:9}
</style></head><body>
${CAC.defs}
<div id="wrap">
 <div class="L" id="LA"><div class="cam" id="CA">${split}</div></div>
 <div class="L" id="LB"><div class="cam" id="CB">${law}</div></div>
 <div class="L" id="LC"><div class="cam" id="CC">${morningPhone}</div></div>
 <div class="L" id="LD"><div class="cam" id="CD"><img src="${img('loc_living_room.svg')}"><div class="sun"></div>${livD}</div></div>
 <div id="black"></div>
</div>
<button id="play">▶ شغّل</button><audio id="au" src="${au}" preload="auto"></audio>
<script>
const DUR=${DUR}, INK='${INK}';
const levelCol=${S2.levelCol.toString()};
const FONT='Segoe UI,Tahoma,sans-serif', o=(w=1.6)=>'stroke="'+INK+'" stroke-width="'+w+'" stroke-linejoin="round"';
${S2.battery.toString()}
${fs.readFileSync(path.join(here, 'scene.js'), 'utf8')}
</script></body></html>`;
fs.writeFileSync(path.join(here, 'sec2.html'), html);
console.log('ok  html', (html.length / 1e6).toFixed(1) + 'MB');

// ---- retime onto the real narration (sentence times from the Gemini transcript of ep01_full_Veda.wav)
require(path.join(__dirname, '..', '..', 'engine', 'retime.js'))(here, 'sec2', {"narr":[83.4,99.79],"tail":0.6,"oldDur":19.8,"anchors":[[83.6,0.19],[88.4,4.29],[89.8,7.23],[91.8,9.49],[93,11.12],[95.7,13.97],[97.9,17.17]]});
