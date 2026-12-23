# tomas clave realistas. uso: real_tomas.py NOMBRE salida.png [escala] [muestras]
from real import *
import bestias
ARENA = dict(c1=(.16, .11, .075), c2=(.36, .27, .19), arena=(.42, .31, .21))
def inicio(expo=0): s = start(100, 32, (0, 0, 0), 1); s.render.threads_mode = 'FIXED'; s.render.threads = 2; s.cycles.volume_step_rate = 2; return s
def fondo(c, k=1): b = bpy.context.scene.world.node_tree.nodes['Background']; b.inputs[0].default_value = (*c, 1); b.inputs[1].default_value = k
def spot(loc, a, w, col, ang=30, sua=.6, r=.15): L = bpy.data.lights.new('s', 'SPOT'); L.energy = w; L.color = col; L.spot_size = math.radians(ang); L.spot_blend = sua; L.shadow_soft_size = r; o = bpy.data.objects.new('s', L); bpy.context.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(a)-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); return o
def punto(loc, w, col, r=.1): L = bpy.data.lights.new('p', 'POINT'); L.energy = w; L.color = col; L.shadow_soft_size = r; o = bpy.data.objects.new('p', L); bpy.context.collection.objects.link(o); o.location = loc; return o
def luz_suave(nm, col, k):
    """luz sin borde: intensa al centro y se deshace hacia afuera (nunca parece una bombilla)"""
    m = bpy.data.materials.new(nm); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); n = nt.nodes; l = nt.links; w = n.new('ShaderNodeLayerWeight'); w.inputs[0].default_value = .5; i = n.new('ShaderNodeMath'); i.operation = 'SUBTRACT'; i.inputs[0].default_value = 1; l.new(w.outputs['Facing'], i.inputs[1]); q = n.new('ShaderNodeMath'); q.operation = 'POWER'; q.inputs[1].default_value = 4.5; l.new(i.outputs[0], q.inputs[0]); e = n.new('ShaderNodeEmission'); e.inputs[0].default_value = (*col, 1); mu = n.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; mu.inputs[1].default_value = k; l.new(q.outputs[0], mu.inputs[0]); gb = n.new('ShaderNodeNewGeometry'); m2 = n.new('ShaderNodeMath'); m2.operation = 'SUBTRACT'; m2.inputs[0].default_value = 1; l.new(gb.outputs['Backfacing'], m2.inputs[1]); m3 = n.new('ShaderNodeMath'); m3.operation = 'MULTIPLY'; l.new(q.outputs[0], m3.inputs[0]); l.new(m2.outputs[0], m3.inputs[1]); l.new(m3.outputs[0], mu.inputs[0]); l.new(mu.outputs[0], e.inputs[1]); t = n.new('ShaderNodeBsdfTransparent'); a = n.new('ShaderNodeAddShader'); l.new(e.outputs[0], a.inputs[0]); l.new(t.outputs[0], a.inputs[1]); o = n.new('ShaderNodeOutputMaterial'); l.new(a.outputs[0], o.inputs[0]); return m
def trae_luz(x, y, z, r, col, k):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=1, location=(x, y, z)); o = bpy.context.object; o.scale = (r*1.22, r*1.22, r*1.62); o.data.polygons.foreach_set('use_smooth', [True]*len(o.data.polygons)); o.data.materials.append(luz_suave('faz', col, k*.35)); o.visible_shadow = False; return o
def halo(x, y, z, e, w, col=(1, .74, .42)):
    """ser de luz: la cara es luz pura y la túnica brilla suave"""
    trae_luz(x, y-.10*e, z+1.60*e, .115*e, (1, .90, .72), 45); punto((x, y-.75*e, z+1.5*e), w*.35, col, .3); punto((x, y+.6, z+1.6*e), w, col, .4)
def pone(O, x, y, z, g=0, e=1):
    pv = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(pv)
    for q in O: q.parent = pv
    pv.location = (x, y, z); pv.rotation_euler = (0, 0, math.radians(g)); pv.scale = (e,)*3; return pv
