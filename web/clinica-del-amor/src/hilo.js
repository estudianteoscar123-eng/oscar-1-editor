// El hilo: un solo tubo de lana en 3D que cambia de forma en cada sección.
import { WebGLRenderer, Scene, PerspectiveCamera, DirectionalLight, HemisphereLight, Mesh, PlaneGeometry, ShadowMaterial, MeshPhysicalMaterial, BufferGeometry, BufferAttribute, CanvasTexture, RepeatWrapping, Color, PMREMGenerator, PCFSoftShadowMap, NeutralToneMapping, SRGBColorSpace } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
const { sin, cos, PI, min, max, hypot } = Math, T = PI * 2, clamp = (x, a = 0, b = 1) => min(b, max(a, x)), ease = (x) => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;

/* ---- formas, en unidades de radio ≈ 1; W = medio ancho visible en esas unidades ---- */
const seg = (P, u) => { const n = P.length - 1, i = min(n - 1, Math.floor(u * n)), f = u * n - i; return P[i].map((v, k) => v + (P[i + 1][k] - v) * f); };
const spl = (P, u) => { const n = P.length - 1, i = min(n - 1, Math.floor(u * n)), f = u * n - i, a = P[max(0, i - 1)], b = P[i], c = P[i + 1], d = P[min(n, i + 2)]; return b.map((v, k) => .5 * (2 * v + (c[k] - a[k]) * f + (2 * a[k] - 5 * v + 4 * c[k] - d[k]) * f * f + (3 * v - a[k] - 3 * c[k] + d[k]) * f ** 3)); };
const mix = (a, b, f) => a.map((v, k) => v + (b[k] - v) * f);
const heart = (t) => [1.02 * sin(t) ** 3, .066 * (13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t)) + .1, 0];
const tail = (u, core, a, b, k = .07) => u < k ? mix(core(0), a, (1 - u / k) ** 1.4) : u > 1 - k ? mix(core(1), b, ((u - 1 + k) / k) ** 1.4) : core((u - k) / (1 - 2 * k));
const messy = (t) => { const x = sin(5 * t) + .55 * sin(11 * t + 1), y = cos(7 * t + .5) + .5 * sin(9 * t + 2), z = sin(8 * t + 1.7) + .4 * cos(13 * t), l = hypot(x, y, z) || 1, r = .8 + .24 * sin(3 * t + .6); return [x / l * r * 1.12, y / l * r, z / l * r * .8]; };
const F = {
  enredo: (u, W) => tail(u, (q) => messy(q * T), innerWidth < innerHeight * .95 ? [W + .5, .9, -.5] : [.96, 3.2, -.5], [W + .6, -1.15, .3], .06),
  punta: (u, W) => u < .56 ? tail(u / .56, (q) => { const m = messy(q * T * .62); return [m[0] * .72 + .22, m[1] * .72 + .3, m[2] * .7]; }, [.4, 3, -.4], [.1, -.5, 0], .1) : spl([[.1, -.5, 0], [-.2, -.95, .1], [-.75, -.78, .1], [-1.2, -.98, .05], [-1.9, -.84, 0], [-2.8, -1, 0], [-W * 2.2, -.86, 0]], (u - .56) / .44),
  consulta: (u, W) => tail(u, (q) => { const t = q * T * 2 + PI / 2, s = q < .5 ? 1.04 : .93, d = 1 + sin(t) ** 2; return [1.32 * s * cos(t) / d, 1.5 * s * sin(t) * cos(t) / d, .2 * sin(t) + (q < .5 ? .08 : -.08)]; }, W < 1.6 ? [-W * 1.6, -.5, -.2] : [-1.15, -3.2, -.2], [W + .8, 1.3, -.2]),
  grupos: (u) => { const t = u * T * 1.004; return [.82 * cos(t) - .36 * cos(7 * t), .82 * sin(t) - .36 * sin(7 * t), .17 * sin(9 * t)]; },
  capacitacion: (u, W) => tail(u, (q) => { const t = q * T * 4.25 + .4, r = .1 + .92 * q; return [r * cos(t), r * sin(t), .5 * (1 - q) ** 1.5]; }, [.1, .04, .5], [W + 1, 1.1, -.2], .05),
  onda: (u, W) => [(-1.3 + 2.6 * u) * W, .045 * sin(u * 15) + .02 * sin(u * 37), .1 * cos(u * 13)],
  play: (u, W) => tail(u, (q) => { const P = [[-.55, -.1, 0], [-.55, .82, .06], [.86, 0, 0], [-.55, -.82, -.06], [-.55, .82, .1], [.86, 0, .06], [-.55, -.82, 0], [-.55, -.1, .06]].map((p, i) => [p[0] * (i > 3 ? .93 : 1), p[1] * (i > 3 ? .9 : 1), p[2]]); return seg(P, q); }, [-1.5, 3.2, -.3], [W + .7, -1.3, -.2], .09),
  puente: (u, W) => { const w = W * 1.2, n = max(5, Math.round(W * 3.1)); if (u < .2) return [-w + 2 * w * (u / .2), .42, 0]; if (u < .22) return mix([w, .42, 0], [w, 0, 0], (u - .2) / .02); if (u < .76) { const P = []; for (let i = 0; i <= n * 2; i++) P.push([w - 2 * w * i / (n * 2), i % 2 ? .42 : 0, .05]); return seg(P, (u - .22) / .54); } return seg([[-w, 0, 0], [-W * .5, -.02, 0], [-W * .5, -.62, 0], [-W * .42, -.62, 0], [-W * .42, 0, 0], [W * .42, 0, 0], [W * .42, -.62, 0], [W * .5, -.62, 0], [W * .5, 0, 0], [w, 0, 0]], (u - .76) / .24); },
  corazon: (u, W) => tail(u, (q) => { const p = heart(PI + q * T * 2), s = q < .5 ? 1.03 : .94; return [p[0] * s, p[1] * s, .16 * sin(q * T * 2) + (q < .5 ? .1 : -.06)]; }, [-W * 1.8, -1.25, -.2], [W + .8, -1.2, -.2], .07),
};
const even = (f, W, N, soft) => { const M = N * 5, P = []; for (let i = 0; i <= M; i++) P.push(f(i / M, W)); const hw = Math.round(M * soft); for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) { const A = [0]; for (let i = 0; i <= M; i++) A.push(A[i] + P[i][k]); for (let i = 1; i < M; i++) { const q = min(hw, i, M - i); P[i][k] = (A[i + q + 1] - A[i - q]) / (2 * q + 1); } }
  const L = [0]; for (let i = 1; i <= M; i++) L.push(L[i - 1] + hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2])); const o = new Float32Array(N * 3); let j = 0;
  for (let i = 0; i < N; i++) { const s = L[M] * i / (N - 1); while (j < M - 1 && L[j + 1] < s) j++; const f2 = (s - L[j]) / (L[j + 1] - L[j] || 1); for (let k = 0; k < 3; k++) o[i * 3 + k] = P[j][k] + (P[j + 1][k] - P[j][k]) * f2; } return o; };

