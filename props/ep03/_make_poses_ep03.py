# Ep03 poses, built from each character's own rig (defs copied from <char>_poses.svg).
import re, os
BASE=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','characters')
INK='#2A1810'
def rig(char):
    src=open(f'{BASE}/{char}/{char}_poses.svg').read()
    head=src[:src.index('<rect width=')]
    head=re.sub(r'viewBox="[^"]*" width="\d+" height="\d+"','viewBox="0 0 1500 {H}" width="1500" height="{H}"',head,count=1)
    return head
def end(d):
    n=re.findall(r'-?\d+\.?\d*',d); return float(n[-2]),float(n[-1])
class G:  # generic rig: egg, falafel, ice, spray
    def __init__(s,col,S,shoe): s.col,s.S,s.shoe=col,S,shoe
    def leg(s,d): return f'<path class="lo" d="{d}"/><path d="{d}" fill="none" stroke="{s.col}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'
    def arm(s,d,hand=True):
        x,y=end(d)
        h=f'<circle cx="{x}" cy="{y}" r="5" fill="{s.col}" stroke="{INK}" stroke-width="1.7"/>' if hand else ''
        return f'<path class="ao" d="{d}"/><path d="{d}" fill="none" stroke="{s.col}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>{h}'
    def torso(s): return '<use href="#torso"/>'
    def head(s,face,rot=0,extra=''):
        return f'<g transform="rotate({rot} 0 -146)"><use href="#neck"/><g transform="translate(0,-150) scale({s.S}) translate(0,150)"><use href="#shell"/><use href="#{face}"/><use href="#bow"/>{extra}</g></g>'
    def shoes(s,dx=None,side=False):
        dx=dx or s.shoe
        return f'<use href="#shoe" transform="translate({-dx},0)"/><use href="#shoe" transform="translate({dx},0) scale(-1,1)"/>'
class C(G):  # cactus rig
    def __init__(s): s.col='#F07E74'; s.S=1
    def leg(s,d): return f'<path class="lo" d="{d}"/><path class="li" d="{d}"/>'
    def arm(s,d,hand=True):
        x,y=end(d); h=f'<circle class="hd" cx="{x}" cy="{y}" r="5.2"/>' if hand else ''
        return f'<path class="ao" d="{d}"/><path class="ai" d="{d}"/>{h}'
    def torso(s): return '<use href="#torsoG"/>'
    def head(s,face,rot=0,extra=''): return f'<g transform="rotate({rot} 0 -146)"><use href="#neck"/><use href="#head"/><use href="#{face}"/>{extra}</g>'
    def shoes(s,dx=4,side=False): return f'<use href="#shoeL" transform="translate({-dx},0)"/><use href="#shoeR" transform="translate({dx},0)"/>'
def shadow(w=30): return f'<ellipse cx="0" cy="0" rx="{w}" ry="4.5" fill="#7A4A2A" opacity="0.28"/>'
def T(x,y,t,size=12,fill=INK,w=700): return f'<text x="{x}" y="{y}" text-anchor="middle" style="font-family:Segoe UI,Tahoma,sans-serif;font-size:{size}px;font-weight:{w};fill:{fill}">{t}</text>'
# ---- small inline props (rig units) ----
def phone(x,y,rot=0,screen='#E7F4F8'):
    return f'<g transform="translate({x},{y}) rotate({rot})"><rect x="-9" y="-16" width="18" height="32" rx="3.5" fill="#3B3A45" stroke="{INK}" stroke-width="1.6"/><rect x="-7" y="-13" width="14" height="25" rx="2" fill="{screen}"/></g>'
def book(x,y,rot=0,open_=False):
    if open_: return f'<g transform="translate({x},{y}) rotate({rot})"><path d="M0,-12 Q-12,-16 -24,-12 V12 Q-12,8 0,12Z M0,-12 Q12,-16 24,-12 V12 Q12,8 0,12Z" fill="#FFFDF5" stroke="{INK}" stroke-width="1.6" stroke-linejoin="round"/><path d="M-20,-6 h14 M-20,0 h14 M6,-6 h14 M6,0 h14" stroke="{INK}" stroke-width="0.8" opacity=".4"/></g>'
    return f'<g transform="translate({x},{y}) rotate({rot})"><rect x="-17" y="-12" width="34" height="24" rx="2" fill="#3F6FB5" stroke="{INK}" stroke-width="1.6"/><rect x="-9" y="-5" width="18" height="8" fill="#FFF3DC" stroke="{INK}" stroke-width="0.8"/></g>'
