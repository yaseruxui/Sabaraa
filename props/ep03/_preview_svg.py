# Preview renderer: shapes via cairosvg (text removed), Arabic text via PIL+raqm (proper shaping/RTL).
import sys, re, io, math, xml.etree.ElementTree as ET
import cairosvg
from PIL import Image, ImageDraw, ImageFont
NS='{http://www.w3.org/2000/svg}'
ET.register_namespace('', 'http://www.w3.org/2000/svg')
def parse_tf(s):
    m=[1,0,0,1,0,0]
    for name,args in re.findall(r'(\w+)\(([^)]*)\)', s or ''):
        a=[float(x) for x in re.split(r'[ ,]+', args.strip()) if x]
        if name=='translate': t=[1,0,0,1,a[0],a[1] if len(a)>1 else 0]
        elif name=='scale': sy=a[1] if len(a)>1 else a[0]; t=[a[0],0,0,sy,0,0]
        elif name=='rotate':
            r=math.radians(a[0]); c,s_=math.cos(r),math.sin(r); t=[c,s_,-s_,c,0,0]
            if len(a)==3:
                cx,cy=a[1],a[2]; m=mul(m,[1,0,0,1,cx,cy]); m=mul(m,t); t=[1,0,0,1,-cx,-cy]
        else: continue
        m=mul(m,t)
    return m
def mul(a,b):
    return [a[0]*b[0]+a[2]*b[1], a[1]*b[0]+a[3]*b[1], a[0]*b[2]+a[2]*b[3], a[1]*b[2]+a[3]*b[3], a[0]*b[4]+a[2]*b[5]+a[4], a[1]*b[4]+a[3]*b[5]+a[5]]
def style(el):
    d={}
    for kv in (el.get('style') or '').split(';'):
        if ':' in kv: k,v=kv.split(':',1); d[k.strip()]=v.strip()
    return d
def main(src,dst,scale=1.0):
    tree=ET.parse(src); root=tree.getroot()
    W=int(float(root.get('width'))); H=int(float(root.get('height')))
    texts=[]
    def walk(el,m,parent):
        m2=mul(m,parse_tf(el.get('transform')))
        for ch in list(el):
            if ch.tag==NS+'text':
                texts.append((m2,ch)); el.remove(ch)
            else: walk(ch,m2,el)
    walk(root,[1,0,0,1,0,0],None)
    png=cairosvg.svg2png(bytestring=ET.tostring(root),output_width=int(W*scale),output_height=int(H*scale))
    img=Image.open(io.BytesIO(png)).convert('RGBA')
    for m,t in texts:
        st=style(t); txt=''.join(t.itertext())
        cls=t.get('class') or ''
        size=float(st.get('font-size','22px').replace('px',''))
        bold=st.get('font-weight','400') in ('700','bold')
        font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', int(size*scale*1.0), layout_engine=ImageFont.Layout.RAQM)
        fill=st.get('fill','#2A1810'); op=float(st.get('opacity','1'))
        x,y=float(t.get('x',0)),float(t.get('y',0)); anchor=t.get('text-anchor') or st.get('text-anchor','start')
        bbox=font.getbbox(txt, direction='rtl' if re.search('[\u0600-\u06FF]',txt) else None)
        tw,th=bbox[2]-bbox[0], bbox[3]-bbox[1]
        pad=8; layer=Image.new('RGBA',(tw+pad*2, int(size*scale*1.6)+pad*2),(0,0,0,0))
        d=ImageDraw.Draw(layer)
        asc=font.getmetrics()[0]
        col=Image.new('RGBA',(1,1),fill).getpixel((0,0)); col=(col[0],col[1],col[2],int(255*op))
        d.text((pad-bbox[0],pad),txt,font=font,fill=col,direction='rtl' if re.search('[\u0600-\u06FF]',txt) else None)
        ax={'start':0,'middle':tw/2,'end':tw}[anchor]+pad
        ay=pad+asc
        ang=math.degrees(math.atan2(m[1],m[0]))
        px=(m[0]*x+m[2]*y+m[4])*scale; py=(m[1]*x+m[3]*y+m[5])*scale
        if abs(ang)>0.01:
            big=Image.new('RGBA',(layer.width*3,layer.height*3),(0,0,0,0)); ox,oy=layer.width,layer.height
            big.paste(layer,(ox,oy)); big=big.rotate(-ang,center=(ox+ax,oy+ay),resample=Image.BICUBIC)
            img.alpha_composite(big,(int(px-(ox+ax)),int(py-(oy+ay))))
        else:
            img.alpha_composite(layer,(int(px-ax),int(py-ay)))
    img.convert('RGB').save(dst,quality=90)
if __name__=='__main__':
    main(sys.argv[1],sys.argv[2],float(sys.argv[3]) if len(sys.argv)>3 else 1.0)
