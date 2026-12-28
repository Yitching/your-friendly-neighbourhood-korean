# Usage: MODELS=/path/to/models python3 voice/fix_length.py CLIP MIN MAX [CLIP MIN MAX ...]   e.g. f821 0.5 0.8
# Remakes clips that were cut short or stretched, keeping the best-understood take between MIN and MAX seconds.
import sys,json,subprocess,os,numpy as np
from models import *
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));L=json.loads(subprocess.check_output(['node',H+'/src/lines.js']));T,R=tts(),asr();A=sys.argv[1:]
for clip,lo,hi in zip(A[::3],map(float,A[1::3]),map(float,A[2::3])):
    k,i=clip[0],int(clip[1:]);who,t=L[i];best=None
    for text in(t.rstrip('.')+'.',t.rstrip('.')+'!',t.replace('. ',', ')):
        for ease in(1,.92,.85,1.08,.78,1.15,.7):
            a,sr=gen(T,text,{'r':1,'o':8,'t':7,'p':4,'b':2,'j':5,'c':0}[who],{'s':.8,'n':1,'f':1.2}[k]*ease,10);loud=np.where(np.abs(a)>.01)[0]
            if len(loud)<sr//20:continue
            a=a[max(0,loud[0]-sr//30):loud[-1]+sr//10].copy();n=sr//100;a[:n]*=np.linspace(0,1,n);a[-n:]*=np.linspace(1,0,n)
            if not lo<=len(a)/sr<=hi:continue
            act=a[np.abs(a)>.02];a*=min(.12/np.sqrt((act**2).mean()),.89/np.abs(a).max());h=hear(R,a,sr);q=max(sim(t,x) for x in h)
            if best is None or q>best[0]:best=(q,a,h)
            if q>=.99:break
        if best and best[0]>=.99:break
    print(clip,t,best and(round(best[0],2),best[2],round(len(best[1])/sr,2)),flush=True)
    if best:subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','64k',f'{H}/docs/audio/{clip}.mp3'],input=best[1].astype(np.float32).tobytes(),check=True)
