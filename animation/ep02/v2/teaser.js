// Vertical teaser 1080x1920: «حلقة جديدة بتنطبخ عالنار»
const SEG = [[0, 3.0, 75.1], [3.0, 6.8, 70.9], [6.8, 11.6, 87.0], [11.6, 12.9, 92.1], [12.9, 14.9, 120.5]];
const TDUR = 24.2;
const CTAENV = [1,0.63,1,1,0.96,1,0.54,1,1,1,1,0.03,0.41,0.96,0.87,1,1,1,1,0.19,0.06,1,0.79,0.35,0.22,1,1,0.46,0.57,0.65,1,1,0.6,0.35,0.7,1,1,1,1,0.8,0.84,0.68,0.57,1,1,1,0.16,1,1,0.49,0.05,0.01,0.01,0.02,0.02,0.03,0.03,0.02,0.01,0.21,1,1,1,1,1,0.73,0.55,0.61,0.76,1,1,1,1,1,0.8,1,0.94,0.01,0.59,1,1,0.57,0.99,1,1,1,0.92,1,0.89,0.59,0.45,0.48,1,1,0.71,0.02,0.32,0.53,1,1,1,1,0.66,0.59,0.11,0.15,0.01,0.02,0.03,0.03,0.03,0.01,0,0.21,1,1,0.38,0.45,0.52,0.03,1,1,1,0.39,0.08,0.82,1,0.28,0.62,1,0.8,0.03,0.03,1,1,1,1,1,0.86,1,1,0.87,1,1,1,0.97,0.96,0.06,0.08,0.26,0.53,0.43,0.07,0.01,0.02,0.02,0.02,0.04,0.01,0.32,1,1,1,0.03,0.12,1,1,0.72,0.82,1,0.96,1,1,1,0.66,1,1,1,1,1,1,1,0.16,0.25,1,1,1,0.52,0.31,0.49,1,1,0.37,0,0.18,0.75,1,1,0.52,0.4,1,1,1,1,0.68,0.46,0.01,0.22,1,1,1,0.65,0.04,1,1,0.01,0.27,0,1,1,0.98,0.01,0,0.01,0.13,0,0,0,0,0,0.54,1,1,1,1,1,1,1,1,1,1,0.49,1,1,0.58,0.55,0.75,1,1,0.48,0.24,0.02,0,0,0];
function POT(t) {
  let s = '';
  // flames
  for (let i = 0; i < 7; i++) { const h = 120 + 60 * Math.sin(t * 9 + i * 1.7), x = 300 + i * 80; s += `<path d="M${x - 50},1500 Q${x - 40},${1500 - h} ${x},${1500 - h - 60} Q${x + 40},${1500 - h} ${x + 50},1500Z" fill="${i % 2 ? '#FF9A2A' : '#FF5A2A'}" stroke="${INK}" stroke-width="6"/>`; }
  // pot
  s += P('#4A4A58', 'M200,1060 L880,1060 L840,1460 Q540,1520 240,1460Z') + Rc('#5A5A6A', 170, 1030, 740, 60, 20) + Rc('#5A5A6A', 110, 1100, 90, 40, 14) + Rc('#5A5A6A', 880, 1100, 90, 40, 14);
  // the episode's characters peeking out of the pot
  const pk = k => Math.max(0, Math.sin(t * 3 + k)) * 40;
  s += RG('egg', { x: 400, y: 1290 - pk(0), s: 1.0, noShadow: 1, head: { face: 'fScared' } });
  s += RG('manager', { x: 680, y: 1290 - pk(1.5), s: 1.0, noShadow: 1, head: { eyes: 'wide', sweat: 1 } });
  s += Rc('#4A4A58', 200, 1060, 680, 400, 0) + P('#4A4A58', 'M200,1060 L880,1060 L840,1460 Q540,1520 240,1460Z') + Rc('#5A5A6A', 170, 1030, 740, 60, 20);
  // steam
  for (let i = 0; i < 4; i++) { const p = (t * 0.7 + i / 4) % 1; s += `<path d="M${330 + i * 140},${1000 - p * 500} q50,-50 0,-100 q-50,-50 0,-100" fill="none" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round" opacity="${(0.8 * (1 - p)).toFixed(2)}"/>`; }
  return s;
}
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
function render(t) {
  NOW = t;
  let s = `<rect width="1080" height="1920" fill="#2F6E4E"/>`;
  const seg = SEG.find(g => t >= g[0] && t < g[1]);
  if (false) { // the pot on the fire
    s += `<rect width="1080" height="1920" fill="#2A2238"/>` + POT(t);
    s += BIG('حلقة جديدة', 330, 130, '#FFD45A', cl(t / 0.4), -4);
    s += BIG('بتنطبخ عالنار!', 520, 120, '#FF7A3A', cl((t - 0.6) / 0.4), 3);
  } else if (seg) { // episode moments, cropped to a square
    const et = seg[2] + (t - seg[0]);
    render0(et);
    const inner = document.getElementById('v').innerHTML;
    s += `<svg x="0" y="420" width="1080" height="1080" viewBox="420 0 1080 1080">${inner}</svg>`;
    s += `<rect y="1490" width="1080" height="12" fill="${INK}"/><rect y="408" width="1080" height="12" fill="${INK}"/>`;
    if (t < 3) { s += BIG('رموا ملفها!', 230, 120, '#FFD45A', cl(t / 0.3), -3); } else s += BIG('الحلقة 2: واسطة خير', 230, 92, '#FFF4D6', cl((t - 3) / 0.3));
    const cap = t < 3 ? (t > 1.2 ? 'عشان مين؟!' : '') : t < 6.8 ? 'عشان ابن أخت البخّاخ!' : t < 11.6 ? 'والواسطة... صلة رحم؟!' : t < 12.9 ? '' : 'والنتيجة؟';
    if (cap) s += BIG(cap, 1680, 86, '#FFD45A', cl((t - (t < 3 ? 1.2 : seg[0])) / 0.3));
  } else { // call to action, voiced by the cactus
    const T = t - 14.9, v = (CTAENV[Math.floor(T * 30)] || 0), tk = v < 0.06 ? 0 : Math.min(1, v * 1.5);
    s += `<rect width="1080" height="1920" fill="#2F6E4E"/>`;
    for (let i = 0; i < 16; i++) { const an = i * 22.5 + t * 12; s += `<path d="M540,900 L${540 + Math.cos((an - 5) * Math.PI / 180) * 2000},${900 + Math.sin((an - 5) * Math.PI / 180) * 2000} L${540 + Math.cos((an + 5) * Math.PI / 180) * 2000},${900 + Math.sin((an + 5) * Math.PI / 180) * 2000}Z" fill="#3E8A62" opacity="0.6"/>`; }
    for (let i = 0; i < 24; i++) { const x = (i * 263) % 1080, y = ((t * 220 + i * 173) % 2100) - 100, c = ['#FFD45A', '#FF7A3A', '#FFFFFF', '#E86A9A'][i % 4]; s += `<rect x="${x}" y="${y}" width="18" height="28" fill="${c}" transform="rotate(${(t * 200 + i * 40) % 360} ${x + 9} ${y + 14})"/>`; }
    const pop = (a0) => cl((T - a0) / 0.3);
    if (T < 1.9) s += BIG('حصل إيه للبيضة؟!', 330, 110, '#FFD45A', pop(0), -3);
    else {
      s += ICON('yt', 540, 240, pop(1.9)) + BIG('الحلقة كاملة على اليوتيوب', 410, 78, '#FFF4D6', pop(2.0));
      const bk = pop(3.4), press = T > 4.2 && T < 4.5 ? 0.9 : 1;
      if (bk > 0) s += `<g transform="translate(540 560) scale(${(ob(bk) * press).toFixed(3)})">${Rc(T > 4.3 ? '#606060' : '#FF0000', -230, -60, 460, 120, 60)}${TXa(T > 4.3 ? 'تم الاشتراك' : 'اشترك', 0, 24, 70, '#FFFFFF')}</g>`;
      if (T > 3.6 && T < 5) { const hx = lerp(820, 600, sm((T - 3.6) / 0.6)), hy = lerp(760, 590, sm((T - 3.6) / 0.6)); s += `<g transform="translate(${hx} ${hy}) scale(1.6)">${P('#FFFFFF', 'M0,0 L0,46 L12,34 L22,56 L30,52 L20,31 L36,31Z')}</g>`; }
      s += BIG('وتابعونا على', 730, 72, '#FFF4D6', pop(5.0));
      s += ICON('fb', 300, 880, pop(5.6)) + ICON('ig', 540, 880, pop(6.2)) + ICON('tt', 780, 880, pop(6.8));
      const hk = pop(7.3); if (hk > 0) s += `<g transform="translate(540 1060) scale(${ob(hk).toFixed(3)})"><text x="0" y="0" font-family="Segoe UI, Arial" font-weight="900" font-size="96" fill="#FFFFFF" text-anchor="middle" direction="ltr" stroke="${INK}" stroke-width="14" paint-order="stroke" stroke-linejoin="round">@sabbaraa</text></g>`;
    }
    const arm = T < 1.9 ? [40 + Math.sin(t * 6) * 15, -12] : [150 + Math.sin(t * 7) * 12, 10];
    s += RG('cactus', { x: 540, y: 2120, s: 1.45, arms: { l: [30 + Math.sin(t * 5) * 10, 8], r: arm }, bob: -Math.abs(Math.sin(t * 6)) * 8, head: { face: 'fHappy', talk: tk, rot: Math.sin(t * 4) * 5 } });
  }
  // beat flash on every cut
  const cuts = [3.0, 6.8, 11.6, 12.9, 14.9];
  for (const c of cuts) if (t > c && t < c + 0.15) s += `<rect width="1080" height="1920" fill="#FFF" opacity="${(1 - (t - c) / 0.15) * 0.7}"/>`;
  document.getElementById('v').innerHTML = s;
}
