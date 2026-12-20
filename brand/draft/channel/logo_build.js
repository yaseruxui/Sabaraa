// Channel profile logo 800x800 (YouTube shows it as a circle, as small as 98 px). Two options: A = cactus only, B = cactus + name.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..', '..', '..');
const { character } = require(path.join(ROOT, 'animation', 'engine', 'poselib.js'));
const F = 'characters/cactus/cactus_poses.svg', C = character('c', F);
const font = fs.readFileSync(path.join(ROOT, 'brand', 'fonts', 'Graphic_School_Regular.ttf')).toString('base64');
const ar = s => `&#x202B;${s}&#x202C;`;
const bg = `<circle cx="400" cy="400" r="400" fill="#6FB25C"/><circle cx="400" cy="400" r="340" fill="#8CCB73"/>
  <g fill="#ffffff2a">${[[170,200,30],[640,230,22],[600,610,34],[180,600,20],[420,120,16]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
const A = `${bg}<clipPath id="ca"><circle cx="400" cy="400" r="400"/></clipPath><g clip-path="url(#ca)"><g transform="translate(400,1000) scale(3.2)" filter="url(#c_wob)">${C.pose(F, 3)}</g></g>`;
const B = `${bg}<clipPath id="cb"><circle cx="400" cy="400" r="400"/></clipPath><g clip-path="url(#cb)"><g transform="translate(400,1480) scale(5.1)" filter="url(#c_wob)">${C.pose(F, 3)}</g></g>`;
const page = (svg) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{font-family:GS;src:url(data:font/ttf;base64,${font})}html,body{margin:0;background:transparent}</style></head><body>${C.defs}<svg width="800" height="800" viewBox="0 0 800 800" style="display:block">${svg}</svg></body></html>`;
fs.writeFileSync(path.join(__dirname, 'logo_A.html'), page(A)); fs.writeFileSync(path.join(__dirname, 'logo_B.html'), page(B));
console.log('ok');
