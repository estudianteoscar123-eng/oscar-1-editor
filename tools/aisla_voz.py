"""Aisla la voz (DeepFilterNet3, 48 kHz): aisla_voz.py entrada.wav salida.wav ...  Modelo en /home/user/tools/dfn3."""
import sys,types,subprocess,numpy as np,torch
for n in ('torchaudio.backend','torchaudio.backend.common'): sys.modules[n]=types.ModuleType(n)
sys.modules['torchaudio.backend.common'].AudioMetaData=type('A',(),{})
import torchaudio
if not hasattr(torchaudio,'AudioMetaData'): torchaudio.AudioMetaData=type('A',(),{})
from df.enhance import init_df,enhance
m,st,_=init_df(model_base_dir='/home/user/tools/dfn3',log_level='ERROR',log_file=None)
rms=lambda x:20*np.log10(np.sqrt((x**2).mean())+1e-9)
for a,b in zip(sys.argv[1::2],sys.argv[2::2]):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',a,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True).stdout,np.float32).copy()
    with torch.no_grad(): y=enhance(m,st,torch.from_numpy(x)[None],pad=True)[0].numpy()
    q=lambda z:np.array([rms(z[i:i+2400]) for i in range(0,len(z)-2400,2400)]); p,r=q(x),q(y); print(b.split('/')[-1],'ruido de fondo',round(np.percentile(p,6)),'->',round(np.percentile(r,6)),'dB · voz',round(np.percentile(p,80)),'->',round(np.percentile(r,80)))
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','48000','-ac','1','-i','-','-c:a','pcm_f32le',b],input=y.astype(np.float32).tobytes(),check=True)
