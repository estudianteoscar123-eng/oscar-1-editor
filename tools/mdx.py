import sys,wave,numpy as np,onnxruntime as ort
f=sys.argv[1]; w=wave.open(f+'.wav'); x=np.frombuffer(w.readframes(10**9),np.int16).reshape(-1,2).T.astype(np.float32)/32768
so=ort.SessionOptions(); so.intra_op_num_threads=2; s=ort.InferenceSession(sys.argv[2],so,providers=['CPUExecutionProvider']); sh=s.get_inputs()[0].shape; df=sh[2]; dt=256; N=6144; H=1024; W=np.hanning(N+1)[:-1].astype(np.float32); print(sh,flush=True)
C=H*(dt-1); tr=N//2; gen=C-2*tr; n=x.shape[1]; pad=gen-n%gen; y=np.pad(x,((0,0),(tr,pad+tr))); out=np.zeros_like(y); 
def stft(a):
    a=np.pad(a,((0,0),(N//2,N//2)),mode='reflect'); return np.stack([np.fft.rfft(a[:,i*H:i*H+N]*W,axis=1) for i in range(dt)],-1)
def ist(S):
    o=np.zeros((2,C+N),np.float32); q=np.zeros(C+N,np.float32)
    for i in range(dt): o[:,i*H:i*H+N]+=np.fft.irfft(S[:,:,i],N,axis=1)*W; q[i*H:i*H+N]+=W*W
    return (o/np.maximum(q,1e-6))[:,N//2:-N//2]
for p in range(0,n+pad,gen):
    a=y[:,p:p+C]
    if a.shape[1]<C: a=np.pad(a,((0,0),(0,C-a.shape[1])))
    S=stft(a)[:,:df]; v=np.stack([S[0].real,S[0].imag,S[1].real,S[1].imag])[None].astype(np.float32); v[:,:,:3]=0
    r=s.run(None,{s.get_inputs()[0].name:v})[0][0]; Z=np.zeros((2,N//2+1,dt),np.complex64); Z[0,:df]=r[0]+1j*r[1]; Z[1,:df]=r[2]+1j*r[3]
    o=ist(Z)[:,tr:-tr]; m=min(gen,out.shape[1]-p-tr); out[:,p+tr:p+tr+m]=o[:,:m]
ins=out[:,tr:tr+n]*1.0; k=float((ins*x).sum()/(ins*ins).sum()) if ins.any() else 1; k=k if .8<k<1.3 else 1.02
for nm,z in (('_inst',ins*k),('_voc',x-ins*k)):
    o=wave.open(f+nm+'.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(44100); o.writeframes((np.clip(z.T,-1,1)*32767).astype(np.int16).tobytes())
    print(nm,round(20*np.log10(np.sqrt((z**2).mean())+1e-9),1),'k',round(k,3))
