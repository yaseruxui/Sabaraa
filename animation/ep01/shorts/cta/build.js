// Shorts closing scene (vertical 1080x1920, 5.2 s): the cactus in the living room, pointing down, says
// "the full episode is on the channel… link in the pinned comment". Mouth follows the take's loudness.
const fs=require('fs'),path=require('path'),{spawnSync}=require('child_process');
const ROOT=path.join(__dirname,'..','..','..','..');
const {character}=require(path.join(ROOT,'animation','engine','poselib.js'));
const F='characters/cactus/cactus_poses.svg',C=character('c',F);
const font=fs.readFileSync(path.join(ROOT,'brand','fonts','Graphic_School_Regular.ttf')).toString('base64');
const room='data:image/svg+xml;base64,'+fs.readFileSync(path.join(ROOT,'locations','loc_living_room.svg')).toString('base64');
const VO=path.join(ROOT,'voices','ep01','ep01_shorts_cta_Veda.wav'),AT=0.35,DUR=5.2,MFPS=24;
const r=spawnSync('ffmpeg',['-hide_banner','-i',VO,'-af','asetnsamples=n=1000,astats=metadata=1:reset=1,ametadata=print:key=lavfi.astats.Overall.RMS_level','-f','null','-'],{encoding:'utf8'});
const RMS=(r.stdout+r.stderr).split('\n').filter(l=>l.includes('RMS_level')).map(l=>{const v=parseFloat(l.split('=')[1]);return isFinite(v)?Math.round(v):-100;});
// audio: the take at AT, padded to DUR, 48k stereo
spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',VO,'-af',`aresample=48000,adelay=${AT*1000}:all=1,apad=whole_dur=${DUR}`,'-ac','2','-t',DUR,path.join(__dirname,'cta_audio.wav')]);
const ar=s=>`&#x202B;${s}&#x202C;`;
// closed-mouth face: same eyes/brows as fHappy, mouth as a smile line
const closed=`<g id="c_fClosed"><use href="#c_eyes"/><path class="ink" d="M-17,-186 Q-11,-189 -5,-186 M5,-186 Q11,-189 17,-186"/><path class="ink" d="M-8,-162 Q0,-155 8,-162" fill="none" stroke-width="2.2"/></g>`;
let pose=C.pose(F,5);
if(!pose.includes('<use href="#c_fHappy"/>'))throw new Error('face slot not found');
pose=pose.replace('<use href="#c_fHappy"/>','<g id="fOpen"><use href="#c_fHappy"/></g><g id="fShut" style="display:none"><use href="#c_fClosed"/></g>');
const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{font-family:GS;src:url(data:font/ttf;base64,${font})}html,body{margin:0;background:#000;overflow:hidden}</style></head><body>
<svg width="0" height="0" style="position:absolute"><defs>${closed}</defs></svg>${C.defs.replace('</defs>',closed+'</defs>')}
<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="display:block">
<image href="${room}" x="-1300" y="0" width="3413" height="1920" preserveAspectRatio="none"/>
<rect width="1080" height="1920" fill="#000" opacity=".18"/>
<g id="title" transform="translate(540,300)"><g id="titleIn">
 <rect x="-470" y="-120" width="940" height="240" rx="40" fill="#FFF6DC" stroke="#2A1810" stroke-width="10"/>
 <text y="-10" text-anchor="middle" font-family="GS" font-size="92" fill="#2A1810">${ar('الحلقة كاملة')}</text>
 <text y="85" text-anchor="middle" font-family="GS" font-size="92" fill="#4E9A3C">${ar('على القناة')}</text></g></g>
<g id="cac" transform="translate(470,1790) scale(4.3)" filter="url(#c_wob)">${pose}</g>
<g id="pin" transform="translate(540,1690)"><g id="pinIn">
 <rect x="-430" y="-85" width="860" height="170" rx="85" fill="#D93A3A" stroke="#2A1810" stroke-width="9"/>
 <text y="25" text-anchor="middle" font-family="GS" font-size="66" fill="#FFF6DC">${ar('الرابط في التعليق المثبت')}</text>
 <g transform="translate(-370,0) rotate(-20)"><circle cy="-14" r="20" fill="#FFD54A" stroke="#2A1810" stroke-width="5"/><path d="M0,6 L0,40" stroke="#2A1810" stroke-width="6" stroke-linecap="round"/></g></g></g>
<g id="arrow" transform="translate(540,1830)"><path d="M-40,0 L0,50 L40,0 M0,50 V-40" fill="none" stroke="#FFF6DC" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M-40,0 L0,50 L40,0 M0,50 V-40" fill="none" stroke="#2A1810" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
<rect id="fade" width="1080" height="1920" fill="#000" opacity="0"/>
</svg>
<script>
const RMS=${JSON.stringify(RMS)},AT=${AT},MFPS=${MFPS};
const $=id=>document.getElementById(id),cl=v=>Math.max(0,Math.min(1,v));
const back=k=>{k=cl(k);const c=1.7;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);};
window.render=function(t){
  const tk=back(t/0.4);$('titleIn').setAttribute('transform','scale('+tk.toFixed(3)+') rotate('+(-3*Math.sin(t*2)).toFixed(2)+')');
  const pk=back((t-1.6)/0.4);$('pinIn').setAttribute('transform','scale('+pk.toFixed(3)+')');
  $('arrow').setAttribute('opacity',cl((t-2)/0.3));$('arrow').setAttribute('transform','translate(540,'+(1830+12*Math.sin(t*9)).toFixed(1)+')');
  const i=Math.floor((t-AT)*MFPS),v=(i>=0&&i<RMS.length)?RMS[i]:-100,open=v>-30&&(i%3!==2||v>-20);
  $('fOpen').style.display=open?'':'none';$('fShut').style.display=open?'none':'';
  const bob=Math.sin(t*6)*(v>-30?6:2);$('cac').setAttribute('transform','translate(470,'+(1790-Math.abs(bob)).toFixed(1)+') scale(4.3)');
  $('fade').setAttribute('opacity',cl((t-4.85)/0.35).toFixed(3));
};
const q=new URLSearchParams(location.search);if(q.has('t'))render(+q.get('t'));
</script></body></html>`;
fs.writeFileSync(path.join(__dirname,'cta.html'),html);console.log('ok',RMS.length);
