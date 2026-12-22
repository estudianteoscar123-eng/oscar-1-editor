# ENTREGA con reloj: dos voces entran, dos videos salen. uso: python entrega.py nombre1 voz1.mp3 guion1.txt sal1.mp4 nombre2 voz2.mp3 guion2.txt sal2.mp4
import sys, os, time, json, re, difflib, subprocess, multiprocessing as mp
AQ = os.path.dirname(os.path.abspath(__file__)); T0 = time.time(); seg = lambda: time.time()-T0; R = []
def di(x): m = f'[{int(seg())//60}:{int(seg())%60:02d}] {x}'; print(m, flush=True); R.append(m)
def oye(a):
    voz, txt = a; js = voz.rsplit('.', 1)[0]+'.json'; wav = js[:-5]+'_16k.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', voz, '-ar', '16000', '-ac', '1', wav], check=True); import numpy as np, wave; from faster_whisper import WhisperModel
    w = wave.open(wav); x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)/32768; m = WhisperModel('/tmp/claude-0/asrmodel/small', device='cpu', compute_type='int8', cpu_threads=2); n = lambda t: re.sub(r'[^a-záéíóúñü0-9]', '', t.lower()); G0 = [n(q) for q in open(txt).read().split()]; mejor = (0, [])
    for k in (dict(), dict(vad_filter=True), dict(condition_on_previous_text=False, temperature=.2), dict(initial_prompt=open(txt).read()[:220])):      # si no coincide con el guion, lo vuelve a oír de otra forma
        s, _ = m.transcribe(x, language='es', word_timestamps=True, **k); O = [dict(w=q.word.strip(), s=round(q.start, 2), e=round(q.end, 2)) for z in s for q in z.words]; r = difflib.SequenceMatcher(None, [n(q['w']) for q in O], G0, autojunk=False).ratio(); mejor = max(mejor, (r, O), key=lambda q: q[0])
        if r > .95: break
    O = mejor[1]
    if mejor[0] < .90: raise SystemExit(f'ALTO: la voz {voz} no coincide con el guion ({mejor[0]:.0%})')
    G = open(txt).read().split(); n = lambda t: re.sub(r'[^a-záéíóúñü0-9]', '', t.lower()); out = []
    for op, a, b, c, d in difflib.SequenceMatcher(None, [n(q['w']) for q in O], [n(t) for t in G], autojunk=False).get_opcodes():       # manda la ortografía del guion; manda el tiempo de la voz
        if op == 'equal': out += [dict(O[a+k], w=G[c+k]) for k in range(b-a)]
        elif d > c:
            if b > a: i0, i1 = O[a]['s'], O[b-1]['e']
            else: i0 = out[-1]['e'] if out else 0.; i1 = O[a]['s'] if a < len(O) else i0+.3
            i1 = max(i1, i0+.04*(d-c)); out += [dict(w=G[c+k], s=round(i0+(i1-i0)*k/(d-c), 2), e=round(i0+(i1-i0)*(k+1)/(d-c), 2)) for k in range(d-c)]
    json.dump(out, open(js, 'w'), ensure_ascii=False); r = difflib.SequenceMatcher(None, [n(q['w']) for q in O], [n(t) for t in G], autojunk=False).ratio(); return js, len(out), round(r*100)
if __name__ == '__main__':
    A = sys.argv[1:]; V = [A[i:i+4] for i in range(0, len(A), 4)]; di('llegan las voces')
    with mp.get_context('spawn').Pool(2) as p: J = p.map(oye, [(v[1], v[2]) for v in V])
    di('palabras con su tiempo: '+', '.join(f'{n} palabras ({r}% igual al guion)' for _, n, r in J)); from corto import rinde, cierra; import cv2, numpy as np
    with mp.get_context('spawn').Pool(4) as P:
        X = [rinde(v[0], j[0], v[1], v[3], P) for v, j in zip(V, J)]; di(f'escenas acomodadas a la voz y subtítulos listos ({sum(len(x["c"].T) for x in X)} escenas); render en marcha')
        for x, v in zip(X, V): cierra(x); di(f'{v[0]}: video terminado')
    for v, x in zip(V, X):                                         # revisión: hoja de contacto, duración, volumen, cuadros negros
        o = v[3]; q = subprocess.run(['ffmpeg', '-hide_banner', '-i', o, '-vf', 'blackdetect=d=0.6:pix_th=0.03', '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr; I = re.findall(r'I:\s+(-?[\d.]+) LUFS', q)[-1]; pk = re.findall(r'Peak:\s+(-?[\d.]+)', q)[-1]; bl = re.findall(r'black_start:([\d.]+) black_end:([\d.]+)', q); du = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', o], capture_output=True, text=True).stdout.strip(); cl = json.load(open(x['d']+'/audio_claridad.json'))
        n = len(x['c'].T); ts = [e.ini+(e.fin-e.ini)*.6 for _, e, *_ in x['c'].T]; C = cv2.VideoCapture(o); I_ = []
        for t in ts: C.set(cv2.CAP_PROP_POS_FRAMES, int(t*30)+2); ok, f = C.read(); I_.append(cv2.resize(f, (216, 384), interpolation=cv2.INTER_AREA) if ok else np.zeros((384, 216, 3), np.uint8))
        while len(I_) % 11: I_.append(np.zeros((384, 216, 3), np.uint8))
        cv2.imwrite(o[:-4]+'_hoja.jpg', np.vstack([np.hstack(I_[k:k+11]) for k in range(0, len(I_), 11)]), [1, 88]); di(f'{v[0]}: {float(du):.1f} s, volumen {I} LUFS, pico {pk} dB, voz {cl[0] if cl else "-"} dB sobre efectos, negros: {bl or "ninguno"}')
    di('LISTO'); open(AQ+'/ultimo_reloj.txt', 'w').write('\n'.join(R))
