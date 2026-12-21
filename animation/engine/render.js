// Fast frame renderer: one Chrome per worker, the page stays open, each frame = render(t) + screenshot.
// Usage: node render.js <page.html> <framesDir> <fps> <seconds> [workers=4] [from=0]
// The page must define window.render(t) and must not autoplay when opened with ?render=1.
const puppeteer = require('puppeteer-core');
const path = require('path'), fs = require('fs'), os = require('os');
const [, , page, outDir, fpsArg, secArg, wArg, fromArg] = process.argv;
const FPS = +fpsArg, N = Math.round(+secArg * FPS), W = +(wArg || 4), FROM = +(fromArg || 0);
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
fs.mkdirSync(outDir, { recursive: true });
const url = 'file:///' + path.resolve(page).replace(/\\/g, '/').split('/').map(encodeURIComponent).join('/').replace('%3A', ':') + '?render=1';

async function worker(w) {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true,
    args: ['--hide-scrollbars', '--disable-gpu', '--force-device-scale-factor=1', '--allow-file-access-from-files'],
    userDataDir: path.join(os.tmpdir(), 'sabara_render_' + w) });
  const p = await browser.newPage();
  await p.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  await p.goto(url, { waitUntil: 'load', timeout: 120000 });
  await p.evaluate(() => document.fonts.ready);
  let done = 0;
  for (let f = FROM + w; f < N; f += W) {
    const out = path.join(outDir, 'f' + String(f).padStart(5, '0') + '.jpg');
    if (fs.existsSync(out)) continue;
    await p.evaluate(t => window.render(t), f / FPS);
    await p.screenshot({ path: out, type: 'jpeg', quality: 95, optimizeForSpeed: true });
    if (++done % 100 === 0) console.log('worker', w, 'frame', f);
  }
  await browser.close();
}
const t0 = Date.now();
Promise.all(Array.from({ length: W }, (_, w) => worker(w))).then(() => {
  console.log('frames', N, 'in', ((Date.now() - t0) / 1000).toFixed(0) + 's');
}).catch(e => { console.error(e); process.exit(1); });
