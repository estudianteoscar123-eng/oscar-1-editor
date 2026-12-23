# ZK realista: cada toma es una escena 3D verdadera (Cycles). Cuerpo + tela simulada con gravedad, relieve real, cielo físico, lente de cine.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from humano import *
import numpy as np, time
KIT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kit/real'); os.makedirs(KIT, exist_ok=True)

# ---------- ruido rápido (numpy) ----------
def _g(x, y, s):
    r = np.random.default_rng(s).random((256, 256)).astype(np.float32); xi = np.floor(x).astype(int); yi = np.floor(y).astype(int); u = x-xi; v = y-yi; u = u*u*u*(u*(u*6-15)+10); v = v*v*v*(v*(v*6-15)+10); q = lambda a, b: r[a & 255, b & 255]
    return (q(xi, yi)*(1-u)+q(xi+1, yi)*u)*(1-v)+(q(xi, yi+1)*(1-u)+q(xi+1, yi+1)*u)*v
def nfbm(x, y, o=7, s=0, lac=2.03, g=.5, ridge=False):
    a = 1; t = 0; z = 0
    for k in range(o):
        n = _g(x, y, s+k); n = (1-abs(2*n-1))**2 if ridge else n; z = z+a*n; t += a; a *= g; x, y = (x*.8-y*.6)*lac+7.1, (x*.6+y*.8)*lac+3.7
    return z/t

# ---------- materiales ----------
def nodo(m): m.use_nodes = True; nt = m.node_tree; return nt, nt.nodes, nt.links, nt.nodes.get('Principled BSDF')
def ruido(n, l, co, esc, det=8, rug=.55): q = n.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = esc; q.inputs['Detail'].default_value = det; q.inputs['Roughness'].default_value = rug; l.new(co, q.inputs['Vector']); return q.outputs[0]
def rampa(n, l, f, *p):
    r = n.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    while len(e) < len(p): e.new(.5)
    for k, (x, c) in zip(e, p): k.position = x; k.color = (*c, 1)
    l.new(f, r.inputs[0]); return r.outputs[0]
def bump(n, l, h, d, st=1, prev=None):
    b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = st; b.inputs['Distance'].default_value = d; l.new(h, b.inputs['Height'])
    if prev: l.new(prev, b.inputs['Normal'])
    return b.outputs[0]
