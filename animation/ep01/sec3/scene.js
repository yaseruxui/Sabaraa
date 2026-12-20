// Section 3 shots. Injected into sec3.html by build.js (DUR is defined before this code).
// T = Veda part 2 time − 15 s. Sentence starts (from the pauses, estimated):
//  0.34  "طب إيه اللي بيحصل جوّا بالظبط؟"            I  dive into the cactus' head → the brain
//  ~4.0  "بصّ يا سيدي. النوم ده زي زرار «حفظ»…"         S  Save Game? (press «حفظ», the bar fills)
//  8.68  "كل اللي اتعلمته… بيتحفظ وإنت نايم"          Br the brain stacks memory boxes
//  16.23 "لو منمتش؟"                                  Br the bulb dies
//  18.52 "اللعبة بتقفل… من غير ما تحفظ"               S  the game freezes, CRT off
//  22.17 "وتصحى الصبح… تبدأ المرحلة من الأول"         V  «المرحلة 1»
//  26.24 "وده اللي بيفسّر ليه البيضة… ربع ساعة"         K/C/K drawer → under the couch → pot
//  32.53 "وهي ماسكاها في إيدها."                       H  the keys in her hand
const $ = id => document.getElementById(id);
const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
const smooth = x => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const seg = (t, a, b) => smooth((t - a) / (b - a));
const lerp = (a, b, k) => a + (b - a) * k;
const outBack = x => { x = clamp01(x); const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const outCubic = x => 1 - Math.pow(1 - clamp01(x), 3);
const inCubic = x => Math.pow(clamp01(x), 3);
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
function setCam(el, [x, y, z], sx = 0, sy = 0, free = false) { if (!free) [x, y] = clampC(x, y, z); el.style.transform = 'translate(' + (960 - x * z + sx) + 'px,' + (540 - y * z + sy) + 'px) scale(' + z + ')'; }
const LAYERS = ['LI', 'LS', 'LBr', 'LV', 'LK', 'LC', 'LH'];
let curL = null;
function show(id) { if (id === curL) return; for (const L of LAYERS) $(L).style.display = L === id ? 'block' : 'none'; curL = id; }
const rnd = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

// ---------------------------------------------------------------- setup: extra boxes + an 8-square save bar
const bw = $('br_bw'), bbox = $('br_bbox');
const nb1 = bbox.cloneNode(true), nb2 = bbox.cloneNode(true); nb1.id = 'nb1'; nb2.id = 'nb2';
bw.appendChild(nb1); bw.appendChild(nb2);
const bar = $('sg_sg_bar');
while (bar.children.length < 8) { const r = bar.children[0].cloneNode(); r.setAttribute('x', 520 + bar.children.length * 50); bar.appendChild(r); }
const btn = $('sg_sg_btn'), cur = $('sg_sg_cur');
const sgRoot = $('LS').querySelector('svg > g');   // the screen (filtered group)

// ---------------------------------------------------------------- I: dive into the head
function introAt(t) {
  const k = inCubic((t - .55) / 1.2);
  setCam($('CI'), [CXi, lerp(640, 505, k), 1.08 * Math.pow(9 / 1.08, k)], 0, 0, true);
  set($('cacI'), 'transform', 'translate(1000,975) scale(2.55,' + (2.55 * (1 + .01 * Math.sin(t * 3))).toFixed(4) + ')');
}
const CXi = 1000;

// ---------------------------------------------------------------- S: save game
function saveAt(t) {
  const second = t > 15;
  let s = 1, sx = 0, sy = 0;
  if (!second) s = .6 + .4 * outBack((t - 4.0) / .35);
  const press = tri(t, 6.5, .2);
  set(btn, 'transform', 'translate(760,600) scale(' + (1 - .08 * press).toFixed(3) + ') translate(-760,-600)');
  set(btn, 'fill', second ? (t > 19.0 ? '#4E5A4A' : '#6FB25C') : press > 0 ? '#9BE07F' : '#6FB25C');
  set(cur, 'transform', 'translate(' + (second ? 0 : (6 * Math.sin(t * 9))).toFixed(1) + ',0)');
  const lit = second ? 0 : Math.max(0, Math.min(8, Math.floor((t - 6.9) / .22) + 1));
  [...bar.children].forEach((r, i) => { r.setAttribute('opacity', i < lit ? 1 : .22); r.setAttribute('fill', lit === 8 && tri(t, 8.62, .4) > 0 ? '#BDF5A6' : '#6FB25C'); });
  let filter = '', sxx = 1, syy = 1;
  if (second) {
    const g = t > 18.6 && t < 20.25 ? 1 : 0;
    sx = g * (rnd(Math.floor(t * 24)) - .5) * 40; sy = g * (rnd(Math.floor(t * 24) + 7) - .5) * 16;
    if (g && rnd(Math.floor(t * 12) + 3) > .7) filter = 'invert(1) hue-rotate(180deg)';
    syy = 1 - .995 * seg(t, 20.2, 20.38); sxx = 1 - seg(t, 20.38, 20.6);
  }
  sgRoot.style.transformOrigin = '960px 540px';
  sgRoot.style.transform = 'translate(' + sx + 'px,' + sy + 'px) scale(' + (s * sxx).toFixed(4) + ',' + (s * syy).toFixed(4) + ')';
  sgRoot.style.filter = filter;
  $('CS').style.filter = second && t > 20.2 ? 'brightness(' + (1 + 3 * tri(t, 20.2, .4)) + ')' : '';
  setCam($('CS'), [960, 540, 1 + .015 * (t - (second ? 18.5 : 4))]);
}

// ---------------------------------------------------------------- Br: the brain stacks memories, then the bulb dies
function brainAt(t) {
  const work = t < 16.23;
  const bob = work ? 5 * Math.abs(Math.sin(t * 5)) : 0;
  set(bw, 'transform', 'translate(1660,' + (700 - bob).toFixed(1) + ')');
  // box 1 → top-right slot (world 1590,310): local delta (+180,−60)
  const k1 = seg(t, 9.6, 10.35), arc1 = -90 * Math.sin(Math.PI * k1);
  set(bbox, 'transform', 'translate(' + (180 * k1).toFixed(1) + ',' + (-60 * k1 + arc1 + (k1 >= 1 ? bob : 0)).toFixed(1) + ')');
  // box 2 drops into her arms, then is stacked on top of box 1 (+180,−180)
  const d2 = outBack((t - 11.75) / .5), k2 = seg(t, 13.5, 14.3), arc2 = -70 * Math.sin(Math.PI * k2);
  vis(nb1, t > 11.75);
  set(nb1, 'transform', 'translate(' + (180 * k2).toFixed(1) + ',' + (-700 * (1 - d2) - 180 * k2 + arc2 + (k2 >= 1 ? bob : 0)).toFixed(1) + ')');
  // box 3 drops in (stays in her arms)
  vis(nb2, t > 14.9); set(nb2, 'transform', 'translate(0,' + (-700 * (1 - outBack((t - 14.9) / .5))).toFixed(1) + ')');
  // lights: flicker at 16.23, dead by 16.7
  let dk = 0;
  if (t > 16.23) dk = t < 16.58 ? (Math.floor((t - 16.23) * 14) % 2) : 1;
  $('darkOv').style.opacity = dk;
  const C = t < 4.5 ? camMove([960, 540, 1.35], [960, 540, 1.0], outCubic((t - 1.75) / 1.4)) : camMove([960, 540, 1.0], [1350, 520, 1.3], seg(t, 8.68, 16.0));
  setCam($('CBr'), C);
}

// ---------------------------------------------------------------- V: «المرحلة 1»
function levelAt(t) {
  const u = t - 22.17;
  set($('lvT'), 'transform', 'translate(960,470) scale(' + outBack(u / .35).toFixed(3) + ')');
  $('lvB').style.opacity = clamp01((u - .4) / .2);
  $('lvP').style.opacity = u > .8 && Math.floor(u * 2.5) % 2 === 0 ? 1 : 0;
  setCam($('CV'), [960, 540, 1 + .01 * u]);
}

// ---------------------------------------------------------------- K/C: the egg searching
function kitchenAt(t) {
  const pot = t > 29.8;
  vis($('eD'), !pot); vis($('eP'), pot);
  if (!pot) {
    const sh = 1.5 * Math.sin(t * 22) * (Math.sin(t * 3) > 0 ? 1 : .3);
    set($('eD'), 'transform', 'rotate(' + sh.toFixed(2) + ' 470 955)');
    setCam($('CK'), camMove([560, 680, 1.35], [600, 660, 1.5], seg(t, 26.24, 28)));
  } else {
    const sq = tri(t, 29.82, .3);
    set($('ePg'), 'transform', 'translate(1199,868) scale(' + (2.45 * (1 + .05 * sq)).toFixed(3) + ',' + (2.45 * (1 - .06 * sq)).toFixed(3) + ')');
    setCam($('CK'), camMove([1260, 600, 1.4], [1270, 580, 1.55], seg(t, 29.8, 32.2)));
  }
}
function couchAt(t) {
  const scoot = 6 * Math.sin(t * 9);
  set($('eCg'), 'transform', 'translate(' + (960 + scoot).toFixed(1) + ',850) scale(-2.3,2.3)');
  setCam($('CC'), camMove([780, 700, 1.45], [740, 720, 1.6], seg(t, 28, 29.8)));
}

// ---------------------------------------------------------------- H: the keys
function keysAt(t) {
  const u = t - 32.3, z = 1.0 + .5 * (1 - outBack(u / .45)) + .03 * u;
  setCam($('CH'), [960, 480, Math.max(z, 1)], 0, 0);
}

// ---------------------------------------------------------------- frame
function render(t) {
  const L = t < 1.75 ? 'LI' : t < 4.0 ? 'LBr' : t < 8.68 ? 'LS' : t < 18.52 ? 'LBr' : t < 21.6 ? 'LS' : t < 22.17 ? null : t < 26.24 ? 'LV' : t < 28 ? 'LK' : t < 29.8 ? 'LC' : t < 32.3 ? 'LK' : 'LH';
  if (L) show(L);
  let blk = 0;
  if (t < 0.3) blk = 1 - smooth(t / 0.3);
  if (t >= 20.6 && t < 22.17) blk = 1;
  if (t > 35.9) blk = smooth((t - 35.9) / 0.4);
  $('black').style.opacity = blk.toFixed(3);
  $('flash').style.opacity = Math.max(tri(t, 1.6, .35), .8 * tri(t, 32.2, .3)).toFixed(3);
  if (L === 'LI') introAt(t); else if (L === 'LS') saveAt(t); else if (L === 'LBr') brainAt(t); else if (L === 'LV') levelAt(t);
  else if (L === 'LK') kitchenAt(t); else if (L === 'LC') couchAt(t); else if (L === 'LH') keysAt(t);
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
