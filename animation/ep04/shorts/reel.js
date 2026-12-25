// Vertical Shorts 1080x1920: one step of the catalog from the episode, with a hook, captions, a comment question and an end card.
// REEL = { t0, t1 (episode times), hook:[..], caps:[[t0,t1,text]], q:[..], cx, cw }
const RQ = REEL.rq || 3.4, RC = REEL.rc || 5.6, RMAIN = REEL.t1 - REEL.t0, RDUR = RMAIN + RQ + RC;
const BIG = (txt, y, size, fill, k = 1, rot = 0) => k <= 0 ? '' : `<g transform="translate(540 ${y}) scale(${ob(k).toFixed(3)}) rotate(${rot})">${TXa(txt, 0, 0, size, fill, 14)}</g>`;
function render(t) {
  NOW = t;
  const V = document.getElementById('v'); V.setAttribute('width', 1080); V.setAttribute('height', 1920); V.setAttribute('viewBox', '0 0 1080 1920');
  const BG = REEL.bg || ['#2F6E4E', '#3E8A62'];
  let s = `<rect width="1080" height="1920" fill="${BG[0]}"/>`;
  for (let i = 0; i < 9; i++) s += `<circle cx="${(i * 317) % 1080}" cy="${(i * 541 + t * 30) % 1920}" r="${60 + (i % 3) * 40}" fill="${BG[1]}" opacity="0.35"/>`;
  if (t < RMAIN) {
    { const sg = (REEL.segs || [[REEL.t0, REEL.t1, 0]]).find(g => t < g[2] + g[1] - g[0]) || REEL.segs[REEL.segs.length - 1]; render0(sg[0] + t - sg[2]); }
    const inner = V.innerHTML; V.setAttribute('width', 1080); V.setAttribute('height', 1920); V.setAttribute('viewBox', '0 0 1080 1920');
    const cw = REEL.cw || 1440, h = 1080 * 1080 / cw, y = 960 - h / 2 + 20;
    s += `<rect y="${y - 12}" width="1080" height="${h + 24}" fill="${INK}"/>`;
    s += `<svg x="0" y="${y}" width="1080" height="${h}" viewBox="${REEL.cx || 240} 0 ${cw} 1080" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
    s += BIG('صبّارة | جيل التسعينات', 150, 54, '#FFF4D6', 1);
    REEL.hook.forEach((hk, i) => { const fit = Math.min(i ? 70 : 96, Math.floor(960 / (hk.length * 0.56))); s += BIG(hk, 300 + i * 105, fit, i ? '#FFFFFF' : '#FFD45A', cl((t - i * 0.15) / 0.3), -2); });
    const c = REEL.caps.find(k => t >= k[0] && t < k[1]);
    if (c) s += BIG(c[2], 1520, Math.min(72, Math.floor(980 / (c[2].length * 0.56))), '#FFFFFF', cl((t - c[0]) / 0.2));
  } else if (t < RMAIN + RQ) {
    const T = t - RMAIN, pop = a => cl((T - a) / 0.3);
    s += `<g transform="translate(540 760) scale(${ob(pop(0)).toFixed(3)})"><path d="M-430,-260 h860 a60,60 0 0 1 60,60 v360 a60,60 0 0 1 -60,60 h-560 l-120,110 l10,-110 h-190 a60,60 0 0 1 -60,-60 v-360 a60,60 0 0 1 60,-60z" fill="#FFFFFF" stroke="${INK}" stroke-width="12"/>${TXa(REEL.q[0], 0, -60, 84, INK)}${TXa(REEL.q[1], 0, 70, 76, '#C8433A')}</g>`;
    s += BIG('قولّي في الكومنتات', 1260, 80, '#FFD45A', pop(0.6));
    const ak = pop(0.9), bob = Math.sin(T * 8) * 20;
    if (ak > 0) s += `<g transform="translate(540 ${1460 + bob}) scale(${ob(ak).toFixed(3)})"><path d="M-60,-90 h120 v90 h70 l-130,130 l-130,-130 h70z" fill="#FFD45A" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/></g>`;
  } else {
    const T = t - RMAIN - RQ, pop = a => cl((T - a) / 0.3);
    s += BIG('الحلقة كاملة', 300, 100, '#FFD45A', pop(0), -2) + BIG('نازلة قريب على القناة', 420, 72, '#FFF4D6', pop(0.3));
    const bk = pop(1.2), press = T > 2.6 && T < 2.9 ? 0.9 : 1;
    if (bk > 0) s += `<g transform="translate(540 600) scale(${(ob(bk) * press).toFixed(3)})">${Rc(T > 2.7 ? '#606060' : '#FF0000', -230, -60, 460, 120, 60)}${TXa(T > 2.7 ? 'تم الاشتراك' : 'اشترك', 0, 24, 70, '#FFFFFF')}</g>`;
    if (T > 1.8 && T < 3.4) { const hx = lerp(820, 600, sm((T - 1.8) / 0.8)), hy = lerp(800, 630, sm((T - 1.8) / 0.8)); s += `<g transform="translate(${hx} ${hy}) scale(1.6)">${P('#FFFFFF', 'M0,0 L0,46 L12,34 L22,56 L30,52 L20,31 L36,31Z')}</g>`; }
    s += BIG('تابعونا... واللينك في البايو', 940, 64, '#FFD45A', pop(3.6));
    const hk = pop(3.2); if (hk > 0) s += `<g transform="translate(540 800) scale(${ob(hk).toFixed(3)})"><text x="0" y="0" font-family="Segoe UI, Arial" font-weight="900" font-size="96" fill="#FFFFFF" text-anchor="middle" direction="ltr" stroke="${INK}" stroke-width="14" paint-order="stroke" stroke-linejoin="round">@sabbaraa</text></g>`;
    s += RG('cactus', { x: 540, y: 2120, s: 1.45, arms: { l: [30 + Math.sin(t * 5) * 10, 8], r: [150 + Math.sin(t * 7) * 12, 10] }, bob: -Math.abs(Math.sin(t * 6)) * 8, head: { face: 'fHappy', talk: (() => { const v = (REEL.ctaEnv || [])[Math.floor(T * 30)] || 0; return v < 0.06 ? 0 : Math.min(1, v * 1.5); })(), rot: Math.sin(t * 4) * 5 } });
  }
  for (const c of [RMAIN, RMAIN + RQ]) if (t > c && t < c + 0.15) s += `<rect width="1080" height="1920" fill="#FFF" opacity="${(1 - (t - c) / 0.15) * 0.7}"/>`;
  if (t < 0.12) s += `<rect width="1080" height="1920" fill="#000" opacity="${(1 - t / 0.12).toFixed(2)}"/>`;
  V.innerHTML = s;
}
