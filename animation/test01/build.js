// Builds test01.html: 10s lip-sync test (cactus on couch at night).
// Usage: node build.js
const fs = require('fs');
const path = require('path');
const here = __dirname;
const FPS = 24, DUR = 10, N = FPS * DUR;

// ---- 1. loudness -> mouth timeline ----
const db = fs.readFileSync(path.join(here, 'rms.txt'), 'utf8')
  .split('\n').filter(l => l.includes('RMS_level'))
  .map(l => { const v = parseFloat(l.split('=')[1]); return isFinite(v) ? v : -100; });
while (db.length < N) db.push(-100);

// mouth ids: rest, A, E, O, U, M, F, L, S
function pick(d, prev, i) {
  if (d < -38) return 'rest';
  if (d < -28) return (i % 3 === 0) ? 'M' : 'S';
  if (d < -19) return ['E', 'S', 'L', 'U'][i % 4];
  if (d < -12) return ['E', 'O', 'A', 'F'][i % 4];
  return ['A', 'A', 'O', 'E'][i % 4];
}
let mouths = [], prev = 'rest', hold = 0;
for (let i = 0; i < N; i++) {
  // smooth: look at max of current & next frame so mouth opens on time
  const d = Math.max(db[i], db[i + 1] ?? -100);
  let m = pick(d, prev, Math.floor(i / 2));
  if (hold > 0 && m !== 'rest') { m = prev; hold--; } else if (m !== prev) hold = 1;
  mouths.push(m); prev = m;
}

// ---- 2. assemble HTML ----
const defs = fs.readFileSync(path.join(here, 'cactus_defs.part'), 'utf8');
const bgPath = 'data:image/svg+xml;base64,' + fs.readFileSync(path.join(here, '../../locations/loc_living_room.svg')).toString('base64');
const auPath = 'data:audio/wav;base64,' + fs.readFileSync(path.join(here, 'test_audio.wav')).toString('base64');

const MOUTHS = {
  rest: `<path d="M-6,-159 Q0,-156 6,-159" fill="none" stroke-width="1.9"/>`,
  A: `<path d="M-9,-164 Q0,-166 9,-164 Q9,-149 0,-148 Q-9,-149 -9,-164Z" fill="#7E2430" stroke-width="1.6"/><path d="M-7.5,-164.5 H7.5 V-162 Q0,-161 -7.5,-162Z" fill="#fff" stroke="none"/><path d="M-5,-151 Q0,-155 5,-151 Q0,-148.5 -5,-151Z" fill="#E8706A" stroke="none"/>`,
  E: `<path d="M-11,-162 Q0,-165 11,-162 Q9,-153 0,-152 Q-9,-153 -11,-162Z" fill="#7E2430" stroke-width="1.6"/><path d="M-9,-162.5 Q0,-164.5 9,-162.5 L8.5,-159.5 Q0,-161 -8.5,-159.5Z" fill="#fff" stroke="none"/><path d="M-7,-154 Q0,-155.5 7,-154 L6.5,-155.8 Q0,-157 -6.5,-155.8Z" fill="#fff" stroke="none"/>`,
  O: `<ellipse cx="0" cy="-157" rx="5.5" ry="7" fill="#7E2430" stroke-width="1.6"/><path d="M-3,-152 Q0,-154.5 3,-152 Q0,-150.5 -3,-152Z" fill="#E8706A" stroke="none"/>`,
  U: `<ellipse cx="0" cy="-157" rx="4.2" ry="4" fill="#D9703F" stroke-width="1.8"/><ellipse cx="0" cy="-157" rx="1.8" ry="1.7" fill="#7E2430" stroke="none"/>`,
  M: `<path d="M-7,-158 Q0,-155.5 7,-158" fill="none" stroke-width="2.4"/><path d="M-7,-158 l-1.5,-1 M7,-158 l1.5,-1" stroke-width="1.2"/>`,
  F: `<path d="M-8,-161 Q0,-163 8,-161 Q7,-154 0,-153.5 Q-7,-154 -8,-161Z" fill="#7E2430" stroke-width="1.6"/><path d="M-6.5,-161.5 H6.5 V-157.5 Q0,-156.5 -6.5,-157.5Z" fill="#fff" stroke-width="0.9"/><path d="M-7,-156.5 Q0,-154 7,-156.5" fill="none" stroke="#C44C5A" stroke-width="2"/>`,
  L: `<path d="M-8,-163 Q0,-165 8,-163 Q8,-150 0,-149.5 Q-8,-150 -8,-163Z" fill="#7E2430" stroke-width="1.6"/><path d="M-6.5,-163.5 H6.5 V-161 Q0,-160 -6.5,-161Z" fill="#fff" stroke="none"/><path d="M-3.5,-151 Q-4,-158 0,-160.5 Q4,-158 3.5,-151Z" fill="#E8706A" stroke-width="1"/>`,
  S: `<path d="M-10,-161 Q0,-163.5 10,-161 Q8,-153.5 0,-153 Q-8,-153.5 -10,-161Z" fill="#fff" stroke-width="1.6"/><path d="M-9,-157.3 Q0,-158.5 9,-157.3" fill="none" stroke-width="1"/><path d="M-4,-161.8 V-153.5 M4,-161.8 V-153.5" stroke-width="0.8"/>`,
};
const mouthSvg = Object.entries(MOUTHS)
  .map(([k, v]) => `<g id="m_${k}" class="mouth" style="display:none">${v}</g>`).join('\n');

