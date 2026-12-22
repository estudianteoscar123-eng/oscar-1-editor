# PRIMEROS PLANOS: bustos, manos, pies y objetos para poner cerca del lente. uso: python cerca.py DIR k n [filtro]
from acciones import *
import humano as Hm
def rol(n, **k): return {**ROL[n], 'arma': None, 'arma2': None, 'escudo': None, 'alas': None, **k}
idle = lambda **k: (lambda q: P(**{**k, 'wind': k.get('wind', 12)+7*math.sin(6.283*q), 'head': k.get('head', 0)+2.0*math.sin(6.283*q), 'lean': k.get('lean', 2)+.7*math.sin(6.283*q+1)}))
sube = lambda a, b, **k: K((0, P(head=a, **k)), (1, P(head=b, **{**k, 'wind': k.get('wind', 10)+12})))
LAD, ESP, FRE = -28, -104, 62
F = {}                                                       # nombre: (cuadros, pose(q), rol, giro de cámara, alto en m, centro z, píxeles)
for n in ('profeta', 'hombre', 'pueblo', 'rey', 'soldado', 'moderno', 'demonio'):
    for v, az in (('', LAD), ('_esp', ESP), ('_fre', FRE)): F[f'busto_{n}{v}'] = (8, idle(head=4 if n != 'demonio' else 12), rol(n), az, *((1.06, 1.43) if n != 'demonio' else (1.36, 1.56)), 1100)
F['busto_hombre_mira'] = (16, sube(26, -24), rol('hombre'), LAD, 1.06, 1.43, 1100); F['busto_pueblo_mira'] = (16, sube(24, -24), rol('pueblo'), LAD, 1.06, 1.43, 1100); F['busto_moderno_mira'] = (16, sube(28, -20), rol('moderno'), LAD, 1.06, 1.43, 1100)
F['pies_caminar'] = (20, A['profeta_caminar'][1], rol('profeta'), -52, .80, .36, 900); F['pies_soldado'] = (20, A['lancero_marcha'][1], rol('lancero'), -52, .80, .36, 900)
V = Vector
def tubo(p, r, n=16): return cyl([V(q) for q in p], r, n)
def mano(m, d=58, cx=0., cz=0., curva=.0, abre=1., rama=False, esp=1):
    """mano con cinco dedos y manga; d = hacia dónde apunta (grados)"""
    a = math.radians(d); D = V((math.cos(a), 0, math.sin(a))); N = V((-math.sin(a), 0, math.cos(a)))*esp; Y = V((0, 1, 0)); w = V((cx, 0, cz)); pt = lambda u, v, y=0.: w+D*u+N*v+Y*y; L = []
    L += [tubo([pt(-.10, 0), pt(-.02, 0), pt(.02, .002)], [.031, .027, .030]), tubo([pt(.0, -.012), pt(.05, -.022), pt(.095, -.030)], [.026, .024, .013]), tubo([pt(.0, .0), pt(.05, .0), pt(.10, .0)], [.028, .026, .014]), tubo([pt(.0, .012), pt(.05, .022), pt(.092, .030)], [.026, .024, .013])]
    for v, g, l in ((.034, 11, .072), (.012, 3, .086), (-.011, -4, .081), (-.033, -13, .064)):
        b = [pt(.088, v)]; g0 = math.radians(g*abre); c = 0
        for s in (.42, .32, .26): c += curva; b.append(b[-1]+(D*math.cos(g0)+N*math.sin(g0))*(l*s*math.cos(c))+Y*(-l*s*math.sin(c)))
        L.append(tubo(b, [.0115, .0108, .0098, .0062], 12))
    L.append(tubo([pt(.012, .022), pt(.040, .052), pt(.066, .070), pt(.088, .078)], [.017, .014, .0115, .007], 12))
    bpy.ops.object.select_all(action='DESELECT'); [q.select_set(True) for q in L]; bpy.context.view_layer.objects.active = L[0]; bpy.ops.object.join(); o = bpy.context.object; r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = .0028; r.use_smooth_shade = True; q = o.modifiers.new('s', 'SMOOTH'); q.iterations = 9; q.factor = .5; O = [o]
    rg = []                                                  # manga ancha con pliegues que cuelgan
    for i in range(18):
        u = i/17; c = pt(-.055-.62*u, 0)-V((0, 0, .055*math.sin(u*3.0))); R_ = .040+.085*u**.7; rg.append([tuple(c+N*(R_*math.cos(t)*(1+.07*math.sin(7*t+u*5)))+Y*(R_*math.sin(t))-V((0, 0, .06*(1-u)*max(0, -math.cos(t))*(1-u)))) for t in [2*math.pi*j/60 for j in range(60)]])
    v, f = loft(rg); O.append(mesh('manga', v, f))
    if rama:                                                 # hisopo: la rama con la que se pintó la sangre
        for i in range(26): a2 = R.gauss(0, .30); l = R.uniform(.15, .27); e = pt(.075, .02)+(D*math.cos(a2)+N*math.sin(a2))*l+Y*R.gauss(0, .02); O.append(tubo([pt(.03, .01), pt(.075, .02), e], [.003, .003, .0012], 6)); O += [ell(e-(e-pt(.075, .02))*(.12*k), (.012, .005, .007), rot=R.uniform(0, 3)) for k in range(4)]
    return O
