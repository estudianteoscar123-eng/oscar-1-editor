# ZK60 · LOS CUATRO ÁNGELES ENCADENADOS (Ap 9:13-21). Mundo: el Éufrates de noche. Los ángeles son la única luz; el ejército es la única brasa.
from corto import *
def corto(T):
    noche = lambda **k: Luz(**{**dict(sol='#cfe0ff', cielo='#060e2a', horiz='#1c3a72', lado='#7f9cf0', luna='#5a78d8', emis='#9fc0ff', pos=(.5, .40), ksol=.45, ck=.55, cl=.35, cm=.42, nd=46), **k})
    fuego = lambda **k: Luz(**{**dict(sol='#ff8a4a', cielo='#16040a', horiz='#8a2a14', lado='#ff6a30', luna='#7a3a5a', emis='#ff6a18', pos=(.5, .44), ksol=.85, ck=.8, cl=.7, cm=.35, nd=44), **k})
    oro = lambda **k: Luz(**{**dict(sol='#fff0d0', cielo='#141c48', horiz='#8a6a7a', lado='#ffd8a0', luna='#7a8ad8', pos=(.5, .36), ksol=1., ck=.8, cl=.7, cm=.6, nd=60), **k})
    negra = lambda **k: noche(**{**dict(ksol=0, ck=.02, cl=.02, cm=.03, ch=.02, cc=.02, disco=0), **k})
    def ang(x, y, e, cad=1, bate=3, col='#eaf2ff', op=None, k=1., ala=1.12, z=0, n='pueblo_quieto_fre', abre=0, atras=0, **q):       # ángel de luz; sus cadenas bajan al agua
        o = dict(op=op) if op else {}; q = {**o, **q}; L = alado(n, x, y, e, z=z, ala=e*ala, rim=col, lum=(col, .55*k), brillo=.40*k, bate=bate, veloz=1.3, vel=7, abre=abre, **q)
        for a in L[:2]: a.lum = (col, .22*k); a.y += atras
        L += [Orbe(x, y-.05, z+1.60*e, .11*e, col, 1.5*k, **o), Orbe(x, y-.05, z+1.15*e, .40*e, col, .22*k, nucleo=0, **o)]
        if cad: L += [A('cadena', x+m*.78*e, y-.25, -.15, .30*e, m, giro=-m*g, ref=False, rim='#bcd0ff', bate=.8, veloz=1.1, **o) for m, g in ((-1, 27), (1, 27))]
        return L
    CU = ((-5.35, 11.5, 3.3), (-1.8, 11, 3.3), (1.8, 11, 3.3), (5.35, 11.5, 3.3)); cuatro = lambda dy=0, **k: [p for x, y, e in CU for p in ang(x, y+dy, e, **{**dict(ala=.72, abre=-9, atras=2.6), **k})]
    def vuela(x, y, e_, s_, z0, z1):
        L = alado('pueblo_quieto_fre', x, y, e_, ala=e_*1.05, rim='#fff2d6', brillo=.45, bate=15, veloz=2.4+.3*s_, vel=8, abre=8, sube=[(0, z0), (3.4, z1)])
        for a, k in zip(L, (.42, .42, .55)): a.lum = ('#ffeccc', k)
        return L
    N = [0, T('encadenados')-.06, T('No es una'), T('Está en'), T('Y el río'), T('es el Éufrates'), T('En la Biblia'), T('A los que'), T('Pero lo que da'), T('Es la fecha'), T('Están preparados'), T('Ese día'), T('Y una voz'), T('Desata'), T('Detrás'), T('doscientos')-.06, T('Caballos con'), T('echando')-.05, T('Muere una'), T('¿Y sabes'), T('Los que quedaron'), T('Lo vieron'), T('Ahora piensa'), T('En eso que'), T('mañana'), T('¿Qué más'), T('Tal vez'), T('Porque todavía'), T('tiempo'), T.fin+1]
    E = []; i = [0]
    def e(mundo, luz, cam, cosas, tr='corte', gig=None, sub=None, **k):
        a, b = N[i[0]], N[i[0]+1]; i[0] += 1; L = b-a; cam = [(0, cam[0]), (L, cam[1])] if isinstance(cam, tuple) else cam; o = {}
        if gig: o['gig'] = gig
        if sub: o['sub'] = sub
        E.append((a, Escena(mundo, luz, L, cam, cosas, **k), tr, o)); return L
    W_ = lambda p, k=1: T(p, k)-N[i[0]]
    # 0 GANCHO · contrapicado: el ángel de luz tira de sus cadenas, empujón de cámara
    e('rio_baja', noche(pos=(.5, .56), ksol=.6), [(0, dict(z=1.2, x=.3)), (.35, dict(z=5.2)), (1.4, dict(z=6.4))], ang(0, 9, 5.2, bate=9, k=1.15)+[Brasas(120, '#dfeaff', .8), Destello(.03, '#cfe0ff', .28, .22), Onda(.10, 0, 9, r=11, dur=1.1, col='#cfe0ff', polvo=0)], foco=22, tiembla=[(.04, 1.6), (.62, .7)], vapor=1.2)
    # 1 DETALLE · la muñeca encadenada, se tensa
    e('rio', noche(ksol=.3), (dict(z=2), dict(z=3.4)), ang(1.5, 12, 4.2), foco=[(0, 1.5), (1.1, 1.5), (1.7, 26)], cerca=[Cerca('grillete', .40, 1.02, .80, d=1.5, rim='#e6eeff', lum=('#dfe9ff', .16), va=[(0, 0, .10, 1), (.16, 0, 0, 1.03), (.30, .01, .02, 1.03), (.46, 0, -.01, 1.06), (2, .01, -.01, 1.08)])], vapor=1., tiembla=[(.14, .9), (.46, .6)])
    # 2 SOBRE EL HOMBRO · un hombre los descubre: son cuatro
    e('rio', noche(), (dict(z=0, x=.4), dict(z=2.2, x=0)), cuatro(8), 'barrido', foco=[(0, 1.6), (.25, 1.6), (.7, 34)], cerca=[Cerca('busto_hombre_esp', .24, 1.08, .56, d=1.6, sigue=.95)], vapor=1.4)
    # 3 DETALLE · el rollo del Apocalipsis se abre con luz
    e('cielo', oro(ksol=.55, ck=.4, horiz='#4a4a7a'), (dict(z=1, rot=-3), dict(z=4, rot=1)), [A('rollo', 0, 4.5, 3.4, 3.6, rim='#ffe6b0', lum=('#ffdca0', .42), brillo=.7, gira=[(0, -5), (1.4, 2)]), Brasas(130, '#ffe2a8', .7)], 'atravesar', foco=18, vapor=1.3)
    # 4 PICADO · vuelo sobre el río
    e('rio_alta', noche(pos=(.5, .06), ck=1.1, cm=.9, nd=90), (dict(z=.3, x=-.4), dict(z=6.0, x=.3)), [Brasas(90, '#cfe0ff', .3)], 'atravesar', foco=20, vapor=1.2)
    # 5 GENERAL · el nombre del río, gigante detrás de las ruinas
    e('rio', noche(disco=.17, pos=(.5, .40), ksol=.75), (dict(z=.4), dict(z=3.4)), [Brasas(90, '#cfe0ff', .4)]+regado('hierba', 16, -10, 2, 4.6, 3.6, (1.2, 2.0), 3, bate=1.6), gig=(45, 760), sub=250, foco=[(0, 9), (1.2, 26)], vapor=1.1)
    # 6 CONTRAPICADO EN EL CIELO · los ángeles de Dios vuelan libres
    e('cielo', oro(), (dict(z=0, y=-.2), dict(z=7, y=2.4)), [q for x, y, z0, z1, e_, s_ in ((0, 9, -1.4, 1.4, 3.0, 0), (-8.5, 34, 1, 9, 2.7, 1), (9.0, 38, 0, 9, 2.7, 2)) for q in vuela(x, y, e_, s_, z0, z1)]+[Brasas(170, '#fff0d0', 1.1)], 'luz', foco=26, rayos=.5, vapor=1.3)
    # 7 CAÍDA · uno cae al abismo y las cadenas lo reciben
    g = W_('cayeron'); e('abismo', fuego(ksol=.4, ck=.4), (dict(z=1, y=1.6), dict(z=4.2, y=.4)), alado('pueblo_quieto_fre', 0, 7, 3.0, ala=3.2, rim='#ffd9b0', lum=('#ffd0a0', .4), brillo=.4, bate=22, veloz=4, vel=8, sube=[(0, 11), (g+.10, 0)])+[Onda(g+.12, 0, 7, r=9, dur=1., col='#ffb070'), Brasas(170, '#ff8a3a', 1.5)]+[A('cadena', m*3.2, 6.4, 0, 1.15, m, giro=-m*30, ref=False, rim='#ffb48a', op=[(g+.15, 0), (g+.3, 1)]) for m in (-1, 1)], 'negro', foco=20, tiembla=[(g+.12, 2.)], vapor=1.5)
    # 8 PRIMER PLANO · cadena nítida -> el foco pasa al ser
    e('rio', noche(ksol=.25, pos=(.62, .36)), (dict(z=3.0, x=.5), dict(z=4.6, x=.1)), ang(.9, 9, 4.6), foco=[(0, 1.4), (W_('miedo')+.1, 1.4), (W_('las cadenas'), 21)], cerca=[Cerca('cadena', .22, 1.10, 1.30, d=1.4, sigue=.86, giro=7, rim='#d4e2ff', meneo=5), Cerca('cadena', 1.02, 1.10, 1.45, d=1.1, sigue=.80, giro=-10, mira=-1, rim='#9fb8ff', meneo=6)], vapor=1.3)
    # 9 NEGRO · una palabra
    e('cielo', negra(cm=.05, ch=.05), (dict(z=2), dict(z=3)), [Orbe(0, 30, 4.5, .35, '#ff2a1a', 1.2, late=.6)], 'negro', gig=(45, 900), sub=430, foco=0, vapor=.6)
    # 10 TRAVELLING · hora, día, mes, año: cada palabra enciende a uno
    h = [W_('hora'), W_('día'), W_('mes'), W_('año')]; L = N[11]-N[10]
    e('rio', noche(ksol=.10, ck=.14, cm=.20), [(0, dict(z=.5, x=-2.0, pan=-60)), (h[3]+.3, dict(z=2.6, x=.8, pan=30)), (L, dict(z=6.0, x=0, y=.6))], [p for (x, y, q), t0 in zip(CU, h) for p in ang(x*.86, y-2, q, op=[(t0-.03, .05), (t0+.07, 1)], bate=5, ala=.72, abre=-9, atras=2.6)+[Haz(x*.86, y-2.2, 1.0, '#dfe9ff', .40, op=[(t0-.03, 0), (t0+.06, 1.6), (t0+.5, .7)]), Onda(t0, x*.86, y-2, r=4.5, dur=.8, col='#cfe0ff', polvo=0)]], foco=24, tiembla=[(t0, .8+.25*j) for j, t0 in enumerate(h)], vapor=1.2)
    # 11 CONTRAPICADO · la trompeta parte el cielo
    g = W_('trompeta'); e('cielo', oro(sol='#ffd9a0', horiz='#7a4a5a', cielo='#0c0e2c', pos=(.72, .30), ksol=.8), (dict(z=1, rot=-2), dict(z=3.4, rot=2)), [Brasas(170, '#ffd9a0', 1.2, viento=2.)], 'atravesar', foco=1.7, cerca=[Cerca('trompeta', .43, .90, .54, d=1.8, rim='#ffdca0', lum=('#ffcf90', .10), va=[(0, -.22, .14, .92), (.45, 0, 0, 1), (g, 0, 0, 1), (g+.10, .03, -.02, 1.05), (2, .03, -.02, 1.08)])], frente=[Destello(g, '#ffe6bc', .9, .5)], tiembla=[(g, 2.2), (g+.35, 1.)], rayos=.6, vapor=1.2)
    # 12 PICADO DIVINO · la voz: el cielo se abre sobre el río
    g = W_('la orden'); e('rio', oro(cielo='#0a1030', horiz='#4a5a9a', luna='#6a7ac8', pos=(.5, .20), ksol=.5), (dict(z=0, tilt=-90), dict(z=2.6, tilt=-170)), cuatro(6, k=.6)+[Orbe(0, 60, 34, 7, '#fff0d8', 1.5, op=[(.1, 0), (g, 1)]), Haz(0, 20, 3.4, '#fff0d8', .55, op=[(.1, 0), (g, 1)], alto=40), Onda(g, 0, 16, r=22, dur=1.4, col='#fff0d8', polvo=0)], foco=32, tiembla=[(g, 1.2)], rayos=.6, vapor=1.3)
    # 13 PRIMER PLANO · se rompen las cadenas y abre los ojos
    g = W_('cuatro', 2); BL = ('#ffffff', [(.553, .243), (.607, .243)], .0048)
    e('rio', noche(ksol=.35, rk=1.5), (dict(z=1), dict(z=3)), [Brasas(90, '#dfeaff', 1.)], foco=1.7, cerca=[Cerca('busto_profeta_fre', .46, 1.27, 1.0, d=1.7, rim='#dfe8ff', lum=('#cfdcff', .035), va=[(0, 0, .03, 1), (g, 0, .03, 1.02), (g+.12, 0, -.02, 1.12), (2, 0, -.02, 1.15)]), Cerca('busto_profeta_fre', .46, 1.27, 1.0, d=1.7, rim='#ffffff', lum=('#dfe8ff', .06), ojos=BL, op=[(g-.02, 0), (g+.05, 1)], va=[(g, 0, .03, 1.02), (g+.12, 0, -.02, 1.12), (2, 0, -.02, 1.15)])]+[Cerca('cadena', .47+m*.40, 1.12, 1.25, d=1.5, giro=-m*24, mira=m, rim='#cfdcff', meneo=3, op=[(g+.24, 1), (g+.34, 0)], va=[(0, 0, 0, 1), (g-.04, 0, 0, 1), (g+.30, m*.95, -.18, 1.4)]) for m in (-1, 1)], frente=[Destello(g, '#eaf2ff', .8, .35), Chispazo(g, -.4, -8, 2.2, '#dfe9ff', 3., 40), Chispazo(g+.03, .5, -8, 1.4, '#dfe9ff', 3., 40)], tiembla=[(g, 2.4)], rayos=0, vapor=1.)
    # 14 CONTRAPICADO · los cuatro, sueltos, y detrás el ejército
    e('batalla_baja', fuego(pos=(.5, .56), disco=.20), (dict(z=0), dict(z=4.2)), [p for x, y, q in CU for p in ang(x*.95, y-7, q*.78, cad=0, col='#ffd2b0', bate=9, k=.8, ala=.72, abre=-9, atras=2.6)]+[Multitud(['quimera_fre'], filas=5, y0=8, y1=30, ancho=2.8, vel=22, rim='#ff7a3a'), Brasas(200, '#ff8a3a', 1.4, viento=1.2)], 'fuego', foco=22, tiembla=[(.1, 1.2), (.8, .6)], vapor=1.9)
    # 15 PICADO · doscientos millones: hasta donde alcanza la vista
    e('batalla_alta', fuego(pos=(.5, .05), ck=1.3, cm=.7, nd=70), (dict(z=.3, x=-.4), dict(z=4.6, x=.4)), [Multitud(['quimera'], filas=17, y0=-7, y1=60, ancho=2.5, vel=24, jit=.30, camina=1.6, rim='#ff8a4a'), Brasas(90, '#ff9a50', .5, viento=2.)], 'atravesar', foco=22, tiembla=[(.2, .5), (.9, .5)], vapor=1.2)
    # 16 PRIMER PLANO · la cabeza de león ruge
    e('batalla', fuego(pos=(.30, .34)), (dict(z=0), dict(z=2)), [Multitud(['quimera_fre'], filas=2, y0=6, y1=14, ancho=3.6, vel=22, rim='#ff7a3a'), Brasas(150, '#ff8a3a', 1.6, viento=1.5)], 'barrido', foco=2.0, cerca=[Cerca('quimera_cerca', -.19, 1.22, 1.20, d=2.0, vel=20, rim='#ffb070', lum=('#ff7a3a', .16), va=[(0, -.30, .03, .92), (.3, 0, 0, 1), (1.6, .04, -.01, 1.10)], meneo=5)], tiembla=[(.28, 1.4), (.9, .8)], vapor=1.7)
    # 17 CARGA · echan fuego hacia el lente
    g = W_('fuego'); e('batalla_baja', fuego(pos=(.5, .54), disco=.24), (dict(z=0), dict(z=1.5)), [A('quimera_fre', x, 0, e=1.15, vel=24, rim='#ff8a4a', camino=[(0, x, y+7), (1.95, x*.8, y-6.6)]) for x, y in ((-.6, 1.5), (2.6, 5), (-3.6, 6), (.9, 11), (-2.0, 13))]+[Fuego(0, 0, 2.25, 1.45, .8, luz=.35, giro=112, op=[(g-.02, 0), (g+.15, 1)], camino=[(0, x+1.22, y+6.8), (1.95, x*.8+1.22, y-6.8)]) for x, y in ((-.6, 1.5), (2.6, 5), (-3.6, 6), (.9, 11), (-2.0, 13))]+[Brasas(240, '#ff9a40', 2.2, viento=1.)], 'corte', foco=11, frente=[Destello(g+.12, '#ff8a3a', .38, .4)], cerca=[], tiembla=[(g+.1, 1.8), (g+.6, 1.4)], vapor=1.8)
    # 18 GENERAL · uno de cada tres se vuelve ceniza
    g = W_('una de'); r = np.random.default_rng(4); GE = []
    for f in range(6):
        for c in range(-6, 7):
            y = -4.5+f*3.4; x = c*1.35+(f % 2)*.66+r.normal(0, .12); m = (c+f*2) % 3 == 0; tt = g+.05+.05*abs(c)+.09*f; GE.append(A(['pueblo_quieto_fre', 'hombre_quieto_fre', 'pueblo_mira', 'hombre_quieto'][r.integers(4)], x, y, vel=7, t0=-r.random()*2, e=r.uniform(.95, 1.05), op=[(tt, 1), (tt+.28, 0)] if m else None, rim='#ff7a40' if m else None))
            if m and f < 4: GE.append(Brasas(9, '#ff7a30', 2.4, t0=tt, caja=(.5, y-.3, y+.3, 2.6), seed=f*20+c, k=1.8)); GE[-1].dx = x
    e('ciudadela', fuego(ksol=.45, ck=.55, luna='#6a4a7a', pos=(.5, .36)), (dict(z=0), dict(z=3.2)), GE+[Brasas(110, '#ff8a40', .8)], foco=13, tiembla=[(g, 1.6)], vapor=1.4)
    # 19 PRIMER PLANO · alguien levanta la cabeza entre la ceniza
    e('ciudadela', fuego(ksol=.12, ck=.12, cl=.3, cm=.12, ch=.2), (dict(z=1), dict(z=2.6)), [Brasas(130, '#b8a8a0', 0, cae=.8, brilla=False, k=.5)], 'negro', foco=1.7, cerca=[Cerca('busto_pueblo_mira', .47, 1.12, .92, d=1.7, vel=17, t0=.25, rim='#ff8a5a')], vapor=1.1)
    # 20 GENERAL · la ciudad arde y todos siguen caminando con el teléfono
    ciu = lambda **k: Luz(**{**dict(sol='#ff9a5a', cielo='#0e0a1e', horiz='#8a3a24', lado='#ff8a4a', luna='#4a5aa8', emis='#ffc070', pos=(.5, .40), ksol=.6, nd=56), **k})
    e('ciudad', ciu(), (dict(z=0), dict(z=3.8)), [Multitud(['moderno_caminar', 'muchacha_caminar', 'celular_quieto_fre', 'moderno_caminar'], filas=6, y0=-5, y1=16, ancho=2.1, camina=.75, lados=False), Fuego(-5.2, 12, 5, 3.4), Fuego(5.6, 20, 9, 4.4), Fuego(4.6, 4, 0, 1.7), Brasas(120, '#ff9a50', .9)], foco=13, vapor=1.6)
    # 21 SOBRE EL HOMBRO · lo vio todo… y baja la mirada
    g = W_('y no'); e('ciudad', ciu(ksol=.8), (dict(z=2.5, x=.3), dict(z=4.0)), [Fuego(-3.6, 16, 7, 5.2), Fuego(4.8, 12, 3, 3.6), Fuego(.4, 26, 0, 4.4), Brasas(130, '#ff9a50', 1.2)], 'barrido', foco=[(0, 20), (g-.1, 20), (g+.4, 1.6)], cerca=[Cerca('busto_moderno', .34, 1.08, .74, d=1.6, rim='#ffa060', va=[(0, 0, 0, 1), (g, 0, 0, 1), (g+.5, .02, .05, 1.04)])], ck=[(g, 1), (g+1.2, .35)], vapor=1.5)
    # 22 PRIMER PLANO FRONTAL · ahora tú
    cua = lambda **k: Luz(**{**dict(sol='#9fb8ff', cielo='#060a1c', horiz='#22305c', lado='#5a78c8', luna='#4a62b8', emis='#ffd090', pos=(.5, .42), ksol=.4, ck=.5, cl=.3, cm=.3, nd=60), **k})
    e('cuarto', cua(), (dict(z=0), dict(z=1.4)), [], 'negro', foco=1.6, cerca=[Cerca('busto_moderno_fre', .50, 1.10, .92, d=1.6, rim='#a8c0ff', va=[(0, 0, 0, .96), (1.5, 0, -.01, 1.08)])], vapor=.5)
    # 23 PLANO MEDIO · los días pasan por la ventana y sigue sentado
    L = N[24]-N[23]; dia = lambda c, k: Orbe(.0, 3.4, 2.2, 1.35, c, .85, nucleo=0, op=[(k*L/4, 0), (k*L/4+.16, 1), ((k+1)*L/4-.08, 1), ((k+1)*L/4+.08, 0)])
    e('cuarto', cua(ck=.35), (dict(z=.6, x=-.35), dict(z=1.8, x=.2)), [A('moderno_sentado', -1.18, 1.15, e=1.0, vel=6, rim='#31406e')]+[dia(c, k) for k, c in enumerate(('#ffb060', '#6a90ff', '#ffb060', '#6a90ff'))], foco=6.2, parpadeo=.1, vapor=.5)
    # 24 DETALLE · “mañana lo cambio”: el teléfono le ilumina la capucha
    e('cuarto', cua(ksol=.15, ck=.15), (dict(z=1.4), dict(z=2.2)), [], foco=1.5, cerca=[Cerca('busto_moderno_mira', .52, 1.12, .98, d=1.5, t0=9, rim='#8fb0ff', lum=('#5a80ff', .06))], frente=[Orbe(.55, -5.2, .75, .30, '#9fc0ff', .5, late=.2)], vapor=.4)
    # 25 PICADO · solo, bajo un rayo de luz
    e('ciudad_alta', ciu(sol='#cfe0ff', horiz='#2a3a6a', cielo='#060a1c', lado='#7f9cf0', pos=(.5, .06), ck=.5), (dict(z=0), dict(z=3.2)), [A('moderno_rodillas', 0, 2.0, e=1.5, vel=14, rim='#eaf2ff'), Haz(0, 2.2, 1.3, '#e6eeff', .26, op=[(.1, 0), (.7, 1)], alto=22), Brasas(70, '#dfe9ff', .4)], 'atravesar', foco=18, vapor=1.)
    # 26 GENERAL · los cuatro siguen ahí, encadenados
    e('rio', noche(), (dict(z=0, x=-.4), dict(z=3.0, x=.3)), cuatro(0, bate=4), 'luz', foco=[(0, 1.5), (.35, 1.5), (.9, 27)], cerca=[Cerca('cadena', .86, 1.10, 1.30, d=1.3, sigue=.84, giro=-8, mira=-1, rim='#d4e2ff', meneo=5)], vapor=1.3)
    # 27 PEQUEÑEZ · él, frente al ángel
    e('rio_baja', noche(pos=(.5, .56), ksol=.6), (dict(z=1.0), dict(z=3.6)), ang(0, 9, 5.4, bate=4)+[Brasas(110, '#dfeaff', .6)], foco=[(0, 1.6), (.35, 1.6), (.9, 22)], cerca=[Cerca('busto_moderno_esp', .22, 1.10, .56, d=1.6, sigue=.95, rim='#dfe9ff')], vapor=1.2)
    # 28 BUCLE · vuelve al primer cuadro
    e('rio_baja', noche(pos=(.5, .56), ksol=.6), (dict(z=3.6), dict(z=1.2, x=.3)), ang(0, 9, 5.2, bate=5, k=1.1)+[Brasas(120, '#dfeaff', .8)], foco=22, vapor=1.2)
    s = lambda t, cat, g=-9, **k: dict(t=t, cat=cat, g=g, **k)
    SO = [s(.04, 'cadenas', -7), s(N[1]+.12, 'cadenas', -5), s(N[7]+W0(T, 'cayeron', N[7])+.15, 'cadenas', -6), s(N[8]+.1, 'cadenas', -11), s(N[9], 'corazon', -7), s(N[11]+.02, 'tension', -13), s(T('trompeta'), 'trompeta', -3), s(T('la orden'), 'coro', -11), s(T('cuatro', 2), 'cadenas', -2), s(T('cuatro', 2), 'espada', -7), s(N[14], 'relincho', -9), s(N[16]+.25, 'leon', -3), s(N[17], 'llamarada', -6), s(T('una de'), 'grito', -9), s(N[23], 'reloj', -11), s(N[26]+.1, 'cadenas', -9), s(N[27], 'coro', -18)]+[s(T(w), 'campana', -9+j) for j, w in enumerate(('hora', 'día', 'mes', 'año'))]
    return Corto(T, E, rojo=['cadenas', 'fuego', 'muere', 'peor', 'nada', 'tiempo'], gigante=['Éufrates', 'fecha'], sub=330, mini=.55, sonidos=SO)
def W0(T, p, a): return T(p)-a
