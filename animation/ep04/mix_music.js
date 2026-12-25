// Adds licensed music (Mixkit Stock Music Free License, no credit needed) under ep04_audio.wav -> ep04_final_audio.wav at -14 LUFS.
// Hook: epic drums (quieter and ducked under the voice since Dec 25 feedback) until the dry «وأنا كمان» line cuts it; then a light jazz bed ducked under the voice; louder on the end card.
const path = require('path'), { execFileSync } = require('child_process');
const T = require('./timeline.js'), M = f => path.join(__dirname, '..', '..', 'music', f);
const cut = T.CLIPS.find(c => c.id === 'h3').at, bedIn = 5.5, last = T.CLIPS[T.CLIPS.length - 1], endIn = last.at + (last.b - last.a) + 0.2, D = T.DUR;
const fc = [
  `[1]atrim=start=8:duration=${cut + 0.1},asetpts=N/SR/TB,volume=0.3,afade=t=in:d=0.05,afade=t=out:st=${cut - 0.08}:d=0.12,aresample=48000,aformat=channel_layouts=stereo[epic]`,
  `[2]atrim=start=1.2:duration=${D - bedIn},asetpts=N/SR/TB,aresample=48000,aformat=channel_layouts=stereo,volume='if(lt(t,${endIn - bedIn}),0.28,0.28+min(1,(t-${endIn - bedIn}))*0.25)':eval=frame,afade=t=in:d=1.2,afade=t=out:st=${D - bedIn - 2.5}:d=2.5,adelay=${bedIn * 1000}|${bedIn * 1000}[bed]`,
  `[0]asplit=3[v][sc][sc2]`,
  `[epic][sc2]sidechaincompress=threshold=0.03:ratio=5:attack=10:release=250[epicd]`,
  `[bed][sc]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=350[bedd]`,
  `[v][epicd][bedd]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=11[out]`,
];
execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', '-i', path.join(__dirname, 'ep04_audio.wav'), '-i', M('mixkit-epical-drums-01-676.mp3'), '-stream_loop', '1', '-i', M('mixkit-minimalist-jazz-651.mp3'),
  '-filter_complex', fc.join(';'), '-map', '[out]', '-ar', '48000', '-ac', '2', '-t', String(D), path.join(__dirname, 'ep04_final_audio.wav')]);
console.log('music mixed: epic 0-' + cut.toFixed(2) + 's, bed from ' + bedIn + 's, end card from ' + endIn.toFixed(1) + 's');