/* ---- relieve de lana: cabos torcidos y fibras ---- */
const wool = () => { const S = 256, h = new Float32Array(S * S), g = new Float32Array(S * S); let sd = 7; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const a = (x / S + y / S) * 3 % 1; g[y * S + x] = Math.sqrt(max(0, 1 - (2 * a - 1) ** 2)) * 1.5; }
  for (let i = 0; i < 2600; i++) { let x = rnd() * S, y = rnd() * S, a = -.72 + (rnd() - .5) * .55, v = (rnd() - .35) * .34; for (let k = 0; k < 26; k++) { h[(y & 255) * S + (x & 255)] += v; x += cos(a); y -= sin(a); } }
  const c = document.createElement("canvas"); c.width = c.height = S; const q = c.getContext("2d"), d = q.createImageData(S, S), H = (x, y) => { const i = (y & 255) * S + (x & 255); return g[i] + h[i]; };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const dx = (H(x - 1, y) - H(x + 1, y)) * 3.2, dy = (H(x, y - 1) - H(x, y + 1)) * 3.2, l = hypot(dx, dy, 1), i = (y * S + x) * 4; d.data[i] = (dx / l * .5 + .5) * 255; d.data[i + 1] = (dy / l * .5 + .5) * 255; d.data[i + 2] = (1 / l * .5 + .5) * 255; d.data[i + 3] = 255; }
  q.putImageData(d, 0, 0); const t = new CanvasTexture(c); t.wrapS = t.wrapT = RepeatWrapping; t.anisotropy = 8; return t; };

