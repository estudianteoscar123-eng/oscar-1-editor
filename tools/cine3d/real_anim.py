# Renderiza cada toma a resolución completa en el INICIO y el FINAL del movimiento, con el recorrido de cada punto.
# uso: real_anim.py carpeta escala muestras toma [toma...]   → toma_1.png, toma_2.png (16 bits) y toma.npz (recorridos, profundidad, siluetas)
from real_tomas2 import *
import OpenEXR
def nombre(q, *p): return q.name.split('.')[0] in p
def con_mat(*p): return [q for q in bpy.data.objects if q.type == 'MESH' and q.data.materials and q.data.materials[0] and q.data.materials[0].name.split('.')[0] in p]
def luces(): return [q for q in bpy.data.objects if q.type == 'LIGHT']
class K:                                                     # estado de la toma
    def __init__(s): f = lambda n: sorted([q for q in bpy.data.objects if q.type == 'EMPTY' and nombre(q, n)], key=lambda q: q.name); s.P = f('persona'); s.G = f('g'); s.mv = []; s.on = []; s.lz = []
    def m(s, o, d=(0, 0, 0), r=(0, 0, 0), e=1): s.mv.append((o, d, r, e)); return s
    def prende(s, *mats): s.on += con_mat(*mats); return s    # solo existe en el segundo cuadro
    def luz(s, f, *i): L = luces(); s.lz += [(L[k], f) for k in (i or range(len(L)))]; return s  # energía en el primer cuadro = f × normal
    def cam(s, *a, **k): s.c = (a, k); return s
A = {}
def an(*n):
    def d(f): [A.__setitem__(q, f) for q in n]; return f
    return d
# cam(lado, alto, avance; giro=°, mx, mz = corrimiento del punto de mira)  — en fracciones de la distancia de foco
an('m_diablo')(lambda k: k.cam(.01, .02, .075).m(k.P[-1], (0, 0, .025)))
an('m_garra')(lambda k: k.cam(.05, 0, .10).m(k.G[-1], (-.10, 0, -.085), (0, -5, 3)))
an('m_mar')(lambda k: k.cam(-.04, -.02, .14, mz=.05).m(k.P[0], (0, .22, 0)))
an('m_general')(lambda k: k.cam(.03, .01, .16))
an('m_cima')(lambda k: k.cam(.10, .04, .10))
an('m_prometida')(lambda k: [k.cam(0, 0, 0), k.m(bpy.context.scene.camera, (-.045, .06, .02), (0, 0, 0))][0])
an('m_mano')(lambda k: k.cam(.03, 0, .04).m(k.G[-1], (.055, 0, .04), (0, -5, 0)))
an('m_habla')(lambda k: k.cam(-.03, .01, -.07, mz=.10).luz(.12, 0))
an('m_rodillas')(lambda k: k.cam(.10, -.02, .10).m(k.P[0], (0, 0, -.05), (3, 0, 0)))
an('m_nadie')(lambda k: k.cam(.12, .02, .05))
an('m_luz')(lambda k: k.cam(.02, .03, -.08).luz(.02, 0))
an('m_vacio')(lambda k: [k.cam(0, 0, 0), k.m(bpy.context.scene.camera, (5, 13, -4))][0])
an('m_ojos')(lambda k: k.cam(.03, 0, .10).prende('ojo'))
an('m_vuelo')(lambda k: k.cam(0, 0, -.04).m(k.P[0], (-.25, -1.5, -1.25), (6, -9, 5)))
an('m_duelo')(lambda k: k.cam(.03, .02, .11).m(k.P[-1], (.16, -.12, 0)).m(k.G[-2], (0, 0, .03), (0, -7, 0)).m(k.G[-1], (0, 0, .03), (0, 7, 0)))
an('m_jefe')(lambda k: k.cam(0, -.01, -.07, mz=.04).m(k.G[-2], (0, 0, .04), (0, -12, 0)).m(k.G[-1], (0, 0, .04), (0, 12, 0)).luz(.35))
an('m_filo')(lambda k: k.cam(.02, 0, .05).m(k.G[0], (.03, 0, .05), (0, -11, 6)))
an('m_espada')(lambda k: k.cam(.06, -.01, .10).m(k.G[0], (0, 0, -.13)))
an('m_cara')(lambda k: k.cam(.04, 0, .13).luz(.45))
def _golpe(k):
    d = k.P[-1]; k.cam(-.02, -.01, -.05).m(d, (-.62, -.35, .85), (8, -46, -14)); r = random.Random(2)
    for q in [q for q in bpy.data.objects if nombre(q, 'rota')]: x, y, z = q.location; f = r.uniform(.5, 1.3); k.m(q, ((x-.6)*.55*f, (y-.4)*.35*f-.25*f, (z*.25+.12)*f), (r.uniform(-90, 90), r.uniform(-90, 90), 0))
    k.m(k.G[-2], (0, 0, .05), (0, -13, 0)).m(k.G[-1], (0, 0, .05), (0, 13, 0)); return k.luz(.25, 0)
