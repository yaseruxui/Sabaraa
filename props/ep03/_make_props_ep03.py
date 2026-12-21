# Generates the Ep03 prop sheets in the Sabara house style (ink #2A1810, 3px outline, flat fill + one shade, wob filter).
import os
OUT=os.path.dirname(os.path.abspath(__file__))
INK="#2A1810"
FONT="font-family:Segoe UI,Tahoma,sans-serif"
HEAD=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
<defs>
  <filter id="wob" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="5"/><feDisplacementMap in="SourceGraphic" scale="2.4"/></filter>
  <style>
    .o{{stroke:{INK};stroke-width:3;stroke-linejoin:round;stroke-linecap:round}}
    .l{{fill:none;stroke:{INK};stroke-width:3;stroke-linecap:round;stroke-linejoin:round}}
    .t{{fill:none;stroke:{INK};stroke-width:1.8;stroke-linecap:round;opacity:.35}}
    .s{{fill:{INK};opacity:.16}}
    .lab{{{FONT};font-size:26px;font-weight:700;fill:{INK}}}
    .sub{{{FONT};font-size:19px;fill:{INK};opacity:.65}}
  </style>
</defs>
<rect width="1920" height="1080" fill="#F6DDB6"/>
'''
def T(x,y,s,txt,size=22,fill=INK,weight=700,anchor="middle",extra=""):
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" style="{FONT};font-size:{size}px;font-weight:{weight};fill:{fill}{extra}">{txt}</text>'
def shadow(w=120,y=150):
    return f'<ellipse cx="0" cy="{y}" rx="{w}" ry="{w*0.13:.0f}" class="s"/>'

def sheet(name,title,items):
    parts=[HEAD, T(960,62,0,title,34)]
    for i,(pid,label,sub,body) in enumerate(items):
        col=i%4; row=i//4
        cx=240+col*480; cy=300+row*500
        parts.append(f'<g id="{pid}" transform="translate({cx},{cy})"><g filter="url(#wob)">{body}</g></g>')
        parts.append(T(cx,cy+215,0,label,26))
        if sub: parts.append(T(cx,cy+245,0,sub,18,weight=400,extra=";opacity:.65"))
    parts.append('</svg>')
    open(os.path.join(OUT,name),'w').write('\n'.join(parts))

# ---------- sheet 1: hook + planner ----------
alarm=f'''{shadow(110,150)}
<path class="o" d="M-70,110 L-95,150 M70,110 L95,150" stroke-width="9"/>
<circle cx="-78" cy="-95" r="44" fill="#F2B84B" class="o"/><path class="t" d="M-100,-110 q20,-18 44,-6"/>
<circle cx="78" cy="-95" r="44" fill="#F2B84B" class="o"/><path class="t" d="M56,-116 q20,-14 42,0"/>
<path class="l" d="M0,-150 V-128 M-14,-152 H14" stroke-width="6"/>
<circle cx="0" cy="0" r="125" fill="#E4572E" class="o"/>
<clipPath id="alC"><circle cx="0" cy="0" r="123"/></clipPath><circle cx="40" cy="25" r="125" fill="#B83E1F" opacity=".45" clip-path="url(#alC)"/><circle cx="0" cy="0" r="125" fill="none" class="o"/>
<circle cx="0" cy="0" r="96" fill="#FFF3DC" class="o"/>
<g fill="{INK}"><circle cx="0" cy="-78" r="5"/><circle cx="78" cy="0" r="5"/><circle cx="0" cy="78" r="5"/><circle cx="-78" cy="0" r="5"/></g>
<path class="l" d="M0,0 V-60 M0,0 L42,20" stroke-width="7"/><circle cx="0" cy="0" r="9" fill="{INK}"/>
<path class="l" d="M-150,-150 l-22,-18 M-160,-110 l-28,-4 M150,-150 l22,-18 M160,-110 l28,-4" stroke-width="4"/>'''
alarm_flat=f'''{shadow(150,70)}
<ellipse cx="0" cy="30" rx="175" ry="48" fill="#E4572E" class="o"/>
<ellipse cx="0" cy="18" rx="140" ry="30" fill="#FFF3DC" class="o"/>
<path class="l" d="M-40,18 h40 l30,8" stroke-width="5"/>
<path class="o" d="M-150,40 q-30,10 -40,30 M150,40 q30,10 40,30" fill="none" stroke-width="6"/>
<path d="M-95,-10 q10,-30 -10,-50 M95,-10 q-10,-30 10,-50" class="l"/>
<circle cx="-125" cy="-70" r="16" fill="#F2B84B" class="o"/><circle cx="130" cy="-66" r="16" fill="#F2B84B" class="o"/>
<path class="l" d="M-30,-60 l10,-20 l10,20 l10,-20 M40,-70 l8,-16" stroke-width="3"/>
{T(0,-95,0,"بونج",34,"#E4572E")}'''
cal12="".join(f'<g transform="translate({-135+(i%4)*90},{-95+(i//4)*80})"><rect x="-38" y="-32" width="76" height="66" rx="6" fill="#FFF8EC" class="o" stroke-width="2"/><ellipse cx="0" cy="-11" rx="26" ry="15" fill="none" stroke="#E4572E" stroke-width="3.5"/>{T(0,-5,0,"سبت",15)}{T(0,25,0,"هبدأ",15,"#E4572E")}</g>' for i in range(12))
calendar=f'''{shadow(150,175)}
<rect x="-185" y="-190" width="370" height="350" rx="12" fill="#F8EBD2" class="o"/>
<rect x="-185" y="-190" width="370" height="60" rx="12" fill="#E4572E" class="o"/>
<g fill="{INK}"><circle cx="-100" cy="-198" r="8"/><circle cx="100" cy="-198" r="8"/></g>
{T(0,-150,0,"السنة دي",26,"#FFF3DC")}
<g transform="translate(0,30)">{cal12}</g>'''
plan_items=["أذاكر","أنضّف أوضتي","أبدأ كورس الإنجليزي","أرد على رسالة خالتي"]
def planner(strike=False):
    lines="".join(f'<path class="t" d="M-130,{-60+i*52} H140"/>{T(120,{-68+i*52} if False else -68+i*52,0,"○ "+it,22,anchor="end")}' for i,it in enumerate(plan_items))
    top=T(0,-115,0,"خطة الأسبوع",34)
    if strike:
        top=T(0,-100,0,"خطة الأسبوع",28)+'<path d="M-95,-110 H95" stroke="#E4572E" stroke-width="6" stroke-linecap="round"/>'+T(0,-145,0,"خطة الأسبوع الجاي",24,"#E4572E")
    return f'''{shadow(140,165)}
