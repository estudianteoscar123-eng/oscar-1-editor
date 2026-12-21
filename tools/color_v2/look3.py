import numpy as np, cv2
from look import pchip
an=np.load('anchors.npy'); sa,wa,sb,wb=an
ha=np.degrees(np.arctan2(sa[2],sa[1])); hb=np.degrees(np.arctan2(sb[2],sb[1]))
P=dict(G=2.3,W0=40,W1=70,CMAX=38,DH=hb-ha,LS=sb[0]+1.5)
def apply_lab(L,P=P):
    Lx=np.array([0,8,wa[0],sa[0],75,100.]); Ly=np.array([0,7,wb[0],P['LS'],84,100.])
    out=L.copy(); out[...,0]=pchip(np.clip(L[...,0],0,100),Lx,Ly)
    a,b=L[...,1],L[...,2]; h=np.degrees(np.arctan2(b,a)); c=np.hypot(a,b)
    d=np.abs(((h-ha+180)%360)-180); w=np.clip(1-(d-P['W0'])/P['W1'],0,1)
    g=1+(P['G']-1)*w; c2=P['CMAX']*np.tanh(c*g/P['CMAX']); h2=h+P['DH']*w
    out[...,1]=c2*np.cos(np.radians(h2)); out[...,2]=c2*np.sin(np.radians(h2)); return out
def apply_bgr(img,P=P): return np.clip(cv2.cvtColor(apply_lab(cv2.cvtColor(img.astype(np.float32),cv2.COLOR_BGR2LAB),P),cv2.COLOR_LAB2BGR),0,1)
x,y,w,h=140,425,721,721
REG=[(x+0.2*w,y+0.5*h,x+0.35*w,y+0.65*h),(x+0.65*w,y+0.5*h,x+0.8*w,y+0.65*h),(x+0.35*w,y+0.15*h,x+0.65*w,y+0.25*h)]
def skin(im):
    L=cv2.cvtColor(im.astype(np.float32),cv2.COLOR_BGR2LAB)
    return np.concatenate([L[int(b):int(d),int(a):int(c)].reshape(-1,3) for a,b,c,d in REG]).mean(0)
if __name__=='__main__':
    raw=cv2.imread('raw.png').astype(np.float32)/255
    small=cv2.resize(raw,(540,960)); 
    best=None
    for G in [2.2,2.6,3.0,3.4]:
      for LS in [sb[0]+2,sb[0]+5,sb[0]+8]:
        Q=dict(P,G=G,LS=LS); o=apply_bgr(raw,Q); s=skin(o); e=np.abs(s-sb).sum()
        if best is None or e<best[0]: best=(e,G,LS,s.round(1))
    print(best,'target',sb.round(1))
    Q=dict(P,G=best[1],LS=best[2]); np.save('bestP.npy',np.array([best[1],best[2]]))
    out=(apply_bgr(raw,Q)*255).round().astype(np.uint8); cv2.imwrite('match4.png',out)
    ref=cv2.imread('ref.jpg'); r=cv2.resize(ref,(540,int(540*1282/809))); o=cv2.resize(out,(540,960)); w_=cv2.resize((raw*255).astype(np.uint8),(540,960))
    cv2.imwrite('cmp4.jpg',np.hstack([w_[:855],o[:855],r[:855]]))
