// ===== ep05 «نزل ولم يعد»: animated scenes (needs scene.js helpers above it) =====
let LT=0; const wt=()=>NOW;
const tk=who=>{for(const c of CLIPS)if(c.who===who&&NOW>=c.at&&NOW<c.at+c.b){const m=MOUTH[c.id],i=(NOW-c.at)*30;if(!m)return 0;const p=m[Math.floor(i)]||0,q=m[Math.floor(i)+1]||0,v=p+(q-p)*(i%1);return v<.07?0:Math.min(1,v*.95)}return 0};
const on=(id,o=0)=>NOW>=AT(id)+o; const mid=(id,f)=>lerp(AT(id),END(id),f);
const KIND={cactus:'narr',falafel:'fal',egg:'egg',ice:'ice',spray:'spr'};
const LID=`<path d="M-20,-178 Q-20,-187 -10,-187 Q0,-187 0,-178Z M2,-178 Q2,-187 12,-187 Q22,-187 22,-178Z" fill="#C9622F" stroke="${OL}" stroke-width="1.5" stroke-linejoin="round"/>`;
const wob=(o,k,who)=>{const v=tk(who),ph=k.length*1.7;const h=Object.assign({},o.head||{});h.talk=v;h.rot=(h.rot||0)+Math.sin(NOW*(v?5.5:1.6)+ph)*(v?3:1.2);if(k==='cactus'&&v>.06&&(o.calm||['fSmug','fDroop','fSkep'].includes(h.face)))h.over=(h.over||'')+LID;return Object.assign({},o,{bob:(o.bob||0)+Math.sin(NOW*2.4+ph)*1.4-(v?v*2:0),head:h})};
const C=(k,o={})=>RG(k,wob(o,k,KIND[k])); const Fa=o=>C('falafel',Object.assign({},o,{head:Object.assign({over:SHADES},o.head||{})}));
const cut=(a,b)=>NOW>=a&&NOW<b;
const LIGHT=(x,y,rot,w=620,op=.92)=>{const g=i=>`<g transform="rotate(${f2(rot)} ${x} -500)">${i}</g>`;return{back:g(cone(x,y+18,x,w,op)),front:g(lamp(x,y,0))}};
const swing=(amp=6)=>Math.sin(NOW*2.3)*amp;
const PUSH=(a,d,x0,y0,z0,x1,y1,z1)=>w=>{const k=sm(lin(NOW,a,a+d));return camAt(w,lerp(x0,x1,k),lerp(y0,y1,k),lerp(z0,z1,k))};
const CORK='#8A5A36';
const cork=()=>full(CORK)+[...Array(70)].map((_,i)=>`<circle cx="${(i*283)%1960}" cy="${(i*431)%1100}" r="${5+i%4*2}" fill="${i%2?'#7A4D2C':'#9C6A43'}"/>`).join('');
const PIN=(x,y)=>`<circle cx="${x}" cy="${y}" r="13" fill="${RD}" stroke="${INK}" stroke-width="5"/>`;
const STRING=(pts,k)=>{let L0=0,s=[];for(let i=1;i<pts.length;i++){const l=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);s.push(l);L0+=l}let r=L0*cl(k),d=`M${pts[0]}`;for(let i=1;i<pts.length&&r>0;i++){const q=Math.min(1,r/s[i-1]);d+=` L${f2(lerp(pts[i-1][0],pts[i][0],q))},${f2(lerp(pts[i-1][1],pts[i][1],q))}`;r-=s[i-1]}return `<path d="${d}" fill="none" stroke="#6E1A14" stroke-width="13" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${RD}" stroke-width="8" stroke-linecap="round"/>`};
// scene change on the red string: the cork board sweeps across
const SWEEP=(st,en,first,last)=>{let x=null;if(!first&&NOW<st+.34)x=lerp(0,-2700,sm(lin(NOW,st,st+.34)));if(!last&&NOW>en-.24)x=lerp(2700,0,sm(lin(NOW,en-.24,en)));return x==null?'':`<g transform="translate(${f2(x)} 0)"><rect x="-300" y="-20" width="2520" height="1120" fill="${CORK}" stroke="${INK}" stroke-width="10"/>${STRING([[-300,700],[500,380],[1200,690],[2220,350]],1)}${PIN(500,380)}${PIN(1200,690)}</g>`};
const PHOTO=(k,x,y,rot,name,o={})=>{const id='ph'+k+Math.round(x);const yy={cactus:300,egg:335,ice:340,falafel:345}[k];return G(x,y,o.s||1,Rc('#FFF8E6',-130,-165,260,330,6)+`<clipPath id="${id}"><rect x="-108" y="-143" width="216" height="216"/></clipPath>`+Rc('#8FA9C4',-108,-143,216,216,3)+`<g clip-path="url(#${id})"><g transform="translate(0 ${yy})">${RG(k,{s:.8,noShadow:1,head:{face:o.face||'fRest',over:k==='falafel'?SHADES:''}})}</g></g>`+TXa(name,0,130,46)+(o.noPin?'':PIN(0,-158)),rot)};
const NOTE=(x,y,s=1,rot=0,op=1)=>G(x,y,s,Rc('#A6D68F',-90,-46,180,92,8)+Rc('none',-74,-32,148,64,5).replace(`stroke="${INK}"`,'stroke="#5E9A4E"')+`<circle r="20" fill="none" stroke="#5E9A4E" stroke-width="6"/>`,rot,op);
const COIN=(x,y,s=1)=>G(x,y,s,E('#F2B84B',0,0,34,34)+`<circle r="21" fill="none" stroke="#B9822A" stroke-width="6"/>`);
const PUFF=(x,y,k,c='#E9E3FF')=>k<=0||k>=1?'':[0,1,2,3,4,5].map(i=>`<circle cx="${f2(x+Math.cos(i*1.05)*90*k)}" cy="${f2(y+Math.sin(i*1.05)*60*k)}" r="${f2(34*(1-k)+4)}" fill="${c}" opacity="${f2(1-k)}"/>`).join('');
const SHOUT=(k,x,y,t,size=70,bg=RD,fg='#fff',rot=-5)=>k<=0?'':TAG(x,y,k,t,size,bg,fg,rot);
const STAMPT=(x,y,k,t,col=RD,s=1,rot=-10)=>k<=0?'':G(x,y,s*lerp(2.6,1,sm(k)),`<g opacity="${f2(k)}"><rect x="${-t.length*31-30}" y="-70" width="${t.length*62+60}" height="130" rx="16" fill="#FFF3DC" fill-opacity=".85" stroke="${col}" stroke-width="12"/>${TXa(t,0,28,92,col)}</g>`,rot);
const CUPR=(k,word,s)=>{const a=lerp(-1.5,0,k);const x=Math.sin(a)*62,sx=Math.max(.02,Math.cos(a));return `<g transform="scale(${s})">${P('#FFFFFF','M-62,-95 L62,-95 L48,95 L-48,95Z')}${P('#B98A5E','M-58,-45 L58,-45 L51,45 L-51,45Z')}<clipPath id="cupc"><path d="M-55,-42 L55,-42 L49,42 L-49,42Z"/></clipPath><g clip-path="url(#cupc)"><g transform="translate(${f2(x)} 12) scale(${f2(sx)} 1)">${TXa(word,0,0,31,'#FFF3DC')}</g></g>${Rc('#5B4A3E',-70,-122,140,30,10)}</g>`};
const PUD=(x,y,k)=>`<ellipse cx="${x}" cy="${y}" rx="${f2(60+230*k)}" ry="${f2(10+26*k)}" fill="#9AD8F0" stroke="${INK}" stroke-width="5"/>`;
const BOTTLE=(x,y,k,rot=0,s=1)=>k<=0?'':G(x,lerp(-200,y,ob(k)),s,shampoo(),rot);
const ICONS={rent:()=>P('#E9A15A','M-60,0 L0,-55 L60,0 L60,65 L-60,65Z')+Rc('#5B4A3E',-16,15,32,50),el:()=>P('#5B8BD6','M12,-70 L-42,8 L-4,8 L-16,70 L42,-14 L4,-14Z').replace('#5B8BD6',YL),bus:()=>Rc('#5B8BD6',-72,-46,144,86,14)+Rc('#DCEBF8',-58,-32,50,34,4)+Rc('#DCEBF8',4,-32,50,34,4)+E('#2B2B33',-38,44,17,17)+E('#2B2B33',38,44,17,17),coffee:()=>`<g transform="scale(.62)">${CUPR(0,'',1)}</g>`,ship:()=>Rc('#C99A6A',-52,-44,104,88,6)+L('M0,-44 V44 M-52,-10 H52',6,'#8A5230'),offer:()=>P(RD,'M0,-62 L18,-30 L56,-34 L36,0 L56,34 L18,30 L0,62 L-18,30 L-56,34 L-36,0 L-56,-34 L-18,-30Z')+TXa('%',0,20,56,'#fff'),sub:()=>L('M-44,10 A46,46 0 1 1 -10,46',15,'#5B8BD6')+P('#5B8BD6','M-34,46 L2,24 L4,68Z')};
const CAFE=0;
// salary with mouth talk
const SALT=o=>{const v=tk('sal');return SAL(Object.assign({},o,{talkv:v,rot:(o.rot||0)+Math.sin(NOW*3)*2}))};
const GOLD=(t,cx=960,cy=470)=>{let s=full('#2A2350');for(let i=0;i<16;i++){const a=(i*22.5+t*9)*Math.PI/180;s+=`<path d="M${cx},${cy} L${f2(cx+Math.cos(a-.09)*2200)},${f2(cy+Math.sin(a-.09)*2200)} L${f2(cx+Math.cos(a+.09)*2200)},${f2(cy+Math.sin(a+.09)*2200)}Z" fill="#F2B84B" opacity=".25"/>`}return s};
const CARPET=k=>`<g transform="translate(0 850) scale(1 ${f2(Math.max(.001,k))}) translate(0 -850)">${P('#C8433A','M760,850 L1160,850 L1560,1230 L360,1230Z')}${L('M800,850 L450,1230 M1120,850 L1470,1230',8,YL)}</g>`;
const MIR=(sprayOp,sp='')=>Rc('#33406A',430,70,1060,680,14)+L('M480,700 L700,120 M560,700 L720,280',12,'#435285')+`<clipPath id="mir"><rect x="436" y="76" width="1048" height="668"/></clipPath><g clip-path="url(#mir)" ><g opacity="${f2(sprayOp)}">${sp}</g></g>`;
const DUST=(t,n=14,c='#FFF6C8')=>[...Array(n)].map((_,i)=>{const p=(t*.12+i/n)%1;return `<circle cx="${f2(500+(i*197)%950+Math.sin(t+i)*25)}" cy="${f2(950-p*700)}" r="${3+i%3}" fill="${c}" opacity="${f2(.5*Math.sin(p*3.14))}"/>`}).join('');