<path d="M-165,-175 H165 V150 H-165Z" fill="#FFFDF5" class="o" transform="rotate(-2)"/>
<g transform="rotate(-2)">{top}{lines}</g>'''
days=[("الحد","حر"),("الاتنين","برد"),("التلات","النت فاصل"),("الأربع","النت رجع")]
def daypage(d,r):
    return f'''{shadow(100,150)}
<rect x="-115" y="-150" width="230" height="290" rx="10" fill="#FFF8EC" class="o"/>
<rect x="-115" y="-150" width="230" height="70" rx="10" fill="#6FB7D6" class="o"/>
{T(0,-102,0,d,34,"#FFF8EC")}
{T(0,20,0,r,32)}
<path class="t" d="M-80,60 H80 M-60,85 H60"/>'''
card_back=f'''{shadow(90,170)}
<rect x="-110" y="-160" width="220" height="310" rx="18" fill="#5E9A4E" class="o"/>
<rect x="-92" y="-142" width="184" height="274" rx="12" fill="none" stroke="#FFF3DC" stroke-width="4" opacity=".7"/>
<circle cx="0" cy="-5" r="62" fill="#FFD23F" class="o"/><circle cx="0" cy="-5" r="80" fill="#FFD23F" opacity=".25"/>
{T(0,25,0,"؟",90)}'''
def card_front(n,name,col):
    return f'''{shadow(90,170)}
