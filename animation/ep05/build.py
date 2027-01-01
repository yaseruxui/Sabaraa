import subprocess,re
R='../ep03/'
h=open(R+'ep03.html',encoding='utf8').read(); rd=lambda f:open(f,encoding='utf8').read()
ls=h.index('// Episode 03 «مؤجَّل'); kit=h.index('// Episode 03 kit:'); ep3=h.index('// Episode 03 scenes (the sc_*.js files)')
tl=h.index('// Episode 03 timing.',ls); envi=h.index('const ENV=',tl); 
lines=rd('lines.js').replace('module.exports=','const RAW_LINES=')
sc=rd(R+'scene.js'); endcard=sc[sc.index('function ENDCARD(T)'):]
def LET(s):
    for n in 'full cone lamp bricks room table LIGHT C Fa SALT PHOTO SHOUT STAMPT CUPR BOTTLE cork GOLD NOTE'.split():
        s,k=re.subn(r'(^|\n)const '+n+'=',lambda m:m.group(1)+'let '+n+'=',s); assert k==1 or n=='Fa',(n,k)
    return s
sc1=h.index('// 1. hook «صباح السبت'); 
page=h[:ls]+lines+rd('voice.js')+rd('lines5.js')+h[envi:sc1]+LET(rd('scene_base.js')+rd('anim.js'))+endcard+rd('depth.js')+"\nif(!location.search.includes('render')){const t0=performance.now();(function f(){render(((performance.now()-t0)/1000)%DUR);requestAnimationFrame(f)})()}\n</script></body></html>"
page=page.replace('const camAt =','let camAt =').replace("NV='#1B2036',NV2='#262D4A',NV3='#12162A'","NV='#222872',NV2='#2C358A',NV3='#1A1650'")
for a,c in (("full('#141830')","full('#1E2468')"),("fill=\"#0D1022\"","fill=\"#171450\""),("'#4A3328',300","'#9A4A20',300"),("'#33406A',430","'#3A55A8',430"),("'#435285'","'#5A7ACB'"),("full('#24463A')","full('#14705A')"),("full('#3B4A78')","full('#3350B0')"),("full('#4A3550')","full('#7A2E8A')"),("fill=\"#3A2A30\"","fill=\"#4A1F52\""),("full('#5A2E3A')","full('#8A2446')"),("fill=\"#66364A\"","fill=\"#A03058\""),("fill=\"#3E2028\"","fill=\"#56162E\""),("full('#161B38')","full('#1C2266')"),("['#2A3160','#333B70','#252B55']","['#2C3690','#3A46A8','#242C78']"),("full('#8FCBEA')+","full('#6CC4F2')+")):
    assert a in page,a; page=page.replace(a,c)
EX=[('<path d="M1045,215 L1120,130 L1840,1080 L1180,1080Z" fill="#FFF0B8" opacity=".34"/>', '<path d="M1045,215 L1120,130 L1900,1160 L1180,1160Z" fill="url(#beam)" opacity=".95"/>'), ('rx="300" ry="46" fill="#FFF0B8" opacity=".3"', 'rx="420" ry="90" fill="url(#pool)" opacity=".9"'), ('fill="#2A1B3A" opacity=".62"', 'fill="#5A1C22" opacity=".42"'), ('rx="760" ry="560" fill="#FFB45A" opacity=".16"', 'rx="1150" ry="860" fill="url(#warm)" opacity=".75"'), ('rx="480" ry="380" fill="#FFC97A" opacity=".18"', 'rx="620" ry="520" fill="url(#warm)" opacity=".7"'), ('fill="#7CFFB2" opacity=".16"', 'fill="url(#ggl)"'), ('fill="#8FD0FF" opacity=".16"', 'fill="url(#bgl)"'), ("TXa('الدور '+(3-f),1700,", "TXa('الدور '+(3-f),1540,"), ('cx=450;cy=690;z=1.95', 'cx=380;cy=690;z=1.95'), ('B.forEach(([x,y,bw],b)=>{w+=Rc(', 'B.forEach(([x,y,bw],b)=>{w+=`<g data-d="${[.86,.97,.9][b%3]}">`+Rc(x-30<0?\'#2C3690\':\'#2C3690\',x,y,0,0,0)+Rc('), ('stroke="${INK}" stroke-width="5"/>`}});\n  return camAt(w,960,lerp(620', 'stroke="${INK}" stroke-width="5"/>`}w+=\'</g>\'});\n  return camAt(w,960,lerp(620')]
for a,c in EX:
    assert a in page,a; page=page.replace(a,c)
open('ep05.html','w',encoding='utf8').write(page); print(len(page)/1e6)
