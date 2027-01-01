# split every take into its script lines at the pauses, by best fit to the expected length of each line
import json,subprocess,numpy as np,re
from scipy.io import wavfile
V='../../voices/ep05/'
L=json.loads(subprocess.check_output(['node','-e',"const L=require('./lines.js'),c={};console.log(JSON.stringify(L.map(x=>{c[x[0]]=(c[x[0]]||0)+1;return [x[0]+c[x[0]],x[1],x[2]]})))"]))
by={}
for i,w,t in L:by.setdefault(w,[]).append((i,t))
n=by['narr'];T=[('narr1_Veda',n[:11]),('narr2_Veda',n[11:27]),('narr3_Veda',n[27:]),('falafel_Finn',by['fal']),('egg_Sola',by['egg']),('ice_Lumi',by['ice']),('spray_Bodi',by['spr']),('salary_Koda',by['sal'])]
out={}
for f,ls in T:
    sr,x=wavfile.read(V+f+'.wav');x=x.astype(float)/32768;h=int(sr*.01);e=np.array([np.sqrt(np.mean(x[i:i+h]**2)) for i in range(0,len(x)-h,h)])
    th=max(.006,np.percentile(e,95)*.045);v=e>th;runs=[];i=0
    while i<len(v):
        if v[i]:
            j=i
            while j<len(v) and v[j:j+12].any():j+=1
            if j-i>=5:runs.append([i/100,j/100])
            i=j
        else:i+=1
    w=[len(re.sub(r'[^\u0621-\u064a]','',t))+3 for _,t in ls];voiced=sum(b-a for a,b in runs);per=voiced/sum(w)
    N,K=len(runs),len(ls);INF=1e9;D=np.full((K+1,N+1),INF);P={};D[0,0]=0
    for k in range(1,K+1):
        for j in range(k,N+1):
            for i in range(k-1,j):
                if D[k-1,i]>=INF:continue
                dur=sum(b-a for a,b in runs[i:j]);gap=runs[i][0]-runs[i-1][1] if i else 1;inner=max([runs[q+1][0]-runs[q][1] for q in range(i,j-1)],default=0)
                c=D[k-1,i]+((dur-w[k-1]*per)/(.35+w[k-1]*per*.25))**2+(0 if i==0 else max(0,.95-gap)*6)+max(0,inner-.6)*5
                if c<D[k,j]:D[k,j]=c;P[k,j]=i
    j=N;seg=[]
    for k in range(K,0,-1):i=P[k,j];seg.append((i,j));j=i
    seg.reverse();print(f,f'{len(x)/sr:.1f}s runs',N,'cost',round(D[K,N],1))
    for (i,j),(id,t) in zip(seg,ls):
        a,b=runs[i][0],runs[j-1][1];g=runs[i][0]-runs[i-1][1] if i else 0;out[id]=[f,round(max(0,a-.04),3),round(b+.08,3)];print('  ',id,f'{a:.2f}-{b:.2f} d={b-a:.2f} gap={g:.2f} c/s={len(t)/(b-a):.1f}',[round(runs[q+1][0]-runs[q][1],2) for q in range(i,j-1)],t[:34])
json.dump(out,open('cuts.json','w'),indent=0)
