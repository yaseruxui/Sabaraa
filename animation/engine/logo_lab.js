// Logo font lab: measures where the alef stands in each font and renders full logo comps (head standing on the alef).
// node logo_lab.js <out.png> <fontfile>...
const puppeteer = require('puppeteer-core'), fs = require('fs'), path = require('path'), os = require('os'), { execFileSync } = require('child_process');
const [, , out, ...files] = process.argv;
const dirs = ['C:/Windows/Fonts', process.env.LOCALAPPDATA.replace(/\\/g, '/') + '/Microsoft/Windows/Fonts'];
const fontPath = f => fs.existsSync(f) ? f : dirs.map(d => d + '/' + f).find(p => fs.existsSync(p));
const defs0 = fs.readFileSync(path.join(__dirname, 'cactus_defs.part'), 'utf8');
const potG = defs0.slice(defs0.indexOf('<g id="potG">'), defs0.indexOf('</g>', defs0.indexOf('<rect x="-6" y="-150"')) + 4);
const potNN = potG.replace('id="potG"', 'id="potNN"').replace(/<rect x="-6" y="-150"[^>]*>/, '').replace(/<path d="M-6,-150 V-141 M6,-150 V-141"[^>]*>/, '');
const defs = defs0.replace('</defs>', potNN + '</defs>');
const WORD = 'صبّارة', SIZE = 230, BX = 960, BY = 770;
const rays = (() => { let o = ''; const n = 28, R = 1700, cx = 960, cy = 600; for (let i = 0; i < n; i++) { const a0 = i / n * 2 * Math.PI, a1 = (i + .5) / n * 2 * Math.PI; o += `<path d="M${cx},${cy} L${(cx + R * Math.cos(a0)).toFixed(1)},${(cy + R * Math.sin(a0)).toFixed(1)} L${(cx + R * Math.cos(a1)).toFixed(1)},${(cy + R * Math.sin(a1)).toFixed(1)}Z"/>`; } return o; })();
const DOOD = {
  moon: '<path d="M14,-22 A24,24 0 1,0 22,14 A18,18 0 1,1 14,-22Z"/>',
  zzz: '<path d="M-20,-18 H0 L-20,2 H0 M6,-30 H20 L6,-16 H20 M24,-40 H33 L24,-31 H33"/>',
  clock: '<circle r="22"/><path d="M0,0 V-13 M0,0 L9,5 M-14,-26 l-6,-6 M14,-26 l6,-6"/><path d="M-12,22 l-5,7 M12,22 l5,7"/>',
  phone: '<rect x="-13" y="-22" width="26" height="44" rx="5"/><path d="M-4,16 H4"/>',
  star: '<path d="M0,-18 L5,-6 L18,-5 L8,4 L11,17 L0,10 L-11,17 L-8,4 L-18,-5 L-5,-6Z"/>',
};
const doodles = [['moon',230,170,1.4,-12],['zzz',420,300,1.2,0],['clock',180,520,1.5,8],['phone',330,800,1.3,-14],['star',560,120,1,10],['star',120,880,0.9,0],
 ['clock',1720,190,1.3,-10],['moon',1560,420,1.1,18],['zzz',1760,640,1.3,0],['phone',1610,860,1.4,12],['star',1380,110,1.1,-8],['star',1830,950,0.9,0],['zzz',700,960,1,0],['moon',1250,980,1,0]]
 .map(([k,x,y,sc,r]) => `<g transform="translate(${x},${y}) rotate(${r}) scale(${sc})">${DOOD[k]}</g>`).join('');
