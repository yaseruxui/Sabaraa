// Episode 03 page: font + character defs + ep03 props + art kit + rig + lines/timeline + mouth envelopes + scenes.
// Usage: node build.js            -> ep03.html
//        node build.js test.js     -> test.html (a scene file of its own)
const fs = require('fs'), path = require('path');
const { character } = require(path.join(__dirname, '..', 'engine', 'poselib.js'));
const { props } = require('./props.js');
const sceneFile = process.argv[2] || 'scene.js';
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const C = 'characters/';
const defs = [['e', 'egg/egg_poses.svg'], ['f', 'falafel/falafel_poses.svg'], ['i', 'ice/ice_poses.svg'], ['s', 'spray/spray_poses.svg'], ['c', 'cactus/cactus_poses.svg']]
  .map(([p, f]) => inlineCss(character(p, C + f).defs)).join('\n');
function inlineCss(d) { // CSS does not reach nested <use> copies reliably: write each class's rules onto the shapes
  const rules = {};
  const css = (d.match(/<style>([\s\S]*?)<\/style>/g) || []).join('');
  css.replace(/\.K_[a-z]+ \.([A-Za-z0-9_-]+)\s*\{([^}]*)\}/g, (m, c, decl) => { rules[c] = (rules[c] || '') + decl.trim().replace(/;?$/, ';'); return m; });
  return d.replace(/class="([^"]+)"/g, (m, cl) => { const st = cl.split(/\s+/).map(c => rules[c] || '').join(''); return st ? m + ' style="' + st + '"' : m; });
}
// mouth envelope: env.json from audio.js once the voice exists, otherwise a made-up one from the timeline (make_env.js)
const envFile = fs.existsSync(path.join(__dirname, 'env.json')) ? 'env.json' : null;
const out = sceneFile === 'scene.js' ? 'ep03.html' : sceneFile.replace(/\.js$/, '.html');
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${rd('../ep02/gs_font.css')}
html,body{margin:0;background:#000;overflow:hidden}svg#v{display:block}</style></head><body>
${defs}
${props()}
<svg id="v" width="1920" height="1080" viewBox="0 0 1920 1080"></svg>
<script>${rd('../ep02/art.js')}
${rd('rig.js')}
${rd('lines.js')}
${fs.existsSync(path.join(__dirname, '..', '..', 'voices', 'ep03', 'narr_times.json')) ? 'const NARR_TIMES=' + fs.readFileSync(path.join(__dirname, '..', '..', 'voices', 'ep03', 'narr_times.json'), 'utf8') + ';' : ''}
${rd('timeline.js')}
const ENV=${envFile ? rd(envFile) : '{}'};
${rd('../ep02/v2/assets.js')}
${rd('kit.js')}
${sceneFile === 'scene.js' ? fs.readdirSync(__dirname).filter(f => /^sc_.*\.js$/.test(f)).sort().map(rd).join('\n') : ''}
${rd(sceneFile)}
if(!location.search.includes('render')){const t0=performance.now();(function f(){render(((performance.now()-t0)/1000)%DUR);requestAnimationFrame(f)})()}
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, out), html);
console.log('built', out, (html.length / 1e6).toFixed(1) + 'MB');
