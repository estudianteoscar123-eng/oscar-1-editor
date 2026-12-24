# A dónde va el ojo en los primeros segundos (modelo UNISAL, Apache-2.0, en /home/user/tools/atencion).
# Uso: mira.py salida_dir video1.mp4 [video2.mp4 ...]  -> medidas por video + mapa en jpg
import sys,os,subprocess,json,numpy as np
D='/home/user/tools/atencion'; sys.path.insert(0,D)
import torch; torch.set_num_threads(2)
from unisal.model import UNISAL
from PIL import Image
W,H=224,384; T=[0.1,0.5,1.0,1.5,2.0,3.0]
def cuadros(f,fps=10,dur=3.2):
    b=subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-t',str(dur),'-vf',f'fps={fps},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H}','-pix_fmt','rgb24','-f','rawvideo','-'],capture_output=True).stdout
    return np.frombuffer(b,np.uint8).reshape(-1,H,W,3)
def carga():
    m=UNISAL(cnn_cfg={'pretrained':False},verbose=0); m.load_state_dict(torch.load(D+'/weights_best.pth',map_location='cpu',weights_only=True)); return m.eval()
def mapa(m,q):
    x=(torch.from_numpy(q.copy()).float().permute(0,3,1,2)/255-torch.tensor([.485,.456,.406])[:,None,None])/torch.tensor([.229,.224,.225])[:,None,None]
    with torch.no_grad(): return m(x[:,None],source='SALICON',static=True).exp()[:,0,0].numpy()
def medidas(q,s,todo):
    g=q.astype(float)@[.299,.587,.114]; o=[]
    for a,l in zip(s,g):
        a=a/a.sum(); p=np.sort(a.ravel())[::-1]; k=len(p)//10
        o.append(dict(foco=p[:k].sum(),entropia=-(a*np.log(a+1e-12)).sum()/np.log(a.size),brillo=l.mean()/255,contraste=l.std()/255,claros=(l>170).mean()))
    r={k:float(np.mean([x[k] for x in o])) for k in o[0]}
    t=todo.astype(float)@[.299,.587,.114]; r['movimiento']=float(np.abs(np.diff(t[1:21],axis=0)).mean())
    r['centro']=float(np.mean([a[int(H*.25):int(H*.75),int(W*.2):int(W*.8)].sum()/a.sum() for a in s])); return r
if __name__=='__main__':
    out=sys.argv[1]; m=carga(); R={}
    for f in sys.argv[2:]:
        t=cuadros(f); q=t[[min(int(x*10),len(t)-1) for x in T]]; s=mapa(m,q); n=os.path.basename(f)[:-4]; R[n]=medidas(q,s,t)
        fila=[]
        for a,b in zip(q,s): h=(b/b.max())[...,None]; fila.append((a*(.35+.65*h)+np.array([255,40,0])*h*.35).clip(0,255).astype(np.uint8))
        Image.fromarray(np.vstack([np.hstack(q),np.hstack(fila)])).save(f'{out}/{n}.jpg',quality=85)
        print(n,{k:round(v,3) for k,v in R[n].items()},flush=True)
    json.dump(R,open(f'{out}/r{os.getpid()}.json','w'))
