# Bestias, seres y objetos (reiluminables). uso: python bestias.py DIR k n [filtro]
from humano import *
T = lambda path, rad, n=16, fold=0: cyl(path, rad, n, fold)
def V3(*a): return Vector(a)
def une(parts, mat, vox=.03, it=4):
    bpy.ops.object.select_all(action='DESELECT')
    for q in parts: q.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.convert(target='MESH'); bpy.ops.object.join(); o = bpy.context.object; bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = vox; m.use_smooth_shade = True; q = o.modifiers.new('s', 'SMOOTH'); q.iterations = it; q.factor = .5; o.data.materials.clear(); o.data.materials.append(mat); return o
def cabeza_dragon(p, d, s, mat, boca=.3, cuernos=1):
    """p base, d dirección; devuelve piezas"""
    d = d.normalized(); u = V3(-d.z, 0, d.x) if d.x >= 0 else V3(d.z, 0, -d.x); u = u if u.z > 0 else -u; L = V3(0, 1, 0); q = []; up = (d*math.cos(boca*.35)+u*math.sin(boca*.35)); lo = (d*math.cos(boca*.9)-u*math.sin(boca*.9))
    q.append(T([p-d*.10*s, p+up*.18*s+u*.05*s, p+up*.45*s+u*.03*s, p+up*.80*s-u*.01*s, p+up*.98*s-u*.03*s], [.17*s, .20*s, .145*s, .095*s, .03*s], 20)); q.append(T([p-u*.06*s, p+lo*.40*s-u*.05*s, p+lo*.82*s-u*.03*s], [.14*s, .085*s, .02*s], 14))
    for y in (-1, 1):
        if cuernos: b = p+u*.13*s+L*y*.10*s; q += [T([b, b-d*.24*s+u*.12*s+L*y*.07*s, b-d*.52*s+u*.13*s+L*y*.09*s, b-d*.74*s+u*.26*s+L*y*.05*s], [.050*s, .042*s, .026*s, .002*s], 9), T([b-u*.08*s, b-d*.22*s-u*.03*s+L*y*.12*s, b-d*.42*s-u*.06*s+L*y*.15*s], [.034*s, .024*s, .002*s], 8)]
        q.append(ell(p+up*.26*s+u*.16*s+L*y*.10*s, (.055*s, .045*s, .045*s)))
        for i in range(5): t = p+up*(.42+.12*i)*s-u*.055*s+L*y*(.07-.009*i)*s; q.append(T([t, t-u*.085*s], [.018*s, .001*s], 6)); t = p+lo*(.36+.10*i)*s-u*.0*s+L*y*(.055-.009*i)*s; q.append(T([t, t+u*.070*s], [.015*s, .001*s], 6))
    return q
def curva(P_, n=60):
    """Catmull-Rom"""
    P_ = [Vector(p) for p in P_]; P_ = [P_[0]*2-P_[1]]+P_+[P_[-1]*2-P_[-2]]; out = []
    for i in range(n+1): t = i/n*(len(P_)-3); k = min(int(t), len(P_)-4); u = t-k; a, b, c, d = P_[k:k+4]; out.append(((b*2)+(c-a)*u+(a*2-b*5+c*4-d)*u*u+(-a+b*3-c*3+d)*u**3)*.5)
    return out
def puas(C_, r, mat, n=26, h=.5, s0=.05, s1=.95):
    q = []
    for i in range(n): t = s0+(s1-s0)*i/n; k = int(t*(len(C_)-1)); d = (C_[min(k+1, len(C_)-1)]-C_[k]).normalized(); u = V3(-d.z, 0, d.x); u = u if u.z > 0 or abs(u.z) < .2 and u.x < 0 else -u; b = C_[k]+u*r(t)*.8; q.append(T([b-d*r(t)*.25, b+u*h*r(t)*1.6-d*h*r(t)*.9], [r(t)*.30, .002], 7))
    return q
