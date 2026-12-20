// Contact sheet of chosen times: node shots.js <page.html> <out.png> <cols> t1 t2 ...
const puppeteer = require('puppeteer-core'), path = require('path'), fs = require('fs'), os = require('os'), { execFileSync } = require('child_process');
const [, , page, out, cols, ...ts] = process.argv;
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--hide-scrollbars', '--force-device-scale-factor=1'] });
  const p = await b.newPage(); await p.setViewport({ width: 1080, height: 1920 });
  p.on('pageerror', e => console.log('PAGE ERROR', e.message));
  await p.goto('file:///' + path.resolve(page).replace(/\\/g, '/') + '?render=1', { waitUntil: 'load' });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'shots'));
  for (let i = 0; i < ts.length; i++) { await p.evaluate(t => render(t), +ts[i]); await p.screenshot({ path: path.join(dir, String(i).padStart(3, '0') + '.png') }); }
  await b.close();
  const rows = Math.ceil(ts.length / +cols);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1', '-i', path.join(dir, '%03d.png'), '-vf', `scale=405:720,tile=${cols}x${rows}`, '-frames:v', '1', out]);
  console.log('sheet', out, ts.join(' '));
})();
