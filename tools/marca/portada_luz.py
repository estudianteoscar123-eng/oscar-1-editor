import sys; sys.path.insert(0,'/tmp/claude-0/s/180036947712/scratchpad/cvpkg')
import numpy as np, cv2
H,Wd=1440,2560; rng=np.random.default_rng(7); Y,X=np.mgrid[0:H,0:Wd].astype(np.float32)
def ruido(oct=6,base=3,sx=1.,sd=1):
    r=np.random.default_rng(sd); n=np.zeros((H,Wd),np.float32); a=1; t=0
    for o in range(oct):
        g=r.random((max(2,int(base*2**o)),max(2,int(base*2**o*Wd/H/sx)))).astype(np.float32); n+=a*cv2.resize(g,(Wd,H),interpolation=cv2.INTER_CUBIC); t+=a; a*=.52
    return n/t
def bl(a,s): return cv2.GaussianBlur(a,(0,0),s)
CAL=np.array([.62,.84,1.],np.float32); FRI=np.array([.30,.17,.10],np.float32)   # BGR
def fin(img,nom,gr=.012):
    lum=img; g=bl(np.maximum(lum-.75,0),26)*.9+bl(np.maximum(lum-.75,0),90)*.7; img=img+g
    v=1-.42*(((X/Wd-.5)*1.7)**2+((Y/H-.5)*1.5)**2)[...,None]; img=img*np.clip(v,.2,1)
    img=1-np.exp(-1.35*img); img=np.clip(img,0,1)**(1/1.12)
    n=rng.normal(0,1,(H,Wd)).astype(np.float32); img=img+gr*bl(n,.7)[...,None]*1.5
    cv2.imwrite(nom,(np.clip(img,0,1)*255).astype(np.uint8))
def cr(p,n=14):
    p=np.array(p,np.float32); N=len(p); o=[]
    for a in range(N):
        p0,p1,p2,p3=p[a-1],p[a],p[(a+1)%N],p[(a+2)%N]
        for t in np.linspace(0,1,n,endpoint=False): o.append(.5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t**3))
    return np.array(o)
def hombre(cx,pie,h):
    S=6; m=np.zeros((int(h*1.12)*S,int(h*.8)*S),np.uint8); q=lambda p:((cr(p)+[.4,.05])*h*S).astype(np.int32)
    cv2.ellipse(m,(int(.4*h*S),int(.122*h*S)),(int(.047*h*S),int(.064*h*S)),0,0,360,255,-1,cv2.LINE_AA)
    L=[(.026,.12),(.032,.168),(.1,.198),(.132,.26),(.142,.4),(.14,.52),(.122,.545),(.118,.5),(.122,.72),(.136,.93),(.06,.95),(.056,.995),(.016,.995),(.008,.95)]
    cv2.fillPoly(m,[q(L+[(-a,b) for a,b in L[::-1]])],255,cv2.LINE_AA)
    m=cv2.resize(m,None,fx=1/S,fy=1/S,interpolation=cv2.INTER_AREA).astype(np.float32)/255; M=np.zeros((H,Wd),np.float32); x0=int(cx-.4*h); y0=int(pie-1.045*h); M[y0:y0+m.shape[0],x0:x0+m.shape[1]]=m; return bl(M,.8)
