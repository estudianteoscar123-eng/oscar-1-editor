# acabado de cine: curva, separación de color, halo de película, grano y viñeta. uso: real_color.py entrada salida [ancho]
import cv2, numpy as np, sys
def acaba(im, seed=1, con=1.0, sat=1.08):
    a = im.astype(np.float32)/255; h, w = a.shape[:2]; k = w/1080; l = a.mean(2, keepdims=True)
    lo, hi = np.percentile(l, .4), np.percentile(l, 99.7); a = np.clip((a-lo*.85)/(max(hi, .55)-lo*.85), 0, 1.15); a = a*(1-.38*con)+.38*con*np.clip(a, 0, 1)**2*(3-2*np.clip(a, 0, 1))
    l = a.mean(2, keepdims=True); a = l+(a-l)*sat; a += (1-np.clip(l*2.2, 0, 1))*np.float32([.016, .006, -.004])*(1-l); hl = np.clip(a-.72, 0, 1)*2.2
    b = cv2.GaussianBlur(hl, (0, 0), 7*k)*.20+cv2.GaussianBlur(hl, (0, 0), 38*k)*.26; b *= np.float32([.72, .90, 1.12]); a = 1-(1-np.clip(a, 0, 1))*(1-np.clip(b, 0, 1))
    y, x = np.mgrid[0:h, 0:w]; v = 1-np.clip(np.hypot((x/w-.5)*.95, y/h-.5)-.36, 0, 1)*.85; a *= v[..., None]; r = np.random.default_rng(seed); g = cv2.GaussianBlur(r.normal(0, 1, (h, w)).astype(np.float32), (0, 0), max(.4, .75*k)); a += (g*.020*(1-.6*l[..., 0]))[..., None]
    return (np.clip(a, 0, 1)*255+.5).astype(np.uint8)
if __name__ == '__main__': i = cv2.imread(sys.argv[1]); w = int(sys.argv[3]) if len(sys.argv) > 3 else i.shape[1]; cv2.imwrite(sys.argv[2], acaba(cv2.resize(i, (w, round(i.shape[0]*w/i.shape[1])), interpolation=cv2.INTER_AREA if w < i.shape[1] else cv2.INTER_CUBIC)), [1, 94])
