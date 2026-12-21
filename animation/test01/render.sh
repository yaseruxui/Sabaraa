#!/bin/bash
# render.sh WORKER NWORKERS
C="/c/Program Files/Google/Chrome/Application/chrome.exe"
D="D:/Yaser 2027/Youtube Videos/Stickman Videos/animation/test01"
w=$1; n=$2
for ((f=w; f<600; f+=n)); do
  t=$(awk "BEGIN{printf \"%.4f\", $f/60}")
  out=$(printf "%s/frames/f%04d.png" "$D" $f)
  [ -f "$out" ] && continue
  "$C" --headless=new --disable-gpu --hide-scrollbars --window-size=1920,1080 --user-data-dir="C:/Users/yasse/AppData/Local/Temp/claude/s/501326997254/scratchpad/chr$w" --screenshot="$out" "file:///D:/Yaser%202027/Youtube%20Videos/Stickman%20Videos/animation/test01/test01.html?t=$t" >/dev/null 2>&1
done