def shake(x,y): return f'<path d="M{x-8},{y-6} q-3,3 0,6 M{x-12},{y-8} q-4,5 0,10 M{x+8},{y-6} q3,3 0,6 M{x+12},{y-8} q4,5 0,10" fill="none" stroke="{INK}" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>'
def speed(x,y): return f'<path d="M{x},{y} h-22 M{x+4},{y+8} h-30 M{x},{y+16} h-20" stroke="{INK}" stroke-width="1.4" stroke-linecap="round" opacity=".45"/>'
def sunglasses(y=-178,dy=0): return f'<g transform="translate(0,{dy})"><path d="M-19,{y-4} h16 v6 q-1,7 -8,7 q-7,0 -8,-7Z M3,{y-4} h16 v6 q-1,7 -8,7 q-7,0 -8,-7Z" fill="#1F1E26" stroke="{INK}" stroke-width="1.3"/><path d="M-3,{y-2} h6" stroke="{INK}" stroke-width="1.6"/><path d="M-15,{y-2} l4,-1" stroke="#fff" stroke-width="1.2" opacity=".7"/></g>'
def glasses(y=-174): return f'<g fill="none" stroke="{INK}" stroke-width="1.6"><circle cx="-10" cy="{y}" r="8.5"/><circle cx="10" cy="{y}" r="8.5"/><path d="M-1.5,{y} h3"/></g>'
def pillow(x,y,rot=0): return f'<g transform="translate({x},{y}) rotate({rot})"><path d="M-26,-14 Q-28,-19 -22,-18 Q0,-22 22,-18 Q28,-19 26,-14 Q28,0 26,14 Q28,19 22,18 Q0,22 -22,18 Q-28,19 -26,14 Q-28,0 -26,-14Z" fill="#FFF3DC" stroke="{INK}" stroke-width="1.6"/><path d="M-18,-8 Q0,-12 18,-8" fill="none" stroke="{INK}" stroke-width="0.8" opacity=".35"/></g>'
def fball(x,y,r): return f'<circle cx="{x}" cy="{y}" r="{r}" fill="#A0652A" stroke="{INK}" stroke-width="1.6"/><g fill="#F6E7B8"><ellipse cx="{x-r*.4}" cy="{y-r*.3}" rx="1.6" ry="1"/><ellipse cx="{x+r*.3}" cy="{y-r*.5}" rx="1.6" ry="1"/><ellipse cx="{x+r*.1}" cy="{y+r*.2}" rx="1.6" ry="1"/><ellipse cx="{x-r*.3}" cy="{y+r*.5}" rx="1.6" ry="1"/></g>'
def sheet(char,title,poses,rows,file):
    H=70+rows*525+10
    out=[rig(char).replace('{H}',str(H)),f'<rect width="1500" height="{H}" fill="#FBEBD0"/>',f'<text class="ttl" x="750" y="46" style="font-family:Segoe UI,Tahoma,sans-serif;font-size:34px;font-weight:bold;fill:#3A2418;text-anchor:middle">{title}</text>']
    for i,(label,body,sc) in enumerate(poses):
        col,row=i%4,i//4; x=15+col*370; y=70+row*525
        out.append(f'<rect x="{x}" y="{y}" width="355" height="510" rx="22" fill="#F6DDB6"/>')
        out.append(f'<text x="{x+177}" y="{y+495}" style="font-family:Segoe UI,Tahoma,sans-serif;font-size:26px;fill:#5A3A28;text-anchor:middle">{label}</text>')
        out.append(f'<g transform="translate({x+177},{y+440}) scale({sc})" filter="url(#wob)">{body}</g>')
    out.append('</svg>')
    open(file,'w').write('\n'.join(out))

