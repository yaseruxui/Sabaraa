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
function ENDCARD(T) { // leaves clear spots for YouTube's end-screen elements: a video box (left) and the subscribe circle (on the logo)
  let s = `<rect width="1920" height="1080" fill="#2F6E4E"/>` + [...Array(8)].map((_, j) => `<circle cx="${(j * 271) % 1920}" cy="${(j * 397) % 1080}" r="${60 + (j % 4) * 40}" fill="#3E8A62" opacity="0.45"/>`).join('');
  const k = ob(cl(T / 0.5)), pop = d => ob(cl((T - d) / 0.35));
  s += `<g transform="translate(960 540) scale(${f2(k)}) translate(-960 -540)">`;
  // video slot (YouTube places the suggested video here, 16:9)
  s += TXa('شوف كمان', 620, 210, 64, '#FFF4D6', 10, INK);
  s += `<rect x="190" y="270" width="860" height="484" rx="24" fill="#24563D" stroke="#FFF4D6" stroke-width="6" stroke-dasharray="22 16"/>`;
  // subscribe slot: the logo circle
  s += TXa('اشترك', 1480, 210, 64, '#FFF4D6', 10, INK);
  s += `<defs><clipPath id="logoClip"><circle cx="1480" cy="470" r="170"/></clipPath></defs><circle cx="1480" cy="470" r="182" fill="#FFF4D6" stroke="${INK}" stroke-width="8"/><image href="${LOGO_PNG}" x="1310" y="300" width="340" height="340" clip-path="url(#logoClip)"/>`;
  // small socials + handle at the bottom, away from the slots
  s += SOCIAL('yt', 760, 920, 0.4 * pop(0.4)) + SOCIAL('fb', 860, 920, 0.4 * pop(0.5)) + SOCIAL('ig', 960, 920, 0.4 * pop(0.6)) + SOCIAL('tt', 1060, 920, 0.4 * pop(0.7));
  s += `<g opacity="${f2(pop(0.9))}"><text x="1300" y="938" text-anchor="middle" direction="ltr" font-family="Arial Rounded MT Bold, Arial" font-weight="bold" font-size="42" fill="#FFF4D6" stroke="${INK}" stroke-width="7" paint-order="stroke">@sabbaraa</text></g>`;
  s += RG('cactus', { x: 1790, y: 1060, s: 0.75, arms: { l: [20, 8], r: [150 + Math.sin(T * 8) * 20, -10, 40] }, head: { face: 'fHappy' } });
  s += `</g>`;
  return s;
}
