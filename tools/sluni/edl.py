"""Linea de tiempo SL: tramos de voz (archivo, entrada, salida, pausa despues) -> palabras con su tiempo final."""
import json
D='/tmp/claude-0/s/180036947712/scratchpad/sl23/'
E={'ciclope':[('a1',.35,4.42,2.75),('a1',5.15,9.1,0),('a1',10.62,18.95,0),('a1',20.98,28.75,0),('a2',0,13.5,0),('a2',13.85,25.05,0),('a3',.42,9.6,0)],
   'allmight':[('a4',.42,3.3,2.75),('a4',4.72,9.15,0),('a4',9.5,15.8,0),('a4',16.05,31.3,0),('a5',.36,13.4,0),('a5',13.45,21.3,0),('a5',21.75,25.4,0),('a6',.2,8.6,0)]}
FIX={'sur':'suya','ya':None,'eran':'sanan','traje':'tragedia','así':'así','Al,':'All','Migg,':'Might','euro':'héroe','hace':'hacen'}
def plan(n):
    t=0;W=[];S=[]
    for f,a,b,g in E[n]:
        S.append((f,a,b,round(t,3)))
        for w,s,e in json.load(open(D+f'wav/{f}.json')):
            if a-.45<=s<b-.05 and e>a:
                if f=='a1' and w=='ya': continue
                if w!='ya' and w in FIX: w=FIX[w]
                if w=='llamaba,': m=(s+e)/2-.2; W.append(['que',round(t+s-a,2),round(t+m-a,2)]); w='amaba'; s=m
                W.append([w,round(t+max(s,a)-a,2),round(t+min(e,b)-a,2)])
        t+=b-a+g
    return S,W,round(t,2)
if __name__=='__main__':
    for n in E:
        S,W,T=plan(n); json.dump(dict(seg=S,words=W,total=T),open(D+n+'.json','w'),ensure_ascii=False)
        print(n,T,' '.join(f'{w}|{s}' for w,s,e in W),'\n')
