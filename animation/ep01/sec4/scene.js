// Section 4 shots. Injected into sec4.html by build.js (DUR, KX/KY/KS, FX/FY/FS are defined before this code).
// T = full Veda time − 151.10 s. Sentence starts (from the pauses, estimated):
//  0.25  "ومش بس كده..."  · 2.94 "قلة النوم بتخليك تعمل حاجات... غريبة."        K  morning kitchen, salting the tea
//  ~5.8  "زي إنك تعمل شاي..." · 8.63 "بالملح."                                     K  the salt keeps pouring
//  9.88  "وتشربه... وتكمّله. عشان إنت مش متأكد أصلًا إن ده غلط."                  K  sip → green → pfff on the wall → keeps drinking
//  15.47 "وفيه حاجة تانية الدكاترة مش بيقولوها كتير..." · 17.74 "الساعة أربعة الفجر…"  F  the fridge opens, spotlight, angels
//  23.88 "الجسم لما مينامشي، بيفتكر إنه في مجاعة." · 27.12 "فبيطلب أكل. أي أكل. دلوقتي حالًا."  I  inside the fridge, the food panics
//  31.40 "وده اللي بيخليني آكل مخلل بالجبنة الرومي… الساعة أربعة الفجر... واقفة."   F  eating pickle + cheese
//  38.77 "لا ده عشا، ولا ده سحور." → ~44.6 "ده... قرار سيّئ بس."                   I/F the falafel plate backs away, back to her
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
const shake = (t, a, amp, d = .4) => t > a && t < a + d ? [amp * Math.exp(-(t - a) * 9) * Math.sin(t * 95), amp * .7 * Math.exp(-(t - a) * 9) * Math.sin(t * 77)] : [0, 0];
const LAYERS = ['LK', 'LF', 'LI'];
let curL = null;
function show(id) { if (id === curL) return; for (const L of LAYERS) $(L).style.display = L === id ? 'block' : 'none'; curL = id; }
const only = (ids, on) => ids.forEach(id => vis($(id), id === on));

// ---------------------------------------------------------------- K: the salty tea
const KP = ['kSalt', 'kSip', 'kSpray', 'kSipG'];
function kitchenAt(t) {
  const st = t < 9.88 ? 'kSalt' : t < 10.9 ? 'kSip' : t < 11.6 ? 'kSpray' : 'kSipG';
  only(KP, st);
  let sx = 1, sy = 1, rot = 0;
  if (st === 'kSalt') { rot = 1.2 * Math.sin(t * 1.6); sy = 1 + .008 * Math.sin(t * 2); const sh = [0.9, 1.15, 1.4, 2.6, 2.85, 3.1, 4.4, 4.65, 6.2, 6.45, 6.7].reduce((m, a) => Math.max(m, tri(t, a, .12)), 0); sy -= .02 * sh; }
  if (st === 'kSpray') { const k = tri(t, 10.9, .5); sx = 1 + .06 * k; sy = 1 - .05 * k; rot = 4 * k; }
  if (st === 'kSipG') { rot = -1.5 + .8 * Math.sin(t * 7); sy = 1 + .01 * Math.sin(t * 9); }
  set($('cK'), 'transform', 'translate(' + KX + ',' + KY + ') rotate(' + rot.toFixed(2) + ') scale(' + (KS * sx).toFixed(3) + ',' + (KS * sy).toFixed(3) + ')');
  $('stain').style.opacity = clamp01((t - 11.0) / .15);
  // floating z's while half asleep
  const zOn = t < 10.9, hx = KX - 40, hy = KY - 215 * KS;
  $('zz').style.opacity = zOn ? 1 : 0;
  [['z1', 0], ['z2', .9]].forEach(([id, o]) => { const u = ((t + o) % 1.8) / 1.8; set($(id), 'transform', 'translate(' + (hx - 40 * u) + ',' + (hy - 90 * u) + ')'); $(id).style.opacity = Math.sin(Math.PI * u).toFixed(2); });
  let C = camMove([840, 600, 1.25], [760, 560, 1.45], seg(t, 0, 8.6));
  if (t > 8.63) C = camMove(C, [740, 520, 1.6], outCubic((t - 8.63) / .3));
  if (t > 10.9) C = camMove(C, [850, 540, 1.4], outCubic((t - 10.9) / .25));
  if (t > 11.6) C = camMove(C, [740, 520, 1.55], seg(t, 11.6, 15.4));
  const [a, b] = shake(t, 10.95, 10);
  setCam($('CK'), C, a, b);
}

