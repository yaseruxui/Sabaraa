// Section 5 shots. Injected into sec5.html by build.js (DUR and the A/B/C anchors are defined before this code).
// T = full Veda time − 198.17 s. Sentence starts (from the pauses, estimated):
//  0.32  "هتقولي: يا صبّارة، طب ما أنا بنام الضهر." · 6.65 "بنام تمن ساعات كاملين!"   A  she points at us; «8 ساعات» pops
//  8.27  "أقولك: النوم بالنهار زي إنك تاكل الفطار بالليل." · 13.24 "آه، بيشبّع..." · 14.96 "بس مش هو."   B  ful on the couch at night
//  ~16.3 "جسمك فيه ساعة جوّاه. ولما تنام بالنهار، الساعة دي..." · 19.74 "بتبوظ."   C  x-ray lens, the clock spins and breaks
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
const LAYERS = ['LA', 'LB', 'LC'];
let curL = null;
function show(id) { if (id === curL) return; for (const L of LAYERS) $(L).style.display = L === id ? 'block' : 'none'; curL = id; }

// ---------------------------------------------------------------- A: «هتقولي…»
function pointAt(t) {
  const jab = [0.35, 2.9, 6.65].reduce((m, a) => Math.max(m, tri(t, a, .3)), 0);
  set($('cA'), 'transform', 'translate(' + (AX + 10 * jab).toFixed(1) + ',' + AY + ') rotate(' + (2.5 * jab + .8 * Math.sin(t * 1.4)).toFixed(2) + ') scale(' + AS + ',' + (AS * (1 + .006 * Math.sin(t * 2))).toFixed(4) + ')');
  const e = outBack((t - 6.65) / .35);
  set($('eight'), 'transform', 'translate(1340,330) scale(' + e.toFixed(3) + ') rotate(' + (6 * Math.sin(t * 3)).toFixed(1) + ')');
  $('eight').setAttribute('opacity', t > 6.65 ? 1 : 0);
  let C = camMove([900, 560, 1.15], [880, 500, 1.3], seg(t, 0, 6.5));
  if (t > 6.65) C = camMove(C, [1080, 520, 1.15], outCubic((t - 6.65) / .3));
  setCam($('CA'), C);
}

// ---------------------------------------------------------------- B: ful at night
function fulAt(t) {
  const spoon = [9.6, 10.5, 11.4, 12.3, 13.4].reduce((m, a) => Math.max(m, tri(t, a - .15, .35)), 0);
  const happy = tri(t, 13.24, .5), sag = seg(t, 14.96, 15.6);
  set($('cB'), 'transform', 'translate(' + BX + ',' + BY + ') scale(' + (BS * (1 + .03 * happy)).toFixed(3) + ',' + (BS * (1 - .025 * spoon - .03 * happy - .02 * sag)).toFixed(3) + ')');
  let C = camMove([960, 540, 1.0], [700, 560, 1.18], seg(t, 8.2, 13.0));
  if (t > 14.96) C = camMove(C, [480, 430, 1.75], seg(t, 14.96, 16.2));
  setCam($('CB'), C);
}

// ---------------------------------------------------------------- C: the body clock
function clockAt(t) {
  const u = t - 16.25, broke = t > 19.74;
  $('xtint').style.opacity = (.55 * seg(t, 16.3, 16.8)).toFixed(3);
  const ls = .72 * outBack((u - .35) / .45);
  const [kx, ky] = shake(t, 19.74, 18);
  set($('lens'), 'transform', 'translate(' + (LENS[0] + kx * .6).toFixed(1) + ',' + (LENS[1] + ky * .6).toFixed(1) + ') scale(' + ls.toFixed(3) + ')');
  // hands spin faster and faster; when it breaks they jam, bent
  const sp = Math.max(0, u) * (1 + Math.max(0, u) * 1.6);
  const hA = broke ? 212 + 8 * Math.sin(t * 40) * Math.exp(-(t - 19.74) * 5) : sp * 60, mA = broke ? 128 : sp * 300;
  set($('hH'), 'transform', 'rotate(' + hA.toFixed(1) + ' 300 330)');
  set($('mH'), 'transform', 'rotate(' + mA.toFixed(1) + ' 300 330)');
  vis($('brk'), broke); vis($('scr'), broke);
  $('ring').style.opacity = broke ? 0 : 1;
  const jit = broke ? 0 : Math.min(6, u * 1.4) * Math.sin(t * 60);
  set($('ckBox'), 'transform', 'translate(' + jit.toFixed(1) + ',0) scale(.42) translate(-300,-330)');
  // smoke puffs out of the lens after it breaks
  $('smoke').setAttribute('opacity', broke ? 1 : 0);
  for (let i = 0; i < 4; i++) {
    const p = clamp01((t - 19.8 - i * .22) / 1.4), e = $('sm' + i);
    set(e, 'cx', (LENS[0] + 130 + 70 * p + i * 12).toFixed(1)); set(e, 'cy', (LENS[1] - 60 - 200 * p).toFixed(1));
    e.setAttribute('opacity', (p > 0 ? .85 * (1 - p) : 0).toFixed(2));
  }
  const sq = broke ? tri(t, 19.74, .4) : 0;
  set($('cC'), 'transform', 'translate(' + CX + ',' + CY + ') scale(' + (CS * (1 + .05 * sq)).toFixed(3) + ',' + (CS * (1 - .06 * sq)).toFixed(3) + ')');
  let C = camMove([960, 560, 1.0], [LENS[0], LENS[1] + 40, 1.55], seg(t, 16.5, 19.4));
  setCam($('CC'), C, kx, ky);
}

// ---------------------------------------------------------------- frame
function render(t) {
  const L = t < 8.2 ? 'LA' : t < 16.25 ? 'LB' : 'LC';
  show(L);
  let blk = 0;
  if (t < 0.3) blk = 1 - smooth(t / 0.3);
  if (t > 21.1) blk = smooth((t - 21.1) / 0.5);
  $('black').style.opacity = blk.toFixed(3);
  $('flash').style.opacity = (.7 * tri(t, 19.72, .25)).toFixed(3);
  if (L === 'LA') pointAt(t); else if (L === 'LB') fulAt(t); else clockAt(t);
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
