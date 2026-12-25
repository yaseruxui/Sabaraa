// Episode 04 sound effects on the scene beats (same moments the sc_*.js files animate). [kind, time]
const { CLIPS, CI } = require('./timeline.js');
const AT = id => CLIPS[CI[id]].at, END = id => { const c = CLIPS[CI[id]]; return c.at + c.b - c.a; };
const at = (id, f) => AT(id) + (END(id) - AT(id)) * f;
const stamp = a => [['whoosh', a - 0.05], ['thud', a + 0.5]];   // STAMPINSET(a): page slides in, stamp lands at a+0.45..0.75
const SFX = [
  // hook: scoreboard ticks (dad 4, you 0), referee runs in, red card, cactus grabs and flips it, the strike
  ['pop', 0.6], ['pop', 1.0], ['pop', 1.4], ['pop', 1.8],
  ['whoosh', 2.15], ['ring', 2.65], ['whoosh', 3.25], ['pop', 3.55], ['crack', 3.65],
  ['whoosh', AT('i1') + 0.35],                                   // the catalog opens
  ['thud', END('i2') + 0.15 + 0.35],                             // title card
  ['whoosh', AT('s1') - 0.65], ...stamp(at('s5', 0.55)),
  ['whoosh', AT('w1') - 0.65], ['ding', AT('w2') + 1.6], ...stamp(END('w4') - 0.9),
  ['whoosh', AT('a1') - 0.65], ['crack', AT('a3') + 1.0], ...stamp(at('a5', 0.7)),
  ['whoosh', AT('m1') - 0.65], ['pop', AT('m3') + 0.3], ...stamp(at('m4', 0.6)),
  ['pop', AT('t2') - 0.1], ['pop', AT('t2') + 0.6], ['pop', AT('t2') + 1.3],   // «متأخر» tags
  ['whoosh', AT('t4') - 0.2], ['ding', AT('t6') - 0.1],
  ['pop', AT('k1')], ['pop', AT('k2')], ['pop', AT('k3')], ['pop', AT('k4')],
  ['ring', AT('n4') - 0.3], ['ring', AT('n4') + 0.15], ['thud', AT('n5') - 0.1],
];
module.exports = { SFX };
