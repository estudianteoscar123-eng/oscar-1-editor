# CORCELES de Apocalipsis: el caballo pálido con la Muerte (6:8) y los caballos con cabeza de león (9:17). uso: python corcel.py DIR k n [filtro]
from bestias import *
import cerca as Ce
V = Vector
def hebras(L, mat=None):
    """muchas hebras finas en una sola malla. L = [(puntos, radio inicial)]"""
    v, f = [], []
    for P_, r in L:
        n = len(P_); a, b = tube([V(p) for p in P_], [r*(1-.88*(i/(n-1))**1.6) for i in range(n)], 6); k = len(v); v += a; f += [tuple(k+j for j in q) for q in b]
    return mesh('hebras', v, f, mat)
def cuerpo(q, amp, cab, flaco=1.):
    a = 6.283*q; P_ = []; pie = []; gal = amp > 1; S_ = lambda p, g, l: p+V((math.sin(g), 0, -math.cos(g)))*l
    for i, (x, y, ph) in enumerate(((-.62, 1, 0), (-.62, -1, 3.14 if not gal else .7), (.50, 1, 1.57 if not gal else 2.9), (.50, -1, 4.71 if not gal else 3.7))):
        g = amp*.34*math.sin(a+ph); k = max(0, math.cos(a+ph))*(.75 if not gal else .8*amp); w = y*.17
        if i < 2: p0 = V((x, w, 1.30)); p1 = S_(p0, g*.8+.42, .40); p2 = S_(p1, g-.62-k*.35, .47); p3 = S_(p2, g*1.05+.10-k*.55+(.25*k), .40); p4 = S_(p3, g+.38-k*.9, .145); P_ += [T([p0-V((.03, y*.04, -.10)), p0.lerp(p1, .5), p1], [.235, .20, .135], 18), T([p1, p1.lerp(p2, .45), p2], [.130, .090, .056], 14), T([p2+V((-.030, 0, .045)), p2, p2.lerp(p3, .3), p2.lerp(p3, .8), p3], [.034, .060, .043, .038, .049], 12)]
        else: p0 = V((x, w, 1.22)); p1 = S_(p0, g*.55-.30, .27); p2 = S_(p1, g+.16, .46); p3 = S_(p2, g-k*1.05, .37); p4 = S_(p3, g+.34-k*1.5, .145); P_ += [T([p0+V((.05, -y*.02, .16)), p0, p1], [.17, .165, .115], 18), T([p1, p1.lerp(p2, .4), p2], [.112, .072, .053], 14), T([p2+V((.012, 0, .03)), p2, p2.lerp(p3, .3), p2.lerp(p3, .8), p3], [.050, .056, .040, .036, .047], 12)]
        d = (p4-p3).normalized(); P_ += [T([p3, p4], [.045, .046], 12), T([p4-d*.01, p4+d*.045, p4+d*.085+V((.02, 0, 0))], [.048, .058, .072], 14)]; pie.append((p4+d*.085).z)
    b = .03*math.sin(2*a) if not gal else .06*math.sin(a+1.2); hz = -min(pie) if not gal else -min(pie)+.10*max(0, math.sin(a+.6))
    for y in (-1, 1): P_ += [ell(V((-.60, y*.13, 1.36)), (.25, .17, .24)), ell(V((.50, y*.13, 1.30)), (.19, .14, .27)), ell(V((.40, y*.10, 1.52)), (.16, .10, .16))]
    P_.append(T(curva([(-.86, 0, 1.36), (-.70, 0, 1.46), (-.40, 0, 1.44), (-.05, 0, 1.36), (.28, 0, 1.34), (.55, 0, 1.38), (.72, 0, 1.40)], 26), [.12, .19, .25, .28, .30, .30, .29, .28, .27, .265, .265, .27, .28, .29, .30, .31, .315, .32, .32, .315, .31, .30, .28, .26, .23, .19, .14], 26))
    if flaco: P_ += [T([V((x, y*.10, 1.655-.01*i)), V((x-.015, y*.27, 1.53)), V((x-.045, y*(.322-.006*i), 1.34)), V((x-.085, y*.26, 1.16))], [.012, .021, .022, .010], 8) for y in (-1, 1) for i, x in enumerate([.34-.095*i for i in range(7)])]+[ell(V((-.74+.115*i, 0, 1.705-.055*math.sin(3.14*min(1, i/9))-.0*i)), (.040, .022, .030)) for i in range(11)]
    n = [V((.52, 0, 1.52)), V((.78, 0, 1.78+b*.4)), V((.98, 0, 2.02+b)), V((1.10, 0, 2.17+b))]; P_.append(T(n, [.265, .185, .135, .105], 20)); L = []; c = n[3]
    if cab == 'caballo':
        ab = .10; P_ += [T([c+V((-.03, 0, .01)), c+V((.09, 0, -.01)), c+V((.25, 0, -.17)), c+V((.40, 0, -.345)), c+V((.455, 0, -.43))], [.095, .108, .080, .062, .060], 16), ell(c+V((.085, 0, -.125)), (.115, .068, .120)), T([c+V((.13, 0, -.19)), c+V((.27, 0, -.33)), c+V((.36, 0, -.44-ab*.2))], [.062, .040, .036], 12)]+[T([c+V((.015, y*.055, .07)), c+V((.02, y*.070, .16)), c+V((.045, y*.062, .245))], [.034, .032, .004], 9) for y in (-1, 1)]+[ell(c+V((.155, y*.078, -.055)), (.034, .018, .022)) for y in (-1, 1)]
        for i in range(620):                                # crin: nace en el filo del cuello y cae pegada por los dos lados
            u = R.random()**.9; j = min(2, int(u*3)); w = u*3-j; p = n[j].lerp(n[j+1], w); r_ = [.265, .185, .135, .105]; r_ = r_[j]+(r_[j+1]-r_[j])*w; tg = (n[j+1]-n[j]).normalized(); at_ = V((-tg.z, 0, tg.x)); c0 = p+at_*(r_*.93); y = R.choice((-1, 1, 1)); l = R.uniform(.20, .50); o_ = R.uniform(.96, 1.12); m_ = .035*math.sin(a+u*6+i*.2); q1 = p+at_*(r_*.72*o_)+V((0, y*r_*.72*o_, 0)); q2 = p+at_*(r_*.10)+V((-.03, y*r_*1.04*o_, -.03)); L.append(([c0-at_*.03, c0+at_*.018, q1, q2+V((m_*.5, 0, -.10*l)), q2+V((-.05+m_, y*.012, -.75*l+.0))], R.uniform(.0050, .0085)))
        for i in range(26): y = R.gauss(0, .03); L.append(([c+V((.0, y, .09)), c+V((.09, y*1.3, .10)), c+V((.17+R.gauss(0, .02), y*1.6, -.02+R.gauss(0, .03)))], .009))
    else:                                                    # cabeza de león: hocico ancho, boca abierta, melena
        c = c+V((.10, 0, .0)); P_ += [ell(c, (.215, .185, .195)), T([c+V((.08, 0, .035)), c+V((.25, 0, .0)), c+V((.345, 0, -.030))], [.135, .108, .082], 16), ell(c+V((.33, 0, .015)), (.040, .050, .030)), T([c+V((.02, 0, -.12)), c+V((.18, 0, -.225)), c+V((.275, 0, -.250))], [.092, .064, .045], 14)]+[ell(c+V((.255, y*.055, -.050)), (.075, .050, .050)) for y in (-1, 1)]+[ell(c+V((.135, y*.085, .115)), (.075, .050, .030)) for y in (-1, 1)]+[T([c+V((-.04, y*.12, .14)), c+V((-.05, y*.155, .235))], [.062, .040], 10) for y in (-1, 1)]+[T([c+V((.305, y*.045, -.085)), c+V((.315, y*.045, -.155))], [.014, .002], 7) for y in (-1, 1)]+[T([c+V((.255, y*.038, -.215)), c+V((.268, y*.038, -.150))], [.012, .002], 7) for y in (-1, 1)]
        for i in range(620):
            t = R.uniform(0, 6.283); g = R.random(); o_ = V((-.02-.30*g, math.sin(t)*(.165+.05*g), math.cos(t)*(.185+.06*g))); l = R.uniform(.24, .44)*(1.15 if math.cos(t) < 0 else .85); d = V((-.55-.4*g, math.sin(t)*.75, math.cos(t)*.75-.25)).normalized(); w = .05*math.sin(a+i*.7); p = c+o_; L.append(([p, p+d*l*.4, p+d*l*.75+V((-.05, 0, -.05+w*.5)), p+d*l+V((-.13, 0, -.13+w))], .017))
    for i in range(170 if cab == 'caballo' else 70):         # cola
        y = R.gauss(0, .025); l = R.uniform(.7, 1.15); w = R.gauss(0, .07); s = .10*math.sin(a+R.random()); v_ = .55 if gal else .16; L.append(([V((-.84, y, 1.44)), V((-.98-v_*.3, y*1.5, 1.42)), V((-1.08-v_*.9*l, y*2+w*.5+s*.4, 1.42-.42*l*(1-v_*.6))), V((-1.12-v_*1.5*l, y*2.5+w+s, 1.42-.95*l*(1-v_*.7)))], .013))
    return P_, L, hz, b
