# viste a cada personaje una vez y lo guarda en kit/real/NOMBRE.blend   uso: real_gente.py nombre [nombre...]
from real import *
from acciones import KN
W = (.70, .66, .58); OSC = (.050, .040, .036); GR = (.17, .15, .13)
cuero = lambda: pbr('cuero', (.035, .018, .014), .42, 0, .5, 9, .5, .6)
acero = lambda: pbr('acero', (.62, .62, .64), .22, 1, .05, 30, .12)
def diablo(ab, su):
    pv, O = persona(P(lean=4, head=10, a1=18, b1=26, e1=20, a2=14, b2=26, e2=20, h1=6, h2=-6), (tela('t', (.045, .022, .018)), tela('m', (.030, .018, .016), 2), tela('v', OSC), cuero(), cuero()), 4, velo=False, viento=(-.3, .2), ancho=1.18, rol=dict(cabeza='cuernos', cara=0))
    for q in alas_cuero(cuero(), cuero_ala(), ab, su): q.parent = pv
G = {
 'profeta': lambda: persona(P(lean=1, a1=28, e1=42, a2=2, h1=8, h2=-8), (tela('t', (.30, .235, .165)), tela('m', (.105, .066, .045), 1.5), tela('v', (.40, .33, .25)), piel(), madera()), 3, baston=True, viento=(-.25, .5)),
 'jesus': lambda: persona(P(lean=0, a1=10, b1=16, e1=16, a2=8, b2=16, e2=14, h1=3, h2=-3), (tela('t', W), tela('m', (.62, .57, .48), 1.3), tela('v', W), piel(), madera()), 5),
 'sombra1': lambda: persona(P(lean=2, head=8, a1=6, a2=4), (tela('t', GR), tela('m', OSC, 1.6), tela('v', OSC, 1.4), piel('p', (.10, .08, .07)), madera()), 8),
 'sombra2': lambda: persona(P(lean=8, head=20, a1=22, e1=60, a2=18, e2=66, h1=10, h2=-6), (tela('t', OSC), tela('m', GR, 1.6), tela('v', (.10, .085, .075), 1.4), piel('p', (.10, .08, .07)), madera()), 13, viento=(.2, .3)),
 'sombra3': lambda: persona(P(lean=4, head=-6, a1=60, b1=20, e1=30, a2=5, h1=9, h2=-9), (tela('t', (.12, .10, .085)), tela('m', (.075, .06, .052), 1.6), tela('v', GR, 1.4), piel('p', (.10, .08, .07)), madera()), 21),
 'yace': lambda: yacente(tela('lino', (.60, .54, .45), 1.1, (.60, .54, .45))), 'yace_suelo': lambda: yacente(tela('lino', (.60, .54, .45), 1.1, (.5, .42, .33)), False),
 'miguel': lambda: persona(P(lean=-2, a1=62, b1=8, e1=12, a2=-14, b2=26, h1=16, k1=6, h2=-16, k2=6), (tela('t', W), tela('m', (.66, .64, .60), 1.2), tela('v', W), piel(), acero()), 5, velo=False, viento=(-.5, .3), rol=dict(cabeza='pelo', arma='espada')),
 'diablo': lambda: diablo(1.0, 0), 'diablo_vuela': lambda: diablo(1.05, .55),
 'miguel2': lambda: persona(P(lean=-2, a1=70, b1=10, e1=14, a2=-10, b2=30, h1=12, k1=6, h2=-12, k2=6), (tela('t', W), tela('m', (.66, .64, .60), 1.2), tela('v', W), piel(), acero()), 5, viento=(-.5, .3), rol=dict(arma='espada')),
 'profeta_rod': lambda: persona(P(**{**KN, 'lean': 22, 'head': 34, 'a1': 30, 'e1': 40, 'a2': 26, 'e2': 44}), (tela('t', (.30, .235, .165)), tela('m', (.105, .066, .045), 1.5), tela('v', (.40, .33, .25)), piel(), madera()), 3, tunica=False, lm=1.25),
 'rodillas': lambda: persona(P(**{**KN, 'lean': 30, 'head': 40, 'a1': 50, 'e1': 70, 'a2': 48, 'e2': 74}), (tela('t', GR), tela('m', (.13, .10, .08), 1.6), tela('v', (.20, .16, .125), 1.3), piel('p', (.16, .10, .07)), madera()), 9, tunica=False, lm=1.25),
 'camina': lambda: persona(P(lean=5, h1=22, k1=8, h2=-20, k2=22, a1=-12, e1=20, a2=16, e2=26), (tela('t', (.36, .32, .27)), tela('m', (.22, .19, .16), 1.4), tela('v', (.40, .36, .30)), piel(), madera()), 11, viento=(-.4, .1), vuelo=1.6),
 'jesus_anda': lambda: persona(P(lean=4, h1=20, k1=8, h2=-18, k2=20, a1=-10, e1=16, a2=14, e2=20), (tela('t', W), tela('m', (.62, .57, .48), 1.3), tela('v', W), piel(), madera()), 5, viento=(-.45, .1), vuelo=1.6),
 'jesus_abre': lambda: persona(P(lean=-2, a1=20, b1=62, e1=10, a2=20, b2=62, e2=10, h1=3, h2=-3), (tela('t', W), tela('m', (.62, .57, .48), 1.3), tela('v', W), piel(), madera()), 5, viento=(-.2, 0)),
 'mira': lambda: persona(P(lean=-4, head=-32, a1=10, a2=6), (tela('t', (.26, .21, .16)), tela('m', (.16, .12, .09), 1.6), tela('v', (.32, .26, .20), 1.3), piel('p', (.20, .12, .08)), madera()), 17),
 'guardia': lambda: persona(P(lean=0, a1=24, b1=14, e1=60, a2=6, h1=5, h2=-5), (tela('t', (.18, .035, .025)), tela('m', (.16, .025, .02), 1.6), tela('v', OSC), piel('p', (.16, .10, .07)), acero()), 7, velo=False, ancho=1.12, rol=dict(cabeza='casco', arma='lanza', cara=0)),
 'moderno': lambda: persona(P(lean=5, head=30, a1=26, e1=80, a2=20, e2=84, b1=8, b2=8, h1=6, h2=-6, k1=2, k2=5), (tela('t', (.05, .055, .07), 1.3, (.05, .055, .07)), tela('m', (.05, .055, .07)), tela('v', (.09, .09, .10), .8, (.09, .09, .10)), tela('ropa', (.05, .055, .07), 1.2, (.05, .055, .07)), acero()), 15, manto=False, velo=True, bajo=0.78, vl=.62, ancho=1.06, camp=.16),
 'moderno2': lambda: persona(P(lean=5, head=30, a1=26, e1=80, a2=20, e2=84, b1=8, b2=8, h1=7, h2=-6, k1=2, k2=5), (tela('t', (.14, .09, .055), 1.3, (.14, .09, .055)), tela('m', (.14, .09, .055)), tela('v', (.05, .05, .06), .8, (.05, .05, .06)), tela('ropa', (.14, .09, .055), 1.2, (.14, .09, .055)), acero()), 16, manto=False, velo=False, bajo=0.68, vl=.62, ancho=1.06, camp=.16),
 'moderno3': lambda: persona(P(lean=5, head=30, a1=26, e1=80, a2=20, e2=84, b1=8, b2=8, h1=8, h2=-6, k1=2, k2=5), (tela('t', (.10, .11, .12), 1.3, (.10, .11, .12)), tela('m', (.10, .11, .12)), tela('v', (.16, .05, .045), .8, (.16, .05, .045)), tela('ropa', (.10, .11, .12), 1.2, (.10, .11, .12)), acero()), 17, manto=False, velo=True, bajo=0.5800000000000001, vl=.62, ancho=1.06, camp=.16),
 'pisa': lambda: persona(P(lean=3, h1=24, k1=6, h2=-14, k2=18, a1=-8, e1=18, a2=14, e2=20), (tela('t', (.30, .235, .165)), tela('m', (.105, .066, .045), 1.5), tela('v', (.40, .33, .25)), piel(), madera()), 11, viento=(-.3, .1), vuelo=1.5, bajo=.27, manto=False),
}
if __name__ == '__main__':
    for nm in sys.argv[1:]: s = start(100, 24, (.05, .05, .06), 1); s.render.threads_mode = 'FIXED'; s.render.threads = 1; G[nm](); guarda(nm); print(nm, 'ok', flush=True)