def tela(nm, col, tosca=1.0, polvo=(.30, .21, .13)):
    """lana / lino: trama visible, hilos sueltos, manchas y polvo en el bajo"""
    m = bpy.data.materials.new(nm); nt, n, l, p = nodo(m); g = n.new('ShaderNodeNewGeometry').outputs['Position']; uv = n.new('ShaderNodeTexCoord').outputs['UV']
    a = ruido(n, l, g, 5, 9, .65); c = rampa(n, l, a, (.30, [x*.62 for x in col]), (.55, col), (.75, [min(1, x*1.28) for x in col]))
    sx = n.new('ShaderNodeSeparateXYZ'); l.new(g, sx.inputs[0]); mr = n.new('ShaderNodeMapRange'); mr.inputs[1].default_value = .0; mr.inputs[2].default_value = .55; mr.inputs[3].default_value = .75; mr.inputs[4].default_value = 0; l.new(sx.outputs[2], mr.inputs[0])
    k = n.new('ShaderNodeMath'); k.operation = 'MULTIPLY'; l.new(mr.outputs[0], k.inputs[0]); l.new(ruido(n, l, g, 9, 6), k.inputs[1]); mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; l.new(k.outputs[0], mx.inputs[0]); l.new(c, mx.inputs[6]); mx.inputs[7].default_value = (*polvo, 1); l.new(mx.outputs[2], p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = .92; p.inputs['Sheen Weight'].default_value = .35; p.inputs['Sheen Roughness'].default_value = .45; p.inputs['Specular IOR Level'].default_value = .2
    w = []
    for rot in (0, math.pi/2):
        mp_ = n.new('ShaderNodeMapping'); mp_.inputs['Rotation'].default_value = (0, 0, rot); l.new(uv, mp_.inputs[0]); q = n.new('ShaderNodeTexWave'); q.inputs['Scale'].default_value = 62; q.inputs['Distortion'].default_value = 1.6; q.inputs['Detail'].default_value = 3; l.new(mp_.outputs[0], q.inputs[0]); w.append(q.outputs[1])
    ad = n.new('ShaderNodeMath'); ad.operation = 'ADD'; l.new(w[0], ad.inputs[0]); l.new(w[1], ad.inputs[1])
    b = bump(n, l, ruido(n, l, g, 16, 6), .012*tosca, .5); b = bump(n, l, ad.outputs[0], .0022*tosca, .8, b); l.new(b, p.inputs['Normal']); return m
def piel(nm='piel', col=(.36, .19, .115)):
    m = bpy.data.materials.new(nm); nt, n, l, p = nodo(m); g = n.new('ShaderNodeTexCoord').outputs['Object']; l.new(rampa(n, l, ruido(n, l, g, 14, 8), (.3, [x*.7 for x in col]), (.7, [x*1.2 for x in col])), p.inputs['Base Color'])
    p.inputs['Subsurface Weight'].default_value = .12; p.inputs['Subsurface Radius'].default_value = (.02, .008, .004); p.inputs['Roughness'].default_value = .52; l.new(bump(n, l, ruido(n, l, g, 90, 6), .0025, .5), p.inputs['Normal']); return m
def madera(nm='madera'):
    m = bpy.data.materials.new(nm); nt, n, l, p = nodo(m); g = n.new('ShaderNodeTexCoord').outputs['Object']; mp_ = n.new('ShaderNodeMapping'); mp_.inputs['Scale'].default_value = (40, 40, 3); l.new(g, mp_.inputs[0]); a = ruido(n, l, mp_.outputs[0], 1.5, 8); l.new(rampa(n, l, a, (.3, (.05, .028, .015)), (.7, (.21, .125, .065))), p.inputs['Base Color']); p.inputs['Roughness'].default_value = .7; l.new(bump(n, l, a, .006, .8), p.inputs['Normal']); return m
def roca(nm, c1=(.20, .135, .085), c2=(.44, .32, .21), arena=(.52, .37, .23), nieve=.55):
    """piedra con vetas y arena acumulada donde el terreno es plano"""
    m = bpy.data.materials.new(nm); nt, n, l, p = nodo(m); geo = n.new('ShaderNodeNewGeometry'); g = geo.outputs['Position']
    a = ruido(n, l, g, .7, 12, .65); b_ = ruido(n, l, g, 6, 12, .7); c = rampa(n, l, a, (.33, c1), (.5, [(x+y)/2 for x, y in zip(c1, c2)]), (.66, c2))
    d = n.new('ShaderNodeMix'); d.data_type = 'RGBA'; d.blend_type = 'MULTIPLY'; d.inputs[0].default_value = .7; l.new(c, d.inputs[6]); l.new(rampa(n, l, b_, (.3, (.45, .42, .40)), (.62, (1.15, 1.12, 1.08))), d.inputs[7])
    s = n.new('ShaderNodeSeparateXYZ'); l.new(geo.outputs['Normal'], s.inputs[0]); ad = n.new('ShaderNodeMath'); ad.operation = 'ADD'; l.new(s.outputs[2], ad.inputs[0]); j = n.new('ShaderNodeMath'); j.operation = 'MULTIPLY'; j.inputs[1].default_value = .5; l.new(b_, j.inputs[0]); l.new(j.outputs[0], ad.inputs[1])
    mr = n.new('ShaderNodeMapRange'); mr.inputs[1].default_value = nieve+.55; mr.inputs[2].default_value = nieve+.75; l.new(ad.outputs[0], mr.inputs[0]); mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; l.new(mr.outputs[0], mx.inputs[0]); l.new(d.outputs[2], mx.inputs[6]); l.new(rampa(n, l, ruido(n, l, g, 60, 8, .7), (.3, [x*.7 for x in arena]), (.7, [x*1.15 for x in arena])), mx.inputs[7]); l.new(mx.outputs[2], p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = .93; p.inputs['Specular IOR Level'].default_value = .25; q = bump(n, l, a, .35, .6); q = bump(n, l, b_, .07, .7, q); q = bump(n, l, ruido(n, l, g, 45, 10, .75), .012, .7, q); l.new(q, p.inputs['Normal']); return m

# ---------- mundo ----------
def malla(nm, X, Y, Z, mat):
    h, w = X.shape; me = bpy.data.meshes.new(nm); i = np.arange(h*w).reshape(h, w); f = np.stack([i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]], -1).reshape(-1, 4); co = np.stack([X, Y, Z], -1).reshape(-1, 3).astype(np.float32)
    me.vertices.add(len(co)); me.vertices.foreach_set('co', co.ravel()); me.loops.add(f.size); me.loops.foreach_set('vertex_index', f.ravel()); me.polygons.add(len(f)); me.polygons.foreach_set('loop_start', np.arange(0, f.size, 4)); me.polygons.foreach_set('use_smooth', np.ones(len(f), bool)); me.update(calc_edges=True)
    o = bpy.data.objects.new(nm, me); bpy.context.collection.objects.link(o); me.materials.append(mat); return o
def suelo(fz, mat, r0=.6, r1=900, n=900, m=700, a0=-60, a1=60, cx=0, cy=0, giro=0):
    """terreno en abanico desde la cámara: mucha malla cerca, poca lejos"""
    a = np.radians(np.linspace(a0, a1, m)+giro); r = r0*(r1/r0)**np.linspace(0, 1, n); R_, A_ = np.meshgrid(r, a, indexing='ij'); X = cx+R_*np.sin(A_); Y = cy+R_*np.cos(A_); return malla('suelo', X, Y, fz(X, Y), mat)
def piedras(fz, mat, n, x0, x1, y0, y1, s0=.03, s1=.35, seed=3, sin=None):
    r = np.random.default_rng(seed); base = []
    for k in range(5):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=5, radius=1, location=(0, 0, -500)); o = bpy.context.object
        for v in o.data.vertices: c = v.co; d = c.normalized(); q = max(abs(d.x+k*.1), abs(d.y*1.1), abs(d.z*.9)); v.co = c*(.75/q**.45)*(1+.30*fbm(c.x*1.3+k*9, c.y*1.3, c.z*1.3)+.10*fbm(c.x*4+k, c.y*4, c.z*4)+.03*fbm(c.x*13, c.y*13, c.z*13))
        o.data.polygons.foreach_set('use_smooth', [True]*len(o.data.polygons)); o.data.materials.append(mat); base.append(o.data); bpy.data.objects.remove(o)
    for i in range(n):
        x, y = r.uniform(x0, x1), r.uniform(y0, y1); s = s0*(s1/s0)**(r.random()**2.2)
        if sin and sin(x, y, s): continue
        o = bpy.data.objects.new('p', base[r.integers(5)]); bpy.context.collection.objects.link(o); o.scale = (s*r.uniform(.8, 1.4), s*r.uniform(.8, 1.3), s*r.uniform(.5, .9)); o.rotation_euler = tuple(r.uniform(-.4, .4, 2))+(r.uniform(0, 6.28),); o.location = (x, y, float(fz(np.array([[x]]), np.array([[y]]))[0, 0])+s*.12)