<rect x="-110" y="-160" width="220" height="310" rx="18" fill="#FFF3DC" class="o"/>
<rect x="-110" y="-160" width="220" height="70" rx="18" fill="{col}" class="o"/>
{T(0,-108,0,str(n),44,"#FFF3DC")}
<rect x="-80" y="-70" width="160" height="150" rx="10" fill="none" class="t" stroke-dasharray="8 8"/>
{T(0,15,0,"الشخصية",18,weight=400,extra=";opacity:.5")}
{T(0,122,0,name,24)}'''
blanket=f'''{shadow(150,150)}
<path d="M-160,-120 Q-60,-170 40,-130 Q140,-150 170,-110 L150,120 Q60,150 -20,120 Q-110,150 -170,110Z" fill="#9B7BC8" class="o"/>
<path d="M120,-130 L150,120 Q60,150 -20,120 L10,-125Z" fill="#7B5BA8" opacity=".45"/>
<g fill="#FFD23F" stroke="{INK}" stroke-width="2"><circle cx="-90" cy="-40" r="9"/><circle cx="20" cy="10" r="9"/><circle cx="-40" cy="70" r="9"/><circle cx="90" cy="-50" r="9"/><circle cx="100" cy="60" r="9"/></g>
<path class="t" d="M-140,-80 q40,30 20,80 M60,-100 q-20,60 10,110"/>'''
sheet("ep03_props_1_hook_planner.svg","صبّارة | 03 | حاجات الهوك والمخطِّط",[
 ("p_alarm","منبّه السبت","بيرن ويتنطط (أول فريم)",alarm),
 ("p_alarm_flat","المنبّه بعد الضربة","بيتفرطح ويسكت",alarm_flat),
 ("p_calendar_12_saturdays","رزنامة 12 سبت","جنب كل سبت: هبدأ",calendar),
 ("p_blanket_cape","البطانية","بتطير ورا ضهرها زي عباية",blanket),
 ("p_week_plan","خطة الأسبوع","",planner(False)),
 ("p_week_plan_next","خطة الأسبوع الجاي","العنوان متشطب",planner(True)),
 ("p_type_card_back","كارت النوع المقلوب","رقم 3 بيفضل كده لنص الحلقة",card_back),
])
# extra sheet for day pages + 4 card fronts
sheet("ep03_props_2_cards_days.svg","صبّارة | 03 | كروت الأنواع وورق الأيام",[
 ("p_day_sun","الحد","",daypage(*days[0])),("p_day_mon","الاتنين","",daypage(*days[1])),
 ("p_day_tue","التلات","",daypage(*days[2])),("p_day_wed","الأربع","",daypage(*days[3])),
 ("p_card_1","كارت 1","المخطِّط",card_front(1,"المخطِّط","#5E9A4E")),
 ("p_card_2","كارت 2","الخايف",card_front(2,"الخايف","#F2994A")),
 ("p_card_3","كارت 3","بتاع التعديلات",card_front(3,"بتاع التعديلات","#6FB7D6")),
 ("p_card_4","كارت 4","الرايق بتاع آخر ليلة",card_front(4,"الرايق","#C9963F")),
])
# ---------- sheet 3: egg + ice ----------
book_closed=f'''{shadow(130,120)}
<path d="M-140,-60 L120,-90 L150,60 L-110,95Z" fill="#3F6FB5" class="o"/>
<path d="M-110,95 L-110,115 L150,80 L150,60Z" fill="#FFF8EC" class="o"/>
<path d="M-140,-60 L-140,-40 L-110,115 L-110,95Z" fill="#2E5490" class="o"/>
<path class="t" d="M-90,96 L140,66 M-90,103 L140,73"/>
<rect x="-60" y="-35" width="130" height="40" fill="#FFF3DC" class="o" stroke-width="2" transform="rotate(-7)"/>
{T(5,-5,0,"الامتحان",20)}'''
book_open=f'''{shadow(150,110)}
<path d="M0,-80 Q-80,-110 -170,-85 L-170,80 Q-80,60 0,90Z" fill="#FFFDF5" class="o"/>
<path d="M0,-80 Q80,-110 170,-85 L170,80 Q80,60 0,90Z" fill="#FFF8EC" class="o"/>
<path class="l" d="M0,-80 V90" stroke-width="2"/>
<path class="t" d="M-150,-50 Q-80,-70 -20,-50 M-150,-20 Q-80,-40 -20,-20 M-150,10 Q-80,-10 -20,10 M20,-50 Q80,-70 150,-50 M20,-20 Q80,-40 150,-20 M20,10 Q80,-10 150,10"/>
{T(-85,60,0,"صفحة 12",20)}'''
hourglass=f'''{shadow(80,150)}
<rect x="-85" y="-150" width="170" height="26" rx="8" fill="#C9963F" class="o"/>
<rect x="-85" y="122" width="170" height="26" rx="8" fill="#C9963F" class="o"/>
<path d="M-65,-124 Q-65,-30 -8,0 Q-65,30 -65,122 H65 Q65,30 8,0 Q65,-30 65,-124Z" fill="#E7F4F8" class="o" opacity=".95"/>
<path d="M-40,-60 Q0,-40 40,-60 Q30,-20 0,-4 Q-30,-20 -40,-60Z" fill="#F2B84B"/>
<path d="M0,0 V90" stroke="#F2B84B" stroke-width="4"/>
<path d="M-55,118 Q0,70 55,118Z" fill="#F2B84B" class="o" stroke-width="2"/>
<rect x="-50" y="-205" width="100" height="40" rx="8" fill="#FFF3DC" class="o" stroke-width="2"/>{T(0,-176,0,"5 دقايق",22)}'''
juice=f'''{shadow(70,130)}
<path d="M-60,-100 L-45,125 H45 L60,-100Z" fill="#FFF3DC" class="o" opacity=".9"/>
<path d="M-55,-40 L-45,125 H45 L55,-40Z" fill="#F2994A"/>
<path class="o" d="M-60,-100 L-45,125 H45 L60,-100Z" fill="none"/>
<path class="l" d="M20,-100 L55,-180 L80,-180" stroke="#E4572E" stroke-width="8"/>
<circle cx="-55" cy="-100" r="30" fill="#F2B84B" class="o"/><path class="t" d="M-55,-100 l0,-24 M-55,-100 l20,12 M-55,-100 l-20,12"/>'''
def phone(screen):
    return f'''{shadow(90,185)}
