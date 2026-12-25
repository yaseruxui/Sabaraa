# Line times for ep04 from speech recognition (voices/ep04/asr_match.json) snapped to the nearest short pause.
# Writes voices/ep04/narr_times.json (narr_full.wav is made by align_parts.js: parts joined with 1s gaps).
import json,re,subprocess,os
V=lambda f: os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','voices','ep04',f)
A=json.load(open(V('asr_match.json')))
L=json.loads(subprocess.run(['node','-e',"console.log(JSON.stringify(require('./lines.js').LINES.map(l=>l[0])))"],capture_output=True,text=True,cwd=os.path.dirname(os.path.abspath(__file__))).stdout)
SPLIT=[10,9,11,12]; GAP=1.0
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
def sil(f):
    e=subprocess.run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=noise=-38dB:d=0.07','-f','null','-'],capture_output=True,text=True).stderr
    st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',e)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',e)]
    return list(zip(st,en+[dur(f)]*(len(st)-len(en))))
times={}; off=0; li=0
for p,n in enumerate(SPLIT,1):
    f=V(f'part{p}.wav'); D=dur(f); S=sil(f); ids=L[li:li+n]
    sp0 = S[0][1] if S and S[0][0]<0.05 else 0.0
    sp1 = S[-1][0] if S and S[-1][1]>=D-0.05 else D
    st=[sp0]+[None]*(n-1); en=[None]*(n-1)+[sp1]
    for k in range(n-1):
        a,b=A[ids[k]],A[ids[k+1]]
        t=(a['e']+b['s'])/2
        c=[s for s in S if s[1]>t-0.6 and s[0]<t+0.6 and s[0]>0.05 and s[1]<D-0.05]
        if c:
            s=max(c,key=lambda s:(s[1]-s[0])-0.8*abs((s[0]+s[1])/2-t)); en[k]=s[0]; st[k+1]=s[1]; how='pause %.2f'%(s[1]-s[0])
        else: en[k]=t; st[k+1]=t; how='cut'
        print(ids[k],'| next at %.2f'%st[k+1],how)
    for k in range(n): times[ids[k]]=[round(off+max(0,st[k]-0.04),2),round(off+en[k]+0.06,2)]
    off+=D+GAP; li+=n
json.dump(times,open(V('narr_times_full.json'),'w'),indent=1)
for k,v in times.items(): print(k,v,round(v[1]-v[0],2))
