import numpy as np, cv2
an=np.load('anchors.npy'); sa,wa,sb,wb=an
X=np.array([[wa[1],sa[1]],[wa[2],sa[2]]]); Y=np.array([[wb[1],sb[1]],[wb[2],sb[2]]]); M=Y@np.linalg.inv(X)
Lx=np.array([0,8,wa[0],sa[0],75,100.]); Ly=np.array([0,7,wb[0],sb[0],83,100.])
def pchip(x,xp,yp):
    h=np.diff(xp); d=np.diff(yp)/h; m=np.zeros_like(yp)
    for k in range(1,len(xp)-1):
        if d[k-1]*d[k]>0: w1=2*h[k]+h[k-1]; w2=h[k]+2*h[k-1]; m[k]=(w1+w2)/(w1/d[k-1]+w2/d[k])
    m[0]=d[0]; m[-1]=d[-1]
    i=np.clip(np.searchsorted(xp,x)-1,0,len(xp)-2); t=(x-xp[i])/h[i]
    return (2*t**3-3*t**2+1)*yp[i]+(t**3-2*t**2+t)*h[i]*m[i]+(-2*t**3+3*t**2)*yp[i+1]+(t**3-t**2)*h[i]*m[i+1]
def apply_lab(L):
    out=L.copy(); out[...,0]=pchip(np.clip(L[...,0],0,100),Lx,Ly)
    ab=L[...,1:].reshape(-1,2)@M.T; out[...,1:]=ab.reshape(L[...,1:].shape); return out
def apply_bgr(img):  # float 0..1 BGR
    return np.clip(cv2.cvtColor(apply_lab(cv2.cvtColor(img.astype(np.float32),cv2.COLOR_BGR2LAB)),cv2.COLOR_LAB2BGR),0,1)
if __name__=='__main__':
    print('M',M.round(3))
    raw=cv2.imread('raw.png').astype(np.float32)/255; ref=cv2.imread('ref.jpg')
    out=(apply_bgr(raw)*255).round().astype(np.uint8); cv2.imwrite('match2.png',out)
    r=cv2.resize(ref,(540,int(540*1282/809))); o=cv2.resize(out,(540,960)); w=cv2.resize((raw*255).astype(np.uint8),(540,960))
    cv2.imwrite('cmp2.jpg',np.hstack([w[:855],o[:855],r[:855]]))
