# Mundos 3D "reiluminables": R = luz de atrás, G = luz lateral cálida, B = relleno de luna, A = lo que brilla (lava, ventanas, puertas) + profundidad aparte.
# Sin niebla ni color: eso lo pone el motor, así cada video tiene su propia luz. uso: python mundos.py DIR escala muestras nombre...
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
import bpy
out, sc, sm = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); G = {}
def pr(n='m', c=.55, rough=.75, bump=.5, bs=3, vary=.35, spec=.4): return pbr(n, (c, c, c), rough, 0, bump, bs, vary, spec)
def brillo(k=1):                                            # material marcado como emisor (se hornea en su propio pase)
    if 'EMI' in bpy.data.materials: return bpy.data.materials['EMI']
    return glow('EMI', (1, 1, 1), 1)
def caja(x, y, z, sx, sy, sz, m, rz=0, bev=.06):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z)); o = bpy.context.object; o.scale = (sx, sy, sz); o.rotation_euler = (0, 0, rz); bpy.ops.object.transform_apply(location=False, rotation=False, scale=True); o.data.materials.append(m)
    if bev: b = o.modifiers.new('b', 'BEVEL'); b.width = bev; b.segments = 2
    return o
def cil(x, y, z0, z1, r0, r1, m, n=24, est=0):
    rg = []
    for i in range(9): q = i/8; r = r0+(r1-r0)*q; rg.append([(x+r*(1+est*math.cos(n/2*t*1.0))*math.cos(t), y+r*(1+est*math.cos(n/2*t))*math.sin(t), z0+(z1-z0)*q) for t in [2*math.pi*j/(n*3) for j in range(n*3)]])
    v, f = loft(rg); return mesh('c', v, f, m)
def suelo(m, w=60, y0=-14, y1=120, amp=.12, fr=.6, nx=260, ny=380, fn=None): return grid(nx, ny, lambda u, v: ((u-.5)*w*(1+v*2.2), y0+(y1-y0)*v**1.7, amp*fbm((u-.5)*w*fr, (y0+(y1-y0)*v**1.7)*fr)+(fn((u-.5)*w*(1+v*2.2), y0+(y1-y0)*v**1.7) if fn else 0)), m)
ANG = dict(baja=(.42, 10.2, 21), alta=(9.5, -3.2, 25)); VAR = [None]          # el mismo lugar visto desde el suelo (poder) o desde arriba (pequeñez)
def cam(z=1.7, look=5.5, lens=26, y=-15):
    if VAR[0]: z, look, lens = ANG[VAR[0]]
    camera((0, y, z), (0, 6, look), lens)
def luces(back=(0, 60, 22), kb=26000, side=(-16, -4, 9), ks=2600, fill=(3, -16, 14), kf=1300, sb=14, bl=None):
    light('AREA', back, kb, (1, 0, 0), bl or (0, 0, 2), sb); light('AREA', side, ks, (0, 1, 0), (0, 6, 2), 5); light('AREA', fill, kf, (0, 0, 1), (0, 8, 2), 10)
def mont(m, y=90, h=22, w=170, seed=1, z0=-1): return grid(300, 60, lambda u, v: ((u-.5)*w, y+v*30-abs(u-.5)*24, z0+h*max(0, (.30+.75*abs(fbm(u*6, seed, 3))+.28*fbm(u*22, seed, 1)))*(1-abs(v*2-1)**1.4)), m)
def roca(x, y, s, m, seed=0, h=1):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=1, location=(0, 0, 0)); o = bpy.context.object
    for v in o.data.vertices: c = v.co; k = 1+.55*fbm(c.x*1.1+seed, c.y*1.1, c.z*1.1)+.16*fbm(c.x*4, c.y*4+seed, c.z*4); v.co = Vector((c.x*k, c.y*k, c.z*k*h))
    o.data.materials.append(m); o.data.polygons.foreach_set('use_smooth', [True]*len(o.data.polygons)); o.scale = (s, s, s); o.location = (x, y, 0); return o
