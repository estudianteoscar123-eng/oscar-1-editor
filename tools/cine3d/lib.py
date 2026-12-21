# Kit de cine 3D para ZK: Blender (bpy) + Cycles. Siluetas sin cara, luz volumétrica real, niebla, telas con pliegues.
import bpy, math, random
from mathutils import Vector, noise
R = random.Random(7)

def start(scale=100, samples=96, bg=(0,0,0), bgs=1.0, exposure=0.0):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles
    c.device = 'CPU'; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.03
    c.use_denoising = True
    try: c.denoiser = 'OPENIMAGEDENOISE'
    except Exception as e: print('denoiser', e)
    c.max_bounces = 6; c.volume_bounces = 1; c.caustics_reflective = False; c.caustics_refractive = False
    c.sample_clamp_indirect = 4
    s.render.resolution_x, s.render.resolution_y, s.render.resolution_percentage = 1080, 1920, scale
    s.view_settings.view_transform = 'AgX'
    try: s.view_settings.look = 'AgX - Medium High Contrast'
    except Exception: pass
    s.view_settings.exposure = exposure
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    b = w.node_tree.nodes.get('Background') or w.node_tree.nodes.new('ShaderNodeBackground')
    b.inputs[0].default_value = (*bg, 1); b.inputs[1].default_value = bgs
    return s

def camera(loc, look, lens=35, focus=None, fstop=2.8):
    cam = bpy.data.cameras.new('cam'); o = bpy.data.objects.new('cam', cam); bpy.context.collection.objects.link(o)
    o.location = loc; o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    cam.lens = lens; cam.sensor_fit = 'VERTICAL'; cam.sensor_height = 36
    if focus: cam.dof.use_dof = True; cam.dof.focus_distance = focus; cam.dof.aperture_fstop = fstop
    bpy.context.scene.camera = o; return o

