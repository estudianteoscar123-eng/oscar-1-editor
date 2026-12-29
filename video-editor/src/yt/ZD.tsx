import React from "react";
import { AbsoluteFill, useCurrentFrame, staticFile, getInputProps, continueRender, delayRender } from "remotion";
import { Audio } from "@remotion/media";
import { rnd } from "./Kit";
import { CineSky, Motes } from "./CineFX";
export { Motes, rnd };

// ZD · dibujo 2 (24 dic.): mismo mundo de los ganadores (cielo de tormenta + seres de luz), figuras con volumen, plumas, pliegues y metal.
export const FPS = 30;
export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const io = (v: number, a: number, b: number) => { const p = cl((v - a) / (b - a)); return p * p * (3 - 2 * p); };
export const eo = (v: number, a: number, b: number) => { const p = cl((v - a) / (b - a)); return 1 - Math.pow(1 - p, 3); };
export const ei = (v: number, a: number, b: number) => { const p = cl((v - a) / (b - a)); return p * p * p; };
export const back = (v: number, a: number, b: number) => { const p = cl((v - a) / (b - a)) - 1; return p <= -1 ? 0 : 1 + 2.7 * p * p * p + 1.7 * p * p; };
export const mx = (a: number, b: number, k: number) => a + (b - a) * k;
export const pulse = (t: number, at: number, d = 0.4) => (t >= at && t < at + d ? Math.pow(1 - (t - at) / d, 2) : 0);
export const S = Math.sin, C = Math.cos, PI = Math.PI;
type P2 = [number, number];
const f1 = (n: number) => Math.round(n * 10) / 10;
export const kf = (t: number, k: [number, number][]) => { if (t <= k[0][0]) return k[0][1]; for (let i = 0; i < k.length - 1; i++) if (t < k[i + 1][0]) return mx(k[i][1], k[i + 1][1], io(t, k[i][0], k[i + 1][0])); return k[k.length - 1][1]; };
export const cr = (p: P2[], closed = false, k = 6) => { // curva suave que pasa por los puntos
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[cl(i, 0, n - 1)]); let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / k)} ${f1(b[1] + (c[1] - a[1]) / k)} ${f1(c[0] - (e[0] - b[0]) / k)} ${f1(c[1] - (e[1] - b[1]) / k)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (closed ? "Z" : "");
};
export const taper = (p: P2[], w: number[]) => { const L: P2[] = [], R: P2[] = []; p.forEach((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)]; const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; L.push([q[0] + nx * w[i], q[1] + ny * w[i]]); R.unshift([q[0] - nx * w[i], q[1] - ny * w[i]]); }); return cr([...L, ...R], true); };
const rot = (x: number, y: number, a: number): P2 => { const r = (a * PI) / 180; return [x * C(r) - y * S(r), x * S(r) + y * C(r)]; };
const gid = (s: string) => s.replace(/[^0-9a-zA-Z]/g, "");
export const LG: React.FC<{ id: string; s: [number, string, number?][]; x?: boolean; r?: boolean }> = ({ id, s, x, r }) => { const st = s.map(([o, c, a], i) => <stop key={i} offset={`${o}%`} stopColor={c} stopOpacity={a ?? 1} />); return r ? <radialGradient id={id}>{st}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={x ? 1 : 0} y2={x ? 0 : 1}>{st}</linearGradient>; };

// luz suave de caída natural (sin borde de disco)
export const Soft: React.FC<{ cx: number; cy: number; rx: number; ry: number; c: string; o?: number }> = ({ cx, cy, rx, ry, c, o = 1 }) => { const id = `so${gid(c)}`; return <g><defs><radialGradient id={id}><stop offset="0%" stopColor={c} stopOpacity={1} /><stop offset="22%" stopColor={c} stopOpacity={0.66} /><stop offset="48%" stopColor={c} stopOpacity={0.27} /><stop offset="74%" stopColor={c} stopOpacity={0.07} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={f1(cx)} cy={f1(cy)} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></g>; };
type C3 = [number, number, number];
export const Sky: React.FC<{ t: number; top: string; mid: string; low: string; c1: C3; c2: C3; seed?: number; speed?: number; o1?: number; o2?: number }> = (p) => <g transform="translate(0 -300) scale(1 1.75)"><CineSky {...p} /></g>;
export const Rays: React.FC<{ x: number; y: number; t: number; c?: string; o?: number; n?: number; a0?: number; a1?: number; len?: number; w?: number }> = ({ x, y, t, c = "#FFE6B0", o = 1, n = 12, a0 = 0, a1 = 360, len = 2200, w = 1 }) => { const id = `ry${gid(c)}`; return <g opacity={o}><defs><radialGradient id={id} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={len}><stop offset="0%" stopColor={c} stopOpacity={0.85} /><stop offset="55%" stopColor={c} stopOpacity={0.25} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs><g transform={`translate(${f1(x)} ${f1(y)})`}>{Array.from({ length: n }, (_, i) => { const a = mx(a0, a1, (i + rnd(i) * 0.7) / n) + S(t * 0.5 + i) * 2.2, q = (14 + rnd(i + 4) * 60) * w; return <path key={i} d={`M-4 0 L ${-q * 2} ${len} L ${q * 2} ${len} L 4 0Z`} fill={`url(#${id})`} opacity={0.12 + 0.2 * rnd(i + 8) + 0.06 * S(t * 1.4 + i * 2)} transform={`rotate(${f1(a - 90)})`} />; })}</g></g>; };

// ---------- cámara con profundidad: cada capa se mueve según su distancia ----------
export type CamK = [number, number, number, number, number?][];
const Ctx = React.createContext({ x: 540, y: 960, s: 1, r: 0 });
export const Cam: React.FC<{ t: number; k: CamK; hand?: number; children: React.ReactNode }> = ({ t, k, hand = 1, children }) => {
  const g = (j: number) => kf(t, k.map((q) => [q[0], (q[j] ?? 0) as number]));
  const v = { x: g(1) + S(t * 1.1) * 9 * hand + S(t * 2.3) * 3 * hand, y: g(2) + C(t * 0.9) * 8 * hand, s: g(3) * (1 + 0.012 * S(t * 0.8)), r: g(4) + S(t * 0.7) * 0.4 * hand };
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
};
export const Z: React.FC<{ d?: number; children: React.ReactNode; o?: number }> = ({ d = 1, children, o }) => { const c = React.useContext(Ctx); const s = Math.pow(c.s, d); return <g opacity={o} transform={`translate(540 960) rotate(${f1(c.r * 100) / 100}) scale(${s}) translate(${f1(-540 - (c.x - 540) * d)} ${f1(-960 - (c.y - 960) * d)})`}>{children}</g>; };

