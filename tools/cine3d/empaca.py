# convierte lo horneado (16 bits lineal) en piezas ligeras del kit: raíz cuadrada 8 bits, recorte ajustado, webp. uso: empaca.py DIR DESTINO ppm orgx orgy
import cv2, numpy as np, json, glob, sys, os, re, collections
d, o, ppm, ox, oy = sys.argv[1], sys.argv[2], *map(float, sys.argv[3:6]); os.makedirs(o, exist_ok=True); G = collections.defaultdict(list)
for f in sorted(glob.glob(d+'/*.png')): G[re.sub(r'_\d\d\.png$', '', os.path.basename(f)).replace('.png', '')].append(f)
for n, F in G.items():
    if os.path.exists(f'{o}/{n}.json'): continue
    B, off, ims = [], [], []
    for f in F:
        a = cv2.imread(f, -1).astype(np.float32)/65535; al = a[..., 3]; ys, xs = np.where(al > .02); x0, x1, y0, y1 = max(0, xs.min()-2), xs.max()+3, max(0, ys.min()-2), ys.max()+3
        c = np.sqrt(np.clip(cv2.GaussianBlur(a[..., :3], (0, 0), .7), 0, 1)); c = np.dstack([cv2.bilateralFilter(cv2.medianBlur(c[..., i], 5), 9, .10, 4) for i in range(3)]); im = (np.dstack([c, al])*255+.5).astype(np.uint8)[y0:y1, x0:x1]; j = f[:-4]+'.json'; off.append(json.load(open(j)) if os.path.exists(j) else [0, 0]); B.append([int(x0), int(y0)]); ims.append(im)
    for i, im in enumerate(ims): cv2.imwrite(f'{o}/{n}_{i:02d}.webp' if len(ims) > 1 else f'{o}/{n}.webp', im, [cv2.IMWRITE_WEBP_QUALITY, 92])
    mt = F[0][:-4]; mt = re.sub(r'_\d\d$', '', mt)+'.meta'; M = json.load(open(mt)) if os.path.exists(mt) else dict(ppm=ppm, org=[ox, oy])
    json.dump(dict(off=off, box=B, ppm=M['ppm'], org=M['org']), open(f'{o}/{n}.json', 'w'))
print(len(G), 'piezas')