def jinetea(n, q, hz, b, m, gal):
    """busto esculpido + brazos + manto largo hecho jirones que cae por los costados del caballo"""
    a = 6.283*q; ya = set(bpy.data.objects.keys()); O = Ce.busto(n, q, 14 if n == 'parca' else 6, m); O += [o for o in bpy.data.objects if o.name not in ya and o not in O and o.type == 'MESH']; up = V((-.10, 0, .84 if n == 'parca' else .80)); neg = None; ln = math.radians(6 if not gal else 20)
    A_ = lambda p: V((p.x*math.cos(ln)+(p.z-1.0)*math.sin(ln), p.y, 1.0+(p.z-1.0)*math.cos(ln)-p.x*math.sin(ln)))+up
    for y in (-1, 1):
        e = V((.10, y*.27, 1.20)); h = V((.40, y*.085, 1.10+.02*math.sin(2*a))) if not (n == 'soldado' and y < 0) else V((.30, y*.30, 1.22)); O += [T([V((-.01, y*.19, 1.47)), V((.02, y*.255, 1.34)), e, e.lerp(h, .55), h], [.075, .082, .086, .098, .118 if n == 'parca' else .055], 16), ell(h+V((.045, 0, -.01)), (.045, .032, .036))]
    if n == 'soldado': O += [T([V((.30, -.30, .15)), V((.42, -.30, 2.75))], [.017, .015], 9), T([V((.42, -.30, 2.75)), V((.425, -.30, 2.83)), V((.44, -.30, 3.08))], [.018, .045, .002], 8)]
    for o in O:
        if o.type != 'MESH': continue
        bpy.context.view_layer.objects.active = o; o.select_set(True); M = o.matrix_basis.copy()
        for v in o.data.vertices: v.co = A_(M @ v.co)
        o.location = (0, 0, 0); o.rotation_euler = (0, 0, 0); o.scale = (1, 1, 1); o.select_set(False)
    N = 150; rg = []; fl = 1.0 if n == 'parca' else .55; w0 = A_(V((-.02, 0, 1.16)))
    for i in range(44):
        s = i/43; r_ = []
        for j in range(N):
            t = 6.283*j/N; fo = 1+s*(.10*math.sin(9*t+1.2*math.sin(2*t))+.05*math.sin(19*t+s*6))+.03*math.sin(5*t+a); X = (.15+.28*s**.6)*fo*math.cos(t); Y = (.17+.235*min(1, s*2.2)**.7)*fo*math.sin(t); atras = max(0, -math.cos(t)); dz = (.10+.98*fl*s)*(.35+.65*abs(math.sin(t))**.6)+.10*atras*s; jr = (.13*math.sin(23*t)+.10*math.sin(37*t+2)+.07*math.sin(61*t))*max(0, s-.72)/.28*fl; r_.append((w0.x+X-(.30+(.10 if gal else 0))*atras*s*s-.05*s*(1 if gal else .2), Y, w0.z-dz-jr*.8+.03*math.sin(a+t*2)*s))
        rg.append(r_)
    v, f = loft(rg[::-1]); f = [c for c in f if len(c) <= 4]; O.append(mesh('manto2', v, f, m)); return O
