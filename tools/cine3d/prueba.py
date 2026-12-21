import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
which, out, sc, sm = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
CLOTH = lambda c=(.02,.018,.02): pbr('tela', c, .85, bump=.15, bscale=40, sheen=.3)

def mar():   # el mar abierto: Moisés en la roca, la columna de fuego al fondo, el pueblo cruzando
    start(sc, sm, (.012,.02,.045), 1.0, .3)
    camera((0,-9.5,2.0), (0,10,6.6), 26)
    water = pbr('agua', (.004,.085,.15), .10, bump=.45, bscale=1.3, vary=.8, spec=1)
    def wall(sd):
        def fn(u, v):
            y = -14+u*95; z = v*17
            x = 6.2+1.3*math.sin(v*2.2)-1.9*v**3+1.1*fbm(y*.16, z*.22, sd*9)+.5*fbm(y*.6, z*.35, sd*3)+.12*fbm(y*2.4, z*1.1, sd)
            return (sd*x, y, z+(1.2*fbm(y*.3, 2, sd*5) if v > .8 else 0))
        grid(520, 170, fn, water)
    wall(1); wall(-1)
    foam = pbr('espuma', (.55,.68,.75), .6)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=.05); d = bpy.context.object; d.data.materials.append(foam)
    for i in range(5000):
        y = R.uniform(-4,60); sd = R.choice((-1,1)); q = R.random()
        base = R.random() < .5
        z = abs(R.gauss(0,.35)) if base else 16.4+R.gauss(0,.8)
        x = (6.3 if base else 5.6)+R.gauss(0,.5); inst(d, (sd*x, y, z), 0, .3+q*1.2)
    sand = pbr('arena', (.05,.04,.035), .32, bump=.5, bscale=1.4, spec=.8)
    grid(200, 300, lambda u, v: ((u-.5)*18, -14+v*95, .22*fbm(u*9, v*42)+.05*fbm(u*40, v*160)), sand)
    rock = pbr('roca', (.03,.027,.026), .8, bump=.8, bscale=3)
    grid(200, 200, lambda u, v: ((u-.5)*5.2, -4.4+v*3.8, -.3+1.32*max(0,1-(((u-.5)**2+(v-.5)**2)*4.6)**1.5)**.8+.34*abs(fbm(u*4, v*4, 3))+.10*fbm(u*15, v*15, 5)), rock)
    c = CLOTH()
    m = figure(c, arms=((.40,-.06,1.52),(.62,-.12,1.86)), arms2=((.42,.0,1.36),(.70,-.05,1.52)), cape=.45, seed=4, voxel=.010)
    m.rotation_euler = (0,0,math.pi); m.location = (0,-2.6,1.0); m.scale = (1.12,)*3
    v, f = tube([(0,0,0),(0.01,0,.8),(-.01,0,1.6),(0,0,2.3),(.05,0,2.5)], [.028,.026,.026,.032,.02], 12); st = mesh('baston', v, f, c); st.location = (-.735,-2.47,2.0)
    ppl = [figure(c, seed=i, cape=.2*(i%2), hood=i%3 != 0, voxel=.022, lean=.3, arms=((.27,-.05,1.05),(.2,-.2,.95))) for i in range(5)]
    for p in ppl: p.location = (0,-60,0)
    for i in range(260):
        y = 5+R.random()**1.3*46; x = R.gauss(0,1.9)
        if abs(x) < 4.6: inst(R.choice(ppl), (x, y, .05), math.pi+R.gauss(0,.25), R.uniform(.82,1.08))
    fire((0,50,20), (6.5,6.5,46), 3.4)
    light('AREA', (0,44,12), 9500, (1,.46,.15), (0,0,3), 8)
    for sd in (-1,1): light('AREA', (-sd*3.5,-5,15), 900, (.16,.52,1), (sd*6.5,8,7), 6); light('AREA', (-sd*3,16,14), 1500, (.14,.5,1), (sd*6.5,26,7), 7)
    light('AREA', (0,-12,9), 90, (.35,.6,1), (0,-2,2), 5)
    fog((18,80,24), (0,32,11), .0085, (.95,.93,1), .6, .22)