// ---------------------------------------------------------------- F: the fridge at 4am
function fridgeAt(t) {
  const eat = t > 31.4;
  only(['fAwe', 'fPickle'], eat ? 'fPickle' : 'fAwe');
  $('dark').style.opacity = eat ? 0 : (1 - seg(t, 15.6, 16.6)).toFixed(3);
  $('beam').setAttribute('opacity', eat ? .35 : (seg(t, 16.0, 17.2) * (.85 + .1 * Math.sin(t * 3))).toFixed(3));
  $('halo').setAttribute('opacity', eat ? 0 : seg(t, 17.0, 17.8).toFixed(3));
  for (let i = 0; i < 5; i++) { const e = $('sp' + i), m = e.getAttribute('transform').match(/translate\([^)]+\)/)[0]; set(e, 'transform', m + ' scale(' + (.7 + .3 * Math.sin(t * 4 + i * 1.3)).toFixed(3) + ') rotate(' + (t * 30 + i * 40).toFixed(1) + ')'); }
  let sy = 1, sx = 1, lift = 0;
  if (!eat) { lift = 6 * Math.sin(t * 1.3) * seg(t, 17, 18); }
  else { const ch = Math.abs(Math.sin((t - 31.4) * 9)) * (t < 37.3 || t > 43 ? 1 : .3); sy = 1 - .025 * ch; sx = 1 + .015 * ch; }
  set($('cF'), 'transform', 'translate(' + FX + ',' + (FY - lift).toFixed(1) + ') scale(' + (FS * sx).toFixed(3) + ',' + (FS * sy).toFixed(3) + ')');
  let C;
  const HY = FY - 185 * FS;
  if (!eat) C = camMove([960, 540, 1.0], [FX + 120, HY + 120, 1.22], seg(t, 15.5, 23.8));
  else if (t < 43) { C = camMove([FX + 100, HY + 180, 1.2], [FX + 60, HY + 120, 1.4], seg(t, 31.4, 37.3)); if (t > 37.45) C = camMove(C, [FX, FY - 200, 1.1], outCubic((t - 37.45) / .3)); }
  else C = camMove([FX + 60, HY + 120, 1.35], [FX + 20, HY + 20, 2.0], seg(t, 43, 46.8));
  setCam($('CF'), C);
}

// ---------------------------------------------------------------- I: inside the fridge
const FACES = [['ffc_cheese', 870, 370, 0], ['ffc_pickles', 620, 365, .15], ['ffc_falafel_plate', 1450, 672, .3]];
function insideAt(t) {
  const panic = t > 27.0 ? 1.8 : 1;
  for (const [id, x, y, d] of FACES) {
    const e = $(id); if (!e) continue;
    const s = outBack((t - 24.0 - d) / .3), j = panic * 2.2 * Math.sin(t * 40 + d * 9);
    let tr = 'translate(' + (x + j).toFixed(1) + ',' + y + ') scale(' + s.toFixed(3) + ') translate(' + (-x) + ',' + (-y) + ')';
    if (id === 'ffc_falafel_plate') tr = plateTr(t) + ' ' + tr;
    set(e, 'transform', tr);
  }
  set($('fr_fplate'), 'transform', plateTr(t));
  let C = camMove([960, 540, 1.0], [960, 520, 1.12], seg(t, 23.88, 27));
  const punch = [27.15, 28.55, 29.75].reduce((m, a, i) => m + (t > a ? .08 + .04 * i : 0), 0);
  if (t < 38) C = [C[0], C[1], C[2] + punch];
  else C = camMove([1300, 640, 1.5], [1330, 600, 1.75], seg(t, 38.8, 43));
  const [a, b] = [27.15, 28.55, 29.75].reduce((acc, x) => { const s = shake(t, x, 14); return [acc[0] + s[0], acc[1] + s[1]]; }, [0, 0]);
  setCam($('CI'), C, a, b);
}
// the falafel plate creeps back into the fridge (toward the back wall: smaller, higher, a bit left)
function plateTr(t) {
  const k = seg(t, 39.0, 42.6), s = 1 - .35 * k;
  return 'translate(' + (1440 - 60 * k).toFixed(1) + ',' + (696 - 70 * k).toFixed(1) + ') scale(' + s.toFixed(3) + ') translate(-1440,-696)';
}

// ---------------------------------------------------------------- frame
function render(t) {
  const L = t < 15.47 ? 'LK' : t < 23.88 ? 'LF' : t < 31.4 ? 'LI' : t < 38.77 ? 'LF' : t < 43 ? 'LI' : 'LF';
  show(L);
  let blk = 0;
  if (t < 0.3) blk = 1 - smooth(t / 0.3);
  if (t > 15.2 && t < 15.6) blk = tri(t, 15.2, .4) * 1.6;
  if (t > 46.8) blk = smooth((t - 46.8) / 0.4);
  $('black').style.opacity = Math.min(1, blk).toFixed(3);
  if (L === 'LK') kitchenAt(t); else if (L === 'LF') fridgeAt(t); else insideAt(t);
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
