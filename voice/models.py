import sherpa_onnx as s,os,glob,sys,json,re,difflib,time,numpy as np
# Unpack these into $MODELS, each in a folder named after itself, from
# https://github.com/k2-fsa/sherpa-onnx/releases (tts-models and asr-models):
#   sherpa-onnx-supertonic-3-tts-int8-2026-05-11
#   sherpa-onnx-zipformer-korean-2024-06-24
#   sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17
# Also needs: pip install sherpa-onnx numpy, plus ffmpeg and node.
M=os.environ['MODELS'].rstrip('/')+'/'
g=lambda p:glob.glob(M+p)[0]
T='sherpa-onnx-supertonic*/*/'
def tts(th=1):
    c=s.OfflineTtsSupertonicModelConfig(g(T+'duration_predictor*'),g(T+'text_encoder*'),g(T+'vector_est*'),g(T+'vocoder*'),g(T+'tts.json'),g(T+'unicode*'),g(T+'voice.bin'))
    return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=c,num_threads=th)))
def gen(t,text,sid,speed,steps=12):
    k=s.GenerationConfig();k.sid=sid;k.speed=speed;k.num_steps=steps;k.extra={'lang':'ko'}
    a=t.generate(text,k);return np.array(a.samples,dtype=np.float32),a.sample_rate
Z='sherpa-onnx-zipformer-korean*/*/'
def asr():
    return [s.OfflineRecognizer.from_transducer(encoder=g(Z+'encoder*1.int8.onnx'),decoder=g(Z+'decoder*1.onnx'),joiner=g(Z+'joiner*1.int8.onnx'),tokens=g(Z+'tokens.txt'),num_threads=1),
     s.OfflineRecognizer.from_sense_voice(model=g('*sense*/*/model.int8.onnx'),tokens=g('*sense*/*/tokens.txt'),language='ko',use_itn=False,num_threads=1)]
n=lambda x:re.sub(r'[^가-힣a-z0-9]','',x.lower())
def hear(R,a,sr):
    out=[]
    a=np.concatenate([np.zeros(sr//4,np.float32),a,np.zeros(sr//4,np.float32)])
    for r in R:
        st=r.create_stream();st.accept_waveform(sr,a);r.decode_stream(st);out.append(st.result.text)
    return out
sim=lambda a,b:difflib.SequenceMatcher(None,n(a),n(b)).ratio()
