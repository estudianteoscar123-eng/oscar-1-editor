# hace los 2 videos con voces ya medidas. uso: rinde2.py nombre voz.json voz.mp3 salida.mp4 [otro igual]
import sys, time, multiprocessing as mp
if __name__ == '__main__':
    from corto import rinde, cierra
    T = time.time(); A = sys.argv[1:]; V = [A[i:i+4] for i in range(0, len(A), 4)]; m = lambda x: print(f'[{int(time.time()-T)//60}:{int(time.time()-T)%60:02d}] {x}', flush=True)
    with mp.get_context('spawn').Pool(4) as P:
        X = [rinde(v[0], v[1], v[2], v[3], P) for v in V]; m('en marcha')
        for x, v in zip(X, V): cierra(x); m(v[0]+' listo')
