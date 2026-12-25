// Timing. Before the voice exists every line gets an estimate from its words.
// After recording: voices/reel-layoff/narr_times.json = {"l1":[a,b], ...} (seconds inside narr.wav) gives the real lengths.
const LN = (typeof LINES !== 'undefined') ? LINES : require('./lines.js').LINES;
let TIMES = (typeof NARR_TIMES !== 'undefined') ? NARR_TIMES : null;
if (!TIMES && typeof require !== 'undefined') { try { TIMES = require('../../voices/reel-layoff/narr_times.json'); } catch (e) { TIMES = null; } }
const est = txt => {
  const w = txt.replace(/[.،,:؟?!]/g, ' ').split(/\s+/).filter(Boolean).length;
  return +(w * 0.4 + (txt.match(/\.\.\./g) || []).length * 0.4 + (txt.match(/[،,:.؟?!]/g) || []).length * 0.12).toFixed(2);
};
let tt = 0, fileT = 0;
const CLIPS = [], SCENES = [];
for (const [id, scene, text, gap, e] of LN) {
  tt += gap;
  SCENES.push([Math.max(0, +(tt - Math.min(gap, 0.25)).toFixed(2)), scene]);
  let a, b;
  if (TIMES && TIMES[id]) { a = Math.max(0, TIMES[id][0] - 0.05); b = TIMES[id][1] + 0.08; }
  else { a = fileT; b = a + (e || est(text)); fileT = b + 0.5; }
  CLIPS.push({ id, scene, who: 'narr', a, b, at: +tt.toFixed(2), text });
  tt += b - a;
}
SCENES[0][0] = 0;
const DUR = +(tt + 2.8).toFixed(2); // hold on the follow / subscribe buttons after the last line
const CI = {}; CLIPS.forEach((c, i) => CI[c.id] = i);
if (typeof module !== 'undefined') module.exports = { CLIPS, SCENES, DUR, CI, est };