const Z={
hook(t){
 const h2=AT('hook2'),h3=AT('hook3'),e3=END('hook3'),st=e3-.38,ti=e3+.55;
 const kt=sm(lin(t,ti,ti+.4)); // title: poster slides aside
 let px=lerp(960,560,kt),w=bricks();
 const sk=lin(t,st,st+.13);
 w+=G(px,540,1.42*lerp(1,.94,kt),poster(sk),-3+(t>st?Math.sin((t-st)*22)*5*Math.exp(-(t-st)*4):0));
 let sx,sy; if(t<.38){const k=sm(t/.38);sx=lerp(150,1550,k);sy=lerp(250,760,k)}else{const k=ob(lin(t,.38,.85));sx=lerp(1550,960,k);sy=lerp(760,470,k)}
 const r=lerp(300,lerp(560,1500,kt),sm(lin(t,.5,1.3)));
 w+=`<path fill-rule="evenodd" d="M-2000,-2000 H4000 V3200 H-2000Z M${f2(sx-r)},${f2(sy)} a${f2(r)},${f2(r)} 0 1 0 ${f2(2*r)},0 a${f2(r)},${f2(r)} 0 1 0 ${f2(-2*r)},0Z" fill="#070A18" opacity="${f2(.84*(1-kt*.6))}"/>`;
 let cx=960,cy=540,z=1; if(t<h2){const k=sm(lin(t,.8,h2));z=lerp(1.02,1.5,k);cy=lerp(540,480,k)}else if(t<h3){const k=sm(lin(t,h2,h2+.5));z=1.5;cy=lerp(480,lerp(480,700,k),k);if(t>mid('hook2',.45))cy=lerp(620,760,sm(lin(t,mid('hook2',.45),END('hook2'))))}else{z=lerp(1.5,1,ob(lin(t,h3,h3+.35)));cy=lerp(700,540,sm(lin(t,h3,h3+.35)))}
 w=camAt(w,cx+shake(t,st+.13,.35,22),cy,z);
 if(kt>0)w+=G(1370,430,ob(lin(t,ti+.15,ti+.5)),TXa('صبّارة | 05',0,0,72,'#FFF4D6',12))+G(1370,600,ob(lin(t,ti+.28,ti+.6)),TXa('نزل',0,0,170,YL,18))+G(1370,770,ob(lin(t,ti+.42,ti+.75)),TXa('ولم يعد',0,0,170,RD,18,'#FFF3DC'));
 return w+FLASH(t,st+.1,.16,'#FFFFFF',.5);
},
pay(t){
 const a=AT('pay1');
 if(t<AT('pay2')-.05){ // phone buzzing in the dark, 12:05
  const ringing=t>mid('pay1',.62);let w=full('#141830')+Rc('#4A3328',300,820,1320,60,10)+`<rect x="-500" y="850" width="3000" height="900" fill="#0D1022"/>`;
  const jx=ringing?Math.sin(t*75)*9:0;
  if(ringing)w+=`<circle cx="960" cy="540" r="${f2(430+Math.sin(t*18)*30)}" fill="#8FD0FF" opacity=".16"/>`;
  w+=G(960+jx,530,1,Rc('#2B2B33',-170,-300,340,600,44)+Rc(ringing?'#DCEBF8':'#1B2340',-146,-270,292,540,24)+`<text x="0" y="-90" text-anchor="middle" font-family="GS" font-size="110" fill="${ringing?INK:'#8FA9C4'}">12:05</text>`+TXa('الخميس 25',0,-20,38,ringing?INK:'#8FA9C4')+(ringing?G(0,90,ob(lin(t,mid('pay1',.62),mid('pay1',.72))),Rc('#fff',-132,-50,264,100,20)+TXa('البنك',0,16,48,'#2F6E4E')):''),ringing?Math.sin(t*60)*3:0);
  if(ringing)w+=[-1,1].map(s=>[0,1].map(i=>L(`M${960+s*(230+i*50)},${430-i*20} Q${960+s*(270+i*60)},530 ${960+s*(230+i*50)},${630+i*20}`,10,'#8FD0FF')).join('')).join('');
  return camAt(w,960,540,lerp(1,1.3,sm(lin(t,a-.4,AT('pay2')))));
 }
 if(t<AT('pay3')-.05){ // the love letter from the bank
  let w=full('#D9698F')+[...Array(12)].map((_,i)=>{const p=(t*.35+i/12)%1;return G(100+i*160,1150-p*1300,.8+i%3*.4,`<path d="M0,30 C-60,-15 -30,-60 0,-28 C30,-60 60,-15 0,30Z" fill="#F08FB0"/>`,Math.sin(t*2+i)*14)}).join('');
  w+=G(960,250,ob(lin(t,AT('pay2')-.05,AT('pay2')+.3)),Rc('#fff',-560,-150,1120,300,46)+E('#2F6E4E',420,0,86,86)+TXa('بنك',420,18,54,'#fff')+TXa('عميلنا العزيز',-60,-35,76)+TXa('تم إيداع 10,000 جنيه',-60,70,74,'#2F6E4E'),Math.sin(t*2)*1.5);
  w+=C('cactus',{x:960,y:1500,s:1.7,noShadow:1,arms:{l:[150,-34,34],r:[150,-34,34]},head:{face:'fHappy'}});
  if(t>mid('pay2',.6))w+=SHOUT(lin(t,mid('pay2',.6),mid('pay2',.7)),400,700,'عمرهم ما سألوا عليك',50,'#FFF3DC',INK,-6);
  return w;
 }
 if(t<AT('pay5')-.02){ // the door-phone: he comes down the red carpet
  const p3=AT('pay3'),op=sm(lin(t,p3-.05,p3+.45)),wk=lin(t,p3+.4,END('pay3')+.1),ph=t*9;
  let w=GOLD(t)+Rc('#1E1E28',610,30,700,850,70)+Rc('#FFE9A0',650,80,620,790,34);
  w+=CARPET(ob(lin(t,p3+.2,p3+.6)));
  const wl=wk<1?walkLegs(ph,1):{legs:{l:[-4,0,0],r:[6,0,0]},bob:0,swing:0};
  w+=SALT({x:960+(wk<1?Math.sin(ph)*8:0),y:lerp(850,1010,wk),s:lerp(.95,1.42,wk),legs:wl.legs,arms:on('pay4')?{l:[70,40,30],r:[75+Math.sin(t*5)*6,-14,42]}:{l:[20+wl.swing,8,38],r:[130+Math.sin(t*9)*18,-10,42]}});
  if(op<1){w+=`<g><rect x="650" y="80" width="${f2(310*(1-op))}" height="790" fill="#3B4A78" stroke="${INK}" stroke-width="6"/><rect x="${f2(1270-310*(1-op))}" y="80" width="${f2(310*(1-op))}" height="790" fill="#3B4A78" stroke="${INK}" stroke-width="6"/></g>`}
  w+=C('cactus',{x:290,y:1060,s:1.15,arms:{l:[150,-10,38],r:[150+Math.sin(t*14)*10,-10,38]},head:{face:on('pay4')?'fHappy':'fLaugh'},bob:-Math.abs(Math.sin(t*7))*8});
  w+=[...Array(26)].map((_,i)=>{const p=(t*.45+i/26)%1;return `<rect x="${(i*337)%1900}" y="${f2(-40+p*1160)}" width="18" height="28" fill="${['#FFE15A','#E8433A','#7FBF6A','#8FD0FF'][i%4]}" transform="rotate(${f2(p*700+i*40)} ${(i*337)%1900+9} ${f2(-26+p*1160)})"/>`}).join('');
  if(!on('pay4',-.15))w+=SHOUT(lin(t,mid('pay3',.5),mid('pay3',.62)),1610,300,'10,000 جنيه',66,'#2F6E4E','#fff',6);
  const k=sm(lin(t,AT('pay4')-.15,AT('pay4')+.25));return camAt(w,lerp(960,985,k),lerp(540,470,k),lerp(1,1.55,k));
 }
 if(t<AT('pay6')-.05){let w=GOLD(0).replace(/#F2B84B/g,'#5A4A8C')+C('cactus',{x:960,y:1210,s:1.8,noShadow:1,arms:{l:[14,8],r:[14,8]},head:{face:'fSmug',rot:-3}});return camAt(w,960,500,lerp(1,1.12,lin(t,AT('pay5'),END('pay5')+.2)))}
 // empty wallet
 const q=AT('pay6'),drop=(id,f)=>lin(t,mid('pay6',f),mid('pay6',f)+.35);const c1=drop(0,.38),c2=drop(0,.62);
 let w=full(NV)+`<rect x="-500" y="800" width="3000" height="900" fill="${NV3}"/>`+TXa('يوم 10',400,250,120,YL,14);
 const open=ob(lin(t,q,q+.35));
 w+=G(960,520,1,P('#6B3E24','M-330,-20 L330,-20 L300,200 Q0,250 -300,200Z')+`<g transform="translate(0 -20) scale(1 ${f2(-Math.max(.05,open))})">${P('#8A5230','M-330,0 L330,0 L300,190 Q0,230 -300,190Z')}</g>`+L('M-290,25 H290',5,'#3E2414'),0);
 if(c1>0)w+=COIN(780,lerp(480,850,c1*c1)-Math.abs(Math.sin(lin(t,mid('pay6',.38)+.35,mid('pay6',.38)+.75)*3.14))*70,1.5);
 if(c2>0)w+=G(1130,lerp(480,850,c2*c2)-Math.abs(Math.sin(lin(t,mid('pay6',.62)+.35,mid('pay6',.62)+.75)*3.14))*60,1.2,`<circle cx="-40" r="34" fill="none" stroke="${INK}" stroke-width="28"/><circle cx="-40" r="34" fill="none" stroke="#C9B27A" stroke-width="15"/>`+Rc('#C9B27A',-8,-9,110,18,4)+Rc('#C9B27A',70,4,16,28,2),20);
 if(c2>=1)w+=G(1300,740,ob(lin(t,mid('pay6',.8),mid('pay6',.9))),TXa('؟',0,0,150,YL,16));
 // a moth flies out
 const m=lin(t,q+.3,END('pay6')+.4);w+=G(960+Math.sin(m*9)*230,430-m*330,1.2,`<g transform="scale(${f2(.4+.6*Math.abs(Math.sin(t*22)))} 1)">${E('#D9D2C2',-24,0,24,17)}${E('#D9D2C2',24,0,24,17)}</g>`+E('#8C8272',0,4,7,18));
 return camAt(w,960,560,lerp(1.02,1.14,lin(t,q,END('pay6'))));
},
case(t){
 const c2=AT('case2'),c3=AT('case3');
 if(t<c2-.05){let w=cork();[['rent','الإيجار',.42],['el','الكهربا',.56],['bus','المواصلات',.68]].forEach(([ic,n,f],i)=>{const a=lerp(AT('case1'),mid('case1',f),.55)+i*.12,k=ob(lin(t,a,a+.3)),x=1500-i*540;w+=G(x,lerp(-500,500,k),1,Rc('#FFF8E6',-190,-240,380,480,8)+G(0,-110,1.25,ICONS[ic]())+TXa(n,0,60,62)+L('M-130,100 H130 M-130,130 H90',6,'#C9BFA8')+PIN(0,-225),[-4,3,-3][i])+STAMPT(x,680,lin(t,mid('case1',.8)+i*.13,mid('case1',.8)+i*.13+.14),'براءة','#2F8A4E',.85,-9)});
  w+=G(960,120,ob(lin(t,AT('case1')+.2,AT('case1')+.5)),Rc('#2F6E4E',-330,-62,660,118,20)+TXa('7,000 جنيه: معاهم إيصال',0,20,54,'#fff'));return camAt(w,960+shake(t,mid('case1',.8)+.14,.4,9),540,lerp(1,1.05,lin(t,AT('case1'),c2)))}
 if(t<c3-.05){let w=room()+LIGHT(960,190,swing(4),560).back;const n=9;for(let i=0;i<n;i++){const g=lerp(mid('case2',.42),END('case2'),(n-1-i)/n),gone=t>g;if(!gone)w+=NOTE(960,820-i*52,1.9,(i%2?3:-3));w+=PUFF(960,820-i*52,lin(t,g,g+.35))}
  w+=LIGHT(960,150,swing(4)).front+SHOUT(lin(t,c2+.15,c2+.4),400,320,'فاضل 3,000',72,RD,'#fff',-6);return camAt(w,960,560,lerp(1,1.12,lin(t,c2,c3)))}
 let w=cork();const ps=[[430,'ice','التلج'],[850,'egg','البيضة'],[1270,'falafel','الطعمية']];
 ps.forEach(([x,k,n],i)=>{const a=c3+.1+i*.12;w+=G(0,lerp(-700,0,ob(lin(t,a,a+.3))),1,PHOTO(k,x,430,[-4,3,-3][i],n,{s:1.25,face:'fNerv'}))});
 const sh=sm(lin(t,mid('case3',.52),mid('case3',.66)));
 if(sh<1)w+=PHOTO('cactus',lerp(1650,2150,sh),lerp(470,700,sh*sh),lerp(4,70,sh),'أنا',{s:1.1,face:'fSmug'});
 w+=STRING([[1270,238],[1060,275],[850,238],[640,275],[430,238],[250,330],[250,700],[620,850]],lin(t,mid('case3',.3),mid('case3',.7)));
 w+=C('cactus',{x:1740,y:1400,s:1.2,noShadow:1,flip:1,arms:{r:[lerp(15,165,Math.sin(lin(t,mid('case3',.45),mid('case3',.7))*3.14)),-14,46],l:[14,8]},head:{face:'fSmug'}});
 w+=SHOUT(lin(t,mid('case3',.74),mid('case3',.82)),800,850,'كانوا 4',100,YL,INK,-5);
 return camAt(w,960,540,lerp(1,1.04,lin(t,c3,END('case3'))));
},
fal(t){
 const L1=LIGHT(960,165,swing(6)),f6=AT('fal6'),f5=AT('fal5');
 const wide=()=>room()+L1.back+Fa({x:980,y:1120,s:1.3,noShadow:1,arms:on('fal4')&&t<END('fal4')?{l:[70,20],r:[118,-10,38]}:{l:[50,16],r:[62,18,36]},head:{face:t<AT('fal2')?'fProud':'fRest'}})+table()+G(1290,732,1,CUPR(0,'طعمية',1),4)+L1.front;
 if(t<AT('fal2')-.05)return camAt(wide()+C('cactus',{x:300,y:1190,s:1.6,noShadow:1,arms:{l:[14,8],r:[92,-10,44]},head:{face:'fSkep'}})+SHOUT(lin(t,AT('fal1')+.4,AT('fal1')+.6),1600,260,'المشتبه فيه 1',58,YL,INK,4),960,540,lerp(1,1.06,lin(t,AT('fal1')-.4,AT('fal2'))));
 if(t<AT('fal3')-.03)return camAt(wide(),980,500,2.05);
 if(t<AT('fal4')-.05){ // the report being written
  if(t<mid('fal3',.42)){const k=lin(t,AT('fal3')+.2,mid('fal3',.36));let w=full('#6B3E24')+G(960,560,1,Rc('#F3E6C4',-420,-440,840,880,10)+TXa('محضر رقم 05',0,-300,88,RD)+L('M-330,-240 H330',6,'#C9BFA8')+TXa('الاسم:',250,-80,84)+(k>0?TXa('الطعمية'.slice(0,Math.ceil(k*7)),-80,-80,130,'#1F3E8A'):'')+L('M-330,60 H330 M-330,160 H330 M-330,260 H200',5,'#D9CDB0'),-3);w+=G(lerp(1080,700,k)+Math.sin(t*40)*6,520,2.2,PEN(),28);return camAt(w,960,540,1.05)}
  return camAt(wide()+C('cactus',{x:300,y:1190,s:1.6,noShadow:1,arms:{l:[14,8],r:[lerp(92,110,Math.abs(Math.sin(t*5))),-10,44]},head:{face:'fSkep'}})+SHOUT(lin(t,mid('fal3',.62),mid('fal3',.7)),1560,480,'60 جنيه في اليوم',56,YL,INK,5),960,540,1.05)}
 if(t<f5-.03)return camAt(wide()+[0,1,2].map(i=>{const p=(t*.7+i/3)%1;return L(`M${1270+i*22},${590-p*90} q14,-22 0,-44`,6,'#fff').replace('/>',` opacity="${f2(1-p)}"/>`)}).join(''),1020,520,lerp(1.8,1.95,lin(t,AT('fal4'),f5)));
 if(t<AT('fal7')-.05){ // close on the cup: slow turn until the word shows
  const k=sm(lin(t,END('fal5')+.05,f6+.25));let w=full(NV)+cone(960,-60,960,760,1)+`<rect x="-500" y="860" width="3000" height="700" fill="#8A5230" stroke="${INK}" stroke-width="8"/>`+G(960,570,1,CUPR(k,'طعمية',3.1));
  w+=CARM([[1900,1000],[1500,760],[1175,600]],40).replace('#F07E74','#F2B84B')+E('#F2B84B',1165,600,44,36);
  if(t>f6)w+=Fa({x:380,y:1330,s:1.9,noShadow:1,arms:{l:[14,8],r:[14,8]},head:{face:'fSad',rot:12}});
  return camAt(w,960,560,lerp(1,1.12,lin(t,f5,AT('fal7'))))}
 let w=full(NV)+cork().replace(/<circle/g,'<circle');w+=PHOTO('falafel',560,520,-4,'الطعمية',{s:1.9,face:'fSad'});w+=G(1260,430,1,Rc('#FFF8E6',-330,-150,660,300,10)+TXa('15 يوم × 60 جنيه',0,24,78)+PIN(0,-130),2)+STAMPT(1260,740,lin(t,mid('fal7',.62),mid('fal7',.62)+.14),'900 جنيه',RD,1.1,-6);return camAt(w,960+shake(t,mid('fal7',.62)+.14,.3,12),540,1.02);
},
egg(t){
 const L1=LIGHT(960,150,swing(6)),e4=AT('egg4');const xs=[470,595,720,1200,1325,1450];
 const base=o=>{let w=room()+L1.back+C('egg',Object.assign({x:960,y:1120,s:1.36,noShadow:1},o))+table();xs.forEach((x,i)=>w+=BOTTLE(x,745,lin(t,mid('egg1',.45)+i*.1,mid('egg1',.45)+i*.1+.3),i%2?3:-3));return w+L1.front};
 if(t<AT('egg2')-.05)return camAt(base({arms:{l:[40,20],r:[40,20]},head:{face:'fNerv'}})+SHOUT(lin(t,AT('egg1')+.4,AT('egg1')+.6),1600,260,'المشتبه فيها 2',58,YL,INK,4),960,540,lerp(1,1.06,lin(t,AT('egg1'),AT('egg2'))));
 if(t<AT('egg3')-.05){const s=Math.max(0,59-Math.floor((t-AT('egg2'))*14)%60);let w=base({arms:{l:[125+Math.sin(t*22)*10,-14,38],r:[125-Math.sin(t*22)*10,-14,38]},head:{face:'fScared'}});w=camAt(w,960+Math.sin(t*50)*3,540,1.5);w+=`<rect width="1920" height="1080" fill="${RD}" opacity="${f2(.13+.13*Math.sin(t*16))}"/>`+G(1580,300,1.35+.06*Math.sin(t*16),Rc('#1E1E28',-200,-120,400,230,22)+`<text x="0" y="44" text-anchor="middle" font-family="GS" font-size="130" fill="${RD}">02:${String(s).padStart(2,'0')}</text>`,5)+G(1580,520,1,TXa('العرض هيخلص!',0,0,60,'#fff',10));return w}
 if(t<END('egg3')+.1)return camAt(room()+C('cactus',{x:960,y:1210,s:1.8,noShadow:1,arms:{l:[14,8],r:[14,8]},head:{face:'fDroop'}}),960,480,lerp(1.02,1.14,lin(t,AT('egg3'),END('egg3'))));
 if(t<e4-.05){const k=sm(lin(t,END('egg3')+.1,e4-.5)),g=lin(t,e4-.62,e4-.15);let w=base({arms:{l:[14,8],r:[14,8]},head:{face:'fRest'}});w+=g>0&&g<1?G(985,395,.2+1.5*Math.sin(g*3.14),`<path d="M0,-60 L12,-12 L60,0 L12,12 L0,60 L-12,12 L-60,0 L-12,-12Z" fill="#fff" stroke="${INK}" stroke-width="4"/>`,g*90):'';return camAt(w,960,lerp(640,400,k),lerp(1.7,2.7,k))}
 if(t<AT('egg5')-.05){let w=room()+L1.back+C('egg',{x:760,y:1300,s:1.75,noShadow:1,arms:{l:[20,10],r:[112,-16,48]},head:{face:'fRest'}})+G(1330,560,2.6+.05*Math.sin(t*5),shampoo(),6);if(t>mid('egg4',.35))w+=`<ellipse cx="1330" cy="535" rx="${130}" ry="80" fill="none" stroke="${YL}" stroke-width="12"/>`;return camAt(w,960,560,lerp(1,1.07,lin(t,e4,END('egg4'))))}
 let w=cork()+PHOTO('egg',560,520,4,'البيضة',{s:1.9,face:'fSad'})+G(1260,430,1,Rc('#FFF8E6',-330,-150,660,300,10)+TXa('6 علب × 100 جنيه',0,24,78)+PIN(0,-130),-2)+STAMPT(1260,740,lin(t,AT('egg5')+.35,AT('egg5')+.49),'600 جنيه',RD,1.1,-6);return camAt(w,960+shake(t,AT('egg5')+.49,.3,12),540,1.02);
},
ice(t){
 const L1=LIGHT(700,130,swing(5),560),i4=AT('ice4');const melt=.15+.85*lin(t,AT('ice2'),END('ice5'));
 const iceC=o=>PUD(620,1060,melt)+C('ice',Object.assign({x:620,y:1080,s:1.42,sq:lerp(1,.86,melt),noShadow:1},o));
 const phone=(o={})=>{const f=o.smirk||0;return G(o.x||1340,560,1,Rc('#2B2B33',-250,-440,500,880,56)+Rc('#DCEBF8',-220,-395,440,785,28)+E('#FFD45A',0,-170,125,125)+(f?L('M-68,-195 h40 M28,-195 h40',10)+E(INK,-42,-186,9,9)+E(INK,54,-186,9,9)+L('M-46,-122 Q12,-82 58,-138',11):L('M-62,-195 q18,16 36,0 M26,-195 q18,16 36,0',10)+L('M-48,-95 Q0,-140 48,-95',10)+`<g transform="translate(0 ${f2((t*60)%90)})">${P('#9AD8F0','M62,-170 q-18,32 0,46 q18,-14 0,-46z')}</g>`)+TXa('هتوحشنا...',0,50,76)+Rc('#2F6E4E',-175,110,350,100,50)+TXa('أفضل معاكم',0,176,50,'#fff')+TXa('إلغاء',0,290,24,'#8A97A5'),4)};
 if(t<AT('ice2')-.05){let w=room()+L1.back+iceC({arms:{l:[24,10],r:[30,10]},head:{face:'fNerv'}})+L1.front;[['أفلام',RD],['مزيكا','#7B5BA8'],['تخزين','#5B8BD6'],['يوجا','#2F8A4E']].forEach(([n,c],i)=>{const a=lerp(mid('ice1',.25),mid('ice1',.8),i/3);const k=lin(t,a,a+.25);if(k>0)w+=G(1180+(i%2)*370,330+Math.floor(i/2)*370,ob(k),Rc(c,-150,-140,300,280,54)+TXa(n,0,30,84,'#fff')+G(130,-125,.8,`<circle r="52" fill="#fff" stroke="${INK}" stroke-width="7"/><g transform="rotate(${f2(t*220)}) scale(.62)">${ICONS.sub()}</g>`))});return w+SHOUT(lin(t,AT('ice1')+.2,AT('ice1')+.4),310,170,'المشتبه فيه 3',58,YL,INK,-4)}
 if(t<AT('ice3')-.03)return camAt(room()+L1.back+iceC({arms:{l:[60,30],r:[60,30]},head:{face:'fSad',rot:8}})+L1.front+SWEAT(620,620,t,3,1),640,560,1.7);
 if(t<i4-.03)return camAt(room()+C('cactus',{x:960,y:1210,s:1.8,noShadow:1,arms:{l:[14,8],r:[100,-14,40]},head:{face:'fSkep'}}),960,480,1.1);
 if(t<AT('ice5')-.05){let w=room()+L1.back+iceC({arms:{l:[24,10],r:[78,14,40]},head:{face:'fSad',rot:6}})+SWEAT(610,560,t,3,1)+L1.front;const k=ob(lin(t,mid('ice4',.12),mid('ice4',.22)));w+=phone({x:lerp(2300,1340,k)});const z=sm(lin(t,mid('ice4',.35),mid('ice4',.5)))-sm(lin(t,mid('ice4',.66),mid('ice4',.76)));const z2=sm(lin(t,mid('ice4',.7),mid('ice4',.8)));return camAt(w,960+380*z-300*z2,540,1+.55*z+.45*z2)}
 let w=room()+phone({x:760,smirk:t>mid('ice5',.5)})+STAMPT(1420,480,lin(t,AT('ice5')+.25,AT('ice5')+.39),'400 جنيه',RD,1.1,-6);return camAt(w,960+shake(t,AT('ice5')+.39,.3,12),540,lerp(1,1.06,lin(t,AT('ice5'),END('ice5'))));
},
cam(t){
 const c2=AT('cam2'),c3=AT('cam3'),c4=AT('cam4'),c5=AT('cam5');
 if(t<c2-.05){let w=cork();[['falafel','900',.02],['egg','600',.14],['ice','400',.26]].forEach(([k,n,f],i)=>{const a=mid('cam1',f);const x=1560-i*430;w+=G(0,lerp(-700,0,ob(lin(t,a,a+.25))),1,PHOTO(k,x,320,[3,-3,2][i],n+' جنيه',{s:1.12,face:'fSad'}))});
  const s=lin(t,mid('cam1',.42),mid('cam1',.48));w+=G(1200,760,ob(s),Rc('#FFF8E6',-330,-110,660,210,10)+TXa('المجموع 1,900',0,25,88))+G(480,760,ob(lin(t,mid('cam1',.62),mid('cam1',.68))),Rc(RD,-330,-110,660,210,10)+TXa('فاضل 1,100 ؟',0,25,92,'#fff'),-3);return camAt(w,960,540,lerp(1,1.04,lin(t,AT('cam1'),c2)))}
 const scr=(o)=>{let s=full('#0E2A1C');for(let x=0;x<1920;x+=130)for(let y=0;y<600;y+=130)s+=`<rect x="${x}" y="${y}" width="130" height="130" fill="none" stroke="#1B4A32" stroke-width="4"/>`;s+=`<rect y="600" x="-500" width="3000" height="900" fill="#143A27"/><rect y="600" x="-500" width="3000" height="40" fill="#1F5A3C"/>`;
  const sw=Math.sin(t*2)*6,b='#1F6B45';if(o.fig)s+=`<g transform="translate(${f2(o.dx||0)} 0) rotate(${f2(sw*.15)} 800 1100)"><circle cx="1000" cy="640" r="${f2(260+Math.sin(t*9)*12)}" fill="#7CFFB2" opacity=".16"/><g stroke="#07150E" stroke-width="9" stroke-linejoin="round"><path d="M560,1300 Q590,700 690,560 Q700,360 800,340 Q905,350 915,560 Q1010,700 1050,1300Z" fill="${b}"/><path d="M745,500 Q800,430 862,500 Q872,590 805,610 Q735,590 745,500Z" fill="#07150E"/><circle cx="780" cy="530" r="9" fill="#C8FFE0" stroke="none"/><circle cx="828" cy="530" r="9" fill="#C8FFE0" stroke="none"/><rect x="960" y="560" width="84" height="150" rx="14" fill="#C8FFE0" transform="rotate(-10 1000 640)"/></g><g transform="translate(815 300) rotate(${f2(sw)})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-34" rx="22" ry="31" transform="rotate(${a})" fill="#8FFFC0" stroke="#07150E" stroke-width="7"/>`).join('')}<circle r="17" fill="#0E2A1C" stroke="#07150E" stroke-width="6"/></g></g>`;return s};
 const over=()=>{let s='';for(let y=0;y<1080;y+=9)s+=`<rect y="${y}" width="1920" height="3" fill="#000" opacity=".22"/>`;const yb=(t*260)%1300-100;s+=`<rect y="${f2(yb)}" width="1920" height="70" fill="#A8FFD0" opacity=".07"/>`+TXa('كاميرا المطبخ',1610,110,58,'#A8FFD0')+(Math.floor(t*2)%2?'':`<circle cx="1850" cy="92" r="17" fill="${RD}"/>`)+`<text x="70" y="110" font-family="monospace" font-weight="bold" font-size="58" fill="#A8FFD0">02:0${Math.min(9,Math.floor((t-c2)/4))} AM</text>`;return s};
 if(t<c3-.05){const pw=lin(t,c2+.5,c2+.62);const st=t<c2+1.0;let inner;if(pw<=0)inner=full('#07150E');else if(st){inner=full('#0E2A1C');for(let i=0;i<260;i++){const r=Math.abs(Math.sin(i*91.7+Math.floor(t*30)*7.3)*43758)%1,r2=Math.abs(Math.sin(i*37.1+Math.floor(t*30)*3.1)*91237)%1;inner+=`<rect x="${f2(r*1920)}" y="${f2(r2*1080)}" width="${20+i%5*22}" height="9" fill="#A8FFD0" opacity="${f2(.2+.6*r)}"/>`}}else inner=scr({fig:0});
  const k=sm(lin(t,mid('cam2',.62),END('cam2')+.1));return camAt(full('#0A0D1C')+Rc('#2B2B33',-60,-60,2040,1200,60)+`<clipPath id="crt"><rect width="1920" height="1080" rx="30"/></clipPath><g clip-path="url(#crt)">${inner}${pw>0?over():''}</g>`+Rc('#1E1E28',860,1140,200,90),960,560,lerp(.72,1,k))}
 const zk=t<c4?[1,960,540]:t>=c5-.1?[4.2,815,330]:t>mid('cam4',.86)?[3.1,815,400]:t>mid('cam4',.62)?[2.1,830,460]:[1.25,870,540];
 const blur=t<c4?0:t<mid('cam4',.86)?9:t<c5?14:Math.max(0,16*(1-lin(t,c5+.1,mid('cam5',.62))));
 let w=scr({fig:1,dx:t<c4?lerp(-900,0,sm(lin(t,c3-.05,c3+.5))):0});
 w=`<filter id="bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${f2(blur)}"/></filter><g ${blur>.4?'filter="url(#bl)"':''}>${camAt(w,zk[1],zk[2],zk[0])}</g>`+over();
 if(t<c4){[['ساندوتش: 60',.18],['توصيل: 40',.48],['المسافة: 12 متر',.7]].forEach(([x,f],i)=>{const k=lin(t,mid('cam3',f),mid('cam3',f)+.2);if(k>0)w+=G(1480,430+i*140,ob(k),Rc(i===2?RD:'#A8FFD0',-260,-60,520,116,14)+TXa(x,0,20,60,i===2?'#fff':'#0E2A1C'))})}
 else if(t<c5-.1){if(t<mid('cam4',.6)){const n=Math.min(11,1+Math.floor(lin(t,c4,c4+.6)*10.99));w+=G(1450,560,1,`<text text-anchor="middle" font-family="GS" font-size="330" fill="#A8FFD0" stroke="#07150E" stroke-width="22" paint-order="stroke">${n}</text>`+TXa('ليلة',0,130,110,'#A8FFD0',14,'#07150E'))}}
 if(t>mid('cam5',.6)){const k=ob(lin(t,mid('cam5',.6),mid('cam5',.72)));w+=G(960,480,k,`<path d="M-330,-200 V-330 H-200 M200,-330 H330 V-200 M330,200 V330 H200 M-200,330 H-330 V200" fill="none" stroke="${RD}" stroke-width="16"/>`)}
 return w;
},
turn(t){
 const a=AT('turn1'),s0=SCENES[7][0],lk=ob(lin(t,s0+.15,s0+.75));const ch=ob(lin(t,AT('turn2')+.1,AT('turn2')+.55)),sit=t>AT('turn2')+.42;
 let w=room();const rot=lerp(38,-40,lk);
 w+=`<g transform="rotate(${f2((1-lk)*62)} 1075 -300)"><path d="M1045,215 L1120,130 L1840,1080 L1180,1080Z" fill="#FFF0B8" opacity=".34"/></g>`+(lk>.8?`<ellipse cx="1500" cy="1040" rx="300" ry="46" fill="#FFF0B8" opacity=".3"/>`:'')+lamp(1075,170,rot);
 const pt=lk>.6,f=pt?'fShock':'fRest';const ar=pt?r=>({l:[14,8],r:[r,-8,40]}):()=>({l:[14,8],r:[14,8]});
 w+=C('egg',{x:290,y:1000,s:1.2,arms:ar(88),head:{face:f}})+C('ice',{x:560,y:1010,s:1.2,arms:ar(92),head:{face:f}})+Fa({x:830,y:1000,s:1.2,arms:on('turn2')?{l:[14,8],r:[100+Math.sin(t*6)*8,-8,42]}:ar(90),head:{face:'fProud'}});
 if(ch>0){const x=lerp(900,0,ch);w+=G(x,0,1,Rc('#8A5230',1340,640,34,400,6)+Rc('#A8673A',1340,850,240,34,6)+Rc('#8A5230',1546,880,30,160,6))}
 w+=C('cactus',{x:1450,y:1040,s:1.25,sit:sit?14:0,arms:on('turn1')&&!sit?{l:[40,10],r:[60+Math.sin(t*7)*12,-10,38]}:pt?{l:[125,-14,38],r:[125,-14,38]}:{l:[14,8],r:[14,8]},head:{face:sit||t<a?'fShock':'fWink'}});
 const z=sm(lin(t,a-.15,a+.15))-sm(lin(t,END('turn1')+.05,END('turn1')+.3));return camAt(w,lerp(960,1450,z),lerp(540,440,z),1+.75*z);
},
conf(t){
 const c2=AT('conf2'),c3=AT('conf3');
 if(t<c2-.05){let w=room()+LIGHT(1300,150,0,420).back+C('egg',{x:560,y:1180,s:1.55,arms:{l:[14,8],r:[92+Math.sin(t*16)*6,-8,46]},head:{face:'fAngry'}})+Rc('#8A5230',1300,640,34,440,6)+Rc('#A8673A',1300,850,260,34,6)+C('cactus',{x:1410,y:1050,s:1.25,sit:14,arms:{l:[20,8],r:[20,8]},head:{face:'fDroop'}});
  w+=G(1000,300,ob(lin(t,AT('conf1')+.4,AT('conf1')+.65)),Rc('#8FCBEA',-170,-160,340,300,10)+`<rect x="-120" y="0" width="240" height="135" fill="#F2B84B" stroke="${INK}" stroke-width="6"/>`+Rc('#fff',-110,-20,220,56,6)+TXa('سندوتشات',0,22,40,RD)+L('M0,-160 V-24 M-170,-60 H170',7));return camAt(w,960,540,lerp(1,1.06,lin(t,AT('conf1'),c2)))}
 const sp=sm(lin(t,mid('conf2',.45),c3));const big=on('conf5',-.1)?sm(lin(t,AT('conf5')-.1,AT('conf5')+.3)):0;
 const words=['هي','جت','على','دي؟'],pos=[[930,250],[850,340],[955,425],[870,530]];let n=0;words.forEach((_,i)=>{if(t>c3+CW[i])n=i+1});
 let w=room()+MIR(.82*sp,C('spray',{x:lerp(1180,1060,big),y:lerp(1075,1240,big),s:lerp(1.55,1.95,big),noShadow:1,arms:{l:[120+Math.sin(t*3)*5,-22,40],r:[big?70:14,8]},head:{face:'fSmug'}}));
 w+=cone(560,-40,560,420,1);
 w+=C('cactus',{x:lerp(560,470,big),y:1300,s:1.8,noShadow:1,arms:on('conf2')&&t<END('conf2')?{l:[110,-14,38],r:[110,-14,38]}:{l:[20,8],r:[20,8]},head:{face:t<c3?'fShock':'fDroop',rot:-n*3.2}});
 if(t<AT('conf5')-.1)words.forEach((x,i)=>{const a=c3+CW[i],k=lin(t,a,a+.22);if(k<=0)return;const fl=Math.sin(t*2+i)*8;w+=PUFF(pos[i][0],pos[i][1],lin(t,a,a+.5),'#C9A6FF')+G(lerp(1090,pos[i][0],sm(k)),pos[i][1]+fl,ob(k),TXa(x,0,0,76+i*8,'#C9A6FF',12,INK),-6+i*4)});
 if(on('conf4'))w+=SHOUT(lin(t,mid('conf4',.62),mid('conf4',.7))*(1-big),1240,880,'4 كلمات = 3,000 جنيه',74,RD,'#fff',-3);
 return camAt(w,lerp(960,1080,big),540,lerp(1,1.12,big)+.04*lin(t,c2,END('conf4')));
},
law(t){
 const l1=AT('law1'),l2=AT('law2'),l3=AT('law3');
 if(t<l2-.05){const hf=mid('law1',.36),hs=mid('law1',.7);let w=full('#24463A')+G(960,120,ob(lin(t,l1,l1+.25)),TXa('قانون الفكّة',0,30,120,YL,16));
  w+=L('M960,220 V1000',8,'#3E7A5E');
  if(t>hf-.1){w+=G(1440,500,ob(lin(t,hf-.1,hf+.15)),NOTE(0,0,3,-4)+`<g transform="translate(${f2(Math.sin(t*2.4)*150)} ${f2(20+Math.cos(t*2.4)*30)})">${L('M70,70 L150,150',26,'#5B4A3E')}<circle r="92" fill="#DCEBF8" fill-opacity=".45" stroke="${INK}" stroke-width="14"/></g>`)+G(1440,850,1,TXa('الكبير: بتفكّر فيه',0,0,82,'#fff',12))}
  if(t>hs-.1){for(let i=0;i<9;i++){const p=((t-hs)*1.1+i/9)%1;if(t-hs+.1>i*.05)w+=COIN(330+(i*83)%360,260+p*480,1.1)}w+=G(480,850,1,TXa('الصغير: بتفُكّه',0,0,82,YL,12))}
  return w}
 if(t<l3-.05){const h=mid('law2',.52);
  if(t<h){let w=full('#2C5E8A')+[0,1,2,3].map(i=>{const x=1650-i*460,k=ob(lin(t,l2+i*.28,l2+i*.28+.22));return G(x,360,k,Rc('#FFF3DC',-170,-130,340,300,8)+P(['#C8433A','#F2B84B','#2F8A4E','#7B5BA8'][i],'M-190,-130 L190,-130 L170,-50 L-170,-50Z')+Rc('#8FCBEA',-130,-20,150,120)+Rc('#5B4A3E',50,-20,90,190)+TXa('محل '+(i+1),0,-75,50,'#fff'))}).join('')+`<rect x="-500" y="560" width="3000" height="900" fill="#58626E" stroke="${INK}" stroke-width="6"/>`;
   const k=lin(t,l2,h-.35),wl=walkLegs(t*16,1.3);w+=C('cactus',{x:lerp(1850,420,k),y:1000,s:1.05,flip:1,legs:wl.legs,arms:{l:[20+wl.swing,8],r:[20-wl.swing,8]},bob:wl.bob,head:{face:'fDet'}});w+=SHOUT(lin(t,h-.75,h-.55),1300,820,'وفّرت 50 جنيه!',84,'#2F8A4E','#fff',-4);return w}
  let w=full('#3B4A78');const n=Math.round(3000*sm(lin(t,h+.05,END('law2')-.5))/60)*60;w+=P('#4E62A0','M480,150 L1440,150 L1400,820 Q960,960 520,820Z')+`<path d="M520,200 L1400,200" stroke="#F2B84B" stroke-width="8" stroke-dasharray="26 16"/>`+P(INK,'M850,810 L890,770 L960,800 L1030,765 L1080,815 L1010,860 L920,855Z');
  for(let i=0;i<9;i++){const p=((t-h)*1.2+i/9)%1;if(t-h>i*.06)w+=COIN(900+(i*61)%150,830+p*p*380,.95)}
  w+=G(960,480,1,`<text text-anchor="middle" direction="ltr" font-family="GS" font-size="210" fill="#fff" stroke="${INK}" stroke-width="18" paint-order="stroke">-${n.toLocaleString('en-US')}</text>`+TXa('جنيه',0,120,90,YL,12));return camAt(w,960+Math.sin(t*40)*2,540,1.03)}
 let w=room()+LIGHT(960,120,swing(5),520).back+Fa({x:760,y:1230,s:1.75,noShadow:1,arms:{l:[14,8],r:[112,-16,48]},head:{face:'fSad'}})+G(1290,560,1,CUPR(1,'طعمية',2.3),-4);return camAt(w,960,540,1.02);
},
truth(t){
 const t2=AT('truth2');
 if(t<t2-.1){ // the city at night, windows switching off one by one
  let w=full('#161B38')+`<circle cx="1560" cy="210" r="80" fill="#FFF3DC"/>`+[...Array(30)].map((_,i)=>`<circle cx="${(i*377)%1920}" cy="${(i*149)%420}" r="${2+i%3}" fill="#fff" opacity="${f2(.4+.4*Math.sin(t*2+i))}"/>`).join('');
  const B=[[0,430,300],[300,300,260],[560,480,320],[880,260,290],[1170,400,340],[1510,330,420]];let id=0;const a=AT('truth1'),e=END('truth1');
  B.forEach(([x,y,bw],b)=>{w+=Rc(['#2A3160','#333B70','#252B55'][b%3],x,y,bw,900,0);for(let yy=y+50;yy<1000;yy+=115)for(let xx=x+34;xx<x+bw-70;xx+=88){id++;const r=Math.abs(Math.sin(id*12.9)*43758)%1;const off=r>.25&&t>lerp(a+.8,e+.2,r);const lit=r>.12&&!off;w+=`<rect x="${xx}" y="${yy}" width="52" height="66" rx="4" fill="${lit?'#FFC96B':'#1B2147'}" stroke="${INK}" stroke-width="5"/>`}});
  return camAt(w,960,lerp(620,520,sm(lin(t,a-.5,e))),lerp(1.18,1,sm(lin(t,a-.5,e))))}
 let w=PL.kitchen(t)+`<rect x="-3000" y="-2000" width="8000" height="5000" fill="#2A1B3A" opacity=".62"/>`+`<rect x="-500" y="1000" width="3000" height="700" fill="#4A3230" stroke="${INK}" stroke-width="6"/>`;
 w+=`<ellipse cx="960" cy="760" rx="760" ry="560" fill="#FFB45A" opacity=".16"/><ellipse cx="960" cy="800" rx="480" ry="380" fill="#FFC97A" opacity=".18"/>`+DUST(t);
 [[380,1040,-12],[560,1060,8],[1330,1050,14],[1530,1035,-8],[1180,1064,-20],[740,1066,24]].forEach(([x,y,r],i)=>w+=G(x,y,.8,Rc('#FFF8E6',-60,-26,120,52,4)+L('M-40,-8 H40 M-40,8 H10',5,'#C9BFA8'),r));
 w+=Rc('#8A5230',860,850,220,190,8);
 const k=on('truth3',-.2);w+=C('cactus',{x:930,y:1045,s:1.25,sit:14,noShadow:1,arms:k?{l:[20,10],r:[20,10]}:{l:[24,10],r:[68,30,34]},head:{face:'fDroop',rot:k?-3:5},hold:k?{}:{r:Rc('#FFF8E6',-40,-60,80,120,4)+L('M-24,-34 H24 M-24,-10 H24 M-24,14 H6',5,'#C9BFA8')},holdS:.4});
 if(t<AT('truth3')-.2)['بعد الشغل','خناقة','مانمتش'].forEach((x,i)=>{const a=lerp(mid('truth2',.4),mid('truth2',.85),i/2),q=lin(t,a,a+.4);if(q>0)w+=G([430,1500,480][i],[430,480,680][i]-q*20,.95,Rc('#FFF8E6',-160,-70,320,130,8)+TXa(x,0,16,56,'#7A5A48'),[-5,4,3][i],q)});
 const z=sm(lin(t,t2,END('truth3')));return camAt(w,960,lerp(640,620,z),lerp(1.02,1.5,z));
},
verdict(t){
 const v2=AT('verdict2'),v3=AT('verdict3'),v4=AT('verdict4'),v5=AT('verdict5');
 const court=()=>full('#5A2E3A')+[...Array(9)].map((_,i)=>`<rect x="${i*230-60}" y="-300" width="115" height="1200" fill="#66364A"/>`).join('')+`<rect x="-500" y="830" width="3000" height="900" fill="#3E2028"/>`;
 if(t<v2-.05){const g=mid('verdict1',.2);
  if(t<g+.35){const hit=lin(t,AT('verdict1')+.35,AT('verdict1')+.5);let w=court()+C('cactus',{x:960,y:1130,s:1.6,noShadow:1,arms:{l:[14,8],r:[lerp(128,75,hit*hit),-8,48]},head:{face:'fDet'},hold:{r:Rc('#C99A6A',-14,-110,28,120,10)+E('#C99A6A',0,-120,30,40)},holdS:.55})+Rc('#8A5230',480,840,960,70,10)+Rc('#6B3E24',520,905,880,400,0)+TXa('محكمة المطبخ',960,1010,84,YL,12)+E('#A8673A',1190,835,75,20);return camAt(w,960+shake(t,AT('verdict1')+.5,.35,20),540,1.05)}
  const k=sm(lin(t,mid('verdict1',.72),mid('verdict1',.9)));
  let w=court()+Fa({x:620,y:1230,s:1.7,noShadow:1,arms:{l:[14,8],r:[110,-16,48]},head:{face:k>.8?'fHappy':'fNerv'}})+G(1200,570,1,CUPR(k,'فلافل',2.6));if(k<=.02)w+=SHOUT(lin(t,mid('verdict1',.38),mid('verdict1',.45)),1560,130,'يوم آه ويوم لأ',70,YL,INK,4);if(k>=1)w+=[...Array(8)].map((_,i)=>G(1200+Math.cos(i*.785)*300,570+Math.sin(i*.785)*300,.7+.2*Math.sin(t*9+i),`<path d="M0,-40 L9,-9 L40,0 L9,9 L0,40 L-9,9 L-40,0 L-9,-9Z" fill="${YL}"/>`)).join('');return camAt(w,960,540,1.02)}
 if(t<v3-.05){let w=court()+Fa({x:960,y:1210,s:1.7,noShadow:1,arms:{l:[160+Math.sin(t*14)*8,-10,42],r:[160-Math.sin(t*14)*8,-10,42]},head:{face:'fHappy'},bob:-Math.abs(Math.sin(t*10))*7});w+=[-1,1].map(s=>[0,1,2].map(i=>{const p=(t*1.5+i/3)%1;return G(960+s*(95+p*150),470+p*p*330-p*70,1.1,P('#9AD8F0','M0,-20 q-14,22 0,34 q14,-12 0,-34z'),0,1-p)}).join('')).join('');return camAt(w,960,540,1.1)}
 if(t<v4-.05){const n=sm(lin(t,mid('verdict3',.18),mid('verdict3',.45))),m=sm(lin(t,mid('verdict3',.52),mid('verdict3',.68)));const night=n*(1-m);let w=full('#8FCBEA')+`<rect x="-500" y="-500" width="3000" height="2200" fill="#1B2147" opacity="${f2(night)}"/>`+`<rect x="-500" y="860" width="3000" height="800" fill="#6A8A5A"/>`+E('#FFF3DC',1500,lerp(1200,240,night),70,70)+E('#FFD45A',210,lerp(1200,330,m),80,80);
  w+=C('egg',{x:520,y:1080,s:1.35,arms:{l:[14,8],r:[t>mid('verdict3',.75)?60:20,14,36]},head:{face:night>.5?'fRest':'fHappy'}});w+=G(1240,650,1,L('M-340,-190 L-260,-190 L-190,150 L230,150',20,'#5B6470')+P('#C9D3D8','M-250,-130 L270,-130 L215,70 L-205,70Z')+E('#2B2B33',-150,200,32,32)+E('#2B2B33',180,200,32,32)+G(0,-140,1.35,shampoo(),4)+(night>.3?ZZZ(80,-280,t):''));
  if(night>.5)w+=G(1240,340,1,TXa('الصبح نشوف',0,60,0.1));return w+SHOUT(lin(t,AT('verdict3')+.35,AT('verdict3')+.55),960,150,'العرض ينام ليلة في السلة',62,'#FFF3DC',INK,-2)}
 if(t<v5-.05){const a=mid('verdict4',.2),b=mid('verdict4',.66);const n=Math.min(4,Math.max(0,Math.floor(lin(t,a,b)*4.99)));let w=court()+PUD(560,1060,lin(t,b,END('verdict4')))+C('ice',{x:560,y:1080,s:1.4,noShadow:1,arms:t>b?{l:[60,30],r:[60,30]}:{l:[24,10],r:[85,-8,42]},head:{face:t>b?'fSad':'fDet'==='x'?'':'fNerv'}})+(t>b?SWEAT(560,600,t*1.6,4,1.3):'');['أفلام','مزيكا','تخزين','يوجا'].forEach((x,i)=>{const X=1130+(i%2)*380,Y=330+Math.floor(i/2)*360;w+=G(X,Y,1,Rc(i<n?'#77707A':[RD,'#7B5BA8','#5B8BD6','#2F8A4E'][i],-150,-130,300,260,50)+TXa(x,0,26,80,'#fff')+(i<n?L('M-120,-100 L120,100 M120,-100 L-120,100',22,RD):''))});return camAt(w,960,540,1.02)}
 // three floors down for a sandwich
 const q=mid('verdict5',.33),k=lin(t,q,mid('verdict5',.72));let w=full('#E8D2A8');for(let f=0;f<4;f++){const y=230+f*250;w+=`<rect x="-500" y="${y}" width="3000" height="26" fill="#8A5230" stroke="${INK}" stroke-width="5"/>`;if(f<3){w+=TXa('الدور '+(3-f),1700,y-60,56,'#8A5230');for(let i=0;i<8;i++){const dir=f%2?-1:1,x=960+dir*(-400+i*100);w+=Rc('#C99A6A',Math.min(x,x+dir*100),y+i*31+6,100,250-i*31,0)}}}
 const fl=Math.min(2.999,k*3),fi=Math.floor(fl),fr=fl-fi,dir=fi%2?-1:1,wl=walkLegs(t*15,1);const cx=960+dir*(-430+fr*860),cy=230+fi*250+fr*250;
 if(t<mid('verdict5',.3))w=court()+C('cactus',{x:960,y:1210,s:1.8,noShadow:1,arms:{l:[14,8],r:[110,-14,40]},head:{face:'fThink'}})+SHOUT(lin(t,AT('verdict5')+.45,AT('verdict5')+.6),1500,330,'ساندوتش؟',74,YL,INK,5);
 else if(t<mid('verdict5',.74)){w+=C('cactus',{x:cx,y:cy,s:.62,flip:dir<0,legs:wl.legs,bob:wl.bob,arms:{l:[20+wl.swing,8],r:[20-wl.swing,8]},head:{face:'fDet'}});w=camAt(w,960,lerp(430,620,k),1.12)}
 else {w=full('#5A2E3A')+cone(960,-60,960,560,1)+C('cactus',{x:960,y:1210,s:1.75,noShadow:1,arms:{l:[14,8],r:[14,8]},head:{face:'fThink'}})+SHOUT(lin(t,mid('verdict5',.8),mid('verdict5',.86)),1480,400,'جعانة؟',92,YL,INK,5)+SHOUT(lin(t,mid('verdict5',.92),mid('verdict5',.97)),440,400,'زعلانة؟',92,'#9AD8F0',INK,-5)}
 return w;
},
end(t){
 const e2=AT('end2'),e3=AT('end3'),e4=AT('end4'),e5=AT('end5');
 if(t<e2-.9){let w=full('#141830')+G(960,540,1,Rc('#2B2B33',-170,-300,340,600,44)+Rc('#DCEBF8',-146,-270,292,540,24)+`<text x="0" y="-60" text-anchor="middle" font-family="GS" font-size="110" fill="${INK}">12:05</text>`+TXa('الأحد 25',0,10,42)+(t>mid('end1',.6)?G(0,120,ob(lin(t,mid('end1',.6),mid('end1',.7))),Rc('#fff',-132,-50,264,100,20)+TXa('البنك',0,16,48,'#2F6E4E')):''),Math.sin(t*60)*(t>mid('end1',.6)?4:0));return camAt(w,960,540,lerp(1.1,1.5,lin(t,AT('end1')-.4,e2)))}
 const wk=lin(t,e2-.9,e2+.2),wl=wk<1?walkLegs(t*11):{legs:{l:[0,0,0],r:[0,0,0]},swing:0},see=t>mid('end2',.36),lock=t>END('end4')+.25;
 let w=full('#4A3550')+`<rect y="800" x="-500" width="3000" height="900" fill="#3A2A30"/>`+G(200,250,.58,poster(),-4+(see&&t<e3?Math.sin(t*3)*2:0));
 w+=P('#C8433A','M820,880 L1100,880 L1260,1200 L660,1200Z');
 const dr=lock?1:sm(lin(t,e4,END('end4')+.2));w+=Rc('#1E1E28',1590,120,300,780,30)+`<rect x="1615" y="150" width="250" height="745" fill="#FFE9A0"/>`+`<g>${Rc('#5B4A3E',1615,150,Math.max(8,250*dr),745,8)}</g>`+(dr>=1?Rc(YL,1640,480,60,90,8)+`<circle cx="1670" cy="518" r="9" fill="${INK}"/><rect x="1665" y="520" width="10" height="28" fill="${INK}"/>`:'');
 const grin=t>e4;
 w+=C('egg',{x:640,y:1010,s:1.1,arms:{l:[60,18,30],r:[60,18,30]},head:{face:grin?(cut(e4+.5,END('end4'))&&Math.sin(t*31)>.35?'fNerv':'fLove'):'fHappy'}})+C('ice',{x:1250,y:1010,s:1.1,arms:{l:[60,18,30],r:[60,18,30]},head:{face:'fHappy'}})+Fa({x:1470,y:1020,s:1.1,head:{face:'fHappy'}})+C('cactus',{x:370,y:1055,s:1,arms:{l:[14,8],r:[60,16]},head:{face:'fSmug'}});
 w+=SALT({x:lerp(1720,960,wk),y:1040,s:1.2,flip:0,legs:wl.legs,eyes:see?'wide':'happy',look:t<e4?-3.5:t>e5?3.5:Math.sin(t*9)*3.5,mouth:see?'o':'',arms:see?{l:[30,10],r:[30,10]}:{l:[20+wl.swing,8],r:[140+Math.sin(t*10)*14,-10,42]}});
 let cx=960,cy=540,z=1;
 if(cut(mid('end2',.42),e3-.05)){cx=lerp(600,330,sm(lin(t,mid('end2',.42),mid('end2',.62))));cy=360;z=1.75}
 else if(cut(e3-.05,e4-.1)){cx=450;cy=690;z=1.95}
 else if(cut(e4-.1,END('end4')+.25)){cx=lerp(960,800,sm(lin(t,e4,e4+.4)));cy=570;z=lerp(1.15,1.36,sm(lin(t,e4+.2,END('end4'))));}
 else if(t>=END('end4')+.25){cx=960;cy=700;z=1.35}
 w=camAt(w,cx+shake(t,END('end4')+.25,.3,14),cy,z);
 if(cut(e4,END('end4')+.25)){['فاضل','3 دقايق','على العرض...'].forEach((x,i)=>{const k=lin(t,e4+i*.4,e4+i*.4+.25);w+=G([1450,1060,640][i],[120,135,120][i]+Math.sin(t*2+i)*8,ob(k),TXa(x,0,0,92,'#C9A6FF',14))});}
 const r=lerp(1300,150,sm(lin(t,e5,END('end5')+.35))),cl2=lin(t,END('end5')+.55,END('end5')+.7);const R0=r*(1-cl2);
 if(t>e5)w+=`<path fill-rule="evenodd" d="M-50,-50 H1970 V1130 H-50Z M${f2(960-R0)},330 a${f2(R0+.01)},${f2(R0+.01)} 0 1 0 ${f2(2*R0)},0 a${f2(R0+.01)},${f2(R0+.01)} 0 1 0 ${f2(-2*R0)},0Z" fill="#05070F"/>`;
 return w;
},
bye(t){
 const b2=AT('bye2'),e=END('bye2')+.55;if(t>e)return ENDCARD(t-e);
 const L1=LIGHT(960,120,swing(5),560);
 if(t<b2-.05){let w=room()+L1.back+C('cactus',{x:960,y:1230,s:1.6,noShadow:1,arms:{l:[60,18],r:[60,18]},head:{face:'fSmug'}});[['coffee','القهوة',.52],['offer','العروض',.65],['sub','الاشتراكات',.78],['ship','التوصيل',.91]].forEach(([ic,n,f],i)=>{const a=mid('bye1',f)-.1,k=lin(t,a,a+.25);if(k>0)w+=G([1640,1310,610,280][i],[620,300,300,620][i]+Math.sin(t*2.5+i)*8,ob(k),Rc('#FFF8E6',-150,-170,300,340,16)+G(0,-45,1.3,ICONS[ic]())+TXa(n,0,125,n.length>8?46:58),[4,-3,3,-4][i])});if(t<mid('bye1',.5))w+=SHOUT(lin(t,mid('bye1',.12),mid('bye1',.18)),1500,330,'قولّي في الكومنتات',58,YL,INK,4);return camAt(w,960,540,lerp(1,1.04,lin(t,AT('bye1'),b2)))}
 const last=mid('bye2',.6);let w=room()+L1.back+C('cactus',{x:960,y:1210,s:1.75,noShadow:1,arms:t<last?{l:[14,8],r:[118,-14,42]}:{l:[14,8],r:[14,8]},head:{face:t>END('bye2')-.05?'fWink':'fSmug'}});if(t<last)w+=SHOUT(lin(t,b2+.1,b2+.3),1500,330,'اشترك',96,RD,'#fff',5);return camAt(w,960,520,lerp(1.02,1.2,sm(lin(t,b2,e))));
}};
const VOICECOL=0;
function render(t){NOW=Math.max(0,Math.min(DUR-.01,t));let i=0;while(i+1<SCENES.length&&SCENES[i+1][0]<=NOW)i++;const [st,id]=SCENES[i],en=i+1<SCENES.length?SCENES[i+1][0]:DUR;
 const cutIn=['hook','pay','turn','conf','truth','end','bye'].includes(id),nx=SCENES[i+1]&&SCENES[i+1][1];const cutOut=!nx||['pay','turn','conf','truth','end','bye'].includes(nx);
 let s=Z[id](NOW)+SWEEP(st,en,cutIn,cutOut);if(id==='truth'){const f=Math.min(1,(NOW-st)/.5,Math.max(0,(en-NOW)/.3));if(f<1)s+=`<rect width="1920" height="1080" fill="#05070F" opacity="${f2(1-f)}"/>`}
 document.getElementById('v').innerHTML=VIG+'<defs><clipPath id="eyeClip"><rect x="-80" y="-280" width="160" height="103"/></clipPath></defs>'+s}
