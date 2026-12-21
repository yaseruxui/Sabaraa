// Vertical Shorts frame 1080x1920: brand-green field, hook title on top, a hole (1080x608 at y=656) for the 16:9 video, channel tag below.
const fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..','..','..');
const font=fs.readFileSync(path.join(ROOT,'brand','fonts','Graphic_School_Regular.ttf')).toString('base64');
const logo=fs.readFileSync(path.join(ROOT,'brand','logo_sabbara.png')).toString('base64');
const ar=s=>`&#x202B;${s}&#x202C;`;
const SH=[['s1',['الساعة 3:07','ولسا صاحي؟']],['s2',['إنت كمان','بتعمل كده؟']],['s3',['3 نصايح','عشان تنام بدري']]];
let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
const doodles=Array.from({length:40},()=>{const x=rnd()*1080,y=rnd()*1920,r=rnd()*360;return `<path transform="translate(${x|0},${y|0}) rotate(${r|0})" d="M-12,9 L0,-12 L12,9" fill="none" stroke="#ffffff30" stroke-width="6" stroke-linecap="round"/>`}).join('');
for(const [id,[l1,l2]] of SH){
const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{font-family:GS;src:url(data:font/ttf;base64,${font})}html,body{margin:0;background:transparent}</style></head><body>
<svg width="1080" height="1920" viewBox="0 0 1080 1920" style="display:block">
<defs><radialGradient id="bg" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#8CCB73"/><stop offset="1" stop-color="#3F7F3A"/></radialGradient>
<mask id="hole"><rect width="1080" height="1920" fill="#fff"/><rect y="656" width="1080" height="608" fill="#000"/></mask></defs>
<g mask="url(#hole)"><rect width="1080" height="1920" fill="url(#bg)"/>${doodles}
<text x="540" y="380" text-anchor="middle" font-family="GS" font-size="128" fill="#FFF6DC" stroke="#2A1810" stroke-width="18" paint-order="stroke">${ar(l1)}</text>
<text x="540" y="545" text-anchor="middle" font-family="GS" font-size="128" fill="#FFE45C" stroke="#2A1810" stroke-width="18" paint-order="stroke">${ar(l2)}</text>
<rect y="646" width="1080" height="10" fill="#2A1810"/><rect y="1264" width="1080" height="10" fill="#2A1810"/>
<clipPath id="lc"><circle cx="540" cy="1520" r="138"/></clipPath><image clip-path="url(#lc)" href="data:image/png;base64,${logo}" x="400" y="1380" width="280" height="280"/><circle cx="540" cy="1520" r="138" fill="none" stroke="#2A1810" stroke-width="8"/>
<text x="540" y="1760" text-anchor="middle" font-family="GS" font-size="96" fill="#FFF6DC" stroke="#2A1810" stroke-width="14" paint-order="stroke">${ar('صبارة')}</text>
<text x="540" y="1850" text-anchor="middle" font-family="GS" font-size="52" fill="#2A1810">${ar('الحلقة كاملة على القناة')}</text></g>
</svg></body></html>`;
fs.writeFileSync(path.join(__dirname,`frame_${id}.html`),html);}
console.log('ok');
