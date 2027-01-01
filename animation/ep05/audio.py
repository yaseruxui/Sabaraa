import json,numpy as np
from scipy.io import wavfile
from scipy.signal import butter,lfilter
J=json.load(open('ev.json'));SR=44100;N=int(J['DUR']*SR)+SR;rng=np.random.default_rng(5)
T=lambda d:np.arange(int(d*SR))/SR
nz=lambda d:rng.standard_normal(int(d*SR))
def bp(x,a,b):
    B,A=butter(2,[a/(SR/2),b/(SR/2)],'band');return lfilter(B,A,x)
def lp(x,a):
    B,A=butter(2,a/(SR/2));return lfilter(B,A,x)
def tone(f,d,dec=8,h=(1,)):
    t=T(d);return sum(a*np.sin(2*np.pi*f*(i+1)*t) for i,a in enumerate(h))*np.exp(-dec*t)
def sweep(f0,f1,d,dec=0):
    t=T(d);f=np.linspace(f0,f1,len(t));return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-dec*t)
win=lambda x:x*np.sin(np.linspace(0,np.pi,len(x)))
def seq(*p):
    L=max(int(o*SR)+len(x) for o,x in p);y=np.zeros(L)
    for o,x in p:i=int(o*SR);y[i:i+len(x)]+=x
    return y
F={
'whoosh':lambda:win(bp(nz(.38),500,3500))*.35,'stamp':lambda:seq((0,sweep(140,45,.3,12)*1.0),(0,lp(nz(.12),1800)*np.exp(-35*T(.12))*.7)),
'hit':lambda:seq((0,tone(65.4,.9,4,(1,.5,.3))*.55),(0,tone(98,.9,5,(1,.4))*.3)),'buzz':lambda:np.sign(np.sin(2*np.pi*95*T(.45)))*.07*(np.sin(2*np.pi*13*T(.45))>-.3),
'ding':lambda:seq((0,tone(1318,.7,6)*.22),(.09,tone(1760,.7,6)*.2)),'fanfare':lambda:seq(*[(i*.11,tone(f,.5,5,(1,.5,.35,.2))*.14) for i,f in enumerate((523,659,784,1046))]),
'pop':lambda:sweep(320,900,.09,18)*.38,'scratch':lambda:seq((0,win(bp(nz(.16),900,5000))*.45),(.14,win(bp(nz(.2),500,2500))*.4)),
'creak':lambda:win(np.sign(sweep(70,130,.4)))*.05+win(bp(nz(.4),700,1500))*.09,'coin':lambda:seq((0,tone(2637,.3,14)*.13),(.04,tone(3520,.35,12)*.1)),'clink':lambda:seq((0,tone(1900,.25,18)*.15),(.07,tone(2500,.25,18)*.13)),
'puff':lambda:lp(win(nz(.24)),1500)*.3,'pen':lambda:win(bp(nz(.09),2500,7000))*.13,'twist':lambda:win(bp(nz(1.1),1200,2600))*(.6+.4*np.sin(2*np.pi*17*T(1.1)))*.16,
'alarm':lambda:np.sign(np.sin(2*np.pi*880*T(.13)))*.055,'ting':lambda:tone(2960,1.4,3.2,(1,.3))*.24,'sad':lambda:seq((0,tone(392,.35,3,(1,.4))*.17),(.3,tone(370,.35,3,(1,.4))*.17),(.6,tone(311,.8,3,(1,.4))*.17)),
'drip':lambda:sweep(700,1500,.07,25)*.22,'static':lambda:bp(nz(.55),800,8000)*.13,'beep':lambda:np.sin(2*np.pi*1200*T(.1))*.12,'tick':lambda:tone(1800,.04,80)*.2,'zoom':lambda:seq((0,sweep(200,650,.12,8)*.35),(0,win(bp(nz(.12),1500,6000))*.2)),
'lock':lambda:seq((0,tone(1500,.05,70)*.35),(.07,lp(nz(.08),2500)*np.exp(-50*T(.08))*.5)),'lamp':lambda:win(sweep(300,140,.6))*.14+win(bp(nz(.6),300,1200))*.2,'ghost':lambda:win(sweep(420,250,1.2))*.1+win(bp(nz(1.2),300,900))*.12,
'switch':lambda:tone(900,.03,110)*.16,'step':lambda:lp(nz(.07),700)*np.exp(-45*T(.07))*.7,'slam':lambda:seq((0,sweep(110,35,.5,8)),(0,lp(nz(.25),1200)*np.exp(-20*T(.25))*.8))}
fx=np.zeros(N)
def add(b,t,x,g=1):
    i=int(max(0,t)*SR);x=x[:max(0,len(b)-i)];b[i:i+len(x)]+=x*g