def losa(x, y, z, g, mat, a=(2.5, .98, .72)):
    bpy.ops.mesh.primitive_cube_add(size=1); q = bpy.context.object; q.scale = a; bpy.ops.object.transform_apply(scale=True, location=False, rotation=False); w = q.modifiers.new('b', 'BEVEL'); w.width = .03; w.segments = 3; w = q.modifiers.new('s', 'SUBSURF'); w.subdivision_type = 'SIMPLE'; w.levels = w.render_levels = 6; bpy.ops.object.convert(target='MESH')
    for k in q.data.vertices: c = k.co; e = max(0, (abs(c.x)/a[0]+abs(c.y)/a[1]+abs(c.z)/a[2])*2-2); f = fbm(c.x*3+2, c.y*3, c.z*3); g_ = fbm(c.x*11, c.y*11, c.z*11); k.co = c*(1-.05*e*e*(1+1.6*f))+Vector((0, .02*f+.008*g_, -.012*abs(g_)*(c.z > 0)))
    q.data.polygons.foreach_set('use_smooth', [True]*len(q.data.polygons)); q.data.materials.append(mat); q.location = (x, y, z+a[2]/2); q.rotation_euler = (0, 0, math.radians(g)); return q
def difunto(x, y, z, g=0, e=1): trae('yace', x, y, z, g); return losa(x, y, z, g, roca('losa', (.10, .082, .068), (.27, .23, .19), (.27, .23, .19), 2))
def duna(a=.35, k=.12, s=3): return lambda X, Y: a*(nfbm(X*k+s, Y*k, 6, s)-.5)*np.clip(np.hypot(X, Y)/3, 0, 1)+.012*np.sin(X*9+6*nfbm(X*.5, Y*.5, 3, 5)*6)*np.clip(np.hypot(X, Y)/2, 0, 1)
def cueva(mat, r=5.5, largo=26, y0=-9, boca=None, cierra=False, puerta=None):
    """túnel de roca con relieve; boca=(y,radio): abertura redonda al fondo"""
    u = np.linspace(0, 2*np.pi, 520); v = np.linspace(0, 1, 620); V_, U_ = np.meshgrid(v, u, indexing='ij'); Y = y0+largo*V_; n = nfbm(np.cos(U_)*2.2+Y*.35, np.sin(U_)*2.2+Y*.22+9, 8, 11, ridge=True)+.35*nfbm(np.cos(U_)*7+Y, np.sin(U_)*7, 6, 14); rr = r*(1.25-.62*n)*((1-np.clip((V_-.55)/.45, 0, 1)**2.2)**.5 if cierra else (1-.35*np.clip((V_-.6)/.4, 0, 1))); X = rr*np.cos(U_)*.95; Z = 1.9+rr*np.sin(U_)*1.05; Z = np.maximum(Z, -.05+.16*(nfbm(X*.9, Y*.9, 7, 3)-.5)); o = malla('cueva', X, Y, Z, mat)
    if puerta:                                             # abertura: (x, z, radio)
        import bmesh; b = bmesh.new(); b.from_mesh(o.data); bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.y > 1.2 and math.hypot(v.co.x-puerta[0], v.co.z-puerta[1]) < puerta[2]*(1+.10*fbm(v.co.x*3, 1, v.co.z*3)) and v.co.z > .06], context='VERTS'); b.to_mesh(o.data); b.free()
    return o

def m_cima():
    inicio(); trae('profeta', 0, 0, 0, 90); rk = roca('r')
    def fz(X, Y):
        d = np.hypot(X, Y*.8); c = .10*(nfbm(X*.9+4, Y*.9, 8, 5)-.5)*np.clip(d-.35, 0, 1)*3; k = np.clip(Y-1.6, 0, None)**1.25*1.1+np.clip(abs(X)-2.2, 0, None)**1.2*.5; L = np.clip((Y-60)/200, 0, 1); return np.maximum(c-k*(.7+.7*nfbm(X*.5, Y*.5, 7, 9)), -95+150*L*(nfbm(X*.0045+3, Y*.0045, 9, 20, ridge=True)-.25))
    suelo(fz, rk, 1.2, 4200, 900, 700, -42, 42, 0, -6.2); piedras(fz, rk, 70, -3.2, 3.2, -4.6, 1.4, .03, .42, 3, lambda x, y, q: math.hypot(x, y) < .55+q); cielo(5, -7, .11, 3, 1, 1.7); camera((-.5, -5.2, 1.05), (.12, 1, 1.55), 42, 5.2, 2.0); fog((3000, 5000, 330), (0, 2400, -60), .00040, (1, .80, .60), .75, .002, False); return -.35