def desierto():
    cam(1.7, 6.2); m = pr(c=.6, bump=.25, bs=9); suelo(m, 70, amp=.25, fr=.12, fn=lambda x, y: 2.6*max(0, fbm(x*.05+3, y*.06, 1))*min(1, max(0, (abs(x)-2)/7))+.03*math.sin(x*5+y*2.2+fbm(x*.4, y*.4)*5)); mont(pr(c=.45), 84, 13, seed=4)
    p = pr(c=.5, bs=1.2, bump=.4)
    for x, y, s in ((-22, 74, 12), (10, 88, 17), (34, 80, 9)): v = [(x-s, y-s, 0), (x+s, y-s, 0), (x+s, y+s, 0), (x-s, y+s, 0), (x, y, s*1.25)]; mesh('pir', v, [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4)], p, False)
    for i in range(9): roca(R.choice((-1, 1))*R.uniform(4.5, 13), R.uniform(-6, 26), R.uniform(.3, 1.3), p, i, .6)
    luces()
def calle():
    cam(1.7, 6.6); a = pr(c=.5, bs=2.2, bump=.7); w = pr(c=.3, bs=9); e = brillo()
    for sd in (-1, 1):
        for i in range(9):
            y = -9+i*6.2; h = R.uniform(4, 7.4); x = sd*(6.3+R.uniform(-.4, .6)); caja(x, y, h/2, 5, 5.7, h, a); caja(x, y, h+.16, 5.25, 5.9, .32, a)
            if i % 2: caja(x+sd*.8, y+.6, h+1.3, 3, 3.6, 2.6, a)
            for k in range(4): caja(x-sd*2.6, y-2+k*1.3, h-.55, .6, .16, .16, w)
            fx = x-sd*2.52; caja(fx, y, 1.2, .16, 1.3, 2.4, w); caja(fx-sd*.02, y, 2.5, .24, 1.7, .22, w)
            if R.random() < .7: caja(fx-sd*.05, y+1.9, 3.1, .08, .55, .75, e, bev=0)
            if R.random() < .5: caja(fx-sd*.7, y-1.2, 2.9, 1.5, 2.0, .05, w)
            for k in range(R.randint(0, 3)): cil(fx-sd*(.4+k*.45), y-1.9+k*.3, 0, .6+.2*k, .17, .11, a, 10)
    suelo(pr(c=.45, rough=.4, bs=2, spec=.8), 30, amp=.10, fr=1.3); mont(a, 92, 11, seed=8); luces(kb=20000)
def rio():                                                  # el Éufrates: agua ancha, orillas con juncos y ruinas de Babilonia
    cam(1.7, 6.4); w = pr(c=.42, rough=.10, bump=.30, bs=.9, vary=.5, spec=1); t = pr(c=.5, bump=.5, bs=5); b = pr(c=.5, bs=1.6, bump=.5)
    grid(260, 420, lambda u, v: ((u-.5)*34*(1+v*1.6), -14+134*v**1.6, .030*fbm(u*26, v*70)+.016*math.sin(v*420+4*fbm(u*7, v*20))), w)
    eje = lambda y: 1.4*math.sin(y*.045)*min(1, max(0, (y-8)/30))
    for sd in (-1, 1): grid(170, 420, lambda u, v, sd=sd: (eje(-14+134*v**1.6)+sd*(5.6+.7*fbm(v*22, sd*3)+u**1.4*46*(1+v)), -14+134*v**1.6, -.25+1.15*min(1, u*7)**.8+3.2*u*max(0, .4+fbm(u*4, v*9, sd))+.10*fbm(u*40, v*90)), t)
    for i in range(1500):                                   # juncos
        sd = R.choice((-1, 1)); y = -13+R.random()**1.6*70; x = eje(y)+sd*(5.9+abs(R.gauss(0, .9))); h = R.uniform(.9, 2.3); a = R.gauss(0, .16); T_ = [(x, y, 0), (x+a*h*.4, y, h*.55), (x+a*h, y+R.gauss(0, .1), h)]; v, f = tube(T_, [.022, .017, .004], 5); mesh('j', v, f, t)
        if i % 4 == 0: v, f = tube([T_[2], (T_[2][0]+a*.1, T_[2][1], T_[2][2]+.16), (T_[2][0]+a*.2, T_[2][1], T_[2][2]+.30)], [.015, .045, .012], 7); mesh('j', v, f, t)
    for x, y, s_, n in ((-15, 66, 9, 5), (19, 80, 13, 6)):     # zigurats en ruinas
        for k in range(n): q = s_*(1-k/(n+.6)); caja(x+R.gauss(0, .2), y, s_*.17*(k+.5)*1.5, q*2, q*2, s_*.17*1.5, b, bev=.25)
        caja(x, y-s_*1.02, s_*.5, s_*.34, s_*.5, s_*1.05, b, bev=.2)
    for x, y, h in ((-8.8, 6, 5.2), (-9.6, 14, 7.0), (9.2, 11, 6.1), (10.2, 22, 3.6), (-10.5, 27, 6.4), (8.4, 1, 2.4)): cil(x, y, .3, h, .62, .54, b, 16, .03); caja(x, y, .6, 1.7, 1.7, .5, b); caja(x+.08, y, h+.05, 1.0, .9, .35, b, .3, .12)
    for i in range(12): roca(R.choice((-1, 1))*R.uniform(6.3, 11), R.uniform(-9, 26), R.uniform(.25, .9), t, i, .6)
    mont(pr(c=.45), 92, 12, seed=11); luces(kb=24000)
