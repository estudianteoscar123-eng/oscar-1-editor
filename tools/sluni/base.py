"""Compositor SL: devuelve el cuadro 1080x1920 (sin letra) en el segundo t. Uso: base.py video hoja | base.py video salida_dir t1 t2 ..."""
import cv2,numpy as np,json,subprocess,sys,os,importlib
from concurrent.futures import ThreadPoolExecutor
D='/tmp/claude-0/s/180036947712/scratchpad/sl23/'; A=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,A)
from edl import plan
_M=importlib.import_module(os.environ.get('ESC','escenas_22dic')); ESC=_M.E; ROJAS=getattr(_M,'ROJAS',{})
def franjas(g):                                                          # quita franjas negras de arriba y abajo
    r=g.max(axis=(1,2)); r=cv2.GaussianBlur(g,(0,0),3).reshape(g.shape[0],-1).max(1); H=len(r); a=0
    while a<H*.16 and r[a]<22: a+=1
    b=H
    while b>H*.84 and r[b-1]<22: b-=1
    m=max(a,H-b); return g[m+4:H-m-4] if m>8 else g
GAM={}
def luz(n,i,g):                                                          # sube la luz de las tomas muy oscuras ANTES del filtro
    if (n,i) not in GAM: m=float(np.clip(cv2.cvtColor(g,cv2.COLOR_BGR2GRAY).mean()/255,.03,.9)); GAM[n,i]=float(np.clip(np.log(.36)/np.log(m),.52,1)) if m<.36 else 1
    y=GAM[n,i]; return g if y==1 else cv2.LUT(g,(255*(np.arange(256)/255)**y).astype(np.uint8))
SAT={'cyc_pack':.62}                                                     # el pack viene pasado de color
def grab(src,t):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',f'{t:.3f}','-i',D+f'raw/{src}.mp4','-map','0:v:0','-frames:v','1','-f','image2pipe','-c:v','png','-'],capture_output=True).stdout
    return cv2.imdecode(np.frombuffer(r,np.uint8),1)
def shot(n,t):
    S=ESC[n]; i=max(k for k,s in enumerate(S) if t>=s[0]-1e-6); a=S[i]; b=S[i+1][0] if i+1<len(S) else plan(n)[2]; return i,a,b
def frame(n,t):
    i,s,b=shot(n,t); t0,src,ti,x0,x1,z0,z1,v=s
    if src=='yo':
        for f,a,bb,o in reversed(plan(n)[0]):
            if t>=o-.02: break
        g=grab(f,min(bb,a+max(0,t-o)))
    else:
        g=grab(src,ti+(t-t0)*v)
        if g is None: raise SystemExit(f'sin cuadro {n} {t} {src}')
        g=franjas(g); fijo=grab(src,ti+.35*(b-t0)*v) if (n,i) not in GAM else None
        if fijo is not None: luz(n,i,franjas(fijo))
    return comp(n,i,s,b,t,g)