// ---------- gente: silueta con túnica, manto en la cabeza, sin cara ----------
export type Pose = { lean?: number; bow?: number; kneel?: number; f?: P2; b?: P2; walk?: number; hold?: number };
export const Man: React.FC<{ x: number; y: number; s?: number; p?: Pose; t: number; rim?: string; base?: string; side?: 1 | -1; flip?: boolean; r?: number; bare?: boolean; crown?: boolean; helm?: boolean; spear?: boolean; ro?: number; wind?: number; tint?: string; o?: number; band?: string; belt?: string }> = ({ band, belt, x, y, s = 1, p = {}, t, rim = "#BFD6FF", base = "#07090F", side = 1, flip, r = 0, bare, crown, helm, spear, ro = 1, wind = 0, tint, o = 1 }) => {
  const { lean = 0, bow = 0, kneel = 0, f = [12, 4], b = [-14, -6], walk = 0 } = p; const w = S(walk);
  const hy = -218 + kneel * 104, sh = rot(0, -172, lean), sx = sh[0], sy = hy + sh[1], hd = rot(0, -64, lean + bow); const hx = sx + hd[0], hY = sy + hd[1];
  const wv = (i: number) => S(t * 2.1 + i * 1.3) * 5 + wind * (10 + 6 * S(t * 5 + i)); const spread = 76 + Math.abs(w) * 26 + kneel * 40, off = -kneel * 30;
  const L = rot(-50, -6, lean), R = rot(50, -6, lean);
  const robe = cr([[sx + L[0], sy + L[1] + 8], [sx - 40 - L[0] * 0 - 6, (sy + hy) / 2 + 6], [-50 + off * 0.4, hy + 26], [-spread + off + wv(0), -26], [-spread * 0.86 + off + wv(1), 0], [-spread * 0.3 + off + wv(2) * 0.5, -9], [spread * 0.25 + wv(3) * 0.4, 0], [spread * 0.86 + wv(4) * 0.6, -4], [52 + kneel * 60, hy + 26], [sx + 46, (sy + hy) / 2], [sx + R[0], sy + R[1] + 8], [sx, sy - 14]], true, 7);
  const arm = (a: P2, k: number) => { const A = rot(0, 88, -a[0] + lean * 0.4), B = rot(0, 82, -a[1] + lean * 0.4), ox = sx + (k ? 30 : -28), oy = sy + 14; const e: P2 = [ox + A[0], oy + A[1]], h: P2 = [e[0] + B[0], e[1] + B[1]]; return { d: taper([[ox, oy], [(ox + e[0]) / 2, (oy + e[1]) / 2], e, [mx(e[0], h[0], 0.8), mx(e[1], h[1], 0.8)]], [23, 22, 22, 29]), h }; };
  const af = arm(f, 1), ab = arm(b, 0); const ha = lean + bow;
  const head = bare ? <g><ellipse cx={0} cy={0} rx={30} ry={37} /><path d="M-32 -6 C -40 -52 38 -56 33 -4 C 30 -24 -22 -28 -32 -6Z" /></g> : <path d="M-6 -46 C 24 -48 40 -22 37 8 C 36 30 46 52 58 74 L -56 80 C -46 52 -44 34 -42 10 C -42 -24 -30 -45 -6 -46Z" />;
  const G = (c: string, k = 0) => (<g fill={c} stroke={c} strokeWidth={k}><path d={ab.d} /><path d={robe} /><g transform={`translate(${f1(hx)} ${f1(hY)}) rotate(${ha})`}>{head}{helm && <path d="M-38 6 C -42 -56 42 -56 38 6 L 22 2 L 8 -10 L 0 26 L -8 -10 L -22 2Z M-5 -44 C -10 -84 34 -92 60 -56 C 36 -66 16 -58 5 -42Z" />}{crown && <path d="M-36 -26 L -44 -74 L -22 -54 L -2 -86 L 18 -54 L 40 -74 L 34 -26Z" />}</g><path d={af.d} /><circle cx={af.h[0]} cy={af.h[1]} r={12} /><circle cx={ab.h[0]} cy={ab.h[1]} r={12} />{spear && <path d={`M${af.h[0] - 4} 0 L ${af.h[0] - 4} -560 L ${af.h[0] - 16} -560 L ${af.h[0]} -628 L ${af.h[0] + 16} -560 L ${af.h[0] + 4} -560 L ${af.h[0] + 4} 0Z`} />}</g>);
  const id = `mn${gid(base + (tint ?? rim))}${side}`;
  return (<g transform={`translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <defs><linearGradient id={id} x1={side > 0 ? 0 : 1} y1="0.3" x2={side > 0 ? 1 : 0} y2="0"><stop offset="0%" stopColor={base} /><stop offset="58%" stopColor={base} /><stop offset="100%" stopColor={tint ?? rim} stopOpacity={1} /></linearGradient></defs>
    <g opacity={ro} transform={`translate(${side * 5} -3)`}>{G(rim, 1)}</g>{G(base)}
    <path d={robe} fill={`url(#${id})`} opacity={0.42 * ro} />
    <g stroke={rim} strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.28 * ro}>{[-0.5, -0.1, 0.35, 0.72].map((u, i) => <path key={i} d={`M${f1(u * 40 + sx * 0.5)} ${f1(hy + 14)} C ${f1(u * 60)} ${f1(hy * 0.6)} ${f1(u * 84 + wv(i))} ${f1(hy * 0.3)} ${f1(u * 92 + wv(i))} -12`} />)}<path d={`M-48 ${hy + 6} Q 0 ${hy + 22} 50 ${hy + 4}`} strokeWidth={6} opacity={0.9} /></g>
    {belt && <g fill={belt}><path d={`M-53 ${hy - 6} Q 0 ${hy + 14} 54 ${hy - 6} L 54 ${hy + 22} Q 0 ${hy + 42} -54 ${hy + 22}Z M10 ${hy + 26} L 34 ${hy + 22} L 42 ${hy + 130} L 16 ${hy + 134}Z`} /></g>}{band && <g transform={`translate(${f1(hx)} ${f1(hY)}) rotate(${ha})`}><path d="M-46 -8 C -54 -66 44 -74 44 -12 C 30 -28 -26 -28 -46 -8Z" fill={band} stroke={base} strokeWidth={3} /><path d="M-42 -20 C -10 -46 20 -46 40 -26 M-34 -42 C -8 -58 16 -58 32 -44" stroke={base} strokeWidth={3} fill="none" opacity={0.5} /></g>}
  </g>);
};

// ---------- alas con plumas ----------
const feather = (L: number, w: number, bend = 0.12) => `M0 0 C ${w} ${-L * 0.18} ${w * 1.05 + L * bend} ${-L * 0.72} ${L * bend} ${-L} C ${-w * 0.45 + L * bend * 0.4} ${-L * 0.8} ${-w * 0.85} ${-L * 0.3} 0 0Z`;
export const Wing: React.FC<{ side: 1 | -1; open?: number; t: number; c?: string; hi?: string; s?: number; ph?: number; n?: number; o?: number; torn?: boolean }> = ({ side, open = 1, t, c = "#8FB4FF", hi = "#FFFFFF", s = 1, ph = 0, n = 13, o = 1, torn }) => {
  const fl = S(t * 1.7 + ph) * 4; const id = `wg${gid(c + hi)}`;
  const row = (N: number, L0: number, L1: number, w: number, a0: number, a1: number, reach: number, k: number) => Array.from({ length: N }, (_, i) => { const u = i / (N - 1), a = mx(a0, a1, u) * mx(0.35, 1, open) + fl * (0.4 + u), bx = mx(0, reach, 1 - u) * mx(0.3, 1, open), by = -S((1 - u) * PI * 0.62) * reach * 0.62 * mx(0.7, 1, open); const L = mx(L0, L1, u) * (torn && (i * 7 + k) % 3 === 0 ? 0.62 : 1); return <path key={`${k}${i}`} d={feather(L, w)} transform={`translate(${f1(bx)} ${f1(by)}) rotate(${f1(a)})`} fill={`url(#${id})`} stroke={c} strokeWidth={1.6} strokeOpacity={0.55} />; });
  return (<g transform={`scale(${side * s} ${s})`} opacity={o}><defs><linearGradient id={id} x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor={hi} /><stop offset="50%" stopColor={hi} stopOpacity={0.92} /><stop offset="100%" stopColor={c} stopOpacity={0.55} /></linearGradient></defs>
    {row(n, 620, 300, 46, 34, 158, 300, 0)}{row(n - 2, 380, 210, 42, 30, 150, 285, 1)}{row(n - 4, 220, 130, 36, 24, 140, 268, 2)}
    <path d={cr([[-6, 20], [80 * open, -110], [200 * open, -176], [312 * open, -150], [214 * open, -128], [104 * open, -56], [20, 50]], true)} fill={hi} />
  </g>);
};
// ser de luz: túnica que fluye, alas de plumas, el rostro es luz pura
export const Angel: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; hi?: string; deep?: string; open?: number; glow?: number; f?: P2; b?: P2; wings?: boolean; six?: boolean; ph?: number; bow?: number; halo?: boolean; sash?: string; o?: number; cover?: number; n?: number; flip?: boolean; lean?: number }> = ({ x, y, s = 1, t, c = "#7FA8FF", hi = "#FFFFFF", deep = "#3E62B8", open = 1, glow = 1, f, b, wings = true, six, ph = 0, bow = 0, halo = true, sash, o = 1, cover = 0, n = 13, flip, lean = 0 }) => {
  const w = (i: number) => S(t * 1.8 + i * 1.1 + ph) * 12; const id = `an${gid(c + hi + deep)}`;
  const gown = cr([[-62, -640], [-84, -560], [-70, -430], [-110, -240], [-176 + w(0), -30], [-150 + w(1), 14], [-84 + w(2), -14], [-20 + w(3), 22], [52 + w(4), -12], [118 + w(5), 18], [178 + w(6), -34], [108, -240], [70, -430], [84, -560], [62, -640], [0, -662]], true, 6.5);
  const arm = (a: P2, k: number) => { const A = rot(0, 150, -a[0]), B = rot(0, 146, -a[1]), ox = k * 62, oy = -606; const e: P2 = [ox + A[0], oy + A[1]], h: P2 = [e[0] + B[0], e[1] + B[1]]; return <g key={k}><path d={taper([[ox, oy], [(ox + e[0]) / 2, (oy + e[1]) / 2], e, [mx(e[0], h[0], 0.82), mx(e[1], h[1], 0.82)]], [34, 34, 38, 52])} fill={`url(#${id}g)`} stroke={c} strokeWidth={2} strokeOpacity={0.6} /><ellipse cx={mx(e[0], h[0], 0.9)} cy={mx(e[1], h[1], 0.9)} rx={21} ry={27} fill={hi} /></g>; };
  return (<g transform={`translate(${f1(x)} ${f1(y)}) rotate(${lean}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <defs><LG id={`${id}g`} s={[[0, hi], [45, hi], [80, c], [100, deep, 0.75]]} /><LG id={`${id}h`} r s={[[0, "#FFFFFF"], [45, hi], [100, c, 0]]} /></defs>
    <Soft cx={0} cy={-520} rx={760} ry={860} c={c} o={0.42 * glow} /><Soft cx={0} cy={-640} rx={360} ry={400} c={hi} o={0.34 * glow} />
    {wings && <g transform="translate(0 -560)">{([-1, 1] as const).map((sd) => <g key={sd} transform={`translate(${sd * 34} 0)`}>{six && <g transform={`translate(0 90) rotate(${sd * 62})`}><Wing side={sd} open={open * 0.8} t={t} c={c} hi={hi} s={0.72} ph={ph + 2} n={n - 2} /></g>}<Wing side={sd} open={open} t={t} c={c} hi={hi} ph={ph} n={n} /></g>)}</g>}
    {b && arm(b, -1)}
    <path d={gown} fill={`url(#${id}g)`} />
    <g stroke={deep} fill="none" strokeLinecap="round" opacity={0.5}>{[-0.8, -0.42, -0.08, 0.3, 0.66].map((u, i) => <path key={i} d={`M${u * 50} -520 C ${u * 60} -360 ${u * 120 + w(i) * 0.5} -200 ${u * 160 + w(i)} -20`} strokeWidth={i % 2 ? 5 : 9} opacity={i % 2 ? 0.8 : 0.45} />)}</g>
    {sash && <path d="M-74 -440 Q 0 -400 74 -440 L 72 -408 Q 0 -368 -72 -408Z M20 -402 L 58 -180 L 22 -190 L 4 -396Z" fill={sash} />}
    {f && arm(f, 1)}
    <g transform={`translate(0 -712) rotate(${bow})`}>{halo && <ellipse cx={0} cy={-6} rx={104} ry={104} fill="none" stroke={hi} strokeWidth={6} opacity={0.75} />}<circle r={150} fill={`url(#${id}h)`} opacity={0.9 * glow} /><path d="M0 -66 C 40 -66 54 -30 48 8 C 44 40 24 62 0 66 C -24 62 -44 40 -48 8 C -54 -30 -40 -66 0 -66Z" fill="#FFFFFF" /></g>
    {six && cover > 0 && <g transform="translate(0 -690)" opacity={cover}>{([-1, 1] as const).map((sd) => <g key={sd} transform={`translate(${sd * mx(170, 96, cover)} 96) rotate(${sd * mx(20, -46, cover)})`}><Wing side={sd} open={0.35} t={t} c={c} hi={hi} s={0.5} ph={ph} n={9} /></g>)}</g>}
  </g>);
};
// ángel lejano (barato) para multitudes
export const AngelFar: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; o?: number; ph?: number }> = ({ x, y, s = 1, t, c = "#7FA4F0", o = 1, ph = 0 }) => { const w = S(t * 2 + ph) * 7, id = `af${gid(c)}`; return (<g transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`} opacity={o}><defs><LG id={id} s={[[0, "#FFFFFF"], [42, "#E4EDFF"], [100, c]]} /><LG id={`${id}w`} s={[[0, "#F4F8FF"], [55, c], [100, "#1E3480"]]} /></defs><Soft cx={0} cy={-120} rx={90} ry={110} c="#FFFFFF" o={0.35} />
  {[-1, 1].map((k) => <g key={k} fill={`url(#${id}w)`} stroke="#1E3480" strokeWidth={1.6}>{[0, 1, 2, 3].map((q) => <path key={q} d={`M${k * 8} -112 C ${k * (26 - q * 2)} ${-176 - w + q * 16} ${k * (62 - q * 3)} ${-206 - w + q * 34} ${k * (84 - q * 9)} ${-196 - w + q * 44} C ${k * (74 - q * 8)} ${-140 + q * 26} ${k * (46 - q * 5)} ${-92 + q * 16} ${k * 10} -78Z`} />)}</g>)}
  <path d="M-14 -122 C -18 -80 -26 -40 -34 0 Q -17 9 0 1 Q 17 9 34 0 C 26 -40 18 -80 14 -122Z" fill={`url(#${id})`} stroke="#1E3480" strokeWidth={1.4} /><path d="M-6 -100 L -14 -4 M6 -100 L 14 -4" stroke={c} strokeWidth={3} opacity={0.6} /><circle cy={-141} r={22} fill="none" stroke="#FFFFFF" strokeWidth={2.5} opacity={0.7} /><circle cy={-141} r={14} fill="#FFFFFF" /></g>); };

// ---------- la gloria: busto gigante hecho de luz; donde va el rostro solo hay luz que ciega ----------
export const Gloria: React.FC<{ x: number; y: number; s?: number; t: number; c?: string; hi?: string; deep?: string; dark?: string; face?: number; back?: boolean; o?: number }> = ({ x, y, s = 1, t, c = "#FFBE55", hi = "#FFF3D2", deep = "#8A4312", dark = "#1A0E1E", face = 1, back, o = 1 }) => {
  const id = `gl${gid(c + deep)}`; const w = (i: number) => S(t * 1.3 + i * 0.9) * 14;
  const lock = (k: number) => cr([[0, -338], [k * 140, -318], [k * 246, -190], [k * 272, 0], [k * (312 + w(k + 2)), 190], [k * (262 + w(k + 4)), 420], [k * 188, 372], [k * 176, 210], [k * 186, 60], [k * 176, -80], [k * 118, -214], [0, -286]], true);
  return (<g transform={`translate(${f1(x)} ${f1(y)}) scale(${s})`} opacity={o}>
    <defs><radialGradient id={`${id}b`} gradientUnits="userSpaceOnUse" cx={0} cy={0} r={1250}><stop offset="0%" stopColor={hi} /><stop offset="24%" stopColor={c} /><stop offset="48%" stopColor={deep} /><stop offset="100%" stopColor={dark} /></radialGradient><radialGradient id={`${id}l`} gradientUnits="userSpaceOnUse" cx={0} cy={-20} r={520}><stop offset="0%" stopColor={hi} /><stop offset="42%" stopColor={c} /><stop offset="100%" stopColor={deep} /></radialGradient></defs>
    <Soft cx={0} cy={0} rx={1300} ry={1400} c={c} o={0.55 * (0.4 + 0.6 * face)} /><Rays x={0} y={-10} t={t} c={hi} n={26} len={1900} o={0.35 + 0.65 * face} />
    <path d={cr([[-120, 230], [-300, 320], [-540, 450], [-690, 800], [-760, 1500], [760, 1500], [690, 800], [540, 450], [300, 320], [120, 230], [0, 270]], true)} fill={`url(#${id}b)`} />
    <g stroke={hi} fill="none" strokeLinecap="round">{[-0.9, -0.7, -0.48, -0.27, -0.09, 0.12, 0.31, 0.52, 0.72, 0.92].map((u, i) => <path key={i} d={`M${u * 190} 330 C ${u * 330} 520 ${u * 540 + w(i)} 760 ${u * 700 + w(i)} 1400`} strokeWidth={i % 2 ? 4 : 10} opacity={0.3} />)}</g>
    <path d="M-540 450 C -400 370 -240 330 -120 236 M540 450 C 400 370 240 330 120 236" stroke={hi} strokeWidth={9} fill="none" opacity={0.8} strokeLinecap="round" />
    {back && <g><path d={cr([[0, -346], [-150, -314], [-246, -176], [-262, 30], [-300 + w(1), 230], [-338 + w(2), 440], [-262, 486], [-216 + w(3), 580], [-130, 520], [-64 + w(4), 624], [6, 540], [78 + w(5), 618], [140, 522], [222 + w(6), 572], [268, 480], [340 + w(7), 432], [300 + w(8), 230], [262, 30], [246, -176], [150, -314]], true)} fill="#3A1A10" stroke={hi} strokeWidth={8} strokeOpacity={0.85} />
      <g fill="none" strokeLinecap="round">{Array.from({ length: 46 }, (_, i) => { const u = (i / 45) * 2 - 1, q = rnd(i + 3), e = 380 + q * 170; return <path key={i} d={`M${f1(u * 34)} ${-338 + Math.abs(u) * 10} C ${f1(u * 190)} ${-300 + Math.abs(u) * 70} ${f1(u * 262 + S(i) * 8)} ${-60} ${f1(u * 258 + S(t * 1.2 + i) * 6)} 120 S ${f1(u * 306 + S(t * 1.5 + i * 0.7) * 16)} ${f1(e - 130)} ${f1(u * 290 + S(t * 1.5 + i) * 18)} ${f1(e)}`} stroke={q > 0.72 ? hi : q > 0.38 ? c : deep} strokeWidth={q > 0.72 ? 5 : 3 + q * 9} opacity={0.35 + q * 0.6} />; })}</g></g>}
    {!back && <g opacity={0.35 + 0.65 * face}><path d="M0 -262 C 136 -258 190 -116 172 26 C 156 150 84 236 0 246 C -84 236 -156 150 -172 26 C -190 -116 -136 -258 0 -262Z" fill="#FFFFFF" filter="url(#cb16)" /></g>}
    {[-1, 1].map((k) => <path key={k} d={lock(k)} fill={`url(#${id}l)`} opacity={back ? 0 : 1} />)}
    <g stroke={hi} fill="none" strokeLinecap="round" opacity={0.75}>{Array.from({ length: 16 }, (_, i) => { const k = i < 8 ? -1 : 1, u = (i % 8) / 7; return <path key={i} d={`M${k * (6 + u * 30)} ${-330 + u * 14} C ${k * (130 + u * 104)} ${-300 + u * 60} ${k * (186 + u * 84)} ${-40 + u * 20} ${k * (192 + u * 96) + w(i)} ${280 + u * 60}`} strokeWidth={i % 3 ? 3 : 7} opacity={0.4 + 0.5 * rnd(i)} />; })}</g>
    {!back && <g><Soft cx={0} cy={-10} rx={760} ry={820} c="#FFFFFF" o={0.72 * face + 0.05 * S(t * 5)} /><Soft cx={0} cy={-10} rx={420} ry={460} c="#FFFFFF" o={0.95 * face} /></g>}
  </g>);
};
// mano gigante de luz: una sola forma, dedos con separación y volumen
export const LightHand: React.FC<{ x: number; y: number; s?: number; r?: number; t: number; c?: string; hi?: string; deep?: string; spread?: number; o?: number; flip?: boolean }> = ({ x, y, s = 1, r = 0, t, c = "#FFC05A", hi = "#FFF6E0", deep = "#7A3A0E", spread = 0.25, o = 1, flip }) => {
  const id = `hd${gid(c + deep)}`; const F: [number, number, number, number, number][] = [[-108, -120, 236, -13, 41], [-34, -146, 290, -4, 44], [44, -142, 270, 5, 43], [112, -108, 204, 15, 37]];
  const fin = (L: number, w: number) => `M${-w} 60 C ${-w * 1.1} ${-L * 0.25} ${-w * 0.86} ${-L * 0.5} ${-w * 0.9} ${-L * 0.72} C ${-w * 0.9} ${-L * 1.02} ${w * 0.9} ${-L * 1.02} ${w * 0.9} ${-L * 0.72} C ${w * 0.86} ${-L * 0.5} ${w * 1.1} ${-L * 0.25} ${w} 60Z`;
  const all = <g><path d={cr([[-96, 130], [-104, 300], [-170, 620], [-250, 1100], [250, 1100], [170, 620], [100, 300], [100, 130]], true)} /><path d={fin(222, 50)} transform={`translate(-118 74) rotate(${-46 - spread * 26})`} />{F.map(([a, b, L, q, w], i) => <path key={i} d={fin(L, w)} transform={`translate(${a} ${b}) rotate(${q * (0.35 + spread * 2.4)})`} />)}<path d={cr([[-152, -110], [-156, 10], [-140, 110], [-98, 190], [0, 206], [98, 186], [144, 84], [158, -30], [150, -100], [80, -130], [0, -146], [-80, -138]], true)} /></g>;
  return (<g transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <defs><linearGradient id={`${id}u`} gradientUnits="userSpaceOnUse" x1={-150} y1={-420} x2={120} y2={760}><stop offset="0%" stopColor="#FFFFFF" /><stop offset="30%" stopColor={hi} /><stop offset="58%" stopColor={c} /><stop offset="100%" stopColor={deep} /></linearGradient></defs>
    <Soft cx={0} cy={-40} rx={640} ry={720} c={c} o={0.5} />
    <g fill={deep} stroke={deep} strokeWidth={12} strokeLinejoin="round" opacity={0.85} transform="translate(-7 9)">{all}</g><g fill={`url(#${id}u)`}>{all}</g>
    <g stroke={deep} fill="none" strokeLinecap="round">{F.slice(0, 3).map(([a, b], i) => <path key={i} d={`M${mx(a, F[i + 1][0], 0.5)} ${mx(b, F[i + 1][1], 0.5) + 44} l ${(i - 1) * 9 * spread * 3} -62`} strokeWidth={6} opacity={0.6} />)}<path d="M-118 -28 C -60 -60 30 -66 122 -40" strokeWidth={5} opacity={0.32} /><path d="M-116 26 C -50 4 40 26 104 72" strokeWidth={5} opacity={0.32} /><path d="M-86 -66 C -44 10 -30 100 -52 178" strokeWidth={6} opacity={0.36} />{F.map(([a, b, L, q], i) => <g key={i} transform={`translate(${a} ${b}) rotate(${q * (0.35 + spread * 2.4)})`}>{[0.32, 0.56].map((u) => <path key={u} d={`M-22 ${-L * u} q 22 9 44 0`} strokeWidth={4} opacity={0.34} />)}</g>)}</g>
    <g stroke="#FFFFFF" fill="none" strokeLinecap="round" opacity={0.8}>{F.map(([a, b, L, q, w], i) => <path key={i} transform={`translate(${a} ${b}) rotate(${q * (0.35 + spread * 2.4)})`} d={`M${w * 0.62} ${-L * 0.2} L ${w * 0.6} ${-L * 0.74}`} strokeWidth={7} opacity={0.7 + 0.2 * S(t * 2 + i)} />)}</g>
  </g>);
};

// ---------- el enemigo: silueta alta, cuernos, manto rasgado, ojos encendidos ----------
export const Satan: React.FC<{ x: number; y: number; s?: number; t: number; rim?: string; eye?: string; open?: number; f?: P2; look?: number; o?: number; flip?: boolean; bow?: number; wings?: number; r?: number }> = ({ x, y, s = 1, t, rim = "#FF2A1E", eye = "#FF3A22", open = 0.35, f, look = 0, o = 1, flip, bow = 0, wings = 1, r = 0 }) => {
  const w = (i: number) => S(t * 1.5 + i * 1.7) * 12;
  const cloak = `M-34 -742 L -96 -700 L -196 -724 L -140 -620 C -134 -560 -122 -480 -126 -420 C -140 -300 -186 -180 -230 ${-10 + w(0)} L -190 ${-70 + w(1)} L -160 ${20 + w(2)} L -112 ${-60 + w(3)} L -70 ${26 + w(4)} L -20 ${-50 + w(5)} L 30 ${24 + w(6)} L 74 ${-62 + w(1)} L 120 ${18 + w(3)} L 158 ${-66 + w(2)} L 226 ${-6 + w(5)} C 186 -180 140 -300 126 -420 C 122 -480 134 -560 140 -620 L 196 -724 L 96 -700 L 34 -742 L 0 -690Z`;
  const wg = (k: number) => { const q = open; return <g key={k} transform={`translate(${k * 60} -640) scale(${k} 1) rotate(${mx(28, -8, q) + S(t * 1.6) * 2})`}><path d={`M0 0 C 90 -170 230 -260 ${360 + 120 * q} ${-300 - 60 * q} C 330 -190 372 -120 ${470 + 70 * q} -40 C 380 -60 330 10 360 130 C 290 60 230 90 226 210 C 170 120 90 120 40 200Z`} fill="#0A0406" stroke={rim} strokeWidth={4} strokeOpacity={0.75} strokeLinejoin="round" /><g stroke={rim} strokeWidth={3} opacity={0.35} fill="none"><path d={`M10 10 Q 200 -170 ${360 + 120 * q} ${-300 - 60 * q}`} /><path d={`M10 14 Q 230 -80 ${470 + 70 * q} -40`} /><path d="M10 20 Q 190 20 360 130" /><path d="M10 26 Q 130 90 226 210" /></g></g>; };
  const arm = (a: P2) => { const A = rot(0, 150, -a[0]), B = rot(0, 160, -a[1]); const e: P2 = [74 + A[0], -652 + A[1]], h: P2 = [e[0] + B[0], e[1] + B[1]]; const an = (Math.atan2(B[1], B[0]) * 180) / PI; return <g><path d={taper([[60, -648], [mx(74, e[0], 0.5), mx(-652, e[1], 0.5)], e, [mx(e[0], h[0], 0.5), mx(e[1], h[1], 0.5)], [mx(e[0], h[0], 0.95), mx(e[1], h[1], 0.95)]], [30, 27, 19, 15, 10])} fill="#080305" stroke={rim} strokeWidth={4} strokeOpacity={0.8} /><g transform={`translate(${h[0]} ${h[1]}) rotate(${an})`}>{[-34, -14, 6, 26].map((q, i) => <path key={i} d={`M-6 ${i * 5 - 8} Q 40 ${q * 0.8 - 6} 74 ${q} Q 40 ${q * 0.8 + 8} -6 ${i * 5 - 2}Z`} fill="#0A0406" stroke={rim} strokeWidth={2.5} />)}</g></g>; };
  return (<g transform={`translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    <Soft cx={0} cy={-560} rx={640} ry={760} c={rim} o={0.2} />
    {wings > 0 && <g opacity={wings}>{[-1, 1].map(wg)}</g>}
    {f && arm(f)}{f && <g transform="scale(-1 1)">{arm([f[0] * 0.8, f[1] * 0.72])}</g>}
    <path d={cloak} fill="#080305" stroke={rim} strokeWidth={5} strokeOpacity={0.85} strokeLinejoin="round" />
    <g stroke={rim} fill="none" opacity={0.22} strokeWidth={5}>{[-0.7, -0.3, 0.12, 0.5].map((u, i) => <path key={i} d={`M${u * 100} -620 C ${u * 150} -420 ${u * 200} -220 ${u * 250 + w(i)} -60`} />)}</g>
    <g transform={`translate(0 -770) rotate(${bow})`}>
      <path d="M-44 -62 C -110 -96 -150 -170 -128 -262 C -112 -190 -72 -148 -14 -118Z M44 -62 C 110 -96 150 -170 128 -262 C 112 -190 72 -148 14 -118Z" fill="#12060A" stroke={rim} strokeWidth={4} strokeLinejoin="round" />
      <path d="M0 -128 C 56 -128 76 -78 66 -22 C 60 22 34 74 0 96 C -34 74 -60 22 -66 -22 C -76 -78 -56 -128 0 -128Z" fill="#080305" stroke={rim} strokeWidth={4} />
      {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 27 + look * 10} -26)`}><Soft cx={0} cy={0} rx={96} ry={70} c={eye} o={0.95} /><path d={`M${-k * 17} 8 Q 0 -12 ${k * 21} -13 Q ${k * 12} 10 ${-k * 17} 8Z`} fill="#FFD9A0" stroke={eye} strokeWidth={3} /></g>)}
    </g>
  </g>);
};

