// Section 6 shots. Injected into sec6.html by build.js (DUR, FM, FINN_T and the shot anchors are defined before this code).
// Sentence starts in T (see build.js for how the voices are laid out):
//  0.18 "طب أعمل إيه؟" · 1.14 "تعالوا نشوف."                                        T  title card, cactus thinking
//  2.44 "أولًا: الموبايل يبات برّا أوضة النوم." · 5.39 "مش جنب السرير." · 6.45 "مش تحت المخدة." · 7.62 "برّا."
//       8.3–12.25 spray (muffled, locked in): "افتحي! أنا بس عايز أوريكي حاجة!" · 12.52 "لأ."   S  sink cupboard, the kick
//  13.57 "تانيًا: نام في نفس الميعاد كل يوم." · 14.58 "حتى الخميس." · 17.85 "الفلافل هنا بيشرحلنا…"
//       21.9–30.9 falafel: "نفس الساعة. كل يوم. وأنا اسمي فلافل."                                   W  whiteboard lesson
//  31.37 "تالتًا: آخر نص ساعة قبل النوم... مفيش شاشات." · 35.21 "اقرا كتاب." · 36.11 "اكتب." · 36.77 "بصّ للسقف."
//       37.76 "اتكلّم مع البيضة عن 2014." · 39.99 "وشوفوا التلج." · 42.6 "مش بيدوب."             I  the ice reading at night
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
const shake = (t, a, amp, d = .5) => t > a && t < a + d ? [amp * Math.exp(-(t - a) * 8) * Math.sin(t * 95), amp * .7 * Math.exp(-(t - a) * 8) * Math.sin(t * 77)] : [0, 0];
const LAYERS = ['LT', 'LS', 'LW', 'LI'];
let curL = null;
function show(id) { if (id === curL) return; for (const L of LAYERS) $(L).style.display = L === id ? 'block' : 'none'; curL = id; }
const breathe = (el, x, y, s, t, amp = .006) => set(el, 'transform', 'translate(' + x + ',' + y + ') scale(' + s + ',' + (s * (1 + amp * Math.sin(t * 2.2))).toFixed(4) + ')');

// banners: slide in, stay while their tip runs
function bannerAt(id, t, a, b) {
  const k = t < a ? 0 : t < b ? outBack((t - a) / .45) : 1 - seg(t, b, b + .35);
  set($(id), 'transform', 'translate(960,' + lerp(-200, 92, k).toFixed(1) + ')');
}

// ---------------------------------------------------------------- T: the question
function titleAt(t) {
  breathe($('cT'), TX, TY, TS, t);
  const k = outBack((t - .15) / .4);
  set($('ttl'), 'transform', 'translate(960,190) scale(' + k.toFixed(3) + ') rotate(' + (2 * Math.sin(t * 3)).toFixed(2) + ')');
  $('ttl2').setAttribute('opacity', seg(t, 1.1, 1.35).toFixed(2));
  setCam($('CT'), camMove([960, 540, 1.0], [960, 560, 1.12], seg(t, 0, 2.3)));
}

// ---------------------------------------------------------------- S: the sink cupboard
function sinkAt(t) {
  const shut = t >= 7.62;
  vis($('sinkOpen'), !shut); vis($('sinkShut'), shut);
  vis($('sPoint'), t < 7.45); vis($('sKick'), t >= 7.45 && t < 8.6); vis($('sCross'), t >= 8.6);
  // phone arcs from her hand into the cupboard
  const p = seg(t, 3.0, 3.75), ph = $('phone');
  ph.setAttribute('opacity', t > 2.9 && t < 3.8 ? 1 : 0);
  set(ph, 'transform', 'translate(' + lerp(SX + 150, 935, p).toFixed(1) + ',' + (lerp(SY - 470, 760, p) - 160 * Math.sin(Math.PI * p)).toFixed(1) + ') rotate(' + (p * 540).toFixed(0) + ') scale(' + lerp(1, .6, p).toFixed(2) + ')');
  // the spray sneaks his head out, then gets shut in
  const up = outBack((t - 5.39) / .4), sp = $('sprH');
  vis(sp, t > 5.3 && !shut);
  set(sp, 'transform', 'translate(' + (990 - 30 * up).toFixed(1) + ',' + (1080 - 10 * up + 4 * Math.sin(t * 9)).toFixed(1) + ') rotate(' + (-8 * up + 3 * Math.sin(t * 5)).toFixed(1) + ' 0 -200) scale(2.3)');
  const bang = [8.45, 9.35, 10.2, 11.0, 11.7].reduce((m, a) => Math.max(m, tri(t, a - .05, .3)), 0);
  $('bang').setAttribute('opacity', (t > 8.3 && t < 12.3 ? .35 + .65 * bang : 0).toFixed(2));
  set($('bang'), 'transform', 'translate(' + (935 * (1 - (1 + .06 * bang))) + ',' + (700 * (1 - (1 + .06 * bang))) + ') scale(' + (1 + .06 * bang).toFixed(3) + ')');
  const no = tri(t, 12.5, .5);
  set($('cS'), 'transform', 'translate(' + SX + ',' + SY + ') scale(' + (SS * (1 + .04 * no)).toFixed(3) + ',' + (SS * (1 - .03 * no + .006 * Math.sin(t * 2.2))).toFixed(4) + ')');
  let C = camMove([800, 560, 1.15], [820, 600, 1.25], seg(t, 2.3, 7.4));
  if (t > 7.62) C = camMove(C, [830, 640, 1.4], outCubic((t - 7.62) / .25));
  if (t > 12.5) C = camMove(C, [SX + 20, SY - 470, 1.75], outCubic((t - 12.5) / .3));
  let [kx, ky] = shake(t, 7.62, 26);
  for (const a of [8.45, 9.35, 10.2, 11.0, 11.7]) { const [x, y] = shake(t, a, 7, .3); kx += x; ky += y; }
  setCam($('CS'), C, kx, ky);
}

