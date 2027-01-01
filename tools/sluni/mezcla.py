"""Mezcla final SL: voz tratada + cancion (instrumental ahogado bajo la voz, completa en las pausas) + efectos reales. Uso: mezcla.py video"""
import sys,os,json,subprocess,numpy as np
from scipy.signal import butter,sosfilt,sosfiltfilt
from edl import plan,D
import os,importlib; _m=importlib.import_module(os.environ.get('SON','sonido_22dic')); MUS,E=_m.MUS,_m.E
n=sys.argv[1]; R=48000; S,W,T=plan(n); N=int(T*R); L='/home/user/oscar-1-editor/video-editor/public/sfx/openverse/'
def rd(f,ch=2,af=None): return np.frombuffer(subprocess.run(['ffmpeg','-nostdin','-v','error','-i',f]+(['-af',af] if af else [])+['-ac',str(ch),'-ar',str(R),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,ch).astype(np.float64)
db=lambda x:10**(x/20); rms=lambda x:np.sqrt((x**2).mean()+1e-12)
def fil(x,f,t,o=2): return sosfilt(butter(o,f,t,fs=R,output='sos'),x,axis=0)
# --- voz: limpieza, calidez, presencia, sin eses, nivel parejo
AF='highpass=f=75:p=2,afftdn=nr=14:nf=-46:tn=1,equalizer=f=140:t=q:w=1:g=2.2,equalizer=f=330:t=q:w=1.1:g=-2.4,equalizer=f=3400:t=q:w=1:g=2.6,equalizer=f=10500:t=h:w=4000:g=2,deesser=i=0.35:m=0.5:f=0.5,acompressor=threshold=-24dB:ratio=3:attack=8:release=140:makeup=1,acompressor=threshold=-14dB:ratio=4:attack=2:release=60'
v=np.zeros(N+R)
for f,a,b,o in S:
    L_=D+f'raw/{f}_v.wav'; x=(rd(L_,1,AF.replace('afftdn=nr=14:nf=-46:tn=1,','')) if os.path.exists(L_) else rd(D+f'raw/{f}.mp4',1,AF))[:,0][int(a*R):int(b*R)].copy(); k=int(.012*R); x[:k]*=np.linspace(0,1,k); k=int(.05*R); x[-k:]*=np.linspace(1,0,k)
    act=np.abs(x)>.02; x*=db(-19)/rms(x[act]); i=int(o*R); v[i:i+len(x)]+=x
v=v[:N]; sala=fil(np.random.default_rng(3).normal(0,1,(int(.45*R),2))*np.exp(-np.linspace(0,7,int(.45*R)))[:,None],[300,5000],'band'); sala/=np.sqrt((sala**2).sum(0))
from scipy.signal import fftconvolve
if hasattr(_m,'ARRANQUE'): v=v*(1+(db(_m.ARRANQUE)-1)*np.clip((1.1-np.arange(N)/R)/.35,0,1))             # la primera palabra, bien al frente
voz=np.stack([v,v],1)+db(-24)*np.stack([fftconvolve(v,sala[:,c])[:N] for c in (0,1)],1)
# --- musica
off,op=MUS[n]; ins,voc=rd(D+f'mus_{n}_inst.wav'),rd(D+f'mus_{n}_voc.wav')
if off is None: off=3.1
i=int(off*R); ins,voc=ins[i:i+N],voc[i:i+N]; g=rms(ins+voc); ins,voc=ins/g,voc/g; tt=np.arange(N)/R; o=np.zeros(N)
for a,b,h in op: o=np.maximum(o,h*np.clip(np.minimum((tt-a)/.12+1,(b-tt)/.35),0,1))
o=o*o*(3-2*o); o=o[:,None]; ah=fil(fil(ins,getattr(_m,'TAPA',1100),'low'),45,'high'); ah*=1/rms(ah); e=np.sqrt(np.maximum(fil((v**2)[:,None],4,'low',1),0)); duck=1-.35*np.clip(e/db(-24),0,1)
mus=ah*(1-o)*db(getattr(_m,'AHOGADA',-31))*duck+(ins+voc)*o*db(-17.5)
if hasattr(_m,'HUECO'): mus=mus-_m.HUECO*np.clip(e/db(-27),0,1)*(1-o)*sosfiltfilt(butter(2,[280,3800],'band',fs=R,output='sos'),mus,axis=0)   # abre hueco a la voz solo en su zona y solo cuando habla
f=int(.02*R); mus[:f]*=np.linspace(0,1,f)[:,None]
# --- efectos
sfx=np.zeros((N+4*R,2)); us=set(); inf=[]
for t,a,m,lv,du in E[n]:
    if lv<=-50: continue
    assert a not in us,a; us.add(a); x=rd(L+a+'.mp3'); h=int(.05*R); q=np.array([rms(x[j:j+h]) for j in range(0,max(1,len(x)-h),h//2)]); pk=int(q.argmax()*h/2); d=int(du*R)
    if m=='p':
        ata=int(q.argmax()*h/2)+int(np.abs(x[pk:pk+h]).max(1).argmax()); pre=min(ata,int((.9 if a.startswith(('reverse','qw_rise','c3_charge')) else .18)*d) if d else ata,int(t*R)); x=x[ata-pre:ata-pre+d+pre]; ini=int(t*R)-pre
    else: s0=int(np.argmax(q>q.max()*.3)*h/2); x=x[s0:s0+d]; ini=int(t*R)
    x=x.copy(); z=np.array([rms(x[j:j+h]) for j in range(0,max(1,len(x)-h),h//2)]).max(); x*=db(lv)/max(z,1e-5); k=min(len(x)//3,int((.004 if m=='p' else .25)*R)); x[:k]*=np.linspace(0,1,k)[:,None]; k=min(len(x)//2,int(.45*du*R)); x[-k:]*=(np.linspace(1,0,k)**1.6)[:,None]
    x=fil(x,28,'high'); sfx[ini:ini+len(x)]+=x[:len(sfx)-ini]; inf.append((a,round(ini/R,2)))
if hasattr(_m,'ENT') and n in _m.ENT:                                   # riser + boom afinados con la cancion, justo en el titulo
    import entrada as en; te,dr,ton,bpm,lr,lb=_m.ENT[n]; rs=en.riser(R,(ins+voc),int((te)*R),dr,ton,bpm); i=int(te*R)-len(rs); rs*=db(lr)/max(rms(rs[-R//2:]),1e-5); sfx[i:i+len(rs)]+=rs
    bo=en.boom(R,ton); bo*=db(lb)/rms(bo[:R//5]); i=int(te*R); sfx[i:i+len(bo)]+=bo[:len(sfx)-i]
sfx=sfx[:N]; av=np.clip(e/db(-26),0,1); dv=getattr(_m,'DUCK',.5); sfx=sfx*(1-dv*av); sfx=sfx-(.4 if dv<=.5 else .6)*av*sosfiltfilt(butter(2,[900,4500],'band',fs=R,output='sos'),sfx,axis=0)
for nm,x in (('voz',voz),('mus',mus),('sfx',sfx)): np.save(D+f'st_{n}_{nm}.npy',x.astype(np.float32))
mx=voz+mus+sfx; f=int(.03*R); mx[-f:]*=np.linspace(1,0,f)[:,None]
p=subprocess.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-','-c:a','pcm_f32le',D+f'mix_{n}_pre.wav'],stdin=subprocess.PIPE); p.communicate(mx.astype(np.float32).tobytes())
def lufs(f):
    r=subprocess.run(['ffmpeg','-nostdin','-i',f,'-af','ebur128=peak=true','-f','null','-'],capture_output=True,text=True).stderr.split('Summary')[-1]; import re; return float(re.search(r'I:\s+(-?[\d.]+)',r)[1]),float(re.search(r'Peak:\s+(-?[\d.]+)',r)[1])
G=0
for _ in range(3):
    I,_p=lufs(D+f'mix_{n}_pre.wav') if G==0 else lufs(D+f'mix_{n}.wav'); G+=-12.5-I
    subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',D+f'mix_{n}_pre.wav','-af',f'volume={G}dB,acompressor=threshold=-9dB:ratio=2:attack=12:release=160,alimiter=limit=0.80:attack=3:release=70:level=0','-ar','48000','-c:a','pcm_s24le',D+f'mix_{n}.wav'],check=True)
print(n,T,'LUFS/pico',lufs(D+f'mix_{n}.wav')); fr=lambda x:np.array([20*np.log10(rms(x[j:j+R//2])) for j in range(0,N-R//2,R//2)])
B=lambda x:fil(x,[250,5000],'band'); V,M_,X=fr(B(voz)),fr(B(mus)),fr(B(sfx)); r=V-20*np.log10(10**(M_/20)+10**(X/20)); h=V>-31; print('voz sobre lo demas: mediana %.1f dB · peor %.1f dB en %.1f s'%(np.median(r[h]),r[h].min(),np.where(h)[0][r[h].argmin()]/2)); print('bajo 10 dB:',[(float(j/2),round(float(r[j]),1)) for j in np.where(h&(r<10))[0]])