<rect x="-105" y="-190" width="210" height="380" rx="30" fill="#3B3A45" class="o"/>
<rect x="-90" y="-165" width="180" height="320" rx="14" fill="#FFF8EC" class="o" stroke-width="2"/>
<rect x="-28" y="-182" width="56" height="9" rx="4" fill="#1F1E26"/>{screen}'''
msg_screen=f'''<rect x="-90" y="-165" width="180" height="40" rx="14" fill="#6FB7D6"/>{T(0,-139,0,"المدير",20,"#FFF8EC")}
<rect x="-84" y="-100" width="168" height="110" rx="12" fill="#DDF2D0" class="o" stroke-width="2"/>
{T(74,-70,0,"صباح الخير يا فندم،",15,anchor="end")}{T(74,-45,0,"بخصوص الملف اللي",15,anchor="end")}{T(74,-20,0,"حضرتك طلبته...",15,anchor="end")}
<rect x="-80" y="60" width="160" height="34" rx="17" fill="#FFF" class="o" stroke-width="2"/><path class="l" d="M-60,72 v12" stroke-width="2"/>
<rect x="-70" y="110" width="140" height="34" rx="10" fill="#E4572E" class="o" stroke-width="2"/>{T(0,134,0,"تعديل 12",20,"#FFF8EC")}'''
reply_screen=f'''<rect x="-90" y="-165" width="180" height="40" rx="14" fill="#6FB7D6"/>{T(0,-139,0,"المدير",20,"#FFF8EC")}
<rect x="-75" y="-105" width="150" height="70" rx="12" fill="#DDF2D0" class="o" stroke-width="2"/>{T(62,-75,0,"صباح الخير يا فندم...",15,anchor="end")}{T(-60,-48,0,"✓✓",14,"#3F6FB5",anchor="start")}
<rect x="-75" y="-10" width="80" height="70" rx="12" fill="#FFF" class="o" stroke-width="2"/>
<g transform="translate(-35,25)"><path d="M-14,4 V18 H-6 V4Z M-6,6 Q-4,-6 0,-14 Q8,-18 6,-6 L4,2 H16 Q22,4 18,10 L14,18 Q12,22 6,22 H-6" fill="#F2B84B" class="o" stroke-width="2"/></g>
{T(0,100,0,"بعد ثانيتين",18,weight=400,extra=";opacity:.6")}'''
def version_doc(n):
    return f'''<rect x="-80" y="-110" width="160" height="210" rx="8" fill="#FFFDF5" class="o"/>
