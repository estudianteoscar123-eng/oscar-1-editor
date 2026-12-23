# Catálogo de acciones. uso: python acciones.py DIR k n [filtro] [--test]  (reparte entre n procesos)
from humano import *
R_ = dict
ROL = R_(profeta=R_(largo=1, cabeza='capucha', barba=1, manga=.9, arma2=None, arma='baston'), pueblo=R_(largo=1, cabeza='velo', manga=.8), hombre=R_(largo=.8, cabeza='pelo', barba=.6, manga=.7), nino=R_(largo=.6, cabeza='corto', manga=.4),
  soldado=R_(largo=.12, cabeza='casco', manga=.1, capa=.8, arma='espada', escudo=1, ancho=1.12), lancero=R_(largo=.12, cabeza='casco', manga=.1, capa=.6, arma='lanza', escudo=1, ancho=1.12), rey=R_(largo=1, cabeza='corona', barba=.8, manga=.8, capa=1.12, ancho=1.1),
  heroe=R_(largo=.35, cabeza='pelo', manga=.2, capa=.9, arma='espada'), demonio=R_(largo=.30, cabeza='cuernos', manga=.05, ancho=1.25, arma='espada', alas=1), moderno=R_(largo=0, cabeza='corto', manga=.35, ancho=1.06), celular=R_(largo=0, cabeza='corto', manga=.35, ancho=1.06, arma='telefono'), muchacha=R_(largo=0, cabeza='pelo', manga=.3, ancho=.95))
def paso(amp, kn, ln, wind, arm=1.0, extra=None):          # ciclo de caminar / correr
    def f(q):
        a = 2*math.pi*q; s, c = math.sin(a), math.cos(a); d = P(lean=ln, h1=amp*s+ln*.4, h2=-amp*s+ln*.4, k1=6+kn*max(0, math.cos(a))**1.3, k2=6+kn*max(0, -math.cos(a))**1.3, a1=-amp*.8*arm*s, a2=amp*.8*arm*s, e1=18+amp*.5, e2=18+amp*.5, tw=-s*amp*.25, wind=wind+3*math.sin(2*a))
        d.update(extra or {}); return d
    return f
