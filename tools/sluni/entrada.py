"""Entrada de cine para la cancion: riser musical + whoosh suave + boom, afinados con la propia cancion.
riser(R,ins,voc,i0,dur,tonica,bpm): la musica que viene, al reves y con eco (asi combina de verdad), mas cuerdas graves en la tonica que suben y un pulso que se acelera a tempo."""
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
def fil(x,f,t,R,o=2): return sosfilt(butter(o,f,t,fs=R,output='sos'),x,axis=0)
nor=lambda x:x/(np.abs(x).max()+1e-9)
def eco(x,R,s=1.6,seed=5):
    n=int(s*R); r=np.random.default_rng(seed).normal(0,1,(n,2))*np.exp(-np.linspace(0,7,n))[:,None]; r=fil(r,[250,7000],'band',R); r/=np.sqrt((r**2).sum(0)); return np.stack([fftconvolve(x[:,c],r[:,c]) for c in (0,1)],1)
def riser(R,mus,i0,dur,ton,bpm):
    n=int(dur*R); t=np.arange(n)/R; u=t/dur
    a=mus[i0:i0+n]; a=eco(a,R)[:n]; a=nor(a[::-1])                                        # el acorde de entrada, al reves
    f0=ton/2; cu=np.zeros((n,2))                                                          # cuerdas: tonica y quinta, suben una octava al final
    for k,m in enumerate((1,1.5,2,3,4)):
        for d,pan in ((-.0035,.25),(.0035,.75)):
            ph=2*np.pi*np.cumsum(f0*m*(1+d)*2**(np.clip((u-.35)/.65,0,1)**2.2))/R; w=sum(np.sin(ph*h)/h for h in range(1,8))/(k+1.5); cu[:,0]+=w*(1-pan); cu[:,1]+=w*pan
    bl=2048; o=np.zeros_like(cu)                                                          # el filtro se abre poco a poco
    for z in range(6):
        lo=fil(cu,min(300*2**z,R*.45),'low',R); c=np.clip(1-np.abs(u*5-z),0,1)[:,None]; o+=lo*c
    b=bpm/60; fase=np.cumsum(b*2**(np.floor(u*3)))/R; tr=.45+.55*np.abs(np.cos(np.pi*fase))**1.5; o=nor(o*tr[:,None])
    ai=np.random.default_rng(9).normal(0,1,(n,2)); s=np.zeros_like(ai)                    # aire que sube
    for z in range(6): s+=fil(ai,[400*1.6**z,min(400*1.6**z*2.2,R*.45)],'band',R)*np.clip(1-np.abs(u*5-z),0,1)[:,None]
    y=.62*a*(u**1.6)[:,None]+.5*o*(u**2.1)[:,None]+.22*nor(s)*(u**2.6)[:,None]; c=int(.05*R); y[-c:]*=(np.linspace(1,0,c)**.7)[:,None]; return nor(y)
def boom(R,ton,dur=3.2):
    n=int(dur*R); t=np.arange(n)/R; f=ton/4*(1+1.9*np.exp(-t*26)); x=np.sin(2*np.pi*np.cumsum(f)/R)*np.exp(-t*1.5); x+=.35*np.sin(2*np.pi*np.cumsum(f*2)/R)*np.exp(-t*3.2); x=np.tanh(1.7*x)*np.minimum(1,t/.004); return nor(np.stack([x,x],1))