const V = process.env.VARIANT || 'a', WORDFILL = process.env.WORDFILL || '#8A4F22';
const wrapV = svg => {
  svg = svg.split('fill="#8A4F22"').join('fill="' + WORDFILL + '"');
  if (V === 'paper') {
    const ink = '#2A1810';
    const lines = [...Array(19)].map((_, k) => `<line x1="0" x2="1920" y1="${150 + k * 52}" y2="${150 + k * 52}" stroke="#AFC8E0" stroke-width="2.5"/>`).join('');
    const rings = [...Array(20)].map((_, k) => { const x = 70 + k * 94; return `<ellipse cx="${x}" cy="62" rx="13" ry="11" fill="#3A3A48"/><path d="M${x - 6},62 C${x - 30},20 ${x + 30},-10 ${x + 8},58" fill="none" stroke="#9097A6" stroke-width="7" stroke-linecap="round"/>`; }).join('');
    const paper = `<filter id="pwob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.28  0 0 0 0.07 0"/></filter>
<rect width="1920" height="1080" fill="#FBF6EA"/>${lines}
<line x1="1740" x2="1740" y1="100" y2="1080" stroke="#E58A8A" stroke-width="3"/><line x1="1750" x2="1750" y1="100" y2="1080" stroke="#E58A8A" stroke-width="2"/>
<rect width="1920" height="1080" filter="url(#grain)"/>${rings}
<g fill="none" stroke="#8E96A6" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" filter="url(#pwob)" opacity=".8">${doodles}</g>`;
    svg = svg.replace(/<image href=[^>]*\/>/, paper).replace('<rect width="1920" height="1080" fill="#0B1035" opacity=".62"/>', '')
      .replace('fill="#FFD23F"/></g>', 'fill="#FFE45C" opacity=".92"/></g>')
      .replace('fill="#F07E74"/></g>', 'fill="#E7D6A8" opacity=".95"/></g>')
      .replace('fill="#FFF4D6" stroke="#2A1810" stroke-width="10"', 'fill="#2A1810" stroke="none" stroke-width="0"')
      .replace('fill="#FFD23F" stroke="#2A1810" stroke-width="10"', 'fill="#D93A3A" stroke="none" stroke-width="0"');
    return svg;
  }
  if (V === 'clock') {
    const i = svg.indexOf('<g filter="url(#brush)" transform="rotate(-3'), ink = '#2A1810', cx = 1190, cy = 400, R = 225;
    const nums = [...Array(12)].map((_, k) => { const n = k + 1, a = n / 12 * 2 * Math.PI; return `<text x="${(cx + Math.sin(a) * R * .76).toFixed(1)}" y="${(cy - Math.cos(a) * R * .76 + 22).toFixed(1)}" font-family="Segoe UI" font-weight="900" font-size="62" text-anchor="middle" fill="${ink}">${n}</text>`; }).join('');
    const ticks = [...Array(60)].map((_, k) => { const a = k / 60 * 2 * Math.PI, r0 = k % 5 ? R * .93 : R * .88; return `<line x1="${(cx + Math.sin(a) * r0).toFixed(1)}" y1="${(cy - Math.cos(a) * r0).toFixed(1)}" x2="${(cx + Math.sin(a) * R * .97).toFixed(1)}" y2="${(cy - Math.cos(a) * R * .97).toFixed(1)}" stroke="${ink}" stroke-width="${k % 5 ? 3 : 7}" stroke-linecap="round"/>`; }).join('');
    const clock = `<rect width="1920" height="1080" fill="#05081F" opacity=".35"/>
<g transform="rotate(6 ${cx} ${cy})">
<circle cx="${cx + 14}" cy="${cy + 18}" r="${R + 34}" fill="#000" opacity=".35"/>
<circle cx="${cx}" cy="${cy}" r="${R + 34}" fill="#F07E74" stroke="${ink}" stroke-width="10"/>
<circle cx="${cx}" cy="${cy}" r="${R}" fill="#FFF8EC" stroke="${ink}" stroke-width="8"/>
${ticks}${nums}
<line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(93.5 * Math.PI / 180) * R * .5}" y2="${cy - Math.cos(93.5 * Math.PI / 180) * R * .5}" stroke="${ink}" stroke-width="20" stroke-linecap="round"/>
<line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(42 * Math.PI / 180) * R * .78}" y2="${cy - Math.cos(42 * Math.PI / 180) * R * .78}" stroke="${ink}" stroke-width="13" stroke-linecap="round"/>
<line x1="${cx - Math.sin(200 * Math.PI / 180) * 40}" y1="${cy + Math.cos(200 * Math.PI / 180) * 40}" x2="${cx + Math.sin(200 * Math.PI / 180) * R * .85}" y2="${cy - Math.cos(200 * Math.PI / 180) * R * .85}" stroke="#E23B3B" stroke-width="5" stroke-linecap="round"/>
<circle cx="${cx}" cy="${cy}" r="17" fill="#E23B3B" stroke="${ink}" stroke-width="5"/>
<path d="M${cx - 150},${cy - R - 20} l-40,-40 M${cx + 150},${cy - R - 20} l40,-40" stroke="${ink}" stroke-width="14" stroke-linecap="round"/>
<path d="M${cx - 225},${cy - R - 55} a70,70 0 0,1 110,-30 z M${cx + 225},${cy - R - 55} a70,70 0 0,0 -110,-30 z" fill="#FFD23F" stroke="${ink}" stroke-width="8" stroke-linejoin="round"/>
</g>`;
    return svg.slice(0, i) + clock + svg.slice(i);
  }
  if (V !== 'phone') return svg;
  const i = svg.indexOf('<g filter="url(#brush)" transform="rotate(-3'), j = svg.lastIndexOf('</svg>');
  const ink = '#2A1810';
  const pre = `<rect width="1920" height="1080" fill="#05081F" opacity=".55"/>
<g transform="rotate(-2 960 540)">
<rect x="300" y="170" width="1320" height="760" rx="80" fill="#26263D" stroke="${ink}" stroke-width="9"/>
<rect x="318" y="188" width="1284" height="724" rx="66" fill="none" stroke="#45456A" stroke-width="6"/>
<circle cx="345" cy="550" r="9" fill="#11111F"/>
<clipPath id="scr"><rect x="380" y="225" width="1160" height="650" rx="26"/></clipPath>
<g clip-path="url(#scr)"><rect x="380" y="225" width="1160" height="650" fill="#8FD3F4"/>
<g fill="#A9DEF7">${[...Array(14)].map((_, k) => `<circle cx="${430 + (k * 211) % 1100}" cy="${260 + (k * 137) % 520}" r="${30 + (k * 23) % 50}"/>`).join('')}</g>
<g transform="translate(960,512) scale(0.66) translate(-960,-640)">`;
  const post = `</g>
<rect x="380" y="815" width="1160" height="60" fill="#000" opacity=".35"/>
<rect x="430" y="842" width="880" height="8" rx="4" fill="#fff" opacity=".4"/><rect x="430" y="842" width="610" height="8" rx="4" fill="#FF3B3B"/><circle cx="1040" cy="846" r="13" fill="#FF3B3B" stroke="#fff" stroke-width="3"/>
<g transform="translate(1420,846)" fill="#fff"><path d="M-30,-17 L-6,0 L-30,17Z M-6,-17 L18,0 L-6,17Z"/><rect x="20" y="-17" width="7" height="34"/></g>
</g>
<g transform="translate(1420,846)"><circle r="46" fill="none" stroke="#FFD23F" stroke-width="7" opacity=".9"/></g>
<g stroke="${ink}" stroke-width="8" fill="#6DBE5A" stroke-linejoin="round">
<path d="M250,980 C240,800 250,640 300,560 C330,520 370,540 372,590 C376,700 360,820 380,980Z"/>
<path d="M1670,980 C1680,800 1670,640 1620,560 C1590,520 1550,540 1548,590 C1544,700 1560,820 1540,980Z"/>
<path d="M300,600 C340,585 372,600 372,630" fill="none"/><path d="M1620,600 C1580,585 1548,600 1548,630" fill="none"/></g>
</g>`;
  return svg.slice(0, i) + pre + svg.slice(i, j) + post + svg.slice(j);
};
const ROOM = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(__dirname, '../../locations/loc_living_room.svg')).toString('base64');
const logoSvg = (...a) => wrapV(logoSvg0(...a));
const logoSvg0 = (fam, ax, atop, sh) => `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">${defs}
<defs><radialGradient id="lgBg" cx="50%" cy="42%" r="70%"><stop offset="0" stop-color="#22306A"/><stop offset="1" stop-color="#090D24"/></radialGradient>
<linearGradient id="lgBrown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDB97C"/><stop offset="1" stop-color="#C98B4E"/></linearGradient>
<filter id="lgOut" x="-10%" y="-30%" width="120%" height="170%"><feMorphology in="SourceAlpha" operator="dilate" radius="8" result="d"/><feFlood flood-color="#2A1810"/><feComposite in2="d" operator="in" result="ol"/><feMerge><feMergeNode in="ol"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
<filter id="bgBlur" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="brush" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.018 0.09" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="34" xChannelSelector="R" yChannelSelector="G"/></filter>
<image href="${ROOM}" x="-40" y="-25" width="2000" height="1130" preserveAspectRatio="xMidYMid slice" filter="url(#bgBlur)"/>
<rect width="1920" height="1080" fill="#0B1035" opacity=".62"/>
<g filter="url(#brush)" transform="rotate(-3 960 730)"><path d="M590,660 L1330,648 L1345,800 L600,815Z" fill="#FFD23F"/></g>
<g filter="url(#brush)" transform="rotate(2 960 930)"><path d="M700,880 L1225,872 L1232,965 L706,972Z" fill="#F07E74"/></g>
<text x="${BX}" y="${BY}" style="font-family:${fam}" font-size="${SIZE}" text-anchor="middle" fill="#8A4F22" filter="url(#lgOut)">&#x202B;صبارة&#x202C;</text>${sh ? `<clipPath id="shc"><rect x="${sh.x - 9}" y="${sh.y - 9}" width="${sh.w + 18}" height="${sh.h + 18}"/></clipPath><g transform="translate(${sh.dx},${sh.dy})"><g clip-path="url(#shc)"><text x="${BX}" y="${BY}" style="font-family:${fam}" font-size="${SIZE}" text-anchor="middle" fill="#8A4F22" filter="url(#lgOut)">${WORD}</text></g></g>` : ''}
<g transform="translate(${ax},${atop + 14}) scale(3.6) translate(0,147)"><use href="#cactus"/><use href="#spines"/><use href="#flower"/><use href="#potNN"/><use href="#fHappy"/></g>
<g transform="translate(960,925)"><rect id="pill" x="0" width="0" height="0" fill="none"/><text id="pnum" x="-250" y="4" style="font-family:${fam}" font-size="74" text-anchor="middle" fill="#FFD23F" stroke="#2A1810" stroke-width="10" paint-order="stroke" stroke-linejoin="round">01</text>
<text id="ttl" x="90" y="4" style="font-family:${fam}" font-size="74" text-anchor="middle" fill="#FFF4D6" stroke="#2A1810" stroke-width="10" paint-order="stroke" stroke-linejoin="round">&#x202B;نوم الظالمين&#x202C;</text></g></svg>`;
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files'] });
  const pg = await b.newPage(); await pg.setViewport({ width: 1920, height: 1080 });
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'logolab')), res = {};
  for (let i = 0; i < files.length; i++) {
    const p = fontPath(files[i]); const face = `@font-face{font-family:LF;src:url('data:font/${p.endsWith('otf') ? 'otf' : 'ttf'};base64,${fs.readFileSync(p).toString('base64')}')}`;
    // measure: alef extent from the text API, then its top + stem centre from pixels
    await pg.setContent(`<html><head><style>${face}body{margin:0;background:#fff}</style></head><body><svg width="1920" height="1080"><text id="w" x="${BX}" y="${BY}" style="font-family:LF" font-size="${SIZE}" text-anchor="middle">${WORD}</text></svg></body></html>`);
    await pg.evaluate(() => document.fonts.ready);
    const m = await pg.evaluate(() => { const t = document.getElementById('w'); const e = t.getExtentOfChar(3); return [e.x, e.width]; });
    const shot = await pg.screenshot({ encoding: 'base64' });
    const px = await pg.evaluate(async (src, x0, w) => {
      const img = new Image(); img.src = 'data:image/png;base64,' + src; await img.decode();
      const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const g = c.getContext('2d'); g.drawImage(img, 0, 0);
      const d = g.getImageData(0, 0, 1920, 1080).data, dark = (x, y) => d[(y * 1920 + x) * 4] < 110;
      let top = 9999; for (let y = 0; y < 1080 && top === 9999; y++) for (let x = Math.floor(x0); x < x0 + w; x++) if (dark(x, y)) { top = y; break; }
      let xs = []; for (let y = top + 6; y < top + 26; y++) for (let x = Math.floor(x0); x < x0 + w; x++) if (dark(x, y)) xs.push(x);
      return [top, xs.reduce((a, b) => a + b, 0) / xs.length];
    }, shot, m[0], m[1]);
    const shotNo = await (async () => { await pg.evaluate(() => { document.getElementById('w').textContent = 'صبارة'; }); return pg.screenshot({ encoding: 'base64' }); })();
    const sh = await pg.evaluate(async (a, b) => {
      const load = async s => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); const c = document.createElement('canvas'); c.width = 1920; c.height = 1080; const g = c.getContext('2d'); g.drawImage(im, 0, 0); return g.getImageData(0, 0, 1920, 1080).data; };
      const A = await load(a), B = await load(b); let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
      for (let y = 0; y < 1080; y++) for (let x = 0; x < 1920; x++) { const k = (y * 1920 + x) * 4; if (Math.abs(A[k] - B[k]) > 120) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
      return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    }, shot, shotNo);
    const potR = px[1] + 21 * 3.6 + 6; sh.dx = Math.max(0, potR + 26 - sh.x); sh.dy = 22;
    res[files[i]] = { ax: +px[1].toFixed(1), atop: px[0], sh };
    await pg.setContent(`<html><head><style>${face}body{margin:0}</style></head><body>${logoSvg('LF', px[1], px[0], res[files[i]].sh)}</body></html>`);
    await pg.evaluate(() => document.fonts.ready);
    await pg.evaluate(() => { const t = document.getElementById('ttl'), w = t.getComputedTextLength(), gap = 30, tot = w + gap + 90, x0 = -tot / 2; t.setAttribute("x", x0 + 90 + gap + w / 2); document.getElementById('pill').setAttribute('x', x0); document.getElementById('pnum').setAttribute("x", x0 + 45); });
    await pg.screenshot({ path: path.join(tmp, String(i).padStart(2, '0') + '.png') });
  }
  await b.close();
  fs.writeFileSync(path.join(__dirname, 'logo_fonts.json'), JSON.stringify(res, null, 1));
  const cols = Math.min(3, files.length), rows = Math.ceil(files.length / cols);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1', '-i', path.join(tmp, '%02d.png'), '-vf', `scale=960:540,tile=${cols}x${rows}:padding=8:color=white`, '-frames:v', '1', out]);
  console.log(JSON.stringify(res));
})();