def m_diablo():
    inicio(); fondo((.030, .0035, .002)); a = roca('r', (.10, .06, .05), (.24, .15, .11), (.26, .16, .11)); fz = duna(.5); suelo(fz, a, .8, 160, 700, 560, -45, 45, 0, -8.5); piedras(fz, a, 60, -4, 4, -6.5, 1, .03, .3, 5, lambda x, y, q: abs(x) < 1.9 and y > -1.4)
    difunto(0, 0, 0, 3); trae('diablo', 0, 2.3, 0, -90, 2.15); bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=48, radius=9, location=(0, 60, 11)); bpy.context.object.data.materials.append(glow('luna', (1, .16, .035), 7))
    spot((0, 13, 7.5), (0, 0, 1), 9000, (1, .10, .02), 70, 1, 2.5); spot((-1.4, -1.2, 5.5), (0, 0, .7), 900, (.75, .85, 1), 34, .9, .3); fog((60, 44, 16), (0, 8, 7.5), .014, (1, .45, .35), .3, .22); camera((-.35, -7.6, .85), (0, 1.5, 2.35), 32, 7.6, 2.4); return -.15
def m_duelo():
    inicio(); fondo((.006, .010, .022)); a = roca('r', **ARENA); fz = duna(.5, .12, 6); suelo(fz, a, .8, 160, 700, 560, -45, 45, 0, -8.5); piedras(fz, a, 60, -4, 4, -6.5, 1, .03, .28, 6, lambda x, y, q: abs(x) < 2 and y > -1.4)
    difunto(0, .2, 0, -2); trae('jesus', 1.25, 1.5, 0, -112, 1.32); trae('diablo', -1.75, 1.7, 0, -52, 1.55)
    pl = pbr('pluma', (.72, .72, .74), .7, 0, .25, 14, .12, .3, .4)
    for q in (1, -1):
        an = set(bpy.data.objects); bestias.ala_pluma(pl, 0); O = [w for w in bpy.data.objects if w not in an]; p = pone(O, 1.30+.10*q, 1.85, 1.15, 0, .36); p.scale = (.36*q, .36, .36); p.rotation_euler = (0, -.30*q, -.12*q)
    trae_luz(1.20, 1.36, 2.12, .135, (.86, .92, 1), 45); punto((1.1, .55, 2.15), 110, (.80, .88, 1), .3); spot((2.4, 5, 8), (1.4, .6, 1), 6500, (.72, .84, 1), 34, 1, .5); spot((-5, 6, 4), (-1.7, 1, 1.3), 5200, (1, .16, .04), 45, 1, .5); punto((-1.9, 2.6, .7), 260, (1, .15, .03), .3); fog((40, 34, 14), (0, 6, 6.5), .022, (.8, .88, 1), .4, .4); camera((-.2, -9.2, .7), (-.1, .6, 2.1), 34, 8.4, 2.4); return .3
def m_luz():
    inicio(); fondo((.010, .016, .034)); a = roca('r', (.13, .11, .10), (.30, .26, .23), (.33, .28, .23)); fz = lambda X, Y: duna(.45, .14, 9)(X, Y)+np.clip(Y-9, 0, None)*.55*nfbm(X*.12, Y*.12, 8, 31, ridge=True)*1.6
    suelo(fz, a, .8, 120, 800, 620, -48, 48, 0, -10); piedras(fz, a, 90, -6, 6, -8, 5, .04, .5, 7, lambda x, y, q: abs(x) < 1.9 and y > -1.5)
    trae('yace_suelo', 0, 0, .03, 4); spot((1.2, 3.5, 24), (0, 0, 0), 60000, (1, .90, .74), 9, .35, .12); fog((40, 40, 26), (0, 6, 12.5), .030, (.92, .94, 1), .35, .3); camera((-.6, -9.4, 1.5), (.05, 0, 2.9), 34, 9.5, 2.4); return .4