def dragon(m, q):                                            # torso, cuello en S, alas batiendo, cola
    a = 2*math.pi*q; ne = curva([(0, 0, 2.2), (.55, 0, 2.9), (.45, 0, 3.8+.08*math.sin(a)), (1.0, 0, 4.45+.12*math.sin(a)), (1.65, 0, 4.35+.14*math.sin(a+.4))]); r1 = lambda t: .46*(1-t)+.19*t; ta = curva([(-.2, 0, 1.8), (-1.3, 0, 1.0), (-2.5, 0, .55), (-3.6, 0, .75+.2*math.sin(a)), (-4.6, 0, 1.5+.35*math.sin(a+1))]); r2 = lambda t: .50*(1-t)**1.2+.02
    P_ = [T(ne, [r1(i/60) for i in range(61)], 18), T(ta, [r2(i/60) for i in range(61)], 18), ell((-.15, 0, 1.95), (.72, .52, .78), rot=-.5)]+cabeza_dragon(ne[-1], V3(1, 0, -.22+.1*math.sin(a)), 1.25, m, .35+.2*math.sin(a))
    for y in (-1, 1): P_ += [T([(.25, y*.40, 1.9), (.75, y*.55, 1.35), (.70, y*.55, .75), (1.0, y*.55, .72)], [.20, .14, .09, .03]), T([(-.45, y*.42, 1.6), (.05, y*.62, .95), (-.42, y*.62, .45), (-.35, y*.62, .06), (.12, y*.62, .03)], [.34, .24, .13, .10, .05])]
    P_ += puas(ne, r1, m, 16)+puas(ta, r2, m, 20); O = [une(P_, m, .035)]; f = math.sin(a)
    for y in (-1, 1):
        base = V3(-.05, y*.38, 2.65); el = base+V3(-.55, y*1.35, 1.45+.75*f); tp = [el+V3(-.20-.55*k, y*(2.35-.34*k), 1.10-.92*k+1.05*f*(1-.12*k)) for k in range(5)]; v = [tuple(base), tuple(el)]; F = []; row = []
        for k in range(4):
            for j in range(9): u = j/8; w = tp[k].lerp(tp[k+1], u).lerp(el.lerp(base, k/4), .30*math.sin(math.pi*u)); v.append(tuple(w)); row.append(len(v)-1)
        F = [(1, i, j) for i, j in zip(row, row[1:])]+[(0, 1, row[-1])]; O.append(mesh('mb', v, F, m, False)); O.append(T([base, el], [.13, .085], 10)); O += [T([el, el.lerp(t, .5)+V3(0, 0, .08), t], [.062, .038, .006], 8) for t in tp]
    return O
def leviatan(m, q):                                          # bestia marina: cuello que sale del agua y arcos del cuerpo
    a = 2*math.pi*q; s = math.sin(a); c = math.cos(a); ne = curva([(-.6, 0, -.8), (-.35, 0, .6), (-.75, 0, 1.9), (-.35, 0, 3.0+.1*s), (.35, 0, 3.55+.14*s), (1.05, 0, 3.35+.16*c)]); r = lambda t: .50*(1-t)+.24*t; P_ = [T(ne, [r(i/60) for i in range(61)], 20)]+cabeza_dragon(ne[-1], V3(1, 0, -.35+.12*c), 1.55, m, .45+.25*s, 1)+puas(ne, r, m, 22, .75)
    for k, (x, h, R_) in enumerate(((-2.5, 1.25, .40), (-4.3, .80, .29))): b = curva([(x+1.0, 0, -.9), (x+.62, 0, h*.55+.1*math.sin(a+k)), (x, 0, h+.14*math.sin(a+k)), (x-.62, 0, h*.55), (x-1.0, 0, -.9)]); P_ += [T(b, [R_]*61, 18)]+puas(b, lambda t: R_, m, 12, .7, .2, .8)
    return [une(P_, m, .035)]
def serpiente(m, q):                                         # erguida, capucha abierta, lengua
    a = 2*math.pi*q; s = math.sin(a); co = [V3((1.05-.45*i/40)*math.cos(i*.42), (1.05-.45*i/40)*.8*math.sin(i*.42), .16+.0095*i) for i in range(42)]; up = curva([co[-1], (.05, 0, .75), (-.28+.06*s, 0, 1.45), (.06+.10*s, 0, 2.15), (.42+.12*s, 0, 2.42)]); C_ = co+up[1:]; n = len(C_); r = lambda i: .16*min(1, i/14+.1)*(1 if i < 60 else 1); P_ = [T(C_, [max(.012, r(i)) for i in range(n)], 16)]; h = up[34:57]; P_ += [ell(p-V3(.03, 0, 0), (.065, .52*math.sin(math.pi*((i+1)/24)**.8)**.8+.05, .10)) for i, p in enumerate(h)]; P_ += cabeza_dragon(up[-1], V3(1, 0, -.18+.1*s), .55, m, .25+.2*s, 0)
    return [une(P_, m, .022)]
