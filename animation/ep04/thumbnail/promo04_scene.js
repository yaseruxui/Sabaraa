// Episode 04 "new episode is out" story (1080x1920) and post (1080x1350). ?story or ?post picks the size.
// THUMB (the cover as a data URL) is put in front of this file by make_promo.js.
function PLAY(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-90" y="-62" width="180" height="124" rx="34" fill="#FF0000" stroke="#1C1B22" stroke-width="8"/><path d="M-26,-36 L42,0 L-26,36Z" fill="#FFFFFF"/></g>`; }
function CARD(cx, cy, W) { // a YouTube-like video card: the cover, the play button, the title and the channel
  const H = W * 9 / 16, x = cx - W / 2, y = cy - H / 2;
  let s = `<rect x="${x - 24}" y="${y - 24}" width="${W + 48}" height="${H + 210}" rx="40" fill="#FFF8E7" stroke="#1C1B22" stroke-width="10"/>`;
  s += `<defs><clipPath id="thc"><rect x="${x}" y="${y}" width="${W}" height="${H}" rx="22"/></clipPath></defs><image href="${THUMB}" x="${x}" y="${y}" width="${W}" height="${H}" clip-path="url(#thc)" preserveAspectRatio="xMidYMid slice"/>`;
  s += `<rect x="${x}" y="${y}" width="${W}" height="${H}" rx="22" fill="none" stroke="#1C1B22" stroke-width="6"/>`;
  s += PLAY(x + 110, y + H - 80, 0.6);
  s += `<rect x="${x + W - 118}" y="${y + H - 58}" width="100" height="42" rx="10" fill="#1C1B22" opacity="0.85"/><text x="${x + W - 68}" y="${y + H - 27}" font-family="Inter Display" font-weight="800" font-size="28" fill="#FFFFFF" text-anchor="middle">3:43</text>`;
  s += TXa('الكتالوج الغلط | جيل التسعينات', cx, y + H + 82, 50, '#1C1B22');
  s += `<text x="${cx}" y="${y + H + 150}" font-family="Inter Display" font-weight="700" font-size="34" fill="#6B5A44" text-anchor="middle" direction="ltr">@sabbaraa</text>`;
  return s;
}
function PBG(Wd, Ht) {
  let s = `<rect width="${Wd}" height="${Ht}" fill="#2F6E4E"/>`;
  for (let j = 0; j < 9; j++) s += `<circle cx="${(j * 271) % Wd}" cy="${(j * 397) % Ht}" r="${70 + (j % 4) * 45}" fill="#3E8A62" opacity="0.45"/>`;
  return s;
}
function PILL(cx, y, txt) { return `<g transform="translate(${cx} ${y}) rotate(-3)">${Rc('#FFD45A', -250, -62, 500, 124, 62, 'stroke-width="10"')}${TXa(txt, 0, 26, 70, '#1C1B22')}</g>`; }
function render() {
  NOW = 0;
  const story = !location.search.includes('post'), Wd = 1080, Ht = story ? 1920 : 1350;
  const V = document.getElementById('v'); V.setAttribute('width', Wd); V.setAttribute('height', Ht); V.setAttribute('viewBox', `0 0 ${Wd} ${Ht}`);
  let s = PBG(Wd, Ht);
  if (story) {
    s += PILL(540, 230, 'حلقة جديدة');
    s += TXa('نزلت!', 540, 470, 190, '#FFFFFF', 18, '#1C1B22');
    s += CARD(540, 820, 900);
    s += TXa('شوفها دلوقتي على يوتيوب', 540, 1390, 66, '#FFD45A', 12, '#1C1B22');
    s += RG('cactus', { x: 200, y: 2000, s: 0.95, arms: { l: [20, 8], r: [165, 20, 60] }, head: { face: 'fHappy', rot: -6 } });
    s += RG('spray', { x: 890, y: 2020, s: 0.85, flip: 1, arms: { l: [150, 20, 50], r: [20, 8] }, head: { face: 'fEvilSide', rot: 5 } });
  } else {
    s += PILL(540, 140, 'حلقة جديدة');
    s += TXa('نزلت على يوتيوب!', 540, 330, 112, '#FFFFFF', 16, '#1C1B22');
    s += CARD(540, 640, 860);
    s += TXa('اللينك في البايو', 470, 1230, 66, '#FFD45A', 12, '#1C1B22');
    s += RG('cactus', { x: 930, y: 1520, s: 0.68, arms: { l: [160, 20, 50], r: [20, 8] }, head: { face: 'fHappy', rot: 6 } });
  }
  V.innerHTML = '<defs><clipPath id="eyeClip"><rect x="-80" y="-280" width="160" height="103"/></clipPath></defs>' + s;
}
render(0);
