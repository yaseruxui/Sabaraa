// Builds ep02.html (window.render(t)) from art.js + timeline.js + env.json + scene.js.  Usage: node build.js [scene.js]
const fs = require('fs'), path = require('path'), here = __dirname;
const rd = f => fs.readFileSync(path.join(here, f), 'utf8');
const sceneFile = process.argv[2] || 'scene.js';
const PZ = require('./poses.js').build();
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${rd('gs_font.css')}html,body{margin:0;background:#000;overflow:hidden}svg{display:block}</style></head><body>
${PZ.defs}
<svg id="v" width="1920" height="1080" viewBox="0 0 1920 1080"></svg>
<script>const POSES=${JSON.stringify(PZ.poses)};
${rd('art.js')}
${rd('timeline.js')}
const ENV=${rd('env.json')};
${rd(sceneFile)}
if(!location.search.includes('render')){const t0=performance.now();(function loop(){render(((performance.now()-t0)/1000)%DUR);requestAnimationFrame(loop)})()}
</script></body></html>`;
fs.writeFileSync(path.join(here, sceneFile.replace('.js', '.html').replace('scene', 'ep02')), html);
console.log('built', sceneFile);
