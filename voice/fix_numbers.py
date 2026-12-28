# Usage: MODELS=/path/to/models python3 voice/fix_numbers.py CLIP DIGITS [CLIP DIGITS ...]   e.g. f483 245
# Number clips can sound fluent and still drop a digit. This remakes one until a recogniser hears every digit.
import sys,json,subprocess,os,re,numpy as np
from models import *
H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));L=json.loads(subprocess.check_output(['node',H+'/src/lines.js']));T,R=tts(),asr()
for clip,want in zip(sys.argv[1::2],sys.argv[2::2]):
    k,i=clip[0],int(clip[1:]);v={'s':.8,'n':1,'f':1.2}[k];t=L[i][1].rstrip('.');ok=False
    for text in(t+'.',t.replace(', ','. ')+'.',t.replace(', ',' ... ')+'.',t+'!'):
        for ease in(1,.92,.85,1.08,.75,.7):
            a,sr=gen(T,text,1,v*ease,10);loud=np.where(np.abs(a)>.01)[0]
            if len(loud)<sr//20:continue
            a=a[max(0,loud[0]-sr//30):loud[-1]+sr//10].copy();n=sr//100;a[:n]*=np.linspace(0,1,n);a[-n:]*=np.linspace(1,0,n)
            act=a[np.abs(a)>.02];a*=min(.12/np.sqrt((act**2).mean()),.89/np.abs(a).max());h=hear(R,a,sr)
            if any(re.sub(r'\D','',x)==want for x in h):ok=True;break
        if ok:break
    print(clip,'ok' if ok else 'STILL WRONG',text,ease,h)
    if ok:subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-b:a','64k',f'{H}/docs/audio/{clip}.mp3'],input=a.astype(np.float32).tobytes(),check=True)