def cuadru(tipo):
    K = dict(leon=(1.0, .34, .72, .16, 'melena'), cordero=(.60, .23, .42, .060, 'lana'), caballo=(1.35, .34, 1.12, .13, 'crin'), quimera=(1.35, .37, 1.12, .14, 'melena'), buey=(1.35, .44, .95, .16, 'cuerno'), lobo=(.95, .22, .66, .09, 'lobo'))[tipo]; L, R_, Hh, lg, ex = K
    def f(m, q, amp=1.0):
        a = 2*math.pi*q; P_ = [T(curva([(-L*.55, 0, Hh+R_*.55), (-L*.2, 0, Hh+R_*.42), (L*.2, 0, Hh+R_*.42), (L*.55, 0, Hh+R_*.62)], 12), [R_*.72, R_*.92, R_*.98, R_*.9, R_*.86, R_*.86, R_*.88, R_*.95, R_*1.03, R_*1.08, R_*1.05, R_*.95, R_*.75], 20)]
        for i, (x, y, ph) in enumerate(((-L*.45, 1, 0), (-L*.45, -1, 3.14), (L*.42, 1, 1.9), (L*.42, -1, 5.0))):
            g = amp*.42*math.sin(a+ph); k = max(0, math.cos(a+ph))*.55*amp; p0 = V3(x, y*R_*.55, Hh+R_*.2); p1 = p0+V3(math.sin(g+(.12 if i < 2 else -.05)), 0, -math.cos(g))*Hh*.52; p2 = p1+V3(math.sin(g-k-(.18 if i < 2 else 0)), 0, -math.cos(g-k))*Hh*.60; p2.z = max(.03, p2.z); P_ += [T([p0, p1, p2], [lg*1.45, lg*.78, lg*.52]), T([p2, p2+V3(lg*.9, 0, 0)], [lg*.62, lg*.40])]
        n0 = V3(L*.5, 0, Hh+R_*.85); hb = .04*math.sin(a*2)
        if tipo == 'caballo': n1 = n0+V3(.42, 0, .62+hb); P_ += [T([n0-V3(.05, 0, .1), n0+V3(.22, 0, .30), n1], [.26, .18, .13]), T([n1-V3(.06, 0, 0), n1+V3(.22, 0, -.10), n1+V3(.50, 0, -.32)], [.13, .11, .06])]+[T([n1+V3(-.04, y*.05, .08), n1+V3(-.02, y*.06, .22)], [.03, .004], 7) for y in (-1, 1)]+[T([n0.lerp(n1, i/9)+V3(-.12, 0, .06), n0.lerp(n1, i/9)+V3(-.34, .03, -.05+.04*math.sin(a+i))], [.05, .008], 7) for i in range(10)]+[T(curva([(-L*.62, 0, Hh+R_*.8), (-L*.85, 0, Hh+R_*.5), (-L*.98, .05*math.sin(a), Hh*.45)], 10), [.05]*4+[.09]*4+[.05, .03, .01], 9)]
        elif tipo == 'quimera':                              # Apocalipsis 9:17: caballo con cabeza de león
            n1 = n0+V3(.40, 0, .52+hb); c_ = n1+V3(.10, 0, .02); P_ += [T([n0-V3(.05, 0, .1), n0+V3(.20, 0, .26), n1], [.30, .25, .22]), ell(c_, (.25, .21, .23)), T([c_+V3(.10, 0, .02), c_+V3(.40, 0, -.05)], [.17, .105]), T([c_+V3(.06, 0, -.13), c_+V3(.32, 0, -.26)], [.10, .05]), ell(c_+V3(-.13, 0, -.04), (.26, .34, .40))]
            P_ += [T([c_+V3(-.06, .24*math.sin(b), .30*math.cos(b)), c_+V3(-.22-.09*(j % 3)-.05*math.sin(a+j), .40*math.sin(b), -.03+.52*math.cos(b))], [.10, .008], 7) for j, b in enumerate([k*6.283/22 for k in range(22)])]+[T([c_+V3(-.20, .22*math.sin(b), .28*math.cos(b)), c_+V3(-.52-.06*(j % 2)-.06*math.sin(a+j), .30*math.sin(b), -.08+.40*math.cos(b))], [.10, .008], 7) for j, b in enumerate([k*6.283/16 for k in range(16)])]+[T([c_+V3(-.02, y*.13, .18), c_+V3(-.05, y*.17, .29)], [.055, .02], 8) for y in (-1, 1)]
            P_ += [T(curva([(-L*.62, 0, Hh+R_*.8), (-L*.92, 0, Hh+R_*.7), (-L*1.15, .05*math.sin(a), Hh*.65), (-L*1.30, 0, Hh*.95+.1*math.sin(a))], 10), [.07]*7+[.06, .05, .09, .02], 9)]
        else:
            n1 = n0+V3(L*.22+.05, 0, R_*.62+hb); hs = dict(leon=.21, cordero=.115, buey=.20, lobo=.145)[tipo]; P_ += [T([n0-V3(.08, 0, .05), n1], [R_*.72, hs*.95]), ell(n1, (hs*1.15, hs*.92, hs)), T([n1+V3(hs*.4, 0, -hs*.15), n1+V3(hs*1.75, 0, -hs*.42)], [hs*.68, hs*.38])]
            if tipo == 'leon': P_ += [ell(n1+V3(-.14, 0, -.05), (.24, .29, .36))]+[T([n1+V3(-.10, .22*math.sin(b), -.02+.28*math.cos(b)), n1+V3(-.30-.05*(j % 3), .30*math.sin(b), -.12+.44*math.cos(b))], [.085, .012], 7) for j, b in enumerate([k*6.283/19 for k in range(19)])]+[T([n1+V3(-.02, .24*math.sin(b), -.04+.30*math.cos(b)), n1+V3(-.10, .35*math.sin(b), -.10+.43*math.cos(b))], [.07, .010], 7) for b in [k*6.283/15 for k in range(15)]]+[T([n1+V3(-.05, 0, -.30), n1+V3(-.12, 0, -.62)], [.17, .03])]+[T(curva([(-L*.6, 0, Hh+R_*.8), (-L*.95, 0, Hh+.05), (-L*1.15, 0, Hh+.22+.1*math.sin(a))], 10), [.035]*8+[.05, .075, .03], 9)]
            if tipo == 'cordero': P_ += [ell(V3(-L*.56+L*1.10*R.random(), R_*1.0*math.sin(b), Hh+R_*.50+R_*1.0*math.cos(b)), (.082, .082, .080)) for b in [R.uniform(0, 6.283) for _ in range(190)]]+[ell(n1+V3(-.02, y*.11, .02), (.035, .075, .03)) for y in (-1, 1)]
            if tipo == 'buey': P_ += [T([n1+V3(0, y*.12, .12), n1+V3(.02, y*.36, .20), n1+V3(.10, y*.44, .46)], [.05, .038, .004], 9) for y in (-1, 1)]
            if tipo == 'lobo': P_ += [T([n1+V3(-.05, y*.07, .10), n1+V3(-.05, y*.09, .27)], [.05, .004], 7) for y in (-1, 1)]+[T(curva([(-L*.6, 0, Hh+R_*.7), (-L*.9, 0, Hh*.85), (-L*1.12, 0, Hh*.6)], 8), [.05, .06, .085, .095, .095, .085, .06, .035, .008], 10)]
        return [une(P_, m, .022 if tipo != 'cordero' else .014, 1 if tipo in ('leon', 'cordero') else 4)]
    return f