def cielo(alt=4, az=0, fuerza=.25, polvo=3.0, sol=1.0, tam=1.2):
    w = bpy.context.scene.world; nt = w.node_tree; s = nt.nodes.new('ShaderNodeTexSky'); T_ = [e.identifier for e in s.bl_rna.properties['sky_type'].enum_items]; s.sky_type = 'MULTIPLE_SCATTERING' if 'MULTIPLE_SCATTERING' in T_ else T_[-1]
    s.sun_elevation = math.radians(alt); s.sun_rotation = math.radians(az); s.sun_intensity = sol; s.sun_size = math.radians(tam)
    for k in ('dust_density', 'aerosol_density'):
        if hasattr(s, k): setattr(s, k, polvo)
    b = nt.nodes['Background']; nt.links.new(s.outputs[0], b.inputs[0]); b.inputs[1].default_value = fuerza; return s

# ---------- persona con ropa simulada ----------
def _uv(o, nx, ny, e=1): u = o.data.uv_layers.new(name='u'); a = [0.]*(2*len(o.data.loops)); [a.__setitem__(slice(2*i, 2*i+2), ((l.vertex_index % nx)/nx*e, (l.vertex_index//nx)/ny*e)) for i, l in enumerate(o.data.loops)]; u.data.foreach_set('uv', a)
def _tela(o, pin=None, masa=.32, rig=9, dobla=.35, aut=False, d=.008):
    c = o.modifiers.new('c', 'CLOTH'); s = c.settings; s.quality = 5; s.mass = masa; s.tension_stiffness = s.compression_stiffness = rig; s.shear_stiffness = rig*.4; s.bending_stiffness = dobla; s.air_damping = 1.5; s.tension_damping = s.compression_damping = 6
    if pin: s.vertex_group_mass = pin; s.pin_stiffness = 1
    k = c.collision_settings; k.collision_quality = 4; k.distance_min = d; k.use_self_collision = aut; k.self_distance_min = .006; return c
def persona(pose, mats, seed=1, manto=True, velo=True, pasos=46, baston=False, viento=(0, 0), ancho=1.0, nm=None, rol={}, tunica=True, lm=1.0, vuelo=1.0, tm=.03, bajo=.02, vl=1.0, camp=1.0):
    """devuelve los objetos; mats=(túnica, manto, velo, piel, madera). Mira hacia +x (como humano())."""
    t0 = time.time(); s = bpy.context.scene; o_, piv = humano(pose, dict(largo=0, cabeza='corto', manga=.3, arma='baston' if baston else None, ancho=ancho)|rol, mats[3], 0, seed); bpy.context.view_layer.update(); cu = o_[0]; ex = o_[1:]
    for q in ex: q.data.materials.clear(); q.data.materials.append(mats[4])
    dg = bpy.context.evaluated_depsgraph_get(); dm = cu.modifiers.new('dm', 'DECIMATE'); dm.ratio = .25; dg = bpy.context.evaluated_depsgraph_get(); print('cuerpo', round(time.time()-t0, 1), flush=True); me = bpy.data.meshes.new_from_object(cu.evaluated_get(dg)); print('verts', len(me.vertices)); me.transform(cu.matrix_world); cu2 = bpy.data.objects.new('cuerpo', me); bpy.context.collection.objects.link(cu2); bpy.data.objects.remove(cu)
    for q in ex: mw = q.matrix_world.copy(); q.parent = None; q.matrix_world = mw
    if velo or rol.get('cara', 1) == 0:                    # la cara queda en sombra total
        import cerca; me.materials.append(cerca.negro()); zz = max(v.co.z for v in me.vertices)
        for q in me.polygons: q.material_index = len(me.materials)-1 if q.center.z > zz-.27 else q.material_index
    k = cu2.modifiers.new('k', 'COLLISION'); cu2.collision.thickness_outer = .012; cu2.collision.cloth_friction = 14; cu2.collision.damping = .6
    bpy.ops.mesh.primitive_plane_add(size=8, location=(0, 0, .0)); fl = bpy.context.object; fl.modifiers.new('k', 'COLLISION'); fl.collision.cloth_friction = 30; fl.hide_render = True
    co = np.array([v.co[:] for v in me.vertices]); zt = co[:, 2].max(); cuello = zt-.30; hb = co[(co[:, 2] > zt-.18)]; hx, hy = hb[:, 0].mean(), hb[:, 1].mean(); r = np.random.default_rng(seed); telas = []
    tr = co[(co[:, 2] > zt-.75) & (co[:, 2] < zt-.70) & (abs(co[:, 1]-hy) < .19)]; tx, ty = tr[:, 0].mean(), tr[:, 1].mean()
    # túnica: tubo ancho fruncido en la cintura (cíngulo) y sujeto bajo los brazos
    nx, ny = 150, 66; ztop, zb = zt-.62, bajo; V = []
    for j in range(ny):
        q = j/(ny-1); z = ztop+(zb-ztop)*q; w = 1+.95*q*camp
        for i in range(nx): a = 2*math.pi*i/nx; f = 1+((.05+.10*q)*math.sin(11*a+seed)+(.03+.06*q)*math.sin(23*a+2*seed))*min(1, camp*1.0); V.append((tx+.150*w*f*math.cos(a), ty+.185*(1+.65*q*camp)*f*math.sin(a), z))
    F = [(j*nx+i, j*nx+(i+1) % nx, (j+1)*nx+(i+1) % nx, (j+1)*nx+i) for j in range(ny-1) for i in range(nx)]; V = [(tx+(x-tx)*(1+(vuelo-1)*min(1, (ztop-z)/.5)), ty+(y-ty)*(1+(vuelo-1)*.3*min(1, (ztop-z)/.5)), z) for x, y, z in V]; tu = mesh('tunica', V, F, mats[0]); _uv(tu, nx, ny, 2.2); g = tu.vertex_groups.new(name='pin'); g.add(list(range(nx*3)), 1, 'REPLACE'); _tela(tu, 'pin', .35, 10, .5); telas.append(tu)
    if not tunica: telas.remove(tu); bpy.data.objects.remove(tu)
    def sabana(nm_, cx, cy, z, ax, ay, n, m, hueco=0, corr=0, caida=.0):
        V = []; 
        for j in range(n):
            for i in range(n): u, v = (i/(n-1)-.5)*2, (j/(n-1)-.5)*2; V.append((cx+corr+u*ax, cy+v*ay, z-caida*(abs(v)**1.5)+.006*r.standard_normal()))
        F = [];
        for j in range(n-1):
            for i in range(n-1):
                u, v = ((i+.5)/(n-1)-.5)*2*ax+corr, ((j+.5)/(n-1)-.5)*2*ay
                if hueco and math.hypot(u/hueco, v/(hueco*1.05)) < 1: continue
                F.append((j*n+i, j*n+i+1, (j+1)*n+i+1, (j+1)*n+i))
        q = mesh(nm_, V, F, m); _uv(q, n, n, 2.6); return q
    if manto:                                              # manto: paño con hueco para la cabeza que cae sobre hombros y brazos
        ma = sabana('manto', hx, hy, cuello+.035, 1.0*lm, .95*lm, int(116*lm), mats[1], .105, -.10, .10); g = ma.vertex_groups.new(name='pin'); g.add([i for i, v in enumerate(ma.data.vertices) if math.hypot(v.co.x-hx, v.co.y-hy) < .128], 1, 'REPLACE'); _tela(ma, 'pin', .4, 12, 1.6, d=.014); telas.append(ma)
    if velo:                                               # paño sobre la cabeza, sujeto en la coronilla
        ve = sabana('velo', hx, hy, zt+.024, .42*vl, .36*vl, 84, mats[2], 0, -.285*vl-.12*(1-vl), .55)
        for v in ve.data.vertices: d_ = math.hypot(v.co.x-hx+.01, v.co.y-hy); v.co.z = zt+.020-(.125-math.sqrt(max(0, .125**2-min(d_, .092)**2)))
        g = ve.vertex_groups.new(name='pin'); g.add([i for i, v in enumerate(ve.data.vertices) if math.hypot(v.co.x-hx-.02, (v.co.y-hy)*.9) < .088], 1, 'REPLACE'); _tela(ve, 'pin', .3, 12, 2.2, d=.022); telas.append(ve)
    if viento[0] or viento[1]:
        bpy.ops.object.effector_add(type='WIND', location=(-viento[0], -viento[1], 1)); w = bpy.context.object; w.rotation_euler = Vector((viento[0], viento[1], .05)).to_track_quat('Z', 'Y').to_euler(); w.field.strength = 260*math.hypot(*viento); w.field.noise = 3; w.field.flow = .4
    for q in telas: q.modifiers['c'].point_cache.frame_end = pasos+2
    s.frame_start = 1; s.frame_end = pasos+2
    for f in range(1, pasos+1): s.frame_set(f); (f % 5 == 0) and print('sim', f, round(time.time()-t0, 1), flush=True)
    dg = bpy.context.evaluated_depsgraph_get(); out = [cu2]+ex; cu2.modifiers.clear()
    for q in telas:
        m2 = bpy.data.meshes.new_from_object(q.evaluated_get(dg)); q2 = bpy.data.objects.new(q.name+'_f', m2); bpy.context.collection.objects.link(q2); bpy.data.objects.remove(q); m2.polygons.foreach_set('use_smooth', [True]*len(m2.polygons)); y = q2.modifiers.new('g', 'SOLIDIFY'); y.thickness = .007; y.offset = 1; y = q2.modifiers.new('s', 'SUBSURF'); y.levels = y.render_levels = 1; y = q2.modifiers.new('sm', 'SMOOTH'); y.iterations = 1; y.factor = .3; out.append(q2)
    bpy.data.objects.remove(fl); [bpy.data.objects.remove(q) for q in list(bpy.data.objects) if q.type == 'EMPTY']; s.frame_set(1)
    pv = bpy.data.objects.new('persona', None); bpy.context.collection.objects.link(pv)
    for q in out: q.parent = pv
    print('persona', round(time.time()-t0, 1), 's', flush=True); return pv, out
def yacente(lino, losa=True):
    """cuerpo acostado bajo una sábana simulada; losa: piedra de .74 m"""
    s = bpy.context.scene; o_, piv = humano(P(lean=0, a1=5, b1=9, e1=26, a2=5, b2=9, e2=26, h1=1, h2=-1, k1=0, k2=0), dict(largo=0, cabeza='corto', manga=.2), lino, 0, 2); bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); cu = o_[0]; cu.modifiers.new('d', 'DECIMATE').ratio = .3; dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(cu.evaluated_get(dg)); me.transform(cu.matrix_world); [bpy.data.objects.remove(q) for q in list(bpy.data.objects) if q.type in ('MESH', 'EMPTY')]
    co = np.array([v.co[:] for v in me.vertices]); z0 = .74 if losa else .02; a = np.stack([-(co[:, 2]-.90), co[:, 1], co[:, 0]], 1); a[:, 2] += z0-np.percentile(a[:, 2], .5)+.01; me.vertices.foreach_set('co', a.astype(np.float32).ravel()); b = bpy.data.objects.new('cuerpo', me); bpy.context.collection.objects.link(b); b.modifiers.new('k', 'COLLISION'); b.collision.thickness_outer = .012; b.collision.cloth_friction = 12
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, z0/2 if losa else -.25)); q = bpy.context.object; q.scale = (2.35, .86, z0) if losa else (8, 8, .5); bpy.ops.object.transform_apply(scale=True, location=False, rotation=False); q.modifiers.new('k', 'COLLISION'); q.collision.cloth_friction = 12; q.collision.thickness_outer = .012
    nx, ny = 170, 104; ax, ay = 1.16, .80 if losa else .60; r = np.random.default_rng(3); V = [((i/(nx-1)-.5)*2*ax, (j/(ny-1)-.5)*2*ay, z0+.40+.012*math.sin(i*.21+j*.05)+.01*math.sin(j*.33)+.004*r.standard_normal()) for j in range(ny) for i in range(nx)]; F = [(j*nx+i, j*nx+i+1, (j+1)*nx+i+1, (j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)]; t = mesh('sabana', V, F, lino); _uv(t, nx, ny, 2.6); _tela(t, None, .35, 14, .9, True, .010); t.modifiers['c'].point_cache.frame_end = 60; s.frame_start = 1; s.frame_end = 60
    for f in range(1, 53): s.frame_set(f)
    dg = bpy.context.evaluated_depsgraph_get(); m2 = bpy.data.meshes.new_from_object(t.evaluated_get(dg)); u = bpy.data.objects.new('sabana_f', m2); bpy.context.collection.objects.link(u); [bpy.data.objects.remove(w) for w in (t, q, b)]; m2.polygons.foreach_set('use_smooth', [True]*len(m2.polygons)); y = u.modifiers.new('g', 'SOLIDIFY'); y.thickness = .006; y = u.modifiers.new('s', 'SUBSURF'); y.levels = y.render_levels = 1; s.frame_set(1); pv = bpy.data.objects.new('persona', None); bpy.context.collection.objects.link(pv); u.parent = pv
def foto(p, esc=50, sm=48, expo=0):
    s = bpy.context.scene; s.render.resolution_percentage = esc; s.cycles.samples = sm; s.view_settings.exposure = expo; s.render.filepath = p; s.render.image_settings.file_format = 'PNG'; t = time.time(); bpy.ops.render.render(write_still=True); print('foto', round(time.time()-t, 1), 's', flush=True)
def cuero_ala():
    m = bpy.data.materials.new('membrana'); nt, n, l, p = nodo(m); g = n.new('ShaderNodeTexCoord').outputs['Object']; a = ruido(n, l, g, 5, 10, .7); l.new(rampa(n, l, a, (.3, (.018, .007, .006)), (.7, (.075, .028, .02))), p.inputs['Base Color']); p.inputs['Roughness'].default_value = .48; q = bump(n, l, a, .03, .8); q = bump(n, l, ruido(n, l, g, 38, 8, .7), .006, .8, q); l.new(q, p.inputs['Normal'])
    t = n.new('ShaderNodeBsdfTranslucent'); t.inputs[0].default_value = (.30, .035, .015, 1); mx = n.new('ShaderNodeMixShader'); mx.inputs[0].default_value = .22; o = n.get('Material Output'); l.new(p.outputs[0], mx.inputs[1]); l.new(t.outputs[0], mx.inputs[2]); l.new(mx.outputs[0], o.inputs[0]); return m
def alas_cuero(mh, mm, ab=1.0, sube=0.0, e=1.0):
    """alas de murciélago con dedos curvos, membrana tensa con arrugas y borde roto. Cuerpo mirando a +x"""
    O = []; bz = lambda a, b, c, u: a.lerp(b, u).lerp(b.lerp(c, u), u); rr = np.random.default_rng(6)
    for sd in (-1, 1):
        v = lambda x, y, z: Vector((x, sd*y*ab, 1.42+(z-1.42)*(1+.0*sube)+sube*y*.45))*e
        B_, C_, W_ = v(-.10, .10, 1.42), v(-.24, .72, 1.88), v(-.20, 1.22, 2.55); tip = [v(-.10, 2.75, 2.95), v(-.22, 2.72, 1.85), v(-.30, 2.15, .95), v(-.30, 1.35, .42), v(-.16, .22, .72)]; mid = [v(-.05, 2.05, 3.12), v(-.12, 2.25, 2.62), v(-.18, 1.92, 1.95), v(-.20, 1.42, 1.55), v(-.22, .62, 1.35)]
        ray = [[bz(W_, m, t, k/30) for k in range(31)] for m, t in zip(mid[:4], tip[:4])]+[[bz(C_, mid[4], tip[4], k/30) for k in range(31)]]
        for q, r0 in zip(ray[:4], (.034, .030, .027, .024)): o = cyl(q[::2], [r0*(1-.80*k/15)*(1+.35*(k in (5, 10)))*e for k in range(16)], 12); o.data.materials.append(mh); O.append(o); d = (q[-1]-q[-3]).normalized(); o = cyl([q[-1], q[-1]+d*.06*e, q[-1]+d*.13*e+Vector((0, 0, -.04*e))], [.010*e, .007*e, .001], 8); o.data.materials.append(mh); O.append(o)
        o = cyl([bz(B_, v(-.2, .35, 1.80), C_, k/8) for k in range(9)]+[bz(C_, v(-.3, .85, 2.3), W_, k/8) for k in range(1, 9)], [(.060-.0016*k)*(1.3 if k == 8 else 1)*e for k in range(17)], 14); o.data.materials.append(mh); O.append(o); o = cyl([W_, W_+Vector((.03, sd*.02, .10))*e, W_+Vector((.12, sd*.02, .17))*e], [.026*e, .016*e, .001], 8); o.data.materials.append(mh); O.append(o)
        for a, b in zip(ray, ray[1:]):
            nu, nv = 60, 40; V = []
            for i in range(nu):
                u = i/(nu-1)
                for j in range(nv):
                    w = j/(nv-1); k = u*(1-.20*math.sin(math.pi*w)**.8-(.05*fbm(w*7, u*2+sd, a[5].z*3)+.035*fbm(w*23, 1, a[9].z*5))*u*math.sin(math.pi*w)**.5); x = max(0, min(29.999, k*30)); i0 = int(x); f = x-i0; p0 = a[i0].lerp(a[i0+1], f); p1 = b[i0].lerp(b[i0+1], f); q = p0.lerp(p1, w)
                    V.append(tuple(q+Vector((-.20*math.sin(math.pi*w)*u*e+.018*math.sin(w*26+u*5)*u*math.sin(math.pi*w)*e, 0, 0))))
            o = mesh('memb', V, [(i*nv+j, i*nv+j+1, (i+1)*nv+j+1, (i+1)*nv+j) for i in range(nu-1) for j in range(nv-1)], mm); O.append(o)
    return O
def guarda(nm): bpy.ops.wm.save_as_mainfile(filepath=f'{KIT}/{nm}.blend', compress=True)
LEVE = [False]                                               # True: gente de fondo con malla ligera
def trae(nm, x=0, y=0, z=0, giro=90, e=1.0, ruta=None):
    """trae una persona ya vestida del kit (las repetidas comparten malla: casi no gastan memoria). giro=90: de espaldas; -90: de frente; 0: mira a la derecha"""
    M_ = bpy.context.scene.get('_kit_'+nm)
    if not M_:
        with bpy.data.libraries.load(ruta or f'{KIT}/{nm}.blend') as (a, b): b.objects = [q for q in a.objects if q != 'cam' and not q.startswith(('Area', 'AREA', 'l'))]
        O = [q for q in b.objects if q and q.type in ('MESH', 'EMPTY')]; [bpy.context.collection.objects.link(q) for q in O if q.name not in bpy.context.collection.objects]; r = next(q for q in O if q.type == 'EMPTY'); r.location = (0, 0, 0); r.rotation_euler = (0, 0, 0); r.scale = (1, 1, 1); bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); L = []
        if LEVE[0]:
            for q in O: [q.modifiers.remove(k) for k in list(q.modifiers) if k.type == 'SUBSURF']
            for q in O:
                if q.type == 'MESH': [q.modifiers.remove(k) for k in list(q.modifiers) if k.type == 'SOLIDIFY']; q.modifiers.new('dc', 'DECIMATE').ratio = .45
            bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get()
        for q in O:
            if q.type != 'MESH' or q.hide_render: continue
            me = bpy.data.meshes.new_from_object(q.evaluated_get(dg)); me.transform(q.matrix_world); me.name = '_k_'+nm+'|'+q.name.split('.')[0]; me.use_fake_user = True; L.append(me.name)
        [bpy.data.objects.remove(q) for q in O]; bpy.context.scene['_kit_'+nm] = '#'.join(L); M_ = '#'.join(L)
    if LEVE[0]:                                            # multitud: copias de una misma colección
        c = bpy.data.collections.get('col_'+nm)
        if not c: c = bpy.data.collections.new('col_'+nm); [c.objects.link(bpy.data.objects.new('i_'+k.split('|')[1], bpy.data.meshes[k])) for k in M_.split('#')]
        r = bpy.data.objects.new('persona', None); r.instance_type = 'COLLECTION'; r.instance_collection = c; bpy.context.collection.objects.link(r); r.location = (x, y, z); r.rotation_euler = (0, 0, math.radians(giro)); r.scale = (e,)*3; return r, [r]
    r = bpy.data.objects.new('persona', None); bpy.context.collection.objects.link(r); O = [r]
    for k in M_.split('#'): q = bpy.data.objects.new(k.split('|')[1], bpy.data.meshes[k]); bpy.context.collection.objects.link(q); q.parent = r; O.append(q)
    r.location = (x, y, z); r.rotation_euler = (0, 0, math.radians(giro)); r.scale = (e,)*3; return r, O
