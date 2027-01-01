"""Hace sl_filtro_v3_anime.cube: el MISMO filtro del usuario (v3) para anime. Donde v3 voltea el color (rojo->morado, fuego->verde) conserva el tono original
y toma de v3 la luz y la fuerza del color; en lo demas es v3 exacto."""
import numpy as np
L=[l.split() for l in open('sl_filtro_v3.cube') if l.strip() and l[0]!='#']; n=[int(l[1]) for l in L if l[0]=='LUT_3D_SIZE'][0]
V=np.array([[float(x) for x in l] for l in L if len(l)==3 and l[0][0] in '-0123456789.']).reshape(n,n,n,3)
g=np.linspace(0,1,n); B,G,R=np.meshgrid(g,g,g,indexing='ij'); X=np.stack([R,G,B],-1)
M1=np.array([[.4122214708,.5363325363,.0514459929],[.2119034982,.6806995451,.1073969566],[.0883024619,.2817188376,.6299787005]]); M2=np.array([[.2104542553,.793617785,-.0040720468],[1.9779984951,-2.428592205,.4505937099],[.0259040371,.7827717662,-.808675766]])
li=lambda c:np.where(c<=.04045,c/12.92,((np.clip(c,0,1)+.055)/1.055)**2.4); ga=lambda c:np.where(c<=.0031308,c*12.92,1.055*np.clip(c,1e-9,None)**(1/2.4)-.055)
ok=lambda c:np.cbrt(np.maximum(li(c)@M1.T,0))@M2.T; rgb=lambda o:ga((o@np.linalg.inv(M2).T)**3@np.linalg.inv(M1).T)
a,b=ok(X),ok(np.clip(V,0,1)); ca,cb=np.hypot(a[...,1],a[...,2]),np.hypot(b[...,1],b[...,2]); d=np.abs((np.arctan2(b[...,2],b[...,1])-np.arctan2(a[...,2],a[...,1])+np.pi)%(2*np.pi)-np.pi)
w=np.clip((d-.16)/.30,0,1)*np.clip((ca-.035)/.05,0,1); w=w*w*(3-2*w)                      # cuanto se volteo el tono (solo colores vivos)
hue=np.arctan2(a[...,2],a[...,1]); cal=np.clip(1-np.abs((hue-.75+np.pi)%(2*np.pi)-np.pi)/1.1,0,1)*np.clip((ca-.06)/.08,0,1)   # rojos y fuegos: que no se apaguen
w=np.maximum(w,cal*.9); Lz=np.maximum(b[...,0],a[...,0]*(.80+.12*cal)); C=np.maximum(cb,ca*.94)
k=C/np.maximum(ca,1e-6); o=np.stack([Lz,a[...,1]*k,a[...,2]*k],-1)
for _ in range(24):                                                                            # baja la fuerza del color hasta que quepa
    z=rgb(o); m=((z>1.002)|(z<-.002)).any(-1); o[m,1:]*=.95
O=np.clip(V*(1-w[...,None])+np.clip(rgb(o),0,1)*w[...,None],0,1)
from itertools import product
def sua(Q):                                                                                    # suaviza la rejilla para que no haya bandas
    P=np.pad(Q,((1,1),)*3+((0,0),),'edge'); return sum(P[1+i:n+1+i,1+j:n+1+j,1+k:n+1+k]*(.5 if i==j==k==0 else .5/6) for i,j,k in product((-1,0,1),repeat=3) if abs(i)+abs(j)+abs(k)<=1)
D=sua(O-V); O=np.clip(V+D,0,1)
open('sl_filtro_v3_anime.cube','w').write(f'LUT_3D_SIZE {n}\n'+'\n'.join('%.6f %.6f %.6f'%tuple(x) for x in O.reshape(-1,3))+'\n'); print(n,'igual a v3 en',round(float((np.abs(O-V).max(-1)<.02).mean())*100),'%')
