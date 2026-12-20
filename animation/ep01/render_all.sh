#!/bin/bash
# Final render of episode 01: wipe frames, render every section at 30 fps, mux each with its audio, join, add background music.
cd "$(dirname "$0")"; set -e
FPS=30; SECS="opening sec1 sec2 sec3 sec4 sec5 sec6 sec7"; rm -f list.txt
for s in $SECS; do
  rm -rf $s/frames; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $s/${s}_audio.wav)
  node ../engine/render.js $s/$s.html $s/frames $FPS $D 6
  ffmpeg -hide_banner -loglevel error -y -framerate $FPS -i $s/frames/f%05d.jpg -i $s/${s}_audio.wav -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -ac 2 -shortest $s/${s}_final.mp4
  echo "file '$s/${s}_final.mp4'" >> list.txt; echo "done $s"
done
ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i list.txt -c copy ep01_final.mp4
rm -f list.txt; echo ALL DONE
