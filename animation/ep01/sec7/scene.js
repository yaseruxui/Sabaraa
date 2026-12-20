// Section 7 shots. Injected into sec7.html by build.js (DUR and the shot anchors are defined before this code).
// Sentence starts in T (Veda full − 202.40 s, then the spray, then Veda full − 199.75 s):
//  0.20 "الموبايل زي الملح." · 2.42 "حبة صغيرة بتحلّي الطبخة." · 4.04 "وكتير منه..." · 4.91 "بيبوّظها."   K  salting a plate
//  6.01 "وأنا، كما تعلمون، جرّبت الملح في الشاي." · 9.03 "فصدّقوني."                                K  flashback to the green face
//  10.73 "النهارده الساعة إحداشر..." · 12.06 "قفلت كل حاجة."                                         N  light off, blanket
//  14.3–16.2 spray, muffled from the kitchen: "فيديو... كمان..."                                       N
//  17.07 "تصبحوا على خير." · 18.17 "بجد..." · 18.9 "المرة دي."                                       E  eyes in the dark
//  20.0 end card «صبارة» + «اشترك... وإنت حر»                                                        X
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
const LAYERS = ['LK', 'LN', 'LE', 'LX'];
let curL = null;
function show(id) { if (id === curL) return; for (const L of LAYERS) $(L).style.display = L === id ? 'block' : 'none'; curL = id; }

// ---------------------------------------------------------------- K: the salt
function saltAt(t) {
  const shake = [0.5, 0.85, 1.2, 1.6, 2.0, 2.6, 3.0, 4.1, 4.3, 4.5, 4.7].reduce((m, a) => Math.max(m, tri(t, a - .05, .2)), 0);
  set($('cK'), 'transform', 'translate(' + KX + ',' + KY + ') rotate(' + (1.5 * shake) + ') scale(' + KS + ',' + (KS * (1 + .006 * Math.sin(t * 2.2))).toFixed(4) + ')');
  const pouring = t < 4.95, heavy = t > 4.0;
  for (let i = 0; i < 10; i++) {
    const ph = ((t * (heavy ? 2.6 : 1.4)) + i / 10) % 1, e = $('gr' + i);
    set(e, 'cx', (lerp(SHK[0], PLT[0], ph) + 6 * Math.sin(i * 7)).toFixed(1)); set(e, 'cy', lerp(SHK[1], PLT[1] - 4, ph).toFixed(1));
    set(e, 'opacity', pouring && t > .4 && (heavy || i % 3 === 0) ? 1 : 0);
  }
  const pile = clamp01(t / 4) * .35 + seg(t, 4.0, 4.9) * .65;
  set($('pile'), 'rx', (4 + 58 * pile).toFixed(1)); set($('pile'), 'ry', (2 + 24 * pile).toFixed(1)); set($('pile'), 'cy', (PLT[1] - 8 * pile).toFixed(1));
  $('yuck').setAttribute('opacity', seg(t, 4.95, 5.3).toFixed(2));
  set($('yuck'), 'transform', 'translate(0,' + (-6 * Math.sin(t * 4)).toFixed(1) + ')');
  const fb = t < 6.0 ? 0 : t < 8.9 ? outBack((t - 6.0) / .45) : 1 - seg(t, 8.9, 9.2);
  $('fb').setAttribute('opacity', fb > 0 ? 1 : 0);
  set($('fb'), 'transform', 'translate(1480,360) scale(' + fb.toFixed(3) + ') rotate(' + (3 * Math.sin(t * 2)).toFixed(1) + ') translate(-1480,-360)');
  let C = camMove([900, 560, 1.1], [KX - 40, KY - 330, 1.35], seg(t, 0, 2.3));
  if (t > 2.42) C = camMove(C, [PLT[0], PLT[1] - 40, 2.1], seg(t, 2.42, 3.4));
  if (t > 4.91) C = camMove(C, [PLT[0] + 10, PLT[1] - 30, 2.5], outCubic((t - 4.91) / .3));
  if (t > 5.8) C = camMove(C, [1100, 540, 1.0], seg(t, 5.8, 6.3));
  if (t > 9.03) C = camMove(C, [KX - 20, KY - 520, 2.0], outCubic((t - 9.03) / .35));
  setCam($('CK'), C);
}

