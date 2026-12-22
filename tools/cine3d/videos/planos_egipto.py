# EGIPTO CON PLANOS (voz de zk59). Cada toma: 3 capas (cerca / medio / fondo), un tamaño y un ángulo distinto al anterior, y un enfoque con motivo.
# GG general · M medio · PP primer plano · DET detalle · OTS sobre el hombro · CP contrapicado (poder) · PIC picado (pequeñez)
from corto import *
def corto(T):
    noche = lambda **k: Luz(**{**dict(sol='#a9c4ff', cielo='#0a1434', horiz='#24407e', lado='#6a86d8', luna='#5a78d8', emis='#ff8f35', pos=(.5, .335), disco=.15, ksol=.5, ck=.50, nd=44), **k})
    oro = lambda **k: Luz(**{**dict(sol='#ffcf8a', cielo='#1a1018', horiz='#8a5426', lado='#ffa24a', luna='#5a5a9a', emis='#ffb050', pos=(.5, .47), ksol=.32, ck=.42, cl=.8, nd=42), **k})
    negra = lambda **k: noche(**{**dict(ksol=0, ck=.02, cl=.02, cm=.03, ch=.02, cc=.02, disco=0), **k})
    D = lambda x, y, e=5.2, **k: alado('pueblo_quieto_fre', x, y, e, ala=e*1.15, bate=4, veloz=1.5, vel=7, **k)
    OJ = ('#ff2a14', [(.553, .243), (.607, .243)], .0085)
    E = []; N = ['y solo se detenía', 'En la película', 'La Biblia dice algo', 'Dios ya había', 'Y el faraón seguía', 'Entonces Moisés', None, 'La Biblia no lo llama', 'Lo llama "el destructor', 'Y dio una sola', 'pongan sangre', 'Donde vea', '¿Por qué sangre', 'Esa noche', 'Murió', 'Del palacio', 'hasta el último', '¿Y sabes lo peor', 'Hasta los animales', 'La Biblia dice que hubo', 'No había una sola', 'Menos en las que', 'Ahí, el destructor', 'Miraba la sangre', 'y seguía de largo', 'Esa misma noche', 'De ahí nace', 'Pascua significa', 'Y quince siglos', 'Por eso la sangre', 'Siempre fue una señal', 'Mándaselo']
    t = [0, .95]+[T(n) if n else T('medianoche', 2)-.12 for n in N]+[T.fin-.35, T.fin+1]; i = [0]
    def e(mundo, luz, cam, cosas, tr='corte', gig=None, sub=None, **k):
        a, b = t[i[0]], t[i[0]+1]; i[0] += 1; L = b-a; cam = cam(L) if callable(cam) else [(0, cam[0]), (L, cam[1])]; k.setdefault('foco', None); o = {}
        if gig: o['gig'] = gig
        if sub: o['sub'] = sub
        E.append((a, Escena(mundo, luz, L, cam, cosas, **k), tr, o)); return L
    z = lambda k: t[k+1]-t[k]
    # 0 GANCHO (ley de Víctor: el cuadro 1 ya es acción): la capucha vacía, empujón rápido y los ojos se encienden en 0,1 s
    e('calle', noche(rk=1.5), (dict(z=1), dict(z=3.2)), [], foco=1.7, cerca=[Cerca('busto_profeta_fre', .47, 1.16, 1.0, d=1.7, sigue=.95, va=[(0, 0, .02, .92), (.30, 0, 0, 1.06), (1.2, .01, -.01, 1.14)]), Cerca('busto_profeta_fre', .47, 1.16, 1.0, d=1.7, sigue=.95, ojos=OJ, op=[(.03, 0), (.12, 1)], va=[(0, 0, .02, .92), (.30, 0, 0, 1.06), (1.2, .01, -.01, 1.14)])], frente=[Destello(.10, '#ff3a20', .30, .28)], vapor=1.2, tiembla=[(.08, 1.2)])
    # 1 OTS: hombro en foco -> el destructor al fondo
    e('calle', noche(), (dict(z=0), dict(z=3.4, x=.25)), D(0, 23)+[], foco=[(0, 5), (.35, 36)], cerca=[Cerca('busto_profeta_esp', .17, 1.06, .62, d=1.6, sigue=.95)], vapor=1.3, tiembla=[(.05, 1.0)])
    # 2 M: puerta con sangre, tela que cruza el lente
    e('calle', noche(disco=0, ksol=.25), (dict(z=2.5, x=-.5), dict(z=5.6, x=.6)), [Marco(1.3, -1.2, 1.05), A('hombre_quieto_esp', -1.1, -3.6), Brasas(50, '#ffb070', .5)], foco=[(0, 14), (.8, 8.5)], cerca=[Cerca('tela', .52, 1.02, 1.12, d=1.0, sigue=.88, osc=.8, meneo=2)], vapor=.9)
    # 3 GG con gente que huye pegada al lente
    e('calle', noche(sol='#6dff8a', horiz='#2f9a4a', nube='#4aff70', lado='#3a9a50', luna='#3a8a5a', cielo='#04140a', disco=0, ksol=.45), (dict(z=0), dict(z=2.5)), [Multitud(['hombre_huye'], filas=2, y0=0, y1=8, ancho=2.4, mira=-1, camina=1.6)], 'barrido', foco=16, cerca=[Cerca('busto_pueblo', 1.30, 1.10, .74, mira=-1, d=1.4, va=[(0, 0, 0, 1), (1.5, -1.75, .03, 1.1)], meneo=6), Cerca('busto_hombre', 1.6, 1.14, .84, mira=-1, d=1.1, va=[(.5, 0, 0, 1), (2.2, -2.3, .02, 1.1)], meneo=6)], vapor=3.2)
    # 4 PP: la capucha vacía sale de lo negro y se encienden los ojos
    e('calle', noche(disco=0, ksol=.10, ck=.08, cl=.12, cm=.12, ch=.14, emis='#401008', rk=.55), (dict(z=1), dict(z=3)), [], 'negro', foco=1.7, cerca=[Cerca('busto_profeta_fre', .46, 1.16, 1.02, d=1.7, sigue=.93)], frente=[Orbe(-.05, 0, 0, .001)], vapor=.8)
    E[-1][1].cerca += [Cerca('busto_profeta_fre', .46, 1.16, 1.02, d=1.7, sigue=.93, ojos=OJ, op=[(.75, 0), (1.05, 1)])]
    # 5 GG contraluz: espalda del profeta ante la tormenta
    e('tormenta', Luz(sol='#ff8a70', cielo='#1a0408', horiz='#7a2018', lado='#c03a28', luna='#8a1c1c', pos=(.5, .40), ksol=.7, ck=.5, cm=.7), (dict(z=0, y=.6), dict(z=5, y=1.4)), [Rayo(.45, .30, 0, .58, 3, '#ffd0c0'), Rayo(1.5, .74, 0, .56, 8, '#ffd0c0'), Brasas(200, '#201008', .4, viento=3., k=.4)], 'atravesar', foco=30, cerca=[Cerca('busto_profeta_esp', .60, 1.08, .58, d=2.6, sigue=.97)], tiembla=[(.45, .6), (1.5, .8)])
    # 6 PP + CP: el faraón desde abajo
    e('palacio_baja', oro(), (dict(z=1), dict(z=2.4)), [Fuego(-3.3, 5, 1.6, 1.3), Fuego(3.4, 5, 1.6, 1.3), Brasas(60, '#ffb060', .7)], foco=1.9, cerca=[Cerca('busto_rey', .50, 1.12, .92, d=1.9, va=[(0, -.03, 0, 1), (3, .03, -.01, 1.05)])])
    # 7 OTS del faraón: Moisés le avisa
    e('palacio', oro(), (dict(z=2.4, x=.5), dict(z=4.4, x=.1)), [A('profeta_alza', -.35, -3.6, e=1.12, t0=.6, vel=16)]+[Fuego(m*3.9, y, 1.45, .6) for m in (-1, 1) for y in (-1.3, 3.1, 8.5)]+[A('lancero_firme', m*2.7, y, mira=-m) for m in (-1, 1) for y in (1, 5.4)], foco=[(0, 9), (.5, 8.6)], cerca=[Cerca('busto_rey_esp', .90, 1.10, .74, d=1.5, sigue=.95, osc=.8)])
    # 8 PIC: la gente, diminuta, vista desde el cielo
    e('desierto_alta', noche(pos=(.67, .06), disco=0, ck=1.0, cm=.9, ch=.5, nd=80), (dict(z=0, x=-.6), dict(z=3.5, x=.6)), [Multitud(['pueblo_caminar', 'hombre_caminar'], filas=5, y0=-6, y1=12, ancho=2.0, camina=.8)], 'atravesar', foco=20, cerca=[Cerca('ala', .16, .50, .62, d=1.6, mira=-1, osc=.6, giro=18)] if False else [], vapor=1.2)
    # 9 DET a ras de suelo: botas que marchan
    e('desierto_baja', noche(disco=.13, pos=(.30, .46), ck=.8, cm=.9), (dict(z=0), dict(z=1.2)), [Multitud(['lancero_marcha_fre'], filas=6, y0=-3, y1=16, ancho=1.6)], foco=[(0, 1.5), (.55, 1.5), (1.1, 12)], cerca=[Cerca('pies_soldado', .28, 1.01, .52, d=1.5, vel=18, sigue=.97), Cerca('pies_soldado', .86, 1.05, .62, d=1.2, vel=18, t0=-.35, sigue=.97)], vapor=1.6)
    # 10 CP: el destructor, enorme
    tg = T('destructor')-t[10]; e('calle_baja', noche(disco=.30, pos=(.5, .52), horiz='#30508e'), (dict(z=1.0), dict(z=3.6)), D(0, 6, 4.6, abre=24), gig=(12, 690), sub=300, foco=20, cerca=[Cerca('hierba', .2, 1.02, .16, d=.9, osc=.5)] if False else [], vapor=1.4, tiembla=[(tg, 1.4)])
    # 11 M: el cordero entre la hierba
    e('desierto', noche(disco=0, ksol=.10, ck=.2), (dict(z=6, zoom=1.15), dict(z=7.4, zoom=1.25)), [A('cordero_quieto', .1, -3.6, e=1.35, rim='#ffe2b0'), Haz(.1, -2.6, .8, '#ffe2b0', .34), Brasas(70, '#fff0d0', .3)]+[A('hierba', x, y, e=1., ref=False, bate=1.5) for x, y in ((-1.2, -5.2), (1.3, -5.6), (.2, -6.2), (-.6, -6.6))], 'negro', foco=5.0, vapor=.8)
    # 12 DET: la mano pinta el marco
    L = z(12); e('calle', noche(disco=0, ksol=.2), (dict(z=8.2, x=.9, y=1.1), dict(z=8.6, x=1.1, y=1.0)), [Marco(1.0, -2.6, 1.15, pinta=[(.05, 0), (L-.1, 1)])], foco=3.2, ap=60, cerca=[Cerca('mano_pinta', .30, 1.24, .92, d=2.6, va=[(0, -.18, -.10, 1), (L*.36, .34, -.14, 1), (L*.42, -.10, -.10, 1), (L*.68, -.12, .22, 1), (L*.74, .44, -.08, 1), (L, .44, .24, 1)], meneo=2)], vapor=.6)
    # 13 GG por dentro de un arco: marco dentro del cuadro
    L = z(13); e('calle', noche(disco=.09, pos=(.30, .345)), (dict(z=1.0, x=-.3), dict(z=3.4, x=.3)), [Marco(1.5, -2.5, .95), Marco(-1.9, 3.5, .95)]+D(0, 12, 4.4, camino=[(0, -.2, 16), (L, -3.5, 4)]), foco=20, cerca=[Cerca('arco', .5, 1.04, 1.12, d=2.2, sigue=.86, osc=.6)], vapor=1.5)
    # 14 negro: una sola luz
    e('cueva', negra(), (dict(z=0), dict(z=2.2)), [Orbe(0, -2, 1.6, .10, '#ff1a1a', 2.6, camino=[(0, 0, -2, 6.5), (.62, 0, -2, 1.7), (3, 0, -2, 1.7)], late=.5), Onda(.62, 0, -2, 0, 2.2, '#c01818', .9, 1.1, .2)], 'negro', foco=0, vapor=.4)
    # 15 PIC: todo el pueblo despierto
    e('calle_alta', noche(disco=0, pos=(.6, .05), emis='#ffa050', ce=3.2, cm=.8, ck=.8), (dict(z=-.5, x=-.8), dict(z=3.0, x=.6)), [Multitud(['pueblo_quieto_fre', 'hombre_quieto_fre', 'nino_quieto'], filas=7, y0=-7, y1=14, ancho=1.7, lados=True)], foco=20, vapor=1.6, parpadeo=.12)
    # 16 DET: manos que ruegan, luces que se apagan atrás
    e('calle', noche(disco=.10, pos=(.74, .355), ce=3.2), (dict(z=5, y=.6), dict(z=6.6, y=.5)), [Multitud(['hombre_arrodilla', 'pueblo_ora'], filas=3, y0=0, y1=12, ancho=1.9, lados=True)], foco=[(0, 1.5), (1.0, 1.5), (1.7, 14)], cerca=[Cerca('manos_oran', .40, 1.05, .66, d=1.5, sigue=.96)], vapor=2.0, emk=[(.2, 1), (1.7, 0)])
    # 17 M entre columnas: el rey cae
    e('palacio', oro(sol='#8aa0ff', horiz='#2a3a7a', ck=.3), (dict(z=4.4, y=.5, x=-.7), dict(z=5.8, y=.4, x=.5)), [A('trono', 1.3, 4.5, 0, 1.7), A('rey_cae', -.3, -1.6, e=1.35, vel=24), Fuego(-3.3, 5, 1.6, .8)], foco=9, cerca=[Cerca('columna', .02, 1.03, 1.16, d=1.3, sigue=.80, osc=.7), Cerca('columna', 1.12, 1.03, 1.16, d=1.1, sigue=.80, osc=.7)])
    # 18 M tras la reja
    e('cueva', oro(ck=.10, cl=.35, cm=.10, ksol=.1), (dict(z=6.6, x=-.35), dict(z=8.4, x=.35)), [A('hombre_ora', -.2, -.5, e=1.05), Fuego(1.35, 0, 1.2, .8, op=[(.9, 1), (1.7, 0)], luz=1.4)], ck=[(.9, 1), (1.8, .15)], foco=[(0, 1.5), (.7, 7.2)], cerca=[Cerca('reja', .5, 1.04, 1.10, d=1.5, sigue=.86, rim='#ffa860')])
    # 19 negro
    e('cueva', negra(ck=0, cl=0, cm=.012, ch=.004, cc=.012), (dict(z=8), dict(z=8.6)), [Brasas(14, '#ff8040', .5), Orbe(0, -1, 1.6, .05, '#ff5a30', .8, late=.7)], 'negro', foco=0, vapor=.2, bloom=.6)
    # 20 CP a ras: cae el ganado
    e('desierto_baja', noche(pos=(.40, .56), disco=.26, ck=.8), (dict(z=.4), dict(z=1.8)), [A('buey_caminar', -.4, -8.2, e=1.0, fijo=3, gira=[(.5, 0), (1.05, 82)], sube=[(.5, 0), (1.05, .5)]), A('cordero_quieto', 1.7, -6, e=1.2, fijo=2, gira=[(.8, 0), (1.25, 86)], sube=[(.8, 0), (1.25, .35)]), A('cordero_quieto', -2.3, -4.5, e=1.2, mira=-1, fijo=4, gira=[(.95, 0), (1.4, -86)], sube=[(.95, 0), (1.4, .35)]), A('hierba', 1.2, -12.2, e=.6, ref=False, bate=1.5), A('hierba', -1.1, -12.4, e=.6, ref=False, bate=1.5)], foco=6, vapor=2.)
    # 21 PP que levanta la cabeza + GG del grito
    g0 = T('grito')-t[21]; L = z(21); e('ciudadela', noche(disco=.11, pos=(.70, .355), ck=.9, cm=.8, ch=.7, nd=70), lambda L: [(0, dict(z=1.5)), (g0, dict(z=2.5)), (L, dict(z=.4, y=2.6, tilt=60))], [Multitud(['hombre_cubre', 'pueblo_mira', 'hombre_arrodilla'], filas=6, y0=-6, y1=16, ancho=1.7, vel=12), Onda(g0, 0, -2, r=9, dur=1.6, col='#cfe0ff', polvo=0), Onda(g0+.5, 0, 6, r=12, dur=1.8, col='#cfe0ff', polvo=0)], foco=[(0, 1.6), (g0-.2, 1.6), (g0+.4, 16)], cerca=[Cerca('busto_pueblo_mira', .34, 1.10, .78, d=1.6, t0=max(0, g0-.7), vel=20, va=[(g0+.1, 0, 0, 1), (g0+.9, -.42, .10, 1.1)])], vapor=1.4, tiembla=[(g0, 1.6), (g0+.5, 1.)])
    # 22 travelling con la cámara pegada a la pared
    e('calle', noche(ksol=.3, disco=0, emis='#30406a', ck=.35), (dict(z=2, x=1.4, pan=60), dict(z=7.0, x=-1.0, pan=-50)), [A('hombre_ora', -2.6, -1, mira=-1), A('pueblo_ora', 2.0, .5), A('hombre_arrodilla', -2.2, 4, mira=-1, t0=.3), A('pueblo_ora', 2.4, 7), A('hombre_ora', -2.7, 10, mira=-1)], foco=14, cerca=[Cerca('columna', .95, 1.03, 1.15, d=1.0, sigue=.62, osc=.6), Cerca('busto_pueblo', .10, 1.12, .66, d=1.4, mira=-1, sigue=.80, osc=.8)], vapor=1.7)
    # 23 M: la familia a salvo, vista entre ramas
    e('calle', noche(disco=0, ksol=.15, ck=.25), (dict(z=4.4), dict(z=7.0)), [Marco(0, .5, 1.15, k=2.), A('hombre_quieto_fre', -.30, .30, e=.98), A('pueblo_quieto_fre', .26, .30, e=.92), A('nino_quieto_esp', -.02, .2, e=.62), Brasas(70, '#ffc070', .5)], 'luz', foco=[(0, 1.6), (.8, 10)], cerca=[Cerca('rama', .24, .66, .70, d=1.3, sigue=.85, rim='#ffb060', meneo=3)], vapor=.8)
    # 24 OTS del destructor frente a la puerta
    e('calle', noche(disco=0, ksol=.35, pos=(.30, .40)), (dict(z=2.2, x=-.2), dict(z=3.4, x=.1)), [Marco(1.0, -2.2, 1.0, k=1.8), Fuego(-2.4, 3, 1.4, .5)], foco=[(0, 1.6), (.9, 9)], cerca=[Cerca('busto_profeta_esp', .22, 1.14, .92, d=1.6, sigue=.95, osc=.75)], vapor=1.5, tiembla=[(.95, 1.)])
    # 25 PP: mira la sangre, luz roja en la capucha
    e('calle', noche(disco=0, ksol=.12, ck=.2, ce=3., rk=1.0), (dict(z=4.6, x=.4), dict(z=5.4, x=.6)), [Marco(2.0, 1.6, 1.15, k=1.3)], foco=1.7, cerca=[Cerca('busto_profeta_fre', .40, 1.14, .98, d=1.7, rim='#ff5a34', ojos=OJ, va=[(0, 0, 0, 1), (3, .02, -.01, 1.07)])], vapor=.5)
    # 26 DET: pasos que siguen de largo
    L = z(26); e('calle_baja', noche(disco=.17, pos=(.30, .50)), (dict(z=1.2), dict(z=2.0)), [Marco(.9, -6.0, 1.0, k=1.7)], foco=[(0, 1.4), (.6, 1.4), (1.3, 8)], cerca=[Cerca('pies_caminar', .20, 1.02, .60, d=1.4, vel=17, va=[(0, -.45, 0, 1), (max(1.6, L), 1.25, 0, 1)], osc=.9)], vapor=1.8)
    # 27 PIC: el éxodo, un río de gente
    e('desierto_alta', Luz(sol='#ffb27a', cielo='#141c40', horiz='#c0603a', lado='#ff9a60', luna='#5a6ac0', pos=(.5, .06), ksol=.7, ck=1.1, nd=80), (dict(z=-1.0), dict(z=4.0)), [Multitud(['pueblo_caminar_esp', 'hombre_caminar_esp', 'pueblo_caminar_esp'], filas=13, y0=-8, y1=26, ancho=1.25, pas=.7), Brasas(80, '#ffcf9a', .3, viento=1.2)], 'atravesar', foco=20, vapor=1.0)
    # 28 GG simétrico entre columnas
    e('templo', oro(), (dict(z=4.4), dict(z=7.2)), [A('cordero_quieto', 0, 1.5, e=1.6, rim='#ffe2b0'), A('hombre_ora', -1.5, .6), A('pueblo_ora', 1.6, .6, mira=-1), Haz(0, 2.6, .8, '#ffd890', .34)]+[Fuego(m*3.55, y, 1.7, .55) for m in (-1, 1) for y in (.4, 6)], 'luz', foco=[(0, 5), (1, 10.5)], cerca=[Cerca('tela', .40, 1.03, 1.12, d=1.2, sigue=.82, rim='#ffb468'), Cerca('tela', .60, 1.03, 1.12, mira=-1, d=1.2, sigue=.82, rim='#ffb468')])
    # 29 PIC: pasa por encima de las casas
    L = z(29); e('calle_alta', noche(disco=0, pos=(.5, .05), ck=.9, cm=.8, ce=3.), (dict(z=0), dict(z=3.4)), [Marco(1.9, 2, .95), Marco(-2.0, 7, .95)]+D(0, 4, 3.6, z=3.2, camino=[(0, -5, 8), (L, 4.5, 1)]), foco=18, vapor=1.4)
    # 30 GG + PP: la cruz sobre las manos que oran
    e('cima', Luz(sol='#ff9a5a', cielo='#1a1020', horiz='#b0442a', lado='#ff8a50', luna='#5a4a80', pos=(.5, .40), ksol=.95, disco=.13), (dict(z=0), dict(z=5, y=.8)), [A('cruz', 0, 4.0, 3.4, 1.35), Brasas(90, '#ffb080', .5)], 'atravesar', foco=[(0, 24), (1.6, 24), (2.4, 1.7), (3.4, 1.7), (4.0, 24)], cerca=[Cerca('busto_hombre_esp', .24, 1.10, .56, d=1.7, sigue=.96), Cerca('manos_oran', .82, 1.12, .46, d=1.5, sigue=.96, rim='#ff9a58')], vapor=1.2)
    # 31 negro
    e('cueva', negra(), (dict(z=2), dict(z=2.6)), [Orbe(0, -2, 1.7, .14, '#ff1a1a', 3., late=.6)], 'negro', foco=0, vapor=.4)
    # 32 DET: la mano que busca la luz
    e('calle', noche(disco=0, ksol=.35, ck=.3), (dict(z=2), dict(z=6.2)), [Marco(0, .5, 1.15, k=2.), A('cruz', 0, 14, 5.0, 2.3, op=[(.6, 0), (2.0, 1)], rim='#ffd9a0'), Orbe(0, 15, 9.2, 1.7, '#ffc890', .8, op=[(.6, 0), (2., 1)])], foco=[(0, 1.4), (.7, 1.4), (1.5, 14)], cerca=[Cerca('mano_toca', .16, 1.03, .50, d=1.4, rim='#ffb868', va=[(0, -.12, .10, 1), (1.6, .04, 0, 1)])], vapor=1.)
    # 33 vuelve a la primera imagen (bucle)
    e('calle', noche(), (dict(z=3.4, x=.25), dict(z=0)), D(0, 23), foco=36, cerca=[Cerca('busto_profeta_esp', .17, 1.06, .62, d=1.6, sigue=.95)], vapor=1.3)
    # cierre en bucle: la misma capucha con los ojos apagados -> el video vuelve a empezar y se encienden
    e('calle', noche(rk=1.5), (dict(z=1.4), dict(z=1)), [], foco=1.7, cerca=[Cerca('busto_profeta_fre', .47, 1.16, 1.0, d=1.7, sigue=.95, va=[(0, 0, 0, 1.05), (1.4, 0, .02, .92)])], vapor=1.2)
    return Corto(T, E, rojo=['sangre#1', 'sangre#2', 'nadie', 'muerto', 'sangre#4', 'cordero', 'sangre#6'], gigante=['destructor'], sub=330, mini=T('destructor')+.45)
