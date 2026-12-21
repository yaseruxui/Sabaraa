// Episode 03 scenes (the sc_*.js files) + the frame function.
function soon(id) { return `<rect width="1920" height="1080" fill="#2F6E4E"/>` + TXa('قيد العمل: ' + id, 960, 560, 80, '#FFF4D6', 10); }
function render(t) {
  NOW = t;
  let i = 0; while (i + 1 < SCENES.length && SCENES[i + 1][0] <= t) i++;
  const id = SCENES[i][1], st = SCENES[i][0], en = i + 1 < SCENES.length ? SCENES[i + 1][0] : DUR;
  let s = t > END(CLIPS[CLIPS.length - 1].id) + 0.6 ? ENDCARD(t - END(CLIPS[CLIPS.length - 1].id) - 0.6) : SC[id] ? SC[id](t) : soon(id);
  const f = Math.min(cl((t - st) / 0.12), cl((en - t) / 0.12));
  if (f < 1 && st > 0) s += `<rect width="1920" height="1080" fill="#000" opacity="${((1 - f) * 0.6).toFixed(2)}"/>`;
  if (location.search.includes('subs')) { const c = CLIPS.find(c => t >= c.at && t < c.at + c.b - c.a + 0.3); if (c) s += `<rect x="0" y="960" width="1920" height="120" fill="#000" opacity="0.55"/>` + TX(c.text, 960, 1040, 50, '#FFFFFF'); }
  document.getElementById('v').innerHTML = VIG + '<defs><clipPath id="eyeClip"><rect x="-80" y="-280" width="160" height="103"/></clipPath></defs>' + s;
}
function ENDCARD(T) {
  let s = `<rect width="1920" height="1080" fill="#2F6E4E"/>`;
  const k = ob(cl(T / 0.5)), pop = d => ob(cl((T - d) / 0.35));
  s += `<g transform="translate(960 540) scale(${f2(k)}) translate(-960 -540)">`;
  s += TXa('تابعنا', 960, 200, 76, '#FFF4D6', 10, INK);
  s += `<defs><clipPath id="logoClip"><circle cx="960" cy="440" r="150"/></clipPath></defs><circle cx="960" cy="440" r="160" fill="#FFF4D6" stroke="${INK}" stroke-width="8"/><image href="${LOGO_PNG}" x="810" y="290" width="300" height="300" clip-path="url(#logoClip)"/>`;
  s += SOCIAL('yt', 750, 720, 0.6 * pop(0.4)) + SOCIAL('fb', 890, 720, 0.6 * pop(0.55)) + SOCIAL('ig', 1030, 720, 0.6 * pop(0.7)) + SOCIAL('tt', 1170, 720, 0.6 * pop(0.85));
  s += `<g opacity="${f2(pop(1))}"><text x="960" y="860" text-anchor="middle" direction="ltr" font-family="Arial Rounded MT Bold, Arial" font-weight="bold" font-size="48" fill="#FFF4D6" stroke="${INK}" stroke-width="8" paint-order="stroke">@sabbaraa</text></g>`;
  s += RG('cactus', { x: 1560, y: 1000, s: 1.1, arms: { l: [20, 8], r: [150 + Math.sin(T * 8) * 20, -10, 40] }, head: { face: 'fHappy' } });
  s += `</g>`;
  return s;
}
