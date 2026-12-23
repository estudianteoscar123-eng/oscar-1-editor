# CORTO: arma un video entero desde un guion técnico. Las escenas van amarradas a PALABRAS, así que se acomodan solas a cualquier voz.
import json, re, os, sys, time, math, subprocess, unicodedata, importlib, multiprocessing as mp, numpy as np, cv2
from cine import *
from cine import _t
from sonido import AMB
PEGA = set('a al con de del dio e el en es la las le lo los me mi ni no o por que se si su sus te tu un una y ya muy sin hasta como pero para esa ese esta este'.split())
AQ = os.path.dirname(os.path.abspath(__file__)); TMP = os.environ.get('ZKTMP', '/tmp/claude-0/s/180036947712/scratchpad/bl/vid')
norm = lambda w: re.sub(r'[^a-z0-9ñ]', '', ''.join(c for c in unicodedata.normalize('NFD', w.lower().replace('ñ', '~')) if unicodedata.category(c) != 'Mn').replace('~', 'ñ'))
class Voz:
    def __init__(s, js): s.w = json.load(open(js)); s.n = [norm(x['w']) for x in s.w]; s.fin = s.w[-1]['e']
    def __call__(s, p, k=1, fin=False):
        """momento de la palabra (o frase) número k"""
        q = [norm(x) for x in p.split()]; c = 0
        for i in range(len(s.n)-len(q)+1):
            if s.n[i:i+len(q)] == q:
                c += 1
                if c == k: return s.w[i+len(q)-1]['e'] if fin else s.w[i]['s']
        raise KeyError(f'no encuentro "{p}" #{k}')
def frases(v, rojo, gig0):
    """corta por sentido (2–5 palabras), casi todo blanco; rojo/gigante solo lo marcado en el guion"""
    F, cur = [], []; R = {}; ct = {}
    for r in rojo: w, _, k = r.partition('#'); R[(norm(w), int(k or 1))] = 1
    gig = [q.partition('#')[0] for q in gig0]; G = {(norm(w.partition('#')[0]), int(w.partition('#')[2] or 1)): 1 for w in gig0}; ch = lambda L: sum(len(x['w'])+1 for x in L)
    def cierra():
        if cur: F.append(list(cur)); cur.clear()
    for i, x in enumerate(v.w):
        n = v.n[i]; ct[n] = ct.get(n, 0)+1; y = dict(x, r=(n, ct[n]) in R, g=(n, ct[n]) in G)
        if cur and (ch(cur)+len(x['w']) > 27 or len(cur) >= 5 or x['s']-cur[-1]['e'] > .34): 
            cola = []
            while len(cur) > 1 and norm(cur[-1]['w']) in PEGA and not re.search(r'[.?!…:,;]$', cur[-1]['w']): cola.insert(0, cur.pop())
            cierra(); cur.extend(cola)
        cur.append(y)
        if re.search(r'[.?!…:,;]$', x['w']) and not (len(cur) == 1 and x['w'].endswith(',')) or y['g']: cierra()
    cierra(); out = []
    for i, f in enumerate(F):
        g = next((x for x in f if x['g']), None); L = [x for x in f if not x['g']]; a = []; b = []
        if ch(L) > 17:
            m = min(range(1, len(L)), key=lambda k: abs(ch(L[:k])-ch(L[k:]))+(6 if len(L[k-1]['w']) <= 3 else 0)) if len(L) > 1 else 1; a, b = L[:m], L[m:]
        else: a = L
        fin = F[i+1][0]['s'] if i+1 < len(F) else v.fin+.5; fin = min(fin, f[-1]['e']+.9); lim = lambda w: re.sub(r'["“”«»]', '', w).rstrip(',.;:') if not w.endswith(('…', '...')) else re.sub(r'["“”«»]', '', w)
        out.append(dict(id=i, t=f[0]['s'], fin=fin, ts=[x['s'] for x in L], tg=g and g['s'], gig=g and (lim(g['w']) if any(norm(q) == norm(g['w']) and q[:1].isupper() for q in gig) else lim(g['w']).lower()), lineas=[[dict(w=lim(x['w']), r=x['r']) for x in l] for l in (a, b) if l]))
    return out
