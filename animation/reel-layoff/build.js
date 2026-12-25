// Reel page: font + character defs + ep03 props + art kit + ep03 rig + ep03 kit + lines/timeline + scene.
// Usage: node build.js  -> reel.html (1080x1920). Render on the laptop: node ../engine/render_v.js reel.html frames 30 <DUR> 4
// Stills / frames in the cloud without Chrome: node stills.js (uses @resvg/resvg-js)
const fs = require('fs'), path = require('path');
const { character } = require(path.join(__dirname, '..', 'engine', 'poselib.js'));
const { props } = require('../ep03/props.js');
const rd = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const C = 'characters/';
function inlineCss(d) {
  const rules = {};
  const css = (d.match(/<style>([\s\S]*?)<\/style>/g) || []).join('');
  css.replace(/\.K_[a-z]+ \.([A-Za-z0-9_-]+)\s*\{([^}]*)\}/g, (m, c, decl) => { rules[c] = (rules[c] || '') + decl.trim().replace(/;?$/, ';'); return m; });
  return d.replace(/class="([^"]+)"/g, (m, cl) => { const st = cl.split(/\s+/).map(c => rules[c] || '').join(''); return st ? m + ' style="' + st + '"' : m; });
}
const defs = [['e', 'egg/egg_poses.svg'], ['f', 'falafel/falafel_poses.svg'], ['i', 'ice/ice_poses.svg'], ['s', 'spray/spray_poses.svg'], ['c', 'cactus/cactus_poses.svg']]
  .map(([p, f]) => inlineCss(character(p, C + f).defs)).join('\n');
const voiceTimes = path.join(__dirname, '..', '..', 'voices', 'reel-layoff', 'narr_times.json');
const envFile = path.join(__dirname, 'env.json');
const script = `${rd('../ep02/art.js')}
${rd('../ep03/rig.js')}
${rd('lines.js')}
${fs.existsSync(voiceTimes) ? 'const NARR_TIMES=' + fs.readFileSync(voiceTimes, 'utf8') + ';' : ''}
${rd('timeline.js')}
const ENV=${fs.existsSync(envFile) ? fs.readFileSync(envFile, 'utf8') : '{}'};
${rd('../ep02/v2/assets.js')}
${rd('../ep03/kit.js')}
${rd('scene.js')}`;
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${rd('../ep02/gs_font.css')}
html,body{margin:0;background:#000;overflow:hidden}svg#v{display:block}</style></head><body>
${defs}
${props()}
<svg id="v" width="1080" height="1920" viewBox="0 0 1080 1920"></svg>
<script>${script}
if(!location.search.includes('render')){const t0=performance.now();(function f(){render(((performance.now()-t0)/1000)%DUR);requestAnimationFrame(f)})()}
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'reel.html'), html);
module.exports = { defs, propsDefs: props(), script };
if (require.main === module) console.log('built reel.html', (html.length / 1e6).toFixed(1) + 'MB');