quieto = lambda **k: (lambda q: P(**{**k, 'wind': k.get('wind', 8)+4*math.sin(6.283*q), 'lean': k.get('lean', 2)+.8*math.sin(6.283*q), 'a1': k.get('a1', 8)+1.5*math.sin(6.283*q)}))
K = lambda *ks: (lambda q: keys(ks, q))
G0 = P(lean=8, h1=28, k1=26, h2=-24, k2=12, a1=70, e1=50, a2=48, e2=70, tw=-15, wind=10); G1 = P(lean=-12, h1=18, k1=22, h2=-30, k2=8, a1=205, e1=40, a2=60, e2=60, tw=-42, wind=4, x=-.06); G2 = P(lean=30, h1=52, k1=46, h2=-38, k2=6, a1=42, e1=8, a2=-10, e2=50, tw=38, wind=46, x=.42); G3 = P(lean=20, h1=46, k1=42, h2=-32, k2=10, a1=30, e1=24, a2=20, e2=60, tw=20, wind=18, x=.40)
KN = P(lean=10, h1=88, k1=92, h2=-4, k2=86, a1=40, e1=70, a2=40, e2=70, head=26, wind=2)
A = {
 'soldado_correr': (16, paso(44, 78, 16, 52, .5, R_(a1=60, e1=60))), 'soldado_guardia': (12, lambda q: mixp(G0, P(**{**G0, 'lean': 11, 'wind': 16, 'k1': 32, 'k2': 18}), .5-.5*math.cos(6.283*q))), 'soldado_golpe': (20, K((0, G0), (.34, G1), (.55, G2, 'in'), (.72, G3, 'out'), (1, G0))),
 'soldado_bloqueo': (14, K((0, G0), (.25, P(lean=-10, h1=30, k1=30, h2=-34, k2=20, a1=20, e1=60, a2=95, e2=72, tw=30, wind=14, x=-.1), 'out'), (.6, P(lean=-15, h1=34, k1=40, h2=-38, k2=24, a1=15, e1=60, a2=98, e2=74, tw=32, wind=30, x=-.30), 'out'), (1, G0))),
 'soldado_caer': (20, K((0, G0), (.22, P(lean=-22, h1=30, k1=14, h2=-10, k2=20, a1=110, e1=30, a2=100, e2=20, head=-20, wind=40, x=-.2), 'out'), (.7, P(lean=-10, h1=50, k1=40, h2=20, k2=40, a1=130, e1=20, a2=120, e2=20, head=-12, wind=60, roll=-72, x=-.75, z=.12), 'in'), (1, P(lean=0, h1=14, k1=20, h2=-2, k2=24, a1=150, e1=16, a2=140, e2=14, head=-6, wind=6, roll=-88, x=-.95, z=.26), 'out'))),
 'lancero_firme': (12, quieto(a1=28, e1=62, a2=20, e2=80)), 'lancero_marcha': (18, paso(26, 46, 5, 16, .3, R_(a1=28, e1=62, a2=20, e2=80))),
 'heroe_guardia': (12, lambda q: mixp(G0, P(**{**G0, 'lean': 12, 'wind': 26}), .5-.5*math.cos(6.283*q))), 'heroe_golpe': (20, K((0, G0), (.34, G1), (.55, G2, 'in'), (.72, G3, 'out'), (1, G0))), 'heroe_correr': (16, paso(48, 84, 20, 62)),
 'heroe_salto': (22, K((0, P(lean=26, h1=60, k1=80, h2=20, k2=70, a1=-30, e1=30, a2=-40, e2=20, wind=12)), (.3, P(lean=10, h1=70, k1=90, h2=-30, k2=60, a1=200, e1=30, a2=150, e2=30, wind=-10, z=1.0, x=.6, air=1), 'out'), (.6, P(lean=20, h1=80, k1=80, h2=-10, k2=80, a1=190, e1=20, a2=120, e2=40, wind=70, z=.9, x=1.3, air=1)), (.8, P(lean=42, h1=70, k1=84, h2=-30, k2=20, a1=40, e1=6, a2=-20, e2=40, wind=88, x=1.9), 'in'), (1, P(lean=36, h1=74, k1=90, h2=-34, k2=24, a1=30, e1=10, a2=-10, e2=40, wind=20, x=1.95), 'out'))),
 'profeta_quieto': (12, quieto(a1=32, e1=52, wind=10)), 'profeta_caminar': (20, paso(20, 34, 5, 14, .4, R_(a1=30, e1=50))), 'profeta_alza': (20, K((0, P(a1=32, e1=52, a2=6)), (.6, P(a1=128, e1=24, a2=140, e2=20, b1=26, b2=30, lean=-8, head=-22, wind=26), 'out'), (1, P(a1=132, e1=20, a2=146, e2=16, b1=28, b2=32, lean=-9, head=-24, wind=34)))),
 'hombre_quieto': (12, quieto()), 'hombre_caminar': (20, paso(22, 40, 4, 12)), 'hombre_arrodilla': (20, K((0, P()), (.45, P(lean=26, h1=70, k1=80, h2=-6, k2=60, a1=30, e1=50, a2=30, e2=50, head=20, wind=20)), (1, KN))), 'hombre_ora': (12, lambda q: P(**{**KN, 'a1': 58, 'e1': 88, 'a2': 58, 'e2': 88, 'b1': -20, 'b2': -20, 'wind': 2+2*math.sin(6.283*q), 'lean': 12+1.2*math.sin(6.283*q)})), 'hombre_senala': (16, K((0, P()), (.5, P(a1=98, e1=2, lean=6, tw=-20, h1=16, h2=-14, head=-4, wind=20), 'out'), (1, P(a1=96, e1=4, lean=5, tw=-18, h1=16, h2=-14, head=-4, wind=12)))), 'hombre_huye': (16, paso(46, 80, 18, 40)),
 'hombre_cubre': (14, K((0, P()), (.5, P(lean=-16, h1=22, k1=26, h2=-20, k2=20, a1=108, e1=74, a2=112, e2=70, head=-10, wind=46), 'out'), (1, P(lean=-18, h1=24, k1=30, h2=-22, k2=22, a1=110, e1=76, a2=114, e2=72, head=-10, wind=58)))),
 'pueblo_quieto': (12, quieto(wind=10)), 'pueblo_caminar': (20, paso(18, 30, 4, 12, .5)), 'pueblo_mira': (14, K((0, P()), (1, P(head=-34, lean=-8, a1=40, e1=60, b1=20, wind=18)))), 'pueblo_ora': (12, lambda q: P(**{**KN, 'a1': 58, 'e1': 88, 'a2': 58, 'e2': 88, 'b1': -20, 'b2': -20, 'wind': 2+2*math.sin(6.283*q)})),
 'nino_quieto': (12, quieto(head=-14)), 'nino_caminar': (16, paso(24, 40, 4, 8)),
 'rey_quieto': (12, quieto(wind=14, a1=20, e1=40)), 'rey_senala': (16, K((0, P(wind=12)), (.5, P(a1=100, e1=0, lean=8, tw=-24, h1=20, h2=-16, wind=34), 'out'), (1, P(a1=98, e1=2, lean=7, tw=-22, h1=20, h2=-16, wind=22)))), 'rey_caminar': (20, paso(20, 34, 2, 24, .6)), 'rey_cae': (20, K((0, P(wind=12)), (.4, P(lean=24, h1=60, k1=80, h2=-6, k2=70, a1=70, e1=60, a2=20, head=20, wind=30), 'in'), (1, P(lean=46, h1=88, k1=100, h2=-2, k2=92, a1=60, e1=10, a2=54, e2=8, head=34, wind=4), 'out'))),
 'demonio_guardia': (12, lambda q: mixp(P(**{**G0, 'lean': 16}), P(**{**G0, 'lean': 21, 'k1': 34}), .5-.5*math.cos(6.283*q))), 'demonio_golpe': (20, K((0, G0), (.34, G1), (.55, G2, 'in'), (.72, G3, 'out'), (1, G0))), 'demonio_cae': (20, K((0, G0), (.25, P(lean=-24, h1=30, k1=14, h2=-10, k2=20, a1=120, e1=30, a2=110, e2=20, head=-24, x=-.2), 'out'), (1, P(lean=0, h1=14, k1=20, h2=-2, k2=24, a1=150, e1=16, a2=140, e2=14, head=-6, roll=-88, x=-.95, z=.26), 'in'))),
 'moderno_quieto': (12, quieto()), 'moderno_caminar': (20, paso(24, 44, 3, 0)), 'moderno_mira': (16, K((0, P()), (1, P(head=-32, lean=-7, a1=4, a2=-6)))), 'moderno_rodillas': (20, K((0, P(head=12)), (.5, P(lean=20, h1=66, k1=78, h2=-4, k2=60, head=20)), (1, P(**{**KN, 'a1': 26, 'e1': 20, 'a2': 24, 'e2': 20, 'head': 34})))), 'moderno_sentado': (12, lambda q: P(lean=24+1.2*math.sin(6.283*q), h1=92, k1=88, h2=86, k2=80, a1=46, e1=74, a2=44, e2=78, head=30)), 'celular_quieto': (12, quieto(a1=38, e1=74, head=24, lean=6)), 'celular_baja': (18, K((0, P(a1=38, e1=74, head=24, lean=6)), (1, P(a1=6, e1=10, head=-24, lean=-4)))), 'muchacha_quieta': (12, quieto(head=6)), 'muchacha_caminar': (20, paso(24, 44, 3, 0)),
}
VISTAS = {'esp': (-104, 'profeta_quieto profeta_alza profeta_caminar hombre_quieto hombre_caminar pueblo_quieto pueblo_mira pueblo_caminar lancero_firme rey_quieto moderno_quieto moderno_mira moderno_caminar nino_quieto soldado_guardia hombre_arrodilla'.split()),
          'fre': (76, 'rey_quieto demonio_guardia profeta_quieto lancero_firme lancero_marcha hombre_quieto pueblo_quieto celular_quieto soldado_correr heroe_guardia'.split())}
