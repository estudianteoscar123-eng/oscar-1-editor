"""Busca cortes que no estan en el plan (tomas coladas) y cuadros negros en el fondo montado."""
import cv2,numpy as np,sys; from escenas_22dic import E; from edl import D
n=sys.argv[1]; c=cv2.VideoCapture(D+f'pub/uni/{n}/base.mp4'); p=None;i=0;cut=[];osc=0; P=[]
while True:
    o,f=c.read()
    if not o: break
    g=cv2.resize(cv2.cvtColor(f,cv2.COLOR_BGR2GRAY),(54,96)).astype(float)
    if p is not None and np.abs(g-p).mean()>18: cut.append(i)
    osc+=g.mean()<6; p=g; i+=1; P.append(cv2.resize(f,(108,192)))
pl=[round(s[0]*30) for s in E[n]]; x=[q for q in cut if min(abs(q-y) for y in pl)>1]; print(n,i,'colados',[(q,round(q/30,2)) for q in x],'negros',osc)
if x: cv2.imwrite(D+f'rev_{n}.jpg',np.vstack([np.hstack([P[min(max(q+k,0),i-1)] for k in range(-4,6)]) for q in x[:9]]))
