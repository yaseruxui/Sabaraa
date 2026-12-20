let NOW=0;
function render(t){let s=BG.flat('#F6E7CF');
['f34','fSide','fScaredSide','fNerv'].forEach((f,i)=>{s+=RG('egg',{x:250+i*450,y:1000,s:1.5,head:{face:f}});s+=TX(f,250+i*450,1060,30);});
document.getElementById('v').innerHTML=s}