# ================= CACTUS =================
c=C()
def cac_stand(arms,face,extra_back='',extra_front='',legs=None,headrot=0,headx=''):
    legs=legs or (c.leg("M-6,-74 Q-8,-38 -10,-9")+c.leg("M6,-74 Q8,-38 10,-9")+c.shoes(6))
    return shadow(32)+extra_back+legs+c.torso()+arms+c.head(face,headrot,headx)+extra_front
blanket_col='#9B7BC8'
# 1 sleeping on couch under blanket
p1=f'''<rect x="-120" y="-60" width="240" height="60" rx="12" fill="#7F8E5C" stroke="{INK}" stroke-width="2"/><rect x="-128" y="-100" width="40" height="100" rx="12" fill="#6D7B4E" stroke="{INK}" stroke-width="2"/>
<g transform="translate(104,-66) rotate(-74)">{c.head("fDroop")}</g>
<path d="M-16,-60 Q-8,-94 30,-88 Q90,-86 112,-70 Q120,-60 110,-56 H-20Z" fill="{blanket_col}" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/>
<g fill="#FFD23F" stroke="{INK}" stroke-width="1"><circle cx="-10" cy="-76" r="3"/><circle cx="40" cy="-80" r="3"/><circle cx="85" cy="-70" r="3"/></g>
{T(-20,-150,"z",16)}{T(-6,-168,"z",12)}{T(4,-182,"z",9)}'''
# 2 slamming the alarm
p2=f'''<rect x="-120" y="-60" width="240" height="60" rx="12" fill="#7F8E5C" stroke="{INK}" stroke-width="2"/><rect x="-128" y="-100" width="40" height="100" rx="12" fill="#6D7B4E" stroke="{INK}" stroke-width="2"/>
<g transform="translate(104,-66) rotate(-74)">{c.head("fAnn")}</g>
<path d="M-16,-60 Q-8,-94 30,-88 Q90,-86 112,-70 Q120,-60 110,-56 H-20Z" fill="{blanket_col}" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/>
<g transform="translate(-150,-170)"><circle r="16" fill="#E4572E" stroke="{INK}" stroke-width="1.8"/><circle r="11" fill="#FFF3DC" stroke="{INK}" stroke-width="1.2"/><path d="M0,0 V-7 M0,0 l5,3" stroke="{INK}" stroke-width="1.6"/><path d="M-12,14 l-4,6 M12,14 l4,6" stroke="{INK}" stroke-width="2.5"/></g>
<path class="ao" d="M10,-88 Q-30,-200 -140,-186"/><path class="ai" d="M10,-88 Q-30,-200 -140,-186"/><circle class="hd" cx="-140" cy="-186" r="6"/>
<path d="M-172,-208 l-8,-8 M-150,-216 v-10 M-128,-210 l8,-8" stroke="{INK}" stroke-width="2" stroke-linecap="round"/>{T(-150,-232,"بونج",13,"#E4572E")}'''
# 3 heroic rise with cape
cape=f'<path d="M-12,-140 Q-60,-120 -70,-60 Q-75,-20 -50,-8 Q-30,-30 -16,-70Z M12,-140 Q55,-125 60,-70 Q62,-30 44,-14 Q30,-40 16,-80Z" fill="{blanket_col}" stroke="{INK}" stroke-width="1.8" stroke-linejoin="round"/>'
p3=cac_stand(c.arm("M-11,-130 Q-26,-118 -20,-102")+c.arm("M11,-130 Q30,-150 30,-182"),"fDet",extra_back=cape,
   legs=c.leg("M-6,-74 Q-12,-38 -16,-9")+c.leg("M6,-74 Q12,-38 16,-9")+c.shoes(10))+f'<path d="M24,-200 l-6,-10 M34,-202 l2,-12 M44,-196 l8,-8" stroke="#F2B84B" stroke-width="2.5" stroke-linecap="round"/>'
