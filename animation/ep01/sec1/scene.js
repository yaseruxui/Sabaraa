// Section 1 shots. Injected into sec1.html by build.js (FM, DUR, FINN_T are defined before this code).
// Sentence starts in T (narration = Veda part1 shifted by -31.0 s), measured from the pauses:
//  A 0.77 "وخلّيني أقولكم…" (سهران 6.34)            · B 7.99 "البيضة مثلًا…"
//  C 13.93 "هي بس… بتفتكر" (عشر سنين ~16.7, بالهنا 19.52, وإنت كمان 23.09) · D 24.98 "ومن ساعتها…" (الشق بيزيد 29.46)
//  E 32.08 "التلج بقى…" (حزينة 35.2)                  · F 37.28 دمعة 38.23 · دمعتين 40.53 · تالت فيديو 41.53 · بقى بركة 43.74
//  G 44.79 "وطبعًا مين…" (محدش 47.34)                 · H 50.51 "وفي الآخر… الفلافل" (الساعة عشرة ~55)
//  I 60.8 "وبصراحة؟…"                                  · J 65.2 he turns over, Finn "…فلافل… مش طعمية…" from 65.9
const $ = id => document.getElementById(id);
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const smooth = x => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const seg = (t, a, b) => smooth((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const lerpA = (A, B, k) => A.map((v, i) => lerp(v, B[i], k));
const outBack = x => { x = clamp01(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const outCubic = x => 1 - Math.pow(1 - clamp01(x), 3);
const inCubic = x => Math.pow(clamp01(x), 3);
const tri = (t, a, d) => (t < a || t > a + d) ? 0 : 1 - Math.abs((t - a) / d * 2 - 1);
const set = (el, k, v) => el.setAttribute(k, v);
const vis = (el, on) => { el.style.display = on ? '' : 'none'; };
const popS = (t, a, d = 0.35) => t < a ? 0 : outBack((t - a) / d);
const flick = t => 0.5 + 0.25 * Math.sin(t * 23) * Math.sin(t * 7.3) + 0.15 * Math.sin(t * 3.1);

const wrap = $('wrap');
function fit() { const s = Math.min(innerWidth / 1920, innerHeight / 1080); wrap.style.transform = 'scale(' + s + ') translate(-960px,-540px)'; }
addEventListener('resize', fit); fit();

// ---------------------------------------------------------------- camera (same model as the opening)
const clampC = (x, y, k) => [Math.max(960 / k, Math.min(1920 - 960 / k, x)), Math.max(540 / k, Math.min(1080 - 540 / k, y))];
function camMove(A, B, k) {
  const [ax, ay] = clampC(A[0], A[1], A[2]), [bx, by] = clampC(B[0], B[1], B[2]);
  const z = A[2] * Math.pow(B[2] / A[2], k);
  return [...clampC(lerp(ax, bx, k), lerp(ay, by, k), z), z];
}
function setCam(el, [x, y, z], sx = 0, sy = 0) { [x, y] = clampC(x, y, z); el.style.transform = 'translate(' + (960 - x * z + sx) + 'px,' + (540 - y * z + sy) + 'px) scale(' + z + ')'; }
const LAYERS = ['Ldh', 'Legg', 'Lliv', 'Lph', 'Lfal'];
let curL = null;
function show(id) { if (id === curL) return; for (const L of LAYERS) $(L).style.display = L === id ? 'block' : 'none'; curL = id; }

// ---------------------------------------------------------------- A: the dolls' house
const rgs = [0, 1, 2, 3].map(i => $('dh_rg' + i)), wins = [...document.querySelectorAll('#Sdh .win')];
function dollAt(t) {
  const k = outBack(clamp01((t - 0.9) / 0.8));
  set($('dh_roof'), 'transform', 'translate(0,' + (30 * (1 - k)).toFixed(2) + ') rotate(' + (-9 * k).toFixed(2) + ' 600 240)');
  const th = 100 * smooth((t - 1.55) / 1.0), F = $('dh_facade');
  vis(F, th < 96);
  const r = th * Math.PI / 180;
  set(F, 'transform', 'translate(440,670) skewY(' + (-14 * Math.sin(r)).toFixed(2) + ') scale(' + Math.cos(r).toFixed(4) + ',1) translate(-440,-670)');
  wins.forEach((w, i) => set(w, 'opacity', (0.3 + 0.45 * flick(t + i * 1.7)).toFixed(3)));
  const pulse = tri(t, 6.25, 0.9);
  rgs.forEach((g, i) => set(g, 'opacity', (seg(t, 2.0, 2.8) * (0.35 + 0.4 * flick(t * 1.1 + i * 2.3) + 0.5 * pulse)).toFixed(3)));
  const C = t < 7.3 ? [960, 560, 1 + 0.012 * t] : camMove([960, 560, 1.088], [700, 505, 3.4], inCubic((t - 7.3) / 0.69));
  setCam($('Cdh'), C);
}

// ---------------------------------------------------------------- B–D: the egg's room
const dots = [...document.querySelectorAll('#Sbub .dot')], dotR = dots.map(d => +d.getAttribute('r'));
function eggAt(t) {
  set($('eggBreath'), 'transform', 'scale(1,' + (1 + 0.008 * Math.sin(t * 2)).toFixed(4) + ')');
  // the crack: part of it is there all night, at "الشق بيزيد" it runs further (and a "كراك!")
  const cr = lerp(0.42, 1, outCubic((t - 29.48) / 0.32));
  set($('e_crack'), 'stroke-dashoffset', (1 - cr).toFixed(3));
  vis($('e_crackB'), t > 29.72);
  const kk = $('krak'), kOn = t > 29.5 && t < 31.4;
  vis(kk, kOn);
  if (kOn) { const s = popS(t, 29.5, 0.3) * (1 - smooth((t - 31.1) / 0.3)); set(kk, 'transform', 'translate(905,470) rotate(-10) scale(' + s.toFixed(3) + ')'); }
  // C: thought bubble
  const bubOn = t > 14.1 && t < 24.98;
  vis($('bubWrap'), bubOn);
  if (bubOn) {
    const out = 1 - smooth((t - 24.55) / 0.35);
    dots.forEach((d, i) => set(d, 'r', (dotR[i] * popS(t, 14.25 + 0.2 * i, 0.25) * out).toFixed(2)));
    const s = popS(t, 14.85, 0.45) * out;
    set($('bb_cloud'), 'transform', 'translate(930,430) scale(' + Math.max(0.001, s).toFixed(3) + ') translate(-930,-430)');
    const st = t < 16.75 ? 0 : 1 + 1.2 * (1 - outCubic((t - 16.75) / 0.18));
    set($('bb_tag14'), 'transform', 'translate(1720,100) scale(' + st.toFixed(3) + ') translate(-1720,-100)');
    const p1 = popS(t, 19.5, 0.3), p2 = popS(t, 23.06, 0.3);
    set($('bb_spk1'), 'transform', 'translate(1460,230) scale(' + p1.toFixed(3) + ') translate(-1460,-230)');
    set($('bb_spk2'), 'transform', 'translate(1130,256) scale(' + p2.toFixed(3) + ') translate(-1130,-256)');
    const wave = t > 23.06 ? 5 * Math.sin((t - 23.06) * 13) * (1 - smooth((t - 24.2) / 0.4)) : 0, bob = 3 * Math.sin(t * 3);
    set($('egg14in'), 'transform', 'translate(0,' + (t > 23.06 ? -Math.abs(4 * Math.sin((t - 23.06) * 13)) : 0).toFixed(2) + ') rotate(' + (wave + 0.6 * bob).toFixed(2) + ' 0 0)');
  }
  // camera
  let C, sx = 0, sy = 0;
  if (t < 13.93) C = camMove([925, 600, 1.5], [765, 565, 2.0], (t - 7.99) / 5.94);
  else if (t < 24.98) { C = camMove([765, 565, 2.0], [1000, 520, 1.0], outCubic((t - 13.95) / 0.7)); if (t > 14.65) C = [960, 540, 1 + 0.004 * (t - 14.65)]; }
  else {
    C = [725, 548, 2.55 + 0.05 * (t - 24.98)];
    const sh = t > 29.48 && t < 29.95 ? Math.exp(-(t - 29.48) * 9) : 0;
    sx = 9 * sh * Math.sin(t * 95); sy = 6 * sh * Math.sin(t * 77);
  }
  setCam($('Cegg'), C, sx, sy);
}

// ---------------------------------------------------------------- E–G: the ice on the couch
const ices = [0, 1, 2, 3, 4].map(i => $('ice' + i)), drops = [0, 1, 2, 3, 4].map(i => $('dr' + i));
let curIce = -1;
function iceAt(t) {
  const st = t < 38.23 ? 0 : t < 40.53 ? 1 : t < 41.6 ? 2 : t < 43.72 ? 3 : 4;
  if (st !== curIce) { ices.forEach((g, i) => vis(g, i === st)); curIce = st; }
  const ts = [32, 38.23, 40.53, 41.6, 43.72][st], hit = tri(t, ts, st === 4 ? 0.4 : 0.25) * (st === 4 ? 1.8 : 1);
  const sag = st === 3 ? 0.06 * seg(t, 41.6, 43.6) : 0, sway = st >= 3 ? 0 : 1.2 * Math.sin(t * 1.4);
  set($('iceSq'), 'transform', 'translate(0,-50) rotate(' + sway.toFixed(2) + ' 0 0) scale(' + (1 + 0.05 * hit + sag * 0.5).toFixed(4) + ',' + (1 - 0.07 * hit - sag + 0.01 * Math.sin(t * 2.2)).toFixed(4) + ') translate(0,50)');
  // phone light on the face; a flash every time a new video starts
  const g = $('iceGlow'), nv = tri(t, 38.15, 0.25) + tri(t, 40.45, 0.25) + tri(t, 41.45, 0.25);
  if (st < 4) { set(g, 'cx', 410); set(g, 'cy', 575); set(g, 'rx', 150); set(g, 'ry', 150); }
  else { set(g, 'cx', 472); set(g, 'cy', 668); set(g, 'rx', 120); set(g, 'ry', 70); }
  set(g, 'opacity', ((0.7 + 0.2 * Math.sin(t * 19) * Math.sin(t * 6.1)) * (st === 4 ? 0.7 : 1) + 0.6 * nv).toFixed(3));
  // drips off the couch front, and a puddle growing on the floor
  drops.forEach((d, i) => {
    const per = 1.3, ph = (t - 42 - i * 0.55) / per, on = t > 42 + i * 0.55 && t < 50.4;
    vis(d, on);
    if (on) { const f = ph - Math.floor(ph), x = 500 + i * 17, y = 720 + 90 * f * f; set(d, 'transform', 'translate(' + x + ',' + y.toFixed(1) + ') scale(2.2)'); set(d, 'opacity', (1 - smooth((f - 0.85) / 0.15)).toFixed(2)); }
  });
  const pr = smooth((t - 44.2) / 6);
  set($('floorPud'), 'rx', (46 * pr).toFixed(1)); set($('floorPud'), 'ry', (8 * pr).toFixed(1));
  // camera
  let C;
  if (t < 37.25) C = camMove([620, 560, 1.3], [520, 560, 1.45], (t - 32.08) / 3);
  else if (t < 44.79) C = camMove([430, 560, 2.2], [430, 600, 1.85], seg(t, 41.5, 42.6));
  else {
    C = camMove([440, 630, 1.75], [470, 640, 1.6], (t - 44.79) / 5.7);
    const k = outCubic((t - 47.34) / 0.14) * (t > 47.34 ? 1 : 0) * (1 - smooth((t - 48.3) / 0.7));
    C = camMove(C, [385, 640, 3.0], k);
  }
  setCam($('Cliv'), C);
}

// ---------------------------------------------------------------- the dog video
function phoneAt(t) {
  const u = t - 35.1;
  set($('dogZoom'), 'transform', 'translate(960,541) scale(' + (1 + 0.035 * u).toFixed(4) + ') translate(-960,-541)');
  set($('dg_train'), 'transform', 'translate(' + (1540 + 70 * u).toFixed(1) + ',614)');
  set($('dg_dog'), 'transform', 'translate(820,930) scale(2.3,' + (2.3 * (1 + 0.012 * Math.sin(u * 2.6))).toFixed(4) + ')');
  set($('dgProg'), 'width', (300 + 120 * u).toFixed(1));
  const sw = 'rotate(' + (0.8 * Math.sin(u * 1.2) - 0.4).toFixed(2) + ' 960 600)';
  set($('phoneAll'), 'transform', sw); set($('phHands'), 'transform', sw);
}

// ---------------------------------------------------------------- H–J: the falafel's room
const Zs = [0, 1, 2].map(i => $('z' + i));
function falAt(t) {
  const turned = t >= 65.5;
  vis($('falA'), !turned); vis($('falB'), turned);
  const inh = Math.max(0, Math.sin(2 * Math.PI * (t - 50.6) / 2.9));
  const tk = tri(t, 65.2, 0.3), bo = tri(t, 65.5, 0.35);
  set($('falBreath'), 'transform', 'translate(0,' + (-6 * tk).toFixed(2) + ') rotate(' + (-3 * tk + 2 * bo).toFixed(2) + ' 0 -20) scale(' + (1 + 0.04 * bo).toFixed(4) + ',' + (1 + 0.025 * Math.pow(inh, 2) * (turned ? 0.4 : 1) - 0.05 * bo).toFixed(4) + ')');
  // Zzz rise while he snores
  Zs.forEach((z, i) => {
    const on = (t < 65.2 || t > 70.9), ph = ((t - 50.6) / 2.9 + i / 3) % 1;
    vis(z, on);
    if (on) set(z, 'transform', 'translate(' + (655 + 110 * ph + 12 * Math.sin(ph * 9)).toFixed(1) + ',' + (480 - 190 * ph).toFixed(1) + ') scale(' + (0.6 + 0.8 * ph).toFixed(3) + ') rotate(' + (-12 + 20 * ph).toFixed(1) + ')'), set(z, 'opacity', (Math.min(1, ph * 6) * (1 - smooth((ph - 0.75) / 0.25))).toFixed(3));
  });
  // sleep-talk: mouth follows the recording
  const m = $('f_mouth');
  if (turned) {
    const db = t >= FINN_T ? FM[Math.min(FM.length - 1, Math.floor(t * 24))] : -100, lv = clamp01((db + 42) / 24);
    set(m, 'ry', (1.1 + 6 * lv).toFixed(2)); set(m, 'rx', (4.2 + 1.2 * lv).toFixed(2));
  }
  const tb = $('talkBub'), bOn = t > 65.95 && t < 70.75;
  vis(tb, bOn);
  if (bOn) {
    vis($('tb1'), t < 67.45); vis($('tb2'), t >= 67.45);
    const s = popS(t, 65.95, 0.3) * (1 - smooth((t - 70.45) / 0.3)) * (1 + 0.08 * tri(t, 67.45, 0.25));
    set(tb, 'transform', 'translate(735,415) scale(' + s.toFixed(3) + ')');
    set($('talkBubIn'), 'transform', 'rotate(' + (1.5 * Math.sin(t * 2)).toFixed(2) + ')');
  }
  // the three at the door
  const tr = $('trio'), trOn = t > 60.8;
  vis(tr, trOn);
  if (trOn) {
    const k = outBack((t - 60.8) / 0.55), r = outBack((t - 70.95) / 0.4) * (t > 70.95 ? 1 : 0);
    set(tr, 'transform', 'translate(' + (110 * (1 - k)).toFixed(1) + ',0)');
    set($('trC'), 'transform', 'translate(1772,' + (822 - 4 * r).toFixed(1) + ') rotate(' + (-6 * k - 3 * r + Math.sin(t * 1.7)).toFixed(2) + ' 0 0) scale(1.5)');
    set($('trE'), 'transform', 'translate(1655,' + (826 - 6 * r).toFixed(1) + ') rotate(' + (-4 * k - 4 * r + 1.2 * Math.sin(t * 2.1 + 1)).toFixed(2) + ' 0 0) scale(1.45)');
    set($('trI'), 'transform', 'translate(1712,824) scale(' + (1.5 * (1 + 0.04 * Math.sin(t * 2.5))).toFixed(3) + ',' + (1.5 * (1 - 0.04 * Math.sin(t * 2.5))).toFixed(3) + ')');
  }
  // camera
  let C;
  if (t < 60.8) {
    const base = camMove([900, 570, 1.35], [760, 565, 1.9], seg(t, 56.7, 60.6));
    C = camMove(base, [378, 600, 2.6], seg(t, 53.9, 54.7) * (1 - seg(t, 55.9, 56.7)));
  } else if (t < 65.2) C = [1170, 590, 1.4 + 0.012 * (t - 60.8)];
  else if (t < 70.9) C = camMove([760, 560, 1.85], [740, 555, 2.05], (t - 65.2) / 5.7);
  else C = [1170, 590, 1.4];
  setCam($('Cfal'), C);
}

// ---------------------------------------------------------------- frame
function render(t) {
  const L = t < 7.99 ? 'Ldh' : t < 32.08 ? 'Legg' : t < 35.1 ? 'Lliv' : t < 37.25 ? 'Lph' : t < 50.51 ? 'Lliv' : 'Lfal';
  show(L);
  let blk = 0;
  if (t < 0.45) blk = 1 - smooth(t / 0.45);
  if (t > 71.2) blk = smooth((t - 71.2) / 0.7);
  $('black').style.opacity = blk.toFixed(3);
  if (L === 'Ldh') dollAt(t);
  else if (L === 'Legg') eggAt(t);
  else if (L === 'Lliv') iceAt(t);
  else if (L === 'Lph') phoneAt(t);
  else falAt(t);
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
