import json,pandas as pd,numpy as np,re
from scipy.stats import spearmanr,mannwhitneyu
C='id fecha v dur s1 s2 s3 s5 s8 s12 s20 s30 med plays unicos sh com seg t'.split()
D=pd.DataFrame(json.load(open('/home/user/oscar-1-editor/zk/datos/zk_fb_193_25dic.json')),columns=C); D['shr']=D.sh/D.unicos*100; D['segr']=D.seg/D.unicos*100
Z=D[(D.fecha>='2026-10-31')&(D.fecha<'2026-12-24T12')].copy(); L=Z[(Z.dur>=45)&(Z.fecha>='2026-12-01')]
print('biblia',len(Z),'largos desde 1 dic',len(L),'>50k',(L.v>5e4).sum(),'>25k',(L.v>25e3).sum())
for k in('s3','s5','s8','s12','s30','shr','segr','dur'):
    a,b=L[L.v>25e3][k],L[L.v<=25e3][k]; print(f'{k:5} pegaron {a.median():6.2f} ({a.min():.2f}-{a.max():.2f}) no {b.median():6.2f} ({b.min():.2f}-{b.max():.2f}) p {mannwhitneyu(a,b).pvalue:.4f} r {spearmanr(L[k],L.v)[0]:.2f}')
cat={'ángel o Lucifer':r'[aá]ngel|lucifer|seraf','bestia/criatura':r'bestia|criatura|leviat|querub','muerte/alma/infierno':r'alma|morir|crema|infierno|reconocer a tu mam|perdiste a alguien|robó toda su vida|jinete','Jesús':r'jes[uú]s','personaje humano':r'daniel|ca[ií]n|jon[aá]s|mois[eé]s|no[eé]\b|ca[ií]ste|6 dedos|gigantes|egipto|1\.000 soldados|32\.000|dej[oó] ganar'}
for n,S in(('desde el 11 dic.',Z[Z.fecha>='2026-12-11']),('todo ZK',Z)):
    print('\n',n,len(S)); u=set()
    for k,p in cat.items():
        q=S[S.t.str.lower().str.contains(p)&~S.id.isin(u)]; u|=set(q.id)
        if len(q): print(f'  {k:22} {len(q):2d} mediana {q.v.median():7.0f} >25k {(q.v>25e3).sum()}  ',[(int(x)//1000) for x in q.v.sort_values(ascending=False)])
for lo,hi in((0,80),(80,84),(84,101)):
    q=L[(L.s5>=lo)&(L.s5<hi)]; print('s5',lo,hi,len(q),'mediana',q.v.median(),'>25k',(q.v>25e3).sum())
for lo,hi in((0,.35),(.35,.6),(.6,9)):
    q=L[(L.segr>=lo)&(L.segr<hi)&(L.unicos>400)]; print('seguidores por 100',lo,hi,len(q),'mediana',q.v.median(),'>25k',(q.v>25e3).sum())
T=D[D.fecha>='2026-12-24T12']; print(T[['t','v','s3','s5','s8','s12','s30','shr','segr']].assign(t=T.t.str[:35]).round(2).to_string())
for h in('00','02','14','15','17','18','19','23'):
    q=L[L.fecha.str[11:13]==h]; 
    if len(q): print('hora UTC',h,len(q),'>25k',(q.v>25e3).sum(),q.v.median())
