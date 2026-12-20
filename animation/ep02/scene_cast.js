function render(t){let s=BG.flat('#F6E7CF');const ks=Object.keys(POSES);ks.forEach((k,i)=>{const x=110+(i%10)*190,y=330+Math.floor(i/10)*350;s+=`<g transform="translate(${x} ${y}) scale(1.1)">${POSES[k]}</g><text x="${x}" y="${y+30}" font-size="18" text-anchor="middle">${k}</text>`});
s+=fig({kind:'manager',x:1800,y:1040,s:0.6});document.getElementById('v').innerHTML=s}
