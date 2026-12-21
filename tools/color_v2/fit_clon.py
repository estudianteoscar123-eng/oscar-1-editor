import cv2, numpy as np, glob
X=[];Y=[]
for f in sorted(glob.glob('s2_*.png')):
    t=f[3:-4]; a=cv2.imread(f,cv2.IMREAD_UNCHANGED)[...,::-1].astype(np.float32)/65535; b=cv2.imread(f's1_{t}.png',cv2.IMREAD_UNCHANGED)[...,::-1].astype(np.float32)/65535
    X.append(a.reshape(-1,3)); Y.append(b.reshape(-1,3))
X=np.concatenate(X); Y=np.concatenate(Y)
N=33
# reparto trilineal de cada píxel en las 8 celdas vecinas (ajuste suave y preciso)
P=X*(N-1); i0=np.clip(np.floor(P).astype(int),0,N-2); f=P-i0
acc=np.zeros((N,N,N,3)); w=np.zeros((N,N,N))
for dr in (0,1):
  for dg in (0,1):
    for db in (0,1):
      wt=(f[:,0] if dr else 1-f[:,0])*(f[:,1] if dg else 1-f[:,1])*(f[:,2] if db else 1-f[:,2])
      k=((i0[:,0]+dr)*N+(i0[:,1]+dg))*N+(i0[:,2]+db)
      w.reshape(-1)[:]+=np.bincount(k,wt,minlength=N**3)
      for c in range(3): acc.reshape(-1,3)[:,c]+=np.bincount(k,wt*Y[:,c],minlength=N**3)
cube=open('/home/user/oscar-1-editor/tools/sl_filtro.cube').read().split('\n')
vals=np.array([list(map(float,l.split())) for l in cube if l and (l[0].isdigit() or l[0]=='-' or l[0]=='.') and len(l.split())==3])
old=vals.reshape(N,N,N,3).transpose(2,1,0,3)  # [r][g][b]
have=w>0.5
mean=np.zeros_like(acc); mean[have]=acc[have]/w[have,None]
D=np.where(have[...,None],mean-old,0.0); M=have.astype(float)
# rellenar celdas sin datos difundiendo la corrección desde las vecinas
for it in range(400):
    pad=np.pad(D,((1,1),(1,1),(1,1),(0,0)),mode='edge'); pm=np.pad(M,1,mode='edge')
    s=sum(pad[1+a:N+1+a,1+b:N+1+b,1+c:N+1+c] for a,b,c in [(-1,0,0),(1,0,0),(0,-1,0),(0,1,0),(0,0,-1),(0,0,1)])
    sm=sum(pm[1+a:N+1+a,1+b:N+1+b,1+c:N+1+c] for a,b,c in [(-1,0,0),(1,0,0),(0,-1,0),(0,1,0),(0,0,-1),(0,0,1)])
    upd=np.where(sm[...,None]>0,s/np.maximum(sm,1e-6)[...,None],0)
    D=np.where(have[...,None],D,upd); M=np.where(have,1,np.minimum(1,sm))
new=np.clip(old+D,0,1)
with open('/home/user/oscar-1-editor/tools/sl_filtro_v3.cube','w') as fo:
    fo.write('TITLE "SL v3 - clonado pixel a pixel del filtro del usuario (21 dic.)"\nLUT_3D_SIZE 33\n')
    for b in range(N):
        for g in range(N):
            for r in range(N): fo.write('%.6f %.6f %.6f\n'%tuple(new[r,g,b]))
print('celdas con datos',int(have.sum()),'de',N**3)
