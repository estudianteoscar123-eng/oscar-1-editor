# resto de las tomas realistas de ZK62 (m_) y ZK63 (j_). uso: real_tomas2.py NOMBRE salida.png [escala] [muestras]
from real_tomas import *
import real_tomas as RT, cerca
FRIO, CAL, ROJO = (.62, .76, 1), (1, .72, .42), (1, .12, .03)
V = Vector
def disco(r, loc, col, k): bpy.ops.mesh.primitive_uv_sphere_add(segments=96, ring_count=48, radius=r, location=loc); o = bpy.context.object; o.data.materials.append(glow('disco', col, k)); return o
def ojos(x, y, z, g=.07, r=.013, col=(1, .16, .03), k=160, giro=0):
    for s in (-1, 1): bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(x+s*g/2*math.cos(math.radians(giro)), y+s*g/2*math.sin(math.radians(giro)), z)); o = bpy.context.object; o.scale = (1.5, 1, .62); o.data.materials.append(glow('ojo', col, k))
def ojos_en(u, v, sep=.075, r=.0085, col=(1, .16, .03), k=160, sube=.012):
    """u,v en el cuadro (0..1, desde arriba a la izquierda); sep = distancia entre ojos como parte del ancho"""
    s = bpy.context.scene; c = s.camera; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); hy = 18/c.data.lens; hx = hy*9/16; o = c.matrix_world.translation; niebla = [q for q in bpy.data.objects if q.data and getattr(q.data, 'materials', None) and q.data.materials and q.data.materials[0] and q.data.materials[0].name.startswith('fog')]; [setattr(q, 'hide_viewport', True) for q in niebla]; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); D = []
    for q in (-.5, .5):
        d = (c.matrix_world.to_3x3()@Vector(((u+q*sep)*2*hx-hx, hy-v*2*hy, -1))).normalized(); ok, p, *_ = s.ray_cast(dg, o, d); D.append((d, (p-o).length if ok else 9e9))
    t = min(x for _, x in D)-.02
    for q, (d, _) in zip((-1, 1), D): bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=o+d*t); w = bpy.context.object; w.scale = (1.5, 1, .62); w.data.materials.append(glow('ojo', col, k))
    [setattr(q, 'hide_viewport', False) for q in niebla]
def rotas(L, mt):
    """piedras con filo; L = [(x, y, z, tamaño)]; devuelve los objetos"""
    B_ = []; rr = random.Random(3)
    for k in range(6):
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=1, location=(0, 0, -900)); o = bpy.context.object; P_ = [Vector((rr.gauss(0, 1), rr.gauss(0, 1), rr.gauss(0, 1))).normalized() for _ in range(9)]
        for v in o.data.vertices:
            c = v.co.normalized(); d = min([(.52+.3*((i*7+k) % 5)/5)/max(.12, c.dot(n)) for i, n in enumerate(P_)]+[1.15]); v.co = c*(d+.05*fbm(c.x*5+k, c.y*5, c.z*5))
        o.data.materials.append(mt); B_.append(o.data); bpy.data.objects.remove(o)
    O = []
    for x, y, z, t in L: q = bpy.data.objects.new('rota', B_[rr.randrange(6)]); bpy.context.collection.objects.link(q); q.location = (x, y, z); q.scale = (t, t*rr.uniform(.6, 1), t*rr.uniform(.5, .9)); q.rotation_euler = [rr.uniform(0, 6) for _ in range(3)]; O.append(q)
    return O
def cuerpo_abajo(x, y, z, g, mt):
    R_ = [[(-.012+.215*(1+.05*math.sin(9*t+q*2)+.03*math.sin(17*t))*math.cos(t), .325*(1+.04*math.sin(9*t+q*2))*math.sin(t), .84-.84*q) for t in [6.283*k/90 for k in range(90)]] for q in [i/12 for i in range(13)]]; v, f = loft(R_); o = mesh('abajo', v, f, mt); return pone([o], x, y, z, g, 1)
def alas_luz(x, y, z, e=.36, sube=.30):
    pl = pbr('pluma', (.72, .72, .74), .7, 0, .25, 14, .12, .3, .4)
    for q in (1, -1): an = set(bpy.data.objects); bestias.ala_pluma(pl, 0); O = [w for w in bpy.data.objects if w not in an]; p = pone(O, x+.08*q, y, z, 0, e); p.scale = (e*q, e, e); p.rotation_euler = (0, -sube*q, -.12*q)
def cima_fz(X, Y):
    d = np.hypot(X, Y*.8); c = .10*(nfbm(X*.9+4, Y*.9, 8, 5)-.5)*np.clip(d-.35, 0, 1)*3; k = np.clip(Y-1.6, 0, None)**1.25*1.1+np.clip(abs(X)-2.2, 0, None)**1.2*.5; L = np.clip((Y-60)/200, 0, 1); return np.maximum(c-k*(.7+.7*nfbm(X*.5, Y*.5, 7, 9)), -95+150*L*(nfbm(X*.0045+3, Y*.0045, 9, 20, ridge=True)-.25))
def cima(cam=-6.2, n=60, sin=.6): rk = roca('r'); suelo(cima_fz, rk, 1.2, 4200, 800, 640, -46, 46, 0, cam); piedras(cima_fz, rk, n, -3.2, 3.2, -4.6, 1.4, .03, .36, 3, lambda x, y, q: math.hypot(x, y) < sin+q)
def bruma(k=.0004, col=(1, .80, .60)): fog((3000, 5000, 330), (0, 2400, -60), k, col, .75, .002, False)
def desierto(fz=None, sem=3, cam=-8.5, n=60, col=ARENA, amp=.5, k=.12, r1=300): a = roca('r', **col); fz = fz or duna(amp, k, sem); suelo(fz, a, .5, r1, 760, 600, -50, 50, 0, cam); n and piedras(fz, a, n, -4, 4, cam+1.6, 3, .03, .28, sem, lambda x, y, q: math.hypot(x, y) < 1.4); return fz
def llama(x, y, z, e=1, w=60):
    for k, (r, h, c, i) in enumerate(((.050, .17, (1, .22, .03), 12), (.034, .12, (1, .50, .12), 40), (.018, .07, (1, .82, .5), 90))): o = cyl([(x, y, z), (x+.006*e, y, z+h*.35*e), (x-.004*e, y, z+h*.75*e), (x+.004*e, y, z+h*1.15*e)], [r*.6*e, r*e, r*.5*e, .001], 14); o.data.polygons.foreach_set('use_smooth', [True]*len(o.data.polygons)); o.data.materials.append(luz_suave(f'll{k}', c, i*.30))
    punto((x, y-.02, z+.14*e), w, (1, .55, .20), .05*e)
def casas(n, x0, x1, y0, y1, sem=2, luz=.3, z=lambda x, y: 0., esc=1., libre=None, col=(.50, .40, .29)):
    """pueblo de piedra: casas de azotea con pretil, puertas y ventanas; algunas con luz adentro"""
    r = np.random.default_rng(sem); m = roca('cal', tuple(c*.62 for c in col), col, col, 3); on = glow('vent', (1, .52, .17), 9); off = pbr('hueco', (.012, .010, .010), .9)
    U_ = {}
    def cj(c, s, g, mt, bv=.03):
        if mt.name not in U_: bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, -900)); q = bpy.context.object; q.data.materials.append(mt); U_[mt.name] = q.data; bpy.data.objects.remove(q)
        o = bpy.data.objects.new('cj', U_[mt.name]); bpy.context.collection.objects.link(o); o.location = c; o.scale = s; o.rotation_euler = (0, 0, g)
        if bv and n < 60: o.modifiers.new('b', 'BEVEL').width = bv
        return o
    P_ = []
    for i in range(n*6):
        if len(P_) >= n: break
        x, y = r.uniform(x0, x1), r.uniform(y0, y1); w, d, h = r.uniform(2.6, 5)*esc, r.uniform(2.6, 5)*esc, r.uniform(2.6, 5.6)*esc
        if any(abs(x-a) < (w+c)*.46 and abs(y-b) < (d+e)*.46 for a, b, c, e in P_) or (libre and libre(x, y, max(w, d))): continue
        P_.append((x, y, w, d)); g = r.uniform(-.10, .10); zz = float(z(x, y)); cj((x, y, zz+h/2-.5), (w, d, h+1), g, m); R3 = lambda u, v: (x+u*math.cos(g)-v*math.sin(g), y+u*math.sin(g)+v*math.cos(g))
        for u, v, a, b in ((0, d/2-.1, w, .2), (0, -d/2+.1, w, .2), (w/2-.1, 0, .2, d), (-w/2+.1, 0, .2, d)): q = R3(u, v); cj((*q, zz+h+.18*esc), (a+.06, b+.06, .42*esc), g, m)
        if r.random() < .35: q = R3(r.uniform(-w, w)*.2, r.uniform(-d, d)*.2); cj((*q, zz+h+.6*esc), (w*.45, d*.45, 1.3*esc), g, m)
        for s, L, ax in ((-1, w, 0), (-1, d, 1), (1, d, 1)):
            for q_ in np.arange(-L/2+.8*esc, L/2-.5*esc, 1.25*esc):
                if r.random() < .45: continue
                zv = zz+r.choice([1.5, h-1.1*esc]); q = R3(q_, s*d/2-.02*s) if ax == 0 else R3(s*w/2-.02*s, q_); cj((*q, zv), ((.42*esc, .14, .62*esc) if ax == 0 else (.14, .42*esc, .62*esc)), g, on if r.random() < luz else off, 0)
    return P_