<rect x="-80" y="-110" width="160" height="40" rx="8" fill="#6FB7D6" class="o" stroke-width="2"/>{T(0,-82,0,"النسخة "+str(n),20,"#FFF8EC")}
{T(65,-40,0,"صباح الخير يا فندم،",15,anchor="end")}{T(65,-15,0,"بخصوص الملف اللي",15,anchor="end")}{T(65,10,0,"حضرتك طلبته...",15,anchor="end")}
<path class="t" d="M-60,40 H60 M-60,62 H40"/>'''
versions=f'''{shadow(180,150)}
<g transform="translate(-95,10) rotate(-3)">{version_doc(12)}</g>
<g transform="translate(95,10) rotate(3)">{version_doc(1)}</g>
<g transform="rotate(-12)"><rect x="-110" y="-40" width="220" height="80" rx="10" fill="none" stroke="#E4572E" stroke-width="8"/>{T(0,20,0,"مطابق",52,"#E4572E")}</g>'''
wall_clock=f'''{shadow(70,120)}
<circle cx="0" cy="0" r="100" fill="#FFF3DC" class="o"/><circle cx="0" cy="0" r="84" fill="none" class="t"/>
<g fill="{INK}"><circle cx="0" cy="-72" r="5"/><circle cx="72" cy="0" r="5"/><circle cx="0" cy="72" r="5"/><circle cx="-72" cy="0" r="5"/></g>
<path class="l" d="M0,0 V-55 M0,0 L45,25" stroke-width="7"/><circle cx="0" cy="0" r="8" fill="{INK}"/>
<path class="l" d="M-120,-70 a140,140 0 0 1 90,-60 M120,70 a140,140 0 0 1 -90,60" stroke-width="4" opacity=".6"/>
<path d="M-38,-128 l10,-6 l-4,12Z M38,128 l-10,6 l4,-12Z" fill="{INK}" opacity=".6"/>'''
sheet("ep03_props_3_egg_ice.svg","صبّارة | 03 | حاجات الخايف (البيضة) وبتاع التعديلات (التلج)",[
 ("p_book_closed","كتاب الامتحان مقفول","",book_closed),
 ("p_book_open","كتاب مفتوح","صفحة 12",book_open),
 ("p_hourglass_5min","الساعة الرملية","5 دقايق",hourglass),
 ("p_juice","كوباية العصير","البيضة رايقة أول أسبوع",juice),
 ("p_phone_message","موبايل الرسالة","عداد التعديل بيتغير 1 لـ 12",phone(msg_screen)),
 ("p_versions_identical","النسخة 1 والنسخة 12","وختم مطابق",versions),
 ("p_phone_thumbs_up","رد المدير","صباع لفوق بعد ثانيتين",phone(reply_screen)),
 ("p_wall_clock_spin","ساعة الحيط","بتلف بسرعة وهو بيعدّل",wall_clock),
])
# ---------- sheet 4: falafel + law + tips ----------
hammock=f'''{shadow(190,150)}
<path class="l" d="M-190,140 V-120 M190,140 V-120" stroke="#8B5A3C" stroke-width="12"/>
<path class="l" d="M-190,-100 L-140,-20 M190,-100 L140,-20" stroke-width="3"/>
<path d="M-150,-30 Q0,110 150,-30 Q0,60 -150,-30Z" fill="#F0568B" class="o"/>
<path class="t" d="M-120,-10 Q0,80 120,-10 M-90,10 Q0,75 90,10"/>
<path d="M-150,-30 Q0,60 150,-30" class="l" stroke-width="2"/>'''
laptop=f'''{shadow(170,110)}
<path d="M-150,-130 H150 V60 H-150Z" fill="#3B3A45" class="o"/>
<rect x="-132" y="-114" width="264" height="158" rx="4" fill="#E7F4F8"/>
<path class="t" d="M-110,-90 H90 M-110,-65 H110 M-110,-40 H60 M-110,-15 H100 M-110,10 H40" opacity=".55"/>
<path d="M-185,60 H185 L165,100 H-165Z" fill="#B8B0A3" class="o"/>
<rect x="-40" y="70" width="80" height="12" rx="4" fill="#8F877B"/>'''
board=f'''{shadow(200,190)}
<rect x="-210" y="-160" width="420" height="300" rx="8" fill="#8B5A3C" class="o"/>
<rect x="-192" y="-142" width="384" height="264" rx="4" fill="#2F4A3A" class="o" stroke-width="2"/>
{T(0,-90,0,"قانون الشغلانة",30,"#F6F1E1")}
{T(0,-30,0,"ساعة شغل + أسبوع تأجيل = ؟",24,"#F6F1E1")}
<path d="M-140,10 H140" stroke="#F6F1E1" stroke-width="2" stroke-dasharray="10 8" opacity=".6"/>
{T(0,70,0,"ساعة + أسبوع ضمير",30,"#FFD23F")}
<path class="l" d="M-150,190 V140 M150,190 V140" stroke="#8B5A3C" stroke-width="10"/>'''
guilt=f'''{shadow(200,150)}
<path d="M-200,140 L-60,-150 L-10,-60 L40,-170 L200,140Z" fill="#8E8A9E" class="o"/>
<path d="M40,-170 L200,140 H60 L20,-40Z" fill="#6F6B82" opacity=".55"/>
<path d="M-60,-150 L-90,-90 L-60,-100 L-40,-80Z M40,-170 L10,-110 L40,-120 L60,-100Z" fill="#FFF" opacity=".85"/>
<rect x="-120" y="40" width="240" height="50" rx="8" fill="#FFF3DC" class="o" stroke-width="2"/>{T(0,75,0,"تأنيب ضمير",26)}
<g transform="translate(-205,100) scale(.35)"><circle r="60" fill="#FFF3DC" class="o"/><path class="l" d="M0,0 V-38 M0,0 L28,14" stroke-width="7"/></g>
{T(-205,150,0,"شغل",18)}'''
def plate(y,w=120): return f'<ellipse cx="0" cy="{y}" rx="{w}" ry="18" fill="#FFF8EC" class="o" stroke-width="2.5"/><ellipse cx="0" cy="{y-2}" rx="{w*0.6:.0f}" ry="9" class="t"/>'
dish_tower=f'''<g transform="translate(0,-25)">{shadow(150,195)}
<path d="M-170,150 H170 L150,200 H-150Z" fill="#B8B0A3" class="o"/>
{''.join(plate(140-i*20, 120-(i%3)*8) for i in range(13))}
<g transform="translate(0,-140)"><path d="M-80,-10 H80 L70,60 H-70Z" fill="#8F877B" class="o"/><path class="l" d="M-80,0 h-25 M80,0 h25" stroke-width="7"/>
<ellipse cx="0" cy="-10" rx="80" ry="14" fill="#A39B8E" class="o"/>
<path class="l" d="M-30,20 q8,-6 16,0 M14,20 q8,-6 16,0" stroke-width="3"/><path class="l" d="M-12,42 q12,-8 24,0" stroke-width="3"/>
<path d="M45,10 q5,10 0,16 q-5,-6 0,-16Z" fill="#9FD8F2" stroke="{INK}" stroke-width="1.2"/></g></g>'''
bell_battery=f'''<g transform="translate(-95,0)">{shadow(60,110)}
<path d="M-60,60 Q-55,-40 0,-60 Q55,-40 60,60Z" fill="#F2B84B" class="o"/><rect x="-75" y="55" width="150" height="20" rx="8" fill="#C9963F" class="o"/>
<circle cx="0" cy="90" r="14" fill="#C9963F" class="o"/><circle cx="0" cy="-66" r="9" fill="#C9963F" class="o"/>
<path class="l" d="M-85,-40 l-22,-12 M-90,0 l-26,0 M85,-40 l22,-12 M90,0 l26,0" stroke-width="4"/>{T(0,-95,0,"ترررن",24,"#E4572E")}</g>
<g transform="translate(110,0)">{shadow(55,110)}
<rect x="-50" y="-100" width="100" height="190" rx="12" fill="#FFF8EC" class="o"/><rect x="-20" y="-116" width="40" height="16" rx="4" fill="{INK}"/>
<rect x="-38" y="50" width="76" height="28" rx="5" fill="#E4572E"/>{T(0,-20,0,"3%",30,"#E4572E")}</g>'''
pillow=f'''{shadow(150,120)}
<path d="M-160,-70 Q-170,-100 -130,-95 Q0,-120 130,-95 Q170,-100 160,-70 Q175,0 160,70 Q170,100 130,95 Q0,120 -130,95 Q-170,100 -160,70 Q-175,0 -160,-70Z" fill="#FFF3DC" class="o"/>
<path class="t" d="M-120,-60 Q0,-80 120,-60 M-130,0 Q0,-15 130,0"/><path d="M60,-95 Q150,-90 160,0 Q160,80 130,95 Q60,100 90,40Z" fill="#E7D3AE" opacity=".6"/>
<circle cx="0" cy="10" r="10" fill="#F0568B" opacity=".5"/>'''
sticky=f'''{shadow(110,140)}
<path d="M-120,-120 H120 V95 L90,125 H-120Z" fill="#FFE66D" class="o" transform="rotate(-4)"/>
<path d="M90,125 V95 H120Z" fill="#E9CF4E" class="o" stroke-width="2" transform="rotate(-4)"/>
<g transform="rotate(-4)">{T(0,-50,0,"افتح الكتاب",30)}{T(0,0,0,"صفحة 12",36,"#E4572E")}</g>
<rect x="-40" y="-135" width="80" height="28" fill="#FFFFFF" opacity=".55" transform="rotate(-4)"/>'''
def fball(r,x=0,y=0):
    cid=f"fb{abs(int(x))}_{abs(int(y))}_{int(r)}"
    return f'<clipPath id="{cid}"><circle cx="{x}" cy="{y}" r="{r-1}"/></clipPath><circle cx="{x}" cy="{y}" r="{r}" fill="#A0652A"/><circle cx="{x+r*0.35:.0f}" cy="{y+r*0.3:.0f}" r="{r}" fill="#7E4B1C" opacity=".45" clip-path="url(#{cid})"/><circle cx="{x}" cy="{y}" r="{r}" fill="none" class="o"/><g fill="#F6E7B8">'+''.join(f'<ellipse cx="{x+dx*r:.0f}" cy="{y+dy*r:.0f}" rx="{max(2,r*0.06):.1f}" ry="{max(1.2,r*0.035):.1f}"/>' for dx,dy in [(-.4,-.4),(.1,-.6),(.4,-.1),(-.5,.2),(0,.1),(.3,.45),(-.2,.55)])+'</g>'
falafel_big=f'''{shadow(150,150)}{fball(135,0,0)}<path class="t" d="M-60,-30 q20,10 40,0 M10,40 q20,10 40,0"/>'''
falafel_small=f'''{shadow(170,120)}'''+''.join(fball(30,-150+i*60,80-(i%2)*20) for i in range(6))+''.join(fball(26,-120+i*60,20-(i%2)*18) for i in range(5))+f'''
{T(0,-100,0,"كور صغيرة كل يوم",24)}'''
sheet("ep03_props_4_falafel_law_tips.svg","صبّارة | 03 | حاجات الرايق والقانون والنصايح",[
 ("p_hammock","الأرجوحة الشبكة","الفلافل رايق طول الأسبوع",hammock),
 ("p_laptop","اللابتوب","شغل أسبوع في ساعتين",laptop),
 ("p_chalkboard_law","سبورة القانون","قانون الشغلانة",board),
 ("p_guilt_mountain","جبل تأنيب الضمير","وجنبه ساعة الشغل الصغيرة",guilt),
 ("p_dish_tower","برج الأطباق","والحلّة وشّها تعبان",dish_tower),
 ("p_bell_battery","جرس الدماغ والبطارية","الشغلانة بترن في دماغك",bell_battery),
 ("p_pillow","مخدة البخّاخ","بيقدّمها للمشاهد",pillow),
 ("p_sticky_note","الورقة اللاصقة","أول خطوة صغيرة",sticky),
])
def wallcal(head,big,col):
    return f'''{shadow(110,165)}
