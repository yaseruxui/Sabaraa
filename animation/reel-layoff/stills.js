// Renders frames without a browser: runs the page script in Node and draws each frame's SVG with resvg.
// node stills.js stills            -> one still per line (the middle of each line) + a contact sheet
// node stills.js frames <dir> [fps] -> every frame as PNG (for the cloud preview video)
const fs = require('fs'), path = require('path'), vm = require('vm');
const TOOLS = process.env.SABARA_TOOLS || '/home/user/tools/node_modules';
const { Resvg } = require(path.join(TOOLS, '@resvg/resvg-js'));
const { defs, propsDefs, script } = require('./build.js');
// the channel font out of the css, for resvg
const css = fs.readFileSync(path.join(__dirname, '../ep02/gs_font.css'), 'utf8');
const fontFile = '/tmp/gs_font.ttf';
if (!fs.existsSync(fontFile)) fs.writeFileSync(fontFile, Buffer.from(css.match(/base64,([^)]+)\)/)[1], 'base64'));
const el = { innerHTML: '' };
const ctx = { document: { getElementById: () => el }, location: { search: '?render=1' }, console, Math };
vm.createContext(ctx);
vm.runInContext(script + '\n;globalThis.__R = { render, DUR, CLIPS, SCENES };', ctx);
module.exports.ctx = ctx;
const R = ctx.__R;
const FONT = process.env.GS_NAME || 'GS';
// character defs are inline SVGs (hidden): pull out their <defs>/<g> content
const defsInner = (defs + propsDefs).replace(/<svg[^>]*>/g, '').replace(/<\/svg>/g, '');
// HTML keeps the first of two same-named attributes; resvg refuses them, so drop the later ones
const dedupe = svg => svg.replace(/<([a-zA-Z]+)((?:\s+[^\s=>\/]+="[^"]*")+)\s*(\/?)>/g, (m, tag, attrs, sl) => {
  const seen = new Set(); let out = '';
  attrs.replace(/\s+([^\s=>\/]+)="([^"]*)"/g, (a, k) => { if (!seen.has(k)) { seen.add(k); out += a; } return a; });
  return `<${tag}${out}${sl}>`;
});
// a zero scale is fine in Chrome but makes resvg panic: make it tiny instead
const nozero = svg => svg.replace(/scale\((-?)0(?:\.0+)?(?=[\s,)])/g, 'scale($10.0001').replace(/scale\(([^)]*?)[ ,]+(-?)0(?:\.0+)?\)/g, 'scale($1 $20.0001)');
// resvg panics on a shape with opacity that lies wholly off the canvas: give simple shapes fill/stroke opacity instead
const noLayer = svg => svg.replace(/<(rect|path|ellipse|circle|line|polygon)\b([^>]*?)\sopacity="([^"]*)"([^>]*?)(\/?)>/g, (m, tag, a1, op, a2, sl) => /fill-opacity|stroke-opacity/.test(a1 + a2) ? m : `<${tag}${a1} fill-opacity="${op}" stroke-opacity="${op}"${a2}${sl}>`);
function frameSvg(t) {
  R.render(t);
  return noLayer(nozero(dedupe(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1080" height="1920" viewBox="0 0 1080 1920"><defs>${defsInner}</defs>${el.innerHTML}</svg>`.replace(/font-family="GS"/g, `font-family="${FONT}"`).replace(/font-family:GS/g, `font-family:${FONT}`))));
}
function png(t, w = 1080) {
  const r = new Resvg(frameSvg(t), { fitTo: { mode: 'width', value: w }, font: { fontFiles: [fontFile], loadSystemFonts: false, defaultFontFamily: FONT } });
  return r.render().asPng();
}
Object.assign(module.exports, { png, frameSvg, R });
if (require.main === module) {
  const [mode, dir = 'stills', fpsA] = process.argv.slice(2);
  fs.mkdirSync(path.join(__dirname, dir), { recursive: true });
  if (mode === 'frames') {
    const fps = +(fpsA || 30), N = Math.round(R.DUR * fps), from = +(process.argv[5] || 0), step = +(process.argv[6] || 1);
    for (let f = from; f < N; f += step) fs.writeFileSync(path.join(__dirname, dir, 'f' + String(f).padStart(5, '0') + '.png'), png(f / fps));
    console.log('frames', N, 'dur', R.DUR);
  } else {
    const times = (process.argv[4] ? process.argv[4].split(',').map(Number) : R.CLIPS.map(c => +(c.at + (c.b - c.a) * 0.8).toFixed(2)));
    times.forEach((t, i) => fs.writeFileSync(path.join(__dirname, dir, `s${i + 1}_${t}.png`), png(t, 540)));
    console.log('stills at', times.join(', '), 'dur', R.DUR);
  }
}
