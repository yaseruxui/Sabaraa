// Episode 01 thumbnail 1280x720: frame from the video (tired cactus + grinning spray) + big title and red 3:07.
const fs=require('fs'),path=require('path');const ROOT=path.join(__dirname,'..','..','..');
const font=fs.readFileSync(path.join(ROOT,'brand','fonts','Graphic_School_Regular.ttf')).toString('base64');
const bg=fs.readFileSync(path.join(__dirname,'bg.png')).toString('base64');
const ar=s=>`&#x202B;${s}&#x202C;`;
const html=`<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{font-family:GS;src:url(data:font/ttf;base64,${font})}html,body{margin:0}</style></head><body>
<svg width="1280" height="720" viewBox="0 0 1280 720" style="display:block">
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#05060D" stop-opacity=".35"/><stop offset=".28" stop-color="#05060D" stop-opacity=".35"/><stop offset=".42" stop-color="#05060D" stop-opacity="0"/></linearGradient></defs>
<rect width="1280" height="720" fill="#14151F"/><defs><pattern id="dia" width="90" height="110" patternUnits="userSpaceOnUse"><rect width="90" height="110" fill="#77706F"/><path d="M45,40 l9,15 l-9,15 l-9,-15z" fill="#857D7B"/></pattern><linearGradient id="dk" x1="0" x2="1"><stop offset="0" stop-color="#05060D" stop-opacity=".45"/><stop offset="1" stop-color="#05060D" stop-opacity=".05"/></linearGradient></defs><rect width="420" height="720" fill="url(#dia)"/><rect y="560" width="420" height="160" fill="#5A4A40"/><rect width="420" height="720" fill="url(#dk)"/><image href="data:image/png;base64,${bg}" x="370" y="0" width="1280" height="720"/>
<defs><linearGradient id="seam" x1="0" x2="1"><stop offset="0" stop-color="#14151F" stop-opacity="0"/><stop offset=".5" stop-color="#14151F" stop-opacity=".2"/><stop offset="1" stop-color="#14151F" stop-opacity="0"/></linearGradient></defs><rect x="300" width="140" height="720" fill="url(#seam)"/><rect width="1280" height="720" fill="url(#g)"/>
<g transform="translate(250,250) rotate(-6)">
 <rect x="-200" y="-95" width="400" height="190" rx="26" fill="#120A0A" stroke="#D93A3A" stroke-width="10"/>
 <text y="58" text-anchor="middle" font-family="GS" font-size="160" fill="#FF3B3B">3:07</text></g>
<text x="280" y="500" text-anchor="middle" font-family="GS" font-size="118" fill="#FFF6DC" stroke="#2A1810" stroke-width="18" paint-order="stroke">${ar('نوم')}</text>
<text x="280" y="640" text-anchor="middle" font-family="GS" font-size="118" fill="#FFE45C" stroke="#2A1810" stroke-width="18" paint-order="stroke">${ar('الظالمين')}</text>
</svg></body></html>`;
fs.writeFileSync(path.join(__dirname,'thumbnail.html'),html);console.log('ok');
