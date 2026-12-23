"""Recorte cuadro a cuadro del personaje donde hay palabra gigante detras (sale del fondo ya montado). Uso: mates.py video"""
import sys,os
n=sys.argv[1]; sys.argv=[sys.argv[0],n,'/tmp/x']
import cv2,numpy as np,cuadros as c
from concurrent.futures import ThreadPoolExecutor
P=c.base.D+f'pub/uni/{n}/'; [os.remove(P+f) for f in os.listdir(P) if f[0]=='m' and f.endswith('.png')]
v=cv2.VideoCapture(P+'base.mp4'); T=int(v.get(7)); Q=[i for i in range(T) if c.gig(i/30)]; F={}
for i in range(T):
    o,f=v.read()
    if i in set(Q): F[i]=f
c.mate(F[Q[0]],'hum')
def m(i):
    src=c.base.ESC[n][c.base.shot(n,i/30+1e-4)[0]][1]; return i,(c.silueta(F[i]) if src!='yo' and n=='allmight' else c.mate(F[i],'hum'))
with ThreadPoolExecutor(3) as ex: A=dict(ex.map(m,Q))
for i in Q:                                                              # suaviza en el tiempo para que el borde no tiemble
    v_=[A[j] for j in (i-1,i,i,i+1) if j in A]; a=np.mean(v_,0); cv2.imwrite(P+f'm{i:05d}.png',np.dstack([F[i],(a*255).astype(np.uint8)]),[cv2.IMWRITE_PNG_COMPRESSION,1])
print(n,len(Q),'recortes',Q[0],Q[-1])
