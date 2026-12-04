import sys, types, numpy as np, soundfile as sf, torch
m = types.ModuleType("torchaudio.backend.common")
class AudioMetaData: pass
m.AudioMetaData = AudioMetaData
sys.modules["torchaudio.backend"] = types.ModuleType("torchaudio.backend"); sys.modules["torchaudio.backend.common"] = m
from df.enhance import init_df, enhance
model, state, _ = init_df(model_base_dir=sys.argv.pop(1) if len(sys.argv) % 2 == 0 else None)
sr = state.sr()
for src, dst in zip(sys.argv[1::2], sys.argv[2::2]):
    a, r = sf.read(src, dtype="float32")
    if a.ndim > 1: a = a.mean(1)
    if r != sr:
        import torchaudio.functional as F
        a = F.resample(torch.from_numpy(a), r, sr).numpy()
    out = enhance(model, state, torch.from_numpy(a)[None], atten_lim_db=None)
    sf.write(dst, out[0].numpy(), sr)
    print("ok", dst)