def jinete(m, q):
    o = cuadru('caballo')(m, q, 1.6); p = P(lean=22, h1=62, k1=78, h2=62, k2=78, a1=78+20*math.sin(6.28*q), e1=20, a2=58, e2=40, wind=66, x=0); p['air'] = 1; h, pv = humano(p, dict(largo=.35, cabeza='capucha', manga=.3, capa=1.0, arma='espada'), m, q); pv.location = (-.08, 0, .62+.05*math.sin(6.28*q)); return o+h
def jinete_q(m, q):                                          # ejército de Apocalipsis 9: jinete con lanza sobre la quimera
    o = cuadru('quimera')(m, q, 1.6); p = P(lean=16, h1=62, k1=78, h2=62, k2=78, a1=70+8*math.sin(6.28*q), e1=30, a2=50, e2=50, wind=52, x=0); p['air'] = 1; h, pv = humano(p, dict(largo=.35, cabeza='casco', manga=.2, capa=.9, arma='lanza'), m, q); pv.location = (-.10, 0, .64+.05*math.sin(6.28*q)); return o+h
def muerte(m, q):                                            # el cuarto jinete: paso lento, manto largo, capucha
    o = cuadru('caballo')(m, q, .62); p = P(lean=5+1.5*math.sin(6.28*q), head=8, h1=58, k1=66, h2=58, k2=66, a1=34, e1=52, a2=30, e2=56, wind=26+8*math.sin(6.28*q)); p['air'] = 1; h, pv = humano(p, dict(largo=.75, cabeza='capucha', manga=.8, capa=1.15), m, q, 4); pv.location = (-.08, 0, .64+.025*math.sin(12.57*q)); return o+h
def sepulcro(m): L = tumba(m); bpy.data.objects.remove(L[2]); return L[:2]                  # la tumba abierta, sin piedra
def piedra(m):                                               # la piedra redonda del sepulcro
    v, f = loft([[(r*(1+.018*math.sin(5*t+1)+.010*math.sin(13*t))*math.cos(t), y, 1.15+r*(1+.018*math.sin(5*t+1)+.010*math.sin(13*t))*math.sin(t)) for t in [2*math.pi*j/90 for j in range(90)]] for y, r in ((-.24, .02), (-.24, .5), (-.25, .98), (-.20, 1.10), (.0, 1.14), (.2, 1.10))]); o = mesh('p', v, f)
    for w in o.data.vertices: c = w.co; c.y += .05*fbm(c.x*3, 2, c.z*3)+.02*fbm(c.x*11, 5, c.z*11)
    return [o]