def m_espada():
    inicio(); fondo((.012, .018, .034)); a = roca('r', **ARENA); fz = duna(.25, .2, 4); suelo(fz, a, .35, 90, 900, 700, -48, 48, 0, -2.3); piedras(fz, a, 120, -2, 2, -1.8, 2, .008, .09, 8, lambda x, y, q: math.hypot(x, y) < .12)
    ac = pbr('acero', (.60, .61, .64), .20, 1, .12, 22, .25); pone(bestias.espada_o(ac), 0, 0, -.12, 24, .62); trae('jesus', .40, 3.6, 0, -92, 1.05); trae_luz(.41, 3.46, 1.62, .11, (.86, .92, 1), 40); spot((1.5, 8.5, 6.5), (.2, 1, .7), 3600, (.75, .86, 1), 50, 1, .5); spot((-2.2, -.5, 1.8), (0, 0, .6), 60, (1, .75, .5), 40, 1, .3); fog((24, 24, 9), (0, 6, 4), .018, (.85, .9, 1), .5, .5); camera((-.35, -2.0, .38), (.06, .3, .66), 45, 2.0, 1.6); return .2
def j_luz():
    inicio(); fondo((.002, .002, .003)); a = roca('r', (.10, .075, .055), (.26, .19, .14), (.22, .16, .12)); cueva(a); r = np.random.default_rng(4)
    p, O = trae('jesus', 0, 3.4, .0, -90, 1.22); halo(0, 3.4, 0, 1.22, 260); spot((0, 8.5, 5.2), (0, 0, 0), 2200, (1, .66, .34), 70, 1, .4)
    for i, (x, y, g) in enumerate([(-1.55, -2.7, 75), (1.35, -3.1, 100), (-.75, -.9, 85), (.85, -.7, 95), (-1.9, .3, 60), (1.95, .5, 120), (-1.2, 1.5, 65), (1.35, 1.7, 115), (-2.6, -1.0, 60), (2.6, -1.2, 120), (-2.7, 2.0, 45), (2.7, 2.2, 135)]): trae(f'sombra{i % 3+1}', x, y, -.06, g+r.uniform(-8, 8), r.uniform(.92, 1.03))
    fog((12, 27, 12), (0, 4, 4), .017, (1, .80, .6), .3, .5); camera((-.15, -7.4, 1.25), (0, 2.5, 1.65), 34, 10.8, 2.4); return .3
def j_tumba():
    inicio(); fondo((.10, .13, .20), .5); a = roca('r', (.13, .10, .08), (.34, .27, .21), (.28, .21, .16)); cv = cueva(a, 3.4, 11, -6.5, None, True); bpy.ops.mesh.primitive_cylinder_add(radius=.70, depth=5, location=(2.2, 3.75, 3.45), vertices=40); c = bpy.context.object; c.rotation_euler = (Vector((3.2, 5.4, 4.6))-Vector((-.1, 0, .8))).to_track_quat('Z', 'Y').to_euler(); b = cv.modifiers.new('b', 'BOOLEAN'); b.object = c; b.operation = 'DIFFERENCE'; c.hide_render = True; difunto(0, 0, 0, -4)
    spot((3.2, 5.4, 4.6), (-.35, 0, .85), 5200, (1, .80, .54), 20, .5, .10); punto((-2.4, -2.4, 2.6), 110, (.45, .6, 1), .5); fog((8, 13, 8), (0, 0, 3), .026, (1, .92, .82), .3, .3); camera((-1.3, -4.3, 1.35), (.12, 0, 1.0), 36, 4.3, 1.8); return .5
def j_carcel():
    inicio(); fondo((.002, .002, .003)); a = roca('r', (.09, .075, .065), (.24, .20, .17), (.20, .16, .13)); cueva(a, 3.6, 20, -6); h = pbr('hierro', (.10, .065, .045), .62, .75, .9, 26, .6)
    for i in range(9):
        o = cyl([(-1.6+i*.4, -2.6, -.1), (-1.6+i*.4, -2.6, 2), (-1.6+i*.4, -2.6, 4.6)], [.034]*3, 18); o.data.materials.append(h)
    for z in (.55, 2.55): o = cyl([(-2.4, -2.6, z), (0, -2.6, z), (2.4, -2.6, z)], [.045]*3, 16); o.data.materials.append(h)
    trae('jesus', .12, 3.2, .05, -88, 1.05); halo(.12, 3.2, .05, 1.05, 170); spot((.6, 8, 4.4), (0, -2, .4), 1800, (1, .68, .36), 60, 1, .25); spot((-3, -5.5, 3.5), (0, -2.6, 1.2), 60, (.45, .6, 1), 50, 1, .4); fog((8, 21, 8), (0, 4, 3), .016, (1, .80, .6), .3, .6); camera((-.45, -5.2, 1.25), (.05, 1.5, 1.45), 38, 8.3, 2.2); return .3
