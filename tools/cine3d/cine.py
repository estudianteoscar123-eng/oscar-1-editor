# CINE: motor de ZK. Mundos con profundidad + cámara 3D real + siluetas que actúan + luz/niebla/efectos + subtítulos SL. Todo depende solo de t.
import cv2, numpy as np, json, os, math, subprocess, sys, glob, time
from functools import lru_cache
from motor import fbm, rays, GR
cv2.setNumThreads(1)
W, H, FPS = 1080, 1920, 30; PW, PH = 1440, 2560; Q = 4
KIT = os.environ.get('ZKKIT', os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kit'))
f32 = np.float32
def rgb(h, k=1.0): h = h.lstrip('#'); c = np.array([int(h[i:i+2], 16)/255 for i in (4, 2, 0)], f32)**2.2; return c*k            # BGR lineal
ease = lambda u: u*u*(3-2*u); clamp = lambda v, a=0., b=1.: max(a, min(b, v)); rnd = lambda i: (math.sin(i*127.1+311.7)*43758.5453) % 1
CAMS = dict(rio=(-15, 1.7, 6.4, 26), desierto=(-15, 1.7, 6.2, 26), calle=(-15, 1.7, 6.6, 26), templo=(-15, 1.8, 6.4, 25), palacio=(-15, 1.7, 5.6, 25), mar=(-9.5, 2.0, 6.6, 26), tormenta=(-15, 3.2, 6.0, 26), cueva=(-15, 1.7, 4.6, 25), cima=(-15, 1.5, 6.0, 26), cielo=(-15, 3.2, 7.2, 26), abismo=(-15, 2.0, 5.6, 25), jardin=(-15, 1.7, 5.6, 26), batalla=(-15, 1.7, 5.6, 26), ciudad=(-15, 1.7, 7.4, 25), cuarto=(-7.6, 1.35, 2.3, 27), ciudadela=(-15, 1.7, 6.2, 26))
BRILLA = dict(rio=.30, templo=.22, palacio=.24, ciudad=.30, mar=.10, cuarto=.10, calle=.06)

for _b in list(CAMS): CAMS[_b+'_baja'] = (-15, .42, 10.2, 21); CAMS[_b+'_alta'] = (-15, 9.5, -3.2, 25)      # contrapicado (poder) y picado (pequeñez)
AIRE = ('rio', 'jardin', 'calle', 'desierto', 'batalla', 'ciudadela', 'ciudad', 'abismo', 'cima')          # lugares con cielo: lo que un árbol tapaba se rellena con cielo
class Mundo:
    def __init__(s, n, luz, d=None):
        d = d or KIT+'/mundos'; wb = os.path.exists(f'{d}/{n}_luz.webp'); a = cv2.imread(f'{d}/{n}_luz.'+('webp' if wb else 'png'), -1); p = cv2.imread(f'{d}/{n}_prof.png', -1) if os.path.exists(f'{d}/{n}_prof.png') else None; a = a if a.shape[2] == 4 else np.dstack([a, np.full(a.shape[:2], 255, a.dtype)]); mx = 65535. if a.dtype == np.uint16 else 255.
        a = cv2.resize(a, (PW, PH), interpolation=cv2.INTER_AREA if a.shape[1] > PW else cv2.INTER_CUBIC).astype(f32)/mx; a = np.clip(a, 0, 1); a = np.dstack([a[..., :3]**2, a[..., 3]]) if wb else a; al = a[..., 3]
        if p is None: yy = np.linspace(0, 1, PH, dtype=f32)[:, None]; z = np.repeat(np.clip(9/np.clip(np.abs(yy-.60), .05, 1), 14, 90), PW, 1).astype(f32); em = np.zeros_like(z)
        else: p = cv2.resize(p, (PW, PH), interpolation=cv2.INTER_NEAREST if p.shape[1] == PW else cv2.INTER_LINEAR).astype(f32)/65535; z = np.where(p[..., 3] > .5, p[..., 2]*160, 160).astype(f32); em = p[..., 1]*(p[..., 3] > .5)
        y0, h, lk, ln = CAMS[n]; fw = np.array([0, 6-y0, lk-h], float); fw /= np.linalg.norm(fw); s.o = np.array([0, y0, h]); s.F = fw; s.R = np.array([1., 0, 0]); s.U = np.cross(s.R, fw); s.f = ln/36*PH; s.n = n.split('_')[0]; s.var = n.partition('_')[2]; s.l = luz
        s.z = z; L = luz; fog = 1-np.exp(-np.maximum(0, z-L['nz'])/L['nd']); s.fog = fog; al3 = al[..., None]
        s.base = ((a[..., 1:2]*L['lado']+a[..., 0:1]*L['luna'])*al3+al3*L['amb'])*(1-fog[..., None]); s.key = a[..., 2]*al*(1-fog); s.em = em*np.exp(-np.maximum(0, z-20)/90); s.sky = (1-al).astype(f32); s.fz = (fog*al).astype(f32)
        s.pack = cv2.merge([s.key.astype(f32), s.em.astype(f32), s.sky, s.fz]); s.base = s.base.astype(f32); s.zq = s.limpia_z(z)
        gy, gx = np.mgrid[0:H//Q, 0:W//Q].astype(f32); s.gx, s.gy = gx*Q+(Q-1)/2, gy*Q+(Q-1)/2; s.n1 = _n(1); s.n2 = _n(2)
    def limpia_z(s, z):
        """suelo = plano exacto (no se raya al avanzar); bordes finos (lanzas, ramas) con un margen para que no salgan dentados"""
        v = s.F[2]-s.U[2]*(np.arange(PH, dtype=f32)[:, None]-PH/2)/s.f; D = np.where(v < -.004, -s.o[2]/np.minimum(v, -.004), 1e6).astype(f32); q = 1.0 if s.n in ('mar', 'cueva', 'cielo', 'cima', 'tormenta', 'abismo') else .30; z = np.where((np.abs(z-D) < .30*D) & (q < 1), D, z).astype(f32) if q < 1 else z
        e = cv2.erode(z, np.ones((9, 9))); return cv2.resize(np.where(z-e > .14*z, e, z), (PW//2, PH//2), interpolation=cv2.INTER_NEAREST).astype(f32)
    def cam(s, c):
        """c: x,y,z (m derecha, arriba, adelante), pan,tilt (px), zoom, rot (grados)"""
        s.c = c; v = np.array([c.get('x', 0), c.get('z', 0), c.get('y', 0)], float); s.T = [float(v@s.R), float(v@s.U), float(v@s.F)]; s.k = float(s.f*.75*c.get('zoom', 1)); r = math.radians(c.get('rot', 0)); s.cr, s.sr = math.cos(r), math.sin(r); s.px, s.py = c.get('pan', 0), c.get('tilt', 0)
    def proy(s, x, y, z=0.):
        """mundo (x derecha, y fondo, z altura) -> pantalla, px por metro, distancia"""
        v = np.array([x, y, z])-s.o; X, Y, D = v@s.R-s.T[0], v@s.U-s.T[1], v@s.F-s.T[2]
        if D < .6: return None
        a, b = X*s.k/D-s.px, -Y*s.k/D+s.py; return W/2+a*s.cr-b*s.sr, H/2+a*s.sr+b*s.cr, s.k/D, D
    def mapa(s):
        ax, ay = s.gx-W/2, s.gy-H/2; a = ax*s.cr+ay*s.sr+s.px; b = -ax*s.sr+ay*s.cr-s.py; ux, uy = a/s.k, -b/s.k; T = s.T; f = s.f; cx, cy = PW/2, PH/2
        P = lambda e: ((cx+(ux*e+T[0])/(e+T[2])*f)/2-.25, (cy-(uy*e+T[1])/(e+T[2])*f)/2-.25)
        Z = lambda x, y: cv2.remap(s.zq, x, y, cv2.INTER_NEAREST, borderMode=cv2.BORDER_REPLICATE)
        s.nod = None
        if max(map(abs, T)) < 1e-4: x, y = P(np.full_like(ux, 30.)); e = Z(x, y)
        else:
            th = .88 if s.n in AIRE else .60                 # recorre el rayo de cerca a lejos y se detiene en la primera superficie: nada se derrite
            E = np.geomspace(.9, 158, 64 if s.n in AIRE else 46).astype(f32); hi = np.full_like(ux, 158.); lo = np.full_like(ux, 150.); ok = np.zeros(ux.shape, bool); fb = np.zeros(ux.shape, bool); fh = hi.copy(); pv = .5
            for q in E:
                q = float(q); x, y = P(q); z = Z(x, y); g = q+T[2]; b_ = z <= g; h = b_ & (z >= g*th) & ~ok; hi[h] = q; lo[h] = pv; ok |= h; r = b_ & ~fb; fh[r] = q; fb |= r; pv = q                     # si el rayo pasa POR DETRÁS de algo fino, sigue de largo (no deja estelas)
                if ok.all(): break
            r = ~ok & fb; s.nod = r & (s.gy < s.hor()-6) if s.n in AIRE else None; hi[r] = fh[r]; lo[r] = fh[r]*.9
            for _ in range(5): m = (lo+hi)*.5; x, y = P(m); z = Z(x, y); g = m+T[2]; h = (z <= g) & (z >= g*th); hi = np.where(h, m, hi); lo = np.where(h, lo, m)
            e = hi
        s.dq = np.maximum(e, .3).astype(f32); em = cv2.medianBlur(s.dq, 5); s.dq = em; x, y = P(em); return cv2.resize(cv2.merge([x*2+.5, y*2+.5]).astype(f32), (W, H), interpolation=cv2.INTER_LINEAR)
    def fondo(s, t, fk=1., fe=1.):
        L = s.l; M = s.mapa(); m = lambda im, i=cv2.INTER_LINEAR: cv2.remap(im, M, None, i, borderMode=cv2.BORDER_REPLICATE)
        im = m(s.base); p = m(s.pack); k, e, sk, fz = cv2.split(p); q = lambda a: cv2.resize(a, (W//Q, H//Q), interpolation=cv2.INTER_AREA); s.skq = q(sk); s.fzq = q(fz)
        # cielo con sol/luna y nubes, a 1/4 (es suave) + disco nítido
        sx, sy = s.sol(); X, Y = (s.gx-sx)/(W*s.c.get('zoom', 1)), (s.gy-sy)/(W*s.c.get('zoom', 1)); r = np.sqrt(X*X+Y*Y); n = _t(s.n1, t*14+s.px*.4, t*2-s.py*.4, 1.5, 1.1)*.6+_t(s.n2, -t*22+s.px*.6, 0, 1.2, .8)*.4; n = np.clip(n*2.1-.62, 0, 1)
        g = (np.exp(-r*3.4)*.42+np.exp(-(r*r)/.018)*.55)*L['ksol']*fk; hy = np.clip((s.gy-sy)/H+.5, 0, 1.2); S = L['cielo']*(1-.55*hy)[..., None]+L['horiz']*np.exp(-((s.gy-s.hor())/(H*.20))**2)[..., None]*.8+L['sol']*(g*(.72+.5*n))[..., None]+L['nube']*(n*(.35+1.3*np.exp(-r*2.2)))[..., None]
        s.atm = S.astype(f32); SS = cv2.resize(s.atm, (W, H), interpolation=cv2.INTER_LINEAR)
        im += k[..., None]*(L['key']*fk); im += e[..., None]*(L['emis']*fe); mk = np.clip(sk+fz, 0, 1)[..., None]; im = im*(1-sk[..., None])+SS*mk
        if s.nod is not None and s.nod.any(): nd = cv2.resize(cv2.GaussianBlur(cv2.dilate(s.nod.astype(f32), np.ones((3, 3))), (0, 0), .8), (W, H), interpolation=cv2.INTER_LINEAR)[..., None]; im = im*(1-nd)+SS*nd
        if L['disco'] > 0:
            R = L['disco']*W*s.c.get('zoom', 1); x0, x1, y0, y1 = int(max(0, sx-R-3)), int(min(W, sx+R+3)), int(max(0, sy-R-3)), int(min(H, sy+R+3))
            if x1 > x0 and y1 > y0: yy, xx = np.mgrid[y0:y1, x0:x1].astype(f32); d = np.clip(R-np.hypot(xx-sx, yy-sy)+.5, 0, 1)*sk[y0:y1, x0:x1]; tx = .80+.35*_t(s.n2, 0, 0, .5, .5, (y1-y0, x1-x0)); im[y0:y1, x0:x1] = im[y0:y1, x0:x1]*(1-d[..., None])+(L['sol']*.95)*(d*tx)[..., None]
        return im
    def sol(s): a, b = (s.l['px']-.5)*PW*.75*s.c.get('zoom', 1)-s.px, (s.l['py']-.5)*PH*.75*s.c.get('zoom', 1)+s.py; return W/2+a*s.cr-b*s.sr, H/2+a*s.sr+b*s.cr
    def hor(s): v = np.array([0, 1., 0]); return H/2-(v@s.U)/(v@s.F)*s.k+s.py
    def niebla(s, im, t, k=1.0, zmin=0.):
        """niebla viva según la profundidad: baja y con remolinos"""
        L = s.l; n = _t(s.n1, t*34, t*3, .9, .55)*.62+_t(s.n2, -t*52, 7, .7, .40)*.5; low = np.exp(-np.abs(s.gy-s.hor()-30)/(H*.13)); a = np.clip(n*1.9-.62, 0, 1)*np.clip((s.dq-6-zmin)/30, 0, 1)*(.30+.9*low)*L['vapor']*k*(1-.6*s.skq); a = np.clip(a, 0, .85)
        A = cv2.resize(a.astype(f32), (W, H), interpolation=cv2.INTER_LINEAR)[..., None]; C = cv2.resize((s.atm*.75+L['horiz']*.35).astype(f32), (W, H), interpolation=cv2.INTER_LINEAR); im *= 1-A; im += C*A
@lru_cache(None)
def _n(k): return fbm(1024, 2048, (4, 7, 11)[k % 3], 7, k)
def _t(n, x, y, sx, sy, hw=None):
    h, w = hw or (H//Q, W//Q); M = f32([[sx*Q*.9, 0, x % 2048], [0, sy*Q*.9, y % 1024]]); return cv2.warpAffine(n, M, (w, h), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_WRAP)
def Luz(sol='#ffd9a0', cielo='#0a1230', horiz='#c06a3a', lado='#ffb070', luna='#5a7ae0', nube=None, emis='#ff9a40', pos=(.5, .40), ksol=1.0, disco=0., nz=10, nd=46, vapor=1.0, ck=.85, cl=.55, cm=.42, ch=.42, cc=.5, ce=2.2, amb=.004, rim=None, rim2=None, rk=1.3):
    s = rgb(sol); return dict(sol=s, key=s*ck, lado=rgb(lado, cl), luna=rgb(luna, cm), cielo=rgb(cielo, cc), horiz=rgb(horiz, ch), nube=rgb(nube or horiz, .30), emis=rgb(emis, ce), amb=rgb(luna, amb), px=pos[0], py=pos[1], ksol=ksol, disco=disco, nz=nz, nd=nd, vapor=vapor, rim=rgb(rim or sol, rk), rim2=rgb(rim2 or luna, rk*.75), fill=rgb(luna, .10))

# ---------- piezas ----------
PPM, SUE = 900/2.62, (1.22+1.31)*900/2.62
class Pieza:                                                 # secuencia o imagen reiluminable (R der, G izq, B frente, A)
    def __init__(s, n):
        d = KIT+'/piezas/'+n; F = sorted(glob.glob(d+'_[0-9][0-9].webp')) or [d+'.webp']; s.im = [cv2.imread(f, -1) for f in F]; m = json.load(open(d+'.json')); s.off = m['off']; s.box = m['box']; s.ppm = m['ppm']; s.org = m['org']; s.n = len(s.im); s.c = {}
        if n == 'hierba': s.im = [np.dstack([a[..., :3], (a[..., 3]*np.clip((len(a)-1-np.arange(len(a)))/(len(a)*.30), 0, 1)[:, None]**.8).astype(np.uint8)]) for a in s.im]
    def get(s, i, L, tint):
        k = (i, tint, float(L['fill'].sum()), float(L['rim'].sum()), float(L['rim2'].sum()))
        if k not in s.c:
            a = s.im[i].astype(f32)/255; al = a[..., 3:]; q = a[..., :3]**2; c = q[..., 2:3]*L['rim']+q[..., 1:2]*L['rim2']+q[..., 0:1]*L['fill']
            if len(s.c) > 40: s.c.clear()
            s.c[k] = np.dstack([c*al, al]).astype(f32)
        return s.c[k]
@lru_cache(None)
def pieza(n): return Pieza(n)
PROF, BORR = [None], [0.]                                   # mapa de distancias vivo / desenfoque del objeto que se pinta
@lru_cache(None)
def _disco(r): R = int(math.ceil(r)); y, x = np.mgrid[-R:R+1, -R:R+1]; k = np.clip(r+.5-np.hypot(x, y), 0, 1).astype(f32); return k/k.sum()
def desenfoca(im, dz, Df, ap):
    """lente de cine: lo que está lejos del foco se vuelve suave, con círculos de luz"""
    c = np.clip(ap*np.abs(1/np.maximum(dz, .5)-1/Df), 0, 34); c = cv2.GaussianBlur(cv2.dilate(c.astype(f32), np.ones((3, 3))), (0, 0), 2.0)
    if c.max() < 1.6: return
    # todo el desenfoque se arma a media resolución y solo se mezcla con lo nítido donde hace falta (rápido y sin perder detalle)
    h = cv2.resize(im, (W//2, H//2), interpolation=cv2.INTER_AREA); C = cv2.resize(c, (W//2, H//2), interpolation=cv2.INTER_LINEAR); o = cv2.filter2D(h, -1, _disco(2.5))
    if c.max() > 5:
        q = cv2.resize(h, (W//Q, H//Q), interpolation=cv2.INTER_AREA); up = lambda x: cv2.resize(x, (W//2, H//2), interpolation=cv2.INTER_LINEAR); u1 = np.clip((C-5)/9, 0, 1); o = cv2.blendLinear(up(cv2.filter2D(q, -1, _disco(3.5))), o, u1, 1-u1)
        if c.max() > 14: u2 = np.clip((C-14)/18, 0, 1); o = cv2.blendLinear(up(cv2.filter2D(q, -1, _disco(8.))), o, u2, 1-u2)
    u = np.clip(cv2.resize(c, (W, H), interpolation=cv2.INTER_LINEAR)/5, 0, 1); im[:] = cv2.blendLinear(cv2.resize(o, (W, H), interpolation=cv2.INTER_LINEAR), im, u, 1-u)
def _ponb(im, spr, M, o, fog, ff, b):
    g = 4 if b > 7 else 2; h, w = spr.shape[:2]; c = M@np.array([[0, w, 0, w], [0, 0, h, h], [1, 1, 1, 1]], float); m = int(b)+g*2; x0, y0, x1, y1 = [int(v)//g for v in (max(0, c[0].min()-m), max(0, c[1].min()-m), min(W, c[0].max()+m)+g-1, min(H, c[1].max()+m)+g-1)]; p = int(b/g)+2
    if x1 <= x0 or y1 <= y0: return
    q = M.copy()/g; q[:, 2] += .5/g-.5; q[0, 2] -= x0-p; q[1, 2] -= y0-p; e = math.hypot(M[0, 0], M[1, 0])/g
    if e < .6: spr = cv2.resize(spr, None, fx=max(e, .1), fy=max(e, .1), interpolation=cv2.INTER_AREA); q = q@np.diag([1/max(e, .1), 1/max(e, .1), 1])
    s = cv2.filter2D(cv2.warpAffine(spr, q, (x1-x0+2*p, y1-y0+2*p), flags=cv2.INTER_LINEAR), -1, _disco(b/g))[p:-p, p:-p]; X0, Y0 = x0*g, y0*g; X1, Y1 = min(W, x1*g), min(H, y1*g); s = cv2.resize(s, None, fx=g, fy=g, interpolation=cv2.INTER_LINEAR)[:Y1-Y0, :X1-X0]*o; a = s[..., 3:]; k = s[..., :3]
    if ff > 0: k = k*(1-ff)+fog[Y0:Y1, X0:X1]*(ff*a)
    r = im[Y0:Y1, X0:X1]; r *= 1-a; r += k
    if FRENTE[0] is not None: FRENTE[0][Y0:Y1, X0:X1] *= 1-a[..., 0]
def poner(im, spr, M, o=1., fog=None, ff=0., ocl=None, D=0., add=False, pie=None):
    if BORR[0] > 2.2 and not add: return _ponb(im, spr, M, o, fog, ff, BORR[0])
    h, w = spr.shape[:2]; c = M@np.array([[0, w, 0, w], [0, 0, h, h], [1, 1, 1, 1]], float); x0, y0, x1, y1 = max(0, int(c[0].min())-1), max(0, int(c[1].min())-1), min(W, int(c[0].max())+2), min(H, int(c[1].max())+2)
    if x1 <= x0 or y1 <= y0: return
    q = M.copy(); q[0, 2] -= x0; q[1, 2] -= y0; s = cv2.warpAffine(spr, q, (x1-x0, y1-y0), flags=cv2.INTER_LINEAR); a = s[..., 3:]*o
    if ocl is not None:
        qx0, qy0, qx1, qy1 = x0//Q, y0//Q, min(W//Q, x1//Q+2), min(H//Q, y1//Q+2); m = np.clip((ocl[qy0:qy1, qx0:qx1]-D)/(.05*D+.2)+1.6, 0, 1)
        if m.min() < 1: m = cv2.resize(m.astype(f32), ((qx1-qx0)*Q, (qy1-qy0)*Q))[y0-qy0*Q:y1-qy0*Q, x0-qx0*Q:x1-qx0*Q, None]; a = a*m; s = s*m
    c = s[..., :3]*o; r = im[y0:y1, x0:x1]
    if add: r += c; return
    if ff > 0: c = c*(1-ff)+fog[y0:y1, x0:x1]*(ff*a)
    r *= 1-a; r += c
    if PROF[0] is not None and D > 0: ya, xa = -y0 % Q, -x0 % Q; b = a[ya::Q, xa::Q, 0]; z = PROF[0][(y0+ya)//Q:, (x0+xa)//Q:][:b.shape[0], :b.shape[1]]; b = b[:z.shape[0], :z.shape[1]]; z[b > .5] = D
    if FRENTE[0] is not None: FRENTE[0][y0:y1, x0:x1] *= 1-a[..., 0]
FRENTE = [None]                                            # silueta de lo que queda delante de la palabra gigante
class A:
    """actor: pieza en el mundo. y crece hacia el fondo. camino=[(t,x,y)], partes=[(t,nombre,vel)] encadena acciones"""
    def __init__(s, n, x=0, y=0, z=0, e=1., mira=1, vel=24, t0=0, fijo=None, camino=None, partes=None, op=None, luz=None, loop=None, rim=None, giro=0, ref=True, sube=None, brillo=0, esc=None, bate=0, gira=None, veloz=2.6, abre=0, hunde=None, lum=None):
        s.hunde = hunde; s.lum = lum; s.__dict__.update(n=n, x=x, y=y, z=z, e=e, mira=mira, vel=vel, t0=t0, fijo=fijo, camino=camino, partes=partes, op=op, loop=loop, rim=rim, giro=giro, ref=ref, sube=sube, brillo=brillo, esc=esc, bate=bate, gira=gira, veloz=veloz, abre=abre)
    def pinta(s, im, mu, t, fogim):
        n, v, tt = s.n, s.vel, t-s.t0
        if s.partes:
            for (ta, nm, ve) in s.partes:
                if t >= ta: n, v, tt = nm, ve, t-ta
        P = pieza(n); lp = s.loop if s.loop is not None else any(q in n for q in ('caminar', 'correr', 'marcha', 'quiet', 'firme', 'guardia', 'huye', 'ora', 'sentado', 'loop')); i = s.fijo if s.fijo is not None else (int(tt*v) % P.n if lp else int(clamp(tt*v, 0, P.n-1))); i = int(clamp(i, 0, P.n-1))
        x, y = (kf(s.camino, t) if s.camino else (s.x, s.y)); z = s.z+(kf(s.sube, t)[0] if s.sube else 0); ox, oz = P.off[i]; e = s.e*(kf(s.esc, t)[0] if s.esc else 1); q = mu.proy(x+ox*s.mira*e, y, z+oz*e)
        if not q: return
        sx, sy, k, D = q; sc = k*e/P.ppm; o = kf(s.op, t)[0] if s.op else 1.
        if o <= 0 or sc > 6: return
        L = mu.l if not s.rim else {**mu.l, 'rim': rgb(s.rim, 1.5), 'rim2': rgb(s.rim, .8)}; L = L if not s.lum else {**L, 'fill': rgb(s.lum[0], s.lum[1])}; spr = P.get(i, L, s.rim); bx, by = P.box[i]
        if s.hunde:                                          # se echa en el suelo: baja y las patas quedan bajo el cuerpo
            hh = kf(s.hunde, t)[0]; z -= hh; sy += hh*k*1.0; fila = int(P.org[1]-by-hh*P.ppm/e)
            if hh > 0: spr = spr.copy(); spr[max(0, fila):] = 0
        g = math.radians(s.giro+(kf(s.gira, t)[0] if s.gira else 0)+s.mira*s.abre+s.mira*s.bate*(math.sin(t*s.veloz)+.25*math.sin(t*s.veloz*2+1)))+math.atan2(mu.sr, mu.cr); cg, sg = math.cos(g), math.sin(g)
        def mat(fy=1): B = np.array([[cg, -sg], [sg, cg]])@np.diag([s.mira*sc, fy*sc]); org = np.array([P.org[0]-bx, P.org[1]-by]); return np.hstack([B, (np.array([sx, sy])-B@org)[:, None]])
        fx_, fy_ = int(clamp(sx, 0, W-1))//Q, int(clamp(sy-4, 0, H-1))//Q; Dz = min(D, float(mu.dq[fy_, fx_])) if 0 <= sx < W and 0 <= sy < H and z < .3 else D
        ff = float(1-math.exp(-max(0, D-mu.l['nz'])/mu.l['nd'])); near = clamp((D-.8)/1.0); o *= near
        br = BRILLA.get(mu.n, 0)
        if z < .05 and s.ref and br and not s.gira: poner(im, spr, mat(-1), o*br, fogim, ff)
        if z < .05: w2 = .42*k*e; sombra(im, sx, sy, w2, w2*.20, .55*o*(1-ff))
        if s.brillo: halo(im, sx, sy-.95*k*e, 1.15*k*e*(1+.03*math.sin(t*9)), mu.l['rim'], s.brillo*o)
        poner(im, spr, mat(), o, fogim, ff, None if D < 7 and z < .3 else mu.dq, Dz)
class Cerca:
    """plano cercano: busto, mano, arco, reja, rama... puesto en el CUADRO. x,y = centro/base (0..1), h = alto (1 = pantalla), d = metros al lente (decide desenfoque y paralaje)
    sigue = cuánto acompaña a la cámara (1 = pegado). va=[(t,dx,dy,escala)]. ojos=(color,[(u,v)..],radio)"""
    def __init__(s, n, x=.5, y=1.02, h=.8, mira=1, d=1.5, vel=6, t0=0, sigue=.93, osc=1., va=None, op=None, rim=None, giro=0, ojos=None, fijo=None, brillo=0, meneo=1., lum=None): s.lum = lum; s.__dict__.update(n=n, x=x, y=y, h=h, mira=mira, d=d, vel=vel, t0=t0, sigue=sigue, osc=osc, va=va, op=op, rim=rim, giro=giro, ojos=ojos, fijo=fijo, brillo=brillo, meneo=meneo)
    def pinta(s, im, mu, t, fogim, Df=None, ap=0):
        P = pieza(s.n); tt = t-s.t0; o = kf(s.op, t)[0] if s.op else 1.
        if o <= 0: return
        i = s.fijo if s.fijo is not None else int(clamp(tt*s.vel, 0, P.n-1)) if s.n.endswith('_mira') else int(tt*s.vel) % P.n if P.n > 1 else 0; c, c0 = mu.c, mu.c0; g = 1-s.sigue; dx, dy, k = kf(s.va, t) if s.va else (0, 0, 1); d = max(.3, s.d-(c['z']-c0['z'])*g); e = s.d/d*k*c['zoom']/c0['zoom']
        X = W/2+(s.x+dx-.5)*W*e/k-(c['x']-c0['x'])*g*mu.k/d-(c['pan']-c0['pan'])*1.15; Y = H/2+(s.y+dy-.5)*H*e/k+(c['y']-c0['y'])*g*mu.k/d+(c['tilt']-c0['tilt'])*1.15; X += s.meneo*4*math.sin(t*1.1+s.x*9); Y += s.meneo*5*math.sin(t*1.5+s.y*7)
        sc = s.h*H*e/P.org[1]; L = mu.l if not s.rim else {**mu.l, 'rim': rgb(s.rim, 1.5), 'rim2': rgb(s.rim, .7)}; L = L if not s.lum else {**L, 'fill': rgb(s.lum[0], s.lum[1])}; spr = P.get(i, L, s.rim); spr = spr if s.osc == 1 else spr*f32([s.osc]*3+[1]); bx, by = P.box[i]; a = math.radians(s.giro+s.meneo*.35*math.sin(t*.9+s.x*5))+math.atan2(mu.sr, mu.cr); B = np.array([[math.cos(a), -math.sin(a)], [math.sin(a), math.cos(a)]])@np.diag([s.mira*sc, sc]); M = np.hstack([B, (np.array([X, Y])-B@np.array([P.org[0]-bx, P.org[1]-by]))[:, None]])
        b = min(40, ap*abs(1/d-1/Df)) if Df else 0
        if s.brillo: halo(im, X, Y-s.h*H*e*.55, s.h*H*e*.55, mu.l['rim'], s.brillo*o)
        BORR[0] = b; poner(im, spr, M, o, None, 0); BORR[0] = 0
        if s.ojos:
            col, pts, R = s.ojos; q = rgb(col, 2.4)
            for u, v in pts: ex, ey = M@np.array([u*P.org[0]*2-bx, v*P.org[1]-by, 1]); R_ = R*sc*P.org[1]+b; halo(im, ex, ey, R_, q, o); halo(im, ex, ey, R_*5, q, .20*o); halo(im, ex, ey, R_*.4, np.ones(3, f32), 1.6*o)
def kf(K, t):
    """[(t, v...)] -> valores suavizados"""
    if t <= K[0][0]: return K[0][1:]
    for a, b in zip(K, K[1:]):
        if t <= b[0]: u = ease((t-a[0])/(b[0]-a[0])); return tuple(p+(q-p)*u for p, q in zip(a[1:], b[1:]))
    return K[-1][1:]
def lin(K, t):
    if t <= K[0][0]: return K[0][1:]
    for a, b in zip(K, K[1:]):
        if t <= b[0]: u = (t-a[0])/(b[0]-a[0]); return tuple(p+(q-p)*u for p, q in zip(a[1:], b[1:]))
    return K[-1][1:]
@lru_cache(None)
def _gs(n=128): e = np.linspace(-1, 1, n, dtype=f32); r = np.sqrt(e[:, None]**2+e[None]**2); return np.clip(np.exp(-r*r*4.2)-np.exp(-4.2), 0, 1)
def _blob(im, x, y, rx, ry, fn):
    x0, y0, x1, y1 = int(max(0, x-rx)), int(max(0, y-ry)), int(min(W, x+rx)), int(min(H, y+ry))
    if x1-x0 < 2 or y1-y0 < 2: return
    g = _gs(); M = f32([[g.shape[1]/(2*rx), 0, (x0-x+rx)*g.shape[1]/(2*rx)], [0, g.shape[0]/(2*ry), (y0-y+ry)*g.shape[0]/(2*ry)]]); b = cv2.warpAffine(g, M, (x1-x0, y1-y0), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP)[..., None]; fn(im[y0:y1, x0:x1], b)
def halo(im, x, y, r, c, k=1., ry=None): _blob(im, x, y, r, ry or r, lambda q, b: np.add(q, b*(c*k), out=q))
def sombra(im, x, y, rx, ry, k): _blob(im, x, y, rx*1.6, ry*1.6, lambda q, b: np.multiply(q, 1-b*k, out=q))

# ---------- efectos ----------
@lru_cache(None)
def _llama(N=40, h=256, w=160):
    """libro de cuadros de fuego: ruido que sube y se retuerce, en bucle"""
    n = fbm(512, 512, 5, 6, 21); m = fbm(512, 512, 3, 4, 22); y, x = np.mgrid[0:h, 0:w].astype(f32); u = (x/w-.5)*2; v = 1-y/h; out = []
    for i in range(N):
        def smp(q): d = q*512; mm = cv2.remap(m, (x*1.4+40) % 512, (y*1.3+d) % 512, cv2.INTER_LINEAR); return cv2.remap(n, (x*2.2+mm*70) % 512, (y*1.5+d*2+mm*50) % 512, cv2.INTER_LINEAR)
        q = i/N; a = smp(q)*(1-q)+smp(q+1)*q if False else smp(q); wd = (.62-.50*v**.9)*np.clip(v*9, .55, 1); c = 1-(np.abs(u+(a-.5)*.9*v)/np.maximum(wd, .02))**1.7; out.append(np.clip(c*1.15-v*1.25+a*1.35*(.35+v)-.18, 0, 1).astype(f32)*np.clip((1-v)*6, 0, 1))
    return out
RAMPA = np.array([rgb('#ff2a00', .0), rgb('#c01800', .55), rgb('#ff5a0a', 1.5), rgb('#ffb040', 2.6), rgb('#fff0c0', 3.6)], f32)
@lru_cache(None)
def _fuego(i, col=None):
    a = _llama()[i]; v = a*4*.999; k = v.astype(int); u = (v-k)[..., None]; R = RAMPA if not col else np.array([rgb(col, q) for q in (0, .4, 1.2, 2.4, 3.6)], f32)+np.array([[0]*3]*4+[[.8]*3], f32); return np.dstack([R[k]*(1-u)+R[k+1]*u, a]).astype(f32)
class Fuego:
    def __init__(s, x, y, z=0, e=1., k=1., col=None, luz=1., op=None, camino=None, giro=0): s.camino = camino; s.giro = giro; s.__dict__.update(x=x, y=y, z=z, e=e, k=k, col=col, luz=luz, op=op)
    def pinta(s, im, mu, t, fogim):
        q = mu.proy(*(kf(s.camino, t) if s.camino else (s.x, s.y)), s.z)
        if not q: return
        x, y, k, D = q; o = s.k*(kf(s.op, t)[0] if s.op else 1)
        if o <= 0: return
        h = 1.6*s.e*k/256; ph = rnd(s.x*3+s.y)*40; f = .86+.10*math.sin(t*17+ph)+.07*math.sin(t*29+ph*2); c = rgb(s.col or '#ff8a30')
        for j in range(2): i = int(t*26+ph+j*19) % 40; M = np.array([[h*(1-.25*j)*(1 if j else -1), 0, x-(80*h*(1-.25*j)*(1 if j else -1))], [0, h*(1-.22*j), y-250*h*(1-.22*j)]]); M = M if not s.giro else cv2.getRotationMatrix2D((x, y), -s.giro, 1)@np.vstack([M, [0, 0, 1]]); poner(im, _fuego(i, s.col), M, o*.85, None, 0, mu.dq, D, add=True)
        halo(im, x, y-.5*s.e*k, 2.6*s.e*k*f, c, .55*o*s.luz*f); halo(im, x, y, 3.4*s.e*k, c, .30*o*s.luz*f, .8*s.e*k)
class Brasas:                                                # chispas, ceniza, nieve, polvo, plumas de luz: partículas en 3D
    def __init__(s, n=140, col='#ffa040', sube=1.2, cae=0., viento=.5, tam=.018, k=1.6, caja=(6, -11, 22, 9), brilla=True, t0=None, seed=1, vida=None): s.__dict__.update(n=n, col=rgb(col, k), v=sube-cae, w=viento, tam=tam, c=caja, br=brilla, t0=t0, seed=seed)
    def pinta(s, im, mu, t, fogim):
        ax, y0, y1, hz = s.c; o = 1 if s.t0 is None else clamp((t-s.t0)*2)
        if o <= 0: return
        for i in range(s.n):
            a, b, c, d, e = (rnd(i*7.13+j*3.7+s.seed*11) for j in range(5)); z = ((c*hz+t*s.v*(.5+d)) % hz); x = (a-.5)*2*ax+math.sin(t*(.7+e)+i)*.35*abs(s.w)+((t*s.w*(.4+d)) % (2*ax)); x = (x+ax) % (2*ax)-ax+getattr(s, 'dx', 0); q = mu.proy(x, y0+b*(y1-y0), z)
            if not q: continue
            X, Y, k, D = q; r = max(1.1, s.tam*(.5+e)*k); 
            if D < 3: r = min(r*1.3, 26)
            if not (r < X < W-r and r < Y < H-r): continue
            fl = (.35+.65*math.sin(t*(3+6*d)+i)**2) if s.br else .8; g = o*fl*clamp(1.2-D/45, .15, 1)*(1 if r < 7 else .16); halo(im, X, Y, r*2.6, s.col, g)
class Lluvia:
    def __init__(s, n=260, col='#a8c4ff', k=.30, vel=17): s.__dict__.update(n=n, col=rgb(col, k), vel=vel)
    def pinta(s, im, mu, t, fogim):
        g = np.zeros((H//2, W//2), f32)
        for i in range(s.n): a, b, c = rnd(i*3.1), rnd(i*5.7+1), rnd(i*9.3+2); z = .4+c; y = ((b*1300+t*s.vel*70*z) % 1300)-160; x = a*760-110-y*.10; L = 26+60*z; cv2.line(g, (int(x), int(y)), (int(x-L*.10), int(y+L)), .16+.42*c, 1, cv2.LINE_AA)
        im += cv2.resize(g, (W, H))[..., None]*s.col
class Rayo:
    def __init__(s, t, x=.3, y0=0., y1=.55, seed=1, col='#cfe0ff', k=4.): s.__dict__.update(t=t, x=x, y0=y0, y1=y1, seed=seed, col=rgb(col, k))
    def pinta(s, im, mu, t, fogim):
        d = t-s.t
        if not 0 <= d < .42: return
        f = math.exp(-d*9)*(1 if int(d*30) % 3 else .45); r = np.random.default_rng(s.seed); g = np.zeros((H//2, W//2), f32)
        def rama(x, y, y1, w, dep):
            while y < y1:
                nx, ny = x+r.normal(0, 17), y+r.uniform(12, 32); cv2.line(g, (int(x), int(y)), (int(nx), int(ny)), 1., w, cv2.LINE_AA)
                if dep and r.random() < .17: rama(nx, ny, min(y1, ny+r.uniform(60, 240)), 1, dep-1)
                x, y = nx, ny
        rama(s.x*W/2, s.y0*H/2, s.y1*H/2, 3, 2); b = cv2.GaussianBlur(g, (0, 0), 9)*1.6+cv2.GaussianBlur(g, (0, 0), 34)*2.2; im *= 1+1.1*f; im += cv2.resize(g+b, (W, H))[..., None]*(s.col*f)
class Onda:                                                  # onda expansiva / polvo de un golpe en el suelo
    def __init__(s, t, x, y, z=.05, r=4., col='#ffd9a0', k=1.2, dur=.7, polvo=1.): s.__dict__.update(t=t, x=x, y=y, z=z, r=r, col=rgb(col, k), dur=dur, polvo=polvo)
    def pinta(s, im, mu, t, fogim):
        u = (t-s.t)/s.dur; q = mu.proy(s.x, s.y, s.z)
        if not 0 <= u < 2.2 or not q: return
        x, y, k, D = q
        if u < 1: e = 1-(1-u)**3; g = np.zeros((H//2, W//2), f32); R = e*s.r*k/2; cv2.ellipse(g, (int(x/2), int(y/2)), (int(R)+1, int(R*.22)+1), 0, 0, 360, 1., max(2, int(22*(1-u)*k/200)), cv2.LINE_AA); g = cv2.GaussianBlur(g, (0, 0), 7+16*u)*(.55+.9*_t(_n(2), t*90, u*200, 2.2, 1.2, (H//2, W//2))); im += cv2.resize(g, (W, H))[..., None]*(s.col*.42*(1-u)**1.4)
        for i in range(int(34*s.polvo)): a = rnd(i*3.3)*6.283; v = .4+rnd(i*7.7); e = 1-math.exp(-u*2.2*v); h = rnd(i*5.1); X = x+math.cos(a)*e*s.r*.75*k; Y = y-(h*.9*e+.10)*k*s.r*.22+math.sin(a)*e*s.r*.13*k; halo(im, X, Y, (.18+.5*e)*k*(.6+h), s.col, .13*max(0, 1-u/2.2)**2*min(1.3, s.polvo)*min(1, s.r/6))
class Destello:
    def __init__(s, t, col='#ffffff', k=1.2, dur=.35): s.__dict__.update(t=t, col=rgb(col, k), dur=dur)
    def pinta(s, im, mu, t, fogim):
        u = (t-s.t)/s.dur
        if 0 <= u < 1: im += s.col*(1-u)**2.2
class Chispazo:                                              # choque de espadas
    def __init__(s, t, x, y, z=1.3, col='#ffc060', k=3., n=46): s.__dict__.update(t=t, x=x, y=y, z=z, col=rgb(col, k), n=n)
    def pinta(s, im, mu, t, fogim):
        d = t-s.t; q = mu.proy(s.x, s.y, s.z)
        if not 0 <= d < .6 or not q: return
        x, y, k, D = q; halo(im, x, y, (1.3-1.0*d)*k, s.col, .42*math.exp(-d*16)); halo(im, x, y, .30*k, np.ones(3, f32), 1.6*math.exp(-d*22)); g = np.zeros((H//2, W//2), f32)
        for i in range(s.n): a = rnd(i*2.7)*6.283; v = (1.2+4.2*rnd(i*4.9))*k; p = lambda u: (x+math.cos(a)*v*u*(1-u*.7), y+math.sin(a)*v*u*(1-u*.7)+3.2*k*u*u); b, c = p(d), p(max(0, d-.035)); cv2.line(g, (int(b[0]/2), int(b[1]/2)), (int(c[0]/2), int(c[1]/2)), max(0, 1-d/.55)*min(1, .25+d*9), 1, cv2.LINE_AA)
        im += cv2.resize(g+cv2.GaussianBlur(g, (0, 0), 4)*1.1, (W, H))[..., None]*s.col
class Haz:                                                   # columna de luz desde arriba
    def __init__(s, x, y, ancho=1.2, col=None, k=.8, op=None, alto=16): s.__dict__.update(x=x, y=y, a=ancho, col=col, k=k, op=op, alto=alto)
    def pinta(s, im, mu, t, fogim):
        q, p = mu.proy(s.x, s.y, 0), mu.proy(s.x, s.y, s.alto); o = s.k*(kf(s.op, t)[0] if s.op else 1)
        if not q or not p or o <= 0: return
        c = rgb(s.col) if s.col else mu.l['sol']; Y = mu.gy; u = np.clip((Y-p[1])/(q[1]-p[1]+1e-3), 0, 1.0); cx = p[0]+(q[0]-p[0])*u; w = s.a*(p[2]*.55*(1-u)+q[2]*u); g = np.exp(-np.abs((mu.gx-cx)/np.maximum(w, 1))**2.6)*np.clip((q[1]+.10*q[2]*s.a-Y)/max(4., .30*q[2]*s.a), 0, 1)*(.35+.65*u); n = _t(mu.n2, t*8, -t*20, 1.6, .25); g = g*(.6+.7*n)*o; im += cv2.resize(g.astype(f32), (W, H))[..., None]*c; halo(im, q[0], q[1], s.a*2.1*q[2], c, .55*o, s.a*.5*q[2])
class Orbe:                                                  # luz que flota: estrella, alma, aliento, lámpara
    def __init__(s, x=0, y=0, z=1.5, r=.6, col='#ffe0a0', k=2., camino=None, op=None, late=0, nucleo=1.): s.nu = nucleo; s.__dict__.update(x=x, y=y, z=z, r=r, col=rgb(col, k), camino=camino, op=op, late=late)
    def pinta(s, im, mu, t, fogim):
        x, y, z = kf(s.camino, t) if s.camino else (s.x, s.y, s.z); q = mu.proy(x, y, z); o = kf(s.op, t)[0] if s.op else 1
        if not q or o <= 0: return
        X, Y, k, D = q; p = 1+s.late*math.sin(t*6.283*1.2)**8+.03*math.sin(t*13); halo(im, X, Y, s.r*k*p, s.col, o); halo(im, X, Y, s.r*k*4.5*p, s.col, .22*o); (halo(im, X, Y, s.r*.32*k, np.ones(3, f32), 2.5*o*s.nu) if s.nu else None)
def alado(n, x, y, e=1., z=0, ala=None, bate=7, rim=None, brillo=0, sep=.06, alto=1.34, veloz=2.2, abre=0, **k):
    """cualquier silueta con alas de plumas que baten"""
    a = ala or e; w = dict(rim=rim, bate=bate, veloz=veloz, abre=abre, ref=False, **{q: k[q] for q in ('camino', 'op', 'sube') if q in k}); c = lambda m: A('ala', x+m*sep*e, y+.12, z+alto*e, a*.62, m, **({**w, 'camino': [(t, X+m*sep*e, Y+.12) for t, X, Y in w['camino']]} if 'camino' in w else w)); return [c(1), c(-1), A(n, x, y, z, e, rim=rim, brillo=brillo, **k)]
class Marco:                                                 # puerta con luz cálida adentro y sangre que se pinta en el marco
    def __init__(s, x, y, e=1., sangre=1., luz='#ff9a3a', k=1.5, pinta=None): s.__dict__.update(x=x, y=y, e=e, sg=sangre, luz=rgb(luz, k), pt=pinta); s.a = A('puerta', x, y, e=e)
    def pinta(s, im, mu, t, fogim):
        q = mu.proy(s.x, s.y, 0)
        if not q: return
        X, Y, k, D = q; k *= s.e; f = 1+.05*math.sin(t*11)+.03*math.sin(t*23); x0, x1, y0, y1 = [int(v) for v in (X-.74*k, X+.74*k, Y-2.5*k, Y)]; a, b, c, d = max(0, x0), min(W, x1), max(0, y0), min(H, y1)
        if b > a and d > c: g = np.linspace(.35, 1.1, max(1, y1-y0), dtype=f32)[c-y0:d-y0, None, None]; im[c:d, a:b] = s.luz*g*f
        s.a.pinta(im, mu, t, fogim); halo(im, X, Y-1.1*k, 2.5*k, s.luz*.32, f); halo(im, X, Y+.15*k, 2.2*k, s.luz*.42, f, .55*k); p = kf(s.pt, t)[0] if s.pt else s.sg
        if p <= 0: return
        m = np.zeros((H//2, W//2), f32); P = lambda u, v: (int((X+u*k)/2), int((Y-v*k)/2)); w = max(1, int(.13*k/2)); u = lambda a, b: clamp((p-a)/(b-a))
        if u(0, .36) > 0: cv2.line(m, P(-.86, 2.56), P(-.86+1.72*u(0, .36), 2.56), 1., w, cv2.LINE_AA)
        for sd, (a, b) in ((-1, (.36, .68)), (1, (.68, 1.))):
            if u(a, b) > 0: cv2.line(m, P(sd*.80, 2.46), P(sd*.80, 2.46-1.75*u(a, b)), 1., w, cv2.LINE_AA)
        for i in range(11):
            if p > .2+.07*i: x = -.8+1.6*rnd(i*3.1); L = (.12+.42*rnd(i*5.3))*clamp((p-.2-.07*i)*3); cv2.line(m, P(x, 2.52), P(x, 2.50-L), 1., max(1, w//4), cv2.LINE_AA)
        m = cv2.resize(m, (W, H))[..., None]*(.72+.28*_t(_n(1), 0, 0, 2.5, 2.5, (H, W))[..., None]); im *= 1-.94*m; im += m*np.array([.005, .003, .20], f32)*(1+.35*f)
def regado(n, k, y0, y1, ancho=6., pas=1.2, e=(.8, 1.2), seed=1, bate=0, abre=.34):
    """siembra una pieza por el suelo (hierba, lanzas) con pasillo libre al centro"""
    r = np.random.default_rng(seed); L = []
    for i in range(k):
        y = y0+(y1-y0)*r.random()**1.3; w = ancho+(y+15)*abre; x = r.uniform(pas, w)*r.choice([-1, 1]); L.append(A(n, x, y, e=r.uniform(*e), mira=int(r.choice([-1, 1])), ref=False, bate=bate, veloz=r.uniform(1.2, 2.2)))
    return L
class Multitud:                                              # muchas siluetas en filas, cada una con su ritmo
    def __init__(s, n, filas=8, y0=2, y1=30, ancho=1.15, pas=0., x0=0, mira=1, seed=1, vel=16, jit=.22, lados=False, camina=0., rim=None, cx=0.):
        r = np.random.default_rng(seed); ns = n if isinstance(n, (list, tuple)) else [n]; s.a = []
        for f in range(filas):
            y = y0+(y1-y0)*(f/max(1, filas-1))**1.25; w = 3.2+(y+15)*.36
            for x in np.arange(-w, w, ancho):
                X = x+(f % 2)*ancho/2+r.normal(0, jit*ancho)+cx
                if abs(X-cx) < pas: continue
                q = A(ns[r.integers(len(ns))], X, y+r.normal(0, .3), e=r.uniform(.92, 1.06), mira=mira if not lados else (1 if X < cx else -1), vel=vel*r.uniform(.85, 1.15), t0=-r.uniform(0, 3), rim=rim); q.v = camina*r.uniform(.94, 1.06); s.a.append(q)
        s.a.sort(key=lambda q: -q.y)
    def lista(s, t):
        for q in s.a: q.camino = [(0, q.x+q.v*t*q.mira, q.y)] if q.v else None
        return s.a

# ---------- acabado ----------
_y, _x = np.mgrid[0:H, 0:W].astype(f32); VIG = (1-np.clip(np.hypot((_x/W-.5)*1.05, _y/H-.5)-.33, 0, 1)*.92)[..., None].astype(f32)
XT = np.array([[.86, .09, .05], [.055, .87, .075], [.03, .10, .87]], f32)                                            # mezcla de película: los colores puros se vuelven naturales
_v = np.linspace(0, 1, 4096, dtype=f32); _tm = _v*6; _tm = _tm*(2.51*_tm+.03)/(_tm*(2.43*_tm+.59)+.14); _tm = np.clip(_tm, 0, 1)**(1/2.2); _tm = np.clip((_tm-.045)/.955, 0, 1); LUT = (_tm*(.55+.45*_tm*(3-2*_tm)/np.maximum(.35+.65*_tm, 1e-3)*1.0)).clip(0, 1)
LUT = np.clip(_tm*_tm*(3-2*_tm)*.50+_tm*.50, 0, 1).astype(f32)
def acabado(im, mu, f, exp=1., bloom=1., rayos=.35, sat=1.04, tinte=None):
    q = cv2.resize(im, (W//Q, H//Q), interpolation=cv2.INTER_AREA); sx, sy = mu.sol()
    if rayos: yy_, xx_ = np.ogrid[:q.shape[0], :q.shape[1]]; hi = np.clip(q-.30, 0, 1.6)*np.exp(-((xx_-sx/Q)**2+(yy_-sy/Q)**2)/(2*(330/Q)**2)).astype(f32)[..., None]; im += cv2.resize(rays(hi, clamp(sx/Q, -W/Q, 2*W/Q), clamp(sy/Q, -H/Q, 1.5*H/Q)), (W, H), interpolation=cv2.INTER_LINEAR)*rayos
    hi = np.clip(q-.55, 0, 3); e = cv2.resize(hi, (W//16, H//16), interpolation=cv2.INTER_AREA); b = cv2.GaussianBlur(hi, (0, 0), 2.4)*.30+cv2.resize(cv2.GaussianBlur(e, (0, 0), 2.6)*.26+cv2.GaussianBlur(e, (0, 0), 8)*.20, (W//Q, H//Q)); im += cv2.resize(b, (W, H), interpolation=cv2.INTER_LINEAR)*bloom
    im = cv2.transform(im, XT); im *= VIG*exp; ix = np.clip(im*(4095/6), 0, 4095).astype(np.uint16); o = LUT[ix]; g = cv2.cvtColor(o, cv2.COLOR_BGR2GRAY)[..., None]; o = g+(o-g)*sat; dx, dy = (f*37) % 64, (f*23) % 64; o += GR[dy:dy+H, dx:dx+W]*.85; return o
class Escena:
    """un tramo del corto. t local en segundos. cam=[(t, dict)], cosas=[A/Fuego/...] pintadas de atrás hacia adelante"""
    def __init__(s, mundo, luz, dur, cam, cosas=(), exp=1., bloom=1., rayos=.30, sat=1.04, late=0., tiembla=(), gig=None, vapor=1., parpadeo=0., t0=0., frente=(), lento=None, emk=None, ck=None, foco=None, ap=70., cerca=()):
        s.__dict__.update(mn=mundo, luz=luz, dur=dur, camk=cam, cosas=cosas, exp=exp, bloom=bloom, rayos=rayos, sat=sat, tiembla=tiembla, gig=gig, vapor=vapor, parp=parpadeo, t0=t0, frente=frente, lento=lento, emk=emk, ck=ck, foco=foco, ap=ap, cerca=cerca); s.mu = None
    def lista(s): s.mu = s.mu or Mundo(s.mn, s.luz)
    def cuadro(s, t, f, gigimg=None):
        s.lista(); mu = s.mu; t += s.t0; ks = ('x', 'y', 'z', 'pan', 'tilt', 'zoom', 'rot'); K = [(a, *[c.get(k, 1 if k == 'zoom' else 0) for k in ks]) for a, c in s.camk]; c = dict(zip(ks, kf(K, t)))
        c['pan'] += 5*math.sin(t*.9)+3*math.sin(t*2.1); c['tilt'] += 4*math.sin(t*.7+1)+2*math.sin(t*1.7); c['rot'] += .10*math.sin(t*.6)        # respiración de cámara en mano
        for a, k in [(q if isinstance(q, tuple) else (q, 1.)) for q in s.tiembla]:
            d = t-a
            if 0 <= d < .8: e = 26*k*math.exp(-d*6); c['pan'] += e*math.sin(d*71); c['tilt'] += e*math.cos(d*83); c['rot'] += .035*e*math.sin(d*57)
        baja = s.mn.endswith('_baja'); c['y'] = max(c['y'], -.04 if baja else -.02-.22*max(0., c['z'])); falta = max(0., 1-abs(c['z'])/3.5); c['zoom'] = max(c['zoom'], 1.0)*(1.025+falta*(abs(c['tilt'])/900+abs(c['pan'])/520+abs(c['y'])*.075+abs(c['x'])*.10+abs(c['rot'])*.022))                    # nunca se ve el borde del lugar
        a0 = dict(zip(ks, K[0][1:])); a0['zoom'] = c['zoom']/max(1e-3, kf(K, t)[5])*a0['zoom']; mu.c0 = a0; mu.cam(c); fk = 1+s.parp*(.5*math.sin(t*17)+.3*math.sin(t*31)); im = mu.fondo(t, kf(s.ck, t)[0] if s.ck else 1., fk*(kf(s.emk, t)[0] if s.emk else 1.)); mu.niebla(im, t, s.vapor); fog = cv2.resize(mu.atm*.8+mu.l['horiz']*.25, (W, H), interpolation=cv2.INTER_LINEAR); L = []
        for q in s.cosas: L += q.lista(t) if isinstance(q, Multitud) else [q]
        def yy(q): return (kf(q.camino, t)[1] if getattr(q, 'camino', None) and not isinstance(q, Orbe) else getattr(q, 'y', -99))
        L.sort(key=lambda q: -yy(q)); g = s.gig; FRENTE[0] = None; pend = g is not None and gigimg is not None
        dist = lambda q: yy(q)-mu.o[1]-c['z']; Df = None; PROF[0] = None
        if s.foco != 0 and s.ap > 0:
            if s.foco is None: R_ = [dist(q) for q in L if type(q).__name__ in ('A', 'Marco') and dist(q) > 1.2]; Df = min(R_) if R_ else 14.
            else: Df = kf(s.foco, t)[0] if isinstance(s.foco, (list, tuple)) else float(s.foco)
            PROF[0] = mu.dq.copy()
        borrado = Df is None
        def lente(): PROF[0], z = None, PROF[0]; desenfoca(im, z, Df, s.ap)
        for q in L:
            dd = dist(q)
            if not borrado and not (dd > Df and s.ap*abs(1/max(dd, .5)-1/Df) > 2.2): lente(); borrado = True
            BORR[0] = s.ap*abs(1/max(dd, .5)-1/Df) if Df and borrado and .5 < dd < Df and isinstance(q, A) else 0.
            if pend and yy(q) < g[0]: FRENTE[0] = np.ones((H, W), f32); pend = False
            q.pinta(im, mu, t, fog); BORR[0] = 0.
        if not borrado: lente()
        for q in s.cerca: q.pinta(im, mu, t, fog, Df, s.ap)
        for q in s.frente: q.pinta(im, mu, t, fog)
        fr = FRENTE[0]; FRENTE[0] = None; o = acabado(im, mu, f, s.exp, s.bloom, s.rayos, s.sat)
        if g is not None and gigimg is not None:
            a, c, gl = gigimg; m = (fr if fr is not None else np.ones((H, W), f32))[..., None]; o = o+gl*(.35+.65*m)*(1-o*.5); o = o*(1-a*m)+c*m
        return o
def poner_txt(im, g): a, c = g; im *= 1-a; im += c