def pbr(name, col, rough=0.8, metal=0.0, bump=0.0, bscale=6.0, vary=0.35, spec=0.5, sheen=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; n = nt.nodes; l = nt.links
    p = n.get('Principled BSDF'); p.inputs['Roughness'].default_value = rough; p.inputs['Metallic'].default_value = metal
    p.inputs['Specular IOR Level'].default_value = spec; p.inputs['Sheen Weight'].default_value = sheen
    tc = n.new('ShaderNodeTexCoord'); ns = n.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = bscale; ns.inputs['Detail'].default_value = 9
    l.new(tc.outputs['Object'], ns.inputs['Vector'])
    mx = n.new('ShaderNodeValToRGB'); e = mx.color_ramp.elements
    e[0].position = .3; e[0].color = (*[c*(1-vary) for c in col], 1); e[1].position = .7; e[1].color = (*[min(1, c*(1+vary)) for c in col], 1)
    l.new(ns.outputs[0], mx.inputs[0]); l.new(mx.outputs[0], p.inputs['Base Color'])
    if bump:
        b = n.new('ShaderNodeBump'); b.inputs['Strength'].default_value = bump; b.inputs['Distance'].default_value = .1
        l.new(ns.outputs[0], b.inputs['Height']); l.new(b.outputs[0], p.inputs['Normal'])
    return m

def glow(name, col, k):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    e = nt.nodes.new('ShaderNodeEmission'); o = nt.nodes.new('ShaderNodeOutputMaterial')
    e.inputs[0].default_value = (*col, 1); e.inputs[1].default_value = k; nt.links.new(e.outputs[0], o.inputs[0]); return m

def fog(size, loc, dens=0.02, col=(1,1,1), aniso=0.5, nscale=0.15, vary=True):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.scale = size
    m = bpy.data.materials.new('fog'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    v = nt.nodes.new('ShaderNodeVolumeScatter'); out = nt.nodes.new('ShaderNodeOutputMaterial')
    v.inputs['Color'].default_value = (*col, 1); v.inputs['Anisotropy'].default_value = aniso; v.inputs['Density'].default_value = dens
    if vary:
        tc = nt.nodes.new('ShaderNodeNewGeometry'); ns = nt.nodes.new('ShaderNodeTexNoise'); ns.inputs['Scale'].default_value = nscale; ns.inputs['Detail'].default_value = 5
        mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs[1].default_value = .35; mr.inputs[2].default_value = .7; mr.inputs[3].default_value = dens*.35; mr.inputs[4].default_value = dens*2.2
        nt.links.new(tc.outputs['Position'], ns.inputs['Vector']); nt.links.new(ns.outputs[0], mr.inputs[0]); nt.links.new(mr.outputs[0], v.inputs['Density'])
    nt.links.new(v.outputs[0], out.inputs['Volume']); o.data.materials.append(m); return o

def light(kind, loc, power, col=(1,1,1), look=None, size=1, spot=40, blend=.4):
    d = bpy.data.lights.new('l', kind); d.energy = power; d.color = col
    if kind == 'AREA': d.size = size
    elif kind == 'SUN': d.angle = math.radians(size)
    else: d.shadow_soft_size = size
    if kind == 'SPOT': d.spot_size = math.radians(spot); d.spot_blend = blend
    o = bpy.data.objects.new('l', d); bpy.context.collection.objects.link(o); o.location = loc
    if look: o.rotation_euler = (Vector(look) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    return o

def mesh(name, v, f, mat=None, smooth=True):
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.update(); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    if mat: me.materials.append(mat)
    if smooth: me.polygons.foreach_set('use_smooth', [True]*len(me.polygons))
    return o

def loft(rings):
    n = len(rings[0]); v = [p for r in rings for p in r]; f = []
    for i in range(len(rings)-1):
        for j in range(n): k = (j+1) % n; f.append((i*n+j, i*n+k, (i+1)*n+k, (i+1)*n+j))
    f.append(tuple(range(n))[::-1]); f.append(tuple((len(rings)-1)*n+j for j in range(n))); return v, f

def tube(path, rad, n=20, fold=0.0, seed=0):
    rings = []
    for i, p in enumerate(path):
        p = Vector(p); a = Vector(path[max(0, i-1)]); b = Vector(path[min(len(path)-1, i+1)]); d = (b-a).normalized()
        u = d.cross(Vector((0, 1, 0.01))).normalized(); w = d.cross(u)
        rings.append([tuple(p + (u*math.cos(t)+w*math.sin(t))*rad[i]*(1+fold*math.sin(5*t+seed)*(i/len(path)))) for t in [2*math.pi*j/n for j in range(n)]])
    return loft(rings)

def figure(mat, arms=((.30,-.02,1.05),(.28,-.16,.86)), arms2=None, hood=True, seed=0, cape=0.0, lean=0.0, wide=1.0, voxel=.014, remesh=True):
    """persona con túnica y manto: pliegues que se abren hacia el suelo, mangas, capucha. Mira hacia -Y. Altura ≈1,8."""
    prof = [(0,.37,.33),(.05,.36,.32),(.35,.31,.27),(.75,.245,.215),(1.0,.215,.18),(1.2,.235,.175),(1.36,.245,.16),(1.44,.19,.135),(1.5,.10,.10),(1.56,.075,.08)]
    N = 128; rs = random.Random(seed); ph = [rs.random()*6.28 for _ in range(4)]; zs = []; rings = []
    for i in range(len(prof)-1):
        for k in range(6):
            q = k/6; q2 = q; zs.append([prof[i][c]*(1-q2)+prof[i+1][c]*q2 for c in range(3)])
    zs.append(list(prof[-1]))
    for z, rx, ry in zs:
        a = max(0, 1-z/1.32)**.8; ring = []
        for j in range(N):
            t = 2*math.pi*j/N
            fl = .10*math.sin(9*t+ph[0]+z*1.2)+.06*math.sin(16*t+ph[1]-z*2)+.05*math.sin(5*t+ph[2])
            k = wide*(1+fl*a) if z < 1.3 else 1+(wide-1)*.4
            back = cape*a*max(0, math.sin(t))*.6
            ring.append((rx*k*math.cos(t), ry*k*math.sin(t)+back-lean*z*z*.12, z))
        rings.append(ring)
    v, f = loft(rings); parts = [mesh('b', v, f)]
    hy = -lean*.33
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=20, location=(0, hy-.015, 1.665)); h = bpy.context.object; h.scale = (.088,.108,.128); parts.append(h)
    if hood:
        hr = []
        for z, rx, ry, oy in [(1.36,.25,.17,.0),(1.44,.215,.165,.01),(1.52,.155,.155,.02),(1.60,.128,.15,.022),(1.68,.124,.15,.025),(1.75,.108,.135,.03),(1.80,.075,.10,.045),(1.825,.03,.05,.06)]:
            hr.append([(rx*math.cos(t), ry*math.sin(t)+oy+hy, z) for t in [2*math.pi*j/48 for j in range(48)]])
        v, f = loft(hr); parts.append(mesh('h', v, f))
    for sd, A in ((1, arms), (-1, arms2 or arms)):
        (ex, ey, ez), (wx, wy, wz) = A; sh = Vector((.17, hy*.8, 1.36)); el = Vector((ex, ey+hy*.6, ez)); wr = Vector((wx, wy+hy*.6, wz)); pts = []
        for k in range(7): pts.append(sh.lerp(el, k/6))
        for k in range(1, 7): pts.append(el.lerp(wr, k/6))
        rad = [.085-.002*i for i in range(7)]+[.075+.010*i for i in range(6)]
        v, f = tube([(p.x*sd, p.y, p.z) for p in pts], rad, 24, .35, seed); parts.append(mesh('a', v, f))
        d = (wr-el).normalized(); hd = wr+d*.05
        v, f = tube([((hd+d*q).x*sd, (hd+d*q).y, (hd+d*q).z) for q in (-.04, 0, .05, .10, .13)], [.030,.034,.040,.030,.012], 14); parts.append(mesh('m', v, f))
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts: p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]; bpy.ops.object.join(); o = bpy.context.object
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=False)
    if remesh:
        m = o.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = voxel; m.use_smooth_shade = True
        s = o.modifiers.new('s', 'SMOOTH'); s.iterations = 3; s.factor = .5
        bpy.ops.object.modifier_apply(modifier='r'); bpy.ops.object.modifier_apply(modifier='s')
    o.data.materials.clear(); o.data.materials.append(mat)
    return o