// ---------------------------------------------------------------- W: the whiteboard lesson
function boardAt(t) {
  set($('wRing'), 'stroke-dashoffset', (1 - seg(t, 13.9, 14.7)).toFixed(3));
  $('wTicks').setAttribute('opacity', seg(t, 14.6, 14.8).toFixed(2));
  $('wHands').setAttribute('opacity', seg(t, 14.8, 15.0).toFixed(2));
  $('w11').setAttribute('opacity', seg(t, 15.0, 15.25).toFixed(2));
  $('wThu').setAttribute('opacity', seg(t, 15.3, 15.9).toFixed(2));
  // the falafel bobs with his own voice and taps the board on «فلافل»
  const db = t >= FINN_T ? FM[Math.min(FM.length - 1, Math.floor((t - FINN_T) * 24))] : -100, lv = clamp01((db + 42) / 24);
  const tap = Math.max(tri(t, 28.15, .25), tri(t, 28.55, .25));
  set($('fW'), 'transform', 'translate(' + WX + ',' + (WY - 6 * lv).toFixed(1) + ') rotate(' + (-2 * tap + 1.2 * lv * Math.sin(t * 7)).toFixed(2) + ') scale(' + WS + ',' + (WS * (1 - .02 * lv + .006 * Math.sin(t * 2))).toFixed(4) + ')');
  let C = camMove([1000, 540, 1.0], [1080, 520, 1.12], seg(t, 13.4, 17.6));
  if (t > 17.85) C = camMove(C, [WX + 40, WY - 520, 1.7], seg(t, 17.85, 18.6));
  if (t > 21.7) C = camMove(C, [1000, 540, 1.02], seg(t, 21.7, 22.4));
  if (t > 27.9) C = camMove(C, [WX + 40, WY - 540, 1.6], outCubic((t - 27.9) / .35));
  setCam($('CW'), C);
}

// ---------------------------------------------------------------- I: the ice, not melting
function iceAt(t) {
  const turn = t >= 39.99;
  vis($('iRead'), !turn); vis($('iTurn'), turn);
  breathe($('iI'), IX, IY, IS, t, .005);
  [35.21, 36.11, 36.77, 37.76].forEach((a, i) => {
    const k = outBack((t - a) / .35) * (1 - seg(t, 39.7, 40.1));
    set($('ch' + i), 'transform', 'translate(' + [470, 420, 500, 560][i] + ',' + ([300, 430, 560, 690][i] + 5 * Math.sin(t * 2 + i)).toFixed(1) + ') scale(' + k.toFixed(3) + ') rotate(' + (i % 2 ? 2 : -2) + ')');
  });
  const m = outBack((t - 42.6) / .4);
  set($('noMelt'), 'transform', 'translate(' + IX + ',' + (IY - 640) + ') scale(' + m.toFixed(3) + ')');
  $('spk').setAttribute('opacity', seg(t, 42.6, 42.9).toFixed(2));
  for (let i = 0; i < 5; i++) set($('sk' + i), 'opacity', (.5 + .5 * Math.sin(t * 5 + i * 1.7)).toFixed(2));
  let C = camMove([960, 540, 1.0], [960, 560, 1.08], seg(t, 31.1, 39.8));
  if (t > 39.99) C = camMove(C, [IX, IY - 330, 1.6], seg(t, 39.99, 40.9));
  if (t > 42.6) C = camMove(C, [IX, IY - 380, 1.45], outCubic((t - 42.6) / .3));
  setCam($('CI'), C);
}

// ---------------------------------------------------------------- frame
function render(t) {
  const L = t < 2.3 ? 'LT' : t < 13.4 ? 'LS' : t < 31.1 ? 'LW' : 'LI';
  show(L);
  bannerAt('b1', t, 2.44, 13.1); bannerAt('b2', t, 13.57, 30.8); bannerAt('b3', t, 31.37, 39.6);
  let blk = 0;
  if (t < 0.3) blk = 1 - smooth(t / 0.3);
  if (t > 44.5) blk = smooth((t - 44.5) / 0.5);
  $('black').style.opacity = blk.toFixed(3);
  $('flash').style.opacity = (.35 * tri(t, 7.6, .2)).toFixed(3);
  if (L === 'LT') titleAt(t); else if (L === 'LS') sinkAt(t); else if (L === 'LW') boardAt(t); else iceAt(t);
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
