// Builds a page: font + character defs + rig + art + timeline + envelopes + scene file.
// Usage: node build.js [scene.js]  -> ep02v2.html (or <scene>.html)
const fs = require('fs'), path = require('path');
const { character } = require(path.join(__dirname, '..', '..', 'engine', 'poselib.js'));
const sceneFile = process.argv[2] || 'scene.js';
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const C = 'characters/';
const defs = [['e', 'egg/egg_poses.svg'], ['f', 'falafel/falafel_poses.svg'], ['i', 'ice/ice_poses.svg'], ['s', 'spray/spray_poses.svg'], ['c', 'cactus/cactus_poses.svg']]
  .map(([p, f]) => inlineCss(character(p, C + f).defs)).join('\n');
// write each class's CSS directly onto the shapes (CSS does not reach nested <use> copies reliably)
function inlineCss(d) {
  const rules = {};
  const css = (d.match(/<style>([\s\S]*?)<\/style>/g) || []).join('');
  css.replace(/\.K_[a-z]+ \.([A-Za-z0-9_-]+)\s*\{([^}]*)\}/g, (m, c, decl) => { rules[c] = (rules[c] || '') + decl.trim().replace(/;?$/, ';'); return m; });
  return d.replace(/class="([^"]+)"/g, (m, cl) => { const st = cl.split(/\s+/).map(c => rules[c] || '').join(''); return st ? m + ' style="' + st + '"' : m; });
}
const out = sceneFile === 'scene.js' ? 'ep02v2.html' : sceneFile.replace(/\.js$/, '.html');
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${rd('../gs_font.css')}
html,body{margin:0;background:#000;overflow:hidden}svg#v{display:block}</style></head><body>
${defs}
<svg id="v" width="1920" height="1080" viewBox="0 0 1920 1080"></svg>
<script>${rd('../art.js')}
${rd('rig.js')}
${rd('timeline.js')}
const ENV=${rd('env.json')};
${rd('assets.js')}
${rd(sceneFile)}
${sceneFile === 'scene.js' ? rd('scene_rest.js') : ''}
if(!location.search.includes('render')){const t0=performance.now();(function f(){render(((performance.now()-t0)/1000)%DUR);requestAnimationFrame(f)})()}
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, out), html);
console.log('built', out);