// ---------- fuego vivo: lenguas curvas en 4 capas + llamas sueltas ----------
export const Flames: React.FC<{ x0: number; x1: number; y: number; h: number; t: number; n?: number; seed?: number; pal?: [string, string, string, string]; o?: number; sp?: number }> = ({ x0, x1, y, h, t, n = 9, seed = 1, pal = ["#A81C06", "#F0560E", "#FFA62E", "#FFF0B0"], o = 1, sp = 1 }) => {
  const id = `fl${gid(pal.join(""))}`; const W = x1 - x0, base = Math.min(40, h * 0.07);
  const tongue = (cx: number, w: number, H: number, ph: number, v: number) => { const a = S(t * v + ph), b = S(t * v * 0.73 + ph * 1.7), c = S(t * v * 1.31 + ph * 0.6); return `M${f1(cx - w)} ${f1(y + base)} C ${f1(cx - w * 1.25)} ${f1(y - H * 0.24)} ${f1(cx - w * (0.95 - 0.5 * a))} ${f1(y - H * 0.42)} ${f1(cx - w * (0.42 - 0.6 * b))} ${f1(y - H * 0.62)} C ${f1(cx - w * (0.12 - 0.8 * b))} ${f1(y - H * 0.78)} ${f1(cx + w * (0.05 + 0.9 * c))} ${f1(y - H * 0.86)} ${f1(cx + w * (0.2 + 1.05 * c))} ${f1(y - H)} C ${f1(cx + w * (0.55 + 0.7 * c))} ${f1(y - H * 0.8)} ${f1(cx + w * (0.95 + 0.4 * b))} ${f1(y - H * 0.62)} ${f1(cx + w * (0.72 + 0.4 * a))} ${f1(y - H * 0.42)} C ${f1(cx + w * 1.1)} ${f1(y - H * 0.3)} ${f1(cx + w * 1.25)} ${f1(y - H * 0.18)} ${f1(cx + w)} ${f1(y + base)}Z`; };
  return (<g opacity={o}><defs>{pal.map((c, k) => <linearGradient key={k} id={`${id}${k}${Math.round(y)}`} gradientUnits="userSpaceOnUse" x1={0} y1={y - h} x2={0} y2={y}><stop offset="0%" stopColor={c} stopOpacity={0.1} /><stop offset="30%" stopColor={c} stopOpacity={0.85} /><stop offset="100%" stopColor={pal[Math.min(3, k + 1)]} /></linearGradient>)}</defs>
    {[0, 1, 2, 3].map((k) => { const N = n + k, w = (W / N) * 0.86, H = h * [1, 0.8, 0.58, 0.34][k]; return <g key={k} fill={`url(#${id}${k}${Math.round(y)})`}>{Array.from({ length: N }, (_, i) => { const q = i + k * 37 + seed * 11; return <path key={i} d={tongue(x0 + ((i + 0.5) / N) * W + (rnd(q) - 0.5) * w * 0.7, w * (0.8 + rnd(q + 1) * 0.5), H * (0.55 + 0.45 * rnd(q + 2)) * (0.9 + 0.1 * S(t * 6 * sp + q)), rnd(q + 3) * 6.28, (3 + rnd(q + 4) * 2.4) * sp)} />; })}</g>; })}
    {Array.from({ length: Math.round(n * 0.8) }, (_, i) => { const l = (t * (0.55 + rnd(i + seed) * 0.4) * sp + rnd(i + 5)) % 1, x = x0 + rnd(i * 3 + seed) * W + S(t * 3 + i) * 20, z = (1 - l) * (18 + rnd(i) * 26); return <path key={i} d={`M0 ${z} C ${-z * 0.9} ${z * 0.2} ${-z * 0.3} ${-z * 0.6} ${S(t * 6 + i) * z * 0.6} ${-z * 1.7} C ${z * 0.4} ${-z * 0.4} ${z * 0.9} ${z * 0.2} 0 ${z}Z`} transform={`translate(${f1(x)} ${f1(y - h * (0.62 + l * 0.5))})`} fill={pal[1 + (i % 2)]} opacity={(1 - l) * 0.85} />; })}
  </g>);
};
export const Sparks: React.FC<{ t: number; n?: number; c?: string; x0?: number; x1?: number; y0?: number; y1?: number; v?: number; seed?: number }> = ({ t, n = 50, c = "#FFB04A", x0 = -100, x1 = 1180, y0 = 0, y1 = 1900, v = 260, seed = 0 }) => <g>{Array.from({ length: n }, (_, i) => { const H = y1 - y0, l = ((t * v * (0.5 + rnd(i + seed)) + rnd(i + 3 + seed) * H) % H) / H; const x = x0 + rnd(i + 11 + seed) * (x1 - x0) + S(t * 2 + i) * 40 * l; const r = 1.5 + rnd(i + 5) * 4; return <path key={i} d={`M${f1(x)} ${f1(y1 - l * H)} l ${f1(S(t * 3 + i) * 5)} ${f1(-8 - r * 4)}`} stroke={c} strokeWidth={r} strokeLinecap="round" opacity={(1 - l) * 0.9} />; })}</g>;

