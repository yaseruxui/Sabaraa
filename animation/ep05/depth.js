// ===== 2.5D pass: every scene on depth layers + lit characters (colours approved on the falafel shot) =====
const DL=(d,s)=>`<g data-d="${d}">${s}</g>`;
const _cam0=camAt;
camAt=function(inner,cx,cy,z=1,rot){
 // constant small drift so the layers keep sliding against each other
 cx+=Math.sin(NOW*.55)*20;cy+=Math.cos(NOW*.43)*7;z*=1.03;
 inner=inner.replace(/<g data-d="([\d.]+)">/g,(_,q)=>{const d=+q,zd=1+(z-1)*Math.pow(d,1.25),k=zd/z,X=960+(cx-960)*d,Y=540+(cy-540)*d;return `<g data-x="1" transform="translate(${f2(cx)} ${f2(cy)}) scale(${k.toFixed(4)}) translate(${f2(-X)} ${f2(-Y)})">`});
 return _cam0(inner,cx,cy,z,rot);
};
let LX=-20; // where the key light leans (px), set per frame
const LITDEF=(rim)=>`<filter id="lit" x="-30%" y="-15%" width="160%" height="130%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="16" result="b"/><feOffset in="b" dx="${f2(LX)}" dy="26" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="h"/><feOffset in="b" dx="${f2(18+LX)}" dy="-24" result="o2"/><feComposite in="SourceAlpha" in2="o2" operator="out" result="s"/><feFlood flood-color="#3A0F3C" flood-opacity=".25"/><feComposite in2="s" operator="in" result="shade"/><feFlood flood-color="${rim}" flood-opacity=".17"/><feComposite in2="h" operator="in" result="rim"/><feColorMatrix in="SourceGraphic" type="saturate" values="1.15" result="s0"/><feComponentTransfer in="s0" result="sat"><feFuncR type="linear" slope="1.05"/><feFuncG type="linear" slope="1.05"/><feFuncB type="linear" slope="1.02"/></feComponentTransfer><feMerge><feMergeNode in="sat"/><feMergeNode in="shade"/><feMergeNode in="rim"/></feMerge></filter>
<filter id="ds" x="-25%" y="-25%" width="150%" height="160%"><feDropShadow dx="10" dy="16" stdDeviation="9" flood-color="#0A0620" flood-opacity=".5"/></filter>
<filter id="b1" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="3.2"/></filter><filter id="b3" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="22"/></filter>
<radialGradient id="pool"><stop offset="0" stop-color="#FFC93C" stop-opacity=".8"/><stop offset="1" stop-color="#FFC93C" stop-opacity="0"/></radialGradient>
<radialGradient id="glow"><stop offset="0" stop-color="#BFD0FF" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<radialGradient id="warm"><stop offset="0" stop-color="#FF9A3C" stop-opacity="0.75"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/></radialGradient>
<radialGradient id="ggl"><stop offset="0" stop-color="#7CFFB2" stop-opacity="0.5"/><stop offset="1" stop-color="#7CFFB2" stop-opacity="0"/></radialGradient>
<radialGradient id="bgl"><stop offset="0" stop-color="#6FC4FF" stop-opacity="0.6"/><stop offset="1" stop-color="#6FC4FF" stop-opacity="0"/></radialGradient>
<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD84A" stop-opacity=".8"/><stop offset="1" stop-color="#FFB52E" stop-opacity=".1"/></linearGradient>
<linearGradient id="flr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0A0620" stop-opacity=".45"/></linearGradient>
<radialGradient id="vg" cx=".5" cy=".5" r=".75"><stop offset=".62" stop-color="#05070F" stop-opacity="0"/><stop offset="1" stop-color="#05070F" stop-opacity=".5"/></radialGradient>`;
const lit=s=>`<g filter="url(#lit)">${s}</g>`,ds=s=>s?`<g filter="url(#ds)">${s}</g>`:s;
const dep=s=>Math.max(.97,Math.min(1.16,1+(s-1.25)*.24)).toFixed(3);
// backgrounds: a lit plate instead of a flat fill, one layer back
full=c=>DL(.6,`<rect x="-1400" y="-1200" width="4700" height="3600" fill="${c}"/><ellipse cx="960" cy="440" rx="1150" ry="760" fill="url(#glow)"/>`);
cone=(x,y,tx,w,op=.92)=>`<path d="M${x-54},${y} L${x+54},${y} L${tx+w},1300 L${tx-w},1300Z" fill="url(#beam)" opacity="${f2(Math.min(1,op*1.08))}"/>`;
const WALL=(()=>{let w=`<rect x="-1400" y="-1200" width="4700" height="3600" fill="#1B1F5C"/>`;for(let y=-416,r=0;y<1000;y+=72,r++)for(let x=-800+(r%2)*75;x<2800;x+=150)w+=`<rect x="${x}" y="${y}" width="142" height="64" rx="6" fill="${['#252D7C','#20276C','#2C358A'][Math.abs((x*7+y*3+r)%3)]}"/>`;for(let i=0;i<7;i++)w+=`<path d="M1430,${90+i*62} L1860,${40+i*62} L1860,${72+i*62} L1430,${122+i*62}Z" fill="#5FA8FF" opacity=".42"/>`;return w})();
room=(o={})=>DL(.55,`<g filter="url(#b1)">${WALL}</g><ellipse cx="960" cy="470" rx="760" ry="520" fill="url(#pool)" opacity=".32"/>`)+DL(.78,`<rect x="-1600" y="770" width="5200" height="1700" fill="#1A1650"/><rect x="-1600" y="770" width="5200" height="700" fill="url(#flr)"/>`);
bricks=()=>{let w=`<rect x="-900" y="-900" width="3800" height="3000" fill="#1B1F5C"/>`;for(let y=-200,r=0;y<1300;y+=72,r++)for(let x=-400+(r%2)*75;x<2400;x+=150)w+=`<rect x="${x}" y="${y}" width="142" height="64" rx="6" fill="${['#252D7C','#20276C','#2C358A'][Math.abs((x*7+y*3+r)%3)]}"/>`;return w};
const _lampG=lamp;lamp=(x,y,rot=0)=>_lampG(x,y,rot)+`<circle cx="${x}" cy="${y+10}" r="150" fill="url(#pool)" opacity=".85"/>`;
const MOTES=()=>[...Array(22)].map((_,i)=>{const t=NOW,p=(t*.06+i*.618)%1,x=480+(i*197)%960+Math.sin(t*.7+i)*40;return `<circle cx="${f2(x)}" cy="${f2(1000-p*850)}" r="${f2(2+i%4*1.3)}" fill="#FFF3C8" opacity="${f2(.7*Math.sin(p*3.14))}"/>`}).join('');
const _LIGHT=LIGHT;LIGHT=(x,y,rot,w,op)=>{LX=-20-Math.sin(rot*Math.PI/180)*160;const l=_LIGHT(x,y,rot,w,op);return{back:DL(.9,l.back)+DL(.8,`<ellipse cx="${x}" cy="1010" rx="820" ry="190" fill="url(#pool)" opacity=".8"/>`),front:DL(1.02,l.front)+DL(1.2,MOTES())+DL(1.75,`<path d="M1700,1350 Q1690,960 1830,900 Q1990,880 2110,1000 L2230,1350Z" fill="#0B0A30" filter="url(#b3)"/>`)}};
table=()=>DL(1.08,`<path d="M470,800 L1430,800 L1530,868 L390,868Z" fill="#D9803A" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><ellipse cx="960" cy="834" rx="430" ry="32" fill="#FFD04A" opacity=".5"/><path d="M390,868 H1530 V912 H390Z" fill="#9A4A20" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`+Rc('#7A3818',440,912,46,400,4)+Rc('#7A3818',1434,912,46,400,4));
// characters
const _C=C;C=(k,o={})=>DL(dep(o.s||1),lit(_C(k,o)));
const _SALT=SALT;SALT=o=>DL(dep(o.s||1),lit(_SALT(o)));
// things that sit in front of the plate get a real shadow
const _PH=PHOTO,_SH=SHOUT,_ST=STAMPT,_BO=BOTTLE,_CU=CUPR,_NO=NOTE;
PHOTO=(...a)=>ds(_PH(...a));SHOUT=(k,x,...a)=>{const s=_SH(k,960+(x-960)*.92,...a);return s?DL(1.02,ds(s)):s};BOTTLE=(...a)=>{const s=_BO(...a);return s?DL(1.1,ds(s)):s};CUPR=(...a)=>ds(_CU(...a));
cork=()=>`<rect x="-900" y="-900" width="3800" height="3000" fill="#A0602F"/>`+[...Array(110)].map((_,i)=>`<circle cx="${-300+(i*283)%2500}" cy="${-150+(i*431)%1400}" r="${5+i%4*2}" fill="${i%2?'#8A4E22':'#B87440'}"/>`).join('')+`<ellipse cx="960" cy="420" rx="1100" ry="640" fill="url(#pool)" opacity=".42"/>`;
GOLD=(t,cx=960,cy=470)=>{let s=`<rect x="-1400" y="-1200" width="4700" height="3600" fill="#3A1F78"/>`;for(let i=0;i<16;i++){const a=(i*22.5+t*9)*Math.PI/180;s+=`<path d="M${cx},${cy} L${f2(cx+Math.cos(a-.09)*2600)},${f2(cy+Math.sin(a-.09)*2600)} L${f2(cx+Math.cos(a+.09)*2600)},${f2(cy+Math.sin(a+.09)*2600)}Z" fill="#F2B84B" opacity=".4"/>`}return DL(.6,s+`<circle cx="${cx}" cy="${cy}" r="900" fill="url(#pool)" opacity=".8"/>`)};
const WORLD={pay:['#FFD24A','#FFC93C'],truth:['#FFA94D','#FF9A3C'],end:['#FFE08A','#FF8AC0'],verdict:['#FFD0A0','#FFB36B']};
render=function(t){NOW=Math.max(0,Math.min(DUR-.01,t));LX=-20;let i=0;while(i+1<SCENES.length&&SCENES[i+1][0]<=NOW)i++;const [st,id]=SCENES[i],en=i+1<SCENES.length?SCENES[i+1][0]:DUR;
 const cutIn=['hook','pay','turn','conf','truth','end','bye'].includes(id),nx=SCENES[i+1]&&SCENES[i+1][1];const cutOut=!nx||['pay','turn','conf','truth','end','bye'].includes(nx);
 let s=Z[id](NOW);if(s.includes('data-d="'))s=camAt(s,960,540,1); // scenes that had no camera of their own
 const card=id==='bye'&&NOW>END('bye2')+.55;
 if(!card&&id!=='cam')s+=`<rect width="1920" height="1080" fill="url(#vg)"/>`;
 s+=SWEEP(st,en,cutIn,cutOut).replace(/data-d/g,'data-x');
 if(id==='truth'){const f=Math.min(1,(NOW-st)/.5,Math.max(0,(en-NOW)/.3));if(f<1)s+=`<rect width="1920" height="1080" fill="#05070F" opacity="${f2(1-f)}"/>`}
 document.getElementById('v').innerHTML=VIG+'<defs><clipPath id="eyeClip"><rect x="-80" y="-280" width="160" height="103"/></clipPath>'+LITDEF((WORLD[id]||['#FFD24A'])[0])+'</defs>'+s};