def comp(n,i,s,b,t,g):                                                   # encuadre, movimiento, luz y nitidez de un cuadro ya leido
    t0,src,ti,x0,x1,z0,z1,v=s; p=min(1,max(0,(t-t0)/(b-t0))); e=p*p*(3-2*p); z=z0+(z1-z0)*e; fx=x0+(x1-x0)*e; cy=.42 if src=='yo' else .5
    if src!='yo':
        g=luz(n,i,g)
        if src=='california': g=g[:int(g.shape[0]*.93)]
        if src=='cyc_pack':                                              # el pack trae los rojos en magenta: los devuelve a rojo
            f=g.astype(np.float32); m=np.clip(np.minimum(f[...,0],f[...,2])-f[...,1],0,255)*np.clip((f[...,2]-f[...,0]+60)/120,0,1); f[...,0]-=.85*m; g=np.clip(f,0,255).astype(np.uint8)
        if src in SAT:
            h=cv2.cvtColor(g,cv2.COLOR_BGR2GRAY)[...,None].astype(np.float32); g=np.clip(h+(g-h)*SAT[src],0,255).astype(np.uint8)
    H,W=g.shape[:2]; ch=H/z; cw=ch*9/16
    if cw>W: cw=W/z; ch=cw*16/9
    cx=np.clip(fx*W,cw/2,W-cw/2); yy=np.clip(cy*H,ch/2,max(H-ch/2,ch/2)) if ch<=H else H/2
    M=np.float32([[1080/cw,0,-(cx-cw/2)*1080/cw],[0,1920/ch,-(yy-ch/2)*1920/ch]])
    o=cv2.warpAffine(g,M,(1080,1920),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REPLICATE)
    if ch>H:                                                             # toma ancha: prolonga arriba y abajo fundido, sin franjas
        q=(1920-1920*H/ch)/2; o=cv2.warpAffine(g,M,(1080,1920),flags=cv2.INTER_LANCZOS4,borderMode=cv2.BORDER_REFLECT); bl=cv2.GaussianBlur(cv2.resize(o,(270,480)),(0,0),16); bl=cv2.resize(bl,(1080,1920))
        y=np.arange(1920,dtype=np.float32); d=np.clip(np.maximum(q+110-y,y-(1920-q-110))/150,0,1); d=(d*d*(3-2*d))[:,None,None]; dk=1-.55*np.clip(np.maximum(q-y,y-(1920-q))/max(q,1),0,1)[:,None,None]
        o=np.clip((o*(1-d)+bl*d)*dk,0,255).astype(np.uint8)
    b_=cv2.GaussianBlur(o,(0,0),2.2); o=cv2.addWeighted(o,1.45,b_,-.45,0)
    return o
VF=lambda c,k=1:f"format=rgb48le,lut3d=file={A}/../{c}:interp=tetrahedral,format=yuv444p16le,hqdn3d=1.5:1.5:3:3,format=rgb24" if k==1 else f"format=yuv444p16le,hqdn3d=3:3:5:5,format=gbrp16le,split[a][b];[a]lut3d=file={A}/../{c}:interp=tetrahedral,format=gbrp16le[c];[c][b]blend=all_mode=normal:all_opacity={k},format=yuv420p,gradfun=1.6:20,format=rgb24"
def filtro(a,b,c,k=1): subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',a,'-vf',VF(c,k),b],check=True)
def save(n,t,o):
    f=frame(n,t); cv2.imwrite(o+'.raw.png',f); filtro(o+'.raw.png',o,'sl_filtro_v3.cube' if ESC[n][shot(n,t)[0]][1]=='yo' else 'sl_filtro_v3_escenas.cube',ROJAS.get(n,{}).get(shot(n,t)[0],1)); os.remove(o+'.raw.png')
if __name__=='__main__':
    n=sys.argv[1]
    if sys.argv[2]=='hoja':
        S=ESC[n]; T=plan(n)[2]; os.makedirs(D+f'h_{n}',exist_ok=True); ts=[]
        for k,s in enumerate(S): b=S[k+1][0] if k+1<len(S) else T; ts.append(s[0]+(b-s[0])*.5)
        with ThreadPoolExecutor(4) as ex: list(ex.map(lambda q:save(n,q[1],D+f'h_{n}/{q[0]:02d}.png'),enumerate(ts)))
        I=[]
        for k,q in enumerate(ts):
            f=cv2.resize(cv2.imread(D+f'h_{n}/{k:02d}.png'),(216,384),interpolation=cv2.INTER_AREA); cv2.putText(f,f'{k} {S[k][0]}',(4,16),0,.5,(0,255,255),1); I.append(f)
        I+=[np.zeros_like(I[0])]*(-len(I)%10); cv2.imwrite(D+f'hoja_{n}.jpg',np.vstack([np.hstack(I[i:i+10]) for i in range(0,len(I),10)]))
    else:
        o=sys.argv[3-1]; os.makedirs(o,exist_ok=True)
        with ThreadPoolExecutor(4) as ex: list(ex.map(lambda t:save(n,float(t),f'{o}/{float(t):06.2f}.png'),sys.argv[3:]))