def destructor():   # el destructor sobre las casas de Egipto; una sola puerta marcada con sangre
    start(sc, sm, (.006,.011,.03), 1.0, .5)
    camera((0,-15,1.7), (0,6,7.0), 26)
    mud = pbr('adobe', (.10,.075,.055), .92, bump=.7, bscale=2.2); wood = pbr('madera', (.05,.028,.016), .7, bump=.5, bscale=9)
    warm = glow('dentro', (1,.27,.035), 1.0)
    def box(x, y, z, sx, sy, sz, mat):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x,y,z)); o = bpy.context.object; o.scale = (sx,sy,sz); o.data.materials.append(mat)
        b = o.modifiers.new('b','BEVEL'); b.width = .07; b.segments = 3; return o
    for sd in (-1,1):
        for i in range(7):
            y = -8+i*6.2; h = R.uniform(4,6.6); x = sd*(6.6+R.uniform(-.3,.5)); box(x, y, h/2, 5, 5.6, h, mud); box(x-sd*.0, y, h+.15, 5.2, 5.8, .3, mud)
            if i % 2: box(x+sd*.8, y+.6, h+1.3, 3, 3.6, 2.4, mud)
            for k in range(4): box(x-sd*2.55, y-2+k*1.3, h-.5, .5, .16, .16, wood)
            fx = x-sd*2.5; box(fx, y, 1.15, .16, 1.25, 2.3, wood)
            if R.random() < .55: box(fx-sd*.02, y+1.9, 3.0, .12, .55, .7, wood)
    # la casa marcada, a la derecha y cerca
    blood = glow('sangre', (.50,.002,.004), .42)
    X, Y = 2.55, -3.6
    box(X+1.2, Y+1.6, 2.3, 3.6, 3.0, 4.6, mud)
    box(X+.1, Y+.06, 1.12, 1.15, .1, 2.24, warm)
    for q in (-.68,.68): box(X+.1+q, Y, 1.2, .2, .22, 2.4, wood); box(X+.1+q, Y-.115, 1.35, .15, .012, 1.9, blood)
    box(X+.1, Y, 2.46, 1.62, .24, .22, wood); box(X+.1, Y-.125, 2.46, 1.45, .012, .16, blood)
    for k in range(9): box(X-.5+k*.15, Y-.13, 2.32-R.random()*.12, .03, .012, .2+R.random()*.22, blood)
    light('AREA', (X+.1, Y-.2, 1.3), 75, (1,.5,.17), (X-1.2, Y-6, 0), 1.1)
    c = CLOTH((.012,.012,.016))
    g = figure(c, arms=((.34,-.05,1.12),(.50,-.12,.84)), arms2=((.40,-.04,1.34),(.66,-.16,1.48)), cape=.7, seed=11, wide=1.18, voxel=.008); g.scale = (8.2,)*3; g.location = (0,24,-.6)
    wings(feather(CLOTH((.008,.008,.012))), (0,25.2,10.2), 1.95, up=1.0)
    # espada
    bl = glow('hoja', (.72,.85,1), 7); v, f = loft([[(w*math.cos(t), .05*math.sin(t), z) for t in [2*math.pi*j/8 for j in range(8)]] for z, w in [(0,.16),(6.2,.13),(7.3,.01)]])
    sw = mesh('espada', v, f, bl); sw.location = (-5.2,22.2,11.0); sw.rotation_euler = (.0,-.16,0); sw.scale = (1.3,1.3,1.15)
    moon = glow('luna', (.42,.60,1), .85); bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=17, location=(0,66,27)); bpy.context.object.data.materials.append(moon)
    light('AREA', (0,40,20), 9000, (.55,.70,1), (0,0,3), 12); light('AREA', (-4,-13,12), 160, (.35,.5,1), (0,0,2), 6)
    gr = pbr('suelo', (.06,.05,.045), .38, bump=.6, bscale=2, spec=.7); grid(160, 260, lambda u, v: ((u-.5)*30, -18+v*70, .10*fbm(u*14, v*32)), gr)
    p = figure(c, seed=2, voxel=.012, cape=.3); p.location = (-1.15,-7.2,.05); p.rotation_euler = (0,0,math.pi+.1)
    fog((40,80,8), (0,22,3), .016, (.8,.88,1), .5, .3); fog((60,50,40), (0,36,24), .0028, (.8,.88,1), .6, .1)

