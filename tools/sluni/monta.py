"""Monta el fondo completo (sin letra) toma por toma, con decodificacion continua. Uso: monta.py video k de N"""
import sys,os,subprocess,numpy as np,cv2,base
from base import D,ESC,plan,luz,franjas,GAM,VF
cv2.setNumThreads(1)
n,k,N=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); O=D+f'base_{n}'; os.makedirs(O,exist_ok=True)
S=ESC[n]; seg,_,T=plan(n); F=lambda t:int(round(t*30))
P=[]                                                             # partes: (toma, cuadro ini, cuadro fin, archivo, entrada)
for i,s in enumerate(S):
    b=S[i+1][0] if i+1<len(S) else T
    if s[1]!='yo': P.append((i,F(s[0]),F(b),s[1],s[2],s[7])); continue
    t=s[0]
    while t<b-1e-3:
        j=max([q for q,x in enumerate(seg) if t>=x[3]-.09] or [0]); f,a,bb,o=seg[j]; e=min(b,seg[j+1][3] if j+1<len(seg) else b)
        if F(e)>F(t): P.append((i,F(t),F(e),f,a+max(0,F(t)/30-o),1))
        t=e
if len(sys.argv)>4:
    m={int(x) for x in sys.argv[4].split(',')}
    for q,p in enumerate(P):
        if p[0] in m and k==0: [os.remove(f'{O}/{q:03d}.mp4') for _ in (1,) if os.path.exists(f'{O}/{q:03d}.mp4')]
def leer(f,ti,m,v):
    r=subprocess.run(['ffmpeg','-nostdin','-v','error','-i',D+f'raw/{f}.mp4','-frames:v','1','-f','image2pipe','-c:v','png','-'],capture_output=True).stdout; h,w=cv2.imdecode(np.frombuffer(r,np.uint8),1).shape[:2]
    fl='mpdecimate=hi=400:lo=200:frac=.2,setpts='+f'(PTS-STARTPTS)/{v},minterpolate=fps=30:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1:scd=none' if f=='bk3' and v<.95 else f'setpts=(PTS-STARTPTS)/{v},'+('framerate=fps=30:interp_start=0:interp_end=255:scene=100' if v<1 and f=='jeankills' else 'fps=30:round=near')
    p=subprocess.run(['ffmpeg','-nostdin','-v','error','-ss',f'{ti:.4f}','-t',f'{m/30*v+.35:.4f}','-i',D+f'raw/{f}.mp4','-map','0:v:0','-vf',fl,'-frames:v',str(m),'-f','rawvideo','-pix_fmt','bgr24','-'],capture_output=True).stdout
    x=np.frombuffer(p,np.uint8).reshape(-1,h,w,3); return x if len(x)>=m else np.concatenate([x,np.repeat(x[-1:],m-len(x),0)])
for q,(i,a,b,f,ti,v) in enumerate(P):
    if q%N!=k: continue
    o=f'{O}/{q:03d}.mp4'
    if os.path.exists(o): continue
    X=leer(f,ti,b-a,v); yo=S[i][1]=='yo'; H=X.shape[1]; c0,c1=0,H
    if not yo:
        z=np.max(X[::max(1,len(X)//6)],0); r=franjas(z); c0=(H-r.shape[0])//2; c1=c0+r.shape[0]; luz(n,i,X[int(len(X)*.35)][c0:c1])
    lut='sl_filtro_v3.cube' if yo else 'sl_filtro_v3_anime.cube'
    w=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','30','-i','-','-vf',VF(lut,base.ROJAS.get(n,{}).get(i,1))+',format=yuv420p','-c:v','libx264','-crf','10','-preset','veryfast','-g','30','-threads','1','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',o+'.t.mp4'],stdin=subprocess.PIPE)
    b_=S[i+1][0] if i+1<len(S) else T
    for m,g in enumerate(X): w.stdin.write(base.comp(n,i,S[i],b_,(a+m)/30,g[c0:c1]).tobytes())
    w.stdin.close(); assert w.wait()==0; os.rename(o+'.t.mp4',o); print(q,f,b-a,flush=True)
open(f'{O}/fin{k}','w').write(str(len(P)))