def inst(o, loc, rot=0, s=1):
    c = bpy.data.objects.new(o.name, o.data); bpy.context.collection.objects.link(c); c.location = loc; c.rotation_euler = (0, 0, rot); c.scale = (s, s, s); return c

def grid(nx, ny, fn, mat, name='g'):
    v = [fn(i/(nx-1), j/(ny-1)) for j in range(ny) for i in range(nx)]
    f = [(j*nx+i, j*nx+i+1, (j+1)*nx+i+1, (j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)]
    return mesh(name, v, f, mat)

def fbm(x, y, z=0, o=5): return noise.fractal(Vector((x, y, z)), 1.0, 2.0, o)

def feather(mat, w=.075, bend=.16):
    """pluma curva con raquis; base en el origen, crece hacia +Z (largo 1)"""
    rings = []
    for k in range(23):
        q = k/22; ww = w*math.sin(math.pi*min(1, q*.93+.04))**.5*(1-.25*q); ox = bend*q*q
        rings.append([(ox+ww*math.cos(t), .012*math.sin(t)+.03*abs(math.cos(t))*q, q) for t in [2*math.pi*j/14 for j in range(14)]])
    o = mesh('pluma', *loft(rings), mat); o.location = (0,-90,0); return o

def wings(fe, c, s, up=0.0, seed=3, layers=((1,34,1.0),(.62,30,.96),(.36,26,.92),(.2,24,.9))):
    """alas con hueso (hombro-codo-muñeca-punta): secundarias cuelgan, primarias se abren en abanico"""
    rs = random.Random(seed); B = [Vector((.25,0,0)), Vector((1.5,0,1.55+up)), Vector((3.5,0,2.25+up*1.5)), Vector((4.7,0,1.9+up*1.7))]
    def bone(u):
        q = u*3; i = min(2, int(q)); f = q-i; return B[i].lerp(B[i+1], f*f*(3-2*f)*.4+f*.6)
    for sd in (-1, 1):
        for li, (ln, n, reach) in enumerate(layers):
            for k in range(n):
                u = (k+rs.uniform(-.25,.25))/(n-1); u = min(1, max(0, u))*reach
                a = 176-96*u**1.25-up*10*u; L = ln*(2.7+2.5*u**1.5)*rs.uniform(.93,1.05)
                p = bone(u); o = inst(fe, (c[0]+sd*p.x*s, c[1]+(.28*li*-1+.5*u*u)*s*.35+rs.uniform(-.03,.03), c[2]+p.z*s))
                o.scale = (sd*L*s*(1.0 if li == 0 else 1.35), 3*s, L*s); o.rotation_euler = (rs.gauss(0,.05), sd*math.radians(a+rs.gauss(0,1.3)), 0)

def fire(loc, size, k=6.0, col=((1,.10,.01),(1,.42,.08),(1,.80,.42)), nz=.35):
    """fuego volumétrico: llama con turbulencia dentro de una caja"""
    bpy.ops.mesh.primitive_cube_add(size=2, location=loc); o = bpy.context.object; o.scale = [q/2 for q in size]
    m = bpy.data.materials.new('fuego'); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N = nt.nodes.new; Lk = nt.links.new
    tc = N('ShaderNodeTexCoord'); geo = N('ShaderNodeNewGeometry'); mp = N('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1,1,nz)
    n1 = N('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 3.2/size[0]; n1.inputs['Detail'].default_value = 7; n1.inputs['Distortion'].default_value = 1.6
    Lk(geo.outputs['Position'], mp.inputs[0]); Lk(mp.outputs[0], n1.inputs['Vector'])
    fl = N('ShaderNodeVectorMath'); fl.operation = 'MULTIPLY'; fl.inputs[1].default_value = (1,1,0); Lk(tc.outputs['Object'], fl.inputs[0])
    ln = N('ShaderNodeVectorMath'); ln.operation = 'LENGTH'; Lk(fl.outputs[0], ln.inputs[0])
    a = N('ShaderNodeMath'); a.operation = 'MULTIPLY_ADD'; a.inputs[1].default_value = 2.3; a.inputs[2].default_value = -.38; Lk(n1.outputs[0], a.inputs[0])
    b = N('ShaderNodeMath'); b.operation = 'SUBTRACT'; Lk(a.outputs[0], b.inputs[0]); Lk(ln.outputs['Value'], b.inputs[1]); b.use_clamp = True
    rp = N('ShaderNodeValToRGB'); e = rp.color_ramp.elements; e[0].color = (*col[0],1); e[1].color = (*col[2],1); e[1].position = .75; q = e.new(.35); q.color = (*col[1],1); Lk(b.outputs[0], rp.inputs[0])
    st = N('ShaderNodeMath'); st.operation = 'MULTIPLY'; st.inputs[1].default_value = k; Lk(b.outputs[0], st.inputs[0])
    em = N('ShaderNodeEmission'); Lk(rp.outputs[0], em.inputs[0]); Lk(st.outputs[0], em.inputs[1]); ou = N('ShaderNodeOutputMaterial'); Lk(em.outputs[0], ou.inputs['Volume'])
    o.data.materials.append(m); return o

def render(path):
    s = bpy.context.scene; s.render.filepath = path; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_depth = '16'; bpy.ops.render.render(write_still=True)
