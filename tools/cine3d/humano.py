# Siluetas con esqueleto: posan, caminan, pelean y caen. Se hornean "reiluminables":
# canal R = luz desde atrás-derecha, G = atrás-izquierda, B = relleno frontal, A = recorte. El motor les pone el color de cada escena.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
import bpy
S, C = lambda a: math.sin(math.radians(a)), lambda a: math.cos(math.radians(a))
BASE = dict(x=0, z=None, lean=2, tw=0, head=0, a1=8, b1=10, e1=14, a2=-4, b2=10, e2=12, h1=6, k1=4, h2=-6, k2=4, wind=8, air=0, roll=0)
def mixp(a, b, q): return {k: (a[k] if a[k] is None or b[k] is None else a[k]+(b[k]-a[k])*q) for k in BASE}
def P(**k): d = dict(BASE); d.update(k); return d
def keys(ks, q):
    """ks = [(0..1, pose, curva)] ; interpola con suavizado"""
    for (t0, p0, *_), (t1, p1, *c) in zip(ks, ks[1:]):
        if q <= t1:
            u = (q-t0)/(t1-t0); m = c[0] if c else 's'; u = u*u*(3-2*u) if m == 's' else u**2.4 if m == 'in' else 1-(1-u)**2.6 if m == 'out' else u; return mixp(p0, p1, u)
    return ks[-1][1]
def ell(c, r, mat=None, rot=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=28, ring_count=18, location=c); o = bpy.context.object; o.scale = r; o.rotation_euler = (0, rot, 0); return o
def cyl(path, rad, n=14, fold=0): v, f = tube(path, rad, n, fold); return mesh('t', v, f)

