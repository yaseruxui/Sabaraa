// ep05 keyframes, uses the ep03 kit + rig unchanged. New: SAL (the salary envelope), NOIR room.
const NV='#1B2036',NV2='#262D4A',NV3='#12162A',YL='#FFE15A',RD='#E8433A';
const full=c=>`<rect x="-500" y="-500" width="3000" height="2200" fill="${c}"/>`;
const cone=(x,y,tx,w,op=.92,c='#FFF0B8')=>`<path d="M${x-60},${y} L${x+60},${y} L${tx+w},1200 L${tx-w},1200Z" fill="${c}" opacity="${op*.24}"/><path d="M${x-45},${y} L${x+45},${y} L${tx+w*.72},1200 L${tx-w*.72},1200Z" fill="${c}" opacity="${op*.22}"/>`;
const lamp=(x,y,rot=0)=>G(x,y,1,L('M0,-900 L0,-70',7)+P('#C8433A','M-95,0 Q-80,-85 0,-88 Q80,-85 95,0Z')+E(YL,0,4,44,20),rot);
// salary: an envelope in a suit
function SAL(o={}){const e=o.eyes||'happy';const eye=x=>e==='wide'?`<circle cx="${x}" cy="-178" r="7.5" fill="#fff" stroke="${OL}" stroke-width="1.7"/><circle cx="${x+(o.look||0)}" cy="-178" r="2.6" fill="${OL}"/>`:`<path d="M${x-7},-175 q7,-9 14,0" fill="none" stroke="${OL}" stroke-width="2.2" stroke-linecap="round"/>`;
 const m=o.talkv>.06?mouth(o.talkv*.9,0,-160):o.mouth==='o'?`<ellipse cx="0" cy="-160" rx="4" ry="5" fill="#5A1E16" stroke="${OL}" stroke-width="1.6"/>`:`<path d="M-11,-164 Q0,-148 11,-164Z" fill="#5A1E16" stroke="${OL}" stroke-width="1.7"/>`;
 const head=`<g transform="rotate(${o.rot||0} 0 -146)"><rect x="-3.5" y="-150" width="7" height="12" fill="#9CC98A" stroke="${OL}" stroke-width="1.5"/>
 <rect x="-22" y="-222" width="44" height="34" rx="3" fill="#7FBF6A" stroke="${OL}" stroke-width="1.8"/><rect x="-15" y="-229" width="42" height="34" rx="3" fill="#A6D68F" stroke="${OL}" stroke-width="1.8"/><circle cx="6" cy="-216" r="7" fill="none" stroke="#5E9A4E" stroke-width="2"/>
 <rect x="-37" y="-204" width="74" height="56" rx="5" fill="#F6E3B4" stroke="${OL}" stroke-width="1.9"/><path d="M-37,-200 L0,-184 L37,-200" fill="none" stroke="${OL}" stroke-width="1.6"/><path d="M27,-203 L36,-203 L36,-149 L30,-149Z" fill="#E3C888"/>
 ${eye(-13)}${eye(13)}${m}<ellipse cx="-24" cy="-166" rx="4.5" ry="2.6" fill="#F0907A" opacity=".6"/><ellipse cx="24" cy="-166" rx="4.5" ry="2.6" fill="#F0907A" opacity=".6"/></g>`;
 const keep=MGR_HEAD; window.__h=head; return RG2(o);}