an('m_golpe')(_golpe)
an('m_solo')(lambda k: [k.cam(-.03, .02, -.08)]+[k.m(q, (-.5, 6, .5)) for q in con_mat('ojo')] and k)
an('m_rollo')(lambda k: k.cam(.16, .02, .05, mx=.12))
def _tiempo(k):
    k.cam(.05, .02, .10); D = con_mat('disco')
    for i, q in enumerate(D[:-1]): k.m(q, tuple(D[i+1].location-q.location))
    k.m(D[-1], (12, 0, -22)); return k
an('m_tiempo')(_tiempo)
an('m_ciudad')(lambda k: [k.cam(0, 0, 0), k.m(bpy.context.scene.camera, (.6, 5.5, -1.2))][0])
an('m_sube')(lambda k: k.cam(.03, .06, .06).m(k.P[0], (.05, .75, .27)))
an('m_sol')(lambda k: k.cam(-.03, 0, .13).luz(.22).prende('faz'))
an('m_tres')(lambda k: k.cam(.02, .03, .12).m(k.P[1], (.10, 0, 0)).m(k.P[2], (-.10, 0, 0)))
an('m_esel')(lambda k: k.cam(-.07, .01, .05).m(k.P[0], (0, 0, 0), (0, 0, -9)))
an('m_hablan')(lambda k: k.cam(.12, .02, .08))
an('m_pies')(lambda k: k.cam(.06, .01, .05).m(k.P[0], (.17, .11, 0)))
an('m_acabado')(lambda k: k.cam(.09, .03, .09))
an('m_depie')(lambda k: k.cam(0, .05, .17))
# --- los tres días
an('j_luz')(lambda k: k.cam(.01, .03, .12).m(k.P[0], (0, -.30, .03)).m(con_mat('faz')[0], (0, -.30, .03)))
an('j_tumba')(lambda k: k.cam(.10, .02, .08))
an('j_sale')(lambda k: [k.cam(.02, .06, .04)]+[k.m(q, (.06*((i*7) % 5-2)*.4, 0, .16+.05*(i % 4))) for i, q in enumerate(con_mat('fl'))]+[k.m(q, (.03, 0, .30)) for q in con_mat('faz')]+[k.m(luces()[0], (.03, 0, .30))] and k)
an('j_amigos')(lambda k: k.cam(.10, .01, .15))
def _piedra(k): s = [q for q in bpy.data.objects if nombre(q, 'd')][-1]; c_ = sum((v.co for v in s.data.vertices), Vector())/len(s.data.vertices); s.data.transform(__import__('mathutils').Matrix.Translation(-c_)); s.location += c_; s.location.x += .75; k.cam(.02, 0, -.04).m(s, (-1.47, 0, 0), (0, -75, 0)); return k
an('j_piedra')(_piedra)
an('j_guardia')(lambda k: k.cam(.035, .01, .05))
an('j_cruz')(lambda k: k.cam(.09, .03, .10))
an('j_rollo')(lambda k: k.cam(-.15, .02, .10, mx=-.08))
an('j_carcel')(lambda k: k.cam(.02, 0, .10).m(k.P[0], (0, -.9, .0)).m(con_mat('faz')[0], (0, -.9, 0)).m(luces()[0], (0, -.9, 0)).m(luces()[1], (0, -.9, 0)))
an('j_grillete')(lambda k: [k.cam(.05, 0, .06), k.m(k.G[-1], (.02, 0, .035), (0, -8, 4))][0])
an('j_espiritus')(lambda k: k.cam(.02, .06, -.14))
an('j_arca')(lambda k: k.cam(.02, .02, -.05).m(k.G[0], (.4, 0, .75), (0, 9, -3)).prende('rayo').luz(.35, 0))
an('j_rostro')(lambda k: k.cam(-.08, 0, .11).luz(.4, 0))
an('j_cadenas')(lambda k: k.cam(-.025, .03, .08))
an('j_unaluz')(lambda k: k.cam(0, .01, .07).luz(.004).prende('disco'))
an('j_mira')(lambda k: k.cam(-.09, .02, .08).luz(.30))
def _camina(k):
    k.cam(.02, .01, .03)
    for q in [k.P[0]]+con_mat('faz')+luces()[:3]: k.m(q, (0, -.75, 0))
    return k
