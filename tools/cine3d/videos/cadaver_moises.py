# ZK62 · ¿POR QUÉ EL DIABLO SE PELEÓ POR UN CADÁVER? (Judas 9 · Dt 34 · Mt 17). El diablo es brasa; el cuerpo y Miguel son luz fría; Jesús y la tierra prometida, oro.
from corto import *
def corto(T):
    bra = lambda **k: Luz(**{**dict(sol='#ff7a4a', cielo='#120308', horiz='#7a1e12', lado='#ff5a28', luna='#5a2a4a', emis='#ff6a18', pos=(.5, .42), ksol=.75, ck=.65, cl=.55, cm=.32, nd=46), **k})
    noche = lambda **k: Luz(**{**dict(sol='#cfe0ff', cielo='#050c24', horiz='#1a3468', lado='#7f9cf0', luna='#5674d0', emis='#9fc0ff', pos=(.5, .40), ksol=.45, ck=.5, cl=.35, cm=.42, nd=48), **k})
    oro = lambda **k: Luz(**{**dict(sol='#ffe2a8', cielo='#141a3a', horiz='#b06e38', lado='#ffc880', luna='#6a78c0', emis='#ffd890', pos=(.5, .40), ksol=.95, ck=.85, cl=.75, cm=.5, nd=58), **k})
    CU = '#eaf1ff'
    def cuerpo(x, y, e=1.5, n='mortaja', k=1., **q): return [A(n, x, y, e=e, ref=False, rim=CU, lum=('#cfdcff', .34*k), brillo=.30*k, **q), Orbe(x, y-.3, (.95 if n == 'mortaja' else .3)*e, .75*e, '#bcd0ff', .20*k, nucleo=0)]
    def diablo(x, y, e, n='demonio_guardia_fre', k=1., rim='#ff5226', op=None, **q):
        o = dict(op=op) if op else {}; L = [A(n, x, y, e=e, rim=rim, lum=('#2a0604', .5), vel=6, ref=False, **o, **q)]
        if n == 'demonio_guardia_fre' and 'camino' not in q: L += [Orbe(x+(.02+d)*e, y-.3*e, 1.665*e, .020*e, '#ff5a1e', 2.6*k, late=.15, **o) for d in (-.045, .045)]
        return L
    def miguel(x, y, e, n='heroe_guardia', k=1., mira=1, op=None, bate=5, abre=4, **q):
        o = dict(op=op) if op else {}; L = alado(n, x, y, e, ala=q.pop('ala', e*1.12), rim=CU, brillo=.42*k, bate=bate, veloz=1.5, abre=abre, vel=6, mira=mira, lum=('#dfe9ff', .55*k), **o, **q)
        for a in L[:2]: a.lum = ('#dfe9ff', .24*k)
        ox = .17*e if n.endswith('guardia_fre') else 0; oz = q.get('z', 0)-(.10*e if ox else 0)
        return L+[Orbe(x+ox, y-.05, 1.62*e+oz, .11*e, CU, 1.5*k, **o), Orbe(x+ox, y-.05, 1.15*e+oz, .50*e, '#bcd2ff', .22*k, nucleo=0, **o)]
    def moises(x, y, e=1.2, n='profeta_quieto', k=.5, op=None, **q): o = dict(op=op) if op else {}; return [A(n, x, y, e=e, rim='#ffe6b8', lum=('#ffdca4', .45*k), brillo=.35*k, vel=8, **o, **q)]
    def jesus(x, y, e=1.3, n='hombre_quieto_fre', k=1., op=None, **q):
        o = dict(op=op) if op else {}; return [A(n, x, y, e=e, rim='#fff4d8', lum=('#ffecc8', .70*k), brillo=.6*k, vel=8, **o, **q)]+([Orbe(x, y-.05, 1.62*e, .13*e, '#fff4dc', 1.9*k, **o), Orbe(x, y-.05, 1.1*e, .65*e, '#ffdc98', .30*k, nucleo=0, **o)] if 'camino' not in q else [])
    N = [0, T('No era'), T('Era Moisés'), T('Murió en'), T('viendo la'), T('Tan cerca'), T('y Dios'), T('No vas')-.05, T('No hubo'), T('Lo enterró'), T('Y hasta hoy'), T('Pero alguien'), T('El diablo', 2), T('Y enfrente'), T('el jefe'), T('Y aquí'), T('Miguel no'), T('Le dijo', 2), T('El Señor')-.04, T('¿Para qué'), T('La Biblia'), T('Pero mira'), T('Más de'), T('Jesús sube'), T('Su cara'), T('Y a su lado'), T('Uno es'), T('De pie'), T('En la tierra'), T('Lo dieron'), T('Y Dios', 2), T('Entonces')-.02, T.fin+1]
    E = []; i = [0]
    def e(mundo, luz, cam, cosas, tr='corte', gig=None, sub=None, **k):
        a, b = N[i[0]], N[i[0]+1]; i[0] += 1; L = b-a; cam = [(0, cam[0]), (L, cam[1])] if isinstance(cam, tuple) else cam; o = {}
        if gig: o['gig'] = gig
        if sub: o['sub'] = sub
        E.append((a, Escena(mundo, luz, L, cam, cosas, **k), tr, o)); return L
    W_ = lambda p, k=1: T(p, k)-N[i[0]]
    luna = lambda **k: bra(**{**dict(pos=(.5, .53), disco=.40, ksol=.85, sol='#ff6a3c'), **k})
    gancho = lambda: diablo(0, 6, 5.5)+cuerpo(0, -3.2, 1.75)
    # 0 GANCHO · el diablo, enorme, con las alas abiertas sobre un cuerpo que brilla. Se queda toda la pregunta
    e('desierto_baja', luna(), [(0, dict(z=.4)), (N[1], dict(z=2.3))], gancho()+[Brasas(150, '#ff7a3a', 1.1, viento=.8)], foco=18, ap=26, tiembla=[(W_('cadáver'), .8)], vapor=1.7)
    # 1 PRIMER PLANO · la sábana, de cerca; algo la roza
    e('desierto', noche(ksol=.3, pos=(.68, .34)), (dict(z=7.6, y=.25, x=-1.1, tilt=20), dict(z=8.6, y=.25, x=-.2, tilt=20)), cuerpo(0, -2.4, 2.1)+[Orbe(2.6, 5, 3.4, 1.7, '#ff4a1e', .55, nucleo=0, op=[(0, .2), (1.1, 1)]), Brasas(90, '#ff8a5a', .8)], 'barrido', foco=4.6, vapor=1.3)
    # 2 CONTRAPICADO · MOISÉS frente al mar, vara en alto
    e('mar', noche(sol='#dfeaff', pos=(.5, .40), ksol=.9, disco=.20, ck=.7), (dict(z=.4), dict(z=2.8)), [A('profeta_alza', 0, 0, 0, e=2.3, vel=26, rim='#e6eeff', lum=('#9fb8ff', .10)), Brasas(110, '#dfe9ff', .7, viento=1.5)], 'atravesar', gig=(30, 700), sub=250, foco=15, tiembla=[(W_('Moisés'), 1.8)], vapor=1.5)
    # 3 GENERAL · la cima, él de espaldas
    e('cima', oro(pos=(.5, .40), ksol=.8, disco=.12), (dict(z=0), dict(z=3.0)), moises(0, 1.2, 1.55, 'profeta_caminar_esp', .3, camino=[(0, .1, -1.6), (1.8, 0, 1.6)], sube=[(0, 1.2), (1.8, 2.6)])[:1]+[Brasas(80, '#ffd9a0', .6, viento=1.2)], 'corte', foco=16, vapor=1.4)
    # 4 SOBRE EL HOMBRO · la tierra prometida, dorada, allá abajo
    e('rio_alta', oro(pos=(.5, .07), ksol=1.0, ck=1.3, cm=1.0, nd=95), (dict(z=0, x=-.3), dict(z=3.2, x=.2)), [Brasas(110, '#ffe6b0', .4)], 'luz', foco=[(0, 1.7), (.25, 1.7), (.8, 26)], cerca=[Cerca('busto_profeta_esp', .24, 1.10, .56, d=1.7, sigue=.95, rim='#ffe2a8')], rayos=.5, vapor=1.2)
    # 5 DETALLE · la mano que casi la toca
    e('cielo', oro(ksol=1.1, pos=(.72, .34)), (dict(z=0), dict(z=1.4)), [Brasas(150, '#ffe6b0', .9)], 'corte', foco=1.6, cerca=[Cerca('mano_toca', .36, 1.02, .82, d=1.6, rim='#ffe6b8', lum=('#ffcf90', .10), va=[(0, -.10, .06, .94), (.7, .02, 0, 1.0), (1.1, .03, -.005, 1.02)], meneo=5)], rayos=.55, vapor=1.2)
    # 6 PICADO DIVINO · el cielo habla
    e('cielo', oro(cielo='#0c1230', horiz='#6a5a8a', pos=(.62, .22), ksol=.5), (dict(z=0), dict(z=2.4)), [Orbe(0, 60, 33, 6.5, '#fff0d8', 1.5, op=[(.1, 0), (.9, 1)]), Haz(0, 1.8, 1.6, '#fff0d8', .5, op=[(.1, 0), (.9, 1)], alto=34), Brasas(130, '#fff0d0', .9)], 'atravesar', foco=1.9, cerca=[Cerca('busto_profeta_esp', .40, 1.12, .78, d=1.9, rim='#fff0d0', va=[(0, 0, .02, 1), (1.4, 0, -.01, 1.05)])], rayos=.6, vapor=1.3)
    # 7 GENERAL · “No vas a entrar”: cae de rodillas y la luz se va
    e('cima', oro(pos=(.5, .40), ksol=.7, disco=.13), (dict(z=2.4, y=.3), dict(z=4.4, y=.6)), [A('hombre_arrodilla_esp', 0, 1.4, 2.4, e=3.1, vel=24, ref=False, rim='#ffd9a0')], 'corte', foco=16, ck=[(.35, 1), (1.05, .22)], tiembla=[(.06, 1.3)], vapor=1.4)
    # 8 GENERAL · nadie vino
    e('desierto', noche(pos=(.70, .30), disco=.07), (dict(z=0, x=-.6), dict(z=2.4, x=.1)), cuerpo(.3, 1.5, 1.35, 'mortaja_suelo', .8)+regado('hierba', 16, -10, 3, 3.2, 1.9, (.6, 1.1), 4, bate=2.4)+[Brasas(70, '#cfdcff', .2, viento=2.4)], 'negro', foco=15, vapor=1.6)
    # 9 HAZ · Dios mismo lo entierra: el cuerpo se deshace en luz
    e('desierto', noche(ksol=.2, ck=.3), (dict(z=2.2), dict(z=4.6)), cuerpo(0, 0, 1.7, 'mortaja_suelo', 1.3, op=[(.55, 1), (1.25, 0)])[:1]+[Haz(0, .1, 2.3, '#eaf1ff', .75, op=[(0, .1), (.35, 1.2), (1.4, .6)], alto=26), Onda(.45, 0, 0, r=8, dur=1., col='#dfe9ff'), Brasas(150, '#eaf1ff', 2.4, t0=.45, caja=(1.6, -.6, .8, 3.4), k=1.6)], 'corte', foco=14, tiembla=[(.42, 1.7)], rayos=.5, vapor=1.2)
    # 10 PICADO · desierto inmenso, vacío
    e('desierto_alta', noche(pos=(.5, .06), ck=1.0, cm=.85, nd=100), (dict(z=.2, x=-.4), dict(z=4.6, x=.3)), [Brasas(80, '#cfe0ff', .3, viento=2.)], 'atravesar', foco=20, vapor=1.5)
    # 11 PRIMER PLANO · abre los ojos
    g = W_('quería')-.2; OJ = ('#ff4a1a', [(.497, .478), (.548, .478)], .0085)
    e('abismo', bra(ksol=.25, ck=.25, pos=(.5, .36)), (dict(z=0), dict(z=1.8)), [Brasas(150, '#ff6a2a', 1.2)], 'negro', foco=1.8, cerca=[Cerca('busto_demonio_fre', .47, 1.10, 1.02, d=1.8, rim='#ff5226', lum=('#3a0a06', .16), va=[(0, 0, .02, .97), (2, 0, -.02, 1.07)]), Cerca('busto_demonio_fre', .47, 1.10, 1.02, d=1.8, rim='#ff5226', lum=('#3a0a06', .16), ojos=OJ, op=[(g-.03, 0), (g+.05, 1)], va=[(0, 0, .02, .97), (2, 0, -.02, 1.07)])], tiembla=[(g, 1.6)], vapor=1.5)
    # 12 PICADA EN VUELO · baja por el cuerpo
    e('batalla_baja', luna(pos=(.5, .54), disco=.26), (dict(z=0), dict(z=1.2)), [A('demonio_guardia_fre', 0, 0, e=3.0, vel=10, rim='#ff5226', lum=('#2a0604', .5), ref=False, camino=[(0, 1.6, 24), (1.2, 0, 1.5)], sube=[(0, 8.5), (1.15, 0)], gira=[(0, -16), (1.1, 0)]), Onda(1.18, 0, 1.4, r=9, dur=.9, col='#ff8a4a'), Brasas(220, '#ff7a3a', 2.4, viento=1.)], 'fuego', foco=[(0, 34), (1.2, 16)], tiembla=[(.2, .8), (1.16, 2.4)], vapor=1.7)
    # 13 DUELO · frente a frente, el cuerpo en medio; MIGUEL gigante detrás
    g = W_('Miguel'); e('desierto', noche(pos=(.70, .36), ksol=.6, horiz='#3a2a5a'), (dict(z=0, x=-.3), dict(z=3.0, x=.25)), [A('demonio_guardia', -2.7, 1.0, e=2.25, vel=6, rim='#ff5226', lum=('#2a0604', .5))]+miguel(2.75, 1.0, 2.15, mira=-1, ala=1.75, op=[(.55, 0), (.80, 1)])+cuerpo(0, -1.2, 1.15)+[Haz(2.75, 1.1, 1.7, '#eaf1ff', .5, op=[(.45, 0), (.7, 1.5), (1.5, .4)], alto=26), Onda(.66, 2.75, 1, r=9, dur=1.1, col='#dfe9ff'), Brasas(120, '#dfe9ff', .9)], 'corte', gig=(26, 720), sub=250, foco=15, tiembla=[(.66, 2.2), (g, 1.2)], vapor=1.5)
    # 14 CONTRAPICADO · el jefe de los ángeles, con los suyos detrás
    e('cielo', oro(sol='#f4f6ff', cielo='#0c1640', horiz='#5a6aa8', lado='#cfdcff', luna='#6f8ae0', pos=(.5, .34), ksol=.95), (dict(z=0, y=-.2), dict(z=3.4, y=1.2)), [q for x, y, z, s_ in ((-4.6, 26, 3.0, 2.5), (4.6, 26, 3.0, 2.5), (-8.6, 36, 7.0, 2.6), (8.6, 36, 7.0, 2.6)) for q in alado('pueblo_quieto_fre', x, y, s_, z=z, ala=s_*1.05, rim='#eaf1ff', lum=('#dfe9ff', .4), brillo=.35, bate=8, abre=4)]+miguel(0, 5, 4.3, 'heroe_guardia_fre', 1.0, bate=5, abre=-16, z=.6)+[Brasas(170, '#eaf1ff', 1.1)], 'luz', foco=20, rayos=.55, vapor=1.3)
    # 15 DETALLE · el filo, y los ojos de brasa al fondo
    e('desierto', noche(ksol=.25, horiz='#4a1e2a'), (dict(z=2.6), dict(z=3.6)), diablo(.6, 6, 3.6), 'barrido', foco=[(0, 1.4), (.55, 1.4), (1.1, 18)], cerca=[Cerca('espada_clavada', .30, 1.16, 1.15, d=1.4, giro=12, rim='#f0f5ff', lum=('#bcd0ff', .10), va=[(0, -.14, .06, 1), (.4, 0, 0, 1), (1.4, .02, -.01, 1.03)], meneo=4)], frente=[Destello(.10, '#eaf1ff', .30, .3)], tiembla=[(.1, .9)], vapor=1.4)
    # 16 A RAS DE SUELO · clava la espada en la arena: no ataca
    g = W_('no lo')+.12; e('desierto_baja', noche(pos=(.5, .54), ksol=.6, disco=.22), (dict(z=.4), dict(z=1.8)), miguel(.4, 6, 3.5, 'pueblo_quieto_fre', .9, bate=3, abre=-2)+[A('espada_clavada', -1.25, -6.4, 0, 1.75, ref=False, rim='#f0f5ff', lum=('#bcd0ff', .22), sube=[(0, 4.6), (g, -.28)]), Onda(g, -1.25, -6.6, r=4.5, dur=.8, col='#dfe9ff', k=.6), Brasas(90, '#dfe9ff', .7)], 'corte', foco=[(0, 8.4), (g+.3, 8.4), (g+.9, 20)], tiembla=[(g, 1.9)], vapor=1.4)
    # 17 PRIMER PLANO · va a hablar
    BL = ('#ffffff', [(.553, .243), (.607, .243)], .0048)
    e('cielo', noche(ksol=.5, pos=(.5, .32), horiz='#3a5298'), (dict(z=0), dict(z=1.8)), [Brasas(130, '#eaf1ff', .8)], 'corte', foco=1.7, cerca=[Cerca('busto_profeta_fre', .46, 1.20, .98, d=1.7, rim='#ffffff', lum=('#dfe8ff', .10), ojos=BL, va=[(0, 0, .02, 1), (2.2, 0, -.02, 1.10)])], rayos=.4, vapor=1.2)
    # 18 GOLPE · cuatro palabras y el diablo sale despedido
    e('desierto', noche(pos=(.72, .34), ksol=.7, horiz='#3a2a5a'), [(0, dict(z=.6)), (.3, dict(z=2.2)), (1.8, dict(z=3.4))], miguel(2.6, 1.0, 2.2, 'heroe_guardia', 1.3, mira=-1, ala=1.75)+[A('demonio_cae', -1.6, .8, e=2.35, vel=11, mira=1, t0=.12, rim='#ff5226', lum=('#2a0604', .5), camino=[(0, -1.9, .8), (.10, -1.9, .8), (1.5, -4.0, 2.2)], ref=False), Onda(.06, 1.4, .6, r=15, dur=1.1, col='#eaf1ff', k=1.5), Onda(.42, 1.4, .6, r=15, dur=1.2, col='#eaf1ff', polvo=0), Brasas(220, '#eaf1ff', 2.2, viento=-4.)]+cuerpo(.35, -1.2, 1.15), 'corte', sub=330, foco=15, frente=[Destello(.05, '#eaf1ff', 1.0, .45)], tiembla=[(.05, 2.8), (.42, 1.4)], rayos=.5, vapor=1.3)
    # 19 PLANO MEDIO · el cuerpo solo, dos brasas se alejan en lo negro
    e('desierto', noche(ksol=.12, ck=.15, cm=.18, horiz='#1a1424'), (dict(z=3.0), dict(z=4.4)), cuerpo(0, -1.6, 1.5)+[Orbe(0, 0, 0, .10, '#ff4a1a', 2.4, camino=[(0, x-.3, 9, 5.6), (1.3, x*.3-1.4, 26, 6.4)], op=[(.7, 1), (1.2, 0)]) for x in (-.24, .24)], 'negro', foco=13, vapor=1.8)
    # 20 DETALLE · el rollo se cierra en sombra
    e('templo', oro(ksol=.2, ck=.3, cl=.5), (dict(z=1.2, rot=2), dict(z=2.6, rot=-1)), [A('rollo', 0, -3.2, 1.0, 1.9, rim='#ffe2ac', lum=('#ffd090', .22), ref=False, gira=[(0, 4), (1.3, -2)]), Brasas(80, '#ffd9a0', .4)], 'atravesar', foco=11, ck=[(0, 1), (1.25, .30)], vapor=.9)
    # 21 EL TIEMPO CORRE · soles y lunas sobre el mismo desierto
    L = N[22]-N[21]; cic = lambda c, k, n=5: Orbe(0, 80, 0, 7.5, c, 1.1, camino=[(k*L/n, -26, 80, 6), ((k+.5)*L/n, 0, 80, 26), ((k+1)*L/n, 26, 80, 6)], op=[(k*L/n-.01, 0), (k*L/n, 1), ((k+1)*L/n, 1), ((k+1)*L/n+.01, 0)])
    e('desierto', oro(ksol=.10, ck=.6, horiz='#8a6a58'), (dict(z=.6, x=-.4), dict(z=2.6, x=.3)), [cic(c, k) for k, c in enumerate(('#ffd890', '#a8c0ff', '#ffd890', '#a8c0ff', '#ffd890'))]+regado('hierba', 18, -10, 4, 3.0, 1.8, (.6, 1.1), 4, bate=5), 'corte', foco=17, ck=[(0, 1), (L*.2, .35), (L*.4, 1.1), (L*.6, .35), (L*.8, 1.1), (L, .9)], vapor=1.2)
    # 22 PICADO · más de mil años: la ciudad ya existe
    e('calle_alta', oro(pos=(.5, .06), ck=1.1, nd=80), (dict(z=0, x=-.3), dict(z=2.8, x=.2)), [A('pueblo_caminar', -1.6, 2, vel=20, camino=[(0, -1.8, 0), (1.5, -.9, 3)]), A('hombre_caminar', 1.4, 5, mira=-1, vel=20, camino=[(0, 1.8, 6), (1.5, .8, 3)]), Brasas(70, '#ffe2b0', .4)], 'atravesar', foco=18, vapor=1.2)
    # 23 SEGUIMIENTO · Jesús sube, de espaldas
    e('cima', oro(pos=(.5, .42), ksol=.7, disco=.10, cielo='#1a2048'), (dict(z=0), dict(z=2.6)), jesus(0, 0, 2.5, 'hombre_caminar_esp', .7, camino=[(0, .5, -.6), (1.9, 0, 1.0)], sube=[(0, .95), (1.9, 2.05)], ref=False)+[Brasas(90, '#ffe2b0', .7)], 'corte', foco=15, vapor=1.4)
    # 24 PRIMER PLANO · su cara se enciende como el sol
    g = W_('brillar'); e('cielo', oro(ksol=.35, ck=.45, pos=(.5, .27)), (dict(z=0), dict(z=1.6)), [Brasas(170, '#fff0c8', 1.1)], 'corte', foco=1.8, ck=[(g-.1, 1), (g+.9, 1.7)], cerca=[Cerca('busto_hombre_fre', .48, 1.10, .96, d=1.8, rim='#fff2d0', lum=('#ffe0a8', .12), va=[(0, 0, .02, 1), (2.2, 0, -.02, 1.08)]), Cerca('busto_hombre_fre', .48, 1.10, .96, d=1.8, rim='#fffaf0', lum=('#fff0cc', .5), ojos=('#fff4dc', [(.52, .235)], .070), op=[(g-.1, 0), (g+.75, 1)], va=[(0, 0, .02, 1), (2.2, 0, -.02, 1.08)])], frente=[Destello(g+.7, '#fff0cc', .5, .5)], rayos=.6, vapor=1.2)
    # 25 GENERAL · a su lado aparecen dos
    g = W_('dos hombres'); e('cima', oro(ksol=.8, pos=(.5, .40), disco=.10, cielo='#1c2450'), (dict(z=2.4, y=.6), dict(z=5.0, y=1.0)), jesus(0, 1.4, 2.5, sube=[(0, 2.45), (3, 2.45)], ref=False)[:1]+[Orbe(0, 1.3, 6.5, .30, '#fff6e0', 2.0), Orbe(0, 1.3, 5.2, 1.5, '#ffdc98', .34, nucleo=0)]+[p for m, n in ((-1, 'profeta_quieto_fre'), (1, 'pueblo_quieto_fre')) for p in moises(m*2.35, 1.5, 2.15, n, 1., op=[(g-.05, 0), (g+.25, 1)], sube=[(0, 2.35), (3, 2.35)], ref=False, mira=-m)+[Haz(m*2.35, 1.6, 1.0, '#fff0d0', .5, op=[(g-.1, 0), (g+.1, 1.6), (g+.8, .3)], alto=26)]]+[Brasas(170, '#fff0c8', 1.)], 'corte', foco=16, tiembla=[(g, 1.4)], rayos=.55, vapor=1.3)
    # 26 PRIMER PLANO · es él: Moisés
    e('cielo', oro(ksol=.9, pos=(.70, .32)), (dict(z=0, x=.2), dict(z=1.6)), [Brasas(150, '#fff0c8', .9)], 'barrido', foco=1.7, cerca=[Cerca('busto_profeta', .46, 1.10, .94, d=1.7, rim='#ffeec8', lum=('#ffdca4', .18), va=[(0, -.03, .01, 1), (1.6, .02, -.01, 1.07)])], tiembla=[(W_('Moisés', 2), .9)], rayos=.55, vapor=1.2)
    # 27 PLANO MEDIO · de pie, hablando con Él
    e('jardin', oro(ksol=1.0, pos=(.5, .40), disco=.13, cielo='#26345c'), (dict(z=0, x=-.4), dict(z=3.0, x=.2)), jesus(1.45, -1.5, 2.6, 'hombre_quieto', mira=-1)+moises(-1.5, -1.5, 2.55, 'profeta_quieto', .9)+[Brasas(190, '#ffe6b0', .7)]+regado('hierba', 34, -9, 12, 2.2, 2.2, (.8, 1.3), 3, bate=1.5), 'luz', foco=15, rayos=.55, vapor=1.4)
    # 28 DETALLE · sus pies pisan la tierra
    e('jardin_baja', oro(ksol=1.1, pos=(.60, .52), disco=.20), (dict(z=0, x=-.2), dict(z=.9, x=.2)), [A('profeta_caminar', 0, -6.6, e=6.2, vel=15, rim='#ffe6b8', lum=('#ffcf90', .12), ref=False, camino=[(0, -1.5, -6.6), (2.1, .9, -6.6)]), Brasas(190, '#ffe6b0', 1.0)]+regado('hierba', 40, -9, 10, 2.0, .6, (.9, 1.6), 7, bate=1.6), 'corte', foco=8.6, tiembla=[(.45, .8), (1.12, .8), (1.8, .8)], rayos=.5, vapor=1.3)
    # 29 CONTRASTE · la sábana en la noche
    e('desierto', noche(ksol=.2, ck=.25), (dict(z=6.0, y=-.3, tilt=-30), dict(z=7.0, y=-.3, tilt=-30)), cuerpo(0, -2.4, 1.6), 'negro', foco=6.4, vapor=1.4)
    # 30 CONTRAPICADO · y él, de pie contra el sol
    g = W_('terminado'); e('jardin_baja', oro(ksol=1.2, pos=(.5, .53), disco=.32), (dict(z=.4), dict(z=3.4)), [A('profeta_alza', 0, -.6, e=2.35, vel=12, t0=.6, rim='#fff0d0', lum=('#ffd9a0', .12), brillo=.25), Brasas(220, '#ffe6b0', 1.2)]+regado('hierba', 30, -10, 8, 2.4, 1.3, (.8, 1.3), 5, bate=1.7), 'luz', foco=15, tiembla=[(g, .7)], rayos=.6, vapor=1.4)
    # 31 EMPALME · la nube de luz lo tapa todo y, al abrirse, ya es el primer cuadro
    L = T.fin+.10-N[31]; e('desierto_baja', luna(), (dict(z=.1), dict(z=.4)), gancho()+[Brasas(150, '#ff7a3a', 1.1, viento=.8)], 'luz', foco=18, ap=26, frente=[Orbe(0, -10, 1.8, 6, '#fff2dc', 1.5, nucleo=0, op=[(0, 1), (L*.35, .75), (L, 0)])], vapor=1.7)
    s = lambda t, cat, g=-9, **k: dict(t=t, cat=cat, g=g, **k)
    SO = [s(T.fin-1.1, 'viento', -3, loop=1, dur=2.1, ent=.6, sal=.9, ancla='inicio'), s(T.fin+.08, 'drone', -14), s(T.fin+.02, 'aire', -17), s(.04, 'bestia', -8), s(T('cadáver'), 'corazon', -9), s(N[1]+.1, 'tela', -12), s(T('Moisés'), 'coro', -13), s(N[3], 'viento', -15), s(N[5]+.1, 'respira', -11), s(N[6]+.5, 'coro', -12), s(N[7], 'trueno', -7), s(N[7]+.5, 'arrodilla', -9), s(N[9]+.4, 'brillo', -9), s(T('quería')-.2, 'bestia', -7), s(N[12]+.1, 'alas', -6), s(N[12]+.3, 'dragon', -8), s(N[13]+.6, 'desenvaina', -7), s(N[14], 'coro', -11), s(N[15]+.1, 'desenvaina', -8), s(N[15]+.3, 'tension', -14), s(T('no lo')+.12, 'espada', -6), s(N[18], 'aire_grave', -7), s(N[18]+.1, 'grito', -13), s(N[19]+.1, 'corazon', -9), s(N[20], 'tela', -11), s(N[21], 'reloj', -9), s(N[21], 'aire', -11), s(T('brillar')+.6, 'brillo', -9), s(T('dos hombres'), 'coro', -10), s(N[28]+.4, 'pasos', -8), s(N[30]+.1, 'coro', -13)]
    return Corto(T, E, rojo=['cadáver', 'entrar', 'diablo#2', 'raro', 'reprenda'], gigante=['Moisés#1', 'Miguel#1'], sub=330, mini=2.15, sonidos=SO, bucle=True)
