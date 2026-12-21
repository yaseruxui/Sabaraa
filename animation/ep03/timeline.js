// Episode 03 timing. Two modes:
//  1) no voice yet: every line gets an estimated length (words ≈ 0.36s, «...» ≈ 0.45s, comma/full stop ≈ 0.15s)
//  2) after recording: voices/ep03/narr_times.json = {"h1":[a,b], ...} (seconds inside narr.wav) -> real lengths.
// CLIPS: {id, scene, who:'narr', src, a, b, at}. SCENES: [start, scene]. AT(id)/END(id) in scene.js.
const NARR = 'narr.wav';
const LN = (typeof LINES !== 'undefined') ? LINES : require('./lines.js').LINES;
let TIMES = (typeof NARR_TIMES !== 'undefined') ? NARR_TIMES : null;
if (!TIMES && typeof require !== 'undefined') { try { TIMES = require('../../voices/ep03/narr_times.json'); } catch (e) { TIMES = null; } }
const est = txt => {
  const w = txt.replace(/[.،,:؟?!]/g, ' ').split(/\s+/).filter(Boolean).length;
  return +(w * 0.36 + (txt.match(/\.\.\./g) || []).length * 0.45 + (txt.match(/[،,:.؟?!]/g) || []).length * 0.12).toFixed(2);
};
let tt = 0, fileT = 0;
const CLIPS = [], SCENES = [];
for (const [id, scene, text, gap, e] of LN) {
  tt += gap;
  if (!SCENES.length || SCENES[SCENES.length - 1][1] !== scene) SCENES.push([Math.max(0, +(tt - Math.min(gap, 0.6)).toFixed(2)), scene]);
  let a, b;
  if (TIMES && TIMES[id]) { a = Math.max(0, TIMES[id][0] - 0.05); b = TIMES[id][1] + 0.08; }
  else { a = fileT; b = a + (e || est(text)); fileT = b + 0.5; }
  CLIPS.push({ id, scene, who: 'narr', src: NARR, a, b, at: +tt.toFixed(2), text });
  tt += b - a;
}
SCENES[0][0] = 0;
const DUR = +(tt + 8).toFixed(2); // end card after the last line
const CI = {}; CLIPS.forEach((c, i) => CI[c.id] = i);
// sound effects: [kind, time]. Times come from the scene beats (see scene.js BEATS) and are filled by audio.js.
if (typeof module !== 'undefined') module.exports = { CLIPS, SCENES, DUR, CI, est };