def angel():   # un ser de luz desciende sobre un ejército en sombra
    start(sc, sm, (.010,.014,.034), 1.0, .2)
    camera((0,-17,1.9), (0,8,7.9), 27)
    lum = glow('luz', (1,.66,.30), 2.6); core = glow('nucleo', (1,.86,.62), 11)
    nt = lum.node_tree; em = [q for q in nt.nodes if q.type == 'EMISSION'][0]; lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .45; rp = nt.nodes.new('ShaderNodeValToRGB')
    e = rp.color_ramp.elements; e[0].color = (1,.80,.50,1); e[1].color = (.80,.20,.02,1); e[1].position = .8; nt.links.new(lw.outputs['Facing'], rp.inputs[0]); nt.links.new(rp.outputs[0], em.inputs[0]); em.inputs[1].default_value = 1.9
    g = figure(lum, arms=((.38,-.05,1.18),(.62,-.14,1.02)), hood=False, cape=.4, seed=21, wide=1.05, voxel=.008); g.scale = (3.9,)*3; g.location = (0,16,7.2)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=.52, location=(0,15.9,13.75)); bpy.context.object.data.materials.append(core)
    fm = bpy.data.materials.new('pluma'); fm.use_nodes = True; nt = fm.node_tree; nt.nodes.clear()
    tc = nt.nodes.new('ShaderNodeTexCoord'); sx = nt.nodes.new('ShaderNodeSeparateXYZ'); rp = nt.nodes.new('ShaderNodeValToRGB'); em = nt.nodes.new('ShaderNodeEmission'); ou = nt.nodes.new('ShaderNodeOutputMaterial'); tr = nt.nodes.new('ShaderNodeBsdfTransparent'); mix = nt.nodes.new('ShaderNodeMixShader')
    e = rp.color_ramp.elements; e[0].color = (1,.62,.26,1); e[1].color = (.62,.15,.015,1); em.inputs[1].default_value = 1.7; mix.inputs[0].default_value = .62
    L_ = nt.links.new; L_(tc.outputs['Object'], sx.inputs[0]); L_(sx.outputs[2], rp.inputs[0]); L_(rp.outputs[0], em.inputs[0]); L_(tr.outputs[0], mix.inputs[1]); L_(em.outputs[0], mix.inputs[2]); L_(mix.outputs[0], ou.inputs[0])
    wings(feather(fm), (0,16.8,11.9), 1.36, up=.9)
    light('POINT', (0,15,12), 6500, (1,.72,.38), size=1.6); light('SPOT', (0,17,60), 170000, (1,.80,.52), (0,14,0), 1.5, 17, .8); light('AREA', (0,-15,13), 750, (.30,.48,1), (0,-3,1), 9); [light('AREA', (sd*15,2,9), 1900, (1,.62,.30), (0,-2,1), 6) for sd in (-1,1)]; fog((60,46,3.4), (0,14,1.7), .035, (1,.90,.78), .5, .35)
    c = CLOTH((.016,.015,.018)); sol = [figure(c, seed=i, hood=True, cape=.3, voxel=.016, arms=((.30,-.06,1.10),(.34,-.24,1.14))) for i in range(4)]
    v, f = tube([(0,0,0),(0,0,2.5),(0,0,2.55),(0,0,2.68),(0,0,2.95)], [.016,.016,.05,.04,.002], 8); sp = mesh('lanza', v, f, pbr('hierro', (.05,.05,.055), .35, 1)); sp.location = (0,-90,0)
    for s in sol: s.location = (0,-90,0)
    for row in range(26):
        y = -9.5+row*1.45
        for i in range(-13-row//3, 14+row//3):
            x = i*1.12+(row%2)*.5+R.gauss(0,.09)
            if abs(x) < .85 and row < 14: continue
            yy = y+R.gauss(0,.12); inst(R.choice(sol), (x, yy, 0), math.pi+R.gauss(0,.12), R.uniform(.94,1.05))
            if R.random() < .8: inst(sp, (x+.33, yy+.2, 0), 0, R.uniform(.95,1.08)).rotation_euler = (R.gauss(0,.03), R.gauss(0,.03), 0)
    gr = pbr('suelo', (.055,.045,.04), .33, bump=.6, bscale=2, spec=.8); grid(160, 220, lambda u, v: ((u-.5)*60, -20+v*80, .08*fbm(u*24, v*32)), gr)
    fog((50,60,60), (0,18,29), .0062, (1,.95,.88), .45, .16)
globals()[which](); render(out)