def templo():
    cam(1.8, 6.4, 25); m = pr(c=.6, bs=1.6, bump=.35); e = brillo()
    for sd in (-1, 1):
        for i in range(9):
            y = -8+i*5.6; x = sd*5.2; cil(x, y, .7, 11.5, .95, .80, m, 20, .035); caja(x, y, .35, 2.5, 2.5, .7, m); caja(x, y, 11.9, 2.6, 2.6, .8, m)
            caja(sd*10.2, y, 6.5, .8, 5.7, 13, m)
            if i % 2 == 0: caja(sd*9.75, y, 6.2, .1, .9, 4.2, e, bev=0)
            cil(sd*3.55, y+2.8, 0, 1.5, .10, .07, m, 8); cil(sd*3.55, y+2.8, 1.5, 1.75, .15, .36, m, 12)
        caja(sd*5.2, 15, 12.8, 2.8, 52, 1.1, m)
    for i in range(10): caja(0, -8+i*5.6, 14.2, 21, 1.2, 1.4, m)
    caja(0, 15, 15.6, 22, 54, .6, m)
    for k in range(6): caja(0, 40+k*1.1, .18+.36*k, 11-k*.6, 1.2, .36, m)
    caja(0, 50, 7, 21, .8, 14, m); caja(0, 49.4, 6.6, 4.6, .3, 9, e, bev=0)
    grid(120, 200, lambda u, v: ((u-.5)*22, -14+v*66, .012*fbm(u*30, v*90)), pr(c=.5, rough=.22, bump=.08, bs=2, spec=.9)); luces(back=(0, 47, 8), kb=5200, side=(-8, 2, 9), ks=900, fill=(0, -13, 11), kf=700, sb=6)
