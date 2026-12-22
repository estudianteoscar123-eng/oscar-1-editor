# rehace solo algunos tramos (de 12) de un video ya hecho y vuelve a unir con sonido nuevo. uso: parche.py nombre voz.json voz.mp3 salida.mp4 0,1,5 [otro igual]
import sys, time, multiprocessing as mp
if __name__ == '__main__':
    from corto import prepara, _parte, cierra; from sonido import mezcla
    T = time.time(); A = sys.argv[1:]; V = [A[i:i+5] for i in range(0, len(A), 5)]; X = []
    with mp.get_context('spawn').Pool(4) as P:
        for nom, js, voz, sal, ks in V:
            import os; from corto import TMP; d = f'{TMP}/{nom}'; g = {f: open(d+'/'+f, 'rb').read() for f in os.listdir(d) if f.startswith('p') and f.endswith('.mp4')}; c, d = prepara(nom, js); [open(d+'/'+f, 'wb').write(b) for f, b in g.items() if not os.path.exists(d+'/'+f)]
            n = c.n; st = [n*i//12 for i in range(13)]; J = [(nom, js, d, st[i], st[i+1], f'{d}/p{i:02d}.mp4') for i in map(int, ks.split(','))]; X.append((c, d, P.map_async(_parte, J, chunksize=1), voz, sal, nom))
        for c, d, r, voz, sal, nom in X:
            r.get(); mezcla(c.cues(), c.dur, voz, d+'/audio.wav', nom)
            class L:
                def __init__(s, v): s.v = v
                def get(s): return s.v
            cierra(dict(d=d, sal=sal, r=L([f'{d}/p{i:02d}.mp4' for i in range(12)]), q=L(0))); print(nom, 'listo', int(time.time()-T), 's', flush=True)