// ---------------------------------------------------------------- N: lights off, bed
function nightAt(t) {
  const bed = t >= 12.55;
  vis($('cSw'), !bed); vis($('cBed'), bed);
  const off = t < 12.06 ? 0 : t < 12.55 ? .78 : .62;
  $('night').style.opacity = off;
  set($('cBed'), 'transform', 'translate(' + BX + ',' + BY + ') scale(' + BS + ',' + (BS * (1 + .012 * Math.sin(t * 1.6))).toFixed(4) + ')');
  const m = t < 14.3 ? 0 : t < 16.3 ? seg(t, 14.3, 14.7) : 1 - seg(t, 16.3, 16.7);
  $('muff').setAttribute('opacity', (m * (.7 + .3 * Math.sin(t * 13))).toFixed(2));
  set($('muff'), 'transform', 'translate(' + (1680 - 40 * seg(t, 14.3, 16.5)).toFixed(1) + ',' + (520 + 6 * Math.sin(t * 9)).toFixed(1) + ') rotate(' + (2 * Math.sin(t * 7)).toFixed(1) + ')');
  let C = camMove([900, 300, 1.7], [900, 330, 1.6], seg(t, 10.5, 11.4));
  if (t > 11.4) C = camMove(C, [NX + 60, NY - 330, 1.5], seg(t, 11.4, 11.9));
  if (bed) C = camMove([BX + 40, BY - 120, 1.6], [960, 560, 1.0], seg(t, 13.2, 16.3));
  setCam($('CN'), C);
}

// ---------------------------------------------------------------- E: the eyes
function eyesAt(t) {
  const blink = tri(t, 18.15, .3), half = seg(t, 18.9, 19.25) * .5;
  for (let i = 0; i < 2; i++) set($('lid' + i), 'height', (144 * Math.min(1, Math.max(blink * 1.4, half))).toFixed(1));
  setCam($('CE'), camMove([960, 540, 1.0], [948, 540, 1.25], seg(t, 16.9, 19.9)));
}

// ---------------------------------------------------------------- X: end card (20–32): YouTube adds its end-screen videos over the two dashed frames
function endAt(t) {
  const k = outBack((t - 20.3) / .5);
  set($('xCac'), 'transform', 'translate(' + (520 - 500 * (1 - Math.min(1, k))).toFixed(1) + ',' + (1000 - 10 * Math.abs(Math.sin(t * 3))).toFixed(1) + ') scale(2.7)');
  $('xLogo').setAttribute('opacity', seg(t, 20.4, 20.8).toFixed(2));
  $('xBub').setAttribute('opacity', seg(t, 20.9, 21.2).toFixed(2));
  set($('xBub'), 'transform', 'translate(760,380) scale(' + outBack((t - 20.9) / .35).toFixed(3) + ') translate(-760,-380)');
  $('xSub').setAttribute('opacity', seg(t, 21.4, 21.7).toFixed(2));
  const press = tri(t, 23.0, .25), subbed = t >= 23.1;
  set($('xSub'), 'transform', 'translate(960,600) scale(' + (1.45 * outBack((t - 21.4) / .4) * (1 - .12 * press) * (1 + (subbed ? 0 : .04 * Math.sin(t * 7)))).toFixed(3) + ')');
  set($('xSubR'), 'fill', subbed ? '#8A8F98' : '#D93A3A');
  $('xSubT').textContent = subbed ? '\u202Bمشترك\u202C' : '\u202Bاشترك\u202C';
  set($('xBell'), 'transform', 'translate(-118,0) rotate(' + (t > 23.5 && t < 24.3 ? 22 * Math.sin((t - 23.5) * 40) * (1 - (t - 23.5) / .8) : 0).toFixed(1) + ')');
  const cm = seg(t, 22.0, 22.9), out = seg(t, 23.6, 24.2);
  $('xCur').setAttribute('opacity', (seg(t, 21.9, 22.1) * (1 - out)).toFixed(2));
  set($('xCur'), 'transform', 'translate(' + lerp(1180, 1010, cm).toFixed(1) + ',' + lerp(960, 615, cm).toFixed(1) + ') scale(' + (1 - .15 * press).toFixed(3) + ')');
  $('xSlots').setAttribute('opacity', seg(t, 21.8, 22.3).toFixed(2));
  setCam($('CX'), [960, 540, 1.0]);
}

// ---------------------------------------------------------------- frame
function render(t) {
  const L = t < 10.6 ? 'LK' : t < 16.9 ? 'LN' : t < 20.0 ? 'LE' : 'LX';
  show(L);
  let blk = 0;
  if (t < 0.3) blk = 1 - smooth(t / 0.3);
  if (t > 19.6 && t < 20.0) blk = smooth((t - 19.6) / 0.3);
  if (t >= 20.0 && t < 20.3) blk = 1 - smooth((t - 20.0) / 0.3);
  if (t > 31.4) blk = smooth((t - 31.4) / 0.5);
  $('black').style.opacity = blk.toFixed(3);
  if (L === 'LK') saltAt(t); else if (L === 'LN') nightAt(t); else if (L === 'LE') eyesAt(t); else endAt(t);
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