export function Hilo(canvas, still) {
  let R; try { R = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" }); } catch { return null; }
  const small = innerWidth < 760, N = small ? 620 : 1000, K = small ? 9 : 12;
  R.shadowMap.enabled = true; R.shadowMap.type = PCFSoftShadowMap; R.toneMapping = NeutralToneMapping; R.toneMappingExposure = 1.04; R.outputColorSpace = SRGBColorSpace;
  const sc = new Scene(), cam = new PerspectiveCamera(26, 1, .1, 60); cam.position.z = 12; const VH = 2 * 12 * Math.tan(13 * PI / 180);
  sc.environment = new PMREMGenerator(R).fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .42;
  const sun = new DirectionalLight(0xfff1e6, 2.7); sun.position.set(-4.5, 6.5, 8.5); sun.castShadow = true; sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048); Object.assign(sun.shadow.camera, { left: -7, right: 7, top: 4.6, bottom: -4.6, near: 1, far: 24 }); sun.shadow.radius = 7; sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; sc.add(sun, new HemisphereLight(0xffffff, 0xffc4bb, .75));
  const sm = new ShadowMaterial({ color: 0x3a0508, opacity: .3 }), wall = new Mesh(new PlaneGeometry(40, 20), sm); wall.position.z = -1.15; wall.receiveShadow = true; sc.add(wall);
  const pos = new Float32Array(N * (K + 1) * 3), nor = new Float32Array(pos.length), uv = new Float32Array(N * (K + 1) * 2), ix = []; for (let i = 0; i < N - 1; i++) for (let k = 0; k < K; k++) { const a = i * (K + 1) + k, b = a + K + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  const geo = new BufferGeometry(); geo.setAttribute("position", new BufferAttribute(pos, 3)); geo.setAttribute("normal", new BufferAttribute(nor, 3)); geo.setAttribute("uv", new BufferAttribute(uv, 2)); geo.setIndex(ix);
  const mat = new MeshPhysicalMaterial({ color: 0xe3101b, roughness: .72, normalMap: wool(), sheen: .45, sheenRoughness: .4, sheenColor: new Color(0xff8a80) }); mat.normalScale.set(1.15, 1.15);
  const yarn = new Mesh(geo, mat); yarn.castShadow = yarn.receiveShadow = true; yarn.frustumCulled = false; sc.add(yarn);
  let st = [], sh = [], W = 1, asp = 1, P = new Float32Array(N * 3), off = new Float32Array(N * 3), vel = new Float32Array(N * 3), grow = still ? 1 : 0, mx = 9, my = 9, px = 0, py = 0, tx = 0, ty = 0, beat = 0; const CA = new Color(), CB = new Color();
  const api = {
    set(s) { st = s; api.size(); }, grow(v) { grow = v; }, beat() { beat = 1; },
    size() { const w = canvas.clientWidth, h = canvas.clientHeight; asp = w / h; R.setPixelRatio(min(devicePixelRatio || 1, small ? 1.6 : 2)); R.setSize(w, h, false); cam.aspect = asp; cam.updateProjectionMatrix(); W = VH * asp / 2; sh = st.map((s) => { const m = asp < .95, q = m ? s.m : s.d, S = q[2] * min(VH, m ? VH * asp : VH) / 2; return { ...s, x: q[0] * W, y: q[1] * VH / 2, S, p: even(F[s.f], W / S, N, s.soft ?? .006), w: s.w * (m ? .74 : 1) }; }); },
    point(x, y) { mx = (x * 2 - 1) * W; my = (1 - y * 2) * VH / 2; tx = x - .5; ty = y - .5; }, away() { mx = my = 99; },
    draw(k, time) {
      if (!sh.length) return; const i = min(sh.length - 1, Math.floor(k)), a = sh[i], b = sh[min(i + 1, sh.length - 1)], f = k - i, t = still ? 0 : time / 1000; px += (tx - px) * .05; py += (ty - py) * .05; beat *= .93;
      const g = ease(f), pose = (s, o) => { const ry = s.r[1] + (s.r[2] ?? .14) * sin(t * .45) + px * .5, rx = s.r[0] + .06 * sin(t * .37 + 1) + py * .3, cy = cos(ry), sy = sin(ry), cx = cos(rx), sx = sin(rx), S = s.S * (1 + beat * .13 * sin(beat * 9)); o[0] = S * cy; o[1] = S * sx * sy; o[2] = -S * cx * sy; o[3] = 0; o[4] = S * cx; o[5] = S * sx; o[6] = S * sy; o[7] = -S * sx * cy; o[8] = S * cx * cy; o[9] = s.x; o[10] = s.y + .035 * sin(t * .8); return o; };
      const A = pose(a, pose.a || (pose.a = [])), B = pose(b, []), pa = a.p, pb = b.p, sp = 1.9, mv = f > 0 && f < 1 ? sin(f * PI) : 0;
      for (let n = 0; n < N; n++) { const j = n * 3, u = n / (N - 1), l = ease(clamp(f * sp - (1 - u) * (sp - 1))), w = 1 - l, x1 = pa[j], y1 = pa[j + 1], z1 = pa[j + 2], x2 = pb[j], y2 = pb[j + 1], z2 = pb[j + 2], lift = sin(l * PI);
        let X = w * (A[0] * x1 + A[3] * y1 + A[6] * z1 + A[9]) + l * (B[0] * x2 + B[3] * y2 + B[6] * z2 + B[9]), Y = w * (A[1] * x1 + A[4] * y1 + A[7] * z1 + A[10]) + l * (B[1] * x2 + B[4] * y2 + B[7] * z2 + B[10]), Z = w * (A[2] * x1 + A[5] * y1 + A[8] * z1) + l * (B[2] * x2 + B[5] * y2 + B[8] * z2);
        X += lift * .22 * sin(u * 23 + t); Y += lift * .3 * sin(u * 17 + t * 1.2); Z += lift * .5 + .012 * sin(u * 60 + t * 1.4);
        const dx = X - mx, dy = Y - my, d = hypot(dx, dy), q = d < .85 && !still ? (1 - d / .85) ** 2 : 0;
        for (let c = 0; c < 3; c++) { const goal = c === 0 ? dx / (d || 1) * q * .5 : c === 1 ? dy / (d || 1) * q * .5 : q * .55; vel[j + c] = (vel[j + c] + (goal - off[j + c]) * .06) * .84; off[j + c] += vel[j + c]; }
        P[j] = X + off[j]; P[j + 1] = Y + off[j + 1]; P[j + 2] = max(-1.02, Z + off[j + 2]); }
      const rad = (a.w ?? .075) + ((b.w ?? .075) - (a.w ?? .075)) * g; let nx = 0, ny = 0, nz = 1, len = 0;
      for (let n = 0; n < N; n++) { const j = n * 3, p = max(0, n - 1) * 3, q = min(N - 1, n + 1) * 3; let ex = P[q] - P[p], ey = P[q + 1] - P[p + 1], ez = P[q + 2] - P[p + 2], l = hypot(ex, ey, ez) || 1; ex /= l; ey /= l; ez /= l; if (n) len += hypot(P[j] - P[j - 3], P[j + 1] - P[j - 2], P[j + 2] - P[j - 1]);
        let d = nx * ex + ny * ey + nz * ez; nx -= d * ex; ny -= d * ey; nz -= d * ez; l = hypot(nx, ny, nz); if (l < 1e-4) { nx = ey; ny = -ex; nz = 0; l = hypot(nx, ny) || 1; } nx /= l; ny /= l; nz /= l; const bx = ey * nz - ez * ny, by = ez * nx - ex * nz, bz = ex * ny - ey * nx, r = rad * clamp((grow * (N + 20) - (N - 1 - n)) / 14) * (n > N - 8 || n < 7 ? Math.sqrt(clamp(min(n, N - 1 - n) / 7)) : 1);
        for (let c = 0; c <= K; c++) { const v = c / K * T, co = cos(v), si = sin(v), m = (n * (K + 1) + c) * 3, qx = nx * co + bx * si, qy = ny * co + by * si, qz = nz * co + bz * si; pos[m] = P[j] + qx * r; pos[m + 1] = P[j + 1] + qy * r; pos[m + 2] = P[j + 2] + qz * r; nor[m] = qx; nor[m + 1] = qy; nor[m + 2] = qz; const o = (n * (K + 1) + c) * 2; uv[o] = len / (rad * 7.4); uv[o + 1] = c / K; } }
      geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = geo.attributes.uv.needsUpdate = true;
      mat.color.copy(CA.set(a.c)).lerp(CB.set(b.c), g); mat.emissive.copy(CA.set(a.e ?? "#000000")).lerp(CB.set(b.e ?? "#000000"), g); mat.sheenColor.copy(CA.set(a.s)).lerp(CB.set(b.s), g); sm.opacity = a.o + (b.o - a.o) * g; sm.color.copy(CA.set(a.k ?? "#3a0508")).lerp(CB.set(b.k ?? "#3a0508"), g); R.render(sc, cam); void mv;
    },
  }; return api;
}
