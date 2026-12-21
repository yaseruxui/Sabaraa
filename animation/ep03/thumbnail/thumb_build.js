// Episode 03 thumbnail 1280x720: the five characters with their type tags under a big «إنت مين فيهم؟».
const fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..','..','..');
const font=fs.readFileSync(path.join(ROOT,'brand','fonts','Graphic_School_Regular.ttf')).toString('base64');
const bg=fs.readFileSync(path.join(__dirname,'bg.jpg')).toString('base64');
const ar=s=>`&#x202B;${s}&#x202C;`;
const T=(s,x,y,sz,fill,sw=14,rot=0)=>`<text x="${x}" y="${y}" font-family="GS" font-size="${sz}" text-anchor="middle" fill="${fill}" stroke="#1C1B22" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" transform="rotate(${rot} ${x} ${y})">${ar(s)}</text>`;
const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{font-family:GS;src:url(data:font/ttf;base64,${font})}html,body{margin:0}</style></head><body>
<svg width="1280" height="720" viewBox="0 0 1280 720" style="display:block">
<svg x="0" y="170" width="1280" height="550" viewBox="60 150 1840 790" preserveAspectRatio="xMidYMid slice"><image href="data:image/jpeg;base64,${bg}" width="1920" height="1080"/></svg>
<rect width="1280" height="182" fill="#2F6E4E"/><rect y="170" width="1280" height="12" fill="#1C1B22"/>
${T('إنت مين فيهم؟',640,145,150,'#FFD45A',16)}
<g transform="translate(1120 640) rotate(-6)"><rect x="-140" y="-58" width="280" height="104" rx="22" fill="#C8433A" stroke="#1C1B22" stroke-width="9"/>${T('بكرة!',0,26,78,'#FFFFFF',0)}</g>
</svg></body></html>`;
fs.writeFileSync(path.join(__dirname,'thumbnail.html'),html);