for k,t in J['e']:add(fx,t,F[k]())
hz=lambda m:440*2**((m-69)/12)
def bass(m,d=.5):
    t=T(d);return (np.sin(2*np.pi*hz(m)*t)+.45*np.sin(4*np.pi*hz(m)*t)*np.exp(-6*t)+.15*np.sin(6*np.pi*hz(m)*t)*np.exp(-12*t))*np.exp(-4.2*t)*(1-np.exp(-250*t))
def ep(m,d=1.6):
    t=T(d);return (np.sin(2*np.pi*hz(m)*t+.8*np.exp(-5*t)*np.sin(2*np.pi*hz(m)*2*t)))*np.exp(-2.6*t)*(1-np.exp(-200*t))
mu=np.zeros(N)
def noir(L):
    y=np.zeros(int(L*SR)+3*SR);b=60/126;W=[[38,41,45,48,46,45,41,40],[43,46,50,53,52,50,46,45],[38,41,45,48,46,45,41,40],[45,49,52,55,53,52,49,45]];Ch=[(62,65,69,72),(62,67,70,74),(62,65,69,72),(61,64,67,73)]
    i=0
    while i*b<L:
        bar=(i//8)%4;add(y,i*b,bass(W[bar][i%8]),.5)
        h=bp(nz(.09),6000,14000)*np.exp(-45*T(.09))
        add(y,i*b,h,.13);
        if i%2:add(y,i*b,bp(nz(.16),1500,6000)*np.exp(-22*T(.16)),.13);add(y,(i+.66)*b,h,.09)
        if i%8 in(1,):
            for m in Ch[bar]:add(y,(i+.66)*b,ep(m,.7),.05)
        if i%8==5:
            for m in Ch[bar]:add(y,i*b,ep(m,.5),.04)
        i+=1
    return y
def gold(L):
    y=np.zeros(int(L*SR)+3*SR);b=60/132;i=0
    while i*b<L:
        r=[48,53,55,48][(i//4)%4];add(y,i*b,bass(r if i%2==0 else r-5,.4),.45)
        if i%2:
            for m in(r+12,r+16,r+19):add(y,i*b,ep(m,.35),.08)
        add(y,i*b,bp(nz(.06),5000,12000)*np.exp(-60*T(.06)),.12);add(y,i*b,ep(r+24+[0,4,7,12][i%4],.5),.09);i+=1
    return y
def warm(L):
    y=np.zeros(int(L*SR)+4*SR);i=0
    while i*2.6<L:
        c=[(50,62,66,69,73),(47,62,66,71,74),(43,59,62,66,71),(45,61,64,67,71)][i%4]
        for j,m in enumerate(c):add(y,i*2.6+j*.26,ep(m,3),.12)
        i+=1
    return y
for a,b,m in J['mus']:
    L=b-a;x={'noir':noir,'gold':gold,'warm':warm}[m](L)[:int(L*SR)];f=int(min(.5 if m=='warm' else .12,L/4)*SR);x[-f:]*=np.linspace(1,0,f);
    if b>=J['DUR']-.1:q=int(3*SR);x[-q:]*=np.linspace(1,0,q)
    add(mu,a,x)
def rms(x):return np.sqrt(np.mean(x**2))
from scipy.signal import resample_poly
Z=np.load('/tmp/clips.npz');vo=np.zeros(N)
for c in J['CLIPS']:
    y=resample_poly(Z[c['id']],147,80)
    if c['who']=='spr': # whisper from behind the glass: a little room
        t=np.zeros(len(y)+SR);t[:len(y)]+=y
        for d,g in((.061,.28),(.127,.18),(.211,.11)):k=int(d*SR);t[k:k+len(y)]+=y*g
        y=t
    add(vo,c['at'],y)
B,A=butter(2,75/(SR/2),'high');vo=lfilter(B,A,vo)
# duck music and effects under the voice
k=int(.05*SR);env=np.sqrt(np.convolve(vo**2,np.ones(k)/k,'same'));g=np.minimum(1,env/.05);a=np.exp(-1/(.22*SR));s=np.maximum.accumulate(g[::-1][:1]);sm=np.zeros(N);v=0
g2=g[::64];a=np.exp(-64/(.28*SR));o=np.zeros(len(g2))
for i,x in enumerate(g2):v=max(x,v*a);o[i]=v
duck=np.interp(np.arange(N),np.arange(len(g2))*64,o)
mu*=.042/rms(mu)
mix=vo*1.25+mu*(1-.5*duck)+fx*.62*(1-.35*duck);mix=np.tanh(mix*1.05)/1.02
for n,x in(('mix',mix),('voice',vo),('music',mu),('sfx',fx*.62)):
    x=np.clip(x[:int(J['DUR']*SR)],-1,1);wavfile.write(f'/tmp/ep05_{n}.wav',SR,(np.stack([x,x],1)*32000).astype('int16'))
act=np.abs(vo)>.01;print('dur',J['DUR'],'voice',rms(vo[act]),'music under',rms((mu*(1-.5*duck))[act]),'sfx peak',np.abs(fx*.62).max(),'mix peak',np.abs(mix).max())