const html = `<!DOCTYPE html>
<html lang="ar"><head><meta charset="utf-8"><title>صبّارة | تجربة تحريك 01</title>
<style>
  html,body{margin:0;height:100%;background:#000;overflow:hidden}
  #wrap{position:absolute;left:50%;top:50%;width:1920px;height:1080px;transform-origin:0 0;overflow:hidden}
  #cam{position:absolute;inset:0;transform-origin:0 0}
  #bg{position:absolute;inset:0;width:1920px;height:1080px}
  #night{position:absolute;inset:0;background:radial-gradient(ellipse 520px 420px at var(--gx) var(--gy),rgba(90,150,255,.0),rgba(8,12,40,.78) 70%);mix-blend-mode:multiply;pointer-events:none}
  #tint{position:absolute;inset:0;background:#0b1440;opacity:.35;mix-blend-mode:color;pointer-events:none}
  svg{position:absolute;inset:0}
  #play{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);font:700 34px Segoe UI,Tahoma;padding:22px 46px;border:0;border-radius:40px;background:#6FB25C;color:#2A1810;cursor:pointer;z-index:9}
  #black{position:absolute;inset:0;background:#000;pointer-events:none}
</style></head><body>
<div id="wrap"><div id="cam">
  <img id="bg" src="${bgPath}">
  <div id="tint"></div><div id="night"></div>
  <svg viewBox="0 0 1920 1080" width="1920" height="1080">
    ${defs}
    <defs><radialGradient id="glow"><stop offset="0" stop-color="#9CC8FF" stop-opacity=".75"/><stop offset="1" stop-color="#9CC8FF" stop-opacity="0"/></radialGradient></defs>
    <!-- clock overlay: 12:00 -->
    <g id="clockHands" stroke="#2A1810" stroke-linecap="round"><circle cx="900" cy="200" r="40" fill="#FFF3DC" stroke="none"/><g font-family="Segoe UI,Tahoma,sans-serif" font-weight="800" font-size="11" fill="#2A1810" text-anchor="middle" stroke="none"><text x="915.5" y="177.1">1</text><text x="926.8" y="188.5">2</text><text x="931.0" y="204.0">3</text><text x="926.8" y="219.5">4</text><text x="915.5" y="230.8">5</text><text x="900.0" y="235.0">6</text><text x="884.5" y="230.8">7</text><text x="873.2" y="219.5">8</text><text x="869.0" y="204.0">9</text><text x="873.2" y="188.5">10</text><text x="884.5" y="177.1">11</text></g><path id="hH" d="M900,200 V184" stroke-width="6"/><path id="hM" d="M900,200 V176" stroke-width="4"/><circle cx="900" cy="200" r="5" fill="#2A1810"/><text x="900" y="173" font-family="Segoe UI,Tahoma,sans-serif" font-weight="800" font-size="11" fill="#2A1810" text-anchor="middle" stroke="none">12</text></g>
    <g id="actor" stroke-linecap="round" stroke-linejoin="round" stroke="#2A1810">
      <ellipse cx="0" cy="2" rx="52" ry="7" fill="#000" opacity=".28" stroke="none"/>
      <g id="body" filter="url(#wob)">
        <g transform="translate(0,62)"><use href="#torsoG"/></g>
        <path class="lo" d="M-6,-14 Q-44,-24 -38,-6 Q-32,2 -2,-3"/><path class="li" d="M-6,-14 Q-44,-24 -38,-6 Q-32,2 -2,-3"/>
        <path class="lo" d="M6,-14 Q44,-24 38,-6 Q32,2 2,-5"/><path class="li" d="M6,-14 Q44,-24 38,-6 Q32,2 2,-5"/>
        <use href="#shoeSide" transform="translate(4,-1) scale(0.85)"/><use href="#shoeSide" transform="translate(-4,-3) scale(-0.85,0.85)"/>
        <g transform="translate(0,62)">
          <use href="#neck"/><use href="#head"/>
          <use href="#eyes"/>
          <path d="M-17,-185 Q-11,-188 -5,-185 M5,-185 Q11,-188 17,-185" fill="none" stroke="#2A1810" stroke-width="1.8"/>
          <g id="lids" style="display:none" stroke="none"><ellipse cx="-10" cy="-174" rx="7.4" ry="8.2" fill="#D9703F"/><ellipse cx="10" cy="-174" rx="7.4" ry="8.2" fill="#D9703F"/><path d="M-16,-173 Q-10,-169 -4,-173 M4,-173 Q10,-169 16,-173" fill="none" stroke="#2A1810" stroke-width="1.8"/></g>
          ${mouthSvg}
          <!-- phone held in both hands -->
          <g transform="rotate(-6 0 -104)"><rect x="-11" y="-121" width="22" height="34" rx="3.5" fill="#222" stroke="#2A1810" stroke-width="1.6"/><rect x="-8.5" y="-117.5" width="17" height="26" rx="1.5" fill="#BFE0FF"/></g>
          <path class="ao" d="M-11,-130 Q-28,-112 -12,-100"/><path class="ai" d="M-11,-130 Q-28,-112 -12,-100"/><circle class="hd" cx="-11" cy="-99" r="5.2"/>
          <path class="ao" d="M11,-130 Q28,-112 12,-102"/><path class="ai" d="M11,-130 Q28,-112 12,-102"/><circle class="hd" cx="11" cy="-101" r="5.2"/>
        </g>
      </g>
      <circle id="glowC" cx="0" cy="-95" r="48" stroke="none" fill="url(#glow)" style="mix-blend-mode:screen"/>
    </g>
  </svg>
  <div id="black"></div>
</div></div>
<button id="play">▶ شغّل</button>
<audio id="au" src="${auPath}" preload="auto"></audio>
<script>
const FPS=${FPS}, N=${N};
const MOUTH=${JSON.stringify(mouths)};
const $=id=>document.getElementById(id);
const wrap=$('wrap'), cam=$('cam'), actor=$('actor');
function fit(){const s=Math.min(innerWidth/1920,innerHeight/1080);wrap.style.transform='scale('+s+') translate(-960px,-540px)';}
addEventListener('resize',fit);fit();
const BLINKS=[40,41,42,118,119,120,190,191,192];
const ease=t=>t<0?0:t>1?1:t*t*(3-2*t);
const smooth=t=>t<0?0:t>1?1:t*t*t*(t*(t*6-15)+10); // smootherstep: zero speed AND zero acceleration at both ends
let lastM=null;
function render(t){
  const f=Math.min(N-1,Math.floor(t*FPS));
  // fade in from black over first 0.6s, out at the end
  $('black').style.opacity = t<0.6 ? 1-ease(t/0.6) : t>9.6 ? ease((t-9.6)/0.4) : 0;
  // camera: slow push on the cactus, swing to clock at 6.0-7.6s ("الساعة اتناشر")
  const toClock = smooth((t-5.5)/1.05) * (1-smooth((t-7.5)/1.0));
  // "الساعة اتناشر": the hands run from 11:50 up to 12:00 once the camera has landed, then a small tick-bounce
  const sweep = smooth((t-6.35)/0.75), settle = t>7.1 ? 3*Math.exp(-(t-7.1)*9)*Math.sin((t-7.1)*30) : 0;
  const minA = -60 + 60*sweep + settle, hourA = -5 + 5*sweep;
  $('hM').setAttribute('transform','rotate('+minA.toFixed(2)+' 900 200)'); $('hH').setAttribute('transform','rotate('+hourA.toFixed(2)+' 900 200)');
  const z = 1.6 + 0.15*ease(t/10);
  const clampC=(x,y,k)=>[Math.max(960/k,Math.min(1920-960/k,x)), Math.max(540/k,Math.min(1080-540/k,y))];
  const zC = 2.5, [ax,ay] = clampC(410,520,z), [bx,by] = clampC(900,200,zC);
  const zz = z*Math.pow(zC/z,toClock) * (1 - 0.1*Math.sin(Math.PI*toClock)); // log-zoom + gentle pull-back in the middle
  let cx = ax + (bx-ax)*toClock, cy = ay + (by-ay)*toClock; [cx,cy] = clampC(cx,cy,zz);
  cam.style.transform = 'translate('+(960-cx*zz)+'px,'+(540-cy*zz)+'px) scale('+zz+')';
  // actor idle: breathing + tiny sway
  const br = 1 + 0.012*Math.sin(t*2.4), sw = 1.2*Math.sin(t*1.3);
  actor.setAttribute('transform','translate(410,688) rotate('+sw+') scale(2.4,'+(2.4*br)+')');
  // phone glow flicker
  const fl = .85 + .15*Math.sin(t*23)*Math.sin(t*7.3);
  $('glowC').setAttribute('opacity', fl);
  document.documentElement.style.setProperty('--gx', (410)+'px');
  document.documentElement.style.setProperty('--gy', (470)+'px');
  // blinks
  $('lids').style.display = BLINKS.includes(f) ? '' : 'none';
  // mouth
  const m = MOUTH[f];
  if(m!==lastM){ if(lastM) $('m_'+lastM).style.display='none'; $('m_'+m).style.display=''; lastM=m; }
}
const q=new URLSearchParams(location.search);
if(q.has('t')){ $('play').remove(); render(parseFloat(q.get('t'))); }
else {
  render(0);
  $('play').onclick=()=>{ $('play').style.display='none'; const au=$('au'); au.currentTime=0; au.play();
    (function loop(){ render(au.currentTime); if(!au.ended) requestAnimationFrame(loop); else { render(10); $('play').style.display=''; $('play').textContent='↻ أعد'; } })(); };
}
window.renderAt=render;
</script></body></html>`;
fs.writeFileSync(path.join(here, 'test01.html'), html);
console.log('frames', N, 'mouth changes', mouths.filter((m, i) => m !== mouths[i - 1]).length);
