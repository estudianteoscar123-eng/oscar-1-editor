# Prueba de movimiento: un ser de luz aletea sobre un ejército en sombra.
from motor import *
bgr = lambda r, g, b: np.array([b, g, r], np.float32)
FOG = bgr(.62, .44, .31); WARM = bgr(1, .66, .34)
class Angel:
    def __init__(s, pz):
        s.body = load(pz+'/cuerpo.png'); s.wing = load(pz+'/ala.png'); s.wing[..., :3] **= 1.35; s.wing[..., :3] *= np.array([.66, .88, 1.0], np.float32); s.body = cv2.resize(s.body, None, fx=.6, fy=.6, interpolation=cv2.INTER_AREA)
        a = s.body[..., 3:]; c = s.body[..., :3]/np.maximum(a, 1e-3); c = np.clip((c-.35)/.55, 0, 1)**1.8; hh = np.arange(len(c), dtype=np.float32)[:, None, None]/len(c)
        a = a*np.clip((.97-hh)/.38, 0, 1)**.8; s.body = np.dstack([c*np.array([.70, .88, .98], np.float32)*a, a]).astype(np.float32)   # pliegues visibles; el manto se deshace en luz
        sol = [load(f'{pz}/s{i}.png') for i in range(3)]; r = np.random.default_rng(5); s.rows = []
        for k in range(14):                                   # filas: k=0 al fondo … 10 adelante
            z = 36*(.80**k)+1.35; px = min(1.0, 3.6/z*1.0); hh = int(1000*px)+8; ww = 2600; strip = np.zeros((hh, ww, 4), np.float32)
            step = 1.12*328*px; n = int(ww/step)+2
            for i in range(n):
                x = i*step+(k % 2)*step*.5+r.normal(0, step*.07); c = abs(x-ww/2)
                if c < .95*328*px+24: continue
                sp = sol[r.integers(3)]; q = px*r.uniform(.95, 1.05); fl = -1 if r.random() < .5 else 1
                sp2 = sp[:, ::fl]; M = mat(210, 966, x, hh-4-34*px, q); a = cv2.warpAffine(cv2.resize(sp2, None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA) if q < .5 else sp2, M @ np.diag([2, 2, 1]) if q < .5 else M, (ww, hh)); strip[:] = strip*(1-a[..., 3:])+a
            f = np.clip((z-3.4)/26, 0, .93)**.8; strip[..., :3] = strip[..., :3]*(1-f)+FOG*.62*f*strip[..., 3:]
            strip[..., :3] += bgr(.010, .018, .040)*strip[..., 3:]; s.rows.append((z, px, strip))
        s.n1 = fbm(1024, 2048, 4, 7, 1); s.n2 = fbm(1024, 2048, 7, 6, 2); s.gt = fbm(2048, 2048, 22, 6, 9)
        y = np.linspace(0, 1, H, dtype=np.float32)[:, None, None]; s.sky = bgr(.045, .075, .17)*(1-y)**1.2+bgr(.36, .24, .175)*np.exp(-((y-.60)/.24)**2)+bgr(.03, .02, .02)*y
        s.p = r.random((150, 6)).astype(np.float32)
        s.fr = np.arange(H-1180, dtype=np.float32)
    def tex(s, n, t, vx, vy, sx, sy, h=H//4, w=W//4, y0=0):
        M = np.float32([[sx*4, 0, (t*vx) % 2048], [0, sy*4, y0+(t*vy)]]); return cv2.warpAffine(n, M, (w, h), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_WRAP)
    def frame(s, f):
        t = f/FPS; push = t*.17; cam = np.sin(t*.5)*.10; HZ = 1130; ax = 540-cam*40; bob = np.sin(t*2.1)*9; ay = 770-push*14+bob; Z = 1+push*.05
        fl = 1+.05*np.sin(t*7.3)+.035*np.sin(t*12.7+1)
        img = np.repeat(s.sky, W, 1).copy()
        c1 = s.tex(s.n1, t, 26, 4, 1.0, .75); c2 = s.tex(s.n2, t, -44, 6, 1.1, .6); Y, X = np.mgrid[0:H//4, 0:W//4].astype(np.float32)
        d = np.hypot((X-ax/4)/150, (Y-ay/4)/150); halo = np.exp(-d*1.6)*.80*fl; cloud = np.clip(c1*.75+c2*.6-.42, 0, 1)
        beam = np.exp(-((X-ax/4)/(16+np.maximum(0, Y)*.055))**2)*np.clip(1-Y/(ay/4)*.55, 0, 1)*(.55+.45*c2)*.42
        L = halo*(.45+.85*cloud)+beam; img += cv2.resize((cloud*.16*np.exp(-((Y-250)/170)**2))[..., None]*FOG+L[..., None]*WARM*.62, (W, H), interpolation=cv2.INTER_LINEAR)
        # alas: tres tiempos (hombro, demora de la punta, giro en perspectiva)
        ph = t*2.9; up = np.sin(ph); S = .47*Z
        for sd in (-1, 1):
            M = mat(66, 875, ax+sd*12*Z, ay-52*Z, S, sd*(-.10*up-.05), sd*(1-.10*max(0, -np.sin(ph+.6))), 0); put(img, s.wing, M, .96, .92*fl)
        put(img, s.body, mat(270, 866*.62, ax, ay, .50*Z, .012*np.sin(t*1.3), 1, .015*np.sin(t*2.1+.5)), 1, .95*fl)
        hx, hy = ax, ay-.275*866*.50*Z*1.62; e = np.arange(-110, 111, dtype=np.float32); x0, y0 = int(hx)-110, int(hy)-110; img[y0:y0+221, x0:x0+221] += (np.exp(-(e[:, None]**2+e[None]**2)/1500)*.75*fl)[..., None]*bgr(1, .86, .62)
        # suelo en perspectiva con reflejo de la luz
        gy = np.arange(HZ, H, dtype=np.float32); zz = 260/(gy-HZ+6); mx = (xx[HZ:]-540)*zz[:, None]*1.7+1024+cam*60; my = np.repeat((zz*420+push*150)[:, None], W, 1)
        g = cv2.remap(s.gt, mx.astype(np.float32), my.astype(np.float32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP); sp = np.clip(g*2.3-.95, 0, 1)**1.6
        wd = 60+(gy-HZ)*.34; ref = np.exp(-((xx[HZ:]-ax)/wd[:, None])**2)*(1-(gy-HZ)[:, None]/1150); base = (.05+.10*g)*np.exp(-(gy-HZ)[:, None]/420)
        near = np.clip(1-(gy-HZ)[:, None]/90, 0, 1)
        img[HZ:] = (base[..., None]*FOG*1.1+(ref*(sp*1.05+.10)*fl)[..., None]*WARM)*(1-near[..., None])+img[HZ:]*near[..., None]
        # filas del ejército con niebla entre ellas
        for k, (z, px, st) in enumerate(s.rows):
            zc = z-push*1.0; q = z/zc; y = HZ+ (1500/zc)*.92+6; sway = np.sin(t*1.6+k*1.3)*.006
            put(img, st, mat(1300, st.shape[0]-34*px, 540-cam*620/zc, y, q, 0, 1, sway))
            if k in (3, 6, 9, 11):
                y0 = int(max(0, y-190-k*18)); hh = 300+k*20; n = s.tex(s.n2, t+k*3, 60+k*16, 0, 1.0-.05*k, .8, hh//4, W//4, k*170); b = np.clip(np.sin(np.linspace(0, np.pi, hh//4, dtype=np.float32)), 0, 1)[:, None]**1.3
                m = cv2.resize(np.clip(n*1.5-.52, 0, 1)*b, (W, hh)); e = min(H, y0+hh); m = m[:e-y0, :, None]*(.42-.03*k); r = img[y0:e]; r *= 1-m; r += m*FOG*.95
        # rayos y chispas
        q4 = cv2.resize(img, (W//4, H//4), interpolation=cv2.INTER_AREA); hi = np.clip(q4-.30, 0, 1.1); ry = rays(hi, ax/4, ay/4-10); img += cv2.resize(ry, (W, H), interpolation=cv2.INTER_LINEAR)*.30
        for a, b, c, e, g_, h in s.p:
            zz_ = .35+c*1.4; yp = (b*2100-t*(40+70*e)*zz_) % 2100-90; xp = (a*1300-110+np.sin(t*(.6+e)+g_*6)*40*zz_-cam*90*zz_) ; v = (.35+.65*np.sin(t*(2+4*e)+h*6)**2)
            r = 1.0+zz_*1.6 if c < .92 else 9+e*9; i = v*(.85 if c < .92 else .13)
            R_ = int(r*3)+1; x0, y0 = int(xp), int(yp)
            if R_ <= x0 < W-R_ and R_ <= y0 < H-R_:
                u = np.arange(-R_, R_+1, dtype=np.float32); k = np.exp(-(u[:, None]**2+u[None]**2)/(r*r*1.1))*i; img[y0-R_:y0+R_+1, x0-R_:x0+R_+1] += k[..., None]*bgr(1, .62, .26)
        return finish(img, f, .62)
if __name__ == '__main__':
    pz, out = sys.argv[1], sys.argv[2]
    if out.endswith('.png'):
        a = time.time(); s = Angel(pz); b = time.time(); im = s.frame(int(sys.argv[3])); print('carga', round(b-a, 1), 'cuadro', round(time.time()-b, 2)); cv2.imwrite(out, im)
    else: a = time.time(); video('esc_angel', 'Angel', pz, int(sys.argv[3]), out); print('segundos', round(time.time()-a, 1))
