# viste a cada personaje una vez y lo guarda en kit/real/NOMBRE.blend   uso: real_gente.py nombre [nombre...]
from real import *
W = (.70, .66, .58); OSC = (.050, .040, .036); GR = (.17, .15, .13)
cuero = lambda: pbr('cuero', (.035, .018, .014), .42, 0, .5, 9, .5, .6)
acero = lambda: pbr('acero', (.62, .62, .64), .22, 1, .05, 30, .12)
G = {
 'profeta': lambda: persona(P(lean=1, a1=28, e1=42, a2=2, h1=8, h2=-8), (tela('t', (.30, .235, .165)), tela('m', (.105, .066, .045), 1.5), tela('v', (.40, .33, .25)), piel(), madera()), 3, baston=True, viento=(-.25, .5)),
 'jesus': lambda: persona(P(lean=0, a1=10, b1=16, e1=16, a2=8, b2=16, e2=14, h1=3, h2=-3), (tela('t', W), tela('m', (.62, .57, .48), 1.3), tela('v', W), piel(), madera()), 5),
 'sombra1': lambda: persona(P(lean=2, head=8, a1=6, a2=4), (tela('t', GR), tela('m', OSC, 1.6), tela('v', OSC, 1.4), piel('p', (.10, .08, .07)), madera()), 8),
 'sombra2': lambda: persona(P(lean=8, head=20, a1=22, e1=60, a2=18, e2=66, h1=10, h2=-6), (tela('t', OSC), tela('m', GR, 1.6), tela('v', (.10, .085, .075), 1.4), piel('p', (.10, .08, .07)), madera()), 13, viento=(.2, .3)),
 'sombra3': lambda: persona(P(lean=4, head=-6, a1=60, b1=20, e1=30, a2=5, h1=9, h2=-9), (tela('t', (.12, .10, .085)), tela('m', (.075, .06, .052), 1.6), tela('v', GR, 1.4), piel('p', (.10, .08, .07)), madera()), 21),
 'yace': lambda: yacente(tela('lino', (.60, .54, .45), 1.1, (.60, .54, .45))), 'yace_suelo': lambda: yacente(tela('lino', (.60, .54, .45), 1.1, (.5, .42, .33)), False),
 'miguel': lambda: persona(P(lean=-2, a1=62, b1=8, e1=12, a2=-14, b2=26, h1=16, k1=6, h2=-16, k2=6), (tela('t', W), tela('m', (.66, .64, .60), 1.2), tela('v', W), piel(), acero()), 5, velo=False, viento=(-.5, .3), rol=dict(cabeza='pelo', arma='espada')),
 'diablo': lambda: persona(P(lean=4, head=10, a1=18, b1=26, e1=20, a2=14, b2=26, e2=20, h1=6, h2=-6), (tela('t', (.045, .022, .018)), tela('m', (.030, .018, .016), 2), tela('v', OSC), cuero(), cuero()), 4, velo=False, viento=(-.3, .2), ancho=1.18, rol=dict(cabeza='cuernos', alas=1)),
}
if __name__ == '__main__':
    for nm in sys.argv[1:]: s = start(100, 24, (.05, .05, .06), 1); s.render.threads_mode = 'FIXED'; s.render.threads = 1; G[nm](); guarda(nm); print(nm, 'ok', flush=True)