// ---------- cadena de acero que sigue cualquier camino ----------
export const Chain: React.FC<{ p: P2[]; k?: number; size?: number; t?: number; c?: string; glow?: string }> = ({ p, k = 1, size = 46, c = "#C9D3E6", glow }) => {
  const seg: number[] = [0]; for (let i = 1; i < p.length; i++) seg.push(seg[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T = seg[seg.length - 1], pt = size * 1.12, N = Math.floor((T * k) / pt);
  const at = (d: number): [number, number, number] => { let i = 1; while (i < p.length - 1 && seg[i] < d) i++; const u = (d - seg[i - 1]) / (seg[i] - seg[i - 1] || 1); return [mx(p[i - 1][0], p[i][0], u), mx(p[i - 1][1], p[i][1], u), (Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]) * 180) / PI]; };
  const L = Array.from({ length: N + 1 }, (_, i) => ({ i, q: at(i * pt) }));
  const one = ({ i, q }: { i: number; q: [number, number, number] }) => <g key={i} transform={`translate(${f1(q[0])} ${f1(q[1])}) rotate(${f1(q[2])})`}>{i % 2 ? <g><rect x={-size * 0.72} y={-size * 0.17} width={size * 1.44} height={size * 0.34} rx={size * 0.17} fill="#10141E" /><rect x={-size * 0.66} y={-size * 0.115} width={size * 1.32} height={size * 0.23} rx={size * 0.11} fill={c} /><rect x={-size * 0.5} y={-size * 0.09} width={size} height={size * 0.06} rx={3} fill="#FFFFFF" opacity={0.9} /></g> : <g fill="none"><rect x={-size * 0.7} y={-size * 0.42} width={size * 1.4} height={size * 0.84} rx={size * 0.42} stroke="#10141E" strokeWidth={size * 0.34} /><rect x={-size * 0.7} y={-size * 0.42} width={size * 1.4} height={size * 0.84} rx={size * 0.42} stroke={c} strokeWidth={size * 0.21} /><path d={`M${-size * 0.36} ${-size * 0.46} L ${size * 0.36} ${-size * 0.46}`} stroke="#FFFFFF" strokeWidth={size * 0.07} strokeLinecap="round" /></g>}</g>;
  return <g>{glow && <path d={cr(p)} stroke={glow} strokeWidth={size * 2.4} fill="none" opacity={0.16} strokeLinecap="round" />}{L.filter((q) => !(q.i % 2)).map(one)}{L.filter((q) => q.i % 2).map(one)}</g>;
};
export const arcPts = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 24): P2[] => Array.from({ length: n }, (_, i) => { const a = mx(a0, a1, i / (n - 1)); return [cx + C(a) * rx, cy + S(a) * ry]; });

