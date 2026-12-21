# acabado de cine: bloom, contraste, viñeta y grano fino. uso: grade.py in.png out.png [cálido 0-1]
import sys, cv2, numpy as np
a = cv2.imread(sys.argv[1], cv2.IMREAD_UNCHANGED)[..., :3].astype(np.float32); a /= (65535 if a.max() > 255 else 255)
h, w = a.shape[:2]; k = w/1080
hi = np.clip(a-.62, 0, 1)*1.6
for s, g in ((10, .30), (40, .28), (130, .26)): a = 1-(1-a)*(1-np.clip(cv2.GaussianBlur(hi, (0, 0), s*k)*g*2, 0, 1))
a = np.clip((a-.035)/.965, 0, 1); a = a*a*(3-2*a)*.62+a*.38
l = a.mean(2, keepdims=True); a = np.clip(l+(a-l)*1.22, 0, 1)
sh = np.array([.030, .012, 0], np.float32); a = np.clip(a+sh*(1-l)**4, 0, 1)
y, x = np.mgrid[0:h, 0:w]; r = np.hypot((x/w-.5)*1.05, (y/h-.5)*1.0); a *= (1-np.clip(r-.32, 0, 1)*.95)[..., None]
n = np.random.default_rng(1).normal(0, .011, (h, w, 1)); a = np.clip(a+n*(1-l*.7), 0, 1)
cv2.imwrite(sys.argv[2], (a*255).astype(np.uint8))
