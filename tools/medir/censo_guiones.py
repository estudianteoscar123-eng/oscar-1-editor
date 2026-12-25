# censo de guiones repetidos (necesita V.pkl y ty_/tx_*.json: métricas y transcripciones de 8,5 s). Ver zk/SL_DATOS_25dic.md
import json,glob,re,numpy as np,pandas as pd
from collections import defaultdict
V=pd.read_pickle('V.pkl').set_index('id'); T={}
for f in glob.glob('ty_*.json')+glob.glob('tx_*.json'):
    i=f[3:-5]; d=json.load(open(f)); t=' '.join(w['w'].strip() for w in d['w'] if w['s']<8.5)
    if i in V.index and len(t)>30 and not re.search('Amara|Suscr|Música|Subt[íi]tul|Gracias por ver',t): T[i]=re.findall(r'[a-záéíóúñ]+',t.lower())
print('con texto',len(T)); S={i:set(zip(t,t[1:])) for i,t in T.items()}; I=[i for i in T if len(S[i])>=6]; P={i:i for i in I}
def r(x):
    while P[x]!=x: x=P[x]
    return x
inv=defaultdict(list)
for i in I:
    for b in S[i]: inv[b].append(i)
from collections import Counter
for i in I:
    c=Counter(j for b in S[i] if len(inv[b])<60 for j in inv[b] if j>i)
    for j,n in c.items():
        if n/min(len(S[i]),len(S[j]))>=.45: P[r(i)]=r(j)
F=defaultdict(list)
for i in I: F[r(i)].append(i)
F=[sorted(f,key=lambda i:V.loc[i].ts) for f in F.values() if len(f)>1]; print('familias',len(F),'videos',sum(map(len,F)))
base=(V.views>5e4).mean(); b1=(V.views>1e5).mean()
# regla limpia: solo mira hacia ADELANTE. Si una publicación ya pasó de X, ¿cómo le va a las POSTERIORES del mismo guion?
for X in(30000,50000,100000):
    post=[];
    for f in F:
        for k,i in enumerate(f):
            if V.loc[i].views>X: post+=f[k+1:]; break
    q=V.loc[post]; print(f'tras un >{X}: {len(q)} repeticiones; mediana {q.views.median():.0f} vs mes x{np.exp(q.ex.median()):.2f}; >50k {100*(q.views>5e4).mean():.0f}% (base {100*base:.1f}%), >100k {100*(q.views>1e5).mean():.0f}% (base {100*b1:.1f}%)')
post=[]
for f in F:
    if V.loc[f[0]].views<=10000: post+=f[1:2]
q=V.loc[post]; print(f'tras una 1.ª floja (<=10k): {len(q)}; >50k {100*(q.views>5e4).mean():.0f}%, mediana {q.views.median():.0f}')
x=np.array([[V.loc[f[k]].exs,V.loc[f[k+1]].exs] for f in F for k in range(len(f)-1)]); y=np.array([[V.loc[f[k]].ex,V.loc[f[k+1]].ex] for f in F for k in range(len(f)-1)]); from scipy.stats import spearmanr as s
print('publicación → siguiente del mismo guion: n',len(x),'salto r',round(s(x[:,0],x[:,1])[0],2),'vistas r',round(s(y[:,0],y[:,1])[0],2))
for f in sorted(F,key=lambda f:-V.loc[f].views.max())[:16]: print(' '.join(T[f[0]][:11]),'|',[(V.loc[i].m[2:],int(V.loc[i].views/1000),int(V.loc[i].sk)) for i in f])