def negro():
    m = bpy.data.materials.get('negro') or bpy.data.materials.new('negro'); m.use_nodes = True; b = m.node_tree.nodes.get('Principled BSDF'); b.inputs['Base Color'].default_value = (.004, .004, .004, 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0; return m
def busto(n, q, mira, m):
    """busto esculpido: manto con pliegues, capucha/pelo/corona/casco, rostro en sombra. q = fase del viento, mira = cabeza arriba(-)/abajo(+)"""
    O = []; ph = 6.283*q; rs = random.Random(sum(map(ord, n))); H = V((.02, 0, 1.665)); a = math.radians(mira); f = V((math.cos(a), 0, -math.sin(a))); u = V((math.sin(a), 0, math.cos(a))); Y = V((0, 1, 0)); W = dict(rey=1.12, soldado=1.10, demonio=1.22, pueblo=.88).get(n, 1.); at = lambda x, y, z: H+f*x+Y*y+u*z
    # hombros + manto: baja desde el cuello en curva, con pliegues que nacen en el cuello
    pr = [(1.60, .066, .070, 0), (1.565, .078, .088, .1), (1.535, .098, .135, .35), (1.510, .115, .180, .6), (1.475, .130, .218, .85), (1.42, .143, .240, 1), (1.33, .152, .252, 1.1), (1.20, .165, .268, 1.2), (1.05, .185, .290, 1.3), (.80, .215, .325, 1.4)]; pr = [(1.60, .072, .078, 0), (1.56, .090, .115, 0), (1.52, .118, .185, 0), (1.46, .140, .235, 0), (1.36, .150, .232, 0), (1.22, .138, .205, 0), (1.05, .120, .178, 0), (.80, .115, .165, 0)] if False else pr; rg = []; N = 220; liso = n == 'moderno'
    for i in range(70):
        g = i/69*(len(pr)-1); k = min(int(g), len(pr)-2); e = g-k; z, rx, ry, fo = [pr[k][j]+(pr[k+1][j]-pr[k][j])*e for j in range(4)]; r_ = []
        for j in range(N):
            t = 6.283*j/N; w = 0 if liso else fo*(.030*math.sin(9*t+1.3*math.sin(2*t+1)+z*5)+.017*math.sin(17*t+z*9+2)+.010*math.sin(31*t-z*14)+.012*math.sin(5*t+z*6+ph)); w += .006*fo*math.sin(23*t+z*40) if n == 'moderno' and z < 1.5 else 0; r_.append((-.012+rx*W**.5*(1+w)*math.cos(t), ry*W*(1+w*.8)*math.sin(t), z-.010*fo*math.cos(2*t)))
        rg.append(r_)
    v, c = loft(rg[::-1]); O.append(mesh('manto', v, c)); O.append(tubo([(-.015, 0, 1.50), at(-.025, 0, -.05)], [.066, .060], 24)); neg = negro()
    if n in ('profeta', 'pueblo', 'parca'):
        vl = n == 'pueblo'; cr = ell(at(-.005, 0, -.010), (.070, .082, .118), rot=a); cr.data.materials.append(neg); O.append(cr); rg = []
        for i in range(44):                                 # capucha: del borde de la cara hacia atrás
            s_ = i/43; e = math.sin(min(1, s_*1.25)*1.5708); fx = .098-.255*s_; cz = math.sqrt(max(0, 1-max(0, (s_-.42)/.58)**2.6)); ry, rz = (.080+.036*e)*cz, (.122+.026*e)*cz; r_ = []
            for j in range(120):
                t = 6.283*j/120; y, z = ry*math.cos(t), rz*math.sin(t); ab = max(0, -math.sin(t))**1.5; fd = .0045*math.sin(9*t+s_*8+.4*math.sin(ph))*min(1, s_*4)+.006*math.sin(4*t+s_*15); r_.append(tuple(at(fx+(.018 if z > 0 else 0)*math.sin(t)*(1-s_)-ab*.030*(1-s_), y*(1+fd*8)+0, z*(1+fd*5)+.012*(1-s_)*max(0, math.sin(t))-ab*(.055+.05*s_)*cz)))
            rg.append(r_)
        v, c = loft(rg); c = [q_ for q_ in c if len(q_) <= 4]; h = mesh('cap', v, c)          # sin tapa: la capucha queda abierta; sd = h.modifiers.new('g', 'SOLIDIFY'); sd.thickness = .010; O.append(h)
        rg = []
        for i in range(36):                                 # caída de la tela sobre los hombros
            s_ = i/35; r_ = []; L = .40 if vl else .22
            for j in range(160): t = 6.283*j/160; w = s_*(.055*math.sin(8*t+s_*2+.5*math.sin(ph))+.03*math.sin(15*t+1)); r_.append((-.030-.012*s_+(.105+.090*s_**.8)*(1+w)*math.cos(t), (.092+(.150 if not vl else .165)*s_**.75)*(1+w)*math.sin(t), 1.600-.030*math.cos(t)*(1-s_)-L*s_**1.35+.012*math.sin(6*t+2)*s_))
            rg.append(r_)
        v, c = loft(rg[::-1]); O.append(mesh('cae', v, c))
        if n == 'profeta': O += barba(at, m, rs, .17, ph, 90)
    else:
        k0 = len(O); O.append(ell(at(-.012, 0, .022), (.098, .080, .108), rot=a)); O.append(ell(at(.030, 0, -.045), (.058, .056, .075), rot=a)); O.append(tubo([at(.082, 0, .012), at(.103, 0, -.022), at(.084, 0, -.034)], [.010, .014, .010], 12)); O.append(ell(at(.062, 0, -.098), (.026, .030, .022), rot=a)); O.append(ell(at(.078, 0, .032), (.016, .050, .012), rot=a)); O += [ell(at(-.010, s*.080, -.012), (.018, .008, .028), rot=a) for s in (-1, 1)]
        [o.data.materials.append(neg) for o in O[k0:]]                  # rostro siempre en sombra
        if n in ('hombre', 'rey'): O += pelo(at, rs, .30, ph, 230)+barba(at, m, rs, .10 if n == 'hombre' else .21, ph, 110)
        if n == 'moderno':
            for i in range(420): t, g = rs.uniform(0, 6.283), rs.uniform(.12, 1.45); p = V((math.cos(t)*math.sin(g)*.100-.014, math.sin(t)*math.sin(g)*.083, math.cos(g)*.110+.024)); (O.append(tubo([at(*p), at(*(p*1.06+V((.012, 0, .010)))), at(*(p*1.09+V((.030, 0, .006))))], [.0065, .005, .0015], 5)) if p.x < .055+.4*max(0, p.z-.07) else None)
            rg = [[tuple(V((-.012+(.080+.016*z_)*math.cos(t), (.084+.018*z_)*math.sin(t), 1.595-.055*z_-.022*math.cos(t)))) for t in [6.283*j/60 for j in range(60)]] for z_ in (0, .3, .7, 1.2)]; v, c = loft(rg[::-1]); O.append(mesh('cuello', v, c))
        if n == 'rey':
            for z0, r0 in ((.062, .011), (.098, .008)): O.append(tubo([at(-.012+.110*math.cos(t), .092*math.sin(t), z0) for t in [6.283*j/48 for j in range(49)]], [r0]*49, 8))
            v = []; 
            for j in range(97): t = 6.283*j/96; pk = abs(((j/12) % 1)*2-1)**1.6; v += [tuple(at(-.012+.108*math.cos(t), .090*math.sin(t), .060)), tuple(at(-.012+(.108+.020*pk)*math.cos(t), (.090+.018*pk)*math.sin(t), .100+.075*pk))]
            c = mesh('cor', v, [(2*j, 2*j+2, 2*j+3, 2*j+1) for j in range(96)]); sd = c.modifiers.new('g', 'SOLIDIFY'); sd.thickness = .006; O.append(c); O += [ell(at(-.012+.129*math.cos(t), .109*math.sin(t), .182), (.010, .010, .012)) for t in [6.283*j/8 for j in range(8)]]
        if n == 'rey': O += [tubo([(-.012+.125*math.cos(t), .158*math.sin(t), 1.528-.035*math.cos(t)) for t in [6.283*j/60 for j in range(61)]], [.026+.004*math.sin(j*2.1) for j in range(61)], 12)]
        if n == 'soldado':
            O.append(ell(at(-.014, 0, .032), (.116, .098, .122), rot=a)); O.append(tubo([at(-.014+.122*math.cos(t), .102*math.sin(t), .020) for t in [6.283*j/40 for j in range(41)]], [.008]*41, 8)); O += [tubo([at(.040, s*.086, .02), at(.052, s*.082, -.05), at(.050, s*.066, -.105)], [.026, .030, .012], 10) for s in (-1, 1)]+[tubo([at(-.10, 0, .02), at(-.135, 0, -.06), at(-.165, 0, -.095)], [.07, .055, .03], 14)]
            for i in range(240): g = math.radians(rs.uniform(18, 205)); b = V((-.014+.118*math.cos(g), rs.gauss(0, .006), .032+.124*math.sin(g))); d = V((math.cos(g)*.9-.25, rs.gauss(0, .05), math.sin(g))); L = rs.uniform(.085, .12); O.append(tubo([at(*b), at(*(b+d*L*.5)), at(*(b+d*L+V((-.02, 0, -.006))))], [.006, .0055, .002], 5))
            for s in (-1, 1): O += [ell((-.015, s*(.205+.016*i), 1.488-.040*i), (.128-.003*i, .078, .034), rot=0) for i in range(5)]
        if n == 'demonio':
            for s in (-1, 1):
                O.append(tubo([at(.015-.012*i-.002*i*i, s*(.062+.040*i-.0040*i*i), .080+.012*i+.0052*i*i) for i in range(8)], [.034, .032, .028, .024, .019, .014, .008, .001], 14)); O += [tubo([(-.03, s*.05, 1.63), (-.04, s*.14, 1.565), (-.02, s*.22, 1.50)], [.05, .062, .06], 14)]
                O += [tubo([(-.03, s*(.20+.045*i), 1.56-.030*i), (-.04, s*(.22+.055*i), 1.64-.040*i), (-.075, s*(.235+.06*i), 1.70-.045*i)], [.020, .012, .001], 8) for i in range(3)]; O.append(tubo([at(-.01, s*.078, -.01), at(-.04, s*.120, .015), at(-.075, s*.150, .045)], [.018, .013, .001], 8))
    return O
def pelo(at, rs, L, ph, k):
    O = []
    for i in range(k):
        t = rs.uniform(.95, 5.33); g = rs.uniform(.10, 1.5); b = V((-.014+.102*math.sin(g)*math.cos(t), .085*math.sin(g)*math.sin(t), .024+.112*math.cos(g))); s = 1 if b.y > 0 else -1; o = V((-.105+.055*rs.random()*(1 if abs(b.y) > .05 else -.2), s*(.115*rs.random() if b.x < .0 else .055+.060*rs.random()), -.06)); e = o+V((-.02+rs.gauss(0, .014)+.012*math.sin(ph+i), s*.030*rs.random(), -L*rs.uniform(.45, .85))); O.append(tubo([at(*b), at(*(b.lerp(o, .5)+V((-.018, s*.012, .018)))), at(*o), at(*(o.lerp(e, .5)+V((-.014, s*.012, 0)))), at(*e)], [.011, .012, .012, .010, .002], 6))
    return O
def barba(at, m, rs, L, ph, k):
    O = []
    for i in range(k): y = rs.gauss(0, .032); y = max(-.060, min(.060, y)); b = V((.060-7*y*y+rs.gauss(0, .006), y, -.070-.03*rs.random()+6*y*y)); e = V((.070-3*y*y+rs.gauss(0, .012), y*.45+.006*math.sin(ph+i), -.10-L*rs.uniform(.5, 1)*(1-6*abs(y)))); O.append(tubo([at(*b), at(*(b.lerp(e, .45)+V((.020, y*.12, 0)))), at(*e)], [.010, .010, .002], 6))
    return O
def oran(m): A_ = mano(m, 74, -.010, 0, .02, .35); B_ = mano(m, 78, .022, -.004, .02, .3); [setattr(o, 'location', V((0, .045, 0))) for o in B_]; return A_+B_
def arco(m):
    O = []; H0 = 2.75; r = .98
    def bl(x, z, sx, sz, rot=0): bpy.ops.mesh.primitive_cube_add(size=1, location=(x, R.uniform(-.05, .05), z)); o = bpy.context.object; o.scale = (sx*.985, .7, sz*.97); o.rotation_euler = (0, rot, 0); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); b = o.modifiers.new('b', 'BEVEL'); b.width = .03; b.segments = 3; O.append(o)
    for s in (-1, 1):
        z = 0
        while z < 5.4:
            h = R.uniform(.34, .50); x = r if z < H0 else math.sqrt(max(0, (r+.34)**2-(z-H0)**2)) if z < H0+r+.34 else 0; w0 = .42 if z < H0 else .5; bl(s*(x+w0/2), z+h/2, w0, h) if z < H0 else None; bl(s*(x+(w0 if z < H0 else 0)+.55), z+h/2, 1.1, h); z += h
    for i in range(13): a = math.pi*(i+.5)/13; bl((r+.21)*math.cos(a), H0+(r+.21)*math.sin(a), .42, (r+.21)*math.pi/13*1.02, -a)
    for i in range(9): bl(-1.6+i*.4, H0+r+.95, .4, .75)
    return O