def flecos(n, box, col, k=30, r=.006, sem=4):               # brasas / polvo iluminado cerca del lente
    q = np.random.default_rng(sem); m = glow('fl', col, k)
    for i in range(n): bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=r*q.uniform(.5, 1.8), location=[q.uniform(a, b) for a, b in box]); bpy.context.object.data.materials.append(m)
def agua(fz, x0, x1, y0, y1, n=700, col=(.010, .030, .045)):
    m = pbr('agua', col, .07, 0, 0, 3, .3, .8); X, Y = np.meshgrid(np.linspace(x0, x1, n), np.linspace(y0, y1, n)); return malla('agua', X, Y, fz(X, Y), m)
def mano_real(x, y, z, d=38, e=1, **k):
    O = cerca.mano(piel(), d, 0, 0, **k); O[0].data.materials.clear(); O[0].data.materials.append(piel('pm', (.30, .17, .11))); mg = tela('mg', (.26, .20, .14), 1.2); O[1].data.materials.append(mg); return pone(O, x, y, z, 0, e)
def dale(O, mt): [(q.data.materials.clear(), q.data.materials.append(mt)) for q in O]; return O

# ==================== ZK62 · MOISÉS ====================
def m_garra():      # 1 detalle: una mano oscura casi roza la sábana
    inicio(); fondo((.012, .018, .035)); desierto(None, 3, -4, 20); difunto(0, 0, 0, 12); O = cerca.mano(cuero(), 214, 0, 0, .22, 1.25, esp=-1); O[0].data.materials.append(cuero_ala()); O[1].data.materials.append(tela('n', (.03, .02, .018), 2)); pone(O, .20, -.16, 1.27, 10, 1.55); spot((1.8, 2.8, 2.4), (0, 0, 1), 900, (1, .16, .05), 45, 1, .3); spot((-2, -.8, 3.2), (-.2, 0, .9), 210, (.7, .82, 1), 40, 1, .3); fog((12, 12, 5), (0, 2, 2.4), .03, (1, .8, .75), .4, .8); camera((-.75, -2.1, 1.35), (.0, 0, 1.08), 48, 2.15, 1.6); return .4
def cuero(): from real_gente import cuero as c; return c()
def m_mar():        # 2 contrapicado: dos paredes de agua
    inicio(); s = roca('fondo', (.07, .06, .05), (.20, .17, .14), (.24, .20, .15)); suelo(duna(.25, .3, 8), s, .5, 200, 700, 560, -50, 50, 0, -6); piedras(duna(.25, .3, 8), s, 90, -2.6, 2.6, -4.6, 8, .03, .3, 5, lambda x, y, q: abs(x) < .8 and y > -1)
    m = pbr('agua', (.012, .055, .075), .10, 0, 0, 3, .4, .9); m.node_tree.nodes['Principled BSDF'].inputs['Transmission Weight'].default_value = .35; y = np.linspace(-6, 70, 620); z = np.linspace(0, 1, 420); Y, Z = np.meshgrid(y, z); esp = pbr('espuma', (.80, .86, .90), .9)
    for q in (-1, 1): n = nfbm(Y*.32+9*q, Z*5, 7, 21+q, ridge=True); X = q*(2.7+.9*n-1.3*Z**5+.10*np.sin(Z*34+Y*1.3+4*n)); malla('mar', X, Y, Z*(9.5+2.0*nfbm(Y*.25, Y*0+3*q, 5, 7)), m); X2 = q*(1.7+.9*n); zt = 9.5+2.0*nfbm(Y*.25, Y*0+3*q, 5, 7); [piedras(lambda a, b: np.full_like(a, 9.0), esp, 0, 0, 1, 0, 1)]
    trae('profeta', 0, 0, 0, 90); spot((0, 34, 11), (0, 0, 1.5), 60000, (.80, .90, 1), 70, 1, 2); spot((-1, -5, 6), (0, 1, 1), 160, (1, .8, .6), 60, 1, .5); fondo((.10, .17, .26), .8); fog((14, 80, 14), (0, 30, 6.5), .020, (.85, .94, 1), .5, .2); camera((-.35, -4.9, .55), (0, 2, 2.6), 30, 5.0, 2.4); return .2
def m_general():    # 3 general: diminuto en la cima inmensa
    inicio(); a = roca('r', nieve=.62)
    def fz(X, Y): h = 46*np.exp(-((X-2)/20)**2-np.where(Y < 60, ((Y-60)/9)**2, ((Y-60)/22)**2)); return h*(1+.9*(nfbm(X*.07, Y*.07, 9, 4, ridge=True)-.35)*(1-np.exp(-((X-2)**2+(Y-60)**2)/60)))+90*np.clip((Y-160)/300, 0, 1)*nfbm(X*.006, Y*.006, 8, 9, ridge=True)-1.5
    suelo(fz, a, 1.5, 2500, 1000, 760, -44, 44, 0, 0); yy = np.linspace(44, 74, 120); xx = np.linspace(-8, 12, 80); X, Y = np.meshgrid(xx, yy); Z = fz(X, Y); x, y = 2., 60.; z = float(fz(np.array([[x]]), np.array([[y]]))[0, 0])+.2; trae('profeta', x, y, z-.25, 70, 2.6); T_ = V((x, y, z+2.2))-V((0, 0, 3.2)); D_ = V((0, 0, 3.2))+T_*6.2; disco(17, tuple(D_), (1, .46, .17), 7); cielo(4, -3, .09, 3, 1, 1.4); fog((900, 1600, 160), (0, 700, 40), .0011, (1, .74, .50), .7, .01, False); camera((0, 0, 3.2), (x-.4, y, z-.8), 88, y, 5); return -.1
def m_prometida():  # 4 sobre el hombro: el valle dorado con el río
    inicio(); rk = roca('v', (.045, .060, .022), (.30, .25, .11), (.17, .20, .065), -.05)
    rio = lambda X, Y: abs(X-60-120*np.sin(Y*.0042)-50*np.sin(Y*.011+1))
    def fz(X, Y): L = np.clip((abs(X)-240)/900, 0, 1)+np.clip((Y-1900)/1500, 0, 1); b = -150+330*L*nfbm(X*.0032+3, Y*.0032, 9, 20, ridge=True)+16*nfbm(X*.012, Y*.012, 7, 5); b = b-26*np.exp(-(rio(X, Y)/38)**2); return np.where(Y < 5, -.02-np.clip(Y, 0, 9)**1.4*.5+.05*nfbm(X*2, Y*2, 6, 3), np.maximum(b, -170+0*X))
    suelo(fz, rk, 1.0, 5200, 1000, 800, -44, 44, 0, -3); agua(lambda X, Y: -147.5+0*X, -900, 900, 60, 4000, 60, (.05, .06, .06)); trae('profeta', .34, 0, 0, 100); cielo(7, -4, .10, 3, 1, 1.5); fog((4000, 5000, 300), (0, 2500, -40), .00018, (1, .82, .55), .75, .002, False); camera((-.12, -1.75, 1.82), (-.02, 30, -1.8), 34, 34, 2.2); return -.75
def m_mano():       # 5 detalle: la mano que casi toca
    inicio(); cima(-6.2, 0); cielo(4.5, -2, .10, 3, 1, 1.6); bruma(.0004); mano_real(-.02, 0, 1.60, 40, .82, curva=.14, abre=1.1); camera((-.12, -1.0, 1.60), (-.03, 0, 1.70), 52, 1.0, 1.8); disco(26, (-26, 560, 62), (1, .60, .28), 10); return -.3
def m_habla():      # 6 el cielo le habla
    inicio(); fondo((.020, .022, .040)); cima(-6.2, 50); trae('profeta', 0, 0, 0, 90); spot((.5, 5, 22), (0, 0, 0), 62000, (1, .90, .72), 13, .6, .2); fog((60, 60, 40), (0, 14, 18), .022, (.9, .93, 1), .45, .10); spot((-5, -4, 4), (0, 0, 1), 60, FRIO, 50, 1, .5); camera((-.9, -5.6, .42), (.1, .4, 3.1), 27, 5.8, 2.4); return .3
def m_rodillas():   # 7 cae de rodillas
    inicio(); cima(-6.2, 60); trae('profeta_rod', 0, 0, -.03, 62); cielo(1.2, -9, .06, 4, .8, 1.8); bruma(.0005, (1, .62, .40)); camera((-.7, -4.3, .62), (.08, .4, .92), 44, 4.4, 2.0); return .15
def m_nadie():      # 8 nadie vino
    inicio(); fondo((.010, .018, .042)); desierto(None, 9, -14, 70, amp=1.4, k=.07, r1=900); trae('yace_suelo', 1.2, 2, .12, 14, 1.15); disco(6.5, (-26, 240, 66), (.80, .88, 1), 6); spot((-26, 60, 34), (1, 2, 0), 60000, (.66, .78, 1), 30, 1, 2); spot((-5, 8, 7), (1.2, 2, .2), 1500, FRIO, 26, 1, .5); fog((160, 200, 14), (0, 60, 6), .006, FRIO, .4, .05); camera((.1, -5.2, 1.15), (.1, 6, 3.3), 30, 7.4, 3); return .7
