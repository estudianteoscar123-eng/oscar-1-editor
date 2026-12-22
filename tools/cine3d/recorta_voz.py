# Recorta una voz ya grabada: quita frases y acorta silencios sin tocar las palabras. uso: recorta_voz.py voz.mp3 voz.json salida quitar="i-j,k-l" (índices de palabra) max=.34
import sys, json, subprocess, numpy as np, wave, os
voz, js, sal = sys.argv[1:4]; O = dict(a.split('=') for a in sys.argv[4:]); W = json.load(open(js)); W = W if isinstance(W, list) else W['words']; SR = 48000; tope = float(O.get('max', .34))
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', voz, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32)/32768
n = SR//100; e = np.sqrt(np.convolve(x**2, np.ones(n)/n, 'same'))[::n]; piso = max(.004, np.percentile(e, 95)*.035); mudo = e < piso
fuera = [tuple(map(int, q.split('-'))) for q in O.get('quitar', '').split(',') if q]; m = np.ones(len(x), bool)
def valle(a, b): i, j = int(a*100), max(int(a*100)+1, int(b*100)); return (i+int(np.argmin(np.convolve(e[i:j], np.ones(3)/3, 'same'))))/100          # punto más callado entre dos palabras
for a, b in fuera:
    t0 = valle(W[a-1]['e']-.05, W[a]['s']+.10) if a else 0; t1 = valle(W[b]['e']-.05, W[b+1]['s']+.10) if b+1 < len(W) else len(x)/SR; m[int(t0*SR):int(t1*SR)] = False; print('fuera', t0, t1, ' '.join(w['w'] for w in W[a:b+1]))
i = 0
while i < len(mudo):                                           # silencios largos -> tope
    if mudo[i]:
        j = i
        while j < len(mudo) and mudo[j]: j += 1
        L = (j-i)/100
        if L > tope: c = (i+j)/200; d = (L-tope)/2; m[int((c-d)*SR):int((c+d)*SR)] = False
        i = j
    else: i += 1
y = []; k = 0; idx = np.flatnonzero(np.diff(np.r_[0, m.astype(np.int8), 0])); f = int(.006*SR); fin_ = np.cumsum(m)/SR
for a, b in idx.reshape(-1, 2):
    s = x[a:b].copy(); g = min(f, len(s)//2); s[:g] *= np.linspace(0, 1, g); s[-g:] *= np.linspace(1, 0, g); y.append(s)
y = np.concatenate(y); y = np.r_[y, np.zeros(int(.35*SR), np.float32)]; ya = lambda t: float(fin_[min(len(fin_)-1, int(t*SR))]); q = set(i for a, b in fuera for i in range(a, b+1))
N = [dict(w=w['w'], s=round(ya(w['s']), 2), e=round(ya(w['e']), 2)) for i, w in enumerate(W) if i not in q]
for w in N: w['e'] = max(w['e'], w['s']+.06)
with wave.open(sal+'.wav', 'w') as w: w.setparams((1, 2, SR, 0, 'NONE', '')); w.writeframes((np.clip(y, -1, 1)*32767).astype(np.int16).tobytes())
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', sal+'.wav', '-b:a', '320k', sal+'.mp3'], check=True); json.dump(N, open(sal+'.json', 'w'), ensure_ascii=False); open(sal+'.txt', 'w').write(' '.join(w['w'] for w in N)); print(f'{len(x)/SR:.1f}s -> {len(y)/SR:.1f}s, última palabra {N[-1]}')