// ---------- dragón: cabeza de frente por planos, cuernos, cuello con placas ----------
const HALF = { horn: "M62 -196 C 150 -236 232 -330 236 -486 C 330 -372 322 -208 176 -116Z", horn2: "M150 -128 C 250 -150 330 -200 366 -286 C 400 -190 330 -86 196 -56Z", sp1: "M184 -40 L 330 -60 L 196 24Z", sp2: "M180 30 L 304 62 L 168 96Z", sp3: "M158 100 L 252 172 L 132 160Z", skull: "M0 -226 L 62 -204 L 150 -140 L 190 -60 L 184 40 L 150 130 L 96 176 L 0 190Z", brow: "M22 -84 L 92 -132 L 200 -112 L 172 -58 L 96 -52 L 34 -30Z", cheek: "M96 -40 L 178 -48 L 172 48 L 138 120 L 92 104Z", sn1: "M0 -120 L 34 -54 L 62 40 L 84 128 L 52 182 L 0 196Z", sn2: "M0 -120 L 20 -50 L 26 60 L 20 150 L 0 176Z" };
export const DragonHead: React.FC<{ x: number; y: number; s?: number; t: number; open?: number; r?: number; eye?: string; c?: [string, string, string, string]; rim?: string; look?: number; rage?: number; o?: number; cu?: number }> = ({ cu = 0, x, y, s = 1, t, open = 0.2, r = 0, eye = "#FFC23A", c = ["#2A0407", "#5E0A0E", "#A0161A", "#E2432C"], rim = "#FF6A3E", look = 0, rage = 0, o = 1 }) => {
  const j = open * 150; const id = `dr${gid(c.join(""))}`;
  const side = (k: number) => (<g key={k} transform={`scale(${k} 1)`}>{cu !== 1 && <g><path d={HALF.horn} fill={`url(#${id}h)`} stroke="#160205" strokeWidth={5} strokeLinejoin="round" />{[0.2, 0.38, 0.56, 0.74].map((u) => <path key={u} d={`M${mx(120, 236, u)} ${mx(-196, -400, u)} Q ${mx(190, 268, u)} ${mx(-190, -380, u)} ${mx(210, 296, u)} ${mx(-150, -340, u)}`} stroke="#160205" strokeWidth={5} fill="none" opacity={0.55} />)}</g>}{cu === 0 && <path d={HALF.horn2} fill={`url(#${id}h)`} stroke="#160205" strokeWidth={5} strokeLinejoin="round" />}{[HALF.sp1, HALF.sp2, HALF.sp3].map((d, i) => <path key={i} d={d} fill={c[2]} stroke="#160205" strokeWidth={5} strokeLinejoin="round" />)}</g>);
  const front = (k: number) => (<g key={k} transform={`scale(${k} 1)`}><path d={HALF.skull} fill={c[1]} /><path d="M0 -226 L 62 -204 L 150 -140 L 190 -60 L 184 40 L 150 130 L 96 176" stroke="#160205" strokeWidth={6} fill="none" strokeLinejoin="round" /><path d={HALF.cheek} fill={k > 0 ? c[2] : c[1]} opacity={0.95} /><g fill="none" stroke={c[0]} strokeWidth={5} opacity={0.8}>{[0, 1, 2].map((q) => [0, 1].map((m) => <path key={`${q}${m}`} d={`M${108 + m * 32} ${-4 + q * 34} q 16 18 32 0`} />))}{[0, 1, 2].map((q) => <path key={q} d={`M${10 + q * 34} ${-176 + q * 18} q 16 20 34 4`} />)}</g>
    <path d={HALF.sn1} fill={k > 0 ? c[3] : c[2]} /><path d={HALF.sn2} fill={k > 0 ? "#FF7A4A" : c[3]} opacity={0.85} />
    <ellipse cx={38} cy={140} rx={13} ry={20} fill="#120204" transform="rotate(24 38 140)" /><Soft cx={38} cy={136} rx={34} ry={34} c="#FF7A2A" o={0.5 + 0.4 * rage} />
    <Soft cx={108} cy={-48} rx={120} ry={84} c={eye} o={0.7 + rage * 0.3} /><path d="M50 -22 Q 100 -86 168 -76 Q 146 -16 50 -22Z" fill="#160205" /><path d="M58 -26 Q 102 -76 158 -70 Q 138 -24 58 -26Z" fill={eye} /><path d={`M${108 + look * 12 * k} -70 Q ${120 + look * 12 * k} -48 ${108 + look * 12 * k} -26 Q ${97 + look * 12 * k} -48 ${108 + look * 12 * k} -70Z`} fill="#160205" /><circle cx={90 + look * 10 * k} cy={-56} r={6} fill="#FFFFFF" opacity={0.9} />
    <path d={HALF.brow} fill={k > 0 ? c[3] : c[2]} stroke="#160205" strokeWidth={5} strokeLinejoin="round" /></g>);
  return (<g transform={`translate(${f1(x)} ${f1(y)}) rotate(${r}) scale(${s})`} opacity={o}>
    <defs><LG id={`${id}h`} s={[[0, "#F2D9B0"], [45, "#8A5A44"], [100, "#2A0A0A"]]} /><LG id={`${id}m`} s={[[0, "#FFE9A0"], [40, "#FF7A1E"], [100, "#5A0806"]]} /></defs>
    <Soft cx={0} cy={-20} rx={620} ry={620} c={rim} o={0.26 + rage * 0.2} />
    {[-1, 1].map(side)}{cu === 1 && <g><path d="M-52 -196 C -46 -290 -30 -390 24 -480 C 34 -390 50 -290 52 -196Z" fill={`url(#${id}h)`} stroke="#160205" strokeWidth={5} strokeLinejoin="round" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-44 + i * 9} ${-240 - i * 46} q 40 22 ${84 - i * 14} 4`} stroke="#160205" strokeWidth={5} fill="none" opacity={0.55} />)}</g>}
    <path d={`M-118 130 L -96 ${196 + j} L -48 ${262 + j} L 0 ${276 + j} L 48 ${262 + j} L 96 ${196 + j} L 118 130Z`} fill={c[1]} stroke="#160205" strokeWidth={6} strokeLinejoin="round" />
    {open > 0.02 && <g><path d={`M-92 150 L -76 ${176 + j} L 0 ${214 + j} L 76 ${176 + j} L 92 150Z`} fill="#1A0305" /><path d={`M-70 160 L -54 ${170 + j} L 0 ${198 + j} L 54 ${170 + j} L 70 160Z`} fill={`url(#${id}m)`} opacity={0.45 + rage * 0.5} />{[-62, -34, 34, 62].map((q, i) => <path key={i} d={`M${q - 13} ${194 + j - Math.abs(q) * 0.3} L ${q} ${138 + j * 0.86} L ${q + 13} ${194 + j - Math.abs(q) * 0.3}Z`} fill="#FFF2DA" />)}</g>}
    {[-1, 1].map(front)}
    {[-70, -46, -20, 20, 46, 70].map((q, i) => <path key={i} d={`M${q - 12} ${186 - Math.abs(q) * 0.25} L ${q} ${(Math.abs(q) === 46 ? 262 : 228) - Math.abs(q) * 0.2} L ${q + 12} ${186 - Math.abs(q) * 0.25}Z`} fill="#FFF2DA" stroke="#160205" strokeWidth={2.5} />)}
    <path d="M0 -226 L 62 -204 L 150 -140 L 190 -60 M184 -40 L 330 -60 M62 -196 C 150 -236 232 -330 236 -486" stroke={rim} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>);
};
// cuerpo de serpiente gigante con placas del vientre y púas
export const Coil: React.FC<{ p: P2[]; w: (u: number) => number; c?: [string, string, string, string]; rim?: string; spikes?: boolean; belly?: string }> = ({ p, w, c = ["#2A0407", "#5E0A0E", "#A0161A", "#E2432C"], rim = "#FF6A3E", spikes = true, belly = "#D8843C" }) => {
  const n = p.length, N = p.map((q, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }), W = p.map((_, i) => w(i / (n - 1)));
  const o = (k: number): P2[] => p.map((q, i) => [q[0] + N[i][0] * W[i] * k, q[1] + N[i][1] * W[i] * k]); const band = (a: number, b: number) => cr([...o(a), ...o(b).reverse()], true);
  return (<g>{spikes && p.map((q, i) => i % 2 === 0 && i > 0 && i < n - 1 ? <path key={i} d={`M${f1(q[0] + N[i][0] * W[i] * 0.9 - N[i][1] * W[i] * 0.3)} ${f1(q[1] + N[i][1] * W[i] * 0.9 + N[i][0] * W[i] * 0.3)} L ${f1(q[0] + N[i][0] * W[i] * 1.75)} ${f1(q[1] + N[i][1] * W[i] * 1.75)} L ${f1(q[0] + N[i][0] * W[i] * 0.9 + N[i][1] * W[i] * 0.3)} ${f1(q[1] + N[i][1] * W[i] * 0.9 - N[i][0] * W[i] * 0.3)}Z`} fill={c[2]} stroke="#160205" strokeWidth={4} strokeLinejoin="round" /> : null)}
    <path d={band(1.05, -1.05)} fill="#160205" /><path d={band(1, -1)} fill={c[1]} /><path d={band(0.98, 0.35)} fill={c[2]} /><path d={band(0.95, 0.72)} fill={rim} opacity={0.75} /><path d={band(-0.3, -0.98)} fill={belly} opacity={0.62} /><path d={band(-0.72, -1)} fill="#160205" opacity={0.45} />
    <g stroke="#160205" fill="none" opacity={0.55}>{p.map((q, i) => i > 0 && i < n - 1 ? <g key={i}><path d={`M${f1(q[0] - N[i][0] * W[i] * 0.3)} ${f1(q[1] - N[i][1] * W[i] * 0.3)} L ${f1(q[0] - N[i][0] * W[i] * 0.98)} ${f1(q[1] - N[i][1] * W[i] * 0.98)}`} strokeWidth={5} />{[0.1, 0.5].map((k) => <path key={k} d={`M${f1(q[0] + N[i][0] * W[i] * (k - 0.15))} ${f1(q[1] + N[i][1] * W[i] * (k - 0.15))} q ${f1(N[i][0] * W[i] * 0.2 - N[i][1] * W[i] * 0.3)} ${f1(N[i][1] * W[i] * 0.2 + N[i][0] * W[i] * 0.3)} ${f1(N[i][0] * W[i] * 0.4)} ${f1(N[i][1] * W[i] * 0.4)}`} strokeWidth={4} />)}</g> : null)}</g>
  </g>);
};
export const BatWing: React.FC<{ x: number; y: number; k: 1 | -1; s?: number; t: number; open?: number; c?: string; rim?: string }> = ({ x, y, k, s = 1, t, open = 1, c = "#3A060A", rim = "#FF5A34" }) => <g transform={`translate(${x} ${y}) scale(${k * s} ${s}) rotate(${mx(50, 0, open) + S(t * 1.5) * 4})`}><path d="M0 0 C 120 -260 330 -420 640 -520 C 600 -360 660 -250 860 -170 C 700 -160 620 -60 660 130 C 540 40 420 70 390 230 C 300 120 140 110 30 200Z" fill={c} stroke={rim} strokeWidth={6} strokeLinejoin="round" /><g stroke={rim} strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round"><path d="M10 10 Q 280 -260 640 -520" /><path d="M10 20 Q 380 -150 860 -170" /><path d="M10 30 Q 340 -20 660 130" /><path d="M10 40 Q 220 60 390 230" /></g></g>;

// ---------- tierra, roca, piedra ----------
export const ridge = (seed: number, y: number, amp: number, x0 = -900, x1 = 1980, n = 26, peak?: [number, number, number]) => { let d = `M${x0} 3200 L ${x0} ${y}`; for (let i = 0; i <= n; i++) { const x = mx(x0, x1, i / n); const pk = peak ? peak[1] * Math.exp(-Math.pow((x - peak[0]) / peak[2], 2)) : 0; d += ` L ${f1(x + (rnd(seed + i * 3) - 0.5) * 40)} ${f1(y - pk - (rnd(seed + i) - 0.5) * amp * 2 * (peak ? 0.4 + pk / (peak[1] || 1) : 1))}`; } return d + ` L ${x1} 3200Z`; };
export const Rock: React.FC<{ d: string; c?: string; lit?: string; id: string; o?: number; x?: boolean }> = ({ d, c = "#0A0D16", lit = "#3A4668", id, o = 1, x }) => <g><defs><LG id={`rk${id}`} x={x} s={[[0, lit], [26, c], [100, "#030408"]]} /></defs><path d={d} fill={`url(#rk${id})`} stroke={lit} strokeWidth={3} strokeOpacity={0.6 * o} strokeLinejoin="round" /></g>;
export const Wall: React.FC<{ x: number; y: number; w: number; h: number; c?: string; l?: string; bw?: number; bh?: number; seed?: number }> = ({ x, y, w, h, c = "#1A1214", l = "#3A2826", bw = 170, bh = 92, seed = 1 }) => <g>{Array.from({ length: Math.ceil(h / bh) }, (_, r) => Array.from({ length: Math.ceil(w / bw) + 1 }, (_, q) => { const k = rnd(seed + r * 13 + q * 7); return <rect key={`${r}${q}`} x={f1(x + q * bw - (r % 2) * bw * 0.5 + 3)} y={y + r * bh + 3} width={bw - 6} height={bh - 6} rx={9} fill={k > 0.6 ? l : c} opacity={0.55 + k * 0.45} />; }))}</g>;
export const Shock: React.FC<{ x: number; y: number; p: number; c?: string; r?: number; flat?: number; w?: number }> = ({ x, y, p, c = "#FFF2D0", r = 900, flat = 1, w = 26 }) => (p <= 0 || p >= 1 ? null : <g opacity={1 - p}>{[1, 0.72].map((k) => <ellipse key={k} cx={x} cy={y} rx={r * p * k} ry={r * p * flat * k} stroke={c} strokeWidth={w * (1 - p) * k + 2} fill="none" />)}{Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 6.28 + rnd(i), d1 = r * p * (0.5 + rnd(i + 2) * 0.6), d2 = d1 + 40 + 60 * rnd(i); return <path key={i} d={`M${f1(x + C(a) * d1)} ${f1(y + S(a) * d1 * flat)} L ${f1(x + C(a) * d2)} ${f1(y + S(a) * d2 * flat)}`} stroke={c} strokeWidth={5} strokeLinecap="round" />; })}</g>);
export const Bolt: React.FC<{ x: number; y0?: number; y1: number; on: number; seed?: number; c?: string }> = ({ x, y0 = -200, y1, on, seed = 1, c = "#EAF2FF" }) => { if (on <= 0.02) return null; const n = 11; let d = `M${x} ${y0}`; for (let i = 1; i <= n; i++) d += ` L ${f1(x + (rnd(seed + i) - 0.5) * 220 * (1 - i / (n + 4)))} ${f1(mx(y0, y1, i / n))}`; return <g opacity={on}><path d={d} stroke={c} strokeWidth={34} opacity={0.2} fill="none" strokeLinejoin="round" /><path d={d} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinejoin="round" /></g>; };
export const Full: React.FC<{ c: string; o?: number }> = ({ c, o = 1 }) => (o <= 0.004 ? null : <rect x={-40} y={-40} width={1160} height={2000} fill={c} opacity={o} />);
export const Stars: React.FC<{ t: number; n?: number; h?: number; c?: string }> = ({ t, n = 90, h = 1500, c = "#FFFFFF" }) => <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={f1(rnd(i) * 1500 - 210)} cy={f1(rnd(i + 40) * h - 100)} r={f1(0.8 + rnd(i + 9) * 2.4)} fill={c} opacity={0.35 + 0.5 * Math.abs(S(t * (0.6 + rnd(i)) + i))} />)}</g>;

