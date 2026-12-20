// Opening shots 1–8. Injected into opening.html by build.js (CM/SM/DUR are defined before this code).
// Shot times (T, seconds):
//  S1 0–7.1 cactus on couch, phone light · S2 7.1–12.7 camera to clock, hands to 12:00, back
//  S3 12.7–15.9 clock time-lapse to 3:07, pull back: red eyes (no cobweb: user removed it) · S4 15.9–20.0 the phone video
//  S5 20.0–24.5 close-up, eyes to camera · S6 24.5–35.7 spray rises behind the couch and whispers
//  S7 35.7–40.9 spray rubs hands, cactus taps "next" · S8 40.9–46 logo + title
const $ = id => document.getElementById(id);
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const smooth = x => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const seg = (t, a, b) => smooth((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const lerpA = (A, B, k) => A.map((v, i) => lerp(v, B[i], k));
const outBack = x => { x = clamp01(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const outCubic = x => 1 - Math.pow(1 - clamp01(x), 3);
const bounce = x => { x = clamp01(x); const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + .75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + .9375; return n * (x -= 2.625 / d) * x + .984375; };
const tri = (t, a, d) => (t < a || t > a + d) ? 0 : 1 - Math.abs((t - a) / d * 2 - 1);
document.fonts.load("74px GS"); // start loading the logo font now, so document.fonts.ready waits for it
const set = (el, k, v) => el.setAttribute(k, v);
const q = (A) => `M${A[0]},${A[1]} Q${A[2]},${A[3]} ${A[4]},${A[5]}`;

const wrap = $('wrap'), cam = $('cam'), root = document.documentElement;
function fit() { const s = Math.min(innerWidth / 1920, innerHeight / 1080); wrap.style.transform = 'scale(' + s + ') translate(-960px,-540px)'; }
addEventListener('resize', fit); fit();

// ---------------------------------------------------------------- camera
const clampC = (x, y, k) => [Math.max(960 / k, Math.min(1920 - 960 / k, x)), Math.max(540 / k, Math.min(1080 - 540 / k, y))];
function camMove(A, B, k) { // A,B = [x,y,z]; log-zoom with a gentle pull-back in the middle
  const [ax, ay] = clampC(A[0], A[1], A[2]), [bx, by] = clampC(B[0], B[1], B[2]);
  const z = A[2] * Math.pow(B[2] / A[2], k) * (1 - 0.1 * Math.sin(Math.PI * k));
  return [...clampC(lerp(ax, bx, k), lerp(ay, by, k), z), z];
}
function setCam([x, y, z]) { [x, y] = clampC(x, y, z); cam.style.transform = 'translate(' + (960 - x * z) + 'px,' + (540 - y * z) + 'px) scale(' + z + ')'; }
const CLOCK = [900, 200, 2.5];

// ---------------------------------------------------------------- clock
function clockAt(t) {
  let minA, hourA;
  if (t < 12.7) {
    const sw = seg(t, 7.95, 8.7), st = t > 8.7 ? 3 * Math.exp(-(t - 8.7) * 9) * Math.sin((t - 8.7) * 30) : 0;
    minA = -60 + 60 * sw + st; hourA = -5 + 5 * sw;
  } else {
    const sp = seg(t, 12.8, 13.9), st = t > 13.9 ? 4 * Math.exp(-(t - 13.9) * 8) * Math.sin((t - 13.9) * 28) : 0;
    minA = 1122 * sp + st; hourA = 93.5 * sp;
  }
  set($('hM'), 'transform', 'rotate(' + minA.toFixed(2) + ' 900 200)'); set($('hH'), 'transform', 'rotate(' + hourA.toFixed(2) + ' 900 200)');
}

// ---------------------------------------------------------------- cactus
const UP_L = [-11, -130, -28, -112, -12, -100], LAP_L = [-11, -130, -30, -96, -14, -78];
const UP_R = [11, -130, 28, -112, 12, -102], LAP_R = [11, -130, 30, -96, 14, -80], TAP_R = [11, -130, 27, -124, 3, -111];
const BLINKS = [3.2, 6.6, 10.9, 21.3, 23.4, 31.8, 37.3];
let lastCM = null;
function cactusAt(t, f24) {
  const red = t >= 12.7;
  // arms: lower the phone into the lap ("خلاص كده"), raise it again while the spray whispers
  const lap = seg(t, 24.8, 25.6) * (1 - seg(t, 30.6, 31.4));
  const tap = seg(t, 39.32, 39.5) * (1 - seg(t, 39.62, 39.85));
  const L = lerpA(UP_L, LAP_L, lap), R = lerpA(lerpA(UP_R, LAP_R, lap), TAP_R, tap);
  set($('cALo'), 'd', q(L)); set($('cALi'), 'd', q(L)); set($('cHL'), 'cx', L[4] + 1); set($('cHL'), 'cy', L[5] + 1);
  set($('cARo'), 'd', q(R)); set($('cARi'), 'd', q(R)); set($('cHR'), 'cx', R[4] - 1); set($('cHR'), 'cy', R[5] + 1);
  set($('cPhone'), 'transform', 'translate(0,' + (22 * lap).toFixed(2) + ') rotate(' + (-6 - 10 * lap).toFixed(2) + ' 0 -104)');
  const flash = tri(t, 39.48, 0.3);
  set($('cScreen'), 'fill', flash > 0 ? 'rgb(' + Math.round(191 + 64 * flash) + ',' + Math.round(224 + 31 * flash) + ',255)' : '#BFE0FF');
  // tap bubble (⏭) pops beside the phone
  const tb = $('cTap'), tk = (t - 39.5) / 0.8;
  if (tk > 0 && tk < 1) { tb.style.display = ''; const s = outBack(tk * 3) * (1 - smooth((tk - 0.7) / 0.3)); set(tb, 'transform', 'translate(34,' + (-118 - 10 * tk).toFixed(1) + ') scale(' + s.toFixed(3) + ')'); } else tb.style.display = 'none';
  // eyes
  let dx = 0, dy = red ? 2.6 : 2;
  if (t >= 20 && t < 24.5) dy = lerp(2.6, 0, seg(t, 20.05, 20.95));
  if (t >= 24.5 && t < 35.7) {
    const look = seg(t, 28.35, 28.9) * (1 - seg(t, 30.6, 31.3));
    dy = lerp(lerp(0, 1.2, seg(t, 24.8, 25.6)), 0, look); dx = 3.2 * look;
    dy = lerp(dy, 2.6, seg(t, 30.6, 31.3));
  }
  set($('pL'), 'cx', -10 + dx); set($('pL'), 'cy', -173 + dy); set($('pR'), 'cx', 10 + dx); set($('pR'), 'cy', -173 + dy);
  set($('hL'), 'cx', -9 + dx); set($('hL'), 'cy', -174.3 + dy); set($('hR'), 'cx', 11 + dx); set($('hR'), 'cy', -174.3 + dy);
  const pr = red ? 2.3 : 3; set($('pL'), 'r', pr); set($('pR'), 'r', pr);
  set($('ewL'), 'fill', red ? '#FFE1DC' : '#fff'); set($('ewR'), 'fill', red ? '#FFE1DC' : '#fff');
  $('cVeins').style.display = $('cBags').style.display = red ? '' : 'none';
  $('cBlush').style.display = red ? 'none' : '';
  set($('cBrow'), 'd', red ? 'M-17,-184 Q-11,-183 -5,-184.5 M5,-184.5 Q11,-183 17,-184' : 'M-17,-185 Q-11,-188 -5,-185 M5,-185 Q11,-188 17,-185');
  // lids: open level + blinks (no blinking in the frozen 3:07 reveal = creepier)
  let open = red ? -176.8 : -182.4;
  if (t >= 24.5 && t < 35.7) { open = lerp(open, -171, seg(t, 24.9, 25.7)); open = lerp(open, -178.6, seg(t, 28.3, 28.5)); open = lerp(open, -176.8, seg(t, 29.2, 30.4) * seg(t, 28.3, 28.5)); }
  let b = 0; for (const s of BLINKS) b = Math.max(b, tri(t, s, 0.18));
  const y = lerp(open, -165.6, b);
  if (y > -181.8) { set($('cLid'), 'd', `M-16.4,${y} Q-10,${y + 2} -3.6,${y} L-3.6,-182.4 L-16.4,-182.4Z M3.6,${y} Q10,${y + 2} 16.4,${y} L16.4,-182.4 L3.6,-182.4Z`); set($('cLidLn'), 'd', `M-16.4,${y} Q-10,${y + 2} -3.6,${y} M3.6,${y} Q10,${y + 2} 16.4,${y}`); }
  else { set($('cLid'), 'd', ''); set($('cLidLn'), 'd', ''); }
  // head tilt
  const tilt = (t >= 20 && t < 24.5 ? -2.5 * seg(t, 20.2, 21) : 0) + (t >= 24.5 && t < 35.7 ? 5 * seg(t, 28.35, 28.9) * (1 - seg(t, 30.6, 31.3)) : 0);
  set($('cHead'), 'transform', 'rotate(' + tilt.toFixed(2) + ' 0 -146)');
  // mouth (narration lip-sync; silent squiggle in the red-eye state)
  let m = CM[Math.min(CM.length - 1, f24)];
  if (m === 'rest' && red) m = 'zz';
  if (t >= 12.7 && t < 15.9) m = 'zz';
  if (m !== lastCM) { if (lastCM) $('cm_' + lastCM).style.display = 'none'; $('cm_' + m).style.display = ''; lastCM = m; }
  // body idle + glow
  const br = 1 + 0.012 * Math.sin(t * 2.4), sw = 1.2 * Math.sin(t * 1.3);
  set($('actor'), 'transform', 'translate(410,688) rotate(' + sw.toFixed(3) + ') scale(2.4,' + (2.4 * br).toFixed(4) + ')');
  set($('glowC'), 'cy', -95 + 18 * lap); set($('glowC'), 'opacity', ((.85 + .15 * Math.sin(t * 23) * Math.sin(t * 7.3)) * (1 - 0.45 * lap) + 0.5 * flash).toFixed(3));
}

// ---------------------------------------------------------------- spray
const sMouth = { sb: null, ss: null };
function sprayMouth(pre, m) { if (sMouth[pre] !== m) { if (sMouth[pre]) $(pre + '_' + sMouth[pre]).style.display = 'none'; $(pre + '_' + m).style.display = ''; sMouth[pre] = m; } }
function limbD(id, A) { set($(id + 'o'), 'd', q(A)); set($(id + 'i'), 'd', q(A)); }
function sprayAt(t, f24) {
  const talking = t >= 28.1 && t < 35.5, sm = SM[Math.min(SM.length - 1, f24)], loud = talking && sm !== 'rest' ? 1 : 0;
  // behind the couch (S6)
  const B = $('spB');
  if (t >= 26.3 && t < 35.7) {
    B.style.display = '';
    const rise = outBack(seg(t, 26.35, 27.05) * 0.999 + (t > 27.05 ? 0.001 : 0)), lean = seg(t, 27.35, 27.9);
    const X = 605 - 12 * lean, Y = 863 + 300 * (1 - rise);
    set(B, 'transform', 'translate(' + X.toFixed(1) + ',' + Y.toFixed(1) + ') scale(2.4)');
    set($('sb_head'), 'transform', 'rotate(' + (-18 * lean - 1.5 * loud * Math.sin(t * 9)).toFixed(2) + ' 0 -146)');
    const A1 = lerpA([-11, -130, -24, -120, -20, -150], [-11, -130, -32, -146, -28, -170], lean);
    limbD('sbA1', A1); set($('sbH1'), 'cx', A1[4]); set($('sbH1'), 'cy', A1[5] - 2);
    const hy = lerp(-150, (464 - Y) / 2.4, seg(t, 26.55, 26.95)), A2 = [11, -130, 30, -150, 24, hy + 2];
    limbD('sbA2', A2); set($('sbH2'), 'cx', 24); set($('sbH2'), 'cy', hy);
    set($('sbLines'), 'opacity', (loud * (0.6 + 0.4 * Math.sin(t * 20))).toFixed(2));
    sprayMouth('sb', talking ? sm : 'rest');
  } else B.style.display = 'none';
  // standing beside the couch, rubbing hands (S7)
  const S = $('spS');
  if (t >= 35.7 && t < 40.9) {
    S.style.display = ''; $('spGlow').style.display = '';
    const chuckle = t > 39.7 ? 1 : 0, bob = chuckle * 1.4 * Math.abs(Math.sin(t * 17));
    set(S, 'transform', 'translate(800,782) scale(2.4)');
    set($('ssUp'), 'transform', 'translate(0,' + bob.toFixed(2) + ') rotate(-3 0 -74)');
    const w = t * 10, h1 = [-4 + 2.6 * Math.sin(w), -107 + 2 * Math.cos(w)], h2 = [4 - 2.6 * Math.sin(w), -105 - 2 * Math.cos(w)];
    limbD('ssA1', [-11, -130, -27, -110, h1[0], h1[1]]); set($('ssH1'), 'cx', h1[0]); set($('ssH1'), 'cy', h1[1]);
    limbD('ssA2', [11, -130, 27, -108, h2[0], h2[1]]); set($('ssH2'), 'cx', h2[0]); set($('ssH2'), 'cy', h2[1]);
    set($('ss_head'), 'transform', 'rotate(' + (-6 + 2 * Math.sin(t * 2.2)).toFixed(2) + ' 0 -146)');
    sprayMouth('ss', chuckle ? 'grin' : 'rest');
  } else { S.style.display = 'none'; $('spGlow').style.display = 'none'; }
}

// ---------------------------------------------------------------- phone video (S4)
const rot = (v, a) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
const tipL = a => { const r = rot([7, -172], a); return [908 + r[0], 772 + r[1]]; };
const tipR = a => { const r = rot([-7, -170], a); return [942 + r[0], 772 + r[1]]; };
const R0 = [1075, 700];
function videoAt(t) {
  const ts = t - 15.9;
  const aL = -120 * seg(ts, 1.1, 1.85), aR = 120 * seg(ts, 2.8, 3.4);
  set($('vStripL'), 'transform', 'rotate(' + aL.toFixed(2) + ' 908 772)'); set($('vStripR'), 'transform', 'rotate(' + aR.toFixed(2) + ' 942 772)');
  let P, j = 20;
  if (ts < 0.15) P = R0;
  else if (ts < 0.9) P = lerpA(R0, tipL(0), smooth((ts - 0.15) / 0.75));
  else if (ts < 1.85) { P = tipL(aL); j = lerp(20, 3, smooth((ts - 0.9) / 0.15)); }
  else if (ts < 2.05) { P = tipL(-120); j = lerp(3, 20, smooth((ts - 1.85) / 0.15)); }
  else if (ts < 2.65) P = lerpA(tipL(-120), tipR(0), smooth((ts - 2.05) / 0.6));
  else if (ts < 3.4) { P = tipR(aR); j = lerp(20, 3, smooth((ts - 2.65) / 0.15)); }
  else if (ts < 3.6) { P = tipR(120); j = lerp(3, 20, smooth((ts - 3.4) / 0.15)); }
  else P = lerpA(tipR(120), R0, smooth((ts - 3.6) / 0.5));
  set($('vPliers'), 'transform', 'translate(' + P[0].toFixed(1) + ',' + P[1].toFixed(1) + ') rotate(22)');
  set($('vJawU'), 'transform', 'rotate(' + (j / 2).toFixed(2) + ' 42 0)'); set($('vJawD'), 'transform', 'rotate(' + (-j / 2).toFixed(2) + ' 42 0)');
  const hand = [P[0] + 111, P[1] + 45];
  set($('vHandR'), 'cx', hand[0].toFixed(1)); set($('vHandR'), 'cy', hand[1].toFixed(1));
  set($('vArmR'), 'd', 'M1000,628 Q1090,700 ' + hand[0].toFixed(1) + ',' + hand[1].toFixed(1));
  const proud = ts > 3.6; $('vFaceBusy').style.display = proud ? 'none' : ''; $('vFaceProud').style.display = proud ? '' : 'none';
  // punch zoom on "بكمّاشة" + shake
  const z = 1 + 0.5 * outCubic((ts - 3.02) / 0.14) * (ts > 3.02 ? 1 : 0), sh = ts > 3.02 && ts < 3.3 ? 5 * Math.sin(ts * 90) : 0;
  set($('vContent'), 'transform', 'translate(' + (930 + sh).toFixed(1) + ',560) scale(' + z.toFixed(3) + ') translate(-930,-560)');
  const pw = 120 + ts * 22; set($('vProg'), 'width', pw.toFixed(1)); set($('vProgDot'), 'cx', (736 + pw).toFixed(1));
  const sway = 'rotate(' + (1.2 * Math.sin(ts * 1.3) - 1).toFixed(2) + ' 960 600) translate(960,560) scale(' + (1 + 0.02 * ts).toFixed(4) + ') translate(-960,-560)';
  set($('vPhone'), 'transform', sway); set($('vHands'), 'transform', sway);
}

// ---------------------------------------------------------------- logo (S8)
// notebook page slides over the room (0–0.5), highlighter swipes right→left (0.55–0.95),
// the word is written right→left (0.9–1.6), tape slaps on (1.65–1.95), cactus drops onto the alef (2.0–2.7)
const LG_AX = 914.4, LG_HY = 632;
let lgLaidOut = false;
function lgLayout() {
  const t = $('lgTtl'), w = t.getComputedTextLength(); if (!w) return;
  const gap = 30, tot = w + gap + 90, x0 = -tot / 2;
  t.setAttribute('x', (x0 + 90 + gap + w / 2).toFixed(1)); $('lgNum').setAttribute('x', (x0 + 45).toFixed(1)); lgLaidOut = true;
}
function logoAt(t) {
  lgLayout(); // every frame: cheap, and safe if the font arrived late
  const tl = t - 40.9;
  const pk = outCubic(tl / 0.5);
  set($('lgAll'), 'transform', 'translate(' + (1990 * (1 - pk)).toFixed(1) + ',' + (30 * (1 - pk)).toFixed(1) + ') rotate(' + (7 * (1 - pk)).toFixed(2) + ' 0 1080)');
  const hl = smooth((tl - 0.55) / 0.4) * 850; set($('lgHlR'), 'x', (1400 - hl).toFixed(1)); set($('lgHlR'), 'width', hl.toFixed(1));
  const wr = clamp01((tl - 0.9) / 0.7) * 760; set($('lgWR'), 'x', (1360 - wr).toFixed(1)); set($('lgWR'), 'width', wr.toFixed(1));
  const tk = (tl - 1.65) / 0.3, ts = tk <= 0 ? 0 : lerp(1.35, 1, outBack(tk));
  $('lgTape').style.display = tk > 0 ? '' : 'none';
  set($('lgTape'), 'transform', 'translate(960,925) rotate(' + (-6 * (1 - clamp01(tk))).toFixed(2) + ') scale(' + ts.toFixed(3) + ')');
  set($('lgTape'), 'opacity', clamp01(tk * 3).toFixed(3));
  const hk = (tl - 2.0) / 0.7, hy = lerp(-340, LG_HY, bounce(hk)), land = tri(hk, 0.33, 0.2) + tri(hk, 0.70, 0.14) * 0.5;
  const breathe = hk > 1 ? 0.012 * Math.sin((hk - 1) * 4) : 0;
  $('lgHead').style.display = hk > 0 ? '' : 'none';
  set($('lgHead'), 'transform', 'translate(' + LG_AX + ',' + hy.toFixed(1) + ') scale(' + (1 + 0.14 * land + breathe).toFixed(3) + ',' + (1 - 0.14 * land + breathe).toFixed(3) + ')');
  // pencil doodles "boil" like hand-drawn animation: new wobble every 1/8 s
  set($('lgWobT'), 'seed', 3 + (Math.floor(t * 8) % 4));
}

// ---------------------------------------------------------------- frame
function render(t) {
  const f24 = Math.floor(t * 24);
  const inVid = t >= 15.9 && t < 20.0, inLogo = t >= 40.9;
  $('vid').style.display = inVid ? '' : 'none'; $('logo').style.display = inLogo ? '' : 'none';
  cam.style.visibility = (inVid || (inLogo && t >= 41.4)) ? 'hidden' : 'visible';
  // black: screen wakes up with the phone light, fades out at the end
  let blk = 0;
  if (t < 0.12) blk = 1 - t / 0.12;
  if (t > 45.3) blk = smooth((t - 45.3) / 0.7);
  $('black').style.opacity = blk.toFixed(3);
  if (inVid) { videoAt(t); return; }
  if (inLogo) { logoAt(t); if (t >= 41.4) return; t = 40.899; } // the room stays (frozen) under the sliding page
  // cold open (0–3.1): flash-forward to 3:07, red eyes, crash zoom — then a rewind zip back to the start
  const teaser = t < 3.1, tt = t;
  $('flash').style.opacity = (Math.max(tri(t, 0, 0.25), tri(t, 2.95, 0.3)) * 0.9).toFixed(3);
  const st = t < 4.39 ? 0 : t < 7.6 ? 1 : 1 - seg(t, 7.6, 8.0);
  $('stamp').style.opacity = st.toFixed(3);
  set($('stampG'), 'transform', 'translate(1380,300) rotate(-8) scale(' + (t < 4.39 ? 2 : (2.2 - 1.2 * outBack((t - 4.39) / 0.22))).toFixed(3) + ')');
  if (teaser) t = 15.0 + t * 0.4;
  clockAt(t); cactusAt(t, f24); sprayAt(t, f24);
  // camera per shot
  let C;
  if (teaser) {
    const sh = 1 - smooth(tt / 0.5), k = outCubic(tt / 2.6);
    setCam([410 + 14 * sh * Math.sin(tt * 70), 395 + 10 * sh * Math.cos(tt * 63), 5.2 - 1.2 * k]);
    root.style.setProperty('--gx', '410px'); root.style.setProperty('--gy', '470px'); root.style.setProperty('--rx', '520px'); root.style.setProperty('--ry', '420px');
    return;
  }
  const z1 = 1.6 + 0.015 * t, CAC = [410, 520, z1];
  if (t < 7.1) C = CAC;
  else if (t < 12.7) C = camMove(CAC, CLOCK, seg(t, 7.1, 8.15) * (1 - seg(t, 9.1, 10.1)));
  else if (t < 15.9) C = camMove(CLOCK, [410, 480, 1.9], seg(t, 14.2, 15.25));
  else if (t < 24.5) C = [410, 405, 2.9 + 0.05 * (t - 20)];
  else if (t < 35.7) C = [470, 430, 2.0 + 0.2 * smooth((t - 24.5) / 11.2)];
  else { const k = outCubic((t - 39.25) / 0.3) * (t > 39.25 ? 1 : 0); C = [lerp(610, 470, k), lerp(500, 500, k), lerp(1.5, 2.0, k)]; }
  setCam(C);
  root.style.setProperty('--gx', '410px'); root.style.setProperty('--gy', '470px');
  root.style.setProperty('--rx', t >= 35.7 ? '760px' : '520px'); root.style.setProperty('--ry', t >= 35.7 ? '520px' : '420px');
}

const Q = new URLSearchParams(location.search);
if (Q.has('t') || Q.has('render')) { $('play').remove(); render(parseFloat(Q.get('t') || 0)); }
else {
  render(0);
  $('play').onclick = () => {
    $('play').style.display = 'none'; const au = $('au'); au.currentTime = 0; au.play();
    (function loop() { render(au.currentTime); if (!au.ended) requestAnimationFrame(loop); else { render(DUR - 0.01); $('play').style.display = ''; $('play').textContent = '↻ أعد'; } })();
  };
}
window.render = render;
