# Usage: MODELS=/path/to/models python3 voice/make_audio.py [WORKER WORKERS]
# Voices every line the app speaks and checks each clip with two speech recognisers.
# Files are numbered by position in src/lines.js, so add new places
# at the end. Only missing files are made. Afterwards, run node build.js.
import sys,json,subprocess,os,numpy as np
from models import *
w,W=map(int,sys.argv[1:3] or (0,1));H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L=json.loads(subprocess.check_output(['node',H+'/src/lines.js']));jobs=[(i,who,t,k,v) for i,(who,t) in enumerate(L) for k,v in(('s',.8),('n',1.0),('f',1.2))][w::W]
T,R=tts(),asr();rep=[]
for i,who,text,k,v in jobs:
    f=f'{H}/docs/audio/{k}{i}.mp3'
    if os.path.exists(f):continue
    best=None
    for ease in(1,.92,.85,.8,1.1,1.15,.75,.7): # fast short lines can lose their ending, so ease off if a clip isn't understood
        a,sr=gen(T,text if text[-1] in '.?!' else text+'.',{'r':1,'o':8,'t':7,'p':4,'b':2,'j':5,'c':0}[who],v*ease,10)
        loud=np.where(np.abs(a)>.01)[0]
        if len(loud)<sr//20:continue # single words sometimes come out silent
        a=a[max(0,loud[0]-sr//30):loud[-1]+sr//10].copy()
        n0=sr//100;a[:n0]*=np.linspace(0,1,n0);a[-n0:]*=np.linspace(1,0,n0)
        act=a[np.abs(a)>.02];a*=min(.12/np.sqrt((act**2).mean()),.89/np.abs(a).max())
        h=hear(R,a,sr);q=max(sim(text,x) for x in h)
        if best is None or q>best[0]:best=(q,a,h)
        if q>=.99:break
    if best is None:print('SILENT',i,k,text);continue
    q,a,h=best
    subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','64k',f],input=a.astype(np.float32).tobytes(),check=True)
    fr=a[:len(a)//441*441].reshape(-1,441);e=np.sqrt((fr**2).mean(1))
    rep.append([i,k,text,round(q,2),h,round(len(a)/sr,2),round(float(np.abs(a).max()),2),round(float(20*np.log10(np.percentile(e,3)+1e-6)))])
for r in rep:
    if r[3]<.99:print('check',r)