const _mh=MGR_HEAD; MGR_HEAD=function(h){return h.sal?window.__h:_mh(h)};
const RG2=o=>RG('manager',{x:o.x,y:o.y,s:o.s,flip:o.flip,lean:o.lean,arms:o.arms||{l:[45,-14,38],r:[130,-10,42]},legs:o.legs,head:{sal:1},noShadow:o.noShadow});
const o2=k=>k<=0?'':`<g opacity="${f2(k)}" transform="translate(0 283) rotate(-4) scale(${f2(.74*(1+1.8*(1-k)))})"><rect x="-175" y="-62" width="350" height="118" rx="14" fill="none" stroke="${RD}" stroke-width="11"/>${TXa('لم يعد',0,30,92,RD)}</g>`;
const poster=(k=1)=>`${Rc('#F3E6C4',-250,-340,500,680,4)}${TXa('مفقود',0,-226,86,RD)}${Rc('#8FA9C4',-165,-190,330,320,4)}<clipPath id="pc"><rect x="-162" y="-187" width="324" height="314"/></clipPath><g clip-path="url(#pc)">${SAL({x:0,y:545,s:1.2,noShadow:1})}</g>${TXa('نزل الحساب يوم 25',0,205,50)}${o2(k)}<circle cy="-318" r="13" fill="${RD}" stroke="${INK}" stroke-width="5"/>`;
const bricks=()=>{let s=full(NV);for(let y=0,r=0;y<1100;y+=72,r++)for(let x=-100+(r%2)*75;x<2000;x+=150)if((x*7+y*3)%5<2)s+=`<rect x="${x}" y="${y}" width="142" height="64" rx="6" fill="${NV2}"/>`;return s};
const room=(o={})=>full(NV)+`<rect y="770" x="-500" width="3000" height="900" fill="${NV3}"/>`+(o.mirror?Rc('#33406A',520,170,880,400,10)+L('M600,540 L760,200 M680,540 L790,310',10,'#4A5A8C'):'');
const table=(c='#8A5230')=>Rc(c,420,830,1080,60,10)+Rc('#6B3E24',480,890,46,260,4)+Rc('#6B3E24',1394,890,46,260,4);
const cup=()=>P('#FFFFFF','M-62,-95 L62,-95 L48,95 L-48,95Z')+P('#B98A5E','M-58,-45 L58,-45 L51,45 L-51,45Z')+Rc('#5B4A3E',-70,-122,140,30,10)+TXa('طعمية',0,12,30,'#FFF3DC');
const shampoo=()=>Rc('#D9698F',-42,-85,84,170,16)+Rc('#FFFFFF',-22,-125,44,42,6)+Rc('#FFF3DC',-34,-40,68,80,6)+TXa('للشعر',0,-8,23)+TXa('التالف',0,20,23,RD);
const cap=(t)=>'';
const S={
s1(){return bricks()+`<circle cx="960" cy="520" r="520" fill="#FFF0B8" opacity=".18"/><circle cx="960" cy="520" r="430" fill="#FFF0B8" opacity=".22"/>`+G(960,540,1.42,poster(),-3)},
s2(){let s=full('#2A2350');for(let i=0;i<16;i++){const a=i*22.5*Math.PI/180;s+=`<path d="M960,470 L${960+Math.cos(a-.09)*1700},${470+Math.sin(a-.09)*1700} L${960+Math.cos(a+.09)*1700},${470+Math.sin(a+.09)*1700}Z" fill="#F2B84B" opacity=".25"/>`}
 s+=Rc('#1E1E28',610,30,700,850,70)+Rc('#FFE9A0',650,80,620,790,34)+P('#C8433A','M760,850 L1160,850 L1560,1200 L360,1200Z')+L('M800,850 L450,1200 M1120,850 L1470,1200',8,YL);
 s+=Rc('#FFFFFF',735,115,450,96,26)+TXa('تم إيداع 10,000 جنيه',960,180,44,'#2F6E4E');
 s+=SAL({x:960,y:985,s:1.3,arms:{l:[60,-14,40],r:[140,-10,44]},legs:{l:[-6,0,0],r:[10,-5,0]}});
 s+=RG('cactus',{x:290,y:1050,s:1.15,arms:{l:[150,-10,38],r:[150,-10,38]},head:{face:'fHappy'}});return s},
s3(){let s=room()+cone(960,230,960,640);s+=RG('falafel',{x:980,y:1120,s:1.3,noShadow:1,arms:{l:[50,16],r:[62,18,36]},head:{face:'fNerv',over:SHADES,rot:-4}});s+=table()+G(1290,732,1,cup(),4)+lamp(960,175,7);
 s+=RG('cactus',{x:300,y:1190,s:1.6,noShadow:1,arms:{l:[14,8],r:[92,-10,44]},head:{face:'fSkep',rot:5}});s+=G(1650,300,1,Rc('#F3E6C4',-150,-130,300,240,6)+TXa('محضر 05',0,-60,48,RD)+TXa('الاسم: طعمية',0,14,42)+TXa('900 جنيه',0,76,48),4);return s},
s4(){let s=room()+cone(960,230,960,640);s+=RG('egg',{x:960,y:1120,s:1.36,noShadow:1,arms:{l:[125,-14,38],r:[125,-14,38]},head:{face:'fScared'}});s+=table();[470,595,720,1200,1325,1450].forEach((x,i)=>s+=G(x,745,1,shampoo(),(i%2?3:-3)));s+=lamp(960,150,-6);
 s+=P('#FFFFFF','M1010,372 L1020,400 L1048,410 L1020,420 L1010,448 L1000,420 L972,410 L1000,400Z');s+=G(1610,330,1,Rc('#1E1E28',-170,-100,340,190,20)+TXa('02:59',0,30,110,RD),5);return s},
s5(){let s=room()+cone(700,200,700,560);s+=RG('ice',{x:620,y:1130,s:1.6,noShadow:1,arms:{l:[24,10],r:[78,14,40]},head:{face:'fSad',rot:6}})+SWEAT(610,560,.3,3,1);s+=lamp(700,130,5);
 s+=G(1340,560,1,Rc('#2B2B33',-250,-440,500,880,56)+Rc('#DCEBF8',-220,-395,440,785,28)+E('#FFD45A',0,-170,125,125)+L('M-62,-195 q18,16 36,0 M26,-195 q18,16 36,0',10)+L('M-48,-95 Q0,-140 48,-95',10)+P('#9AD8F0','M62,-170 q-18,32 0,46 q18,-14 0,-46z')+TXa('هتوحشنا...',0,50,76)+Rc('#2F6E4E',-175,110,350,100,50)+TXa('أفضل معاكم',0,176,50,'#fff')+TXa('إلغاء',0,290,24,'#8A97A5'),4);return s},
s6(){let s=full('#0E2A1C');for(let x=0;x<1920;x+=130)for(let y=0;y<600;y+=130)s+=`<rect x="${x}" y="${y}" width="130" height="130" fill="none" stroke="#1B4A32" stroke-width="4"/>`;s+=`<rect y="600" width="1920" height="480" fill="#143A27"/><rect y="600" width="1920" height="40" fill="#1F5A3C"/>`;
 // the hooded figure: blanket over everything, only the flower sticks out
 const b='#1F6B45';s+=`<circle cx="1000" cy="640" r="260" fill="#7CFFB2" opacity=".16"/>`;
 s+=`<g stroke="#07150E" stroke-width="9" stroke-linejoin="round"><path d="M560,1100 Q590,700 690,560 Q700,360 800,340 Q905,350 915,560 Q1010,700 1050,1100Z" fill="${b}"/><path d="M745,500 Q800,430 862,500 Q872,590 805,610 Q735,590 745,500Z" fill="#07150E"/><circle cx="780" cy="530" r="9" fill="#C8FFE0" stroke="none"/><circle cx="828" cy="530" r="9" fill="#C8FFE0" stroke="none"/><rect x="960" y="560" width="84" height="150" rx="14" fill="#C8FFE0" transform="rotate(-10 1000 640)"/></g>`;
 s+=`<g transform="translate(815 300)">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-34" rx="22" ry="31" transform="rotate(${a})" fill="#8FFFC0" stroke="#07150E" stroke-width="7"/>`).join('')}<circle r="17" fill="#0E2A1C" stroke="#07150E" stroke-width="6"/></g>`;
 for(let y=0;y<1080;y+=9)s+=`<rect y="${y}" width="1920" height="3" fill="#000" opacity=".22"/>`;
 s+=`<path d="M680,300 V180 H800 M830,180 H950 V300 M950,310 V430 H830 M800,430 H680 V310" fill="none" stroke="${RD}" stroke-width="10"/>`;
 s+=TXa('كاميرا المطبخ',1650,110,58,'#A8FFD0')+`<circle cx="1870" cy="92" r="17" fill="${RD}"/>`+`<text x="70" y="110" font-family="monospace" font-weight="bold" font-size="58" fill="#A8FFD0">02:00 AM</text>`;
 s+=G(1500,600,1,Rc('#A8FFD0',-230,-150,460,300,14)+TXa('ساندوتش: 60',0,-65,54,'#0E2A1C')+TXa('توصيل: 40',0,15,54,'#0E2A1C')+TXa('المسافة: 12 متر',0,100,54,'#B5261E'),0);return s},
s7(){let s=room()+`<path d="M1045,215 L1120,130 L1840,1080 L1180,1080Z" fill="#FFF0B8" opacity=".34"/><ellipse cx="1500" cy="1040" rx="300" ry="46" fill="#FFF0B8" opacity=".3"/>`;s+=lamp(1075,170,-40);
 s+=RG('egg',{x:290,y:1000,s:1.2,arms:{l:[14,8],r:[88,-8,40]},head:{face:'fShock'}})+RG('ice',{x:560,y:1010,s:1.2,arms:{l:[14,8],r:[92,-8,40]},head:{face:'fShock'}})+RG('falafel',{x:830,y:1000,s:1.2,arms:{l:[14,8],r:[90,-8,40]},head:{face:'fProud',over:SHADES}});
 s+=Rc('#8A5230',1340,640,34,400,6)+Rc('#A8673A',1340,850,240,34,6)+Rc('#8A5230',1546,880,30,160,6);
 s+=RG('cactus',{x:1450,y:1040,s:1.25,sit:14,arms:{l:[125,-14,38],r:[125,-14,38]},head:{face:'fShock'}});return s},
s8(){let s=room()+Rc('#33406A',430,70,1060,680,14)+L('M480,700 L700,120 M560,700 L720,280',12,'#435285');
 s+=`<clipPath id="mir"><rect x="436" y="76" width="1048" height="668"/></clipPath><g clip-path="url(#mir)"><g opacity=".82">${RG('spray',{x:1180,y:1010,s:1.55,noShadow:1,arms:{l:[120,-22,40],r:[14,8]},head:{face:'fSmug'}})}</g></g>`;
 s+=cone(560,-40,560,420,1);s+=RG('cactus',{x:560,y:1300,s:1.8,noShadow:1,arms:{l:[20,8],r:[20,8]},head:{face:'fDroop',rot:-5}});
 [['هي',930,250],['جت',850,340],['على',955,425],['دي؟',870,530]].forEach(([w,x,y],i)=>s+=G(x,y,1,TXa(w,0,0,76+i*8,'#C9A6FF',12,INK),-6+i*4));return s},
s9(){let s=full('#4A3550')+`<rect y="800" x="-500" width="3000" height="900" fill="#3A2A30"/>`;s+=G(200,250,.58,poster(),-4);
 s+=P('#C8433A','M820,880 L1100,880 L1260,1200 L660,1200Z')+Rc('#1E1E28',1590,120,300,780,30)+Rc('#5B4A3E',1615,150,250,745,10)+Rc(YL,1640,480,60,90,8)+`<circle cx="1670" cy="518" r="9" fill="${INK}"/><rect x="1665" y="520" width="10" height="28" fill="${INK}"/>`;
 s+=SAL({x:960,y:1040,s:1.2,eyes:'wide',look:-3.5,mouth:'o',arms:{l:[30,10],r:[30,10]}});
 s+=RG('egg',{x:640,y:1010,s:1.1,arms:{l:[60,18,30],r:[60,18,30]},head:{face:'fLove'}})+RG('ice',{x:1250,y:1010,s:1.1,arms:{l:[60,18,30],r:[60,18,30]},head:{face:'fHappy'}})+RG('falafel',{x:1470,y:1020,s:1.1,arms:{l:[14,8],r:[14,8]},head:{face:'fHappy',over:SHADES}})+RG('cactus',{x:370,y:1055,s:1.0,arms:{l:[14,8],r:[60,16]},head:{face:'fSmug'}});return s}
};
