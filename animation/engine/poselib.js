// Pulls approved poses out of the pose sheets (characters/<c>/<c>_poses*.svg) so scenes use exactly the approved art.
// Every character gets its own id prefix and a CSS scope class, so several characters can live in one HTML page.
//   const egg = character('e', 'characters/egg/egg_poses_ep01.svg')
//   egg.defs                      -> hidden <svg> with the prefixed defs + scoped styles (put once in the page)
//   egg.pose('characters/egg/egg_poses_ep01.svg', 3)  -> pose markup (origin = ground point), shadow removed
//   egg.wrap(markup)              -> <g class="K_e">markup</g> with ids prefixed (use for poses built in code)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..');

const prefixer = pre => s => s
  .replace(/\bid="([^"]+)"/g, `id="${pre}_$1"`)
  .replace(/href="#([^"]+)"/g, `href="#${pre}_$1"`)
  .replace(/url\(#([^)]+)\)/g, `url(#${pre}_$1)`);
const scopeCss = (css, cls) => css.replace(/([^{}]+)\{/g, (m, sel) => sel.split(',').map(x => `.${cls} ${x.trim()}`).join(',') + '{');

const cache = {};
function sheet(file) {
  if (cache[file]) return cache[file];
  const src = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const open = src.indexOf('>', src.indexOf('<svg')) + 1, cut = src.indexOf('<rect width="');
  const head = src.slice(open, cut);
  const poses = [], re = /<g transform="translate\(([\d.]+),(\d+)\) scale\(([\d.]+)\)" filter="url\(#wob\)">/g;
  let m;
  while ((m = re.exec(src))) {
    const start = m.index + m[0].length, tag = /<(\/?)g[\s>]/g;
    tag.lastIndex = start;
    let depth = 1, t, end = -1;
    while ((t = tag.exec(src))) { depth += t[1] ? -1 : 1; if (!depth) { end = t.index; break; } }
    poses.push(src.slice(start, end).replace(/^\s*<ellipse cx="0" cy="2" rx="70" ry="5" fill="#7A4A2A" opacity="0.22"\/>/, ''));
  }
  const labels = [...src.matchAll(/class="lbl"[^>]*>([^<]*)</g)].map(x => x[1]);
  return (cache[file] = { head, poses, labels });
}

// scenery that only explains the pose on the sheet
const BED = '<rect x="-150" y="-6" width="300" height="20" rx="8" fill="#C9B8E8" class="o"/><path d="M-148,-6 Q-150,-40 -120,-38 Q-92,-36 -94,-6Z" fill="#FFFFFF" class="o"/>';
const strip = s => s.replace(/<g class="ctx">[\s\S]*?<!--\/ctx-->/g, '').split(BED).join('');

function character(pre, defsFile) {
  const cls = 'K_' + pre, px = prefixer(pre), { head } = sheet(defsFile);
  let css = '';
  const rest = head.replace(/<style>([\s\S]*?)<\/style>/g, (m, c) => { css += c.replace(/\.(ttl|lbl)\{[^}]*\}/g, ''); return ''; });
  return {
    pre, cls,
    defs: `<svg width="0" height="0" style="position:absolute">${px(rest)}<style>${scopeCss(css, cls)}</style></svg>`,
    pose: (file, i, fix = s => s) => `<g class="${cls}">${px(fix(strip(sheet(file).poses[i])))}</g>`,
    label: (file, i) => sheet(file).labels[i],
    wrap: s => `<g class="${cls}">${px(s)}</g>`,
    id: s => `${pre}_${s}`,
  };
}

module.exports = { character, sheet, prefixer, BED };
