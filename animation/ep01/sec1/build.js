// Episode 01 — section 1 "مش أنا لوحدي": builds sec1.html (+ mixed audio) driven by window.render(t).
// Usage: node build.js   -> sec1.html, sec1_audio.wav
// Narration = Veda part1 31.0–95.45s (section 1 only), placed at T=0. Falafel sleep-talk = Finn 0–4.9s at T=65.9.
// Sentence starts (T) were measured from the pauses in the recording (see scene.js header).
const fs = require('fs'), path = require('path'), { execFileSync, spawnSync } = require('child_process');
const here = __dirname, ROOT = path.join(here, '..', '..', '..'), ENG = path.join(here, '..', '..', 'engine');
const { INK } = require(path.join(ROOT, 'props', '_tools', 'ep01_props_lib.js'));
const { character, prefixer } = require(path.join(ENG, 'poselib.js'));
const S1 = require(path.join(ROOT, 'characters', '_tools', 'poses_sec1.js'));
const PR = require(path.join(ROOT, 'props', '_tools', 'sec1_props.js'));
const DUR = 72, MFPS = 24, FINN_T = 65.9;
const ff = args => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const V = f => path.join(ROOT, 'voices', 'ep01', f);

// ------------------------------------------------------------------ 1. audio
ff(['-i', V('ep01_part1_Veda.wav'), '-af', `atrim=31.0:95.45,asetpts=N/SR/TB,afade=t=out:st=64.2:d=0.25,apad=whole_dur=${DUR}`, '-t', DUR, '-ar', 24000, '-ac', 1, path.join(here, 'narr.wav')]);
ff(['-i', V('ep01_falafel_Finn.wav'), '-af', `atrim=0:4.9,asetpts=N/SR/TB,afade=t=out:st=4.7:d=0.2,adelay=${FINN_T * 1000},apad=whole_dur=${DUR}`, '-t', DUR, '-ar', 24000, '-ac', 1, path.join(here, 'finn.wav')]);
const bt = (a, b) => `between(t,${a},${b})`;
const tick = (t0, f, a) => `${bt(t0, t0 + 0.09)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*70)`;
const note = (t0, f, a, d = 2.6) => `${bt(t0, t0 + 1.6)}*${a}*sin(2*PI*${f}*(t-${t0}))*exp(-(t-${t0})*${d})*min(1,(t-${t0})*40)`;
const pop = (t0, a = .3, up = 1) => `${bt(t0, t0 + 0.16)}*${a}*sin(2*PI*(${up > 0 ? '260+1500' : '1500-1200'}*(t-${t0}))*(t-${t0}))*exp(-(t-${t0})*24)`;
const noise = (a, b, amp, decay = 0) => `${bt(a, b)}*${amp}*0*${decay ? `exp(-(t-${a})*${decay})` : `sin(PI*(t-${a})/${(b - a).toFixed(3)})`}`;
const whoosh = (a, b, amp) => `${bt(a, b)}*${amp}*0*pow(sin(PI*(t-${a})/${(b - a).toFixed(3)}),2)`;
const creak = (a, b, amp) => `${bt(a, b)}*${amp}*sin(2*PI*(95+40*sin(2*PI*1.3*(t-${a})))*t)*(0.5+0.5*sin(2*PI*31*t))*sin(PI*(t-${a})/${(b - a).toFixed(3)})`;
const plink = (t0, a = .14) => `${bt(t0, t0 + 0.25)}*${a}*sin(2*PI*(1900-1100*(t-${t0})*4)*(t-${t0}))*exp(-(t-${t0})*18)`;
const snore = (a, b, amp, per = 2.9) => `${bt(a, b)}*${amp}*(sin(2*PI*52*t)+0.6*sin(2*PI*104*t)+0.35*sin(2*PI*157*t))*(0.65+0.35*sin(2*PI*27*t))*pow(max(0,sin(2*PI*(t-${a})/${per})),3)`;
const sfx = [
  whoosh(0.85, 1.75, .16), creak(1.55, 2.6, .10), tick(2.55, 700, .35),                 // roof lifts, facade swings open, clack
  whoosh(7.3, 8.0, .14),                                                                // dive into the egg room
  tick(8.5, 3200, .12), tick(9.5, 2300, .12), tick(10.5, 3200, .12), tick(11.5, 2300, .12), tick(12.5, 3200, .12), // 3am clock
  pop(14.25, .18), pop(14.45, .2), pop(14.65, .22), pop(14.85, .34),                    // thought dots + bubble
  tick(16.75, 300, .5), tick(16.78, 150, .4),                                           // "2014" stamp
  pop(19.5, .26), pop(23.06, .3), pop(24.6, .26, -1),                                   // speech pops, bubble out
  noise(29.48, 29.75, .55, 18), noise(29.56, 29.7, .35, 30), noise(29.64, 29.8, .3, 30), // كراك
  note(35.2, 440, .10, 1.6), note(35.75, 392, .09, 1.6), note(36.3, 349.2, .09, 1.6), note(36.85, 329.6, .1, 1.2), // sad video tune
  plink(38.25), plink(40.55), plink(40.75, .1),                                         // tears
  `${bt(41.6, 43.6)}*0.07*sin(2*PI*(70+30*sin(2*PI*5*t))*t)*(0.6+0.4*sin(2*PI*9*t))`, // melting gurgle
  noise(43.7, 44.2, .28, 9), plink(44.0, .12),                                          // splash into a puddle
  plink(45.6, .1), plink(46.7, .09), plink(48.9, .1), plink(49.9, .09),                 // drips off the couch
  snore(50.6, 65.15, .11),                                       // falafel snoring (under the narration)
  note(61.0, 1568, .05, 3), note(61.12, 2093, .05, 3),                                  // awe sparkle
  noise(65.2, 65.85, .09), tick(65.55, 180, .3),                                        // turns over (blanket rustle + bed)
  snore(70.9, 72, .1),
].join('+');
ff(['-f', 'lavfi', '-i', `aevalsrc='${sfx.replace(/between\(t,([-0-9.e]+),([-0-9.e]+)\)/g, (m, a, b) => `between(t,${a},${b})*min(1,(${b}-t)*25)*min(1,(t-${a})*400)`)}':s=48000:d=${DUR}`, path.join(here, 'sfx.wav')]);
ff(['-i', path.join(here, 'narr.wav'), '-i', path.join(here, 'finn.wav'), '-i', path.join(here, 'sfx.wav'), '-filter_complex',
  '[0]aresample=48000[n];[1]aresample=48000,volume=1.15[f];[2]volume=0.9[s];[n][f][s]amix=inputs=3:normalize=0,alimiter=limit=0.95',
  '-ar', 48000, '-ac', 2, '-t', DUR, path.join(here, 'sec1_audio.wav')]);