an('j_camina')(_camina)
an('j_anuncio')(lambda k: k.cam(.02, .03, -.06).luz(.45, 0, 1))
def _linea(k): L = [q for q in bpy.data.objects if q.type == 'MESH' and nombre(q, 'Cube')][:2]; k.cam(0, 0, .06).m(L[0], (-.42, 0, 0)).m(L[1], (.42, 0, 0)); return k
an('j_linea')(_linea)
an('j_cruces')(lambda k: k.cam(.03, .02, -.07).prende('rayo').luz(.30, 0))
def _tiembla(k):
    k.cam(.03, .01, .06, giro=-7); r = random.Random(3)
    for q in [q for q in bpy.data.objects if nombre(q, 'rota')]: k.m(q, (r.uniform(-.1, .1), r.uniform(-.1, .1), -min(q.location.z, 1.9)*r.uniform(.8, 1)), (r.uniform(-60, 60), r.uniform(-60, 60), 0))
    return k.m(k.P[0], (.05, .35, 0), (0, 5, 0)).m(k.P[1], (0, .4, 0))
an('j_tiembla')(_tiembla)
an('j_tumbas')(lambda k: k.cam(.04, .02, -.08).luz(.02, *range(10)))
an('j_sabana')(lambda k: k.cam(.11, .02, .08))
def _van(d):
    def f(k): k.cam(.02, .02, .03); [k.m(q, (0, d*(.8+.12*(i % 3)), 0)) for i, q in enumerate(k.P)]; return k
    return f