# 4 sitting at table writing the plan
p4=f'''<rect x="-10" y="-50" width="44" height="50" rx="4" fill="#C9963F" stroke="{INK}" stroke-width="1.8"/>
<g transform="translate(-30,0)">{c.leg("M-6,-60 Q-20,-62 -30,-58 Q-32,-30 -30,-8")}{c.leg("M6,-60 Q-6,-62 -18,-58 Q-20,-30 -18,-8")}<use href="#shoeSide" transform="translate(-34,0) scale(-1,1)"/><use href="#shoeSide" transform="translate(-22,0) scale(-1,1)"/>
<g transform="translate(0,14)">{c.torso()}{c.arm("M-11,-130 Q-26,-100 -46,-88")}{c.head("fDet",-8)}</g></g>
<rect x="-120" y="-76" width="90" height="8" rx="2" fill="#8B5A3C" stroke="{INK}" stroke-width="1.6"/><path d="M-112,-68 V0 M-38,-68 V0" stroke="#8B5A3C" stroke-width="5"/><path d="M-112,-68 V0 M-38,-68 V0" stroke="{INK}" stroke-width="1" opacity=".5"/>
<path d="M-108,-78 l40,-3 l4,-6 l-40,3Z" fill="#FFFDF5" stroke="{INK}" stroke-width="1.2"/>
<g transform="translate(-30,14)">{c.arm("M11,-130 Q-6,-98 -46,-96")}</g><path d="M-80,-86 l-10,6" stroke="#F2B84B" stroke-width="3" stroke-linecap="round"/>
{T(-90,-104,"شخبط",11,"#8B5A3C")}'''
# 5 glasses + pointer at the board
p5=cac_stand(c.arm("M-11,-130 Q-24,-112 -23,-92")+c.arm("M11,-130 Q30,-128 46,-140"),"fSmug",
   extra_front=f'<path d="M46,-140 L110,-190" stroke="#8B5A3C" stroke-width="3.5" stroke-linecap="round"/><path d="M106,-187 l4,-3" stroke="#E4572E" stroke-width="4" stroke-linecap="round"/>',
   headx=glasses())
# 6 sticking the note forward
p6=cac_stand(c.arm("M-11,-130 Q-24,-112 -23,-92")+c.arm("M11,-130 Q40,-132 62,-128"),"fDet",
   extra_front=f'<g transform="translate(78,-128) rotate(-6)"><rect x="-16" y="-16" width="32" height="32" fill="#FFE66D" stroke="{INK}" stroke-width="1.6"/>{T(0,-2,"صفحة",7)}{T(0,8,"12",9,"#E4572E")}</g>')
# 7 talking to the viewer, calm, sitting on couch
p7=f'''<rect x="-90" y="-60" width="180" height="60" rx="12" fill="#7F8E5C" stroke="{INK}" stroke-width="2"/><rect x="-90" y="-110" width="180" height="56" rx="12" fill="#6D7B4E" stroke="{INK}" stroke-width="2"/>
{c.leg("M-6,-60 Q-8,-40 -12,-8")}{c.leg("M6,-60 Q8,-40 12,-8")}{c.shoes(10)}
<g transform="translate(0,14)">{c.torso()}{c.arm("M-11,-130 Q-26,-110 -16,-96")}{c.arm("M11,-130 Q34,-126 36,-150")}{c.head("fHappy")}</g>'''
cactus_poses=[("نايمة متغطية على الكنبة",p1,1.15),("بتضرب المنبّه",p2,1.15),("بتقوم زي البطل",p3,1.42),("بتكتب خطة الأسبوع",p4,1.2),
              ("بالنضارة عند السبورة",p5,1.42),("بتلزق الورقة",p6,1.42),("بتكلّم المشاهد بهدوء",p7,1.3)]
sheet('cactus','أوضاع صبّارة الجديدة | حلقة 03',cactus_poses,2,f'{BASE}/cactus/cactus_poses_ep03.svg')

