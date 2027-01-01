const {CLIPS,SCENES,DUR,CI,CW}=require('./lines5.js');const A=i=>CLIPS[CI[i]].at,E=i=>CLIPS[CI[i]].at+CLIPS[CI[i]].b,M=(i,f)=>A(i)+(E(i)-A(i))*f;const e=[];const a=(k,...t)=>t.forEach(x=>e.push([k,+x.toFixed(3)]));
a('whoosh',.05,.45,E('hook3')+.5);a('stamp',E('hook3')-.25);a('hit',E('hook3')+1.0);
a('buzz',M('pay1',.62),M('pay1',.62)+.7,M('end1',.6),M('end1',.6)+.6);a('ding',A('pay2'),M('end1',.62));a('fanfare',A('pay3')+.1,A('end2')-.8);a('pop',M('pay3',.5));a('scratch',A('pay5')-.02);
a('creak',A('pay6'));a('coin',M('pay6',.38)+.35,M('pay6',.38)+.75);a('clink',M('pay6',.62)+.35);
a('stamp',M('case1',.8)+.14,M('case1',.8)+.27,M('case1',.8)+.4);[.42,.56,.68].forEach((f,i)=>a('pop',(A('case1')+M('case1',f))/2+i*.12));for(let i=0;i<9;i++)a('puff',M('case2',.42)+(E('case2')-M('case2',.42))*i/9);[0,1,2].forEach(i=>a('pop',A('case3')+.1+i*.12));a('whoosh',M('case3',.52));
['fal','egg','ice','cam','verdict'].forEach(s=>{const st=SCENES.find(x=>x[1]===s)[0];a('whoosh',st-.2);});
a('hit',A('fal1')+.4,A('egg1')+.4,A('ice1')+.2);for(let t=A('fal3')+.25;t<M('fal3',.36);t+=.12)a('pen',t);a('twist',E('fal5')+.05);a('hit',A('fal6'));a('stamp',M('fal7',.62)+.14,A('egg5')+.49,A('ice5')+.39);
for(let i=0;i<6;i++)a('pop',M('egg1',.45)+i*.1);for(let t=A('egg2');t<E('egg2');t+=.4)a('alarm',t);a('ting',A('egg4')-.5);a('ding',M('egg4',.35));
[0,1,2,3].forEach(i=>a('pop',M('ice1',.25)+(M('ice1',.8)-M('ice1',.25))*i/3));a('sad',M('ice4',.2));for(let t=A('ice2');t<E('ice4');t+=1.1)a('drip',t);
a('hit',M('cam1',.62));a('static',A('cam2')+.5);[.18,.48,.7].forEach(f=>a('beep',M('cam3',f)));for(let i=0;i<11;i++)a('tick',A('cam4')+i*.055);a('zoom',M('cam4',.62),M('cam4',.86),A('cam5')-.1);a('lock',M('cam5',.6));
a('lamp',SCENES[7][0]+.15);a('hit',SCENES[7][0]+.7);a('creak',A('turn2')+.15);a('ding',A('conf1')+.4);a('ghost',M('conf2',.45));[0,1,2,3].forEach(i=>a('puff',A('conf3')+CW[i]));a('hit',M('conf4',.62));
a('ding',A('law1'));for(let i=0;i<9;i++)a('coin',M('law1',.7)+i*.13);for(let t=M('law2',.52);t<E('law2');t+=.14)a('coin',t);
for(let i=0;i<14;i++)a('switch',A('truth1')+1.2+i*(E('truth1')-A('truth1')-1.2)/14);
a('stamp',A('verdict1')+.5);a('twist',M('verdict1',.72));a('fanfare',M('verdict1',.9));[0,1,2,3].forEach(i=>a('zoom',M('verdict4',.2)+(M('verdict4',.66)-M('verdict4',.2))*(i+1)/4.99));for(let t=M('verdict5',.33);t<M('verdict5',.72);t+=.21)a('step',t);a('pop',M('verdict5',.8),M('verdict5',.92));
a('scratch',M('end2',.36));[0,1,2].forEach(i=>a('puff',A('end4')+i*.4));a('creak',A('end4')+.1);a('slam',E('end4')+.25);a('lock',E('end5')+.6);
[.52,.65,.78,.91].forEach(f=>a('pop',M('bye1',f)-.1));a('ding',A('bye2')+.1);
// music sections: [start,end,mood]
const S=n=>SCENES.find(x=>x[1]===n)[0];const mus=[[0,S('pay'),'noir'],[S('pay'),A('pay5'),'gold'],[A('pay5')+.4,E('egg3'),'noir'],[A('egg4'),A('cam5')-.1,'noir'],[A('turn2'),S('truth'),'noir'],[S('truth')+.6,S('verdict'),'warm'],[S('verdict'),A('end2')-1,'noir'],[A('end2')-.9,M('end2',.36),'gold'],[S('bye'),DUR,'noir']];
require('fs').writeFileSync('ev.json',JSON.stringify({e,mus,DUR,CLIPS}));console.log(e.length);