an('j_salen')(_van(-.62)); an('j_calle')(_van(.62))
def _vieron(k): k.cam(.05, 0, .04); [k.m(q, (0, -.6, 0)) for q in k.P[1:]]; return k
an('j_vieron')(_vieron)
an('j_muerte')(lambda k: k.cam(.02, .05, .12).m(k.P[0], (0, -.55, 0), (11, 0, 0)))
an('j_estalla')(lambda k: k.cam(0, .01, -.10).luz(.03).prende('disco', 'e0', 'e1'))
def _hoy(k): k.cam(-.10, .01, .08); return k
an('j_hoy')(_hoy)
an('j_levanta')(lambda k: k.cam(-.08, .02, .10).luz(.5))
def hace(nm, dirr, esc, sm):
    t0 = time.time(); e = globals()[nm](); s = bpy.context.scene; s.render.threads_mode = 'AUTO'; s.render.use_persistent_data = True; vl = s.view_layers[0]; vl.use_pass_vector = vl.use_pass_z = vl.use_pass_object_index = True; bpy.context.view_layer.update(); k = K(); (A[nm])(k)
    for q in bpy.data.objects:
        if q.type == 'MESH' and q.parent and nombre(q.parent, 'persona', 'g'): q.pass_index = 1
        if q.type == 'EMPTY' and q.instance_type == 'COLLECTION' and q.instance_collection: q.pass_index = 1; [setattr(w, 'pass_index', 1) for w in q.instance_collection.objects]
    c = s.camera; a, o = getattr(k, 'c', ((0, 0, 0), {})); d = c.data.dof.focus_distance if c.data.dof.use_dof else 8; d = min(d, 60); M = c.matrix_world.copy(); R_ = M.to_3x3(); L0 = M.translation.copy(); mira = L0+R_@Vector((0, 0, -d)); s.frame_start, s.frame_end = 0, 3; bpy.context.preferences.edit.keyframe_new_interpolation_type = 'LINEAR'
    def llave(q, f): q.keyframe_insert('location', frame=f); q.keyframe_insert('rotation_euler', frame=f); q.keyframe_insert('scale', frame=f)
    if any(a):
        llave(c, 1); L1 = L0+R_@Vector((a[0]*d, a[1]*d, -a[2]*d)); m2 = mira+R_@Vector((o.get('mx', 0)*d, o.get('mz', 0)*d, 0)); c.location = L1; E = (m2-L1).to_track_quat('-Z', 'Y').to_euler(); c.rotation_euler = E; o.get('giro') and c.rotation_euler.rotate_axis('Z', math.radians(o['giro'])); fd = (m2-L1).length; llave(c, 2)
        if c.data.dof.use_dof and c.data.dof.focus_distance <= 60: c.data.dof.keyframe_insert('focus_distance', frame=1); c.data.dof.focus_distance = fd; c.data.dof.keyframe_insert('focus_distance', frame=2)
    for q, dl, dr, es in k.mv: llave(q, 1); q.location = q.location+Vector(dl); r = q.rotation_euler; q.rotation_euler = (r[0]+math.radians(dr[0]), r[1]+math.radians(dr[1]), r[2]+math.radians(dr[2])); llave(q, 2)
    s.render.resolution_percentage = esc; s.cycles.samples = min(sm, 2) if '-uno' in sys.argv else sm; s.cycles.adaptive_threshold = .10; s.cycles.volume_biased = True; s.cycles.volume_step_rate = 8.0 if '-uno' in sys.argv else 5.0; s.cycles.denoising_prefilter = 'FAST'; setattr(s.cycles, 'denoising_quality', 'BALANCED') if hasattr(s.cycles, 'denoising_quality') else None; s.cycles.max_bounces = 3; s.cycles.volume_bounces = 0; s.view_settings.exposure = e; E0 = [(q, q.data.energy) for q, _ in k.lz]; im = None; D = {}; print(nm, 'armada', round(time.time()-t0, 1), flush=True)
    uno = '-uno' in sys.argv
    for f in ((1,) if uno else (1, 2)):
        s.frame_set(2 if uno and nm in ('j_piedra', 'j_muerte', 'j_camina', 'j_tiembla') else f); [setattr(q, 'hide_render', (f == 1 and not uno) or (uno and nm in ('j_cruces', 'j_arca') and q in con_mat('rayo'))) for q in k.on]; [setattr(q.data, 'energy', w*(g if f == 1 and not uno else 1)) for (q, w), (_, g) in zip(E0, k.lz)]
        q = s.render.image_settings; cy = s.cycles; t = time.time(); vl.use_pass_vector = vl.use_pass_z = vl.use_pass_object_index = False; bpy.ops.render.render()
        try: q.media_type = 'IMAGE'
        except Exception: pass
        q.file_format = 'PNG'; q.color_depth = '16'; q.color_mode = 'RGB'; bpy.data.images['Render Result'].save_render(f'{dirr}/{nm}_{f}.png', scene=s); t1 = time.time()
        # recorrido limpio: sin niebla, sin luces difusas, sin desenfoque, una muestra
        vl.use_pass_vector = vl.use_pass_z = vl.use_pass_object_index = True; oc = [w for w in con_mat('fog', 'faz', 'est', 'e0', 'e1', 'll0', 'll1', 'll2') if not w.hide_render and w.data.materials[0].name[:3] != 'faZ']; oc = [w for w in oc if not (w.data.materials[0].name.startswith('faz') and nm == 'j_sale')]; [setattr(w, 'hide_render', True) for w in oc]; dof = c.data.dof.use_dof; c.data.dof.use_dof = False; cy.samples = 1; cy.use_denoising = False; ad = cy.use_adaptive_sampling; cy.use_adaptive_sampling = False; fw = cy.filter_width; cy.filter_width = .01; mb = cy.max_bounces; cy.max_bounces = 0; s.render.resolution_percentage = 100 if not uno or nm == 'j_espiritus' else 25
        try: q.media_type = 'MULTI_LAYER_IMAGE'
        except Exception: pass
        q.file_format = 'OPEN_EXR_MULTILAYER'; q.color_depth = '32'; x = f'{dirr}/{nm}_{f}.exr'; s.render.filepath = x; bpy.ops.render.render(write_still=True); [setattr(w, 'hide_render', False) for w in oc]; c.data.dof.use_dof = dof; cy.samples = sm; cy.use_denoising = True; cy.use_adaptive_sampling = ad; cy.filter_width = fw; cy.max_bounces = mb; s.render.resolution_percentage = esc
        ch = {kk: v for pt in OpenEXR.File(x, separate_channels=True).parts for kk, v in pt.channels.items()}; g = lambda n: next(v.pixels for kk, v in ch.items() if kk.endswith(n)); w = ('.Vector.Z', '.Vector.W') if f == 1 else ('.Vector.X', '.Vector.Y')
        D[f'v{f}'] = np.stack([g(w[0])[::2, ::2], g(w[1])[::2, ::2]], -1).astype(np.float32); D[f'z{f}'] = g('Depth.Z' if any(kk.endswith('Depth.Z') for kk in ch) else '.Z')[::2, ::2].astype(np.float32); ix = next((v.pixels for kk, v in ch.items() if 'Object Index' in kk), None); D[f'i{f}'] = (ix > .5).astype(np.uint8) if ix is not None else np.zeros(g(w[0]).shape, np.uint8); os.remove(x); print(nm, f, 'render', round(t1-t, 1), 'recorrido', round(time.time()-t1, 1), flush=True)
    mc = c.data; h = 18/mc.lens; s.frame_set(1); M1 = np.array(c.matrix_world); s.frame_set(2); M2 = np.array(c.matrix_world); np.savez_compressed(f'{dirr}/{nm}.npz', M1=M1, M2=M2, hy=h, esc=esc, **D)
if __name__ == '__main__':
    dirr, esc, sm = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); os.makedirs(dirr, exist_ok=True)
    for nm in [q for q in sys.argv[4:] if q[0] != '-']: hace(nm, dirr, esc, sm)
