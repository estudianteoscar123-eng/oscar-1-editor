# Piezas 3D reutilizables (con transparencia) para el motor rápido. Se hornean UNA vez; luego todo es código.
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
import bpy
out = sys.argv[1]; only = sys.argv[2:]
def setup(w, h, zc, H, rim=(1,.62,.30), rk=1.0):
    s = start(100, 48, (.02,.03,.06), .5); s.render.film_transparent = True; s.render.resolution_x, s.render.resolution_y = w, h
    s.render.image_settings.color_mode = 'RGBA'
    c = camera((0,-30,zc), (0,0,zc), 50); c.data.type = 'ORTHO'; c.data.ortho_scale = max(H, H*w/h)
    for sd in (-1,1): light('AREA', (sd*5,9,zc+3), 1500*rk, rim, (0,0,zc), 3)
    light('AREA', (0,-12,zc+4), 60*rk, (.35,.5,1), (0,0,zc), 6)
def soldado(seed):
    setup(420, 1000, 1.42, 3.05); c = pbr('t', (.022,.02,.024), .85, bump=.15, bscale=40, sheen=.3)
    o = figure(c, seed=seed, cape=.3, voxel=.009, arms=((.30,-.06,1.10),(.34,-.24,1.14))); o.rotation_euler = (0,0,math.pi+(seed-1)*.12)
    v, f = tube([(0,0,0),(0,0,2.45),(0,0,2.5),(0,0,2.62),(0,0,2.88)], [.016,.016,.05,.04,.002], 8); sp = mesh('l', v, f, pbr('h', (.05,.05,.055), .35, 1)); sp.location = (.36,.1,0)
def cuerpo():
    setup(900, 1500, .95, 2.05); lum = glow('luz', (1,.66,.30), 1.9); nt = lum.node_tree; em = [q for q in nt.nodes if q.type == 'EMISSION'][0]
    lw = nt.nodes.new('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .45; rp = nt.nodes.new('ShaderNodeValToRGB'); e = rp.color_ramp.elements; e[0].color = (1,.80,.50,1); e[1].color = (.80,.20,.02,1); e[1].position = .8
    nt.links.new(lw.outputs['Facing'], rp.inputs[0]); nt.links.new(rp.outputs[0], em.inputs[0]); figure(lum, arms=((.38,-.05,1.18),(.62,-.14,1.02)), hood=False, cape=.4, seed=21, wide=1.05, voxel=.007)
def ala():
    setup(1300, 1200, 1.7, 7.4)
    fm = bpy.data.materials.new('p'); fm.use_nodes = True; nt = fm.node_tree; nt.nodes.clear(); N = nt.nodes.new; L_ = nt.links.new
    tc = N('ShaderNodeTexCoord'); sx = N('ShaderNodeSeparateXYZ'); rp = N('ShaderNodeValToRGB'); em = N('ShaderNodeEmission'); ou = N('ShaderNodeOutputMaterial'); tr = N('ShaderNodeBsdfTransparent'); mix = N('ShaderNodeMixShader')
    e = rp.color_ramp.elements; e[0].color = (1,.62,.26,1); e[1].color = (.62,.15,.015,1); em.inputs[1].default_value = 1.7; mix.inputs[0].default_value = .62
    L_(tc.outputs['Object'], sx.inputs[0]); L_(sx.outputs[2], rp.inputs[0]); L_(rp.outputs[0], em.inputs[0]); L_(tr.outputs[0], mix.inputs[1]); L_(em.outputs[0], mix.inputs[2]); L_(mix.outputs[0], ou.inputs[0])
    before = set(bpy.data.objects); wings(feather(fm), (0,0,0), 1.0, up=.9)
    for o in list(bpy.data.objects):
        if o not in before and o.name.startswith('pluma') and o.scale.x < 0 and o.location.y > -50: bpy.data.objects.remove(o)
    bpy.context.scene.camera.location.x = 3.6
J = {'s0': lambda: soldado(0), 's1': lambda: soldado(1), 's2': lambda: soldado(2), 'cuerpo': cuerpo, 'ala': ala}
for k in (only or J): J[k](); render(f'{out}/{k}.png')