def reja(m): return [tubo([(-1.25+i*.42, 0, -.2), (-1.25+i*.42+.01, 0, 2.5), (-1.25+i*.42, 0, 5.4)], [.055, .050, .055], 12) for i in range(7)]+[tubo([(-2, -.03, z), (2, -.03, z)], [.05, .05], 10) for z in (.6, 2.5, 4.4)]
def rama(m):
    O = []
    def cr(p, d, l, r, n):
        q = [p]
        for i in range(5): d = (d+V((R.gauss(0, .16), R.gauss(0, .12), R.gauss(-.05, .14)))).normalized(); q.append(q[-1]+d*l/5)
        O.append(tubo(q, [r*(1-.14*i) for i in range(6)], 8))
        for i in range(1, 6):
            if n: cr(q[i], (d+V((R.gauss(0, .8), R.gauss(0, .5), R.gauss(-.25, .6)))).normalized(), l*.52, r*.5, n-1)
            for _ in range(5 if n < 2 else 1): e = q[i]+V((R.gauss(0, .05), R.gauss(0, .05), R.gauss(0, .05))); O.append(ell(e, (.062, .006, .020), rot=R.uniform(-1.5, 1.5)))
    cr(V((-1.5, 0, 2.6)), V((1, 0, -.12)), 2.5, .05, 2); return O
