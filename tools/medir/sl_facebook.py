import json,pandas as pd,re
from scipy.stats import spearmanr,mannwhitneyu
C='id fecha v dur s1 s2 s3 s5 s8 s12 s20 s30 med uni sh com seg t'.split()
D=pd.DataFrame(json.load(open('/home/user/oscar-1-editor/zk/datos/sl_fb_1673_26dic.json')),columns=C)
for c in C[2:-1]: D[c]=pd.to_numeric(D[c],errors='coerce')
D['mes']=D.fecha.str[:7]; D['shr']=D.sh/D.uni*100; D['pct']=D.med/D.dur*100
pd.set_option('display.width',220); pd.set_option('display.max_colwidth',90)
A=D[D.mes>='2025-06']
print(A.groupby('mes')[['v','dur','s3','s5','s12','med','pct','shr']].median().round(2).assign(n=A.groupby('mes').size(),k50=A.groupby('mes').v.apply(lambda q:(q>5e4).sum())).to_string())
B=D[(D.mes>='2025-07')&(D.mes<='2026-03')&(D.uni>300)]; print('\nepoca buena',len(B),'>100k',(B.v>1e5).sum())
g,f=B[B.v>1e5],B[B.v<1.5e4]
for k in('dur','s3','s5','s12','s20','med','pct','shr'): print(f'{k:5} >100k {g[k].median():6.2f} | <15k {f[k].median():6.2f} | r dentro del mes {pd.concat([q[k].rank(pct=True) for _,q in B.groupby("mes")]).corr(pd.concat([q.v.rank(pct=True) for _,q in B.groupby("mes")])):.2f}')
for lo,hi in((0,15),(15,22),(22,32),(32,55),(55,75),(75,130),(130,900)):
    q=B[(B.dur>=lo)&(B.dur<hi)]; 
    if len(q): print('dur',lo,hi,len(q),'mediana',int(q.v.median()),'>100k',f'{(q.v>1e5).mean():.0%}','>500k',(q.v>5e5).sum(),'s3',q.s3.median())
for a,b in((0,.3),(.3,.6),(.6,1),(1,1.6),(1.6,9)):
    q=B[(B.shr>=a)&(B.shr<b)]; print('comp %',a,b,len(q),'mediana',int(q.v.median()) if len(q) else '', f'{(q.v>1e5).mean():.0%}')
T={'Dios/fe':r'\bdios\b|\bél\b|jes[uú]s|\bfe\b|eleg','madre/padre':r'madre|padre|mam[aá]|pap[aá]|hijo','amor/ruptura':r'\bella\b|amor|amar|ex\b|te dej[oó]|pareja|coraz[oó]n','soledad':r'\bsol[oa]\b|soledad','excusas/flojera':r'excusa|pereza|comod|confort|mañana|enero|duermes|apagando','rendirse/levantarse':r'rend|levant|ca[ií]|fracas|fallar','cuerpo/gym':r'cuerpo|testosterona|gen[eé]tica|m[uú]sculo|peso\b|entren','dinero/éxito':r'dinero|[eé]xito|rico|pobre','anime/héroes':r'goku|naruto|ippo|takamura|lee\b|luffy|zoro|vegeta|spider|batman|stark|h[eé]roe|guerrero','traición':r'traici|confiar'}
print(); 
for k,p in T.items():
    q=B[B.t.str.lower().str.contains(p)]
    if len(q)>7: print(f'{k:20} {len(q):4d} mediana {int(q.v.median()):7d} >100k {(q.v>1e5).mean():.0%} >500k {(q.v>5e5).sum()} compite% {pd.concat([x.v.rank(pct=True) for _,x in B.groupby("mes")]).loc[q.index].mean():.2f}')
print('\nTOP desde 2026-06'); print(D[D.mes>='2026-06'].nlargest(8,'v')[['fecha','v','dur','s3','s5','shr','t']].to_string())
print('\nseguidores por video'); print(D.nlargest(10,'seg')[['fecha','v','dur','seg','t']].to_string())
print(D.nlargest(28,'v')[['fecha','v','dur','s3','s5','s12','pct','shr','seg']].round(2).to_string())
print('\nCORTO (<=35 s) contra LARGO (55-75 s) dentro del mismo mes')
R=[]
for m,q in D[D.mes>='2025-07'].groupby('mes'):
    a,b=q[q.dur<=35].v,q[(q.dur>=55)&(q.dur<=75)].v
    if len(a)>=5 and len(b)>=5: R.append((m,len(a),int(a.median()),(a>1e5).sum(),len(b),int(b.median()),(b>1e5).sum(),round(mannwhitneyu(a,b).pvalue,3)))
print(pd.DataFrame(R,columns=['mes','n corto','med','100k','n largo','med','100k','p']).to_string())
q=D[D.mes>='2026-06']; print('desde jun 2026: corto',(q.dur<=35).sum(),'>50k',((q.dur<=35)&(q.v>5e4)).sum(),'| largo',(q.dur>35).sum(),'>50k',((q.dur>35)&(q.v>5e4)).sum())