# ================= EGG =================
e=G('#6EC3E8',1.15,10)
def gen_sit(g,face,arms_back,arms_front,extra='',headrot=0,seat='#C9963F'):
    return f'''{shadow(28)}<rect x="-22" y="-44" width="44" height="44" rx="5" fill="{seat}" stroke="{INK}" stroke-width="1.8"/>
{g.leg("M-6,-60 Q-22,-62 -30,-56 Q-32,-30 -30,-8")}{g.leg("M6,-60 Q-8,-62 -18,-56 Q-20,-30 -18,-8")}<use href="#shoe" transform="translate(-30,0)"/><use href="#shoe" transform="translate(-18,0)"/>
<g transform="translate(0,14)">{arms_back}{g.torso()}{g.head(face,headrot)}{arms_front}</g>{extra}'''
juice_s=f'<g transform="translate(-26,-104)"><path d="M-7,-12 L-5,12 H5 L7,-12Z" fill="#F2994A" stroke="{INK}" stroke-width="1.4"/><path d="M3,-12 L8,-24 h4" fill="none" stroke="#E4572E" stroke-width="2"/></g>'
e1=gen_sit(e,"fRest",e.arm("M11,-130 Q24,-114 18,-98"),e.arm("M-11,-130 Q-30,-118 -26,-104"),juice_s)
e2=gen_sit(e,"fScared","",e.arm("M-11,-130 Q-26,-110 -14,-100")+e.arm("M11,-130 Q26,-110 14,-100"),book(0,-90)+shake(0,-90))
hg=f'<g transform="translate(40,-110)"><rect x="-10" y="-22" width="20" height="4" fill="#C9963F" stroke="{INK}" stroke-width="1.2"/><rect x="-10" y="18" width="20" height="4" fill="#C9963F" stroke="{INK}" stroke-width="1.2"/><path d="M-7,-18 Q-7,-4 0,0 Q-7,4 -7,18 H7 Q7,4 0,0 Q7,-4 7,-18Z" fill="#E7F4F8" stroke="{INK}" stroke-width="1.2"/><path d="M-6,17 Q0,8 6,17Z" fill="#F2B84B"/></g>'
e3=gen_sit(e,"fProud","",e.arm("M-11,-130 Q-26,-110 -16,-98")+e.arm("M11,-130 Q26,-110 16,-98"),book(0,-92,0,True)+hg)
sheet('egg','أوضاع البيضة الجديدة | حلقة 03',[("رايقة بتشرب عصير",e1,1.45),("ماسكة الكتاب وبتترعش",e2,1.45),("بتذاكر والساعة الرملية",e3,1.45)],1,f'{BASE}/egg/egg_poses_ep03.svg')

# ================= ICE =================
i=G('#7B8FD6',1.2,14)
i1=gen_sit(i,"fNerv","",i.arm("M-11,-130 Q-24,-108 -6,-100")+i.arm("M11,-130 Q24,-108 6,-100"),phone(0,-96,0)+f'<path d="M-30,-150 q4,-6 0,-12 M30,-150 q-4,-6 0,-12" stroke="{INK}" stroke-width="1.2" fill="none" opacity=".5"/>'+T(36,-124,"تعديل 12",9,"#E4572E"))
i2=gen_sit(i,"fHappy","",i.arm("M-11,-130 Q-26,-118 -30,-104")+i.arm("M11,-130 Q30,-128 30,-150"),phone(30,-160,12,'#DDF2D0')+T(30,-182,"👍",16))
i3=gen_sit(i,"fShock","",i.arm("M-11,-130 Q-24,-108 -6,-100")+i.arm("M11,-130 Q24,-108 6,-100"),phone(0,-96,0,'#DDF2D0')+T(0,-200,"...",18))
sheet('ice','أوضاع التلج الجديدة | حلقة 03',[("بيكتب الرسالة وبيعدّل",i1,1.45),("بيبص للرد من غير كلام",i3,1.45),("بعت بعد 3 تعديلات ومرتاح",i2,1.45)],1,f'{BASE}/ice/ice_poses_ep03.svg')

