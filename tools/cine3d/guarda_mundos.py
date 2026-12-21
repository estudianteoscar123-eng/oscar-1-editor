# mundos de alta (16 bits) -> kit ligero: luz en raíz cuadrada 8 bits webp + profundidad 16 bits png
import cv2, numpy as np, glob, sys, os
d, o = sys.argv[1:3]
for f in glob.glob(d+'/*_luz.png'):
    n = os.path.basename(f)[:-8]; p = f'{d}/{n}_prof.png'
    if os.path.exists(f'{o}/{n}_luz.webp') or not (os.path.exists(p) or n == 'cielo') : continue
    a = cv2.imread(f, -1).astype(np.float32)/65535; g = np.random.default_rng(1).uniform(-.5, .5, a.shape[:2])[..., None]; c = np.sqrt(np.clip(a[..., :3], 0, 1))*255; cv2.imwrite(f'{o}/{n}_luz.webp', np.dstack([np.clip(c+g*.6+.5, 0, 255), a[..., 3:]*255+.5]).astype(np.uint8), [cv2.IMWRITE_WEBP_QUALITY, 96])
    if os.path.exists(p): cv2.imwrite(f'{o}/{n}_prof.png', cv2.imread(p, -1), [cv2.IMWRITE_PNG_COMPRESSION, 9])
    if os.path.exists(f'{o}/{n}_luz.png'): os.remove(f'{o}/{n}_luz.png')
    if n == 'cielo' and os.path.exists(f'{o}/cielo_prof.png'): os.remove(f'{o}/cielo_prof.png')
    print(n, os.path.getsize(f'{o}/{n}_luz.webp')//1024, 'KB')