<rect x="-130" y="-160" width="260" height="310" rx="10" fill="#FFF8EC" class="o"/>
<rect x="-130" y="-160" width="260" height="66" rx="10" fill="{col}" class="o"/>
<g fill="{INK}"><circle cx="-70" cy="-166" r="7"/><circle cx="70" cy="-166" r="7"/></g>
{T(0,-116,0,head,24,"#FFF8EC")}
<ellipse cx="0" cy="10" rx="95" ry="55" fill="none" stroke="#E4572E" stroke-width="6"/>
{T(0,22,0,big,28)}
<path class="t" d="M-90,100 H90 M-70,125 H70"/>'''
folder=f'''{shadow(150,150)}
<path d="M-170,-110 H-60 L-35,-85 H170 V130 H-170Z" fill="#D9A866" class="o"/>
<path d="M-170,-60 H170 V130 H-170Z" fill="#E9BE7B" class="o"/>
<rect x="-110" y="-20" width="220" height="60" rx="8" fill="#FFF3DC" class="o" stroke-width="2"/>{T(0,20,0,"الأنواع الأربعة",26)}
<path class="t" d="M-140,80 H140 M-140,100 H100"/>'''
alert=f'''{shadow(170,160)}
<rect x="-200" y="-140" width="400" height="280" rx="14" fill="#C0392B" class="o"/>
<path d="M0,-100 L70,20 H-70Z" fill="#FFD23F" class="o"/>{T(0,8,0,"!",56)}
{T(0,85,0,"حقيقة صادمة",40,"#FFF3DC")}
<path class="l" d="M-212,-120 l-14,-10 M-214,-70 l-16,0 M212,-120 l14,-10 M214,-70 l16,0" stroke-width="5"/>'''
sheet("ep03_props_5_falafel_balls.svg","صبّارة | 03 | نصيحة الرايق وحاجات تانية",[
 ("p_calendar_exam","رزنامة البيضة","الامتحان بعد أسبوعين",wallcal("الامتحان","بعد أسبوعين","#F2994A")),
 ("p_calendar_deadline","آخر ميعاد","الرايق رايق لحد هنا",wallcal("آخر ميعاد","الخميس","#C9963F")),
 ("p_folder_types","ملف الأنواع الأربعة","صبّارة بتقفله في الجزء 6",folder),
 ("p_alert_screen","شاشة الحقيقة الصادمة","بصوت إنذار",alert),
 ("p_falafel_giant","كورة الفلافل الضخمة","قد البطيخة",falafel_big),
 ("p_falafel_small","الكور الصغيرة","متقسمة على الأيام",falafel_small),
])
print("ok")
