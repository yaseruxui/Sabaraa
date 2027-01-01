import sys,json,subprocess,os
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
ts=[float(x) for x in sys.argv[2:]]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1920,'height':1080})
    errs=set();g.on('pageerror',lambda e:errs.add(str(e)));g.goto('file://'+os.path.abspath('ep05.html')+'?render=1');g.evaluate('document.fonts.ready')
    n=len(ts);W=4;s=Image.new('RGB',(W*600,((n+W-1)//W)*338));d=ImageDraw.Draw(s)
    for i,t in enumerate(ts):
        try:g.evaluate(f'render({t})')
        except Exception as e: print('ERR',t,str(e)[:300]);continue
        g.wait_for_timeout(60);g.screenshot(path='/tmp/s.png');x,y=i%W*600,i//W*338;s.paste(Image.open('/tmp/s.png').convert('RGB').resize((600,338)),(x,y));d.rectangle((x,y,x+70,y+18),fill='black');d.text((x+4,y+3),str(t),fill='white')
    s.save(sys.argv[1]);print(errs);b.close()