def palacio():
    cam(1.7, 5.6, 25); m = pr(c=.55, bs=1.4, bump=.3); e = brillo()
    for sd in (-1, 1):
        for i in range(7):
            y = -6+i*5.4; cil(sd*5.8, y, 0, 12, 1.15, .95, m, 14, .05); caja(sd*5.8, y, 12.3, 3, 3, .9, m); caja(sd*11, y, 7, .8, 5.6, 14, m)
            cil(sd*3.9, y+2.7, 0, 1.25, .12, .08, m, 8); cil(sd*3.9, y+2.7, 1.25, 1.55, .16, .42, m, 14); 
        x = sd*3.6; y = 30                                   # colosos sentados
        caja(x, y, 1.3, 2.3, 3.2, 2.6, m); caja(x, y+.6, 4.0, 2.0, 1.4, 3.2, m, bev=.4); caja(x, y-.9, 2.9, 1.7, 2.4, .8, m, bev=.3); cil(x, y+.5, 5.5, 7.4, .72, .62, m, 16); caja(x, y+.7, 6.5, 2.0, 1.0, 1.9, m, bev=.4)
        for q in (-.5, .5): caja(x+q, y-2.0, 1.45, .6, .7, 2.9, m, bev=.2)
    for k in range(7): caja(0, 26+k*.9, .16+.32*k, 6-k*.25, 1, .32, m)
    caja(0, 34, 3.0, 2.2, 1.6, 1.4, m); caja(0, 34.7, 5.2, 2.2, .4, 4.4, m, bev=.15); [caja(q, 33.8, 4.0, .35, 1.5, .8, m) for q in (-1.0, 1.0)]
    caja(0, 40, 8, 24, .8, 16, m); [caja(q, 39.4, 10.5, .8, .3, 4.5, e, bev=0) for q in (-3.4, 0, 3.4)]; caja(0, 15, 15.4, 24, 54, .6, m)
    grid(120, 200, lambda u, v: ((u-.5)*24, -14+v*56, .012*fbm(u*30, v*90)), pr(c=.5, rough=.2, bump=.08, bs=2, spec=.9)); luces(back=(0, 37.5, 11), kb=5200, side=(-8, 0, 8), ks=900, fill=(0, -13, 11), kf=700, sb=6)
def mar():
    cam(2.0, 6.6, 26, -9.5); w = pr(c=.55, rough=.08, bump=.45, bs=1.3, vary=.8, spec=1)
    def pared(sd):
        def fn(u, v):
            y = -14+u*95; z = v*17; x = 6.2+1.3*math.sin(v*2.2)-1.9*v**3+1.1*fbm(y*.16, z*.22, sd*9)+.5*fbm(y*.6, z*.35, sd*3)+.12*fbm(y*2.4, z*1.1, sd); return (sd*x, y, z+(1.2*fbm(y*.3, 2, sd*5) if v > .8 else 0))
        grid(620, 210, fn, w)
    pared(1); pared(-1); grid(200, 300, lambda u, v: ((u-.5)*18, -14+v*95, .22*fbm(u*9, v*42)+.05*fbm(u*40, v*160)), pr(c=.45, rough=.32, bs=1.4, spec=.8))
    luces(back=(0, 58, 13), kb=24000, side=(-3, 6, 15), ks=1500, fill=(0, -7, 16), kf=1500, sb=9)
def tormenta():
    cam(3.2, 6.0, 26); w = pr(c=.5, rough=.10, bump=.35, bs=1.6, vary=.6, spec=1)
    def ola(x, y): d = min(1, (y+14)/22); return (1.5*math.sin(y*.42+fbm(x*.12, y*.1)*3.2)+.8*math.sin(x*.35+y*.26+2)+.9*fbm(x*.25, y*.25)+.28*fbm(x*.9, y*.9))*(.45+.55*d)
    grid(520, 640, lambda u, v: ((u-.5)*(40+v*190), -14+130*v**1.8, ola((u-.5)*(40+v*190), -14+130*v**1.8)), w); luces(back=(0, 90, 26), kb=60000)
def cueva():
    cam(1.7, 4.6, 25); m = pr(c=.5, bs=1.5, bump=.8)
    def fn(u, v): t = 2*math.pi*u; y = -14+v*62; r = 5.6+1.9*fbm(math.cos(t)*1.2, math.sin(t)*1.2, y*.16)+.55*fbm(math.cos(t)*4, math.sin(t)*4, y*.5)+.12*fbm(math.cos(t)*14, math.sin(t)*14, y*1.7); r *= 1-.35*v; cx = 1.6*math.sin(v*4); return (cx+r*math.cos(t), y, max(-.2, 3.4+r*1.05*math.sin(t)) if math.sin(t) > -.62 else .12*fbm(math.cos(t)*9, y*.8))
    grid(420, 420, fn, m)
    for i in range(26): x = R.uniform(-4.5, 4.5); y = R.uniform(0, 36); cil(x, y, 8.4-R.uniform(0, 3), 4.6+abs(x)*.25+R.uniform(0, 1.6), .42, .01, m, 7) if abs(x) > 1.4 or y > 12 else None
    for i in range(10): roca(R.choice((-1, 1))*R.uniform(2.8, 5), R.uniform(-6, 26), R.uniform(.35, 1.0), m, i, .7)
    luces(back=(-1.2, 46, 5), kb=5200, side=(-3, -2, 5), ks=240, fill=(1, -12, 5), kf=260, sb=4, bl=(0, 0, 1))