ch=lambda b,g,r: np.stack([b,g,r],-1)
NOC=np.array([.085,.034,.012],np.float32)
def A():
    x0,top,piso=1690,-60,880; n=ruido(6,3,2.2,3); n2=ruido(6,5,4.5,9); d=np.abs(X-x0); w=7+6*np.clip((Y-top)/900,0,1); hz=bl((Y<piso).astype(np.float32),7)
    core=np.exp(-(d/w)**2)*hz*4.2; hum=(.45+1.1*n)*np.clip(1.3-np.abs(Y-600)/1050,0,1)*(.42+.58*hz)
    halo=ch(.30*np.exp(-d/46)+.02*np.exp(-d/300),.52*np.exp(-d/78)+.16*np.exp(-d/190),.85*np.exp(-d/130)+.42*np.exp(-d/420)+.05*np.exp(-d/1000))*hum[...,None]
    k=np.clip((Y-piso)/(H-piso),0,1); D=X-x0; s1=np.exp(-(D/(15+610*k))**2); s2=np.exp(-(D/(13+330*k))**2); s3=np.exp(-(D/(11+190*k))**2); f=(1-hz)*(.42+1.15*n2)
    suelo=ch(.62*s3*np.exp(-5.2*k),.85*s2*np.exp(-4*k)+.03*s1,1.25*s1*np.exp(-2.5*k)+.06*s1)*f[...,None]; esp=np.exp(-(D/(9+26*k))**2)*np.exp(-3.4*k)*(1-hz)*(.4+1.2*n2); suelo+=esp[...,None]*np.array([.5,.8,1.],np.float32)*.7
    img=core[...,None]*np.array([.80,.93,1.],np.float32)+halo+suelo+NOC*(.30+1.25*n*(.5+np.exp(-((Y-piso)/380)**2)))[...,None]*(1-np.exp(-d/900))[...,None]*1.5
    m=hombre(x0,piso+36,250); g=np.clip(bl(m,3.2)-m*.0,0,1)*m; rim=np.clip(m-bl(m,2.6),0,1); img=img*(1-m)[...,None]+rim[...,None]*np.array([.22,.55,1.],np.float32)*2.6*np.exp(-np.maximum(Y-(piso-170),0)/240)[...,None]
    so=np.clip((Y-(piso+30))/5,0,1)*np.exp(-(D/(24+118*k))**2)*np.exp(-2.1*k); img*=(1-.94*so)[...,None]; fin(img,'A.png',.010)
def B():
    cx,cy,R=1730,720,150; r=np.hypot(X-cx,Y-cy); a=np.arctan2(Y-cy,X-cx); n=ruido(6,4,1,5); u=np.zeros_like(r); g=np.random.default_rng(4)
    for i in range(84): u+=g.random()*np.exp(-((np.angle(np.exp(1j*(a-g.uniform(-3.14,3.14)))))/g.uniform(.012,.11))**2)
    u/=u.max(); dr=np.maximum(r-R,0); f=.35+.65*np.clip(np.cos(a+2.45),0,1)**1.5; o=np.clip((r-R+1)/2,0,1)
    cor=lambda c1,c2,c3,k2,k3:(np.exp(-dr/c1)*2.3*f+np.exp(-dr/(c2*(.35+1.5*u)))*k2*(f+.2)+np.exp(-dr/c3)*k3)*o*(.72+.56*n)
    img=ch(cor(2.6,22,120,.30,.03),cor(3.2,42,190,.60,.13),cor(4,76,420,1.05,.36)); bx,by=cx+R*np.cos(-2.45),cy+R*np.sin(-2.45); q=np.hypot(X-bx,Y-by); oo=o+.16*(1-o)
    img+=ch(np.exp(-(q/8.5)**2)*5+np.exp(-q/26)*.6,np.exp(-(q/9)**2)*5+np.exp(-q/38)*.85,np.exp(-(q/9.5)**2)*5+np.exp(-q/66)*1.15)*oo[...,None]
    dd=np.abs(Y-by-(X-bx)*.0); img+=(np.exp(-(dd/2.2)**2)*np.exp(-np.abs(X-bx)/85)*.75)[...,None]*np.array([.35,.65,1.],np.float32)*oo[...,None]
    nb=np.clip(ruido(6,3,1.7,40)-.46,0,1)*2.2; img+=(nb*np.clip((r-R)/500,0,1))[...,None]*np.array([.15,.05,.03],np.float32)
    z=np.random.default_rng(2).random((H,Wd)); est=bl((z>.99988).astype(np.float32),.9)*5+bl((z>.999992).astype(np.float32),1.7)*26; img+=(est*(r>R+30))[...,None]*np.array([1.,.86,.74],np.float32)*.6
    img+=NOC*(.16+.45*n)[...,None]*o[...,None]; fin(img,'B.png',.010)
import os; os.chdir(os.path.dirname(os.path.abspath(__file__))); dict(A=A,B=B)[sys.argv[1]]()
