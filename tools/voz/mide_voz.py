"""Nota de naturalidad de una voz (UTMOS22, MIT). Uso: /home/user/tools/earsvenv/bin/python tools/voz/mide_voz.py voz1.wav [voz2.wav ...]
Referencia medida el 31 dic.: 6 voces buenas de ZK = media 3,00-3,02, trozo peor 2,2-2,6. Dañadas a propósito: 1,3-2,6.
Es una ALARMA, no un juez: no detecta una palabra mal pronunciada ni un tono plano; eso lo comprueba la transcripción y el oído del usuario."""
import subprocess, sys
import numpy as np, torch
sys.path.insert(0, "/home/user/tarepan/speechmos")
from speechmos.utmos22.strong.model import UTMOS22Strong
U = "https://github.com/tarepan/SpeechMOS/releases/download/v1.0.0/utmos22_strong_step7459_v1.pt"
m = UTMOS22Strong(); m.load_state_dict(torch.hub.load_state_dict_from_url(U, map_location="cpu", progress=False, weights_only=True)); m.eval()
mal = 0
for f in sys.argv[1:]:
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32)
    with torch.no_grad(): w = [float(m(torch.tensor(x[None, a:a + 80000].copy()), 16000)) for a in range(0, max(1, len(x) - 48000), 80000)]
    med, p = np.mean(w), int(np.argmin(w)); ok = med >= 2.7 and w[p] >= 2.1; mal += not ok
    print(f"{'BIEN  ' if ok else 'REVISAR'} media {med:.2f} · peor {w[p]:.2f} en el s {5 * p} · {f}")
sys.exit(1 if mal else 0)