# ================= FALAFEL =================
f_=G('#F2B84B',1.3,14)
ham=f'''<path d="M-110,0 V-120 M110,0 V-120" stroke="#8B5A3C" stroke-width="7" stroke-linecap="round"/><path d="M-110,-110 L-80,-70 M110,-110 L80,-70" stroke="{INK}" stroke-width="1.4"/>'''
lying=f_.leg("M-6,-74 Q-8,-38 -12,-9")+f_.leg("M6,-74 Q14,-40 4,-12")+f_.shoes()+f_.torso()+f_.arm("M-11,-130 Q-30,-150 -12,-170",False)+f_.arm("M11,-130 Q30,-150 12,-170",False)+f_.head("fRest",0,sunglasses())
f1=f'''{shadow(110)}{ham}<g transform="translate(96,-84) rotate(-84) scale(0.72)">{lying}</g>
<path d="M-82,-72 Q0,-20 82,-72 Q0,-44 -82,-72Z" fill="#F0568B" stroke="{INK}" stroke-width="1.8" stroke-linejoin="round"/>
<path d="M-60,-58 Q0,-28 60,-58" fill="none" stroke="{INK}" stroke-width="0.8" opacity=".4"/>{T(-40,-150,"z",14)}{T(-28,-166,"z",10)}'''
lap=f'<g transform="translate(-34,-92)"><path d="M-30,-24 H8 V6 H-30Z" fill="#3B3A45" stroke="{INK}" stroke-width="1.6"/><rect x="-27" y="-21" width="32" height="24" fill="#E7F4F8"/><path d="M-36,6 H14 L10,12 H-32Z" fill="#B8B0A3" stroke="{INK}" stroke-width="1.6"/></g>'
f2=gen_sit(f_,"fScared","",f_.arm("M-11,-130 Q-30,-114 -40,-102")+f_.arm("M11,-130 Q-6,-110 -30,-100"),lap+speed(70,-150)+f'<path d="M30,-200 q3,4 0,8 q-3,-4 0,-8Z" fill="#9FD8F2" stroke="{INK}" stroke-width="1"/>')
f3=f'{shadow(32)}'+f_.leg("M-6,-74 Q-8,-38 -12,-9")+f_.leg("M6,-74 Q8,-38 12,-9")+f_.shoes()+f_.torso()+f_.arm("M-11,-130 Q-26,-112 -24,-94")+f_.arm("M11,-130 Q30,-150 22,-188")+f_.head("fAngry",0,sunglasses(dy=-24))+T(0,-280,"فلافل!",22,"#E4572E")
f4=f'{shadow(40)}'+f_.leg("M-6,-74 Q-10,-38 -14,-9")+f_.leg("M6,-74 Q10,-38 14,-9")+f_.shoes()+f_.torso()+fball(0,-118,26)+f_.arm("M-11,-130 Q-34,-124 -24,-112")+f_.arm("M11,-130 Q34,-124 24,-112")+f_.head("fProud")+fball(-56,-30,8)+fball(-40,-30,8)+fball(48,-30,8)
sheet('falafel','أوضاع الفلافل الجديدة | حلقة 03',[("رايق في الأرجوحة",f1,1.3),("بيخلّص شغل الأسبوع في ليلة",f2,1.3),("بيرفع النضارة: فلافل!",f3,1.3),("ماسك كورة الفلافل",f4,1.3)],1,f'{BASE}/falafel/falafel_poses_ep03.svg')

# ================= SPRAY =================
sp=G('#4A4A58',1.15,18)
s1=gen_sit(sp,"fSad","",sp.arm("M-11,-130 Q-28,-108 -14,-96")+sp.arm("M11,-130 Q28,-108 14,-96"),pillow(0,-98),seat='#5F7F4A')
s2=f'{shadow(34)}'+sp.leg("M-6,-74 Q-8,-38 -12,-9")+sp.leg("M6,-74 Q8,-38 12,-9")+sp.shoes()+sp.torso()+sp.head("fSmug")+pillow(0,-118)+sp.arm("M-11,-130 Q-30,-124 -24,-118")+sp.arm("M11,-130 Q30,-124 24,-118")
s3=f'{shadow(34)}'+sp.leg("M-6,-74 Q-8,-38 -12,-9")+sp.leg("M6,-74 Q8,-38 12,-9")+sp.shoes()+sp.torso()+sp.arm("M-11,-130 Q-26,-112 -24,-94")+sp.arm("M11,-130 Q34,-150 28,-184")+sp.head("fEvilRest")+f'<path d="M36,-196 q6,-4 4,-12 M44,-186 q8,-2 8,-10" stroke="{INK}" stroke-width="1.4" fill="none" opacity=".6"/>'
sheet('spray','أوضاع البخّاخ الجديدة | حلقة 03',[("قاعد حزين ماسك مخدة",s1,1.45),("بيقدّم المخدة للمشاهد",s2,1.45),("بيلوّح للكاميرا",s3,1.45)],1,f'{BASE}/spray/spray_poses_ep03.svg')
print('ok')
