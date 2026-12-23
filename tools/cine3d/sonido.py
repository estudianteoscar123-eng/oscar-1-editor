# Diseño de sonido automático: cada cosa que pasa en pantalla trae su sonido real, en su lugar (izq/der), con eco del lugar y por debajo de la voz.
import numpy as np, subprocess, json, os, re, math, glob, hashlib, sys
def fftconvolve(a, b): n = 1 << (len(a)+len(b)-1).bit_length(); return np.fft.irfft(np.fft.rfft(a, n)*np.fft.rfft(b, n), n)[:len(a)+len(b)-1]
SR = 48000; B = '/home/user/oscar-1-editor/video-editor/public/sfx/openverse'; AQ = os.path.dirname(os.path.abspath(__file__)); REG = AQ+'/sonidos_usados.json'
CAT = dict(rio='d2_stream qb_river', galope='zk_galope', casco='zk_paso zk_tierra', relincho='zk_relincho', soplo='zk_soplo', cadenas='zk_cadena zk_cadenab chains', trompeta='zk_trompeta zk_cuerno war_horn', llaves='zk_llaves s1_clink', lapida='s1_stone s1_heavydoor jh_quake', reloj='clock_tick', trueno='thunder lv_thunder lw_thunder lw_thunder2 d2_thunder thunder_crack', espada='d2_clash lw_clang jh_sword iron_clang', tajo='sword_swing swing c3_swing n3_swing d2_sword', desenvaina='sword_draw jh_sword', golpe='cine_hit impact d2_impact c3_slam n3_blast boom', grave='sub_boom deep_boom lw_sub sub lw_boom s1_boom', caida='body_fall c3_thud s1_thud thud', pasos='footsteps_sand steps d2_night zk_tierra pies', tela='cloth s1_cloth qb_cloth leather', fuego='fire campfire lw_flame d2_flame bigfire a_bigfire jh_fire', llamarada='fire_breath s1_firewhoosh lw_flame2 qb_fireroar qb_swordfire', viento='wind desert_wind crickets leaves s1_rumble wind_howl wind_soft qb_wind qw_wind d2_gust gust d2_storm', lluvia='rain d2_storm', mar='sea_waves lv_splash water jh_water flood', agua='splash_big lw_splash lv_splash', aire='whoosh swoosh s1_swoosh d2_whoosh soft_whoosh air_swipe swish n3_swish wh_trans', aire_grave='whoosh_deep lw_throw c3_flyby', alas='wings_flap qb_wings qw_wings s1_wingflap d2_flutter', dragon='d2_dragon lw_roar d2_roar lv_roar jh_quake', bestia='d2_growl d2_demon d2_bear', leon='d2_lion', oveja='sheep', coro='choir_ah jh_choir jh_swell swell holy_drone', brillo='sparkle a_shimmer d2_shimmer qb_chime', arpa='qb_harp', tension='riser riser2 c3_rise qw_rise', drone='jh_drone drone_low qb_drone', temblor='quake qb_rumble s1_rumble deep_rumble jh_quake', corazon='heartbeat_slow heartbeat jh_heart qb_heart qw_heart', gente='crowd qb_crowd market d2_crowdroar', grito='s1_shout battle_cry', ejercito='march_army a_army', cadena='chains', puerta='s1_heavydoor door_close s1_gate door s1_doors', piedra='s1_stone stone_hit', rollo='a_scroll lv_scroll d2_pages', respira='breath d2_breath lw_breath gasp', noche='crickets d2_night', ciudad='d2_city u_estacion market crowd qb_crowd', celular='notif', cuerno='war_horn', campana='church_bell bell_hit bell', gong='qb_gong s1_gong', reversa='reverse tape_rewind', brasas='s1_embers s1_torch campfire jh_fire a_bigfire fire', susto='braam', arrodilla='knees cloth', burbujas='lv_bubbles', cueva='calm_sea d2_stream', aves='birds_dawn', cuervos='a_crows', llanto='gasp')
ECO = dict(rio=(1.5, .15), templo=(2.6, .30), palacio=(2.8, .30), cueva=(3.2, .36), abismo=(2.4, .26), cielo=(3.6, .30), calle=(.9, .14), ciudad=(1.3, .16), ciudadela=(1.6, .16), desierto=(.7, .07), mar=(2.0, .22), tormenta=(1.2, .12), cima=(1.6, .14), jardin=(.6, .10), batalla=(1.1, .12), cuarto=(.35, .14))
AMB = dict(rio='rio viento', calle='viento noche', templo='drone brasas', palacio='drone brasas', mar='mar viento', tormenta='mar viento', cueva='cueva drone', cima='viento', cielo='viento coro', abismo='temblor brasas', jardin='noche viento', batalla='viento cuervos', ciudad='ciudad', cuarto='ciudad', ciudadela='viento noche', desierto='viento')
db = lambda g: 10**(g/20)
def lee(f, sr=SR): r = subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '2', '-ar', str(sr), '-f', 'f32le', '-'], capture_output=True).stdout; return np.frombuffer(r, np.float32).reshape(-1, 2).copy()
_c = {}
def info(f):
    """quita silencio inicial, nivela por la parte activa y ubica el pico (para clavarlo en el cuadro exacto)"""
    if f in _c: return _c[f]
    a = lee(f); m = np.abs(a).max(1)
    if not len(m) or m.max() < 1e-4: _c[f] = (np.zeros((480, 2), np.float32), 0); return _c[f]
    e = np.convolve(m, np.ones(480)/480, 'same'); on = np.where(e > e.max()*.05)[0]; a = a[max(0, on[0]-240):on[-1]+2400]; e = e[max(0, on[0]-240):on[-1]+2400]; act = e[e > e.max()*.2]; a = a*(.12/max(1e-4, float(np.sqrt((act**2).mean())))); pk = np.abs(a).max(); a = a*min(1, .95/pk); _c[f] = (a, int(e.argmax())); return _c[f]