def ala_pluma(m, q):
    wings(feather(m), (0, 0, 0), 1.0, up=.9); [bpy.data.objects.remove(o) for o in list(bpy.data.objects) if o.name.startswith('pluma') and (o.scale.x < 0 or o.location.y < -50)]; return []
def obj(fn): return lambda m, q: fn(m)
def espada_o(m): return [mesh('h', *loft([[(w*math.cos(t), .02*math.sin(t), z) for t in [2*math.pi*j/8 for j in range(8)]] for z, w in ((0, .001), (.18, .065), (1.35, .085))]), m, False), T([(-.32, 0, 1.38), (0, 0, 1.36), (.32, 0, 1.38)], [.03, .04, .03]), T([(0, 0, 1.38), (0, 0, 1.68)], [.032, .030]), ell((0, 0, 1.73), (.055, .055, .055))]
def cruz(m): return [une([mesh('a', *loft([[(x*.14, y*.12, z) for x, y in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for z in (0, 3.6)]), m), mesh('b', *loft([[(x, y*.11, 2.65+z*.13) for y, z in ((-1, -1), (1, -1), (1, 1), (-1, 1))] for x in (-1.05, 1.05)]), m)], m, .03, 1)]
def arca(m):
    def cj(x, y, z, a, b, c): bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z)); o = bpy.context.object; o.scale = (a, b, c); bpy.ops.object.transform_apply(scale=True, location=False, rotation=False); w = o.modifiers.new('b', 'BEVEL'); w.width = .02; w.segments = 2; o.data.materials.append(m); return o
    O = [cj(0, 0, .62, 1.5, .85, .72), cj(0, 0, 1.0, 1.64, .98, .08), cj(0, 0, .28, 1.62, .96, .07)]+[cj(q, -.43, .62, .06, .03, .6) for q in (-.6, -.2, .2, .6)]+[T([(-1.5, y*.52, .42), (1.5, y*.52, .42)], [.045, .045]) for y in (-1, 1)]
    for s in (-1, 1): O += [une([ell((s*.52, 0, 1.22), (.17, .16, .22)), T([(s*.50, 0, 1.3), (s*.42, 0, 1.52)], [.12, .06]), ell((s*.38, 0, 1.60), (.085, .075, .10))], m, .02)]+[mesh('w', [(s*.58, y*.10, 1.40), (s*.60, y*.16, 1.86), (s*.36, y*.18, 2.02), (s*.06, y*.16, 1.94), (s*.16, y*.14, 1.74), (s*.34, y*.12, 1.56)], [(0, 1, 2, 3, 4, 5)], m, False) for y in (-1, 1)]
    return O
def trono(m):
    def cj(x, y, z, a, b, c): bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z)); o = bpy.context.object; o.scale = (a, b, c); bpy.ops.object.transform_apply(scale=True, location=False, rotation=False); w = o.modifiers.new('b', 'BEVEL'); w.width = .04; w.segments = 2; o.data.materials.append(m); return o
    return [cj(0, 0, .15, 2.6, 2.2, .3), cj(0, 0, .42, 2.0, 1.7, .26), cj(0, .1, .80, 1.3, 1.0, .5), cj(0, .60, 1.9, 1.5, .22, 2.7)]+[cj(s*.72, .0, 1.12, .22, 1.1, .5) for s in (-1, 1)]+[T([(s*.72, .6, 3.1), (s*.72, .6, 3.75)], [.11, .004]) for s in (-1, 1)]+[T([(q*.36, .6, 3.2), (q*.40, .6, 3.62+.3*(q == 0))], [.10, .004]) for q in (-1, 0, 1)]
def barca(m):                                                # arca de Noé
    rg = [[(x+(.35*math.copysign(1, x) if math.sin(t) >= -.05 and abs(x) > 2.9 else 0), w*math.cos(t), 1.36+h*math.copysign(1, x)*0+(.0 if math.sin(t) > 0 else 1.34*(1-(abs(x)/4.2)**3)*math.sin(t))+up*(math.sin(t) > -.3)) for t in [2*math.pi*j/40 for j in range(40)]] for x, w, up, h in [(-3.6, .10, .75, 0), (-3.2, .62, .42, 0), (-2.4, 1.0, .12, 0), (-1.2, 1.2, 0, 0), (0, 1.25, 0, 0), (1.2, 1.2, 0, 0), (2.4, 1.0, .12, 0), (3.2, .62, .42, 0), (3.6, .10, .75, 0)]]; v, f = loft(rg); h = mesh('casco', v, f, m)
    def cj(x, z, a, b, c): bpy.ops.mesh.primitive_cube_add(size=1, location=(x, 0, z)); o = bpy.context.object; o.scale = (a, b, c); o.data.materials.append(m); return o
    return [h, cj(0, 1.95, 4.0, 1.5, .85), mesh('t', [(-2.2, -.95, 2.35), (2.2, -.95, 2.35), (2.2, .95, 2.35), (-2.2, .95, 2.35), (-2.2, 0, 2.95), (2.2, 0, 2.95)], [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (0, 3, 2, 1)], m, False)]+[cj(-1.5+i*.75, 2.0, .22, 1.56, .30) for i in range(5)]