def j_cruces():
    inicio(); fondo((.014, .020, .036)); a = roca('r', (.07, .06, .058), (.20, .17, .155), (.17, .14, .12)); fz = lambda X, Y: 3.4*np.exp(-((X/5.5)**2+((Y-3)/5)**2))+1.1*(nfbm(X*.35, Y*.35, 9, 12, ridge=True)-.4)+.2*(nfbm(X*1.8, Y*1.8, 7, 13)-.5)
    suelo(fz, a, .8, 160, 900, 700, -50, 50, 0, -9.5); piedras(fz, a, 120, -6, 6, -8, 3, .04, .6, 9); md = madera()
    for x, y, e in ((0, 3, 1.05), (-2.5, 4.2, .85), (2.5, 4.4, .85)): z = float(fz(np.array([[x]]), np.array([[y]]))[0, 0])-.15; pone(bestias.cruz(md), x, y, z, 0, e)
    rr = random.Random(12); gl = glow('rayo', (.72, .82, 1), 260)
    def rayo(p, fin, r0, dx, prof=0):
        L = [p]
        while p.z > fin and len(L) < 90: p = p+Vector((rr.gauss(dx, .5), rr.gauss(0, .2), -rr.uniform(.3, 1.0))); L.append(p)
        q = cyl(L, [max(.006, r0*(1-.6*k/len(L))) for k in range(len(L))], 6); q.data.materials.append(gl)
        if prof < 2: [rayo(L[k], L[k].z-rr.uniform(2, 6), r0*.42, rr.choice((-1, 1))*rr.uniform(.2, .45), prof+1) for k in rr.sample(range(min(3, len(L)-1), max(4, len(L)-2)), min(5-2*prof, max(1, len(L)-6)))]
    rayo(Vector((3.4, 26, 52)), 1, .055, -.045)
    spot((3, 22, 15), (0, 2, 4), 30000, (.62, .74, 1), 70, 1, 3); spot((-6, -4, 9), (0, 3, 3), 700, (.5, .62, .9), 60, 1, 1); fog((90, 60, 34), (0, 20, 16), .009, (.72, .80, 1), .2, .09); camera((-1.1, -7.6, .9), (.1, 3, 5.0), 30, 11, 3.2); return .3
def j_vacia():
    inicio(); a = roca('r', (.22, .16, .11), (.48, .37, .27), (.52, .40, .28)); fz = duna(.3, .15, 12); suelo(fz, a, .7, 400, 800, 640, -50, 50, 0, -8.5); piedras(fz, a, 110, -5, 5, -7, -1.2, .03, .4, 10, lambda x, y, q: abs(x) < .7)
    O = bestias.tumba(a); [q.data.materials.clear() or q.data.materials.append(a) for q in (O[0], O[2])]; bpy.data.objects.remove(O[1]); w = O[0]; bpy.ops.mesh.primitive_cylinder_add(radius=.98, depth=3.6, location=(-.25, -.4, .98), rotation=(math.pi/2, 0, 0), vertices=80); c = bpy.context.object; b = w.modifiers.new('b', 'BOOLEAN'); b.object = c; b.operation = 'DIFFERENCE'; b.solver = 'EXACT'; c.hide_render = True; O[2].location.x += .55
    trae('sombra1', -1.7, -3.2, 0, 62, 1.0); punto((-.25, .9, 1.1), 260, (1, .72, .40), .3); spot((-.2, 1.2, 1.25), (-.3, -6, .1), 2600, (1, .72, .40), 58, .8, .15); fondo((.045, .075, .15), .55); spot((-14, 9, 13), (0, -1, .5), 5200, (.50, .66, 1), 50, 1, 1); fog((40, 30, 9), (0, 2, 4), .012, (.9, .92, 1), .35, .3); camera((-1.0, -8.0, 1.1), (-.3, 0, 1.75), 33, 7.6, 2.4); return 0
if __name__ == '__main__':
    nm, out = sys.argv[1:3]; esc = int(sys.argv[3]) if len(sys.argv) > 3 else 40; sm = int(sys.argv[4]) if len(sys.argv) > 4 else 32; t = time.time(); e = globals()[nm](); print(nm, 'armada', round(time.time()-t, 1), flush=True); foto(out, esc, sm, e)
