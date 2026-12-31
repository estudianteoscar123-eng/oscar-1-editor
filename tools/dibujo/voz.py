# voz + guion -> palabras con tiempo y ortografía del guion, pausas dramáticas, volumen y subtítulos del preset básico
import json,re,sys,os,difflib,subprocess,importlib,numpy as np,wave
# uso: voz.py W dia_25dic  (datos del día en tools/dibujo/dia_*.py)
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); D=importlib.import_module(sys.argv[2]); W=sys.argv[1]; PUB='/home/user/oscar-1-editor/video-editor/public'; SR=48000
txt=open(D.GUION).read().split('\n# ')[1 if open(D.GUION).read().startswith('\n') else 0].split('\n## ')[1:5]
G={i:re.sub(r'\[[^\]]*\]','',' '.join(l for l in b.strip().split('\n')[1:] if not l.startswith(('Portada:','Toma','Continúa a:','Emoción:','Brecha:','Segundo gancho:','La verían porque:','Ganchos probados:','Caída:','Para compartir:')))).strip().rstrip(':') for i,b in zip(D.IDS,txt)}
n=lambda t: re.sub(r'[^a-záéíóúñü0-9]','',t.lower())
PAUSA,ROJO,INICIO=D.PAUSA,D.ROJO,D.INICIO; HUECO=.42 # silencio natural máximo entre palabras
CORTA=set('a al ante con de del el en la las lo los le les no o para pero por que se su sus un una uno y ni es muy sin mi te me tan hasta fue más está sobre'.split())
for i in D.IDS:
    O=[dict(w=a,s=s,e=e) for a,s,e in json.load(open(f'{W}/v{i}.json'))]; g=re.sub(r'…',' … ',G[i]).split(); T=[]; 
    for q in g:
        if q=='…': T[-1]+='…'
        else: T.append(q)
    out=[]
    for op,a,b,c,d in difflib.SequenceMatcher(None,[n(q['w']) for q in O],[n(t) for t in T],autojunk=False).get_opcodes():
        if op=='equal': out+=[dict(O[a+k],w=T[c+k]) for k in range(b-a)]
        elif d>c:
            i0,i1=(O[a]['s'],O[b-1]['e']) if b>a else (out[-1]['e'],O[a]['s'] if a<len(O) else out[-1]['e']+.3); i1=max(i1,i0+.05*(d-c)); out+=[dict(w=T[c+k],s=round(i0+(i1-i0)*k/(d-c),2),e=round(i0+(i1-i0)*(k+1)/(d-c),2)) for k in range(d-c)]
    r=difflib.SequenceMatcher(None,[n(q['w']) for q in O],[n(t) for t in T],autojunk=False).ratio()
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'{W}/v{i}.mp3','-ac','1','-ar',str(SR),'-af','highpass=f=70,equalizer=f=220:t=q:w=1:g=1.5,equalizer=f=3600:t=q:w=1.2:g=2,acompressor=threshold=-24dB:ratio=2.6:attack=8:release=140:makeup=2','-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
    pz=[]; p=0; cort=0.
    for k in range(1,len(out)):
        a0,b0=out[k-1]['e']+cort,out[k]['s']+cort
        if b0-a0>HUECO+.06:
            q=int(a0*SR); z=int(b0*SR); L=480; env=np.array([np.abs(x[j:j+L]).max() for j in range(q,z,L)]); sil=np.where(env<.012)[0]
            if len(sil)<8: continue
            r0=q+(sil[0]+4)*L; r1=q+(sil[-1]-4)*L; quita=min((b0-a0-HUECO),(r1-r0)/SR)
            if quita<=.03: continue
            m=(r0+r1)//2; h2=int(quita*SR/2); y=x[p:m-h2].copy(); y[-240:]*=np.linspace(1,0,240); pz.append(y); p=m+h2; x[p:p+240]*=np.linspace(0,1,240); cort+=quita
            for o_ in out[k:]: o_['s']=round(o_['s']-quita,3); o_['e']=round(o_['e']-quita,3)
    pz.append(x[p:]); x=np.concatenate(pz); x=x[:int((out[-1]['e']+.2)*SR)]; print(i,'silencio recortado',round(cort,2))
    N=[n(q['w']) for q in out]; ins=[]
    for fr,seg in PAUSA[i]:
        f=[n(z) for z in fr.split()]; k=next(k for k in range(len(N)) if N[k:k+len(f)]==f); a=int(max(out[k-1]['e']-.05,out[k]['s']-.35)*SR); b=int((out[k]['s']+.04)*SR); L=480; e=[float(np.abs(x[j:j+L]).mean()) for j in range(a,max(a+1,b-L),120)]; ins.append((k,a+int(np.argmin(e))*120+L//2,seg))
    parts=[];p=0
    for k,at,seg in sorted(ins,key=lambda q:q[1]):
        y=x[p:at].copy(); fd=240; y[-fd:]*=np.linspace(1,0,fd); parts+=[y,np.zeros(int(seg*SR),np.float32)]; p=at
        x[p:p+fd]*=np.linspace(0,1,fd)
        for q in out[k:]: q['s']=round(q['s']+seg,2); q['e']=round(q['e']+seg,2)
    parts.append(x[p:]); x=np.concatenate(parts); act=x[np.abs(x)>.01]; x=x*(.13/np.sqrt((act**2).mean())); x=np.tanh(x*1.15)/1.15
    d=f'{PUB}/z{i}'; subprocess.run(['mkdir','-p',d]); w=wave.open(d+'/voz.wav','wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x,-.98,.98)*32767).astype(np.int16).tobytes()); w.close()
    # subtítulos: la pregunta entera desde el cuadro 1; luego frases de 2–5 palabras
    fin=sum(len(h.split()) for h in INICIO[i])-1; 
    q=[z['w'] for z in out[:fin+1]]; best=None
    def lineas(ws,mxl,nl):
        m=None
        import itertools
        for c in itertools.combinations(range(1,len(ws)),nl-1):
            ls=[' '.join(ws[a:b]) for a,b in zip((0,)+c,c+(len(ws),))]; s=max(map(len,ls))+sum(.8 for l in ls[:-1] if n(l.split()[-1]) in CORTA)*2
            if m is None or s<m[0]: m=(s,ls)
        return m[1]
    H=INICIO[i]; fs=out[fin+1]['s']; subs=[]; k=0
    for h in H:
        m=len(h.split()); assert [n(v) for v in h.split()]==[n(o['w']) for o in out[k:k+m]],h
        subs.append(dict(s=out[k]['s'] if k else 0,e=round((out[k+m]['s'] if k+m<=fin else min(fs,out[fin]['e']+.7))-.0,2),l=[h],z=min(104,int(1000/(len(h)*.535))),r=[v for v in ROJO[i] if v in [n(o) for o in h.split()]])); k+=m
    k=fin+1; usado={}
    while k<len(out):
        j=k; 
        while True:
            t=out[j]['w']
            if j+1>=len(out) or re.search(r'[.,:;?!…]["”]?$',t) and j-k>=1 or re.search(r'[.?!…]["”]?$',t): break
            q2=j+1
            while q2<len(out)-1 and q2-j<3 and not re.search(r'[.,:;?!…]',out[q2]['w']): q2+=1
            if j-k+1>=4 and q2-j<=2 and re.search(r'[.,:;?!…]',out[q2]['w']) and len(' '.join(o['w'] for o in out[k:q2+1]))<=34: j=q2; break
            if j-k+1>=5 or len(' '.join(o['w'] for o in out[k:j+2]))>30:
                while j>k+1 and n(out[j]['w']) in CORTA: j-=1
                break
            j+=1
        ws=[o['w'] for o in out[k:j+1]]; s=' '.join(ws); L=[s] if len(s)<=19 else lineas(ws,19,2); m=max(map(len,L)); red=[]
        for v in ROJO[i]:
            if v in [n(t) for t in ws] and usado.get(v,0)<(1 if v in getattr(D,'UNA',()) else 2): red.append(v); usado[v]=usado.get(v,0)+1
        subs.append(dict(s=out[k]['s'],e=round(out[j]['e']+.4,2),l=L,r=red,z=min(90,int(1000/(m*.535))))); k=j+1
    for a,b in zip(subs,subs[1:]): a['e']=min(a['e'],b['s']) if b['s']-a['e']>-1 and b['s']-a['e']<.35 else a['e']; a['e']=b['s'] if 0<b['s']-a['e']<.35 else a['e']
    c=0
    for q in subs: m=sum(len(l.split()) for l in q['l']); q['t']=[o['s'] for o in out[c:c+m]]; q['t'][0]=q['t'][1] if m>1 and n(out[c]['w']) in CORTA|{'ni','así'} and q['t'][1]-q['t'][0]<.6 else max(q['t'][0],round(q['t'][1]-.3,2)) if m>1 and q['t'][1]-q['t'][0]>=.6 and len(n(out[c]['w']))<=3 else q['t'][0]; assert [n(o['w']) for o in out[c:c+m]]==[n(v) for l in q['l'] for v in l.split()]; c+=m
    dur=len(x)/SR; json.dump(dict(w=out,subs=subs,dur=round(dur,2),fin=out[-1]['e']),open(f'{PUB}/z{i}/voz.json','w'),ensure_ascii=False)
    print(i,f'{r:.0%}',round(dur,2),'fin',out[-1]['e'],H); print('   ',' | '.join('/'.join(b['l'])+('*' if b['r'] else '') for b in subs[1:]))
