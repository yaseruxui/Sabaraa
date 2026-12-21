// Pulls every <g id="p_..."> out of props/ep03/*.svg and turns it into a <defs> entry for the page:
// centre at (0,0), no wobble filter (the v2 look is clean), classes written onto the shapes, Arabic text in the channel font.
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, '..', '..', 'props', 'ep03');
const CLS = {
  o: 'stroke="#2A1810" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',
  l: 'fill="none" stroke="#2A1810" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"',
  t: 'fill="none" stroke="#2A1810" stroke-width="1.8" stroke-linecap="round" opacity=".35"',
  s: 'fill="#2A1810" opacity=".16"',
};
function grab(src, at) { // balanced <g>...</g> from index at
  const re = /<g\b|<\/g>/g; re.lastIndex = at; let d = 0, m;
  while ((m = re.exec(src))) { d += m[0] === '</g>' ? -1 : 1; if (!d) return src.slice(at, m.index + 4); }
  throw new Error('unbalanced at ' + at);
}
function props() {
  let out = '';
  for (const f of fs.readdirSync(DIR).filter(f => /^ep03_props_.*\.svg$/.test(f)).sort()) {
    const src = fs.readFileSync(path.join(DIR, f), 'utf8');
    const re = /<g id="(p_[a-z0-9_]+)"[^>]*>/g; let m;
    while ((m = re.exec(src))) {
      let g = grab(src, m.index);
      g = g.replace(/^<g id="[^"]+"[^>]*>/, '').replace(/<\/g>$/, '');
      g = g.replace(/ filter="url\(#wob\)"/g, '');
      // class -> attributes (explicit attributes written later win in SVG? no: first wins in XML duplicates -> keep element's own fill)
      g = g.replace(/<(\w+)([^>]*?) class="([a-z ]+)"([^>]*?)(\/?)>/g, (all, tag, a1, cls, a2, sl) => {
        let attrs = a1 + a2;
        for (const c of cls.split(' ')) {
          const extra = (CLS[c] || '').split(/(?<=") /).filter(kv => kv && !new RegExp('\\s' + kv.split('=')[0] + '=').test(' ' + attrs));
          if (extra.length) attrs += ' ' + extra.join(' ');
        }
        return `<${tag}${attrs}${sl}>`;
      });
      g = g.replace(/font-family:Segoe UI,Tahoma,sans-serif/g, 'font-family:GS');
      out += `<g id="${m[1]}">${g}</g>\n`;
    }
  }
  return `<svg width="0" height="0" style="position:absolute"><defs>\n${out}</defs></svg>`;
}
module.exports = { props };
if (require.main === module) { const s = props(); console.log((s.match(/<g id="p_/g) || []).length, 'props,', s.length, 'chars'); }