// ---------- subtítulos: preset básico aprobado (Inter blanco, rojo solo en lo esencial) ----------
const h = typeof document !== "undefined" ? delayRender("inter") : 0;
if (typeof document !== "undefined") Promise.all([800, 900].map((w) => new FontFace("InterZK", `url(${staticFile(`fonts/inter-latin-${w}-normal.woff2`)})`, { weight: String(w) }).load().then((f) => (document as any).fonts.add(f)))).then(() => continueRender(h)).catch(() => continueRender(h));
export type Sub = { s: number; e: number; l: string[]; r?: string[]; z?: number; t?: number[] };
// subtítulos: cada palabra nace con la voz (sube desenfocada y se enfoca); la roja golpea y la cruza un destello. `full` = frase quieta y completa (miniatura)
const Subs: React.FC<{ t: number; subs: Sub[]; y: number; full?: number }> = ({ t, subs, y, full }) => {
  const b = full !== undefined ? subs[full] : subs.find((q) => t >= q.s - 0.07 && t < q.e - 0.07) ?? undefined; if (!b) return null; const z = b.z ?? 86, still = full !== undefined;
  const nx = subs[subs.indexOf(b) + 1], gap = !nx || nx.s - b.e > 0.05, end = b.e - 0.07, out = still ? 0 : ei(t, end - (gap ? 0.16 : 0.09), end); const life = still ? 0.5 : cl((t - b.s) / Math.max(0.6, b.e - b.s));
  let k = -1; const SH = "0 3px 10px rgba(0,0,0,.75), 0 0 34px rgba(0,0,0,.65)";
  return (<div style={{ position: "absolute", left: 40, width: 1000, top: y, transform: `translateY(${f1(-26 * out)}px) scale(${(0.985 + 0.035 * life + 0.03 * out).toFixed(4)})`, transformOrigin: "50% 50%", opacity: 1 - out, filter: out > 0.02 ? `blur(${f1(9 * out)}px)` : undefined, textAlign: "center", fontFamily: "InterZK", fontWeight: 800, fontSize: z, lineHeight: 1.06, letterSpacing: "-0.045em", color: "#F4F3F6", textShadow: SH }}>
    {b.l.map((ln, i) => { const ws = ln.split(" "); return <div key={i} style={{ whiteSpace: "nowrap" }}>{ws.map((w, j) => { k++; const red = (b.r ?? []).includes(w.toLowerCase().replace(/[^a-záéíóúñü0-9]/g, "")), t0 = (b.t?.[k] ?? b.s) - 0.07, d = red ? 0.3 : 0.24; const u = still ? 1 : cl((t - t0) / d), e = u >= 1 ? 1 : 1 - Math.pow(2, -9 * u), hit = still ? 1 : back(t, t0, t0 + 0.34);
      const sc = red ? mx(1.34, 1, hit) : mx(0.9, 1, e), ty = red ? 0 : (1 - e) * z * 0.62, bl = (1 - e) * (red ? 20 : 13), op = cl(u * (red ? 3.2 : 2.6)), fl = still ? 0 : pulse(t, t0 + 0.1, 0.55), sw = still ? 2 : (t - t0 - 0.16) / 0.5;
      return <React.Fragment key={j}><span style={{ display: "inline-block", position: "relative", transform: `translateY(${f1(ty)}px) scale(${sc.toFixed(4)}) rotate(${f1((1 - e) * (red ? 0 : 3))}deg)`, transformOrigin: "50% 80%", opacity: op, filter: bl > 0.3 ? `blur(${f1(bl)}px)` : undefined, ...(red ? { color: "#FF2A24", fontWeight: 900, textShadow: `0 2px 5px rgba(0,0,0,.9), 0 0 ${f1(26 + 34 * fl)}px rgba(${Math.round(208 + 47 * fl)},${Math.round(10 + 40 * fl)},14,${(0.6 + 0.4 * fl).toFixed(2)})` } : {}) }}>{w}
        {red && sw > 0 && sw < 1 && <span aria-hidden style={{ position: "absolute", left: 0, top: 0, color: "transparent", textShadow: "none", backgroundImage: "linear-gradient(105deg, rgba(255,255,255,0) 40%, rgba(255,244,226,.95) 50%, rgba(255,255,255,0) 60%)", backgroundSize: "300% 100%", backgroundPosition: `${f1(100 - 100 * sw)}% 0`, WebkitBackgroundClip: "text", backgroundClip: "text" }}>{w}</span>}</span>{j < ws.length - 1 ? " " : ""}</React.Fragment>; })}</div>; })}
  </div>);
};