def rollo(m): v, f = tube([(0, 0, 0)]*1+[(0, 0, .01)], [.01, .01]); return [mesh('p', [(x, .10*math.sin(z*3), z) for z in [i/20*1.5 for i in range(21)] for x in (-.5, .5)], [(2*i, 2*i+1, 2*i+3, 2*i+2) for i in range(20)], m), T([(-.62, 0, 0), (.62, 0, 0)], [.085, .085]), T([(-.62, .1, 1.5), (.62, .1, 1.5)], [.085, .085])]
def corona(m): return [mesh('c', [(.5*math.cos(t)*k, .5*math.sin(t)*k, z) for z, k in ((0, 1), (.22, 1.03)) for t in [2*math.pi*j/60 for j in range(60)]], [(j, (j+1) % 60, 60+(j+1) % 60, 60+j) for j in range(60)], m)]+[T([(.51*math.cos(t), .51*math.sin(t), .18), (.56*math.cos(t), .56*math.sin(t), .52)], [.085, .004], 6) for t in [2*math.pi*j/9 for j in range(9)]]+[ell((.57*math.cos(t), .57*math.sin(t), .55), (.035, .035, .035)) for t in [2*math.pi*j/9 for j in range(9)]]
def fruto(m): return [une([ell((0, 0, .5), (.42, .42, .40)), ell((.0, 0, .62), (.36, .36, .30))], m, .03, 8), T([(0, 0, .84), (.05, 0, 1.12)], [.03, .02]), mesh('hj', [(.05, 0, 1.0), (.25, .05, 1.16), (.5, 0, 1.12), (.27, -.05, .98)], [(0, 1, 2, 3)], m, False)]
def tumba(m):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6, radius=1); o = bpy.context.object
    for v in o.data.vertices: c = v.co; k = 1+.34*fbm(c.x*1.2+2, c.y*1.2, c.z*1.2)+.16*fbm(c.x*3.4, c.y*3.4+5, c.z*3.4)+.05*fbm(c.x*11, c.y*11, c.z*11); v.co = Vector((c.x*3.1*k, c.y*1.6*k+1.2, max(-.2, c.z*2.9*k)))
    o.data.polygons.foreach_set('use_smooth', [True]*len(o.data.polygons)); n = bpy.data.materials.get('negro') or bpy.data.materials.new('negro'); n.use_nodes = True; n.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0, 0, 0, 1)
    disc = lambda x, z, r, y0, y1, mt: mesh('d', *loft([[(x+r*k*math.cos(t), y, z+r*k*math.sin(t)) for t in [2*math.pi*j/60 for j in range(60)]] for y, k in ((y0, .94), (y0+.06, 1), (y1, 1))]), mt); return [o, disc(-.25, .98, 1.02, -1.28, -.6, n), disc(1.55, 1.02, 1.12, -1.75, -1.42, m)]
def puerta(m):                                               # casa con marco: la abertura queda transparente
    def cj(x, z, a, c, b=.5, y=0): bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z)); o = bpy.context.object; o.scale = (a, b, c); bpy.ops.object.transform_apply(scale=True, location=False, rotation=False); w = o.modifiers.new('b', 'BEVEL'); w.width = .03; w.segments = 2; o.data.materials.append(m); return o
    return [cj(-1.55, 1.75, 1.7, 3.5), cj(1.55, 1.75, 1.7, 3.5), cj(0, 3.0, 1.5, 1.0), cj(0, 3.62, 5.1, .28, .7), cj(-.80, 1.25, .20, 2.5, .62, -.06), cj(.80, 1.25, .20, 2.5, .62, -.06), cj(0, 2.56, 1.95, .22, .62, -.06)]+[cj(-1.8+i*.9, 3.32, .14, .14, .9, -.1) for i in range(5)]