def corcel(cab, n, amp):
    def f(m, q):
        R.seed(7); P_, L, hz, b = cuerpo(q, amp, cab, 1. if cab == 'caballo' else .6); o = une(P_, m, .0125, 7); R.seed(9); O = [o, hebras(L, m)]+jinetea(n, q, hz, b, m, amp > 1)
        for x in O: x.location = V(x.location)+V((-.1, 0, hz)); 
        return O
    return f
B = {'quimera': (14, corcel('leon', 'soldado', 1.5), 4.6, 1.75, -20, 1000), 'quimera_fre': (14, corcel('leon', 'soldado', 1.5), 4.2, 1.70, 54, 1000), 'muerte_paso': (18, corcel('caballo', 'parca', .8), 4.0, 1.55, -22, 1100), 'muerte_paso_fre': (18, corcel('caballo', 'parca', .8), 3.7, 1.55, 48, 1100), 'muerte_cerca': (18, corcel('caballo', 'parca', .8), 2.55, 2.08, 48, 1500), 'quimera_cerca': (14, corcel('leon', 'soldado', 1.5), 3.1, 1.80, 40, 1800), 'piedra': (1, obj(piedra), 2.8, 1.15, -10, 800)}
if __name__ == '__main__':
    import json; out, k, n = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); pr = '--prueba' in sys.argv; flt = [x for x in sys.argv[4:] if x[0] != '-']; J = [(a, i) for a in B if not flt or any(q == a for q in flt) for i in range(B[a][0])]; J = [(a, i) for a, i in J if not pr or i == 4 or B[a][0] == 1][k::n]; last = None; os.makedirs(out, exist_ok=True)
    for a, i in J:
        nf, fn, al, cz, az, px = B[a]; p = f'{out}/{a}_{i:02d}.png' if nf > 1 else f'{out}/{a}.png'
        if os.path.exists(p): continue
        if last != a: s, m = escena(px, px, al, cz, 1, 14, az=az); s.cycles.use_denoising = False; last = a; e = al/2.75; [setattr(q.data, 'energy', q.data.energy*e*e) or setattr(q.data, 'size', q.data.size*e) or setattr(q, 'location', V((q.location.x*e, q.location.y*e, cz+(q.location.z-cz)*e))) for q in bpy.data.objects if q.type == 'LIGHT']
        limpia(); O = fn(m, i/nf)
        for q in O:
            if q.type == 'MESH':
                if not q.data.materials: q.data.materials.append(m)
                q.data.polygons.foreach_set('use_smooth', [True]*len(q.data.polygons))
        render(p); json.dump(dict(ppm=px/al, org=[px/2, px if 'cerca' in a else (cz+al/2)*px/al]), open(f'{out}/{a}.meta', 'w'))