def m_vacio():      # 10 desierto infinito desde el aire
    inicio(); fz = lambda X, Y: 9*nfbm(X*.018+.35*nfbm(X*.02, Y*.02, 4, 2), Y*.030, 3, 14, ridge=True)**1.6+.016*np.sin(X*2.2+9*nfbm(X*.06, Y*.06, 4, 3)*3); suelo(fz, roca('r', (.26, .20, .15), (.44, .35, .26), (.52, .41, .30), -1), 6, 2600, 1000, 800, -48, 48, 0, -20); fondo((.016, .024, .046)); spot((-300, 260, 120), (0, 60, 0), 4.2e6, (1, .86, .68), 60, 1, 6); disco(20, (120, 1500, 330), (.8, .88, 1), 6); fog((4200, 4200, 700), (0, 1900, 200), .00055, (.55, .68, 1), .35, .01, False); camera((0, -20, 34), (6, 150, 0), 32, 90, 8); return .5
def m_ojos():       # 11 abre los ojos
    inicio(); fondo((.012, .002, .001)); trae('diablo', 0, 0, 0, -74, 1.0); spot((.7, 1.6, 2.6), (0, 0, 1.6), 260, ROJO, 60, 1, .3); spot((-1.6, .5, 2.2), (0, 0, 1.4), 420, (1, .22, .06), 60, 1, .3); fog((8, 8, 5), (0, 2, 1.8), .05, (1, .5, .4), .4, .8); camera((-.10, -1.15, 1.50), (.0, 0, 1.64), 50, 1.05, 1.8); ojos_en(.55, .47, .19, .0085); return .35
def busca(nm):
    bpy.context.view_layer.update(); Q = [q for q in bpy.data.objects if q.type == 'MESH' and q.name.startswith(nm)]; c = np.array([(q.matrix_world@v.co)[:] for q in Q[:1] for v in q.data.vertices]); t = c[:, 2].max(); h = c[(c[:, 2] > t-.62) & (c[:, 2] < t)]; return (float(np.median(h[h[:, 2] > t-.45, 0])), float(np.median(h[h[:, 2] > t-.45, 1])), t)
def m_vuelo():      # 12 baja volando
    inicio(); fondo((.028, .0035, .002)); desierto(None, 5, -8, 50, dict(c1=(.10, .06, .05), c2=(.24, .15, .11), arena=(.26, .16, .11))); r, O = trae('diablo_vuela', .2, 1.5, 2.9, -78, 1.5); r.rotation_euler = (math.radians(16), math.radians(12), math.radians(-78)); disco(8, (3, 60, 15), (1, .17, .04), 7); spot((1, 11, 9), (0, 0, 2), 9000, (1, .10, .02), 80, 1, 2); spot((-3, -5, 1), (0, 1.5, 4), 160, (1, .5, .4), 50, 1, .5); fog((60, 44, 18), (0, 8, 8.5), .013, (1, .45, .35), .3, .2); flecos(60, ((-3, 3), (-5, 3), (.2, 6)), (1, .25, .05), 40, .010); camera((-.5, -6.2, .4), (.1, 1.5, 4.3), 26, 7.8, 2.8); return .1
def m_jefe():       # 14 el jefe de los ángeles
    inicio(); fondo((.010, .016, .034)); trae('miguel2', 0, 0, 0, -84, 1.0); alas_luz(0, .55, 1.0, .34, .12); x, y, z = busca('cuerpo'); trae_luz(x, y-.07, z-.13, .075, (.88, .93, 1), 14); punto((x, y-.5, z-.1), 40, FRIO, .2); suelo(duna(.3, .2, 3), roca('r', **ARENA), .5, 60, 500, 400, -50, 50, 0, -5); spot((0, 5, 7), (0, 0, 1.2), 7000, (.76, .87, 1), 50, 1, .6); fog((30, 26, 14), (0, 6, 6.5), .024, (.85, .92, 1), .4, .3); flecos(50, ((-2, 2), (-3, 1), (.3, 4)), (.8, .9, 1), 22, .006); camera((-.25, -4.3, .30), (0, .2, 1.85), 31, 4.3, 2.2); return .25
def m_filo():       # 15 el filo y los ojos detrás
    inicio(); fondo((.012, .006, .010)); ac = pbr('acero', (.62, .63, .66), .16, 1, .08, 30, .2); p = pone(bestias.espada_o(ac), .02, 0, .75, 20, .62); p.rotation_euler = (0, math.radians(200), math.radians(20)); p.location = (.10, 0, 2.05); trae('diablo', -.35, 3.0, 0, -80, 1.15); x, y, z = busca('cuerpo'); ojos(x, y-.17, z-.345*1.15, .078, .011); spot((1.6, 1.5, 2.5), (0, 0, 1.4), 180, (.7, .85, 1), 40, 1, .3); spot((-2, 5, 3), (-.3, 3, 1.5), 1600, ROJO, 60, 1, .4); fog((9, 12, 5), (0, 4, 2.4), .035, (1, .8, .8), .4, .7); camera((-.12, -1.45, 1.42), (.02, .3, 1.52), 48, 1.45, 1.5); return .4
def m_cara():       # 17 Miguel va a hablar
    inicio(); fondo((.010, .016, .036)); trae('miguel2', 0, 0, 0, -62, 1.0); x, y, z = busca('cuerpo'); trae_luz(x+.035, y-.055, z-.13, .064, (.90, .95, 1), 4); alas_luz(-.1, .9, .9, .33, .15); spot((1.8, 2.5, 3), (0, 0, 1.6), 900, FRIO, 50, 1, .4); punto((.35, -.6, 1.55), 9, FRIO, .15); fog((9, 9, 5), (0, 2.5, 2.4), .04, (.86, .93, 1), .4, .8); camera((-.22, -1.35, 1.46), (.03, 0, 1.58), 48, 1.3, 1.8); return .3
def m_golpe():      # 18 cuatro palabras y sale despedido
    inicio(); fondo((.012, .012, .024)); desierto(None, 6, -9, 70); difunto(0, .2, 0, -2); trae('miguel2', 1.35, .9, 0, -150, 1.3); alas_luz(1.4, 1.35, 1.15, .36, .28); trae_luz(1.22, .80, 2.05, .11, (.88, .94, 1), 60); trae('diablo', -1.28, -.15, .0, -22, 1.22)
    disco(.16, (.15, .5, 1.55), (.85, .93, 1), 200).data.materials[0] = luz_suave('est', (.85, .93, 1), 120); punto((.4, .3, 1.6), 600, (.78, .89, 1), .25); spot((-5, 3, 4), (-1.0, -.9, 1.8), 5200, ROJO, 50, 1, .5)
    rr = random.Random(5); rotas([(.2-rr.random()**.7*4.2, rr.uniform(-3.5, 2), .1+rr.random()*3.0, .010*(11**(rr.random()**2))) for i in range(190)], bpy.data.materials['r'])
    fog((40, 34, 14), (0, 6, 6.5), .012, (.85, .92, 1), .4, .5); camera((-.2, -8.0, .7), (-.2, .6, 1.9), 34, 8.2, 2.4); return .1
def m_solo():       # 19 el cuerpo solo; dos brasas se alejan
    inicio(); fondo((.004, .006, .014)); desierto(None, 8, -7, 40); difunto(0, 0, 0, 5); ojos(-.9, 16, 3.0, .34, .055, k=90); punto((-.9, 15.4, 3), 22, ROJO, .1); spot((.4, 1.2, 7), (0, 0, .7), 700, FRIO, 22, 1, .3); fog((40, 40, 12), (0, 12, 5.5), .035, (.8, .88, 1), .4, .25); camera((-.4, -5.6, 1.25), (0, 1, 1.5), 34, 5.6, 2.2); return .5
