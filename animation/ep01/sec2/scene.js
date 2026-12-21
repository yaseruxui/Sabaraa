// Section 2 shots. Injected into sec2.html by build.js (DUR, INK, levelCol, battery() are defined before this code).
// Sentence starts in T (narration = Veda full file shifted by -95.5 s), measured from the pauses:
//  A 0.19  "ومن هنا، توصّل العلم الحديث لقاعدة في غاية الأهمية…"        (split screen: phone 20→60→100, cactus 80→30→3)
//  B 4.29  "اسمها «قانون الشاحن الظالم»" · 7.23 "كل ما الموبايل يتشحن" · 9.49 "إنت بتفضى"   (the scroll)
//  C 11.12 "الموبايل بيصحى الصبح مية في المية"                             (phone at 100% in the morning)
//  D 13.97 "وإنت بتصحى… تلاتة في المية" · 17.17 "وعايز تكلّم حد يشحنك"      (the cactus wrecked, then holds up the charger)
const $ = id => document.getElementById(id);
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const smooth = x => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const seg = (t, a, b) => smooth((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const outBack = x => { x = clamp01(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const outCubic = x => 1 - Math.pow(1 - clamp01(x), 3);
const tri = (t, a, d) => (t < a || t > a + d) ? 0 : 1 - Math.abs((t - a) / d * 2 - 1);
const set = (el, k, v) => el.setAttribute(k, v);
const vis = (el, on) => { el.style.display = on ? '' : 'none'; };
const bump = (t, a, d = .3, amp = .12) => amp * tri(t, a, d);

const wrap = $('wrap');
function fit() { const s = Math.min(innerWidth / 1920, innerHeight / 1080); wrap.style.transform = 'scale(' + s + ') translate(-960px,-540px)'; }
addEventListener('resize', fit); fit();

const clampC = (x, y, k) => [Math.max(960 / k, Math.min(1920 - 960 / k, x)), Math.max(540 / k, Math.min(1080 - 540 / k, y))];
function camMove(A, B, k) {
  const [ax, ay] = clampC(A[0], A[1], A[2]), [bx, by] = clampC(B[0], B[1], B[2]);
  const z = A[2] * Math.pow(B[2] / A[2], k);
  return [...clampC(lerp(ax, bx, k), lerp(ay, by, k), z), z];
}
function setCam(el, [x, y, z], sx = 0, sy = 0) { [x, y] = clampC(x, y, z); el.style.transform = 'translate(' + (960 - x * z + sx) + 'px,' + (540 - y * z + sy) + 'px) scale(' + z + ')'; }
const shake = (t, a, amp, d = .45) => t > a && t < a + d ? [amp * Math.exp(-(t - a) * 9) * Math.sin(t * 95), amp * .7 * Math.exp(-(t - a) * 9) * Math.sin(t * 77)] : [0, 0];
const LAYERS = ['LA', 'LB', 'LC', 'LD'];
let curL = null;
function show(id) { if (id === curL) return; for (const L of LAYERS) $(L).style.display = L === id ? 'block' : 'none'; curL = id; }

// battery over a head: redrawn only when the shown % changes
const batCache = {};
function drawBat(gid, pct) { if (batCache[gid] === pct) return; batCache[gid] = pct; $(gid).innerHTML = battery(0, 0, pct, 1); }
// the phone's on-screen battery
function setPhone(pre, pct) {
  const [c, cd, cl] = levelCol(pct), h = clamp01(pct / 100) * 92, y = (35 - h).toFixed(1), hh = (h + 2).toFixed(1);
  for (const [id, col] of [['_fill', c], ['_fillL', cl], ['_fillD', cd]]) { const e = $(pre + id); set(e, 'y', y); set(e, 'height', hh); set(e, 'fill', col); }
  $(pre + '_pct').textContent = Math.round(pct) + '%';
}

// ---------------------------------------------------------------- A: split screen
let curA = -1;
function splitAt(t) {
  const ph = 20 + 40 * seg(t, 1.7, 2.05) + 40 * seg(t, 3.0, 3.35);
  const ca = 80 - 50 * seg(t, 1.8, 2.15) - 27 * seg(t, 3.1, 3.45);
  setPhone('ph', ph);
  const pb = bump(t, 0.4) + bump(t, 1.7) + bump(t, 3.0, .35, .16);
  set($('ph'), 'transform', 'scale(' + (2.15 * (1 + pb)).toFixed(4) + ') rotate(' + (3 * Math.sin(t * 9) * (pb > 0 ? 1 : 0)).toFixed(2) + ')');
  drawBat('hbA', Math.round(ca));
  const cb = bump(t, 0.5) + bump(t, 1.8) + bump(t, 3.1, .35, .16);
  set($('hbA'), 'transform', 'translate(480,' + (215 + 18 * seg(t, 1.8, 2.2) + 26 * seg(t, 3.1, 3.5)).toFixed(1) + ') scale(' + (2.3 * (1 + cb)).toFixed(3) + ')');
  const st = ca > 55 ? 0 : ca > 10 ? 1 : 2;
  if (st !== curA) { ['cA0', 'cA1', 'cA2'].forEach((id, i) => vis($(id), i === st)); curA = st; }
  const ts = [0, 1.97, 3.27][st], sq = tri(t, ts, .3) * (st ? 1 : 0);
  set($('cacA'), 'transform', 'translate(480,940) scale(' + (2.45 * (1 + .05 * sq)).toFixed(3) + ',' + (2.45 * (1 - .07 * sq)).toFixed(3) + ') rotate(' + (st === 2 ? 1.5 * Math.sin(t * 1.8) : 0).toFixed(2) + ' 0 0)');
  setCam($('CA'), [960, 540, 1 + .012 * t]);
}

// ---------------------------------------------------------------- B: the scroll
function lawAt(t) {
  const k = Math.max(.04, Math.min(1.06, outBack((t - 4.3) / 0.5)));
  set($('lw_law_frame'), 'transform', 'translate(960,0) scale(' + k.toFixed(4) + ',1) translate(-960,0)');
  set($('lw_law_rodL'), 'transform', 'translate(' + (-630 * (k - 1)).toFixed(1) + ',0)');
  set($('lw_law_rodR'), 'transform', 'translate(' + (630 * (k - 1)).toFixed(1) + ',0)');
  const em = t < 4.72 ? 0 : outBack((t - 4.72) / .3);
  set($('lw_law_emblem'), 'transform', 'translate(960,300) scale(' + em.toFixed(3) + ') rotate(' + (-20 * (1 - clamp01((t - 4.72) / .3))).toFixed(1) + ')');
  const ti = $('lw_law_title'); vis(ti, t > 4.86);
  const ts = 1 + 0.9 * (1 - outCubic((t - 4.86) / 0.16));
  set(ti, 'transform', 'translate(960,470) scale(' + ts.toFixed(3) + ') translate(-960,-470)'); ti.style.opacity = clamp01((t - 4.86) / .08);
  const f = .58 * seg(t, 7.2, 8.95) + .42 * seg(t, 9.45, 10.5);
  const w = (1250 * f).toFixed(0); set($('lw_law_ruleRect'), 'x', 1500 - w); set($('lw_law_ruleRect'), 'width', w);
  const se = $('lw_law_seal'); vis(se, t > 9.42);
  const ss = 1 + 1.4 * (1 - outCubic((t - 9.42) / 0.12));
  set(se, 'transform', 'translate(960,826) scale(' + ss.toFixed(3) + ') rotate(' + (-12 + 12 * clamp01((t - 9.42) / .12)).toFixed(1) + ')'); se.style.opacity = clamp01((t - 9.42) / .06);
  const [a, b] = shake(t, 4.9, 12), [c, d] = shake(t, 9.5, 14);
  setCam($('CB'), [960, 520, 1 + .01 * (t - 4.29)], a + c, b + d);
}

// ---------------------------------------------------------------- C: the phone, morning, 100%
function mornAt(t) {
  const u = t - 11.1, s = .8 + .2 * outBack(u / .45);
  const wig = u > .4 ? 3 * Math.sin(u * 7) * Math.exp(-(u - .4) * 1.2) : 0;
  set($('pmBox'), 'transform', 'translate(960,795) scale(' + s.toFixed(3) + ') rotate(' + wig.toFixed(2) + ')');
  set($('pmHalo'), 'opacity', (.6 + .25 * Math.sin(u * 4)).toFixed(3));
  for (let i = 0; i < 6; i++) {
    const p = u - .15 - i * .18, e = $('st' + i), m = e.getAttribute('transform').match(/translate\(([^)]+)\)/)[1];
    const sc = p < 0 ? 0 : outBack(p / .3) * (.75 + .25 * Math.sin(u * 5 + i)), base = [1.2, 1, .8, .9, .7, .8][i];
    set(e, 'transform', 'translate(' + m + ') scale(' + (base * sc).toFixed(3) + ') rotate(' + (u * 40 + i * 30).toFixed(1) + ')');
  }
  setCam($('CC'), [960, 520, 1 + .02 * u]);
}

// ---------------------------------------------------------------- D: the cactus in the morning
let curD = -1;
const CX = 1000, CY = 975, CS = 2.55;
function livAt(t) {
  const st = t < 17.17 ? 0 : 1;
  if (st !== curD) { vis($('cD0'), !st); vis($('cD1'), st); curD = st; }
  const sq = st ? tri(t, 17.17, .32) : 0, sway = st ? .8 * Math.sin(t * 1.3) : 2 * Math.sin(t * 1.5);
  set($('cacD'), 'transform', 'translate(' + CX + ',' + CY + ') scale(' + (CS * (1 + .05 * sq)).toFixed(3) + ',' + (CS * (1 - .07 * sq + .006 * Math.sin(t * 2.2))).toFixed(3) + ') rotate(' + sway.toFixed(2) + ' 0 0)');
  drawBat('hbD', 3);
  const on = Math.floor((t - 13.97) * 2.2) % 2 === 0, by = CY - 290 * CS + (st ? 40 : 58);
  set($('hbD'), 'transform', 'translate(' + CX + ',' + by + ') scale(' + (2.2 * (1 + bump(t, 14.3, .25, .1) + bump(t, 15.4, .25, .1) + bump(t, 16.5, .25, .1))).toFixed(3) + ')');
  $('hbD').style.opacity = on ? 1 : .35;
  set($('lowFlash'), 'transform', 'translate(' + CX + ',' + by + ') scale(1)'); $('lowFlash').style.opacity = on ? 1 : 0;
  let C = camMove([1000, 520, 1.12], [1000, 480, 1.28], seg(t, 13.97, 17.0));
  if (t > 17.17) C = camMove(C, [1050, 470, 1.4], outCubic((t - 17.17) / .25));
  setCam($('CD'), C);
}

// ---------------------------------------------------------------- frame
function render(t) {
  const L = t < 4.29 ? 'LA' : t < 11.1 ? 'LB' : t < 13.97 ? 'LC' : 'LD';
  show(L);
  let blk = 0;
  if (t < 0.3) blk = 1 - smooth(t / 0.3);
  if (t > 19.4) blk = smooth((t - 19.4) / 0.4);
  $('black').style.opacity = blk.toFixed(3);
  if (L === 'LA') splitAt(t); else if (L === 'LB') lawAt(t); else if (L === 'LC') mornAt(t); else livAt(t);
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