class Subs:
    def __init__(s, F, d): s.F = F; s.d = d; s.c = {}
    def _im(s, n):
        if n not in s.c:
            if len(s.c) > 12: s.c.clear()
            a = cv2.imread(f'{s.d}/{n}.png', -1).astype(f32)/255; ys = np.where(a[..., 3].max(1) > .004)[0]; y0, y1 = (ys[0], ys[-1]+1) if len(ys) else (0, 1); s.c[n] = (np.dstack([a[y0:y1, :, :3]*a[y0:y1, :, 3:], a[y0:y1, :, 3:]]), y0)
        return s.c[n]
    def pinta(s, im, t, yb):
        for f in s.F:
            if f['t'] <= t < f['fin'] and f['ts']:
                k = sum(1 for q in f['ts'] if q <= t+.02)
                if not k: return
                a, y0 = s._im(f"s{f['id']}_{k}"); u = clamp((t-f['ts'][k-1])*FPS/2.5+.45); y = yb-200+y0-(50 if len(f['lineas']) > 1 else 0)
                if u < 1 and k > 1: p, q0 = s._im(f"s{f['id']}_{k-1}"); b = np.zeros_like(a); o = q0-y0; h = min(len(p), len(b)-o); b[max(0, o):o+h] = p[max(0, -o):h] if o >= 0 else p[-o:h]; a = a*u+b*(1-u)
                elif u < 1: a = a*u
                y = int(y); h = min(len(a), H-y); r = im[y:y+h]; r *= 1-a[:h, :, 3:]; r += a[:h, :, :3]; return
    def gigante(s, t, base):
        for f in s.F:
            if f['gig'] and f['tg']-.02 <= t < f['fin']:
                a, y0 = s._im(f"g{f['id']}"); u = clamp((t-f['tg'])*FPS/6); e = 1-(1-u)**3; k = 1.30-.30*e+.018*(t-f['tg']); hh = len(a); M = f32([[k, 0, W/2*(1-k)], [0, k, base-hh*k]]); q = cv2.warpAffine(a, M, (W, H), flags=cv2.INTER_LINEAR); al = q[..., 3:]*min(1, u*2+.3); b = cv2.resize(cv2.GaussianBlur(cv2.resize(q[..., 3], (W//8, H//8), interpolation=cv2.INTER_AREA), (0, 0), 9), (W, H))[..., None]
                return al, q[..., :3]*min(1, u*2+.3)+al*(1-e)*.35, b*np.array([.06, .05, .80], f32)*(.9+1.2*(1-e))
class Corto:
    """tomas: [(inicio s, Escena, transición, dict(sub=y, gig=(profundidad, base)))]"""
    def __init__(s, voz, tomas, rojo=(), gigante=(), sub=330, mini=1.0, cola=.9, sonidos=(), bucle=False):
        s.bucle = bucle; cola = .10 if bucle else cola                # bucle: sin fundido final; el último cuadro empalma con el primero
        s.v = voz; s.T = sorted(tomas, key=lambda q: q[0]); s.rojo, s.gig, s.sub, s.mini = rojo, gigante, sub, mini; s.dur = voz.fin+cola; s.n = int(round(s.dur*FPS)); s.F = frases(voz, rojo, gigante); s.son = list(sonidos)
        for i, q in enumerate(s.T): q[1].ini = q[0]; q[1].fin = s.T[i+1][0] if i+1 < len(s.T) else s.dur; q[1].op = q[3] if len(q) > 3 else {}; q[1].tr = q[2] if len(q) > 2 else 'corte'
    def cual(s, t): i = max(k for k, q in enumerate(s.T) if q[0] <= t+1e-6); return i, s.T[i][1]
    def crudo(s, i, t, f): e = s.T[i][1]; g = e.op.get('gig'); e.gig = g; return e.cuadro(t-e.ini, f, s.S.gigante(t, g[1]) if g else None)
    def cuadro(s, f):
        t = f/FPS; i, e = s.cual(t); im = s.crudo(i, t, f); D = .20; d = t-e.ini; n = s.T[i+1][1] if i+1 < len(s.T) else None; r = n and n.ini-t
        # transiciones: entrada de esta toma / salida hacia la siguiente
        for tr, u in ((e.tr if i else 'corte', 1-d/D), (n.tr if n else 'corte', 1-r/D if n else 0)):
            if u <= 0 or tr == 'corte': continue
            ent = tr == e.tr and u == 1-d/D and i > 0
            if tr == 'luz': im = im+(1-im)*(u**1.6)
            elif tr == 'negro': im = im*(1-clamp(u*1.3))
            elif tr == 'barrido': k = int(1+170*u*u)|1; x = cv2.resize(im, (W//2, H//2)); x = cv2.blur(x, (k, 1)); sh = int(W/2*.55*u*u)*(1 if ent else -1); x = np.roll(x, sh, 1); im = cv2.resize(x, (W, H))
            elif tr == 'atravesar': x = cv2.resize(im, (W//2, H//2)); z = 1+.55*u*u if not ent else 1+.35*u*u; acc = 0; m = 7; 
            if tr == 'atravesar':
                for q in range(m): zz = z*(1+.16*u*q/m); acc = acc+cv2.warpAffine(x, f32([[zz, 0, W/4*(1-zz)], [0, zz, H/4*(1-zz)]]), (W//2, H//2), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)/m
                im = cv2.resize(acc, (W, H))*(1-.5*u*u)
            elif tr == 'fuego': g = cv2.resize(_t(_n2(), t*40, t*260, 1.1, .8), (W, H)); yy = np.linspace(1, 0, H, dtype=f32)[:, None]; a = np.clip((g*.55+yy*.75-(1.25-1.35*u))*6, 0, 1)[..., None]; b = np.clip((g*.55+yy*.75-(1.25-1.35*u))*2.6, 0, 1)[..., None]; hot = np.clip(1-b*1.6, 0, 1); im = im*(1-a)+a*(np.array([.02, .06, .30], f32)*(.4+g[..., None])+hot*np.array([.16, .52, 1.], f32)*(.65+.5*g[..., None]))
        s.S.pinta(im, t, e.op.get('sub', s.sub)); fd = 1 if s.bucle else clamp((s.n-2-f)/9); return (np.clip(im*(1 if fd >= 1 else fd), 0, 1)*255+.5).astype(np.uint8)
    # --- sonido automático ---
    def cues(s):
        C = []; px = lambda x, y: clamp(x/(1.2+(y+15)*.30), -1, 1)
        for i, (t0, e, *_) in enumerate(s.T):
            L = e.fin-e.ini; bn = lambda j: s.T[j][1].mn.split('_')[0]; m = bn(i); ad = lambda dt, cat, g=-9, **k: C.append(dict(t=t0+dt, cat=cat, g=g, eco=m, **k)); nuevo = i == 0 or bn(i-1) != m
            if nuevo:
                k = i; 
                while k+1 < len(s.T) and bn(k+1) == m: k += 1
                LL = s.T[k][1].fin-e.ini
                for j, a in enumerate(AMB.get(m, 'viento').split()): C.append(dict(t=t0, cat=a, g=(-19 if j == 0 else -23)+e.op.get('amb', 0), loop=1, dur=LL+(1.0 if s.bucle and k == len(s.T)-1 else .3), ent=.25, sal=.8 if s.bucle and k == len(s.T)-1 else .35, ancla='inicio'))
            if e.tr in ('barrido', 'atravesar'): ad(0, 'aire', -11, pan=(-.6, .6))
            if e.tr == 'luz': ad(0, 'brillo', -13)
            if e.tr == 'fuego': ad(0, 'llamarada', -10)
            fu = [q for q in e.cosas if isinstance(q, Fuego)]
            if fu and nuevo: ad(0, 'fuego', -22, loop=1, dur=L, pan=px(fu[0].x, fu[0].y), ancla='inicio')
            for q in list(e.cosas)+list(e.frente):
                n = type(q).__name__
                if n == 'Rayo': ad(q.t, 'trueno', -5, pan=(q.x-.5)*1.2)
                elif n == 'Lluvia': ad(0, 'lluvia', -20, loop=1, dur=L, ancla='inicio')
                elif n == 'Onda': ad(q.t, 'golpe', -5, pan=px(q.x, q.y)); ad(q.t, 'grave', -7)
                elif n == 'Destello' and q.dur > .3: ad(q.t, 'golpe', -8)
                elif n == 'Chispazo': ad(q.t, 'espada', -6, pan=px(q.x, q.y), vel=.94+.12*rnd(q.t*7))
                elif n == 'Haz' and i % 2 == 0: ad(.1, 'coro', -20, dur=min(L, 3.5), ent=.5, sal=.8, ancla='inicio')
                elif n == 'Multitud':
                    nm = ' '.join({a.n for a in q.a[:4]})
                    if 'marcha' in nm: ad(0, 'ejercito', -14, loop=1, dur=L, ancla='inicio')
                    elif 'correr' in nm: ad(0, 'grito', -13, ancla='inicio', dur=min(L, 3), sal=.6)
                    elif 'pueblo' in nm and 'mira' not in nm: ad(0, 'gente', -27, loop=1, dur=L, ancla='inicio')
                elif n == 'A':
                    P = q.partes or [(q.t0 if q.t0 > 0 else 0, q.n, q.vel)]; x = kf(q.camino, P[0][0])[0:2] if q.camino else (q.x, q.y); near = -4*math.log2(max(1, (x[1]+15)/8)); p = px(*x)
                    for (ta, nm, ve) in P:
                        if ta >= L: continue
                        nf = 20
                        if 'golpe' in nm: ad(ta+.50*nf/ve, 'tajo', -11+near, pan=p)
                        elif 'caer' in nm or nm.endswith(('_cae',)): ad(ta+.85*nf/ve, 'caida', -8+near, pan=p)
                        elif 'salto' in nm: ad(ta+.30*nf/ve, 'aire', -12+near, pan=p); ad(ta+.85*nf/ve, 'caida', -9+near, pan=p)
                        elif 'arrodilla' in nm or 'rodillas' in nm: ad(ta+.8*nf/ve, 'arrodilla', -13+near, pan=p)
                        elif 'alza' in nm or 'senala' in nm: ad(ta+.3*nf/ve, 'tela', -14+near, pan=p)
                        elif ('caminar' in nm or 'huye' in nm) and near > -5: ad(ta, 'pasos', -17+near, loop=1, dur=L-ta, pan=p, ancla='inicio')
                        elif 'dragon' in nm: ad(ta+.2, 'dragon', -6+near, pan=p); ad(ta, 'alas', -13+near, pan=p)
                        elif 'leviatan' in nm: ad(ta+.2, 'dragon', -7, pan=p, vel=.82); ad(ta, 'agua', -11, pan=p)
                        elif 'demonio' in nm and 'guardia' in nm: ad(ta+.2, 'bestia', -12+near, pan=p, vel=.85)
                        elif 'leon' in nm: ad(ta+.3, 'leon', -9+near, pan=p)
                        elif 'cordero' in nm: ad(ta+.4, 'oveja', -16+near, pan=p)
                        elif 'quimera' in nm: ad(ta, 'galope', -12+near, loop=1, dur=L-ta, pan=p, ancla='inicio')
                        elif 'muerte_' in nm: (None if any(q_['cat'] == 'casco' and abs(q_['t']-t0-ta) < .01 for q_ in C) else ad(ta, 'casco', -12+near, loop=1, dur=L-ta, pan=p, ancla='inicio'))
                        elif 'jinete' in nm or 'caballo' in nm: ad(ta, 'ejercito', -13+near, dur=L-ta, pan=p, ancla='inicio')
        for f in s.F:
            if f['gig']: C.append(dict(t=f['tg'], cat='grave', g=-4)); C.append(dict(t=f['tg'], cat='golpe', g=-7))
        for c in s.son: C.append(dict(c, eco=c.get('eco', s.cual(c['t'])[1].mn.split('_')[0])))
        U = []; 
        for c in sorted(C, key=lambda c: c['t']):                                                                                # que no se amontone: mismo tipo a menos de 0,12 s = uno solo
            if not c.get('loop') and any(u['cat'] == c.get('cat') and abs(u['t']-c['t']) < .12 for u in U[-8:] if 'cat' in u): continue
            U.append(c)
        return U
from cine import _n
_n2 = lambda: _n(2)
def carga(nom, js): sys.path.insert(0, AQ+'/videos'); m = importlib.import_module(nom); return m.corto(Voz(js))
def _parte(a):
    nom, js, d, f0, f1, out = a; c = carga(nom, js); c.S = Subs(c.F, d); p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-threads', '1', '-crf', '21', '-maxrate', '12M', '-bufsize', '24M', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-vf', 'scale=out_color_matrix=bt709', out], stdin=subprocess.PIPE)
    if f0 == 0: x = c.cuadro(int(c.mini*FPS)).tobytes(); p.stdin.write(x); p.stdin.write(x)                                          # portada: 2 cuadros
    for f in range(f0, f1): p.stdin.write(c.cuadro(f).tobytes())
    p.stdin.close(); p.wait(); return out
def prepara(nom, js): d = f'{TMP}/{nom}'; os.makedirs(d, exist_ok=True); [os.remove(d+'/'+q) for q in os.listdir(d) if q.endswith('.png')]; c = carga(nom, js); json.dump(c.F, open(d+'/f.json', 'w'), ensure_ascii=False); subprocess.run(['node', AQ+'/subs.cjs', d+'/f.json', d], check=True, env={**os.environ, 'NODE_PATH': subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip()}); return c, d
def rinde(nom, js, voz, sal, P=None):
    """un video completo. P = pool compartido; devuelve tiempos"""
    T0 = time.time(); c, d = prepara(nom, js); t1 = time.time(); from sonido import mezcla
    n = c.n; K = 12; st = [n*i//K for i in range(K+1)]; J = [(nom, js, d, st[i], st[i+1], f'{d}/p{i:02d}.mp4') for i in range(K)]; r = P.map_async(_parte, J, chunksize=1); q = P.apply_async(mezcla, (c.cues(), c.dur, voz, d+'/audio.wav', nom, c.bucle)); return dict(c=c, d=d, r=r, q=q, sal=sal, prep=t1-T0)
def cierra(x):
    L = x['r'].get(); x['q'].get(); d = x['d']; open(d+'/l.txt', 'w').write(''.join(f"file '{p}'\n" for p in L)); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', d+'/l.txt', '-itsoffset', '0.0667', '-i', d+'/audio.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', x['sal']], check=True); return x['sal']
if __name__ == '__main__':
    # vista rápida: python corto.py nombre voz.json hoja.jpg [t1 t2 ...]
    nom, js, out = sys.argv[1:4]; c, d = prepara(nom, js); c.S = Subs(c.F, d); ts = [float(x) for x in sys.argv[4:]] or [q[0]+(q[1].fin-q[1].ini)*.62 for q in c.T]
    def uno(t): return cv2.resize(c.cuadro(int(t*FPS)), (324, 576), interpolation=cv2.INTER_AREA)
    with mp.get_context('fork').Pool(4) as P: I = P.map(uno, ts, chunksize=1)
    for t, i in zip(ts, I): cv2.putText(i, f'{t:.1f}', (6, 18), 0, .5, (255, 255, 255), 1)
    N = 8
    while len(I) % N: I.append(np.zeros_like(I[0]))
    cv2.imwrite(out, np.vstack([np.hstack(I[k:k+N]) for k in range(0, len(I), N)]), [1, 90])
