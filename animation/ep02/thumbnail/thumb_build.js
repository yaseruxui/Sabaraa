// Episode 02 thumbnail 1280x720: the spray whispering «ابن أختي» to the manager + big title «واسطة خير».
const fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..','..','..');
const font=fs.readFileSync(path.join(ROOT,'brand','fonts','Graphic_School_Regular.ttf')).toString('base64');
const bg=fs.readFileSync(path.join(__dirname,'bg.jpg')).toString('base64');
const ar=s=>`&#x202B;${s}&#x202C;`;
const T=(s,x,y,sz,fill,sw=14,rot=0)=>`<text x="${x}" y="${y}" font-family="GS" font-size="${sz}" text-anchor="middle" fill="${fill}" stroke="#1C1B22" stroke-width="${sw}" paint-order="stroke" stroke-linejoin="round" transform="rotate(${rot} ${x} ${y})">${ar(s)}</text>`;
const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{font-family:GS;src:url(data:font/ttf;base64,${font})}html,body{margin:0}</style></head><body>
<svg width="1280" height="720" viewBox="0 0 1280 720" style="display:block">
<image href="data:image/jpeg;base64,${bg}" x="70" y="0" width="1280" height="720" preserveAspectRatio="xMidYMid slice"/>
<rect width="470" height="720" fill="#2F6E4E"/><path d="M470,0 L520,0 L470,720Z" fill="#2F6E4E"/>
<g transform="translate(235 175) rotate(-4)"><rect x="-200" y="-78" width="400" height="140" rx="26" fill="#C8433A" stroke="#1C1B22" stroke-width="10"/>${T('ابن أختي!',0,30,92,'#FFFFFF',0)}</g>
${T('واسطة',235,430,150,'#FFF4D6')}${T('خير',235,610,170,'#FFD45A')}
</svg></body></html>`;
fs.writeFileSync(path.join(__dirname,'thumbnail.html'),html);
