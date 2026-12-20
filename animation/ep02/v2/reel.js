// Vertical reels 1080x1920 for Instagram/TikTok: an episode moment, a comment question, then the voiced cactus CTA.
const CTAENV = [0.06,0.26,0.5,0.56,0.79,1,1,1,0.99,0.81,0.41,1,1,1,1,0.75,0.04,0,0.86,1,1,1,1,1,1,0.58,0.62,0.49,0.21,0.43,1,1,1,1,0.75,0.53,1,0.51,0.23,0.03,0,0,0,0,0,0,0,0,0,0,0.95,1,0.66,0.47,0.28,0.22,0.27,0.85,1,1,1,1,0.69,0.35,0.8,0.56,0.01,0.15,1,1,0.7,0.54,0.85,0.86,1,0.68,0.62,1,1,1,0.37,0.49,1,1,0.52,1,1,1,1,1,0.31,1,1,0.16,1,1,0.8,0.86,0.33,0.27,0.32,0.57,1,1,0.29,0.03,0.29,0.25,0.48,0.96,0.65,0.36,0.11,0.05,0.04,0.03,0,0.01,0.03,0.05,0.04,0.03,0.04,0.11,0.74,0.45,0.57,0.13,0.08,1,1,0.91,0,0.14,1,0.23,0.32,0.99,0.05,0,0.16,0.79,0.78,0.6,1,1,0.58,0.54,0.81,0.45,0.65,1,1,1,0.54,0.4,0.02,0.08,0.35,1,1,0.25,0.41,0.28,0.26,0.3,0.68,0.4,0.42,0.51,0.62,0.16,0.07,0.06,0.15,0.2,0.08,0.06,0,0.09,1,1,1,0.33,0.2,0.22,0.18,0.08,0.02,0.01,0.01,0.02,0.02,0.03,0.02,0.01,0.35,0.79,1,0.22,0.28,1,0.97,0.38,1,0.95,1,1,1,0.89,1,1,0.8,0.47,0.7,0.66,0.35,0.5,0.44,0.11,0.06,1,1,1,0.74,0.34,0.03,0.44,1,1,0.04,0.01,0.07,0.01,0,0,0.08,0.61,1,0.37,0.12,0.41,0.59,0.47,0.32,0.54,0.53,0,0.91,0.98,0.36,0.06,0.01,0,0,0.79,1,1,0.05,1,0.91,0.16,0.09,0,1,1,0.52,0.01,0,0.07,0.06,0.02,0,0,0,0,0,0,0,0.3,0.81,1,1,1,1,1,1,0.47,0.52,0.82,0.68,0.47,0.29,0.32,0.23,0.1,0.01];
const BIG = (txt, y, size, fill, k = 1, rot = 0) => k <= 0 ? '' : `<g transform="translate(540 ${y}) scale(${ob(k).toFixed(3)}) rotate(${rot})">${TXa(txt, 0, 0, size, fill, 14)}</g>`;
function ICON(kind, x, y, k) {
  if (k <= 0) return '';
  let g = '';
  if (kind === 'fb') g = Rc('#1877F2', -70, -70, 140, 140, 32) + TXa('f', 6, 50, 130, '#FFFFFF');
  if (kind === 'ig') g = `<rect x="-70" y="-70" width="140" height="140" rx="38" fill="#D62976" stroke="${INK}" stroke-width="6"/><rect x="-42" y="-42" width="84" height="84" rx="24" fill="none" stroke="#FFF" stroke-width="10"/><circle r="20" fill="none" stroke="#FFF" stroke-width="10"/><circle cx="28" cy="-28" r="6" fill="#FFF"/>`;
  if (kind === 'tt') g = Rc('#111111', -70, -70, 140, 140, 32) + `<path d="M4,-44 V20 A18,18 0 1 1 -14,2 M4,-44 Q12,-20 34,-18" fill="none" stroke="#25F4EE" stroke-width="12" stroke-linecap="round" transform="translate(-3 -3)"/><path d="M4,-44 V20 A18,18 0 1 1 -14,2 M4,-44 Q12,-20 34,-18" fill="none" stroke="#FFFFFF" stroke-width="10" stroke-linecap="round"/>`;
  if (kind === 'yt') g = Rc('#FF0000', -100, -70, 200, 140, 40) + `<path d="M-24,-36 L38,0 L-24,36Z" fill="#FFF"/>`;
  return `<g transform="translate(${x} ${y}) scale(${ob(k).toFixed(3)})">${g}</g>`;
}