def lanzas(m):
    O = []
    for i in range(6): x = -1.1+i*.44+R.gauss(0, .1); a, b, L = R.gauss(0, .24), R.gauss(0, .2), R.uniform(1.7, 2.8); e = V3(x+a*L, b*L, L); O += [T([(x, 0, -.05), V3(x, 0, 0).lerp(e, .5), e], [.024, .024, .02], 7), T([e, e+(e-V3(x, 0, 0)).normalized()*.10, e+(e-V3(x, 0, 0)).normalized()*.34], [.02, .045, .002], 6)]
    e = V3(.35, 0, 2.7); v = [tuple(e+V3(u*1.15, .10*math.sin(u*5), -.06-w*.8-.14*u*u-.10*math.sin(u*4+w)-(.16*(w > .9)*math.sin(u*11)))) for w in [i/10 for i in range(11)] for u in [j/16 for j in range(17)]]; O += [T([(.35, 0, -.05), (.35, 0, 2.85)], [.028, .026], 7), mesh('b', v, [(j*17+i, j*17+i+1, (j+1)*17+i+1, (j+1)*17+i) for j in range(10) for i in range(16)], m)]; return O
def hierba(m):
    v = []; f = []
    for i in range(420):
        x, y = R.uniform(-1.5, 1.5), R.uniform(-.35, .35); h = R.uniform(.22, .75)*(1-.35*(abs(x)/1.5)**2); a = R.gauss(0, .30); w = R.uniform(.010, .020); k = len(v)
        for q in range(5): u = q/4; c = (x+a*h*u*u, y, h*u); v += [(c[0]-w*(1-u), c[1], c[2]), (c[0]+w*(1-u), c[1], c[2])]
        f += [(k+2*q, k+2*q+1, k+2*q+3, k+2*q+2) for q in range(4)]
    return [mesh('h', v, f, m)]
def mortaja(m, losa=1):                                      # cuerpo cubierto con una sábana que cae: cabeza, pecho, manos cruzadas y pies se adivinan
    z0 = .74 if losa else .03; EL = ((-.86, .15, .135, .265), (-.70, .12, .10, .17), (-.46, .27, .27, .285), (-.20, .26, .23, .27), (-.16, .13, .15, .335), (.12, .30, .20, .235), (.46, .32, .16, .205), (.78, .26, .13, .175), (1.00, .085, .115, .315))
    def alt(x, y):
        h = 0
        for cx, rx, ry, hz in EL: q = 1-((x-cx)/rx)**2-(y/ry)**2; h = max(h, hz*math.sqrt(q)) if q > 0 else h
        return h
    nx, ny = 190, 90; G = [[alt(-1.30+2.6*i/nx, -.62+1.24*j/ny) for j in range(ny+1)] for i in range(nx+1)]
    for _ in range(9): G = [[max(G[i][j]*.985, .25*(G[max(0, i-1)][j]+G[min(nx, i+1)][j]+G[i][max(0, j-1)]+G[i][min(ny, j+1)])) for j in range(ny+1)] for i in range(nx+1)]      # la tela se tensa entre los bultos
    v = []
    for i in range(nx+1):
        for j in range(ny+1):
            x, y = -1.30+2.6*i/nx, -.62+1.24*j/ny; h = G[i][j]; pl = .012*math.sin(y*34+3*math.sin(x*5)+x*7)*min(1, h*5+.25)+.010*fbm(x*7, y*9, 1); z = z0+h+pl; e = abs(y)-.44
            if losa and e > 0: z -= e*3.3*(1+.03*math.sin(x*4+1)+.03*fbm(x*3, 2, 0)); y = math.copysign(.44+e*.30+(.020*math.sin(x*21+2*math.sin(x*4))+.018*fbm(x*8, 3, 1))*min(1, e*8), y)
            v.append((x, y, max(z, .01)))
    O = [mesh('sab', v, [(i*(ny+1)+j, i*(ny+1)+j+1, (i+1)*(ny+1)+j+1, (i+1)*(ny+1)+j) for i in range(nx) for j in range(ny)], m)]; O[0].modifiers.new('g', 'SOLIDIFY').thickness = .012
    for x in (-.70, .30, .90): O.append(T([V3(x+.02*math.sin(u*3), u, z0+G[int((x+1.30)/2.6*nx)][int((u+.62)/1.24*ny)]+.012) for u in [k/30*.46-.23 for k in range(31)]], [.016]*31, 7))
    if losa:
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, .05, .35)); q = bpy.context.object; q.scale = (3.0, 1.0, .72); bpy.ops.object.transform_apply(scale=True, location=False, rotation=False); w = q.modifiers.new('b', 'BEVEL'); w.width = .05; w.segments = 3; bpy.ops.object.modifier_apply(modifier='b'); g = q.modifiers.new('s', 'SUBSURF'); g.subdivision_type = 'SIMPLE'; g.levels = g.render_levels = 5; bpy.ops.object.modifier_apply(modifier='s')
        for k in q.data.vertices: c = k.co; k.co = c*(1+.035*fbm(c.x*2.2+4, c.y*2.2, c.z*2.2)+.015*fbm(c.x*9, c.y*9, c.z*9))
        O.append(q)
    return O
