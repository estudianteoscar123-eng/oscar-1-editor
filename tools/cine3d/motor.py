# Motor rápido ZK: piezas 3D horneadas + cámara, niebla, rayos, fuego/chispas y acabado de cine por código (numpy/OpenCV).
# Cada cuadro depende solo de t, así que se reparte entre núcleos.
import cv2, numpy as np, subprocess, sys, os, time, multiprocessing as mp
cv2.setNumThreads(1)
W, H, FPS = 1080, 1920, 30

def fbm(h, w, base, octv=6, seed=0, pers=.55):
    """ruido de nubes repetible (tile) en 0..1"""
    r = np.random.default_rng(seed); o = np.zeros((h, w), np.float32); a = 1
    for k in range(octv):
        gy, gx = max(2, int(base*2**k*h/w)), int(base*2**k); g = r.random((gy, gx), np.float32); g = np.pad(g, 2, mode='wrap')
        sy, sx = h/gy, w/gx; big = cv2.resize(g, (int(round((gx+4)*sx)), int(round((gy+4)*sy))), interpolation=cv2.INTER_CUBIC)
        y0, x0 = int(round(2*sy)), int(round(2*sx)); o += a*big[y0:y0+h, x0:x0+w]; a *= pers
    o -= o.min(); return o/o.max()

def load(p):
    a = cv2.imread(p, cv2.IMREAD_UNCHANGED).astype(np.float32); a /= 65535 if a.max() > 255 else 255
    a[..., :3] *= a[..., 3:]; return a                       # premultiplicado

def put(img, spr, M, o=1.0, gain=1.0):
    """pega una pieza premultiplicada con matriz afín 2x3, solo en su recuadro (rápido)"""
    h, w = spr.shape[:2]; c = M @ np.array([[0, w, 0, w], [0, 0, h, h], [1, 1, 1, 1]], np.float64)
    x0, y0 = max(0, int(c[0].min())-1), max(0, int(c[1].min())-1); x1, y1 = min(img.shape[1], int(c[0].max())+2), min(img.shape[0], int(c[1].max())+2)
    if x1 <= x0 or y1 <= y0: return
    Q = M.copy(); Q[0, 2] -= x0; Q[1, 2] -= y0
    s = cv2.warpAffine(spr, Q, (x1-x0, y1-y0), flags=cv2.INTER_AREA if False else cv2.INTER_LINEAR)
    r = img[y0:y1, x0:x1]; r *= 1-s[..., 3:]*o; r += s[..., :3]*(o*gain)

def mat(px, py, x, y, s, rot=0, sx=1, shear=0):
    c, k = np.cos(rot)*s, np.sin(rot)*s; A = np.array([[c, -k], [k, c]]) @ np.array([[sx, shear], [0, 1]]); return np.hstack([A, (np.array([[x], [y]])-A @ np.array([[px], [py]]))])

def rays(src, cx, cy, n=6, dens=.55):
    """rayos volumétricos: desenfoque radial desde la luz sobre la imagen con sombras (1/4 de tamaño)"""
    a = src; k = 1.0
    for i in range(n):
        s = 1-dens/2**(n-i); M = np.float32([[s, 0, cx*(1-s)], [0, s, cy*(1-s)]])
        a = (a+cv2.warpAffine(a, M, (a.shape[1], a.shape[0]), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE))*.5
    return a

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); VIG = (1-np.clip(np.hypot((xx/W-.5)*1.05, yy/H-.5)-.34, 0, 1)*.9)[..., None]
GR = np.random.default_rng(1).normal(0, .011, (H+64, W+64, 1)).astype(np.float32)
def finish(img, f, bloom=1.0):
    q = cv2.resize(img, (W//4, H//4), interpolation=cv2.INTER_AREA); hi = np.clip(q-.6, 0, 1)*1.6
    b = (cv2.GaussianBlur(hi, (0, 0), 2.5)*.55+cv2.GaussianBlur(hi, (0, 0), 10)*.55+cv2.resize(cv2.GaussianBlur(cv2.resize(hi, None, fx=.25, fy=.25), (0, 0), 8), (W//4, H//4))*.6)*bloom
    b = np.clip(cv2.resize(b, (W, H), interpolation=cv2.INTER_LINEAR), 0, 1); np.clip(img, 0, 1, out=img); img = 1-(1-img)*(1-b)
    img = np.clip((img-.02)/.98, 0, 1); img = img*(img*(3-2*img)*.62+.38); g = img.mean(2, keepdims=True); img = g+(img-g)*1.18
    img *= VIG; dx, dy = (f*37) % 64, (f*23) % 64; img += GR[dy:dy+H, dx:dx+W]; return cv2.convertScaleAbs(img, alpha=255) if False else (np.clip(img, 0, 1)*255+.5).astype(np.uint8)

def _part(a):
    mod, cls, pz, f0, f1, out = a; import importlib; m = importlib.import_module(mod); sc = getattr(m, cls)(pz)
    p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-threads', '1', '-crf', '13', '-pix_fmt', 'yuv420p', out], stdin=subprocess.PIPE)
    for f in range(f0, f1): p.stdin.write(sc.frame(f).tobytes())
    p.stdin.close(); p.wait(); return out

def video(mod, cls, pz, n, out, procs=4):
    st = [n*i//procs for i in range(procs+1)]; jobs = [(mod, cls, pz, st[i], st[i+1], f'{out}.{i}.mp4') for i in range(procs)]
    with mp.get_context('spawn').Pool(procs) as P: parts = P.map(_part, jobs)
    open(out+'.txt', 'w').write(''.join(f"file '{os.path.abspath(p)}'\n" for p in parts))
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', out+'.txt', '-c', 'copy', out], check=True); [os.remove(p) for p in parts+[out+'.txt']]