// REEL = { segs:[[t0,t1,epTime]], hook, caps:[[t0,t1,text]], q, cx, cw }
const QDUR = 3.2, CTADUR = 10.0;
const MAIN = REEL.segs[REEL.segs.length - 1][1], QA = MAIN, CA = MAIN + QDUR;
const TDUR = CA + CTADUR;
function render(t) {
  NOW = t;
  let s = `<rect width="1080" height="1920" fill="#2F6E4E"/>`;
  const seg = REEL.segs.find(g => t >= g[0] && t < g[1]);
  if (seg) {
    render0(seg[2] + (t - seg[0]));
    const inner = document.getElementById('v').innerHTML, cw = REEL.cw || 1440, h = 1080 * 1080 / cw, y = 960 - h / 2 + 40;
    s += `<svg x="0" y="${y}" width="1080" height="${h}" viewBox="${REEL.cx || 240} 0 ${cw} 1080" preserveAspectRatio="xMidYMid slice">${inner}</svg>`;
    s += `<rect y="${y + h}" width="1080" height="12" fill="${INK}"/><rect y="${y - 12}" width="1080" height="12" fill="${INK}"/>`;
    [].concat(REEL.hook).forEach((h, i, a) => { s += BIG(h, (a.length > 1 ? 290 : 340) + i * 110, 92, '#FFD45A', cl((t - i * 0.15) / 0.3), -2); }) + BIG('صبّارة | الحلقة 2', 150, 54, '#FFF4D6', 1);
    const c = REEL.caps.find(k => t >= k[0] && t < k[1]);
    if (c) s += BIG(c[2], 1540, 74, '#FFFFFF', cl((t - c[0]) / 0.25));
  } else if (t < CA) { // comment question
    const T = t - QA, pop = a => cl((T - a) / 0.3);
    s += `<rect width="1080" height="1920" fill="#24563D"/>`;
    s += `<g transform="translate(540 760) scale(${ob(pop(0)).toFixed(3)})"><path d="M-430,-260 h860 a60,60 0 0 1 60,60 v360 a60,60 0 0 1 -60,60 h-560 l-120,110 l10,-110 h-190 a60,60 0 0 1 -60,-60 v-360 a60,60 0 0 1 60,-60z" fill="#FFFFFF" stroke="${INK}" stroke-width="12"/>${TXa(REEL.q[0], 0, -60, 84, INK)}${TXa(REEL.q[1], 0, 70, 84, '#C8433A')}</g>`;
    s += BIG('اكتب رأيك بالكومنتات', 1260, 80, '#FFD45A', pop(0.6));
    const bob = Math.sin(T * 8) * 20, ak = pop(0.9);
    if (ak > 0) s += `<g transform="translate(540 ${1460 + bob}) scale(${ob(ak).toFixed(3)})"><path d="M-60,-90 h120 v90 h70 l-130,130 l-130,-130 h70z" fill="#FFD45A" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/></g>`;
  } else {
    const T = t - CA, v = (CTAENV[Math.floor(T * 30)] || 0), tk = v < 0.06 ? 0 : Math.min(1, v * 1.5);
    s += `<rect width="1080" height="1920" fill="#2F6E4E"/>`;
    for (let i = 0; i < 16; i++) { const an = i * 22.5 + t * 12; s += `<path d="M540,900 L${540 + Math.cos((an - 5) * Math.PI / 180) * 2000},${900 + Math.sin((an - 5) * Math.PI / 180) * 2000} L${540 + Math.cos((an + 5) * Math.PI / 180) * 2000},${900 + Math.sin((an + 5) * Math.PI / 180) * 2000}Z" fill="#3E8A62" opacity="0.6"/>`; }
    for (let i = 0; i < 24; i++) { const x = (i * 263) % 1080, y = ((t * 220 + i * 173) % 2100) - 100, c = ['#FFD45A', '#FF7A3A', '#FFFFFF', '#E86A9A'][i % 4]; s += `<rect x="${x}" y="${y}" width="18" height="28" fill="${c}" transform="rotate(${(t * 200 + i * 40) % 360} ${x + 9} ${y + 14})"/>`; }
    const pop = (a0) => cl((T - a0) / 0.3);
    if (T < 1.65) s += BIG('حصل إيه للبيضة؟!', 330, 110, '#FFD45A', pop(0), -3);
    else {
      s += ICON('yt', 540, 240, pop(1.65)) + BIG('الحلقة كاملة نازلة قريب', 400, 74, '#FFF4D6', pop(1.75)) + BIG('على اليوتيوب', 490, 74, '#FFD45A', pop(1.9));
      const bk = pop(3.0), press = T > 4.4 && T < 4.7 ? 0.9 : 1;
      if (bk > 0) s += `<g transform="translate(540 640) scale(${(ob(bk) * press).toFixed(3)})">${Rc(T > 4.5 ? '#606060' : '#FF0000', -230, -60, 460, 120, 60)}${TXa(T > 4.5 ? 'تم الاشتراك' : 'اشترك', 0, 24, 70, '#FFFFFF')}</g>`;
      if (T > 3.6 && T < 5.4) { const hx = lerp(820, 600, sm((T - 3.6) / 0.8)), hy = lerp(840, 670, sm((T - 3.6) / 0.8)); s += `<g transform="translate(${hx} ${hy}) scale(1.6)">${P('#FFFFFF', 'M0,0 L0,46 L12,34 L22,56 L30,52 L20,31 L36,31Z')}</g>`; }
      s += BIG('وتابعونا على', 800, 72, '#FFF4D6', pop(5.9));
      s += ICON('fb', 300, 950, pop(6.5)) + ICON('ig', 540, 950, pop(7.1)) + ICON('tt', 780, 950, pop(7.8));
      const hk = pop(8.6); if (hk > 0) s += `<g transform="translate(540 1130) scale(${ob(hk).toFixed(3)})"><text x="0" y="0" font-family="Segoe UI, Arial" font-weight="900" font-size="96" fill="#FFFFFF" text-anchor="middle" direction="ltr" stroke="${INK}" stroke-width="14" paint-order="stroke" stroke-linejoin="round">@sabbaraa</text></g>`;
    }
    const arm = T < 1.65 ? [40 + Math.sin(t * 6) * 15, -12] : [150 + Math.sin(t * 7) * 12, 10];
    s += RG('cactus', { x: 540, y: 2120, s: 1.45, arms: { l: [30 + Math.sin(t * 5) * 10, 8], r: arm }, bob: -Math.abs(Math.sin(t * 6)) * 8, head: { face: 'fHappy', talk: tk, rot: Math.sin(t * 4) * 5 } });
  }
  const cuts = REEL.segs.slice(1).map(g => g[0]).concat([QA, CA]);
  for (const c of cuts) if (t > c && t < c + 0.15) s += `<rect width="1080" height="1920" fill="#FFF" opacity="${(1 - (t - c) / 0.15) * 0.7}"/>`;
  document.getElementById('v').innerHTML = s;
}
