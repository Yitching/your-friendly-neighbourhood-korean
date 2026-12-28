# Usage: MODELS=/path/to/models python3 voice/check_audio.py FIRST [WORKER WORKERS]
# Listens to finished clips from line FIRST on and prints any that neither recogniser understood fully.
import sys,json,subprocess,os,re,numpy as np
from models import *
first=int(sys.argv[1]);w,W=map(int,sys.argv[2:4] or (0,1));H=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
L=json.loads(subprocess.check_output(['node',H+'/src/lines.js']));R=asr()
for i,k in [(i,k) for i in range(first,len(L)) for k in 'snf'][w::W]:
    f=f'{H}/docs/audio/{k}{i}.mp3'
    if not os.path.exists(f):print('MISSING',k,i);continue
    a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-f','f32le','-ar','16000','-ac','1','-'],capture_output=True).stdout,np.float32)
    h=hear(R,a,16000);q=max(sim(L[i][1],x) for x in h)
    if q<.93 and not re.search(r'\d',''.join(h)):print(f'{k}{i}',L[i][1],round(q,2),h,round(len(a)/16000,2),flush=True)