// ---------- película ----------
export type Shot = { at: number; tr?: "cut" | "fade" | "flash" | "whip" | "push" | "iris" | "dark"; c?: string; v?: number; draw: (t: number, lt: number) => React.ReactNode; sh?: number };
// texturas baratas de pintar: tela, piedra, madera, piel, papel
const spk = (n: number, w: number, sd: number) => Array.from({ length: n }, (_, i) => [rnd(i * 3 + sd) * w, rnd(i * 5 + sd + 1) * w, rnd(i * 7 + sd + 2)]);
export const Mats: React.FC = () => <>
  <pattern id="mTela" width={18} height={18} patternUnits="userSpaceOnUse"><path d="M0 4 H8 M10 13 H18 M4 9 V17 M13 0 V8" stroke="#FFFFFF" strokeWidth={2} opacity={0.5} /><path d="M0 7 H8 M10 16 H18" stroke="#000" strokeWidth={2} opacity={0.6} /></pattern>
  <pattern id="mPiedra" width={220} height={220} patternUnits="userSpaceOnUse">{spk(60, 220, 3).map(([x, y, k], i) => <ellipse key={i} cx={x} cy={y} rx={1.5 + 5 * k} ry={1 + 2.6 * k} fill={i % 2 ? "#FFFFFF" : "#000000"} opacity={0.25 + 0.4 * k} />)}<path d="M20 40 l 40 18 l 10 34 M140 120 l 34 -14 l 30 22 M60 170 l 30 24" stroke="#000" strokeWidth={3} fill="none" opacity={0.5} /></pattern>
  <pattern id="mMadera" width={320} height={70} patternUnits="userSpaceOnUse">{[6, 17, 29, 42, 56, 65].map((y, i) => <path key={y} d={`M0 ${y} q 80 ${i % 2 ? 7 : -6} 160 0 t 160 0`} stroke={i % 3 ? "#000" : "#FFF"} strokeWidth={i % 3 ? 3 : 2} fill="none" opacity={0.42} />)}<ellipse cx={210} cy={35} rx={24} ry={8} fill="none" stroke="#000" strokeWidth={3} opacity={0.45} /></pattern>
  <pattern id="mPiel" width={90} height={90} patternUnits="userSpaceOnUse">{spk(34, 90, 9).map(([x, y, k], i) => <path key={i} d={`M${f1(x)} ${f1(y)} q 4 ${f1(-2 - 3 * k)} ${f1(7 + 6 * k)} 0`} stroke={i % 3 ? "#5A2408" : "#FFF"} strokeWidth={1.8} fill="none" opacity={0.55} />)}</pattern>
