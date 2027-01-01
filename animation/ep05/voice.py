# cuts.json -> tightened clips, voice.js (durations + mouth envelopes), voice.wav comes later from mix
import json,subprocess,numpy as np
from scipy.io import wavfile
V='../../voices/ep05/';C=json.load(open('cuts.json'))
# manual fix: «ده؟» and «أخوك» were counted with the line before
import re
def runs(x,sr):
    h=int(sr*.01);e=np.array([np.sqrt(np.mean(x[i:i+h]**2)) for i in range(0,len(x)-h,h)]);th=max(.006,np.percentile(e,95)*.045);v=e>th;r=[];i=0
    while i<len(v):
        if v[i]:
            j=i
            while j<len(v) and v[j:j+12].any():j+=1
            if j-i>=5:r.append((i*h,min(len(x),j*h)))
            i=j
        else:i+=1
    return r
cache={}
def load(f):
    if f not in cache:sr,x=wavfile.read(V+f+'.wav');cache[f]=(sr,x.astype(float)/32768)
    return cache[f]
sr,x=load('narr3_Veda');a=int(66.2*sr);b=int(70.85*sr);r=[(p/sr+66.2,q/sr+66.2) for p,q in runs(x[a:b],sr)];print('end runs',[(round(p,2),round(q,2)) for p,q in r])
g=2
C['end1']=['narr3_Veda',r[0][0]-.04,r[g-1][1]+.08];C['end3']=['narr3_Veda',r[g][0]-.04,r[-1][1]+.08];print('split',C['end1'],C['end3'])
C['case3']=['narr1_fix_Veda',11.69,17.14] # re-take: والتلاتة
CAP={'hook3':.45,'egg3':.5,'cam5':.55,'conf3':.45,'ice4':.5,'truth1':.45,'truth2':.5,'truth3':.5,'end2':.45,'fal4':.4,'verdict5':.4,'end3':.35,'bye2':.38}
OUT={};NAR={};ENV={};W4=None;SR=24000
lev={}
for id,(f,a,b) in C.items():
    sr,x=load(f);s=x[int(max(0,a)*sr):int(b*sr)];rr=runs(s,sr);cap=CAP.get(id,.24);out=[];on=[]
    pos=0
    for k,(p,q) in enumerate(rr):
        p0=max(0,p-int(.03*sr));q0=min(len(s),q+int(.05*sr))
        if k:
            gap=(p-rr[k-1][1])/sr;gp=min(gap,cap) ;fill=max(0,int((gp-.08)*sr));out.append(np.zeros(fill));pos+=fill
        seg=s[p0:q0].copy();n=int(.008*sr);seg[:n]*=np.linspace(0,1,n);seg[-n:]*=np.linspace(1,0,n);on.append(pos/sr);out.append(seg);pos+=len(seg)
    y=np.concatenate(out)
    tempo=1.06 if f.startswith('narr') and not id.startswith('truth') else 1.0
    if tempo!=1:
        wavfile.write('/tmp/a.wav',sr,(y*32767).astype('int16'));subprocess.run(['ffmpeg','-v','error','-y','-i','/tmp/a.wav','-af',f'atempo={tempo}','-ar',str(sr),'/tmp/b.wav'],check=True);_,y=wavfile.read('/tmp/b.wav');y=y.astype(float)/32768
    # even loudness across characters
    act=y[np.abs(y)>.01];rms=np.sqrt(np.mean(act**2));tgt=.115*(.8 if f.startswith('spray') else 1);y*=tgt/rms;pk=np.abs(y).max();y=np.tanh(y*1.0/.95)*.95 if pk>.9 else y
    OUT[id]=y;NAR[id]=round(len(y)/sr,3)
    h=sr//30;e=np.array([np.sqrt(np.mean(y[i:i+h]**2)) for i in range(0,len(y),h)]);m=np.percentile(e,92);ENV[id]=[round(float(min(1,max(0,(v/m-.12)/.9))),2) for v in e]
    if id=='conf3':W4=[round(o,2) for o in on];print('words',W4)
np.savez('/tmp/clips.npz',**OUT)
open('voice.js','w').write('var NARR5='+json.dumps(NAR)+';\nvar MOUTH='+json.dumps(ENV,separators=(',',':'))+';\nvar CW='+json.dumps(W4)+';\n')
print('spoken',round(sum(NAR.values()),1))
