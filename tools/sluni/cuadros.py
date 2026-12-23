"""Fondos (y recorte del personaje cuando hay palabra gigante detras) para capturas."""
import sys,json,os,cv2,numpy as np
import base; from concurrent.futures import ThreadPoolExecutor
n,o=sys.argv[1:3]; T=[float(x) for x in sys.argv[3:]]; J=json.load(open(f'../../video-editor/src/sl/uni_{n}.json'))
def gig(t): return J['title'][0]<=t<J['title'][1] or any(b['s']<=t<b['e'] and any(i['k']=='g' for i in b['items']) for b in J['blocks'])
fi=lambda t:int(t*30+.5+1e-6)
with ThreadPoolExecutor(4) as ex: list(ex.map(lambda t:base.save(n,fi(t)/30,f'{o}/f{fi(t):05d}.png'),T))
S={}
def mate(g,mod):
    import onnxruntime as ort
    if mod not in S: S[mod]=ort.InferenceSession(base.D+f'mod/{mod}.onnx',providers=['CPUExecutionProvider'])
    x=cv2.cvtColor(cv2.resize(g,(1024,1024)),cv2.COLOR_BGR2RGB).astype(np.float32)/255; x=x-(.5 if mod=='hum' else np.array([.485,.456,.406],np.float32))
    y=S[mod].run(None,{S[mod].get_inputs()[0].name:x.transpose(2,0,1)[None].astype(np.float32)})[0][0,0]; y=(y-y.min())/(y.max()-y.min()+1e-6)
    return cv2.GaussianBlur(np.clip((cv2.resize(y,(g.shape[1],g.shape[0]),interpolation=cv2.INTER_CUBIC)-.12)/.76,0,1),(0,0),1.2)
def silueta(g):                                                           # figura oscura contra luz: recorte por brillo + mancha mayor
    y=cv2.GaussianBlur(cv2.cvtColor(g,cv2.COLOR_BGR2GRAY),(0,0),5); b=(y<118).astype(np.uint8); b=cv2.morphologyEx(b,cv2.MORPH_CLOSE,np.ones((41,41),np.uint8)); k,l,s,_=cv2.connectedComponentsWithStats(b)
    return cv2.GaussianBlur((l==1+np.argmax(s[1:,4])).astype(np.float32),(0,0),2.5)
for t in T:
    if gig(t):
        g=cv2.imread(f'{o}/f{fi(t):05d}.png'); src=base.ESC[n][base.shot(n,t)[0]][1]; a=silueta(g) if n=='allmight' and 4.35<=t<5.6 else mate(g,'ani' if src in('mha_here','mha_path') else 'hum'); cv2.imwrite(f'{o}/m{fi(t):05d}.png',np.dstack([g,(a*255).astype(np.uint8)]))