def pergamino(x, y, z, g=0, e=1, tilt=.0):
    m = bpy.data.materials.new('perg'); nt, n, l, p = nodo(m); c = n.new('ShaderNodeTexCoord').outputs['UV']; a = ruido(n, l, c, 7, 10, .7); base = rampa(n, l, a, (.3, (.30, .19, .095)), (.7, (.62, .46, .28))); w = n.new('ShaderNodeTexBrick'); mp_ = n.new('ShaderNodeMapping'); mp_.inputs['Scale'].default_value = (1, 1, 1); l.new(c, mp_.inputs[0]); q = n.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = 1; q.inputs['Detail'].default_value = 3; s = n.new('ShaderNodeMapping'); s.inputs['Scale'].default_value = (120, 34, 1); l.new(c, s.inputs[0]); l.new(s.outputs[0], q.inputs[0]); v = n.new('ShaderNodeTexWave'); v.bands_direction = 'Y'; v.inputs['Scale'].default_value = 5.2; l.new(c, v.inputs[0]); mu = n.new('ShaderNodeMath'); mu.operation = 'MULTIPLY'; l.new(rampa(n, l, q.outputs[0], (.47, (0, 0, 0)), (.53, (1, 1, 1))), mu.inputs[0]); l.new(rampa(n, l, v.outputs[1], (.50, (0, 0, 0)), (.60, (1, 1, 1))), mu.inputs[1]); sp = n.new('ShaderNodeSeparateXYZ'); l.new(c, sp.inputs[0]); mg = n.new('ShaderNodeMath'); mg.operation = 'MULTIPLY'; l.new(mu.outputs[0], mg.inputs[0]); l.new(rampa(n, l, sp.outputs[0], (.0, (0, 0, 0)), (.09, (0, 0, 0)), (.11, (1, 1, 1)), (.89, (1, 1, 1)), (.91, (0, 0, 0))), mg.inputs[1]); mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'; l.new(mg.outputs[0], mx.inputs[0]); l.new(base, mx.inputs[6]); mx.inputs[7].default_value = (.045, .022, .012, 1); l.new(mx.outputs[2], p.inputs['Base Color']); p.inputs['Roughness'].default_value = .75; p.inputs['Subsurface Weight'].default_value = .1; l.new(bump(n, l, a, .02, .6), p.inputs['Normal'])
    nx, ny = 90, 130; V_ = []
    for j in range(ny):
        v_ = j/(ny-1)
        for i in range(nx): u = i/(nx-1)-.5; V_.append((u*.62, (v_-.5)*.92, .012+.020*fbm(u*3, v_*4, 1)+.05*abs(v_-.5)**3*4+.012*math.cos(u*6)))
    o = mesh('perg', V_, [(j*nx+i, j*nx+i+1, (j+1)*nx+i+1, (j+1)*nx+i) for j in range(ny-1) for i in range(nx-1)], m); u_ = o.data.uv_layers.new(name='u'); d = []; [d.extend(((k.vertex_index % nx)/(nx-1), (k.vertex_index//nx)/(ny-1))) for k in o.data.loops]; u_.data.foreach_set('uv', d); O = [o]; md = madera()
    for s in (-1, 1):
        R_ = [[(-.31+.62*k/20, s*.485+(.012+.0024*t)*math.cos(t), .055+(.012+.0024*t)*math.sin(t)) for k in range(21)] for t in [i*.33 for i in range(58)]]; o = mesh('enr', [p_ for r_ in R_ for p_ in r_], [(a*21+b, a*21+b+1, (a+1)*21+b+1, (a+1)*21+b) for a in range(57) for b in range(20)], m); O.append(o)
        o = cyl([(-.44, s*.485, .055), (-.40, s*.485, .055), (-.35, s*.485, .055), (.35, s*.485, .055), (.40, s*.485, .055), (.44, s*.485, .055)], [.010, .026, .013, .013, .026, .010], 16); o.data.materials.append(md); O.append(o)
    return pone(O, x, y, z, g, e)
def mesa(z=0, mt=None): return losa(0, 0, z-.3, 3, mt or roca('mesa', (.09, .065, .045), (.26, .20, .14), (.26, .20, .14), 2), (3.4, 2.6, .3))
def m_rollo():      # 20 el rollo calla
    inicio(); fondo((.004, .004, .006)); mesa(); pergamino(0, 0, .0, 14); llama(.46, .34, .16, .8, 7); o = cyl([(.46, .34, -.01), (.46, .34, .03), (.46, .34, .16)], [.05, .032, .028], 24); o.data.materials.append(pbr('cera', (.62, .52, .36), .5)); spot((-1.5, 1, 1.2), (0, 0, 0), 14, FRIO, 50, 1, .3); fog((4, 4, 2), (0, 0, 1), .06, CAL, .3, 1); camera((-.22, -.92, .52), (.03, .02, .02), 45, 1.0, 1.8); return .7
def m_tiempo():     # 21 más de mil años: el sol cruza y todo se vuelve ruina
    inicio(); fz = desierto(None, 12, -10, 60, amp=.9, k=.09, r1=900); a = roca('col', (.30, .23, .16), (.58, .47, .34), (.55, .44, .31), 2)
    for x, y, h, t in ((-2.7, 2, 4.6, 0), (-2.9, 8, 6.2, .02), (2.5, 4, 2.1, -.03), (2.9, 11, 6.0, 0), (.9, -1.0, .5, 1.45)): o = dale(cerca.columna(a), a)[0]; o.data.transform(__import__('mathutils').Matrix.Diagonal((.75, .75, h/5.5, 1))); [setattr(v, 'co', v.co*(1+.05*fbm(v.co.x*4, v.co.y*4, v.co.z*2))) for v in o.data.vertices]; o.location = (x, y, .1); o.rotation_euler = (t, t*.6, 0)
    for k in range(9): t = k/8; disco(3.0, (-44+88*t, 150, 22+58*math.sin(math.pi*t)), (1, .55, .24), 2.2+9*(k == 6))
    cielo(2.5, 60, .035, 3, .5, 1.4); fog((200, 260, 20), (0, 90, 9), .006, (1, .80, .58), .6, .04); camera((-.5, -9.5, 1.1), (.1, 4, 4.6), 26, 12, 3.5); return -.1
def m_ciudad():     # 22 la ciudad ya existe
    inicio(); z = lambda x, y: -3+.10*max(0, y)+1.2*math.sin(x*.06+1); casas(150, -46, 46, 4, 100, 5, .34, z, 1.15); suelo(lambda X, Y: -3.2+.10*np.clip(Y, 0, None)+1.2*np.sin(X*.06+1), roca('r', nieve=.3), 2, 900, 400, 400, -55, 55, 0, -6); cielo(5, -8, .17, 3, .9, 1.6); fog((300, 400, 40), (0, 170, 16), .0032, (1, .72, .48), .6, .02, False); camera((0, -10, 13.5), (0, 36, 2.6), 33, 34, 4); return .35
def m_sube():       # 23 Jesús sube, de espaldas
    inicio(); a = roca('r'); fz = lambda X, Y: .40*np.clip(Y+4, 0, 24)+(.34+.03*abs(X))*(nfbm(X*.6+2, Y*.6, 9, 5, ridge=True)-.4)*np.clip(abs(X)*.7, .12, 2.4); suelo(fz, a, .7, 400, 900, 700, -50, 50, 0, -6); piedras(fz, a, 120, -5, 5, -4.4, 12, .03, .5, 6, lambda x, y, q: abs(x) < .5+q); h = float(fz(np.zeros((1, 1)), np.zeros((1, 1)))[0, 0]); trae('jesus_anda', 0, 0, h-.03, 90); punto((0, .7, h+1.5), 260, CAL, .3); punto((-.4, -.9, h+1.9), 26, CAL, .2); cielo(9, -6, .06, 3, 1, 1.6); fog((200, 300, 60), (0, 120, 25), .0035, (1, .84, .62), .7, .02, False); camera((-.5, -5.0, .75), (.05, 1, h+1.45), 34, 5.2, 2.2); return -.35
def m_sol():        # 24 su cara se enciende como el sol
    inicio(); fondo((.05, .028, .014)); trae('jesus', 0, 0, 0, -66, 1.0); x, y, z = busca('cuerpo'); trae_luz(x+.03, y-.05, z-.13, .072, (1, .90, .70), 7); punto((x+.1, y-.45, z-.1), 34, (1, .80, .50), .12); spot((.4, 2.6, 2.4), (0, 0, 1.6), 1700, (1, .74, .42), 70, 1, .3); fog((9, 9, 5), (0, 2.5, 2.4), .045, (1, .86, .66), .5, .5); flecos(70, ((-.8, .8), (-1, .8), (1.0, 2.2)), (1, .82, .5), 30, .0035); camera((-.20, -1.42, 1.44), (.02, 0, 1.57), 46, 1.36, 1.8); return .1
def m_tres():       # 25 aparecen dos
    inicio(); cima(-7.2, 50, 1.7); trae('jesus_abre', 0, .3, .05, -90, 1.12); x, y, z = busca('cuerpo'); trae_luz(x, y-.07, z-.15, .10, (1, .91, .74), 50); punto((x, y-.7, z-.1), 120, CAL, .3); punto((0, 1.1, 1.8), 420, CAL, .4); trae('profeta', -1.55, .1, 0, -40, 1.0); trae('mira', 1.55, .1, 0, -140, 1.0); cielo(1.0, -5, .05, 4, .7, 1.6); bruma(.0006, (1, .66, .42)); fog((16, 12, 7), (0, 2, 3.4), .018, (1, .84, .6), .4, .6); camera((-.4, -6.6, .8), (0, .5, 1.55), 36, 6.8, 2.4); return .05
def m_esel():       # 26 uno es Moisés
    inicio(); cima(-6.2, 0); trae('profeta', 0, 0, 0, -28); cielo(5, -24, .09, 3, .8, 1.6); bruma(.0005); punto((.9, -.7, 1.7), 26, (1, .82, .56), .12); spot((1.7, .7, 2.4), (0, 0, 1.6), 240, (1, .82, .54), 50, 1, .2); camera((-.35, -1.35, 1.52), (.06, 0, 1.56), 46, 1.35, 1.8); return -.2
def m_hablan():     # 27 de pie, hablando con Él
    inicio(); cima(-6.2, 40, 1.4); trae('profeta', -.62, 0, 0, 4); trae('jesus', .62, 0, .02, 178, 1.06); O = [q for q in bpy.data.objects if q.type == 'MESH' and q.name.startswith('cuerpo')]; b = O[-1]; bpy.context.view_layer.update(); c = np.array([(b.matrix_world@v.co)[:] for v in b.data.vertices]); t = c[:, 2].max(); h = c[c[:, 2] > t-.2].mean(0); trae_luz(h[0]-.05, h[1], t-.13, .085, (1, .91, .74), 50); punto((h[0]-.45, -.15, t-.15), 60, CAL, .2); cielo(4, -3, .09, 3, 1, 1.6); bruma(.0005); camera((.1, -4.9, .9), (0, .3, 1.42), 40, 5, 2.0); return -.25
def pasto(n, x0, x1, y0, y1, fz, h=(.05, .16), sem=3):
    r = np.random.default_rng(sem); m = pbr('pasto', (.24, .33, .09), .6, 0, 0, 3, .5, .3); t = m.node_tree.nodes['Principled BSDF']; t.inputs['Subsurface Weight'].default_value = .15; x, y = r.uniform(x0, x1, n), r.uniform(y0, y1, n); z = fz(x[None], y[None])[0]; H = r.uniform(*h, n); a = r.uniform(0, 6.28, n); b = r.normal(0, .5, n); V_ = []; F = []
    for i in range(n):
        c, s = math.cos(a[i]), math.sin(a[i]); w = .0028; k = len(V_)
        for u in (0, .35, .7): d = b[i]*H[i]*u*u; V_ += [(x[i]-w*(1-u)*c+d*s, y[i]-w*(1-u)*s-d*c, z[i]+H[i]*u), (x[i]+w*(1-u)*c+d*s, y[i]+w*(1-u)*s-d*c, z[i]+H[i]*u)]
        d = b[i]*H[i]; V_.append((x[i]+d*s, y[i]-d*c, z[i]+H[i])); F += [(k, k+1, k+3, k+2), (k+2, k+3, k+5, k+4), (k+4, k+5, k+6)]
    return mesh('pasto', V_, F, m, False)
def m_pies():       # 28 pisa la tierra que nunca pudo pisar
    inicio(); fz = duna(.10, .4, 3); suelo(fz, roca('t', (.07, .045, .028), (.17, .115, .07), (.16, .11, .065)), .3, 400, 700, 600, -50, 50, 0, -2.2); pasto(26000, -1.9, 1.9, -1.0, 4.5, fz, (.02, .060)); pasto(9000, -8, 8, 4, 16, fz, (.10, .28), 5); trae('pisa', 0, 0, .035, 30); spot((-2.4, 2.2, 1.0), (0, 0, .1), 260, (1, .76, .44), 60, 1, .2); spot((-1.2, -2.6, 1.2), (0, 0, .1), 46, (1, .86, .66), 50, 1, .4); cielo(6, -8, .08, 3, 1, 1.6); fog((60, 80, 8), (0, 36, 3), .010, (1, .84, .58), .7, .1); camera((-.42, -1.45, .16), (.03, 0, .26), 38, 1.45, 1.9); return .35
def m_acabado():    # 29 lo dieron por acabado
    inicio(); fondo((.008, .013, .030)); desierto(None, 7, -4, 20); difunto(0, 0, 0, 68); spot((-1.4, 3.2, 3.6), (0, 0, .8), 700, FRIO, 36, 1, .3); spot((2, -2, 2), (0, 0, .7), 18, FRIO, 50, 1, .5); fog((14, 16, 6), (0, 3, 2.9), .03, FRIO, .4, .7); camera((-.5, -2.9, 1.12), (.02, 0, .92), 42, 2.0, 1.8); return .5
def m_depie():      # 30 y él, de pie contra el sol
    inicio(); fz = duna(.5, .15, 4); suelo(fz, roca('t', (.09, .07, .04), (.24, .18, .10), (.24, .19, .10)), .5, 900, 700, 560, -50, 50, 0, -7); pasto(22000, -4, 4, -5.2, 5, fz, (.06, .24)); trae('profeta', 0, 0, 0, 90, 1.0); disco(52, (4, 330, 44), (1, .42, .13), 6); spot((3, 26, 7), (0, 0, 0), 16000, (1, .62, .28), 50, 1, .5); spot((-3, -7, 3), (0, 0, .8), 60, (1, .8, .6), 50, 1, .5); cielo(3.4, 60, .035, 4, .4, 1.6); fog((400, 460, 60), (0, 220, 28), .0024, (1, .66, .36), .6, .01, False); camera((-.3, -5.6, .32), (0, 1, 1.75), 34, 5.7, 2.4); return -.1

# ==================== ZK63 · LOS TRES DÍAS ====================
def j_sale():       # 2 y él, no: la luz se levanta del cuerpo
    inicio(); fondo((.002, .003, .006)); cueva(roca('r', (.10, .08, .065), (.26, .21, .17), (.22, .17, .13)), 3.4, 11, -6.5, None, True); difunto(0, 0, 0, -6); disco(.040, (-.1, -.05, 1.62), (1, .90, .70), 60).data.materials[0].name = 'faz'; punto((-.1, -.05, 1.62), 60, CAL, .06); r = np.random.default_rng(2); m = glow('fl', (1, .78, .42), 40)
    for i in range(110): u = r.random()**.7; bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1, radius=r.uniform(.002, .007), location=(-.1+r.normal(0, .06+.45*(1-u)), -.05+r.normal(0, .05+.22*(1-u)), 1.0+.62*u)); bpy.context.object.data.materials.append(m)
    fog((8, 13, 8), (0, 0, 3), .05, (1, .88, .7), .3, .6); camera((-.65, -2.6, 1.30), (0, 0, 1.22), 38, 2.65, 1.8); return .3
def j_amigos():     # 3 los amigos, escondidos
    inicio(); fondo((.010, .016, .034), .6); a = roca('pared', (.12, .085, .055), (.30, .22, .15), (.26, .19, .13), 3); [losa(*q[:3], 0, a, q[3]) for q in ((0, 3.2, -.2, (7, .4, 7)), (-3.1, 0, -.2, (.4, 7, 7)), (3.1, 0, -.2, (.4, 7, 7)), (0, 0, -.36, (8, 9, .4)))]
    for x, y, g, n in ((-1.15, .5, 0, 'rodillas'), (1.2, .55, 178, 'rodillas'), (-.55, 1.75, -40, 'rodillas'), (.75, 1.8, -130, 'sombra2'), (-1.9, 1.9, -35, 'sombra1'), (-1.35, -1.1, 55, 'rodillas')): trae(n, x, y, 0, g)
    spot((2.4, -2.2, 3.4), (0, .6, .4), 60, FRIO, 40, 1, .4); llama(.05, .55, .16, 1.2, 150); o = cyl([(.05, .55, .0), (.05, .55, .06), (.05, .55, .15)], [.09, .07, .03], 24); o.data.materials.append(pbr('barro', (.24, .12, .06), .7)); fog((6, 7, 4), (0, 0, 2), .035, (1, .8, .6), .3, .8); camera((-.5, -4.6, 1.25), (.05, .6, .95), 34, 4.9, 2.2); return .5
def sepulcro_real(x=0, y=0, z=0, piedra=None, e=1, a=None, luz=None):
    O = bestias.tumba(a); [dale([q], a) for q in (O[0], O[2])]; bpy.data.objects.remove(O[1]); w = O[0]; bpy.ops.mesh.primitive_cylinder_add(radius=.98, depth=3.6, location=(-.25, -.4, .98), rotation=(math.pi/2, 0, 0), vertices=80); c = bpy.context.object; b = w.modifiers.new('b', 'BOOLEAN'); b.object = c; b.operation = 'DIFFERENCE'; b.solver = 'EXACT'; c.hide_render = True
    if piedra is None: bpy.data.objects.remove(O[2]); L = [w, c]
    else: O[2].location.x += piedra; L = [w, c, O[2]]
    p = pone(L, x, y, z, 0, e)
    if luz: punto((x-.25*e, y+.7*e, z+1.1*e), luz, (1, .74, .42), .3*e)
    return p
def noche(k=1): fondo((.012*k, .022*k, .050*k))
def j_piedra():     # 4 la piedra rueda y sella
    inicio(); noche(); a = roca('r', (.13, .11, .095), (.33, .28, .23), (.33, .27, .21)); fz = desierto(duna(.3, .15, 12), 12, -7, 0, dict(c1=(.13, .11, .095), c2=(.33, .28, .23), arena=(.33, .27, .21))); sepulcro_real(0, 0, 0, -1.05, 1, a); spot((-9, -3, 9), (0, 0, 1), 5200, FRIO, 40, 1, .6); llama(2.05, -2.3, 1.35, 1.5, 90); o = cyl([(2.05, -2.3, 0), (2.05, -2.3, 1.38)], [.03, .045], 12); o.data.materials.append(madera()); fog((30, 26, 9), (0, 3, 4), .014, (.86, .9, 1), .4, .5); camera((-.9, -5.6, .75), (.05, 0, 1.45), 34, 4.6, 2.2); return .4
def j_guardia():    # 5 la guardia, sobre el hombro
    inicio(); noche(); a = roca('r', (.13, .11, .095), (.33, .28, .23), (.33, .27, .21)); desierto(duna(.3, .15, 12), 12, -7, 40, dict(c1=(.13, .11, .095), c2=(.33, .28, .23), arena=(.33, .27, .21))); sepulcro_real(.2, 2.6, 0, -1.05, 1, a); trae('guardia', -.85, -1.7, 0, 72, 1.0); trae('guardia', 1.95, .5, 0, -120, 1.0); spot((-8, 2, 8), (0, 1, 1), 5200, FRIO, 44, 1, .6); llama(1.15, .3, 1.5, 1.6, 110); o = cyl([(1.15, .3, 0), (1.15, .3, 1.52)], [.03, .045], 12); o.data.materials.append(madera()); fog((30, 26, 9), (0, 3, 4), .014, (.86, .9, 1), .4, .5); camera((-.30, -3.75, 1.42), (.18, 1, 1.42), 36, 4.6, 2.0); return .4
def j_cruz():       # 6 la cruz vacía al atardecer
    inicio(); a = roca('r', (.12, .07, .05), (.30, .19, .13), (.26, .16, .10)); fz = lambda X, Y: 2.6*np.exp(-((X/7)**2+((Y-3)/6)**2))+.9*(nfbm(X*.35, Y*.35, 9, 12, ridge=True)-.4)+.15*(nfbm(X*1.8, Y*1.8, 7, 13)-.5); suelo(fz, a, .7, 600, 900, 700, -50, 50, 0, -8); piedras(fz, a, 90, -5, 5, -6.5, 3, .04, .5, 9); z = float(fz(np.zeros((1, 1)), np.full((1, 1), 3.))[0, 0])-.15; pone(bestias.cruz(madera()), 0, 3, z, 14, 1.15); lino = tela('lino', (.55, .48, .38)); q = []
    for j in range(70):
        for i in range(40): u, v = i/39, j/69; q.append((-1.0+2.0*u, -.17-.05*math.sin(u*9)-.05*v, 2.9-.55*math.sin(math.pi*u)*1.1-v*.32*(1+.4*math.sin(u*14))-.02*math.sin(u*30)))
    o = mesh('lienzo', q, [(j*40+i, j*40+i+1, (j+1)*40+i+1, (j+1)*40+i) for j in range(69) for i in range(39)], lino); pone([o], 0, 3, z, 14, 1.15); disco(26, (12, 330, 48), (1, .22, .05), 7); fondo((.12, .022, .008)); spot((9, 34, 14), (0, 3, 4), 60000, (1, .26, .07), 60, 1, 3); fog((300, 400, 60), (0, 190, 28), .0028, (1, .5, .32), .5, .02); camera((-1.2, -6.4, .7), (.1, 3, 4.2), 32, 9.6, 3); return .1
def j_rollo():      # 7 Pedro lo escribió
    inicio(); fondo((.004, .004, .006)); mesa(); pergamino(0, .05, .0, -20); ti = cyl([(.30, -.02, 0), (.30, -.02, .035), (.30, -.02, .062), (.30, -.02, .075)], [.050, .054, .034, .038], 28); ti.data.polygons.foreach_set('use_smooth', [True]*len(ti.data.polygons)); ti.data.materials.append(pbr('barro', (.16, .08, .045), .45, 0, .2, 20)); fe = feather(pbr('pluma', (.62, .56, .46), .7, 0, .2, 30, .15, .3, .4), .085, .20); fe.location = (.30, -.02, .045); fe.scale = (.40, .40, .40); fe.rotation_euler = (math.radians(-14), math.radians(20), math.radians(35)); llama(-.42, .38, .17, .85, 8); o = cyl([(-.42, .38, -.01), (-.42, .38, .03), (-.42, .38, .17)], [.05, .032, .028], 24); o.data.materials.append(pbr('cera', (.62, .52, .36), .5)); fog((4, 4, 2), (0, 0, 1), .06, CAL, .3, 1); camera((.05, -.88, .60), (.0, .02, .03), 45, .98, 1.9); return .7
def j_grillete():   # 9 la mano encadenada
    inicio(); fondo((.002, .005, .006)); cueva(roca('r', (.07, .075, .075), (.19, .20, .20), (.16, .16, .15)), 3.2, 14, -5); O = cerca.grillete(None); h = pbr('hierro', (.16, .11, .08), .45, .85, .6, 40, .6); dale(O[:1], piel('pm', (.20, .16, .14))); dale(O[1:2], tela('mg', (.10, .085, .075), 1.8)); dale(O[2:], h); pone(O, 0, 0, 1.45, 0, 1.0); spot((.9, 1.2, 2.5), (0, 0, 1.5), 70, (.45, .95, .85), 50, 1, .15); spot((-1.2, -.4, 1.6), (0, 0, 1.5), 9, (1, .7, .45), 50, 1, .2); fog((6, 9, 5), (0, 2, 2.4), .05, (.7, 1, .93), .4, .8); camera((-.10, -.92, 1.38), (.02, 0, 1.46), 46, .92, 1.8); return .4
def j_espiritus():  # 10 espíritus, hasta donde alcanza la vista
    LEVE[0] = True
    inicio(); fondo((.001, .003, .004)); cueva(roca('r', (.05, .065, .065), (.16, .19, .19), (.13, .15, .14)), 7.5, 44, -9); r = np.random.default_rng(6); k = 0
    for f in range(8):
        for i in range(3+f): 
            x = (i-(2+f)/2)*1.35+r.uniform(-.2, .2)+.3*(f % 2); y = -1.2+f*2.4+r.uniform(-.3, .3); n = f'sombra{k % 3+1}'; k += 1; g = -90+r.uniform(-14, 14); e = r.uniform(.94, 1.08); r_, _ = trae(n, x, y, -.05, g, e); bpy.context.view_layer.update(); me = next(m for m in bpy.data.meshes if m.name.startswith(f'_k_{n}|cuerpo')); c = np.array([(r_.matrix_world@v.co)[:] for v in list(me.vertices)[::9]]); t = c[:, 2].max(); h = c[c[:, 2] > t-.2].mean(0); ojos(h[0], h[1]-.115*e, t-.125, .066, .0095, (.35, 1, .85), 70)
    spot((0, 24, 7.5), (0, 0, 0), 26000, (.32, .95, .82), 70, 1, 1); fog((16, 46, 14), (0, 13, 5), .020, (.65, 1, .92), .4, .3); camera((-.3, -5.4, 1.2), (0, 3, 1.75), 31, 4.6, 2.4); return .4
def j_arca():       # 11 los días de Noé
    inicio(); fondo((.012, .020, .034)); w = lambda X, Y: 2.6*(nfbm(X*.055+2, Y*.075, 3, 4)-.5)*2+1.1*(nfbm(X*.22, Y*.30, 5, 8, ridge=True)-.4)+.16*nfbm(X*1.4, Y*1.9, 5, 9, ridge=True); suelo(w, pbr('agua', (.010, .026, .034), .10, 0, .35, 5, .3, .8), 1, 500, 1000, 760, -50, 50, 0, -13); O = bestias.barca(madera()); dale(O, madera()); p = pone(O, .6, 9, .1, 24, 1.55); p.rotation_euler = (.05, -.10, math.radians(24)); gl = glow('rayo', (.72, .82, 1), 240); rr = random.Random(4); q = V((-7, 70, 60)); L = [q]
    while q.z > 2: q = q+V((rr.gauss(.12, .9), 0, -rr.uniform(.6, 2.0))); L.append(q)
    cyl(L, [.10]*len(L), 6).data.materials.append(gl); m = pbr('lluvia', (.6, .7, .8), .2); r = np.random.default_rng(3); V_ = []; F = []
    for i in range(2600): x, y, z = r.uniform(-9, 9), r.uniform(-11, 12), r.uniform(-1, 13); k = len(V_); V_ += [(x, y, z), (x+.006, y, z), (x+.10, y, z-.55), (x+.094, y, z-.55)]; F.append((k, k+1, k+2, k+3))
    mesh('lluvia', V_, F, m, False); spot((-10, 48, 30), (0, 8, 2), 260000, (.66, .78, 1), 70, 1, 4); spot((-8, -8, 14), (0, 9, 2), 2600, FRIO, 60, 1, 2); fog((120, 140, 40), (0, 50, 18), .009, (.72, .82, 1), .4, .05); camera((-.6, -12, 1.9), (.5, 9, 3.9), 30, 20, 4); return .3
def j_rostro():     # 12 imagínalo
    inicio(); fondo((.001, .003, .004)); trae('sombra1', 0, 0, 0, -58, 1.0); spot((.8, 1.8, 2.7), (0, 0, 1.6), 150, (.35, .95, .82), 50, 1, .2); spot((-1.5, -.9, 2.1), (0, 0, 1.55), 46, (.4, .9, .85), 50, 1, .15); spot((1.6, -.2, 1.9), (0, 0, 1.5), 60, (.4, 1, .88), 50, 1, .15); fog((7, 7, 5), (0, 2, 2.4), .05, (.65, 1, .92), .4, .8); camera((-.12, -1.25, 1.44), (.03, 0, 1.55), 48, 1.2, 1.8); return .5
def j_cadenas():    # 13 siglos de oscuridad
    inicio(); fondo((.001, .002, .003)); cueva(roca('r', (.05, .06, .06), (.16, .18, .18), (.12, .135, .13)), 5.5, 26, -8); h = pbr('hierro', (.13, .10, .08), .5, .8, .6, 26, .6)
    for x, y, n in ((-.62, -3.7, 16), (.95, -1.4, 16), (-1.7, 1.5, 16), (1.8, 3, 16)): O = cerca.cadena(h); dale(O, h); pone(O, x, y, -.2, 20*x, .62 if y < -3 else .8)
    for x, y, g in ((.05, .4, -80), (-1.35, 2.4, -60), (1.3, 2.2, -120), (-.2, 4.2, -90)): trae('rodillas', x, y, -.03, g)
    spot((.4, 7.5, 5), (0, 0, .4), 5200, (.35, .95, .84), 60, 1, .3); fog((11, 27, 11), (0, 4, 4), .030, (.65, 1, .92), .4, .5); camera((-.1, -5.4, .95), (.05, 0, 1.25), 34, 5.8, 2.0); return .5
def j_unaluz():     # 14 y de pronto, una luz
    inicio(); fondo((.001, .002, .003)); cueva(roca('r', (.08, .065, .055), (.24, .19, .15), (.20, .15, .11)), 5.5, 26, -9); 
    for i, (x, y, g) in enumerate(((-1.05, -1.6, 80), (1.0, -1.3, 100), (-1.9, .8, 70), (1.95, 1.2, 110), (-.75, 2.6, 85), (1.0, 3.0, 95))): trae(('mira', 'sombra2', 'sombra1')[i % 3], x, y, -.05, g)
    disco(.42, (0, 11.5, 2.1), (1, .88, .66), 160); punto((0, 11, 2.1), 2600, (1, .82, .55), .4); spot((0, 11.4, 2.2), (0, -6, .8), 16000, (1, .82, .55), 60, 1, .4); fog((12, 27, 12), (0, 4, 4), .030, (1, .88, .7), .55, .4); camera((-.15, -6.2, 1.15), (0, 3, 1.75), 32, 5.0, 2.2); return .1
def j_mira():       # 15 alguien levanta la cara
    inicio(); fondo((.004, .003, .003)); trae('mira', -.10, 0, 0, -22, 1.0); spot((3.0, 1.0, 4.2), (0, 0, 1.6), 620, (1, .78, .48), 40, 1, .2); spot((-1.5, 1.5, 2), (0, 0, 1.5), 30, (.35, .95, .84), 50, 1, .3); fog((9, 8, 6), (0, 2, 2.6), .05, (1, .88, .7), .4, .8); flecos(70, ((-.5, 1.2), (-.6, .8), (1.2, 2.3)), (1, .8, .5), 24, .003); punto((.75, -.75, 1.95), 11, (1, .80, .52), .1); camera((-.02, -1.75, 1.40), (.02, 0, 1.58), 40, 1.72, 1.8); return .5
def j_camina():     # 16 a ras: camina libre, las cadenas rotas en el suelo
    inicio(); fondo((.002, .002, .003)); cueva(roca('r', (.08, .065, .055), (.24, .19, .15), (.20, .15, .11)), 5, 24, -7); h = pbr('hierro', (.16, .11, .08), .45, .85, .6, 40, .6); r = random.Random(3)
    for x, y, g in ((-.75, -2.0, 30), (.55, -2.3, 140), (.9, -.9, 80), (-1.2, -.4, 10)): O = cerca.eslabones((0, 0, 0), (1, .15, 0), 7, .16, .017, .045); dale(O, h); [setattr(q, 'location', (0, r.uniform(-.03, .03), r.uniform(-.004, .02))) for q in O]; pone(O, x, y, .035, g, 1)
    trae('jesus_anda', .05, .3, -.03, -90, 1.0); x, y, z = busca('cuerpo'); trae_luz(x, y-.05, z-.13, .085, (1, .91, .74), 40); punto((x, y-.6, z-.2), 50, CAL, .25); punto((0, 1.1, 1.4), 180, CAL, .4); spot((0, 9, 4), (0, -2, 0), 3200, (1, .72, .42), 60, 1, .3); fog((10, 25, 10), (0, 4, 4), .022, (1, .85, .62), .4, .5); camera((-.35, -3.5, .16), (.05, 0, .92), 32, 2.4, 2.2); return .2
def j_anuncio():    # 17 el anuncio, desde detrás de Él
    LEVE[0] = True
    inicio(); fondo((.003, .0025, .003)); cueva(roca('r', (.10, .075, .055), (.27, .20, .15), (.22, .16, .12)), 8, 40, -9); trae('jesus_abre', 0, -1.2, .0, 90, 1.1); punto((0, -.4, 1.7), 420, CAL, .35); punto((-.9, -2.6, 2.6), 60, CAL, .3); r = np.random.default_rng(3); k = 0
    for f in range(6):
        for i in range(4+f): x = (i-(3+f)/2)*1.25+r.uniform(-.2, .2); y = 2.4+f*1.7+r.uniform(-.2, .2); trae('rodillas' if f < 3 else f'sombra{k % 3+1}', x, y, -.05, -90+r.uniform(-16, 16)); k += 1
    spot((0, 5, 12), (0, 3, 0), 9000, (1, .82, .54), 60, 1, .5); fog((18, 42, 15), (0, 11, 6), .018, (1, .84, .62), .4, .3); camera((-.35, -5.6, 1.6), (0, 2, 1.65), 32, 4.6, 2.2); return .3
def j_linea():      # 18 falta lo más fuerte: una línea de luz
    inicio(); fondo((0, 0, 0)); a = roca('r', (.07, .06, .055), (.20, .17, .15), (.18, .15, .12)); losa(-1.96, 0, -.3, 0, a, (3.8, .7, 6)); losa(1.96, 0, -.3, 0, a, (3.8, .7, 6)); suelo(lambda X, Y: .03*nfbm(X*2, Y*2, 7, 2), a, .3, 30, 400, 400, -60, 60, 0, -6); disco(3.4, (0, 6, 1.6), (1, .86, .6), 14); spot((0, 4.5, 2), (0, -4, .2), 16000, (1, .80, .5), 40, 1, .1); fog((8, 12, 6), (0, -1, 3), .06, (1, .86, .64), .4, .8); camera((.25, -5.0, .9), (0, 0, 1.75), 36, 5, 2.4); return .5
def j_tiembla():    # 20 tiembla la ciudad
    inicio(); fondo((.016, .022, .040)); casas(26, -11, 11, -4, 34, 8, .3, lambda x, y: 0, 1.0, lambda x, y, w: abs(x-.3*math.sin(y*.2)) < 1.0+w*.55); a = roca('cal2', (.22, .17, .12), (.46, .36, .26), (.46, .37, .27)); fz = lambda X, Y: .05*nfbm(X*2, Y*2, 7, 3)-.30*np.exp(-((X-.25*np.sin(Y*1.1)-.12*np.sin(Y*3.7+1))/.075)**2)*(Y < 9); suelo(fz, a, .4, 120, 1100, 900, -50, 50, 0, -6.4); piedras(fz, a, 160, -2.4, 2.4, -5, 9, .02, .26, 5); r = np.random.default_rng(4); m = bpy.data.materials['cal2']
    rotas([(r.choice([-1, 1])*r.uniform(.5, 2.4), r.uniform(-3, 8), r.uniform(.3, 4.8), .015*(12**(r.random()**1.8))) for i in range(150)], m)
    trae('camina', -.55, 1.6, 0, 70, 1.0); trae('camina', .75, 4.2, 0, 110, 1.0); trae('sombra2', -.9, 6, 0, 90, 1.0); spot((3, 26, 13), (0, 0, 0), 60000, (.62, .74, 1), 50, 1, 1); llama(1.35, .6, 1.9, 1.8, 120); fog((26, 46, 14), (0, 14, 6), .022, (.92, .9, .88), .45, .5); c = camera((-.25, -5.6, .85), (0, 3, 1.9), 30, 6.6, 2.6); c.rotation_euler.rotate_axis('Z', math.radians(5)); return .35
def j_tumbas():     # 21 se abren otras tumbas
    inicio(); noche(1.2); C = dict(c1=(.12, .11, .10), c2=(.32, .28, .24), arena=(.32, .27, .22)); a = roca('ro', (.12, .11, .10), (.32, .28, .24), (.32, .27, .22)); desierto(duna(.8, .10, 5), 5, -16, 110, C)
    for x, y, e, p, l in ((-.6, 1, 1.0, 1.0, 420), (-5.4, 5, 1.05, .9, 420), (4.6, 5.5, 1.1, .9, 460), (-1.6, 12, 1.2, .9, 700), (7.5, 14, 1.3, .9, 700)): sepulcro_real(x, y, -.05, p, e, a, l); spot((x-.2*e, y+1.1*e, 1.25*e), (x-.3, y-7, 0), 1700*e, (1, .74, .42), 56, .8, .15)
    disco(3.4, (15, 120, 42), (.8, .88, 1), 6); spot((12, 30, 22), (0, 3, 0), 24000, FRIO, 50, 1, 1.5); fog((60, 60, 10), (0, 20, 4.4), .012, (.88, .92, 1), .4, .3); camera((-2.6, -13.5, 2.0), (.2, 3, 2.9), 31, 15, 4); return .3
def j_sabana():     # 22 desde adentro: la sábana vacía
    inicio(); a = roca('r', (.13, .10, .08), (.34, .27, .21), (.28, .21, .16)); fondo((.62, .42, .24), 1.6); cv = cueva(a, 3.4, 11, -5.5, None, True, (.35, 1.15, .95)); losa(0, 0, 0, -4, roca('losa', (.10, .082, .068), (.27, .23, .19), (.27, .23, .19), 2)); r, O = trae('yace', 0, 0, 0, -4)
    for q in O:
        if q.type == 'MESH': [setattr(v, 'co', V((v.co.x, v.co.y, .745+(v.co.z-.745)*(.30+.22*fbm(v.co.x*3, v.co.y*3, 2)) if v.co.z > .745 else v.co.z))) for v in q.data.vertices]
    spot((.6, 9, 2.6), (0, 0, .6), 7000, (1, .76, .46), 40, .6, .15); punto((-1.6, -2.4, 2.4), 16, FRIO, .4); fog((8, 12, 7), (0, 0, 3), .026, (1, .88, .68), .5, .6); camera((-1.0, -3.6, 1.45), (.10, .3, .98), 34, 3.8, 1.9); return .0
def j_salen():      # 23 salen
    inicio(); C = dict(c1=(.16, .12, .085), c2=(.38, .29, .20), arena=(.42, .32, .22)); desierto(duna(.6, .12, 4), 4, -9, 70, C, r1=700)
    for x, y, g, n in ((0, .6, -92, 'camina'), (-1.35, 2.2, -80, 'mira'), (1.45, 2.6, -100, 'sombra1'), (-2.9, 4.6, -75, 'camina'), (2.9, 5, -105, 'camina'), (-.7, 6.5, -90, 'sombra3'), (.9, 8, -92, 'camina'), (-1.9, 9, -85, 'sombra1')): trae(n, x, y, -.02, g)
    disco(13, (0, 150, 12), (1, .74, .40), 9); spot((0, 30, 9), (0, 0, .5), 60000, (1, .74, .42), 60, 1, 2); cielo(3, 180, .03, 3, .3, 1.5); fog((160, 200, 24), (0, 80, 11), .008, (1, .80, .54), .55, .05); camera((-.3, -6.0, .55), (0, 3, 1.75), 33, 6.6, 2.4); return .0
def j_calle():      # 24 caminan por Jerusalén
    inicio(); fondo((.020, .028, .055)); casas(30, -12, 12, -4, 44, 11, .5, lambda x, y: 0, 1.0, lambda x, y, w: abs(x) < 1.15+w*.55); a = roca('cal2', (.20, .16, .12), (.42, .34, .25), (.40, .33, .25)); suelo(lambda X, Y: .06*nfbm(X*2.4, Y*2.4, 7, 3, ridge=True), a, .4, 120, 700, 560, -50, 50, 0, -6.4)
    for x, y, n, g in ((.05, 0, 'camina', 90), (-.95, 1.7, 'camina', 86), (.95, 2.2, 'sombra1', 92), (-.2, 4.4, 'camina', 90), (.9, 6, 'camina', 94), (-1.0, 7, 'sombra3', 88)): trae(n, x, y, 0, g)
    for x, y in ((-1.62, 1.2), (1.68, 5.0)): llama(x, y, 2.3, 1.7, 130)
    spot((1, 34, 15), (0, 2, 0), 42000, (.66, .78, 1), 40, 1, 1); fog((26, 50, 14), (0, 18, 6), .015, (.95, .92, .9), .45, .4); camera((-.3, -4.6, 1.05), (.05, 3, 1.75), 32, 4.7, 2.2); return .35
def j_vieron():     # 25 mucha gente los vio
    inicio(); fondo((.020, .028, .055)); casas(20, -12, 12, 3, 40, 14, .5, lambda x, y: 0, 1.0, lambda x, y, w: abs(x) < 1.6+w*.55); a = roca('cal2', (.20, .16, .12), (.42, .34, .25), (.40, .33, .25)); suelo(lambda X, Y: .05*nfbm(X*2.4, Y*2.4, 6, 3), a, .4, 120, 500, 460, -50, 50, 0, -4); trae('sombra1', -.42, -.4, 0, 60, 1.0)
    for x, y, n in ((.55, 4.6, 'jesus_anda'), (-.3, 6, 'camina'), (1.3, 6.4, 'camina')): trae(n, x, y, 0, -95)
    spot((.6, 13, 6), (.4, 3, .8), 5200, (1, .84, .6), 60, 1, .6); llama(1.75, 2.4, 2.2, 1.7, 90); spot((-2.2, .5, 2.6), (-.4, -.4, 1.5), 60, FRIO, 50, 1, .3); fog((26, 40, 12), (0, 15, 5), .020, (1, .93, .85), .45, .4); camera((.18, -2.3, 1.50), (.10, 2, 1.48), 42, 6.6, 2.0); return .4
def j_muerte():     # 26 la Muerte, enorme, sobre una luz diminuta
    inicio(); fondo((.002, .004, .005)); suelo(duna(.3, .2, 5), roca('r', (.05, .055, .055), (.15, .16, .16), (.13, .14, .13)), .5, 90, 600, 500, -50, 50, 0, -7); r, O = trae('sombra1', .2, 2.6, -.1, -90, 3.1); r.rotation_euler = (math.radians(9), 0, math.radians(-90)); trae_luz(0, -1.3, .42, .045, (1, .88, .62), 220); punto((0, -1.3, .42), 55, CAL, .05); punto((0, -.3, .9), 60, CAL, .3); spot((-4, 9, 9), (0, 2, 4), 9000, (.34, .92, .82), 60, 1, .6); fog((26, 26, 14), (0, 5, 6.5), .024, (.7, 1, .93), .4, .4); camera((-.35, -5.8, .5), (.05, 1, 2.75), 28, 5.2, 2.2); return .4
def j_estalla():    # 27 se estaba tragando la luz
    inicio(); fondo((.03, .012, .004)); suelo(duna(.3, .2, 5), roca('r', (.10, .07, .05), (.28, .20, .14), (.28, .20, .13)), .5, 90, 600, 500, -50, 50, 0, -7); trae('sombra1', .1, 2.4, -.1, -90, 2.7); [disco(q, (0, 1.2, 2.55), (1, .74, .40), 1).data.materials.__setitem__(0, luz_suave(f'e{q}', c, k)) for q, c, k in ((.30, (1, .92, .74), 120), (.75, (1, .72, .36), 9), (1.5, (1, .52, .20), 1.6))]
    punto((0, .7, 2.5), 2200, (1, .72, .38), .3); spot((0, 7, 4), (0, -2, 1.5), 26000, (1, .66, .32), 90, 1, .5); fog((26, 26, 14), (0, 5, 6.5), .016, (1, .82, .56), .5, .4); flecos(130, ((-2.4, 2.4), (-4, 1.5), (.3, 5.5)), (1, .6, .2), 50, .012); camera((-.3, -6.0, .6), (0, 1, 2.45), 29, 6.8, 2.2); return -.15
def j_hoy():        # 28 hoy: nadie levanta la cabeza (perfiles con la luz del celular)
    inicio(); fondo((.012, .015, .030)); r = np.random.default_rng(9)
    for i in range(190): x, y, z = r.uniform(-10, 10), r.uniform(9, 30), r.uniform(-1, 13); disco(r.uniform(.05, .15), (x, y, z), [(1, .5, .2), (1, .66, .36), (.45, .68, 1), (1, .2, .22)][r.choice(4, p=[.45, .2, .28, .07])], 20)
    C_ = [((.055, .06, .075), 1.2), ((.13, .085, .055), 1.4), ((.10, .035, .035), 1.2), ((.09, .10, .11), 1.3), ((.06, .075, .06), 1.2)]; ph = glow('cel', (.55, .76, 1), 9)
    for i, (x, y, m) in enumerate(((-.30, 0, 30), (.16, .62, 26), (-.52, 1.25, 33), (.42, 1.9, 28), (-.14, 2.6, 31))):
        O = cerca.busto('moderno', i/5, m, None); ab = tela(f'ab{i}', C_[i][0], C_[i][1], C_[i][0]); [q.data.materials.append(ab) for q in O if not q.data.materials]; zz, gg = r.uniform(-.05, .03), r.uniform(-7, 7); pone(O, x, y, zz, gg, 1); cuerpo_abajo(x, y, zz, gg, ab)
        bpy.ops.mesh.primitive_cube_add(size=1, location=(x+.30, y-.02, 1.445)); q = bpy.context.object; q.scale = (.010, .078, .155); q.rotation_euler = (0, -.62, 0); q.data.materials.append(pbr('neg', (.01, .01, .012), .3)); bpy.ops.mesh.primitive_plane_add(size=1, location=(x+.294, y-.02, 1.450), rotation=(0, -.62-math.pi/2, 0)); q = bpy.context.object; q.scale = (.145, .070, 1); q.data.materials.append(ph); punto((x+.24, y-.10, 1.52), 15, (.50, .74, 1), .05)
    spot((-2.5, 3.5, 3.2), (0, .8, 1.5), 260, (1, .62, .34), 60, 1, .3); fog((9, 9, 6), (0, 3, 2.6), .02, (.9, .93, 1), .4, .6); camera((-.05, -1.75, 1.46), (.02, .3, 1.52), 38, 1.80, 2.2); return .35
def j_levanta():    # 29 uno solo levanta la cabeza
    inicio(); fondo((.018, .022, .040)); r = np.random.default_rng(9)
    for i in range(170): x, y, z = r.uniform(-9, 9), r.uniform(9, 30), r.uniform(0, 13); disco(r.uniform(.05, .15), (x, y, z), [(1, .6, .28), (1, .72, .42), (.55, .75, 1), (1, .3, .3)][r.choice(4, p=[.5, .25, .2, .05])], 26)
    O = cerca.busto('moderno', 0, -20, None); ab = tela('abrigo', (.10, .085, .07), 1.4, (.10, .085, .07)); [q.data.materials.append(ab) for q in O if not q.data.materials]; pone(O, -.12, 0, 0, -8, 1); cuerpo_abajo(-.12, 0, 0, -8, ab); spot((2.6, 1.2, 4.6), (0, 0, 1.6), 460, (1, .84, .58), 40, 1, .2); spot((-1.8, 1.6, 2), (0, 0, 1.5), 40, (.5, .66, 1), 50, 1, .3); fog((9, 8, 6), (0, 3, 2.6), .02, (1, .92, .85), .4, .6); punto((.75, -.75, 1.95), 9, (1, .86, .62), .1); camera((-.02, -1.75, 1.42), (.02, 0, 1.58), 40, 1.72, 1.5); return .4
if __name__ == '__main__':
    nm, out = sys.argv[1:3]; esc = int(sys.argv[3]) if len(sys.argv) > 3 else 40; sm = int(sys.argv[4]) if len(sys.argv) > 4 else 32; t = time.time(); e = globals()[nm](); print(nm, 'armada', round(time.time()-t, 1), flush=True); foto(out, esc, sm, e)
