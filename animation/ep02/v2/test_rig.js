let NOW=0;
function render(t){NOW=t;let s=BG.flat('#F6E7CF');
const k=['egg','falafel','ice','spray','cactus','manager'];
k.forEach((n,i)=>{const w=walkLegs(t*6+i,i==1?1:0);
s+=RG(n,{x:180+i*310,y:900,s:1.15,bob:w.bob,legs:i==1?w.legs:undefined,arms:{l:[20+i*25,10],r:[i==4?150:40+Math.sin(t*3)*30,12]},head:{rot:Math.sin(t*2+i)*6,talk:(i%2)?0.7:0,face:n=='cactus'?'fSmug':'fHappy'}});});
document.getElementById('v').innerHTML=s}