class Caja:
    """elige grabaciones que no se repitan ni en el video ni en los videos anteriores"""
    def __init__(s, vid): s.v = vid; s.reg = json.load(open(REG)) if os.path.exists(REG) else {}; s.usa = []; s.files = sorted(os.listdir(B))
    def dame(s, cat):
        P = CAT[cat].split(); L = [f for f in s.files if re.sub(r'_\d+\.\w+$|\.\w+$', '', f) in P]
        if not L: return None
        L.sort(key=lambda f: (s.usa.count(f), len([v for v in s.reg.get(f, []) if v != s.v]), hashlib.md5((s.v+f).encode()).hexdigest())); f = L[0]; s.usa.append(f); return B+'/'+f
    def guarda(s):
        s.reg = json.load(open(REG)) if os.path.exists(REG) else s.reg
        for f in set(s.usa): s.reg.setdefault(f, []); s.v in s.reg[f] or s.reg[f].append(s.v)
        json.dump(s.reg, open(REG, 'w'), indent=0)
def ir(seg, seed=1): n = int(SR*seg); r = np.random.default_rng(seed); t = np.arange(n)/SR; h = r.normal(0, 1, (n, 2))*np.exp(-t*6.9/seg)[:, None]; k = np.exp(-np.arange(64)/9.); h = np.stack([np.convolve(h[:, i], k/k.sum(), 'same') for i in (0, 1)], 1); h[:int(.012*SR)] *= .2; return (h/np.sqrt((h**2).sum(0))).astype(np.float32)
def mezcla(cues, dur, voz, out, vid, bucle=False):
    """cues: dict(t, cat|f, g dB, pan -1..1 o (a,b), ancla 'pico'|'inicio', dur, ent, sal, eco lugar, vel)"""
    N = int((dur+1.0)*SR); seco = np.zeros((N, 2), np.float32); buses = {}; C = Caja(vid); rep = []
    for c in sorted(cues, key=lambda c: c['t']):
        f = c.get('f') or C.dame(c['cat'])
        if not f: continue
        a, pk = info(f); v = c.get('vel', 1.0)
        if abs(v-1) > .01: x = np.arange(0, len(a)-1, v); i = x.astype(int); a = a[i]*(1-(x-i))[:, None]+a[i+1]*(x-i)[:, None]; pk = int(pk/v)
        L = c.get('dur')
        if L and c.get('loop'):
            n = int(L*SR); x = int(.35*SR)
            if len(a) < n and len(a) > 3*x:
                b = a.copy(); w = np.linspace(0, 1, x)[:, None]
                while len(b) < n: b = np.vstack([b[:-x], b[-x:]*(1-w)+a[:x]*w, a[x:]])
                a = b
            a = a[:n].copy()
        elif L: a = a[:max(int(L*SR), 1)].copy()
        else:                                                # grabación larga: solo el golpe y su cola, nunca suena de más
            if c.get('ancla', 'pico') == 'pico' and pk > 1.3*SR: a = a[pk-int(1.3*SR):]; pk = int(1.3*SR)
            tope = int(c.get('max', 3.6)*SR); a = a[:tope].copy(); c = {**c, 'sal': 1.1} if len(a) == tope else c
        fi, fo = int(c.get('ent', .004)*SR), int(c.get('sal', .08 if not c.get('loop') else .5)*SR); fi, fo = min(fi, len(a)//2), min(fo, len(a)//2); a[:fi] *= np.linspace(0, 1, fi)[:, None]**1.5; a[len(a)-fo:] *= np.linspace(1, 0, fo)[:, None]**1.5
        p = c.get('pan', 0); p = np.linspace(p[0], p[1], len(a)) if isinstance(p, tuple) else np.full(len(a), p); th = (np.clip(p, -1, 1)*.75+1)*math.pi/4; m = a.mean(1); w = .45; a = np.stack([m*np.cos(th)*1.414*(1-w)+a[:, 0]*w*np.cos(th)*1.414, m*np.sin(th)*1.414*(1-w)+a[:, 1]*w*np.sin(th)*1.414], 1)*db(c.get('g', -8))
        t0 = int(c['t']*SR)-(pk if c.get('ancla', 'pico') == 'pico' and not c.get('loop') else 0); s0 = max(0, -t0); t0 = max(0, t0);
        if t0 >= N: continue
        a = a[s0:s0+N-t0].astype(np.float32)
        if not len(a): continue
        seco[t0:t0+len(a)] += a; e = c.get('eco')
        if e in ECO: buses.setdefault(e, np.zeros((N, 2), np.float32))[t0:t0+len(a)] += a*ECO[e][1]*c.get('mojado', 1.)
        rep.append((round(c['t'], 2), c.get('cat'), os.path.basename(f), c.get('g', -8)))
    for e, b in buses.items(): h = ir(ECO[e][0]); seco += np.stack([fftconvolve(b[:, i], h[:, i])[:N] for i in (0, 1)], 1).astype(np.float32)
    if bucle:                                                # regla 45: lo que suena después del final se suma al principio; el ambiente no se corta al repetir
        n0 = int(dur*SR); x = min(N-n0, int(.95*SR)); w = np.linspace(1, 0, x)[:, None]**1.3; seco[:x] += seco[n0:n0+x]*w; k = int(.03*SR); seco[n0:] = 0
    V = lee(voz); v = np.zeros((N, 2), np.float32); v[:min(N, len(V))] = V[:N]; m = np.abs(v).max(1); e = np.sqrt(np.convolve(m[::48]**2, np.ones(120)/120, 'same')); hay = float(e.max()) > 1e-4; r = float(np.sqrt((e[e > e.max()*.15]**2).mean())) if hay else 1.; v *= .16/max(r, 1e-4)
    k = np.clip(e/(max(float(e.max()), 1e-4)*.30), 0, 1) if hay else np.zeros_like(e); d = np.zeros_like(k); q = 0.                                                                   # la voz siempre por encima: el sonido baja ~5 dB cuando hablas
    for i, x in enumerate(k): q = x if x > q else q+(x-q)*.0045; d[i] = q
    duck = db(-7.0*np.interp(np.arange(N), np.arange(len(d))*48, d))[:, None]; bd = seco*duck; bp = lambda x: np.diff(np.convolve(x.mean(1)[::3], np.ones(3)/3, 'same')); j = voz.rsplit('.', 1)[0]+'.json'; CL = None
    if os.path.exists(j) and hay:
        ws = [w for w in json.load(open(j)) if w['e']-w['s'] > .05]; VB = bp(v)
        def mide(): EB = bp(bd); return [(10*math.log10((float((VB[int(w['s']*16000):int(w['e']*16000)]**2).mean())+1e-12)/(float((EB[int(w['s']*16000):int(w['e']*16000)]**2).mean())+1e-12)), w['w'], w['s'], w['e']) for w in ws]
        q = mide(); ex = np.zeros(N//480+2, np.float32)
        for r_, _, a_, b_ in q:
            if r_ < 11: ex[max(0, int(a_*100)-3):int(b_*100)+4] = np.maximum(ex[max(0, int(a_*100)-3):int(b_*100)+4], min(17., 11-r_))
        if ex.max() > 0: ex = np.convolve(ex, np.hanning(9)/np.hanning(9).sum(), 'same'); bd = bd*db(-np.interp(np.arange(N), np.arange(len(ex))*480, ex))[:, None]; q = mide()
        q.sort(); CL = (round(float(np.median([x[0] for x in q])), 1), [(round(x[0], 1), x[1], x[2]) for x in q[:6]])
    mx = (v+bd)[:int(dur*SR)] if bucle else v+bd; mx = np.tanh(mx*1.05)/1.05; mx = mx.astype(np.float32)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-af', 'highpass=f=28,loudnorm=I=-11:TP=-1.2:LRA=9,alimiter=limit=0.84:level=false', '-ar', '48000', '-c:a', 'pcm_s16le', out], input=mx.tobytes(), check=True); C.guarda(); json.dump(rep, open(out[:-4]+'_sonidos.json', 'w'), ensure_ascii=False, indent=0); json.dump(CL, open(out[:-4]+'_claridad.json', 'w'), ensure_ascii=False); return rep