AZ = {a: -28 for a in A}
for v, (az, L) in VISTAS.items():
    for a in L: A[a+'_'+v] = A[a]; AZ[a+'_'+v] = az
if __name__ == '__main__':
    import json
    out, k, n = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); flt = [a for a in sys.argv[4:] if a != '--test']; test = '--test' in sys.argv
    jobs = [(a, i, 0) for a in A if not flt or any(q in a for q in flt) for i in range(A[a][0])] if not test else [(a, int(A[a][0]*f), 0) for a in A if not flt or any(q in a for q in flt) for f in (.0, .55, .95)]
    jobs.sort(key=lambda j: AZ[j[0]]); jobs = jobs[k::n]; last = None; off = {}
    for a, i, _ in jobs:
        p = f'{out}/{a}_{i:02d}.png'; oj = p[:-4]+'.json'
        if os.path.exists(oj): continue
        rol = ROL[a.split('_')[0]]; nf, fn = A[a]; loop = any(q in a for q in ('caminar', 'correr', 'marcha', 'quiet', 'firme', 'guardia', 'huye', 'ora', 'sentado')); q = i/nf if loop else i/(nf-1)
        if last != AZ[a]: s, m = escena(900, 900, 2.62, 1.22, 1, 14, az=AZ[a]); s.cycles.use_denoising = False; last = AZ[a]
        limpia(); s.cycles.seed = i; o, pv = humano(fn(q), rol, m, q, 1+len(a) % 5); d = centra(o, pv); render(p); json.dump(d, open(oj, 'w'))