</>;
export const film = (o: { shots: Shot[]; subs: Sub[]; end: number; tapa?: number; cover: number; audio?: string; hits?: [number, number][]; subY?: number; grade?: string; vin?: string }) => {
  const total = Math.round(o.end * FPS), sh = o.shots;
  const Fc: React.FC = () => {
    const f = useCurrentFrame(); const pr = getInputProps() as any; const t = f < 2 && !pr.raw ? o.cover : f / FPS;
    let i = 0; while (i < sh.length - 1 && t >= sh[i + 1].at) i++; const c = sh[i], p = sh[i - 1], lt = t - c.at, tr = i ? c.tr ?? "cut" : "cut";
    const D = tr === "fade" ? 0.4 : tr === "iris" ? 0.5 : 0.24, u = cl(lt / D), ov = p && u < 1; const e = 1 - Math.pow(1 - u, 3);
    if (pr.onlyCap) return <AbsoluteFill><Subs t={t} subs={o.subs} y={(o.subY ?? 250) - (pr.franja ?? 0)} full={f < 2 && !pr.raw ? o.tapa : undefined} /></AbsoluteFill>;
    const q = (o.hits ?? []).reduce((a, [ht, g]) => a + pulse(t, ht, 0.45) * g, 0);
    const A = c.draw(t, lt), B = ov && tr !== "cut" && tr !== "flash" ? p.draw(t, t - p.at) : null;
    return (<AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={1080} height={1920} style={{ position: "absolute", filter: o.grade ?? "contrast(1.08) saturate(1.12)" }}>
        <defs><filter id="cb8"><feGaussianBlur stdDeviation={8} /></filter><filter id="cb16"><feGaussianBlur stdDeviation={16} /></filter><filter id="cb40"><feGaussianBlur stdDeviation={40} /></filter><clipPath id="iris"><circle cx={540} cy={900} r={1200 * e + 1} /></clipPath>
          <Mats />{B && tr === "whip" && <filter id="wbl" x="-0.1" y="0" width="1.2" height="1"><feGaussianBlur stdDeviation={`${f1(70 * 4 * u * (1 - u) + 1)} 0`} /></filter>}<filter id="zbl" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB"><feColorMatrix in="SourceGraphic" type="matrix" values="1.7 0 0 0 -0.98 0 1.7 0 0 -0.98 0 0 1.7 0 -0.98 0 0 0 1 0" result="h" /><feGaussianBlur in="h" stdDeviation={24} result="b" /><feBlend in="SourceGraphic" in2="b" mode="screen" /></filter></defs>
        <g filter={pr.noBloom ? undefined : "url(#zbl)"} transform={q > 0.01 ? `translate(${f1(S(f * 7.1) * 16 * q)} ${f1(C(f * 5.3) * 14 * q)}) rotate(${f1(S(f * 3.7) * 6 * q) / 10} 540 960)` : undefined}>
          {B && tr === "whip" && <g filter="url(#wbl)"><g transform={`translate(${f1(-1080 * e)} 0)`}>{B}</g></g>}{B && (tr === "iris") && B}
          <g filter={ov && tr === "whip" ? "url(#wbl)" : undefined}><g clipPath={ov && tr === "iris" ? "url(#iris)" : undefined} transform={ov && tr === "whip" ? `translate(${f1(1080 * (1 - e))} 0)` : i && (tr === "cut" || tr === "flash" || tr === "dark") && lt < 0.45 ? `translate(540 960) scale(${(1 + 0.09 * Math.pow(1 - lt / 0.45, 3)).toFixed(4)}) translate(-540 -960)` : ov && tr === "push" ? `translate(540 960) scale(${1.35 - 0.35 * e}) translate(-540 -960)` : undefined}>{A}</g></g>
          {B && tr === "fade" && <g opacity={1 - io(u, 0, 1)}>{B}</g>}{B && tr === "push" && <g opacity={1 - e} transform={`translate(540 960) scale(${1 + 0.7 * e}) translate(-540 -960)`}>{B}</g>}
          {ov && tr === "iris" && <circle cx={540} cy={900} r={1200 * e} fill="none" stroke={c.c ?? "#FFF2D0"} strokeWidth={26 * (1 - e) + 4} />}
        </g>
      </svg>
      {ov && tr === "fade" && <AbsoluteFill style={{ background: `radial-gradient(ellipse 46% 80% at ${f1(-10 + 120 * u)}% 40%, rgba(255,196,120,0.75), rgba(255,130,60,0.25) 45%, rgba(255,120,60,0) 75%)`, opacity: Math.sin(Math.PI * u) * 0.75, mixBlendMode: "screen" }} />}
      {ov && (tr === "flash" || tr === "dark") && <AbsoluteFill style={{ background: tr === "dark" ? "#000" : c.c ?? "#FFF6E0", opacity: Math.pow(1 - u, 1.6) * 0.92 }} />}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, rgba(${o.vin ?? "0,0,0"},0) 52%, rgba(${o.vin ?? "0,0,0"},${o.vin ? 0.6 : 0.62}) 100%)`, opacity: c.v ?? 1 }} />
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(${o.vin ?? "0,0,0"},${o.vin ? 0.5 : 0.42}) 0%, rgba(${o.vin ?? "0,0,0"},${o.vin ? 0.3 : 0.18}) 24%, rgba(${o.vin ?? "0,0,0"},0) 38%)`, opacity: c.sh ?? 1 }} />
      {pr.noCap ? null : <Subs t={t} subs={o.subs} y={o.subY ?? 250} full={f < 2 && !pr.raw ? o.tapa : undefined} />}
      {o.audio && !pr.mute ? <Audio src={staticFile(o.audio)} /> : null}
    </AbsoluteFill>);
  };
  return { C: Fc, total, ats: sh.map((q) => q.at) };
};