def cima():
    cam(1.5, 6.0, 26); m = pr(c=.5, bs=1.1, bump=.9)
    grid(420, 420, lambda u, v: ((u-.5)*46, -13+v*34, -.1+4.6*max(0, 1-((u-.5)*3.1)**2-((v-.52)*2.6)**2)**1.2-9*max(0, abs(u-.5)-.24)-14*max(0, v-.72)+.9*abs(fbm(u*9, v*7, 2))+.22*fbm(u*40, v*32, 4)-.3), m)
    for i in range(16): roca(R.uniform(-9, 9), R.uniform(-9, 6), R.uniform(.3, 1.1), m, i, .8)
    mont(m, 60, 13, 190, 3, -2); mont(m, 95, 24, 260, 6, -2); luces(back=(0, 60, 20), kb=26000)
def cielo():                                                # nubes volumétricas de verdad (densidad con turbulencia), con un pasillo de luz al centro
    cam(3.2, 7.2, 26); bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 46, 9)); o = bpy.context.object; o.scale = (110, 116, 30)
    m = bpy.data.materials.new('nube'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new; L = nt.links.new
    def M(op, a, b=None, c=None, cl=False):
        n = N('ShaderNodeMath'); n.operation = op; n.use_clamp = cl
        for i, v in enumerate((a, b, c)):
            if v is None: continue
            if hasattr(v, 'node'): L(v, n.inputs[i])
            else: n.inputs[i].default_value = v
        return n.outputs[0]
    g = N('ShaderNodeNewGeometry').outputs['Position']; sp = N('ShaderNodeSeparateXYZ'); L(g, sp.inputs[0]); x, y, z = sp.outputs
    n1 = N('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = .105; n1.inputs['Detail'].default_value = 8; n1.inputs['Roughness'].default_value = .60; L(g, n1.inputs['Vector']); f = n1.outputs[0]
    ax = M('ABSOLUTE', x); piso = M('MULTIPLY', M('SUBTRACT', 2.0, z), .12); lado = M('MULTIPLY', M('SUBTRACT', ax, M('MULTIPLY_ADD', y, .10, 7.5)), .034); lado = M('MINIMUM', lado, .17); hueco = M('MULTIPLY', M('MAXIMUM', M('SUBTRACT', M('MULTIPLY_ADD', y, .06, 5.0), ax), 0), -.045); hueco = M('MULTIPLY', hueco, M('MULTIPLY', M('ADD', z, .5), .4, cl=True)); cerca = M('MULTIPLY', M('MAXIMUM', M('SUBTRACT', -4, y), 0), -.05)
    d = M('ADD', M('ADD', M('ADD', M('SUBTRACT', f, .565), piso), lado), M('ADD', hueco, cerca)); d = M('MULTIPLY', M('MAXIMUM', d, 0), 7.5); d = M('MINIMUM', d, 1.1)
    v = N('ShaderNodeVolumeScatter'); v.inputs['Color'].default_value = (.95, .95, .95, 1); v.inputs['Anisotropy'].default_value = .35; L(d, v.inputs['Density']); ou = N('ShaderNodeOutputMaterial'); L(v.outputs[0], ou.inputs['Volume']); o.data.materials.append(m)
    c = bpy.context.scene.cycles; c.volume_bounces = 2; c.max_bounces = 4
    for k, q in (('volume_max_steps', 160), ('volume_step_rate', 2.0)):
        try: setattr(c, k, q)
        except Exception: pass
    luces(back=(0, 96, 17), kb=62000, side=(-34, 0, 22), ks=9000, fill=(6, -24, 30), kf=6500, sb=16)
def abismo():
    cam(2.0, 5.6, 25); m = pr(c=.42, bs=1.3, bump=.9); e = brillo()
    def fn(x, y): g = abs(fbm(x*.16+7, y*.13, 2)); return .55*abs(fbm(x*.35, y*.35, 5))*1.6-(1.5*max(0, 1-g*7.5))
    suelo(m, 44, amp=.10, fr=1.4, nx=520, ny=620, fn=fn); caja(0, 40, -.34, 200, 120, .02, e, bev=0)
    for i in range(34):
        sd = R.choice((-1, 1)); y = R.uniform(-4, 62); x = sd*(5.2+abs(R.gauss(0, 4))+y*.05); h = R.uniform(5, 15)+y*.12; r = R.uniform(.9, 2.2); rg = [[(x+sd*q*1.0+r*(1-q)**.8*(1+.35*fbm(math.cos(t)*2+i, math.sin(t)*2, q*5))*math.cos(t), y+r*(1-q)**.8*(1+.35*fbm(math.cos(t)*2, math.sin(t)*2+i, q*5))*math.sin(t), q*h) for t in [2*math.pi*j/40 for j in range(40)]] for q in [k/22*.985 for k in range(23)]]; v, f = loft(rg); mesh('pua', v, f, m)
    mont(m, 80, 24, 190, 9); luces(back=(0, 62, 8), kb=22000, side=(-12, 2, 2), ks=1200)
def jardin():
    cam(1.7, 5.6, 26); m = pr(c=.45, bs=2, bump=.8); hoja = pr('hoja', c=.55, rough=.6, bump=.2)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=1); b = bpy.context.object; b.data.materials.append(hoja); b.location = (0, -90, 0)
    for v in b.data.vertices: c = v.co; v.co = c*(1+.34*fbm(c.x*2.6, c.y*2.6, c.z*2.6)+.22*fbm(c.x*8, c.y*8, c.z*8))
    def arbol(x, y, s, sd=0):
        rg = [[(x+s*(.55*math.sin(q*2.6+sd)+(.62-.42*q+.5*(1-q)**6)*(1+.16*math.sin(5*t+q*3+sd))*math.cos(t)), y+s*((.62-.42*q+.5*(1-q)**6)*(1+.16*math.sin(5*t+q*3))*math.sin(t)), s*q*6.2) for t in [2*math.pi*j/36 for j in range(36)]] for q in [k/18 for k in range(19)]]; v, f = loft(rg); mesh('tr', v, f, m)
        for i in range(24): a = R.uniform(0, 6.28); d = R.random()**.6*3.6; o = inst(b, (x+s*(.3+d*math.cos(a)), y+s*d*math.sin(a)*.8, s*(6.3+R.uniform(-.5, 2.4)-d*.28)), a, s*R.uniform(.7, 1.45))
    for i in range(20): y = R.uniform(-3, 60); sd = R.choice((-1, 1)); arbol(sd*(6+abs(R.gauss(0, 4))+y*.10), y, R.uniform(.75, 1.35), i)
    arbol(1.2, 24, 1.5, 3); suelo(pr('pasto', c=.42, bs=26, bump=.55, vary=.45), 60, amp=.16, fr=.5)
    luces(back=(1, 48, 13), kb=26000)
def batalla():
    cam(1.7, 5.6, 26); m = pr(c=.42, bs=1.8, bump=.8); suelo(m, 60, amp=.35, fr=.35); mont(m, 92, 13, seed=12); me = pr(c=.6, rough=.35, bs=8, bump=.1)
    for i in range(16): roca(R.choice((-1, 1))*R.uniform(2.6, 12), R.uniform(-6, 26), R.uniform(.25, .9), m, i, .6)
    luces()
def ciudad():
    cam(1.7, 7.4, 25); m = pr(c=.4, bs=1, bump=.12, vary=.12); e = brillo(); vi = pr('vid', c=.25, rough=.15, bump=0, spec=1)
    for sd in (-1, 1):
        for i in range(12):
            y = -9+i*8.6; h = R.uniform(11, 30)+i*.8; an = R.uniform(6, 9); x = sd*(6.8+an/2); caja(x, y, h/2, an, 8, h, m); fx = sd*(6.8-.03)
            for a in range(int(h/1.5)-1):
                for b_ in range(5):
                    if R.random() < .42: caja(fx, y-3.1+b_*1.55, 2.6+a*1.5, .05, .85, .85, e if R.random() < .55 else vi, bev=0)
                    if y > 24 and R.random() < .35: caja(x+R.uniform(-.45, .45)*an, y-4.03, 2.6+a*1.5, .8, .05, .8, e, bev=0)
        for i in range(8): y = -6+i*9; x = sd*4.6; cil(x, y, 0, 5.6, .09, .06, m, 8); caja(x-sd*.7, y, 5.6, 1.5, .12, .10, m); caja(x-sd*1.3, y, 5.52, .5, .22, .07, e, bev=0); caja(sd*5.7, y+4, .12, 2.6, 9, .24, m)
    grid(120, 260, lambda u, v: ((u-.5)*13, -14+v*110, .015*fbm(u*20, v*120)), pr(c=.35, rough=.18, bump=.10, bs=2.5, spec=1)); luces(back=(0, 88, 24), kb=30000, side=(-5, 2, 8), ks=700)
def cuarto():
    cam(1.35, 2.3, 27, -7.6); m = pr(c=.5, bs=1.5, bump=.08, vary=.12); w = pr(c=.35, bs=5, bump=.2); e = brillo()
    caja(0, 4.2, 5.2, 3.3, .3, 1.8, m); [caja(q, 4.2, 3.0, 3.3, .3, 6.4, m) for q in (-3.3, 3.3)]; caja(0, 4.2, .45, 3.4, .3, .9, m); [caja(q, 0, 3, .3, 16, 6.4, m) for q in (-4.2, 4.2)]; caja(0, 0, 6.1, 9, 16, .3, m)
    [caja(q, 4.1, 2.6, .10, .14, 3.5, w) for q in (-1.6, 0, 1.6)]; [caja(0, 4.1, z, 3.3, .14, .10, w) for z in (.95, 2.6, 4.25)]; grid(20, 20, lambda u, v: ((u-.5)*9, -9+v*14, 0), pr(c=.4, rough=.35, bs=3, bump=.1))
    caja(-2.5, 2.2, .38, 2.7, 3.3, .5, w, bev=.12); caja(-2.5, 2.1, .72, 2.6, 3.0, .28, m, bev=.13); caja(-2.5, 3.4, .98, 1.7, .6, .28, m, bev=.12); caja(2.9, 2.6, .78, 1.7, 1.0, .08, w); [caja(2.9+q, 2.6+z, .38, .07, .07, .76, w) for q in (-.75, .75) for z in (-.42, .42)]
    for i in range(46): h = R.uniform(4, 22); caja(R.uniform(-26, 26), R.uniform(26, 70), h/2-3, R.uniform(2, 5), 3, h, m)
    for i in range(420): caja(R.uniform(-20, 20), R.uniform(24.0, 24.4)+R.random()*30, R.uniform(-2, 11), .35, .05, .35, e, bev=0)
    luces(back=(0, 9, 5.4), kb=1500, side=(-3.6, -2, 4), ks=70, fill=(1, -7, 4), kf=60, sb=3.4, bl=(0, 0, .5))
def ciudadela():
    cam(1.7, 6.2, 26); m = pr(c=.55, bs=1.2, bump=.4); e = brillo(); suelo(pr(c=.5, bs=3), 80, amp=.4, fr=.15, fn=lambda x, y: 5.4*max(0, min(1, (y-24)/26))**1.4); mont(m, 100, 18, seed=2); Y = 52; Z = 5.0
    for i in range(-8, 9): x = i*3.4; yy = Y-6+abs(i)*.55; caja(x, yy, Z+1.8, 3.5, 1.2, 5.6, m); [caja(x+q, yy, Z+4.9, .55, 1.3, .7, m) for q in (-1.2, 0, 1.2)]
    for i in (-8, -4, -1.05, 1.05, 4, 8): x = i*3.4; cil(x, Y-6.4+abs(i)*.55, Z-2, Z+7.4, 1.6, 1.45, m, 16); [caja(x+1.4*math.cos(a), Y-6.4+abs(i)*.55+1.4*math.sin(a), Z+7.7, .55, .55, .7, m) for a in [k*.785 for k in range(8)]]
    caja(0, Y-6.8, Z+.9, 2.6, .3, 4.6, e, bev=0)
    for i in range(120): x = R.gauss(0, 10); y = Y+R.uniform(0, 22); h = R.uniform(2, 5)+max(0, 8-abs(x)*.6)*R.random(); caja(x, y, Z+h/2, R.uniform(1.6, 3), 2.4, h, m); caja(x+R.uniform(-.5, .5), y-1.25, Z+h*.7, .3, .05, .4, e, bev=0) if R.random() < .7 else None
    caja(0, Y+16, Z+7, 7, 6, 14, m); caja(0, Y+16, Z+14.6, 7.6, 6.6, .8, m); [caja(q, Y+12.8, Z+6.5, .7, .1, 5, e, bev=0) for q in (-2, 0, 2)]
    for i in range(14): roca(R.choice((-1, 1))*R.uniform(3.5, 13), R.uniform(-6, 24), R.uniform(.3, 1.2), m, i, .6)
    luces(back=(0, 82, 30), kb=36000)
if __name__ == '__main__':
    for n in sys.argv[4:]:
        bn, _, VAR[0] = n.partition('_'); R.seed(sum(map(ord, bn))); s = start(sc, sm, (0, 0, 0), 0); s.render.resolution_x, s.render.resolution_y = 1440, 2560; s.view_settings.view_transform = 'Raw'; s.render.film_transparent = True; s.render.image_settings.color_mode = 'RGBA'; s.cycles.max_bounces = 3; s.cycles.diffuse_bounces = 2
        try: s.view_settings.look = 'None'
        except Exception: pass
        globals()[bn](); E = bpy.data.materials.get('EMI')
        if E: E.node_tree.nodes['Emission' if 'Emission' in E.node_tree.nodes else [q.name for q in E.node_tree.nodes if q.type == 'EMISSION'][0]].inputs[1].default_value = 0
        render(f'{out}/{n}_luz.png')
        # segundo pase: profundidad (R) + brillo (G) con materiales planos, rapidísimo
        dm = bpy.data.materials.new('dep'); dm.use_nodes = True; nt = dm.node_tree; nt.nodes.clear(); cd = nt.nodes.new('ShaderNodeCameraData'); dv = nt.nodes.new('ShaderNodeMath'); dv.operation = 'DIVIDE'; dv.inputs[1].default_value = 160; cb = nt.nodes.new('ShaderNodeCombineColor'); em = nt.nodes.new('ShaderNodeEmission'); ou = nt.nodes.new('ShaderNodeOutputMaterial'); L = nt.links.new
        L(cd.outputs['View Z Depth'], dv.inputs[0]); L(dv.outputs[0], cb.inputs[0]); L(cb.outputs[0], em.inputs[0]); L(em.outputs[0], ou.inputs[0]); de = dm.copy(); de.node_tree.nodes['Combine Color'].inputs[1].default_value = 1
        for me in bpy.data.meshes:
            for i, q in enumerate(me.materials): me.materials[i] = de if q and q.name == 'EMI' else dm
        for o in [o for o in bpy.data.objects if o.type == 'LIGHT']: bpy.data.objects.remove(o)
        s.cycles.samples = 8; s.cycles.use_denoising = False; s.cycles.max_bounces = 0; render(f'{out}/{n}_prof.png') if n != 'cielo' else None