// loudness per 1/24 s (falafel mouth)
function rmsList(file) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-i', file, '-af', 'asetnsamples=n=1000,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level', '-f', 'null', '-'], { encoding: 'utf8' });
  return (r.stdout + r.stderr).split('\n').filter(l => l.includes('RMS_level')).map(l => { const v = parseFloat(l.split('=')[1]); return isFinite(v) ? Math.round(v) : -100; });
}
const FM = rmsList(path.join(here, 'finn.wav')).slice(0, DUR * MFPS + 2);

// ------------------------------------------------------------------ 2. art
const img = f => 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(ROOT, 'locations', f)).toString('base64');
// a whole location/scene svg inlined (ids prefixed, styles scoped) so parts of it can move
function inline(file, pre, edit = s => s, attrs = '') {
  let src = fs.readFileSync(path.join(ROOT, 'locations', file), 'utf8');
  src = edit(src.slice(src.indexOf('<svg')));
  let css = '';
  src = src.replace(/<style>([\s\S]*?)<\/style>/g, (m, c) => { css += c; return ''; });
  const scoped = css.replace(/([^{}]+)\{/g, (m, sel) => sel.split(',').map(x => `.L_${pre} ${x.trim()}`).join(',') + '{');
  return prefixer(pre)(src).replace('<svg ', `<svg class="L_${pre}" ${attrs} `).replace(/<\/svg>\s*$/, `<style>${scoped}</style></svg>`);
}

const EGG = character('e', 'characters/egg/egg_poses_ep01.svg');
const ICE = character('i', 'characters/ice/ice_poses_sec1.svg');
const FAL = character('f', 'characters/falafel/falafel_poses_extra.svg');
const CAC = character('c', 'characters/cactus/cactus_poses_ep01.svg');
const EP = 'characters/egg/egg_poses_ep01.svg';

// ---- shot A: the flat opens like a dolls' house (roof lifts, the front wall swings open on its left hinge)
const winGlow = (x, y) => `<rect x="${x}" y="${y}" width="150" height="110" rx="6" fill="#151A3D" class="o"/><rect class="win" x="${x + 8}" y="${y + 8}" width="134" height="94" rx="3" fill="#8EC5FF" opacity=".55"/><path d="M${x + 75},${y + 6} V${y + 104} M${x + 6},${y + 55} H${x + 144}" class="l" stroke-width="5"/>`;
const facade = `<g id="facade"><rect x="440" y="330" width="1040" height="680" fill="#4A5288" class="o" stroke-width="5"/>
  <g class="t" stroke="#9AA6DE" opacity=".35">${Array.from({ length: 13 }, (_, i) => `<path d="M440,${380 + i * 50} H1480"/>`).join('')}</g>
  ${winGlow(625, 440)}${winGlow(1145, 440)}${winGlow(625, 780)}${winGlow(1145, 780)}
  <path d="M440,670 H1480" class="l" stroke-width="6"/><rect x="600" y="555" width="200" height="14" rx="4" fill="#2A2F55" class="o"/><rect x="1120" y="555" width="200" height="14" rx="4" fill="#2A2F55" class="o"/>
  <rect x="1300" y="610" width="90" height="56" rx="6" fill="#C9CED6" class="o"/><path d="M1312,624 h66 M1312,638 h66 M1312,652 h66" class="t" opacity=".6"/></g>`;
const roomGlows = [[700, 560], [1200, 520], [700, 860], [1220, 900]].map(([x, y], i) => `<ellipse class="rg" id="rg${i}" cx="${x}" cy="${y}" rx="170" ry="100" fill="url(#g1)"/>`).join('');
const dollhouse = inline('scene_dollhouse.svg', 'dh', s => s
  .replace('<g transform="rotate(-9 600 240)">', '<g id="roof" transform="rotate(-9 600 240)">')
  .replace('<!-- window frames on the cut -->', `${roomGlows}<!-- window frames on the cut -->`)
  .replace(/(<path class="t" d="M460,350 h480[^>]*\/>)/, `$1${facade}`), 'id="Sdh"');

// ---- shots B–D: the egg's room. Bed anchor (loc bedroom): mattress top y=640, pillow x 566..730
const LONG_CRACK = '<path class="ink" d="M15,-224 l-4,4 l3,3 l-3,3 l5,4 l-4,4 l4,3 l-3,4" stroke-width="1.6"/><path d="M20,-212 l3,-2 M8,-206 l-3,1" stroke="#2A1810" stroke-width="1" stroke-linecap="round"/>';
const eggBed = EGG.pose(EP, 3, s => s
  .replace(LONG_CRACK, '<path id="crack" class="ink" pathLength="1" stroke-dasharray="1 1" d="M15,-224 l-4,4 l3,3 l-3,3 l5,4 l-4,4 l4,3 l-3,4" stroke-width="1.6"/><path id="crackB" d="M20,-212 l3,-2 M8,-206 l-3,1" stroke="#2A1810" stroke-width="1" stroke-linecap="round"/>')
  .replace(/<text[^>]*>(&#x202B;)?كراك!(&#x202C;)?<\/text>/, ''));
if (!eggBed.includes('e_crack')) throw new Error('crack not found in egg pose');
const EGG_BED = { x: 862, y: 644, s: 2.4 };
const egg2014 = EGG.pose(EP, 2);
const bubble = inline('scene_bubble_2014.svg', 'bb', s => s
  .replace('<g><path d="M1340,130', '<g id="spk1"><path d="M1340,130')
  .replace('<g><path d="M1010,160', '<g id="spk2"><path d="M1010,160')
  .replace('<!-- speech -->', '<!--EGG14--><!-- speech -->')
  .replace('<g transform="rotate(-8 1720 100)">', '<g id="tag14"><g transform="rotate(-8 1720 100)">').replace('<path d="M960,300 q-20,-170 150,-200 q60,-100 220,-60 q130,-60 240,30 q150,0 140,140 q80,120 -40,200 q0,130 -170,120 q-90,70 -220,20 q-150,40 -220,-70 q-140,-30 -100,-180Z" fill="#FFF6E2"', '<g id="cloud"><path d="M960,300 q-20,-170 150,-200 q60,-100 220,-60 q130,-60 240,30 q150,0 140,140 q80,120 -40,200 q0,130 -170,120 q-90,70 -220,20 q-150,40 -220,-70 q-140,-30 -100,-180Z" fill="#FFF6E2"').replace(/(>2014<\/text><\/g>)/, '$1</g></g>')
  .replace(/<circle cx="(760|820|890)"/g, '<circle class="dot" cx="$1"')
  .replace('<g filter="url(#wob)">', '<g id="bubAll" filter="url(#wob)">'), 'id="Sbub"')
  .replace('<!--EGG14-->', `<g id="egg14" transform="translate(1140,652) scale(1.55)"><g id="egg14in" filter="url(#e_wob)">${egg2014}</g></g>`);
const eggRoom = `<svg id="Segg" viewBox="0 0 1920 1080">
  <g id="eggBed" transform="translate(${EGG_BED.x},${EGG_BED.y}) scale(${EGG_BED.s})"><g id="eggBreath" filter="url(#e_wob)">${eggBed}</g></g>
  <g id="krak" style="display:none"><text x="0" y="0" font-family="Segoe UI,Tahoma,sans-serif" font-size="64" font-weight="900" fill="#FFD23F" stroke="${INK}" stroke-width="3" paint-order="stroke" text-anchor="middle" direction="rtl">كراك!</text></g>
  <g id="bubWrap" transform="translate(1920,34) scale(.88) translate(-1920,0)">${bubble}</g>
</svg>`;

// ---- shots E–G: the living room at night, the ice on the couch (seat ≈ y 688 at x 410, like the cactus in the opening)
const iceStages = [
  S1.iceSit({ tears: 0, couch: false }), S1.iceSit({ tears: 1, couch: false }), S1.iceSit({ tears: 2, couch: false }),
  S1.iceSit({ tears: 2, melt: true, couch: false }), S1.icePuddlePhone().split(S1.couchBlock).join(''),
].map((g, i) => `<g id="ice${i}" style="display:none">${ICE.wrap(g)}</g>`).join('');
const livRoom = `<svg id="Sliv" viewBox="0 0 1920 1080">
  <defs><radialGradient id="phGlow"><stop offset="0" stop-color="#9CC8FF" stop-opacity=".8"/><stop offset="1" stop-color="#9CC8FF" stop-opacity="0"/></radialGradient></defs>
  <ellipse id="floorPud" cx="545" cy="806" rx="0" ry="0" fill="#BFE8F7" stroke="${INK}" stroke-width="3"/>
  <g id="ice" transform="translate(410,808) scale(2.4)"><g id="iceSq" filter="url(#i_wob)">${iceStages}</g></g>
  <ellipse id="iceGlow" cx="410" cy="560" rx="150" ry="150" fill="url(#phGlow)" style="mix-blend-mode:screen"/>
  <g id="drops">${Array.from({ length: 5 }, (_, i) => `<use id="dr${i}" href="#i_drop" style="display:none"/>`).join('')}</g>
</svg>`;

// ---- phone insert: the sad dog video, phone held sideways
const dogSvg = prefixer('dg')(PR.sceneVideoDog())
  .replace('<g transform="translate(1540,614)">', '<g id="dg_train" transform="translate(1540,614)">')
  .replace(/<g transform="translate\(820,930\) scale\(2.3\)">/, '<g id="dg_dog" transform="translate(820,930) scale(2.3)">')
  .replace('<svg ', '<svg x="300" y="170" width="1320" height="742.5" ');
const phone = `<svg id="Sph" viewBox="0 0 1920 1080">
  <rect width="1920" height="1080" fill="#0A0D22"/><ellipse cx="960" cy="540" rx="900" ry="560" fill="#6FA4FF" opacity=".16"/>
  <g id="phoneAll">
   <rect x="240" y="120" width="1440" height="842" rx="74" fill="#1E1E26" stroke="${INK}" stroke-width="7"/>
   <g id="dogZoom">${dogSvg}</g>
   <rect x="300" y="170" width="1320" height="742.5" fill="none" stroke="#000" stroke-width="2"/>
   <rect x="300" y="864" width="1320" height="48.5" fill="#000" opacity=".35"/><rect x="330" y="884" width="1260" height="7" rx="3.5" fill="#fff" opacity=".35"/><rect id="dgProg" x="330" y="884" width="300" height="7" rx="3.5" fill="#FF5A5A"/>
   <text x="1590" y="226" font-family="Segoe UI,Tahoma,sans-serif" font-weight="800" font-size="36" fill="#fff" stroke="#000" stroke-width="1" paint-order="stroke" direction="rtl" text-anchor="start">كلب بيستنّى صاحبه كل يوم في المحطة 💔</text>
   <rect x="262" y="480" width="22" height="120" rx="11" fill="#2E2E38"/>
  </g>
  <g id="phHands" stroke="${INK}" stroke-width="7" stroke-linecap="round">
   <path d="M60,1140 Q150,960 250,860" fill="none" stroke-width="64"/><path d="M60,1140 Q150,960 250,860" fill="none" stroke="#7B8FD6" stroke-width="50"/><circle cx="262" cy="850" r="58" fill="#7B8FD6"/>
   <path d="M1860,1140 Q1770,960 1670,860" fill="none" stroke-width="64"/><path d="M1860,1140 Q1770,960 1670,860" fill="none" stroke="#7B8FD6" stroke-width="50"/><circle cx="1658" cy="850" r="58" fill="#7B8FD6"/>
  </g>
</svg>`;

// ---- shots H–J: the falafel's room (clock at 10:00 on the nightstand), the others peek from the door (x 1570..1830, floor 824)
const FAL_BED = { x: 793, y: 644, s: 2.2 };
const falCovered = FAL.pose('characters/falafel/falafel_poses_extra.svg', 1, s => s.replace(/<g font-family="Segoe UI,Tahoma,sans-serif" font-weight="800" fill="#5A6DB8"[\s\S]*?<\/g>/, ''));
const falTalk = FAL.wrap(S1.falafelTalk({ withBed: false, withBubble: false }).replace('<ellipse cx="1" cy="-169" rx="4.6" ry="5.6" class="m"/>', '<ellipse id="mouth" cx="1" cy="-169" rx="4.6" ry="5.6" class="m"/>'));
if (!falTalk.includes('f_mouth')) throw new Error('falafel mouth not found');
const Z = (i) => `<text id="z${i}" font-family="Segoe UI,Tahoma,sans-serif" font-weight="800" fill="#8FA2F0" stroke="${INK}" stroke-width="1.6" paint-order="stroke" font-size="58">Z</text>`;
const falRoom = `<svg id="Sfal" viewBox="0 0 1920 1080">
  <defs><clipPath id="doorClip"><rect x="1574" y="150" width="256" height="700"/></clipPath></defs>
  <g id="falBed" transform="translate(${FAL_BED.x},${FAL_BED.y}) scale(${FAL_BED.s})"><g id="falBreath" filter="url(#f_wob)">
    <g id="falA">${falCovered}</g><g id="falB" style="display:none">${falTalk}</g></g></g>
  <g id="zzz">${[0, 1, 2].map(Z).join('')}</g>
  <g clip-path="url(#doorClip)"><g id="trio">
    <g id="trC" transform="translate(1772,822) scale(1.5)" filter="url(#c_wob)">${CAC.pose('characters/cactus/cactus_poses_ep01.svg', 0)}</g>
    <g id="trE" transform="translate(1655,826) scale(1.45)" filter="url(#e_wob)">${EGG.pose(EP, 0)}</g>
    <g id="trI" transform="translate(1712,824) scale(1.5)" filter="url(#i_wob)">${ICE.pose('characters/ice/ice_poses_ep01.svg', 0)}</g>
  </g></g>
  <g id="talkBub" style="display:none"><g id="talkBubIn">
    <path d="M-185,-40 Q-185,-96 -100,-96 H100 Q185,-96 185,-40 Q185,14 100,14 H-10 L-40,58 L-34,14 H-100 Q-185,14 -185,-40Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <text id="tb1" x="0" y="-22" font-family="Segoe UI,Tahoma,sans-serif" font-size="46" font-weight="800" text-anchor="middle" direction="rtl" fill="${INK}">...فلافل...</text>
    <text id="tb2" x="0" y="-22" font-family="Segoe UI,Tahoma,sans-serif" font-size="46" font-weight="800" text-anchor="middle" direction="rtl" fill="${INK}" style="display:none">...مش طعمية...</text></g></g>
</svg>`;

// ------------------------------------------------------------------ 3. page
const au = 'data:audio/wav;base64,' + fs.readFileSync(path.join(here, 'sec1_audio.wav')).toString('base64');
const html = `<!DOCTYPE html>
<html lang="ar"><head><meta charset="utf-8"><title>صبّارة 01 | الجزء 1: مش أنا لوحدي</title>
<style>
 html,body{margin:0;height:100%;background:#000;overflow:hidden}
 #wrap{position:absolute;left:50%;top:50%;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden;background:#000}
 .L{position:absolute;inset:0;overflow:hidden;display:none}
 .cam{position:absolute;inset:0;transform-origin:0 0}
 .cam>img,.cam>svg,.L>svg{position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:visible}
 #Sph{overflow:hidden}
 .tint{position:absolute;inset:0;background:#0b1440;opacity:.38;mix-blend-mode:color;pointer-events:none}
 .night{position:absolute;inset:0;background:radial-gradient(ellipse 620px 470px at 430px 560px,rgba(90,150,255,0),rgba(8,12,40,.78) 70%);mix-blend-mode:multiply;pointer-events:none}
 .dim{position:absolute;inset:0;background:radial-gradient(ellipse 900px 640px at 50% 52%,rgba(0,0,0,0),rgba(6,8,26,.5));pointer-events:none}
 #black{position:absolute;inset:0;background:#000;pointer-events:none}
 #play{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);font:700 34px Segoe UI,Tahoma;padding:22px 46px;border:0;border-radius:40px;background:#6FB25C;color:#2A1810;cursor:pointer;z-index:9}
</style></head><body>
${EGG.defs}${ICE.defs}${FAL.defs}${CAC.defs}
<div id="wrap">
 <div class="L" id="Ldh"><div class="cam" id="Cdh">${dollhouse}</div></div>
 <div class="L" id="Legg"><div class="cam" id="Cegg"><img src="${img('loc_bedroom_egg_night.svg')}"><div class="dim"></div>${eggRoom}</div></div>
 <div class="L" id="Lliv"><div class="cam" id="Cliv"><img src="${img('loc_living_room.svg')}"><div class="tint"></div><div class="night"></div>${livRoom}</div></div>
 <div class="L" id="Lph">${phone}</div>
 <div class="L" id="Lfal"><div class="cam" id="Cfal"><img src="${img('loc_bedroom_falafel_night_clock.svg')}"><div class="dim"></div>${falRoom}</div></div>
 <div id="black"></div>
</div>
<button id="play">▶ شغّل</button><audio id="au" src="${au}" preload="auto"></audio>
<script>
const FM=${JSON.stringify(FM)}, DUR=${DUR}, FINN_T=${FINN_T};
${fs.readFileSync(path.join(here, 'scene.js'), 'utf8')}
</script></body></html>`;
fs.writeFileSync(path.join(here, 'sec1.html'), html);
console.log('ok  html', (html.length / 1e6).toFixed(1) + 'MB');

// ---- retime onto the real narration (sentence times from the Gemini transcript of ep01_full_Veda.wav)
require(path.join(__dirname, '..', '..', 'engine', 'retime.js'))(here, 'sec1', {"voice":"ep01_full_Veda_v2.wav","narr":[35.9,81.5],"tail":7,"oldDur":72,"fx":["finn.wav","sfx.wav"],"fxVol":[1.15,0.9],"anchors":[[36.2,0.77],[41,7.99],[44.9,13.93],[46.7,16.7],[53,24.98],[57.2,32.08],[60.5,38.23],[62.1,40.53],[63.8,41.53],[65.9,44.79],[68.6,47.34],[71,50.51],[77.9,60.8],[81.6,65.2]]});