def columna(m):
    rg = [[((.62*(1+.03*math.cos(20*t)))*math.cos(t), .62*(1+.03*math.cos(20*t))*math.sin(t), z) for t in [2*math.pi*j/160 for j in range(160)]] for z in (-.3, 1.5, 3, 5.5)]; v, f = loft(rg); return [mesh('c', v, f)]
def tela(m):
    v = []; nx, ny = 120, 60
    for j in range(ny):
        u = j/(ny-1)
        for i in range(nx): x = i/(nx-1); v.append((-1.4+x*(1.15+.35*u*u)+.03*math.sin(u*7+x*3), .10*math.sin(x*34+2*math.sin(u*2.2))*(.5+.6*u), 5.3-u*5.6))
    return [mesh('t', v, [(j*nx+i, j*nx+i+1, (j+1)*nx+i+1, (j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)], m)]
def eslabones(p0, d, n, l=.30, r=.030, w=.085, lado=0):
    """cadena de hierro: eslabones ovalados que se alternan"""
    d = V(d).normalized(); a = V((0, 1, 0)); b = d.cross(a).normalized(); O = []; p = V(p0)
    for i in range(n):
        s = b*math.cos(.5)+a*math.sin(.5) if (i+lado) % 2 else -b*math.sin(.5)+a*math.cos(.5); q = []
        for j in range(33): t = 6.283*j/32; q.append(tuple(p+d*(math.copysign(l*.28, math.cos(t))+w*math.cos(t))+s*(w*math.sin(t))))
        O.append(tubo(q, [r]*33, 10)); p = p+d*(l*.56+2*w-2.2*r)
    return O
def aro(c, n, R_, r, k=48): n = V(n).normalized(); a = n.orthogonal().normalized(); b = n.cross(a); return tubo([tuple(V(c)+a*R_*math.cos(6.283*j/k)+b*R_*math.sin(6.283*j/k)) for j in range(k+1)], [r]*(k+1), 12)
def cadena(m): return eslabones((0, 0, 5.2), (.04, 0, -1), 16, .50, .062, .165)
def grillete(m):
    D = V((math.cos(math.radians(72)), 0, math.sin(math.radians(72)))); L = mano(m, 72, .02, .03, .06, .9); c = V((.02, 0, .03))-D*.062; b = c-D*.02+V((.062, -.02, -.02))
    return L+[aro(c+D*(.012*i), D, .058, .0135) for i in (-1, 0, 1)]+[aro(b, (0, 1, .2), .020, .007)]+eslabones(b+V((.018, 0, -.022)), (.62, -.1, -1), 9, .062, .0072, .020)
def llave(o, l=.20):                                         # llave antigua que cuelga
    o = V(o); z = V((0, 0, -1)); x = V((1, 0, 0)); O = [aro(o+z*.026, (0, 1, 0), .026, .0075), tubo([o+z*.05, o+z*(.05+l)], [.0085, .0080], 12), tubo([o+z*.058, o+z*.070], [.014, .014], 12), tubo([o+z*(l-.03), o+z*(l-.02)], [.012, .012], 12)]
    for k, w in ((.0, .048), (.022, .030), (.044, .050)): bpy.ops.mesh.primitive_cube_add(size=1, location=o+z*(.045+l-k)+x*(w/2)); c = bpy.context.object; c.scale = (w, .012, .015); O.append(c)
    return O
def llaves(m):
    L = mano(m, 128, .06, .06, .62, .5, esp=-1); c = V((-.035, -.050, .075)); O = L+[aro(c, (.15, 1, 0), .052, .006)]
    for dx, g, l in ((-.026, 17, .19), (.030, -20, .160)):
        K_ = llave((0, 0, 0), l); a = math.radians(g)
        for q in K_: q.location = tuple(V((q.location.x*math.cos(a)+q.location.z*math.sin(a), q.location.y, -q.location.x*math.sin(a)+q.location.z*math.cos(a)))+c+V((dx, 0, -.048))); q.rotation_euler = (0, a, 0)
        O += K_
    return O
def trompeta(m):
    P0, P1 = V((-.95, 0, .05)), V((.62, -.25, 1.05)); n = 60; q = []; r_ = []
    for i in range(n): u = i/(n-1); c = P0.lerp(P1, u); c.z -= .10*math.sin(u*3.14); q.append(c); r_.append(.022+.018*u+.20*max(0, (u-.72)/.28)**2.6)
    d = (q[-1]-q[-2]).normalized(); neg = negro(); b = mesh('n', *loft([[tuple(q[-1]-d*.012+(d.orthogonal().normalized()*math.cos(t)+d.cross(d.orthogonal().normalized())*math.sin(t))*(r_[-1]*k)) for t in [6.283*j/40 for j in range(40)]] for k in (.93, .02)])); b.data.materials.append(neg)
    return [tubo(q, r_, 40), aro(q[-1], d, r_[-1], .010)]+[aro(q[k], q[k+1]-q[k], r_[k]+.006, .009) for k in (3, 14, 30, 41)]+[b]
OB = dict(cadena=(cadena, 4.9, 2.35, 1300), grillete=(grillete, .62, -.03, 1100), llaves=(llaves, .62, -.03, 1100), trompeta=(trompeta, 1.9, .55, 1200), mano_pinta=(lambda m: mano(m, 62, -.02, -.02, .10, 1., True), .62, .05, 1100), mano_toca=(lambda m: mano(m, 38, 0, 0, .16, 1.1), .55, .02, 1100), manos_oran=(oran, .50, -.03, 1000), arco=(arco, 4.9, 2.35, 1500), reja=(reja, 4.9, 2.35, 1400), rama=(rama, 3.0, 1.9, 1200), columna=(columna, 4.9, 2.35, 1200), tela=(tela, 4.9, 2.35, 1200))
if __name__ == '__main__':
    import json
    out, k, n = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); flt = sys.argv[4:]; ok = lambda a: not flt or any(q in a for q in flt)
    J = [(a, 0) for a in OB if ok(a)]+[(a, i) for a in F if ok(a) for i in range(F[a][0])]; J = J[k::n]
    for a, i in J:
        p = f'{out}/{a}_{i:02d}.png' if a in F else f'{out}/{a}.png'
        if os.path.exists(p): continue
        if a in F:
            nf, fn, rl, az, alto, cz, px = F[a]; s, m = escena(px, px, alto, cz, 1, 18, az=az); lp = not a.endswith('_mira'); q = i/nf if lp else i/(nf-1); 
            if a.startswith('busto'):
                hd = fn(q)['head']
                for ob in busto(a.split('_')[1], q if lp else 0, hd, m):
                    if not ob.data.materials: ob.data.materials.append(m)
                    ob.data.polygons.foreach_set('use_smooth', [True]*len(ob.data.polygons))
                s.cycles.use_denoising = False; s.cycles.seed = i; render(p); json.dump(dict(ppm=px/alto, org=[px/2, px]), open(f'{out}/{a}.meta', 'w')); continue
            o, pv = humano(fn(q), rl, m, q if lp else 0, 3)
            for ob in o:
                for md in ob.modifiers:
                    if md.type == 'REMESH': md.voxel_size = .0075
                    if md.type == 'SMOOTH': md.iterations = 7
            centra(o, pv)
        else:
            fn, alto, cz, px = OB[a]; R.seed(5); s, m = escena(px, px, alto, cz, 1, 24, az=-14 if a.startswith('man') else 0)
            for ob in fn(m):
                if not ob.data.materials: ob.data.materials.append(m)
                if ob.type == 'MESH' and a not in ('arco',): ob.data.polygons.foreach_set('use_smooth', [True]*len(ob.data.polygons))
        s.cycles.use_denoising = False; s.cycles.seed = i; render(p); json.dump(dict(ppm=px/alto, org=[px/2, px]), open(p[:-4].rsplit('_', 1)[0]+'.meta' if a in F else p[:-4]+'.meta', 'w'))
