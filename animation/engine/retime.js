// Retime a built section page onto the real narration (Gemini transcript of ep01_full_Veda.wav, 2026-12-18).
// The scene code stays on its original timeline ("old T"); the page gets a piecewise-linear map new T → old T,
// the narration is cut from the right place in the full file, and the old sound effects are time-stretched
// segment by segment (atempo, pitch kept) so every effect still lands on its shot.
// Usage (end of a section build.js): require('../../engine/retime.js')(here, 'sec3', cfg)
//   cfg = { narr: [fullStart, fullEnd], anchors: [[fullTime, oldT], ...], oldDur, tail, fx: ['sfx.wav', ...], fxVol: [...] }
//   anchor full times are snapped to the nearest speech onset (within 0.45 s).
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ff = args => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args]);
const ONSETS = fs.readFileSync(path.join(__dirname, 'full_onsets.txt'), 'utf8').trim().split(/\s+/).map(Number);
const snap = x => { let b = x; for (const o of ONSETS) if (Math.abs(o - x) < Math.abs(b - x) && Math.abs(o - x) < 0.45) b = o; return b; };

module.exports = function retime(here, name, cfg) {
  const V = path.join(here, '..', '..', '..', 'voices', 'ep01', cfg.voice || 'ep01_full_Veda.wav');
  const [n0, n1] = cfg.narr;
  // map points [newT, oldT]
  const pts = [[0, 0]];
  for (const [full, old] of cfg.anchors) {
    const nt = +(snap(full) - n0).toFixed(3);
    if (nt <= pts[pts.length - 1][0] + 0.05 || old <= pts[pts.length - 1][1]) throw new Error(name + ': anchor out of order at old ' + old);
    pts.push([nt, old]);
  }
  const DUR = +((n1 - n0) + cfg.tail).toFixed(2);
  if (cfg.oldDur > pts[pts.length - 1][1]) pts.push([DUR, cfg.oldDur]);
  // narration
  ff(['-i', V, '-af', `atrim=${n0}:${n1},asetpts=N/SR/TB,afade=t=in:d=0.04,afade=t=out:st=${(n1 - n0 - 0.15).toFixed(2)}:d=0.15,apad=whole_dur=${DUR}`, '-t', DUR, '-ar', 48000, '-ac', 1, path.join(here, 'narr_rt.wav')]);
  // effects on the old timeline, mixed, then stretched segment by segment
  const fxIn = cfg.fx || ['sfx.wav'], vol = cfg.fxVol || [0.9];
  const ins = fxIn.flatMap(f => ['-i', path.join(here, f)]);
  ff([...ins, '-filter_complex', fxIn.map((_, i) => `[${i}]aresample=48000,volume=${vol[i]}[f${i}]`).join(';') + ';' + fxIn.map((_, i) => `[f${i}]`).join('') + `amix=inputs=${fxIn.length}:normalize=0`, '-ac', 1, path.join(here, 'fx_old.wav')]);
  // each stretch of the old effects is moved (not stretched: stretching made stutters) to where its sentence starts now
  const segs = [];
  for (let i = 1; i < pts.length; i++) {
    const [na, oa] = pts[i - 1], [, ob] = pts[i], len = ob - oa;
    segs.push(`[0]atrim=${oa}:${ob},asetpts=N/SR/TB,afade=t=in:d=0.012,afade=t=out:st=${(len - 0.012).toFixed(4)}:d=0.012,adelay=${Math.round(na * 1000)}:all=1,apad=whole_dur=${DUR}[s${i}]`);
  }
  ff(['-i', path.join(here, 'fx_old.wav'), '-filter_complex', segs.join(';') + ';' + segs.map((_, i) => `[s${i + 1}]`).join('') + `amix=inputs=${segs.length}:normalize=0`, '-t', DUR, path.join(here, 'fx_rt.wav')]);
  const out = path.join(here, name + '_audio.wav');
  ff(['-i', path.join(here, 'narr_rt.wav'), '-i', path.join(here, 'fx_rt.wav'), '-filter_complex', '[0][1]amix=inputs=2:normalize=0,alimiter=limit=0.95', '-ar', 48000, '-ac', 2, '-t', DUR, out]);
  // page: new audio + time map in front of render()
  const page = path.join(here, name + '.html');
  let h = fs.readFileSync(page, 'utf8');
  h = h.replace(/(<audio id="au" src=")data:audio\/wav;base64,[^"]*"/, '$1data:audio/wav;base64,' + fs.readFileSync(out).toString('base64') + '"');
  const map = `const RT_PTS=${JSON.stringify(pts)}, RT_DUR=${DUR};\nfunction RT(t){const P=RT_PTS;if(t<=0)return 0;for(let i=1;i<P.length;i++)if(t<=P[i][0])return P[i-1][1]+(t-P[i-1][0])*(P[i][1]-P[i-1][1])/(P[i][0]-P[i-1][0]);return P[P.length-1][1]-0.001;}\n`;
  if (!/function render\(t\) \{/.test(h)) throw new Error(name + ': render() not found');
  h = h.replace('function render(t) {', map + 'function render(t) { t = RT(t);');
  h = h.replace('render(DUR - 0.01)', 'render(RT_DUR - 0.01)');
  fs.writeFileSync(page, h);
  for (const f of ['fx_old.wav', 'fx_rt.wav', 'narr_rt.wav']) fs.rmSync(path.join(here, f), { force: true });
  console.log('retimed', name, 'DUR', DUR, 'map', pts.map(p => p.map(x => x.toFixed(2)).join('→')).join(' '));
};
