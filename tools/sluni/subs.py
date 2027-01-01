"""Convierte subs_*.py + voz en bloques con posicion, tamano y tiempo exactos para Remotion (SLUni)."""
import json,re,sys,unicodedata,os,io
from PIL import ImageFont
from fontTools.ttLib import TTFont
from edl import plan
import importlib
m=importlib.import_module(os.environ.get('SUBS','subs_22dic')); V=os.path.abspath(os.path.dirname(os.path.abspath(__file__))+'/../../video-editor')
def fuente(f):
    t=TTFont(f'{V}/public/fonts/{f}.woff2'); t.flavor=None; b=io.BytesIO(); t.save(b); return b.getvalue()
F={'s':fuente('inter-latin-800-normal'),'r':fuente('inter-latin-900-normal'),'i':fuente('rowan-semibold-italic')}; F['w']=F['s']; F['g']=F['r']
LS={'s':-.058,'w':-.062,'r':-.068,'i':-.01,'g':-.05}; SZ={'s':82,'w':176,'r':196,'i':158,'g':600}
def ancho(t,k,z): return ImageFont.truetype(io.BytesIO(F[k]),200).getlength(t)*z/200+LS[k]*z*len(t)
N=lambda w:''.join(c for c in unicodedata.normalize('NFD',w.lower()) if c.isalnum())
def bloques(n):
    W=plan(n)[1]; T=plan(n)[2]; q=0; B=[]; alt=0
    for li in m.S[n].split('\n'):
        lug,fl=li.split('|'); R=[]; t0=None
        for fila in re.split(r'/',fl):
            al='g' if fila[0]=='@' else fila[0]; it=[]
            for kk,txt in re.findall(r'(\*[^*]+\*|\+[^+]+\+|~[^~]+~|@[^@]+@)|([^*+~@<>^]+)',fila if al=='g' else fila[1:]):
                x=(kk or txt).strip()
                if not x: continue
                k={'*':'r','+':'w','~':'i','@':'g'}.get(x[0],'s'); x=x.strip('*+~@'); out=[]
                for w in x.split():
                    ver,dic=(w.split('=')+[w])[:2] if '=' in w else (w,w)
                    assert N(W[q][0])==N(dic),(n,li,W[q],dic)
                    if not out: ti=W[q][1]
                    out.append(ver); fin=W[q][2]
                    if k=='s': it.append([ver,k,W[q][1]])
                    q+=1
                if k!='s': it.append([' '.join(out),k,ti])
                t0=ti if t0 is None else t0
            R.append((al,it))
        B.append(dict(lug=lug,s=t0,fin=fin,R=R))
    assert q==len(W),W[q:]
    X=[]
    for j,b in enumerate(B):
        sig=B[j+1]['s'] if j+1<len(B) else T; e=min(sig,b['fin']+.55); filas=[]; 
        for al,it in b['R']:
            z={k:SZ[k] for k in 'swrig'}; gap=lambda k:.24*z['s']
            for _ in range(30):
                w=sum(ancho(t,k,z[k]) for t,k,_ in it)+sum(gap(k) for _ in it[1:])
                if w<=(1030 if al=='g' else 860): break
                for k in z: z[k]*=.96
            filas.append((al,it,z,w,max(z[k] for _,k,_ in it)))
        alto=sum(h*(.88 if h>120 else 1.0) for al,_,_,_,h in filas if al!='g')
        y={'c':1110,'b':1150,'t':270,'d':1270}[b['lug']]; y+=max(0,(330-alto)/2)
        ref=max([w for al,_,_,w,_ in filas if al!='g']+[520]); L=510-ref/2; items=[]
        for al,it,z,w,h in filas:
            if al=='g':
                items.append(dict(t=it[0][2],txt=it[0][0],k='g',a='grow',x=540,y=0,size=[round(min(620,985/ancho(p,'g',1))) for p in it[0][0].split()])); continue
            x={'<':L-10,'>':L+ref-w+10,'^':510-w/2}[al]; x=max(60,min(x,960-w))
            for t,k,ti in it:
                a={'s':'pop','r':'grow','i':'focus','w':('zoomblur','rise')[alt%2]}[k]; alt+=k=='w'
                if k=='s' and al=='>' and len(it)<3: a='slide'
                items.append(dict(t=round(ti,2),txt=t,k=k,a=a,x=round(x),y=round(y+(h-z[k])*(.78 if h>120 else .5)),size=round(z[k],1))); x+=ancho(t,k,z[k])+.24*z['s']
            y+=h*(.88 if h>120 else 1.0)
        X.append(dict(s=round(b['s']-.02,2),e=round(e,2),lug=b['lug'],items=items))
    from base_esc import E
    for x in X:                                                          # la palabra gigante muere con su toma
        if any(i['k']=='g' for i in x['items']): x['e']=min([x['e']]+[c[0]-.01 for c in E[n] if c[0]>x['s']+.3])
    if n in('asta','guts'):
        for x in X:                                                      # nada escrito encima del nombre
            if x['s']<m.TIT[n][0]<x['e']: x['e']=round(m.TIT[n][0]-.12,2)
    return X
if __name__=='__main__':
    from base_esc import E
    for n in m.S:
        d=dict(blocks=bloques(n),title=list(m.TIT[n])+[[round(min(620,985/ancho(p,'g',1))) for p in m.TIT[n][2].split()]] if ' ' not in m.TIT[n][2] else list(m.TIT[n])+[[430,330]],total=plan(n)[2],cuts=[[s[0],s[1]] for s in E[n]]); json.dump(d,open(f'{V}/src/sl/uni_{n}.json','w'),ensure_ascii=False); print(n,len(d['blocks']),'bloques')