B = {  # nombre: (cuadros, función, tamaño m, centro z, az, px)
 'dragon_loop': (18, dragon, 10.4, 3.6, -34, 1000), 'dragon_frente_loop': (18, dragon, 9.0, 3.4, 58, 1000), 'leviatan_loop': (18, leviatan, 8.2, 2.2, -14, 1000), 'serpiente_loop': (16, serpiente, 3.6, 1.45, -24, 800), 'serpiente_frente_loop': (16, serpiente, 3.6, 1.45, 66, 800),
 'leon_quieto': (12, lambda m, q: cuadru('leon')(m, q, .06), 3.0, .85, -24, 760), 'leon_caminar': (18, cuadru('leon'), 3.0, .85, -24, 760), 'cordero_quieto': (12, lambda m, q: cuadru('cordero')(m, q, .04), 1.9, .55, -24, 640), 'cordero_caminar': (16, cuadru('cordero'), 1.9, .55, -24, 640), 'lobo_correr': (14, lambda m, q: cuadru('lobo')(m, q, 1.7), 2.8, .7, -20, 700), 'buey_caminar': (18, cuadru('buey'), 3.8, 1.0, -24, 700), 'caballo_correr': (14, lambda m, q: cuadru('caballo')(m, q, 1.6), 4.0, 1.3, -20, 800), 'jinete_correr': (14, jinete, 4.8, 1.7, -20, 900),
 'jinete_quimera': (14, jinete_q, 4.8, 1.7, -20, 900), 'jinete_quimera_fre': (14, jinete_q, 4.4, 1.6, 52, 900), 'muerte_paso': (18, muerte, 4.4, 1.6, -22, 1000), 'muerte_paso_fre': (18, muerte, 4.2, 1.6, 50, 1000), 'piedra': (1, obj(piedra), 2.8, 1.15, -10, 800), 'sepulcro': (1, obj(sepulcro), 9.0, 2.2, -14, 1500),
 'ala': (1, ala_pluma, 12.0, 1.7, 0, 1600), 'espada_clavada': (1, obj(espada_o), 2.2, .95, -30, 600), 'cruz': (1, obj(cruz), 4.2, 1.9, -22, 800), 'arca_alianza': (1, obj(arca), 3.4, 1.05, -28, 900), 'trono': (1, obj(trono), 4.4, 2.0, -20, 900), 'barca': (1, obj(barca), 8.0, 1.5, -30, 1000), 'rollo': (1, obj(rollo), 2.2, .75, -12, 700), 'mortaja': (1, obj(mortaja), 3.6, .75, -22, 1200), 'mortaja_suelo': (1, obj(lambda m: mortaja(m, 0)), 2.7, .30, -26, 1200), 'mortaja_pies': (1, obj(mortaja), 3.0, .75, 58, 1200), 'corona': (1, obj(corona), 1.6, .3, -20, 700), 'fruto': (1, obj(fruto), 1.6, .6, -20, 600), 'tumba': (1, obj(tumba), 7.0, 1.6, -14, 1000), 'puerta': (1, obj(puerta), 5.6, 1.9, 0, 1000), 'lanzas': (1, obj(lanzas), 4.2, 1.6, -12, 900), 'hierba': (1, obj(hierba), 3.4, .5, 0, 900),
}
if __name__ == '__main__':
    import json; out, k, n = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); flt = sys.argv[4:]; J = [(a, i) for a in B if not flt or any(q in a for q in flt) for i in range(B[a][0])][k::n]; last = None; os.makedirs(out, exist_ok=True)
    for a, i in J:
        nf, fn, al, cz, az, px = B[a]; p = f'{out}/{a}_{i:02d}.png' if nf > 1 else f'{out}/{a}.png'
        if os.path.exists(p): continue
        if last != a: s, m = escena(px, px, al, cz, 1, 14, az=az, cx=5.0 if a == 'ala' else 0); s.cycles.use_denoising = False; last = a; e = al/2.75; [setattr(q.data, 'energy', q.data.energy*e*e) or setattr(q.data, 'size', q.data.size*e) or setattr(q, 'location', Vector((q.location.x*e+(5.0 if a == 'ala' else 0)*(1-e), q.location.y*e, cz+(q.location.z-cz)*e))) for q in bpy.data.objects if q.type == 'LIGHT']
        limpia(); R.seed(5); O = fn(m, i/nf)
        for q in O:
            if q.type == 'MESH' and not q.data.materials: q.data.materials.append(m)
        render(p); json.dump(dict(ppm=px/al, org=[px/2-(5.0*px/al if a == 'ala' else 0), (cz+al/2)*px/al]), open(f'{out}/{a}.meta', 'w'))
