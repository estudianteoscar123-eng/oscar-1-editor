# Une las tomas realistas: mueve cámara, personajes y tela entre los dos cuadros de cada toma y suma niebla, polvo, destellos, grano, subtítulos.
# uso: real_video.py mira NOMBRE voz.json hoja.jpg t1 t2...   |   real_video.py rinde NOMBRE voz.json voz.mp3 salida.mp4
import sys, os, json, math, time, subprocess, multiprocessing as mp; AQ = os.path.dirname(os.path.abspath(__file__)); sys.path[:0] = [AQ, AQ+'/videos']
import cv2, numpy as np, corto as C; from corto import W, H, FPS, clamp
cv2.setNumThreads(1); f32 = np.float32; DIR = os.environ.get('CLAVES', '/tmp/claude-0/s/180036947712/scratchpad/claves')
def grada(a, lo, hi, con=1.0, sat=1.08):
    a = np.clip((a-lo*.85)/(max(hi, .55)-lo*.85), 0, 1.15); a = a*(1-.38*con)+.38*con*np.clip(a, 0, 1)**2*(3-2*np.clip(a, 0, 1)); l = a.mean(2, keepdims=True); a = l+(a-l)*sat; a += (1-np.clip(l*2.2, 0, 1))*f32([.016, .006, -.004])*(1-l); h = np.clip(a-.72, 0, 1)*2.2
    q = cv2.resize(h, (W//4, H//4), interpolation=cv2.INTER_AREA); b = cv2.resize(cv2.GaussianBlur(q, (0, 0), 1.8)*.20+cv2.GaussianBlur(q, (0, 0), 9.5)*.26, (W, H))*f32([.72, .90, 1.12]); return (1-(1-np.clip(a, 0, 1))*(1-np.clip(b, 0, 1))).astype(f32)
_y, _x = np.mgrid[0:H, 0:W].astype(f32); VIG = (1-np.clip(np.hypot((_x/W-.5)*.95, _y/H-.5)-.36, 0, 1)*.85)[..., None]
_r = np.random.default_rng(1); SB = (.42*np.exp(-((np.arange(H//3)-320)/135)**2)*np.ones((W, 1))).T.astype(f32)
GR = cv2.GaussianBlur(_r.normal(0, 1, (H+97, W+97)).astype(f32), (0, 0), .75)*.021
def _nube(s, n=256):
    r = np.random.default_rng(s); a = np.zeros((n, n), f32)
    for k in range(5): g = r.random((4*2**k,)*2).astype(f32); g = np.pad(g, 2, mode='wrap'); f = n/(4*2**k); b = cv2.resize(g, None, fx=f, fy=f, interpolation=cv2.INTER_CUBIC); o = int(2*f); a += b[o:o+n, o:o+n]*.55**k
    a -= a.min(); return a/a.max()
NB = [_nube(k) for k in range(4)]
def nube(k, dx, dy, esc=1.): h, w = H//8, W//8; x = (np.arange(w)*esc+dx) % 256; y = (np.arange(h)*esc+dy) % 256; a = NB[k][np.ix_(y.astype(int), x.astype(int))]; return cv2.GaussianBlur(a, (0, 0), 1.2)
HH, WW = H//2, W//2; Yh, Xh = np.mgrid[0:HH, 0:WW]
def s_o(d): return np.argsort(-d, axis=None, kind='stable')
FAZ = {'j_estalla': (.503, .435, (.62, .86, 1.)), 'm_sol': (.505, .43, (.72, .92, 1.)), 'm_cara': (.488, .447, (1., .95, .88))}   # rostro que brilla: x, y, color BGR
ALEJA = {'j_tumba', 'j_guardia', 'j_rollo', 'j_espiritus', 'j_cadenas', 'j_anuncio', 'j_tumbas', 'j_salen', 'j_muerte', 'j_levanta'}
UNO = {'m_prometida': 0., 'm_diablo': .07, 'm_jefe': 0., 'm_ciudad': .25}                   # tomas de una sola vista: cuánto recorrido se usa
ORL = np.clip(np.minimum(np.minimum(_x, W-1-_x), np.minimum(_y, H-1-_y))/70, 0, 1)*.98+.02
class Clave:
    mem = {}
    @classmethod
    def de(c, nm):
        if nm not in c.mem:
            if len(c.mem) >= 2: c.mem.pop(next(iter(c.mem)))
            c.mem[nm] = Clave(nm)
        return c.mem[nm]
    def __init__(s, nm):
        I = []; z = np.load(f'{DIR}/{nm}.npz'); s.uno = nm in UNO or 'v2' not in z.files
        for f in ((1,) if s.uno else (1, 2)): a = cv2.imread(f'{DIR}/{nm}_{f}.png', -1).astype(f32)/65535; I.append(a if a.shape[0] == H else cv2.resize(a, (W, H), interpolation=cv2.INTER_CUBIC))
        l = [a.mean(2)[::4, ::4] for a in I]; lo = min(np.percentile(q, .4) for q in l); hi = max(np.percentile(q, 99.7) for q in l); s.I = [grada(a, lo, hi) for a in I]; k = 100/float(z['esc']); s.F = []; s.o = []; s.z = []; s.m = []; hy = float(z['hy']); hx = hy*9/16
        for f, (Ma, Mb) in list(zip((1, 2), ((z['M1'], z['M2']), (z['M2'], z['M1']))))[:1 if s.uno else 2]:
            v = z[f'v{f}']*k*.5; d = z[f'z{f}']; v = np.nan_to_num(v); R = Mb[:3, :3].T@Ma[:3, :3]; t = Mb[:3, :3].T@(Ma[:3, 3]-Mb[:3, 3])
            if v.shape[:2] != (HH, WW): v = cv2.resize(v, (WW, HH), interpolation=cv2.INTER_NEAREST); d = cv2.resize(d, (WW, HH), interpolation=cv2.INTER_NEAREST)
            lej = d > 1e5; x = ((Xh+.5)/WW*2-1)*hx; y = (1-(Yh+.5)/HH*2)*hy; P = np.stack([x, y, -np.ones_like(x)], -1)*np.where(lej, 1, np.minimum(d, 1e5))[..., None]; Q = P@R.T+np.where(lej[..., None], 0, t); q = np.stack([(Q[..., 0]/-Q[..., 2]/hx+1)/2*WW-Xh-.5, (1-Q[..., 1]/-Q[..., 2]/hy)/2*HH-Yh-.5], -1)
            v = v*f32([SX, SY])*(1 if f == 1 else -1); fl = np.where(lej[..., None], q, v).astype(f32); s.F.append(fl); s.z.append(d); mn = cv2.erode(np.minimum(d, 1e5).astype(f32), np.ones((5, 5), np.uint8)); s.b = getattr(s, 'b', []); s.b.append((np.minimum(d, 1e5) < mn*1.22+.03).reshape(-1).astype(f32)[s_o(d)]); s.o.append(s_o(d)); i = z[f'i{f}'].astype(f32); i = i if i.shape == (H, W) else cv2.resize(i, (W, H)); s.m.append(cv2.GaussianBlur(i, (0, 0), 1.1)); s.cq = q if f == 1 else s.cq
        s.cielo = cv2.GaussianBlur(cv2.morphologyEx((cv2.resize(s.z[0], (WW, HH), interpolation=cv2.INTER_NEAREST) > 1e5).astype(f32), cv2.MORPH_CLOSE, np.ones((17, 17), np.uint8)), (0, 0), 1.2)
        zz = np.minimum(s.z[0], 1e4); n = np.log(np.maximum(zz, .3)); a, b = np.percentile(n, [5, 95]); s.lejos = cv2.GaussianBlur(cv2.resize(np.clip((n-a)/max(b-a, .1), 0, 1).astype(f32), (W//8, H//8), interpolation=cv2.INTER_AREA), (0, 0), 2)
    def lleva(s, k, u):
        """mapa hacia atrás de la vista k movida u (0..1) por su recorrido"""
        if u < 1e-4: s.zt = np.minimum(s.z[k], 2e3).astype(f32)**.9+.01; return np.zeros((HH, WW, 2), f32), np.ones((HH, WW), f32)
        F = s.F[k]; o = s.o[k]; g = F.reshape(-1, 2)[o]; oy, ox = np.divmod(o, WW); x = ox+g[:, 0]*u; y = oy+g[:, 1]*u; B = np.zeros((HH+2, WW+2, 2), f32); V = np.zeros((HH+2, WW+2), f32)
        xf = np.floor(x).astype(np.int32); yf = np.floor(y).astype(np.int32); n2 = ((0, 0), (1, 0), (0, 1), (1, 1)); I_ = np.stack([(np.clip(yf+b, -1, HH)+1)*(WW+2)+np.clip(xf+a, -1, WW)+1 for a, b in n2], 1).ravel(); B.reshape(-1, 2)[I_] = np.repeat(g, 4, 0); V.reshape(-1)[I_] = np.repeat(s.b[k], 4); V0 = np.zeros((HH+2, WW+2), f32); V0.reshape(-1)[I_] = np.repeat(np.minimum(s.z[k].reshape(-1)[o], 2e3).astype(f32)**.9+.01, 4)      # de lejos a cerca: lo de adelante siempre tapa
        V0 = V0[1:-1, 1:-1]; B = B[1:-1, 1:-1]*(V0 > 0)[..., None]; V = V[1:-1, 1:-1]; v0 = cv2.morphologyEx(V, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)); b, v = B*1, (V0 > 0).astype(f32); zb = V0*1; s.zt = V0*1
        for n in (3, 7, 17, 45, 121):                        # los huecos se llenan con el movimiento de lo que está DETRÁS
            if v.min() > 0: break
            w = cv2.blur(zb, (n, n), borderType=cv2.BORDER_CONSTANT); q = cv2.blur(b*zb[..., None], (n, n), borderType=cv2.BORDER_CONSTANT); h = v <= 0; ok = h & (w > 1e-7); b = np.where(ok[..., None], q/np.maximum(w, 1e-7)[..., None], b); zb = np.where(ok, w, zb); v = np.where(ok, 1, v).astype(f32)
        return b*u, cv2.erode(v0, np.ones((3, 3), np.uint8))
    def en(s, u, c, tela=0, t=0, luzd=False):
        """imagen en el instante u del recorrido; c = cuánto pesa la segunda vista"""
        if s.uno and u < 1e-4:
            m = s.m[0]
            if tela: q = cv2.resize(cv2.GaussianBlur(cv2.resize(m, (W//8, H//8), interpolation=cv2.INTER_AREA), (0, 0), 5)*(nube(1, t*16, t*7, .7)-.5), (W, H)); return cv2.remap(s.I[0], _x+q*tela*4, _y+q*tela*1.5, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT), m
            return s.I[0].copy(), m
        Q = []; M = []; V = []; BD = []; ZT = []; VV = []; FU = []; luzd = luzd and not s.uno; c = 0 if s.uno else c; una = s.uno or (luzd and abs(2*c-1) > .6); m_ = 0 if c < .5 else 1
        for k, uu in (((0, u),) if s.uno else ((0, u), (1, 1-u))):
            pk = (1-c) if k == 0 else c
            b, v = s.lleva(k, uu); ZT.append(s.zt); VV.append(v); gx = np.abs(np.diff(b, axis=1, append=b[:, -1:])).max(2)+np.abs(np.diff(b, axis=0, append=b[-1:])).max(2); BD.append(np.clip((gx-.6)*1.2, 0, 1)*(1-c if k == 0 else c)**.5); b = cv2.resize(b, (W, H), interpolation=cv2.INTER_LINEAR)*2; mx = _x-b[..., 0]; my = _y-b[..., 1]; m = cv2.remap(s.m[k], mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
            if tela: q = cv2.resize(cv2.GaussianBlur(cv2.resize(m, (W//8, H//8), interpolation=cv2.INTER_AREA), (0, 0), 5)*(nube(1, t*16, t*7, .7)-.5), (W, H)); mx = mx+q*tela*4; my = my+q*tela*1.5
            Q.append(cv2.remap(s.I[k], mx, my, cv2.INTER_CUBIC if uu < .5 else cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)); M.append(m); FU.append((mx < 0) | (my < 0) | (mx > W-1) | (my > H-1)); BR_ = cv2.remap(ORL, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT, borderValue=.0); V.append(BR_*cv2.resize(cv2.GaussianBlur(v, (0, 0), 1), (W, H))*(pk+.004)+2e-5*(pk+.02))
        if una: V[m_] = np.maximum(V[m_], FU[m_].astype(f32))      # fuera del cuadro: refleja la propia vista, no mezcla luces
        if luzd:                                             # la vista que rellena copia la luz de la principal
            m_ = 0 if c < .5 else 1; o_ = 1-m_; sm = lambda q: cv2.resize(q, (W//24, H//24), interpolation=cv2.INTER_AREA); w = sm(np.minimum(V[m_]/max(V[m_].max(), 1e-6), 1))[..., None]*np.minimum(sm(V[o_])/max(V[o_].max(), 1e-6), 1)[..., None]; bl = lambda q: cv2.GaussianBlur(q, (0, 0), 6); g = (bl(sm(Q[m_])*w)+.004)/(bl(sm(Q[o_])*w)+.004); Q[o_] = Q[o_]*(1+(cv2.resize(np.clip(g, .05, 12).astype(f32), (W, H))-1)*abs(2*c-1))
        if s.uno: Q.append(Q[0]); M.append(M[0]); V.append(V[0]*0); BD.append(BD[0]); ZT.append(ZT[0]); VV.append(VV[0])
        a = V[0]/(V[0]+V[1]); im = np.clip(Q[0]*a[..., None]+Q[1]*(1-a[..., None]), 0, 1.2); e = np.maximum(BD[0], BD[1]); D = (np.maximum(VV[0], VV[1]) < .5).astype(np.uint8) if not una else ((VV[m_] < .5) & (FU[m_][::2, ::2] == 0)).astype(np.uint8)
        if D.sum() > 40:                                     # nadie lo ve: se pinta con el fondo de alrededor
            q4 = cv2.resize(im, (WW//2, HH//2), interpolation=cv2.INTER_AREA); d4 = cv2.resize(cv2.dilate(D, np.ones((5, 5), np.uint8)).astype(f32), (WW//2, HH//2), interpolation=cv2.INTER_AREA); z4 = cv2.resize((np.maximum(ZT[0]*VV[0], ZT[1]*VV[1]) if not una else ZT[m_]*VV[m_]), (WW//2, HH//2), interpolation=cv2.INTER_AREA)**1.6*(d4 < .02); fi = np.zeros_like(q4); ti = np.zeros(z4.shape, f32)
            for n in (27, 61, 131):
                w = cv2.blur(z4, (n, n)); c4 = cv2.blur(q4*z4[..., None], (n, n)); ok = (ti == 0) & (w > 1e-6); fi[ok] = c4[ok]/w[ok][:, None]; ti[ok] = 1
            m4 = np.clip(cv2.resize(cv2.GaussianBlur(cv2.dilate(D, np.ones((3, 3), np.uint8)).astype(f32), (0, 0), 1.3), (W, H))*1.25, 0, 1)[..., None]; im = im*(1-m4)+cv2.resize(cv2.GaussianBlur(fi, (0, 0), 1), (W, H))*m4
        if e.max() > 0: e = cv2.GaussianBlur(cv2.dilate(e, np.ones((3, 3), np.uint8)), (0, 0), 1.2); e = np.clip(cv2.resize(e, (W, H)), 0, 1)[..., None]; im = im*(1-e)+cv2.GaussianBlur(im, (0, 0), 2.0)*e
        return im, M[0]*(1-u)+M[1]*u
SX, SY = -1., 1.                                              # sentido del pase de recorrido; el segundo cuadro va al revés
def polvo(im, t, n, col, sube=.02, r=(1.2, 4), a=.5, sem=1, vx=.012, foco=1):
    g = np.random.default_rng(sem); P = g.random((n, 6))
    for x, y, z, p, q, w in P:
        d = .35+z; X = ((x+vx*t*(1.5-z)*2+.012*math.sin(t*1.3+p*6.3)) % 1.1-.05)*W; Y = ((y-sube*t*(1.6-z)+.008*math.sin(t*1.7+q*6.3)) % 1.1-.05)*H; R = (r[0]+(r[1]-r[0])*(1-z)**2.2)*(1+2.2*(z < .12)*foco); k = a*(.45+.55*math.sin(t*(1.5+3*w)+p*6.3)**2)*(.5 if z < .12 else 1); e = int(R*3)+2; x0, y0 = int(X)-e, int(Y)-e
        if x0 < 0 or y0 < 0 or x0+2*e >= W or y0+2*e >= H: continue
        b = np.exp(-(((_x[y0:y0+2*e, x0:x0+2*e]-X)**2+(_y[y0:y0+2*e, x0:x0+2*e]-Y)**2)/(R*R*.9)))[..., None]*k; im[y0:y0+2*e, x0:x0+2*e] += b*f32(col)
    return im
ORO, AZ, BR, VE, RO = (.45, .78, 1.), (1., .88, .74), (.10, .36, 1.), (.72, 1., .55), (.12, .2, 1.)    # BGR
# por toma: peso = cómo entra la segunda luz ('t' lineal, ('en', s) de golpe en ese segundo, ('rayo', s) relámpago); ease; tela px; niebla; polvo; pulso; golpes [(s, px)]
FX = {
 'm_diablo': dict(tela=5, nb=.20, pv=(60, BR, .06, (1.5, 5), .8), pulso=.05), 'm_garra': dict(tela=2, nb=.15, pv=(26, BR, .03, (1.2, 4), .5)), 'm_mar': dict(tela=5, nb=.14, pv=(50, AZ, -.05, (1, 3), .4), agua=5), 'm_general': dict(nb=.06, tela=2), 'm_cima': dict(tela=6, nb=.08, pv=(34, ORO, .004, (1, 3), .45)), 'm_prometida': dict(tela=5, nb=.12, pv=(30, ORO, .01, (1, 3), .4)),
 'm_mano': dict(nb=.10, pv=(40, ORO, .02, (1, 3.5), .5)), 'm_habla': dict(u0=.6, peso=('en', .28, .16), tela=5, nb=.24, pv=(50, AZ, -.02, (1, 3), .5)), 'm_rodillas': dict(ease='golpe', tela=3, nb=.10, pv=(30, ORO, .01, (1, 3), .4), g=[(.22, 9)]), 'm_nadie': dict(tela=2, nb=.14, pv=(24, AZ, .003, (1, 2.6), .3), viento=1), 'm_luz': dict(u0=.6, peso=('en', .10, .18), nb=.26, pv=(80, ORO, .07, (1, 3.2), .7), g=[(.12, 6)]), 'm_vacio': dict(nb=.12),
 'm_ojos': dict(peso=('en', .75, .10), tela=4, nb=.24, pv=(36, BR, .05, (1.2, 4), .7), g=[(.78, 7)]), 'm_vuelo': dict(ease='cae', tela=7, nb=.20, pv=(80, BR, .12, (1.4, 5), .9), g=[(1.12, 12)]), 'm_duelo': dict(tela=5, nb=.20, pv=(40, AZ, .02, (1, 3), .4), g=[(1.1, 8)]), 'm_jefe': dict(u0=.88, peso=('en', .1, .7), tela=4, nb=.20, pv=(56, AZ, .03, (1, 3.4), .6), pulso=.05), 'm_filo': dict(nb=.22, tela=4, pv=(36, BR, .04, (1.2, 4), .6)), 'm_espada': dict(ease='golpe', tela=4, nb=.18, pv=(36, AZ, .02, (1, 3), .4), g=[(.24, 13)]),
 'm_cara': dict(peso=('en', .5, 1.0), tela=3, nb=.22, pv=(34, AZ, .02, (1, 3), .5), pulso=.05), 'm_golpe': dict(ease='estalla', peso=('en', .03, .10), nb=.26, pv=(90, AZ, .10, (1.2, 4), .7), g=[(.05, 26)], fl=[(.03, .9, AZ)]), 'm_solo': dict(tela=2, nb=.22, pv=(18, AZ, .01, (1, 2.5), .3)), 'm_rollo': dict(vela=.10, pv=(26, ORO, .03, (1, 3.4), .5)), 'm_tiempo': dict(rep=2, nb=.10), 'm_ciudad': dict(nb=.10, pv=(30, ORO, .01, (1, 3), .4)),
 'm_sube': dict(tela=6, nb=.08, pv=(40, ORO, .015, (1, 3), .5)), 'm_sol': dict(peso=('en', .35, 1.1), tela=3, nb=.20, pv=(90, ORO, .05, (1.2, 4.2), .8), pulso=.05), 'm_tres': dict(tela=5, nb=.14, pv=(60, ORO, .04, (1, 3.4), .6), pulso=.03), 'm_esel': dict(tela=5, nb=.08, pv=(40, ORO, .02, (1, 3.4), .5)), 'm_hablan': dict(tela=6, nb=.08, pv=(50, ORO, .02, (1, 3.2), .5)), 'm_pies': dict(tela=4, pv=(40, ORO, .02, (1, 3.4), .5), g=[(.9, 5)]), 'm_acabado': dict(tela=2, nb=.18, pv=(18, AZ, .01, (1, 2.6), .3)), 'm_depie': dict(tela=6, nb=.06, pv=(70, ORO, .03, (1.2, 4), .6), pulso=.03),
 'j_luz': dict(tela=6, nb=.24, pv=(80, ORO, .05, (1.2, 4), .7), pulso=.06), 'j_tumba': dict(tela=1, nb=.28, pv=(60, ORO, .01, (1, 3), .5)), 'j_sale': dict(nb=.18, pv=(60, ORO, .10, (1, 3.4), .8), pulso=.08), 'j_amigos': dict(vela=.14, tela=3, nb=.14, pv=(20, ORO, .03, (1, 2.6), .4)), 'j_piedra': dict( vela=.05, nb=.12, g=[(.95, 20)], pv=(40, AZ, -.02, (1, 3), .3)), 'j_guardia': dict(vela=.06, tela=5, nb=.12, pv=(22, ORO, .05, (1, 3), .5)), 'j_cruz': dict(tela=0, nb=.12, pv=(40, BR, .03, (1, 3.6), .6)), 'j_rollo': dict(vela=.10, pv=(30, ORO, .03, (1, 3.4), .5)), 'j_carcel': dict(tela=5, nb=.24, pv=(56, ORO, .03, (1, 3.4), .6), pulso=.07), 'j_grillete': dict(nb=.24, pv=(26, VE, -.02, (1, 3), .4), g=[(.2, 6)]), 'j_espiritus': dict(tela=5, nb=.30, pv=(40, VE, .02, (1, 3.4), .5), g=[(.05, 8)]),
 'j_arca': dict(rayo=(0.3, 0.5), piso=0.55, u0=.6, peso=('rayo', .95), tela=0, nb=.14, lluvia=1, g=[(.98, 12)], agua=4), 'j_rostro': dict(peso=('en', .2, .8), tela=4, nb=.26, pv=(24, VE, .01, (1, 3), .4)), 'j_cadenas': dict(tela=4, nb=.30, pv=(30, VE, .01, (1, 3), .4)), 'j_unaluz': dict(piso=0.03, u0=.6, peso=('en', .96, .07), tela=4, nb=.26, pv=(70, ORO, .03, (1.2, 4), .7), g=[(.97, 18)], fl=[(.97, .85, ORO)]), 'j_mira': dict(peso=('en', .2, .9), tela=4, nb=.16, pv=(60, ORO, .02, (1.2, 4), .7)), 'j_camina': dict(tela=6, nb=.20, pv=(60, ORO, .05, (1, 3.6), .7), pulso=.06), 'j_anuncio': dict(u0=.6, peso=('en', .5, .5), tela=6, nb=.24, pv=(80, ORO, .05, (1, 3.6), .7), pulso=.06, g=[(.55, 8)]),
 'j_linea': dict(piso=0.05, peso=('en', 0.05, 0.9), ease='sella', nb=.10, pv=(40, ORO, .01, (1, 3), .5)), 'j_cruces': dict(rayo=(0.6, 0.62), piso=0.42, u0=.6, peso=('rayo', .30), nb=.18, g=[(.32, 16)], pv=(20, AZ, .02, (1, 3), .3)), 'j_tiembla': dict(ease='cae', tela=5, nb=.24, tiembla=8, vela=.05, pv=(90, AZ, -.10, (1, 3.4), .35)), 'j_tumbas': dict(piso=0.3, u0=.6, peso=('en', .45, .35), nb=.18, pv=(50, ORO, .04, (1, 3), .5), g=[(.45, 9)]), 'j_sabana': dict(nb=.26, tela=2, pv=(60, ORO, .01, (1, 3.4), .6)), 'j_salen': dict(tela=6, nb=.16, pv=(56, ORO, .02, (1, 3.4), .5)), 'j_calle': dict(tela=6, vela=.05, nb=.20, pv=(40, AZ, .01, (1, 3), .4)), 'j_vieron': dict(tela=5, nb=.22, pv=(40, ORO, .01, (1, 3), .4)), 'j_muerte': dict(tela=5, nb=.28, pv=(36, VE, .02, (1, 3), .4), pulso=.05), 'j_estalla': dict(piso=0.12, u0=.6, peso=('en', .05, .22), ease='estalla', nb=.22, pv=(140, ORO, .16, (1.4, 5), .9), g=[(.06, 24)], fl=[(.05, .9, ORO)], pulso=.06), 'j_hoy': dict(bajo=.56, nb=.12, pv=(20, ORO, .01, (1, 3), .3)), 'j_levanta': dict(piso=.75, bajo=.66, peso=('en', .3, .7), nb=.10, pv=(40, ORO, .02, (1.2, 4), .5)),
}
def ease(k, x):
    x = clamp(x)
    if k == 'golpe': return (x/.3125)**1.7*.985 if x < .3125 else .985+.015*(x-.3125)/.6875
    if k == 'estalla': return 1-(1-x)**2.6
    if k == 'cae': return x**1.5
    if k == 'sella': return min(1, (x/.55))**1.8*.985+.015*max(0, (x-.55)/.45)
    return x*.86+.14*(x*x*(3-2*x))
class Real:
    """reemplaza a una Escena: partes = [(toma, segundo en que empieza)]"""
    def __init__(s, partes, L, lazo=None): s.pt = partes; s.L = L; s.lazo = lazo
    def cuadro(s, dt, f, gig=None):
        i = max(k for k, p in enumerate(s.pt) if p[1] <= dt+1e-6); nm, a, *_ = s.pt[i]; b = s.pt[i+1][1] if i+1 < len(s.pt) else s.L; d = dt-a; L = b-a+.02; x = FX.get(nm, {}); K_ = Clave.de(nm)
        if s.lazo: u, c, tt = 0., 0., dt-s.L; g_ = []
        else:
            tt = d; u = x.get('u0', 0)+(1-x.get('u0', 0))*ease(x.get('ease'), d/L); g_ = x.get('g', []); p = x.get('peso', 't')
            if p == 't': c = u
            elif p[0] == 'en': c = clamp((d-p[1])/p[2]); c = c*c*(3-2*c)
            else: q = d-p[1]; c = 0 if q < 0 else (1 if q < .07 else .15 if q < .12 else .9*math.exp(-(q-.12)*5)*(1 if q < .2 or q > .26 else .4))
        cu = c; u = u*UNO.get(nm, 0.) if K_.uno and not s.lazo else u
        im, m = K_.en(u, c, x.get('tela', 0), tt, x.get('peso', 't') != 't'); im = im.astype(f32)
        if K_.uno and x.get('peso', 't') != 't' and not s.lazo: pi_ = x.get('piso', .34); im = im*(pi_+(1-pi_)*cu)      # la luz crece con la palabra
        if K_.uno and nm in FAZ and not s.lazo: fx, fy, col = FAZ[nm]; r2 = ((_x-fx*W)**2+((_y-fy*H)*.8)**2)/(W*W); q = (cu**1.5)*(1+.06*math.sin(tt*9))*(1.15*np.exp(-r2/.0075)+.55*np.exp(-r2/.055)+.22*np.exp(-r2/.25)); im = 1-(1-np.clip(im, 0, 1))*(1-np.clip(q[..., None]*f32(col), 0, 1))
        if K_.uno and not s.lazo and nm not in ('m_ciudad',): p_ = d/L; p_ = 1-p_ if nm in ALEJA else p_; z_ = 1+(.055 if nm[0] == 'm' else .075)*p_+(0 if nm[0] == 'm' else .012); px_ = 0 if nm[0] == 'm' else 9*(2*d/L-1)*(1 if sum(map(ord, nm)) % 2 else -1); px_ += 340 if nm == 'j_linea' else 0; py_ = 120 if nm == 'j_camina' else 0; im = cv2.warpAffine(im, f32([[z_, 0, W/2*(1-z_)+px_], [0, z_, H*.52*(1-z_)+py_]]), (W, H), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REFLECT); m = cv2.warpAffine(m, f32([[z_, 0, W/2*(1-z_)+px_], [0, z_, H*.52*(1-z_)+py_]]), (W, H))
        if x.get('nb'): n = nube(0, tt*9+7, tt*2, .55)*.6+nube(2, -tt*13, tt*3, .9)*.4-.42; q = cv2.resize(n*K_.lejos*x['nb']*2.2, (W, H))[..., None]; l = im.mean(2, keepdims=True); im = im*(1+q*np.clip(l*3, .25, 1))+np.clip(q, 0, 1)*l*.12
        if x.get('pulso'): im *= 1+x['pulso']*math.sin(tt*2.6)*np.clip(im.max(2, keepdims=True)*1.4-.3, 0, 1)
        if x.get('vela'): im *= 1+x['vela']*(NB[3][int(tt*47) % 256, 9]+NB[3][int(tt*113) % 256, 90]-1.0)
        if gig is not None: al, rgb, b_ = gig; k = 1-m[..., None]; im = im*(1-al*k)+(rgb+b_*(1-al))*k
        if x.get('pv'): n, col, sb, r, a_ = x['pv']; im = polvo(im, tt+3, n, col, sb, r, a_, sum(map(ord, nm)))
        if x.get('rayo') and not s.lazo and cu > .02:
            g = np.random.default_rng(7); o = np.zeros((H//2, W//2), f32); X, Y = x['rayo'][0]*W/2, -10.; yb = x['rayo'][1]*H/2; T_ = [(X, Y, 3.2, 0)]
            while T_:
                X, Y, w_, pr = T_.pop(); fin = yb if pr == 0 else Y+g.uniform(60, 190)
                while Y < fin: X2 = X+g.normal(0, 11)+(0 if pr == 0 else pr*7); Y2 = Y+g.uniform(8, 22); cv2.line(o, (int(X*8), int(Y*8)), (int(X2*8), int(Y2*8)), 1., max(1, int(round(w_))), cv2.LINE_AA, 3); X, Y = X2, Y2; (pr == 0 and g.random() < .13) and T_.append((X, Y, 1.2, g.choice([-1, 1])))
            o = np.clip(o+cv2.GaussianBlur(o, (0, 0), 3)*1.6+cv2.GaussianBlur(o, (0, 0), 16)*2.2+cv2.GaussianBlur(o, (0, 0), 60)*3, 0, 1.6); im = im+(cv2.resize(o, (W, H))*cv2.resize(K_.cielo, (W, H))*cu)[..., None]*f32([1, .93, .86])
        if x.get('bajo'): im *= 1-.66*np.exp(-((_y-300)/230)**2)[..., None]
        if x.get('bajo'): im *= 1-np.clip((_y/H-x['bajo'])/.24, 0, 1)[..., None]*.96
        if x.get('lluvia'):
            g = np.random.default_rng(f); o = np.zeros((H//2, W//2), f32)
            for q in g.random((130, 3)): X, Y, q3 = q[0]*W/2, q[1]*H/2, q[2]; cv2.line(o, (int(X), int(Y)), (int(X+4+4*q3), int(Y+30+60*q3)), float(.10+.20*q3), 1, cv2.LINE_AA)
            im += cv2.resize(o, (W, H))[..., None]*f32([1, .9, .8])
        for t0, k, col in ([] if s.lazo else x.get('fl', [])):
            q = d-t0
            if q >= 0: e = k*math.exp(-q*9); im = im+(1-np.clip(im, 0, 1))*e*f32(col)
        sh = x.get('tiembla', 0)*(1-.4*d/L) if not s.lazo else 0
        for t0, k in g_:
            if d >= t0: sh += k*math.exp(-(d-t0)*7)
        if sh > .3: dx, dy = sh*math.sin(d*71+1), sh*math.sin(d*93); im = cv2.warpAffine(im, f32([[1, 0, dx], [0, 1, dy]]), (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
        if s.lazo: q = clamp(1-dt/(s.L*.92))**1.25; im = im+(1-np.clip(im, 0, 1))*q*f32([.80, .93, 1.])
        q = cv2.resize(im[:H//3], (W//16, H//48), interpolation=cv2.INTER_AREA).mean(2); q = cv2.resize(cv2.GaussianBlur(np.clip(q-.45, 0, 1), (0, 0), 5), (W, H//3))*SB; im[:H//3] *= 1-q[..., None]      # cielo muy claro: baja un poco detrás del texto
        im = im*VIG; l = np.clip(im.mean(2), 0, 1); ox, oy = (f*37) % 97, (f*61) % 97; return im+(GR[oy:oy+H, ox:ox+W]*(1-.6*l))[..., None]
MAPA = {
 'cadaver_moises': (['diablo', 'garra', 'mar', ('general', 'cima', .52), 'prometida', 'mano', 'habla', 'rodillas', 'nadie', 'luz', 'vacio', 'ojos', 'vuelo', 'duelo', 'jefe', 'filo', 'espada', 'cara', 'golpe', 'solo', 'rollo', 'tiempo', 'ciudad', 'sube', 'sol', 'tres', 'esel', 'hablan', 'pies', 'acabado', 'depie'], 'm_', {2: 1075, 13: 690}),
 'tres_dias': (['luz', 'tumba', 'sale', 'amigos', 'piedra', 'guardia', 'cruz', 'rollo', 'carcel', 'grillete', 'espiritus', 'arca', 'rostro', 'cadenas', 'unaluz', 'mira', 'camina', 'anuncio', 'linea', 'cruces', 'tiembla', 'tumbas', 'sabana', 'salen', 'calle', 'vieron', 'muerte', 'estalla', 'hoy', 'levanta'], 'j_', {10: 850}),
}
def carga(nom, js):
    c = C.carga(nom, js); L, pre, G = MAPA[nom]; assert len(c.T) == len(L)+1, (len(c.T), len(L)); T = []
    for i, q in enumerate(c.T):
        e = q[1]; D = e.fin-e.ini; n = L[i] if i < len(L) else L[0]; pt = [(pre+n[0], 0), (pre+n[1], D*n[2])] if isinstance(n, tuple) else [(pre+n, 0)]; e.cuadro = Real(pt, D, i == len(L)).cuadro
        if e.op.get('gig'): e.op['gig'] = (0, G.get(i, 900))
        e.op.pop('sub', None)
    return c
def _par(a):
    nom, js, d, f0, f1, out = a; c = carga(nom, js); c.S = C.Subs(c.F, d); p = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-threads', '1', '-crf', '14', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    if f0 == 0: x = c.cuadro(int(c.mini*FPS)).tobytes(); p.stdin.write(x); p.stdin.write(x)
    for f in range(f0, f1): p.stdin.write(c.cuadro(f).tobytes())
    p.stdin.close(); p.wait(); return out
def _uno(a): nom, js, d, t = a; c = _uno.c.setdefault(nom, None) or carga(nom, js); _uno.c[nom] = c; c.S = C.Subs(c.F, d); return cv2.resize(c.cuadro(int(round(t*FPS))), (360, 640), interpolation=cv2.INTER_AREA)
_uno.c = {}
if __name__ == '__main__':
    m, nom, js = sys.argv[1:4]
    if m == 'mira':
        c, d = C.prepara(nom, js); ts = [float(x) for x in sys.argv[5:]]
        with mp.get_context('fork').Pool(3) as P: I = P.map(_uno, [(nom, js, d, t) for t in ts], chunksize=1)
        for t, i in zip(ts, I): cv2.putText(i, f'{t:.2f}', (6, 16), 0, .5, (255, 255, 255), 1)
        while len(I) % 6: I.append(np.zeros_like(I[0]))
        cv2.imwrite(sys.argv[4], np.vstack([np.hstack(I[k:k+6]) for k in range(0, len(I), 6)]), [1, 92])
    else:
        voz, sal = sys.argv[4:6]; c, d = C.prepara(nom, js); from sonido import mezcla; T = [round(q[0]*FPS) for q in c.T]+[c.n]; T[0] = 0; J = [(nom, js, d, T[i], T[i+1], f'{d}/r{i:02d}.mp4') for i in range(len(T)-1) if T[i+1] > T[i]]; t0 = time.time()
        with mp.get_context('spawn').Pool(4) as P: q = P.apply_async(mezcla, (c.cues(), c.dur, voz, d+'/audio.wav', nom, True)); L = P.map(_par, J, chunksize=1); q.get()
        open(d+'/l.txt', 'w').write(''.join(f"file '{p}'\n" for p in L)); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', d+'/l.txt', '-itsoffset', '0.0667', '-i', d+'/audio.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', sal], check=True); print(nom, 'listo', int(time.time()-t0), 's', flush=True)