def humano(p, rol, mat, phase=0.0, seed=1):
    """rol: dict(largo=0..1 túnica, cabeza, capa, arma, escudo, barba, ancho)"""
    r = rol; H = Vector((0, 0, .95)); th = p['lean']; up = Vector((S(th), 0, C(th))); fw = Vector((C(th), 0, -S(th))); tw = p['tw']
    ch = H+up*.44; sh = lambda s: ch+Vector((-S(tw)*s*.19, C(tw)*s*.19, 0))+up*.02; hp = lambda s: H+Vector((0, s*.10, -.03))
    parts = []; extra = []; legs = {}
    for s, h, k in ((-1, p['h1'], p['k1']), (1, p['h2'], p['k2'])):
        a = hp(s); b = a+Vector((S(h), s*.03, -C(h)))*.44; c = b+Vector((S(h-k), 0, -C(h-k)))*.43; f = c+Vector((C(h-k)*.17+.02, 0, S(h-k)*.17-.02)); legs[s] = (a, b, c)
        parts += [cyl([a, a.lerp(b, .5), b], [.092, .082, .062]), cyl([b, b.lerp(c, .35), c], [.060, .064, .040]), cyl([c+Vector((-.05, 0, -.035)), c.lerp(f, .5)+Vector((0, 0, -.02)), f], [.040, .046, .026])]
    hands = {}
    for s, a, b, e in ((-1, p['a1'], p['b1'], p['e1']), (1, p['a2'], p['b2'], p['e2'])):
        o = sh(s); d = Vector((S(a), s*S(b), -C(a))).normalized(); el = o+d*.29; d2 = Vector((S(a+e), s*S(b)*.4, -C(a+e))).normalized(); w = el+d2*.26; hands[s] = (w, d2)
        sl = r.get('manga', .5); parts += [cyl([o, o.lerp(el, .5), el], [.072, .060, .052+.02*sl]), cyl([el, el.lerp(w, .5), w], [.050+.02*sl, .045+.03*sl, .036+.05*sl], 18), ell(w+d2*.055, (.040, .034, .046))]
    W = r.get('ancho', 1); rg = []
    for q, rx, ry in ((-.06, .125, .155), (.06, .118, .150), (.20, .108, .138), (.32, .125, .165), (.42, .118, .195), (.49, .085, .150), (.55, .052, .062)):
        c = H+up*q; T = tw*max(0, q)/.44; rg.append([tuple(c+fw*(rx*W*math.cos(t))+Vector((-S(T), C(T), 0))*(ry*W*math.sin(t))) for t in [2*math.pi*j/40 for j in range(40)]])
    v, f = loft(rg); parts.append(mesh('torso', v, f))
    hd = p['head']+th*.55; u2 = Vector((S(hd), 0, C(hd))); hc = H+up*.53+u2*.155; parts += [cyl([H+up*.47, hc], [.056, .052]), ell(hc, (.098, .078, .122), rot=math.radians(hd))]
    f2 = Vector((C(hd), 0, -S(hd))); K = r.get('cabeza', 'capucha')
    if K in ('capucha', 'velo'):
        L = .30 if K == 'capucha' else .52; rr = [(-.0, .135, .115, -.012), (.06, .128, .108, -.018), (.105, .108, .093, -.026), (.138, .080, .070, -.036), (.158, .050, .044, -.046), (.168, .018, .016, -.052)]
        low = [( -.10, .125, .118, -.022), (-.18, .135, .150, -.030), (-L, .150+.02, .185, -.055)]
        rg = [[tuple(hc+u2*z+f2*(ox+rx*math.cos(t))+Vector((0, ry*math.sin(t), 0))) for t in [2*math.pi*j/32 for j in range(32)]] for z, rx, ry, ox in low[::-1]+rr]; v, f = loft(rg); parts.append(mesh('cap', v, f))
    if r.get('largo', 1) >= .6 and K != 'corto':            # manto sobre los hombros: caen en curva, sin esquinas
        rg = []
        for dz, rx, ry in ((-.20, .165, .292), (-.13, .158, .290), (-.06, .148, .280), (0, .136, .258), (.04, .120, .215), (.075, .098, .145), (.105, .074, .088), (.13, .060, .068)):
            c = ch+up*dz; k_ = max(0, .06-dz)/.26; rg.append([tuple(c+fw*(rx*W*(1+k_*.10*math.sin(7*t+seed))*math.cos(t)-.008)+Vector((-S(tw), C(tw), 0))*(ry*W*(1+k_*.05*math.sin(9*t+seed))*math.sin(t))-up*(.035*k_*math.cos(2*t))) for t in [2*math.pi*j/56 for j in range(56)]])
        v, f = loft(rg); parts.append(mesh('manto', v, f))
    if K == 'casco':
        parts.append(ell(hc+u2*.03-f2*.01, (.122, .100, .125), rot=math.radians(hd))); n = 14
        cr = [hc+u2*(.03+.155*math.sin(a))+f2*(.150*math.cos(a)-.01) for a in [math.radians(20+i*150/(n-1)) for i in range(n)]]; cr2 = [q+(q-hc).normalized()*.085 for q in cr]
        v = [tuple(q+Vector((0, y, 0))) for q in cr+cr2 for y in (-.018, .018)]; f = []
        for i in range(n-1):
            for A, B in ((0, 1),): f += [(2*i, 2*i+2, 2*(n+i)+2, 2*(n+i)), (2*i+1, 2*(n+i)+1, 2*(n+i)+3, 2*i+3), (2*(n+i), 2*(n+i)+2, 2*(n+i)+3, 2*(n+i)+1)]
        extra.append(mesh('cresta', v, f, mat, smooth=False))
    if K in ('corona', 'pelo', 'cuernos', 'corto'):
        if K in ('corona', 'pelo'):
            ln = .30 if K == 'corona' else .46; rg = [[tuple(hc+u2*z+f2*(ox+rx*math.cos(t))+Vector((0, ry*math.sin(t), 0))) for t in [2*math.pi*j/28 for j in range(28)]] for z, rx, ry, ox in ((-ln, .085, .12, -.10), (-.14, .098, .108, -.055), (0, .108, .096, -.030), (.08, .100, .088, -.018), (.135, .05, .045, -.01))]; v, f = loft(rg); parts.append(mesh('pelo', v, f))
        else: parts.append(ell(hc+u2*.03-f2*.018, (.104, .088, .112)))
        if K == 'corona':
            for j in range(9):
                t = 2*math.pi*j/9; b = hc+u2*.075+f2*(.103*math.cos(t)-.01)+Vector((0, .092*math.sin(t), 0)); parts.append(cyl([b-u2*.03, b+u2*.05, b+u2*.125+(b-hc-u2*.075)*.25], [.026, .022, .003], 8))
        if K == 'cuernos':
            for s in (-1, 1): b = hc+u2*.07+Vector((0, s*.062, 0)); parts.append(cyl([b, b+u2*.10+Vector((0, s*.075, 0))+f2*.02, b+u2*.21+Vector((0, s*.085, 0))+f2*.075, b+u2*.31+Vector((0, s*.045, 0))+f2*.13], [.030, .025, .015, .002], 10))
    if r.get('barba'): parts.append(cyl([hc+f2*.055-u2*.055, hc+f2*.085-u2*.15, hc+f2*.075-u2*(.17+.12*r['barba'])], [.058, .050, .008], 14))
    lg = r.get('largo', 1)
    if lg > 0:                                             # túnica: envuelve las dos piernas, con pliegues que siguen el movimiento
        N = 72; rg = []; end = .42+.50*lg
        def on(s, d):
            a, b, c = legs[s]; return a.lerp(b, min(1, d/.44)) if d <= .44 else b.lerp(c, min(1, (d-.44)/.43))
        for i in range(15):
            q = i/14; d = q*end; A, B = on(-1, d), on(1, d); m = (A+B)/2; dx = abs(A.x-B.x)/2; fl = q**1.2; sway = S(p['wind'])*.30*q*q; ring = []
            for j in range(N):
                t = 2*math.pi*j/N; fo = 1+fl*(.075*math.sin(8*t+seed+phase*6.283)+.045*math.sin(15*t-seed*2+q*2-phase*6.283))
                ring.append((m.x-sway+(.135*W+dx*.96+.085*fl)*fo*math.cos(t), m.y+(.155*W+.075*fl)*fo*math.sin(t), m.z+.02+.02*fl*math.sin(5*t+seed)))
            rg.append(ring)
        v, f = loft(rg[::-1]); parts.append(mesh('tunica', v, f))
    bpy.ops.object.select_all(action='DESELECT')
    for q in parts: q.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.convert(target='MESH'); bpy.ops.object.join(); o = bpy.context.object; bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = .0125; m.use_smooth_shade = True; q = o.modifiers.new('s', 'SMOOTH'); q.iterations = 4; q.factor = .5
    o.data.materials.clear(); o.data.materials.append(mat); objs = [o]+extra
    if r.get('capa'):                                      # capa: tela que cuelga o vuela según 'wind'
        L = 1.02*r['capa']; w = p['wind']; nx, ny = 26, 40
        def fn(u, s):
            y = (u-.5)*2; kl = max(0., min(1., (th-14)/20)); a = w*(.25+.9*s)-th*.4*(1-kl)+th*1.15*kl*(1-.35*s)+9*math.sin(s*5-phase*6.283+y)*min(1, .25+abs(w)/35)*s; return a, y
        pts = []; acc = [ch+up*.03-fw*.10+Vector((0, (i/(nx-1)-.5)*.36, 0)) for i in range(nx)]
        for j in range(ny):
            s = j/(ny-1)
            for i in range(nx):
                a, y = fn(i/(nx-1), s)
                if j: acc[i] = acc[i]+Vector((-S(a), y*.16*(1-.5*s), -C(a)))*(L/ny)
                if j and acc[i].z < .015: acc[i] = Vector((acc[i].x-(.015-acc[i].z)*.9, acc[i].y, .015+.008*math.sin(i*.9+j*.7)))      # al tocar el suelo se tiende hacia atrás
                g = .030*s*math.sin(y*9+seed+phase*6.283*.5)*(1+s); pts.append(tuple(acc[i]+Vector((g, 0, g*.3))))
        f = [(j*nx+i, j*nx+i+1, (j+1)*nx+i+1, (j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)]; objs.append(mesh('capa', pts, f, mat))
    if r.get('alas'):                                      # alas de murciélago: 5 dedos y membrana con curvas
        op = p.get('alas', .75); base = ch-fw*.09
        for sd in (-1, 1):
            tips = [base+Vector((-.18-.10*k, sd*(.30+(1.55-.18*k)*op), .95-.46*k+.10*math.sin(phase*6.283))) for k in range(5)]; el = base+Vector((-.14, sd*(.18+.55*op), .62)); v = [tuple(base), tuple(el)]; f = []; row = []
            for k in range(4):
                for j in range(9):
                    u = j/8; q = tips[k].lerp(tips[k+1], u); q = q.lerp(el.lerp(base, k/4), .34*math.sin(math.pi*u)); v.append(tuple(q)); row.append(len(v)-1)
            for a, b in zip(row, row[1:]): f.append((1, a, b))
            f.append((0, 1, row[-1])); objs.append(mesh('memb', v, f, mat, False))
            objs.append(cyl([base, el], [.034, .028], 8)); objs += [cyl([el, el.lerp(t, .5)+Vector((0, 0, .03)), t], [.020, .013, .003], 7) for t in tips]
        tl = [H+Vector((-.10-.13*i, 0, -.10-.085*i+.012*i*i+.03*math.sin(i*.9+phase*6.283))) for i in range(10)]; objs.append(cyl(tl, [.040-.0036*i for i in range(9)]+[.030], 9))
    def attach(kind, s):
        w, d = hands[s]; g = w+d*.05
        if kind == 'espada':
            n = (d+Vector((0, 0, .0))).normalized(); ax = (Vector((-d.z, 0, d.x))*.55+d*.85).normalized() if r.get('filo') is None else r['filo']; q = Vector((0, 1, 0)); sd = ax.cross(q).normalized()
            pr = [(-.13, .014), (.05, .014), (.055, .034), (.55, .030), (.86, .022), (.98, .001)]; rg = [[tuple(g+ax*z+sd*(ww*math.cos(t))+q*(.008*math.sin(t))) for t in [2*math.pi*j/8 for j in range(8)]] for z, ww in pr]; v, f = loft(rg); a = mesh('hoja', v, f, mat, False); objs.append(a); objs.append(cyl([g+ax*.05-sd*.10, g+ax*.05+sd*.10], [.014, .014], 8))
        if kind in ('lanza', 'baston'):
            ax = Vector((.05, 0, 1)) if kind == 'baston' or p.get('_v') is None else p['_v']; lo = -min(g.z-.02, 1.25) if kind == 'baston' else -.95; hi = min(.62, 2.38-g.z) if kind == 'baston' else 1.15
            objs.append(cyl([g+ax*(lo+(hi-lo)*i/8)+Vector((.012*math.sin(i*1.7), 0, 0))*(kind == 'baston') for i in range(9)], [.017]*8+[.022 if kind == 'baston' else .017], 10))
            if kind == 'lanza': objs.append(cyl([g+ax*hi, g+ax*(hi+.07), g+ax*(hi+.26)], [.018, .042, .001], 6))
            else: e = g+ax*hi; objs.append(cyl([e+Vector((.075*S(a)*1.0-.0, 0, .075-.075*C(a))) for a in range(0, 250, 25)], [.020]*10, 8))
        if kind == 'telefono': bpy.ops.mesh.primitive_cube_add(size=1, location=g+Vector((.03, 0, .05))); b = bpy.context.object; b.scale = (.012, .075, .15); objs.append(b)
        if kind == 'antorcha': objs.append(cyl([g-Vector((0, 0, .22)), g+Vector((0, 0, .26)), g+Vector((.0, 0, .36))], [.016, .020, .036], 10))
        if kind == 'libro': bpy.ops.mesh.primitive_cube_add(size=1, location=g+Vector((.08, .08, .03))); b = bpy.context.object; b.scale = (.20, .28, .05); b.rotation_euler = (0, -.5, 0); objs.append(b)
    if r.get('arma'): attach(r['arma'], -1)
    if r.get('arma2'): attach(r['arma2'], 1)
    if r.get('escudo'):
        w, d = hands[1]; g = w+Vector((.07, .02, 0)); q = Vector((-1, 0, .12)).normalized(); d = Vector((.12, 0, 1)).normalized(); rg = [[tuple(g+q*(-dd)+Vector((0, 1, 0))*(rr*math.cos(t))+d*(rr*math.sin(t))) for t in [2*math.pi*j/36 for j in range(36)]] for rr, dd in ((.29, .0), (.295, .02), (.20, .06), (.06, .085))]; v, f = loft(rg); objs.append(mesh('escudo', v, f, mat))
    lo = 0 if p['air'] else min(min(l[2].z for l in legs.values())-.045, min(H.z-.10, 9)); rt = math.radians(p['roll'])
    piv = bpy.data.objects.new('piv', None); bpy.context.collection.objects.link(piv)
    for q in objs:
        if not q.data.materials: q.data.materials.append(mat)
        q.parent = piv
    piv.rotation_euler = (0, rt, 0); piv.location = (p['x'], 0, (p['z'] or 0)-lo*math.cos(rt)); return objs, piv

def escena(w, h, alto, cz, thr=1, sm=10, az=-28, cx=0):
    s = start(100, sm, (0, 0, 0), 0); s.render.film_transparent = True; s.render.resolution_x, s.render.resolution_y = w, h; s.render.image_settings.color_mode = 'RGBA'; s.view_settings.view_transform = 'Raw'
    try: s.view_settings.look = 'None'
    except Exception: pass
    s.render.threads_mode = 'FIXED'; s.render.threads = thr; s.cycles.max_bounces = 2; s.cycles.sample_clamp_indirect = 1
    d = 30; c = camera((cx+d*S(az), -d*C(az), cz), (cx, 0, cz), 50); c.data.type = 'ORTHO'; c.data.ortho_scale = alto*max(1, w/h)
    A = lambda a, q: (cx+q*S(az+a), -q*C(az+a))
    x, y = A(128, 7); light('AREA', (x, y, cz+1.6), 900, (1, 0, 0), (cx, 0, cz), 2.6); x, y = A(-128, 7); light('AREA', (x, y, cz+1.6), 900, (0, 1, 0), (cx, 0, cz), 2.6); x, y = A(0, 9); light('AREA', (x, y, cz+3), 420, (0, 0, 1), (cx, 0, cz), 5)
    m = bpy.data.materials.new('blanco'); m.use_nodes = True; b = m.node_tree.nodes.get('Principled BSDF'); b.inputs['Base Color'].default_value = (.75, .75, .75, 1); b.inputs['Roughness'].default_value = .7; b.inputs['Sheen Weight'].default_value = .25; return s, m
def centra(objs, piv, cx=0.0, tope=1.25):
    """centra la figura en el cuadro y devuelve el desplazamiento quitado (el motor lo repone)"""
    bpy.context.view_layer.update(); X = []; Z = []
    for o in objs:
        for c in o.bound_box: q = o.matrix_world @ Vector(c); X.append(q.x); Z.append(q.z)
    dx = (min(X)+max(X))/2-cx; dz = max(0, min(Z)) if min(Z) > .08 else 0
    piv.location.x -= dx; piv.location.z -= dz; return round(dx, 4), round(dz, 4)
def limpia():
    for o in [o for o in bpy.data.objects if o.type in ('MESH', 'EMPTY')]: bpy.data.objects.remove(o, do_unlink=True)
    for m in [m for m in bpy.data.meshes if not m.users]: bpy.data.meshes.remove(m)
