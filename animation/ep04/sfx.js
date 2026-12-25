// Sound effects placed on the scene beats (same moments scene.js animates). [kind, time]
const { CLIPS, CI } = require('./timeline.js');
const AT = id => CLIPS[CI[id]].at, END = id => { const c = CLIPS[CI[id]]; return c.at + c.b - c.a; };
const at = (id, f) => AT(id) + (END(id) - AT(id)) * f;
const SFX = [
  ['ring', 0.0], ['thud', 0.55], ['whoosh', 0.95], ['whoosh', AT('h2')],
  ['pop', AT('i3') + 0.1], ['pop', AT('i3') + 0.45], ['pop', AT('i3') + 1.15],
  ['thud', END('i4') + 0.25 + 0.95],                       // title stamp «مؤجَّل»
  ['whoosh', AT('p1') - 0.4], ['pop', at('p4', 0.35)], ['pop', at('p4', 0.55)],
  ['whoosh', AT('p5') - 0.2], ['whoosh', AT('p6') - 0.2], ['whoosh', AT('p7') - 0.2], ['whoosh', AT('p8') - 0.2],
  ['whoosh', AT('e1') - 0.4], ['crack', AT('e4') + 0.2], ['ding', at('e6', 0.75)],
  ['pop', AT('c1') - 0.2], ['thud', at('c4', 0.62)], ['ding', AT('c5') + 1.0],
  ['whoosh', AT('f1') - 0.4], ['thud', END('f1') - 0.4], ['pop', END('f1') + 0.5],
  ['ding', AT('l1') + 0.1], ['thud', at('d2', 0.5)], ['crack', AT('r1')],
  ['pop', at('k1', 0.55)], ['ding', at('k2', 0.55)], ['ding', at('k3', 0.63)], ['ding', END('n5') + 0.1], ['ding', END('n5') + 0.5],
];
module.exports = { SFX };
