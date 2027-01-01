import sys,base64,os,time
from playwright.sync_api import sync_playwright
w,W,N=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]);os.makedirs('frames',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);g=b.new_page(viewport={'width':1920,'height':1080})
    g.goto('file://'+os.path.abspath('ep05.html')+'?render=1');g.evaluate('document.fonts.ready');g.evaluate('render(1)');g.wait_for_timeout(500);c=g.context.new_cdp_session(g);t0=time.time();n=0
    for f in range(w,N,W):
        o=f'frames/f{f:05d}.jpg'
        if os.path.exists(o):continue
        g.evaluate(f'render({f/30})');d=c.send('Page.captureScreenshot',{'format':'jpeg','quality':93,'optimizeForSpeed':True})['data']
        open(o+'.t','wb').write(base64.b64decode(d));os.rename(o+'.t',o);n+=1
        if n%300==0:print(w,f,round(n/(time.time()-t0),1),'fps',flush=True)
    b.close();print('done',w,flush=True)
