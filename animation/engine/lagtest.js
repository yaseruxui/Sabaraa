const puppeteer = require('puppeteer-core'), path = require('path');
const fs=require('fs');const exe=fs.readFileSync('render.js','utf8').match(/executablePath:\s*([^,\n]+)/);
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--allow-file-access-from-files'] });
  const p = await b.newPage(); await p.setViewport({ width: 1920, height: 1080 });
  await p.goto('file:///' + path.resolve(process.argv[2]).replace(/\\/g, '/') + '?render=1');
  for (const f of [970, 976, 978, 982]) {
    await p.evaluate(t => window.render(t), f / 30);
    await p.screenshot({ path: `C:/Users/yasse/AppData/Local/Temp/claude/s/501326997254/scratchpad/a${f}.jpg`, type: 'jpeg', optimizeForSpeed: true });
    await p.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    await p.screenshot({ path: `C:/Users/yasse/AppData/Local/Temp/claude/s/501326997254/scratchpad/b${f}.jpg`, type: 'jpeg', optimizeForSpeed: true });
  }
  await b.close();
})();
