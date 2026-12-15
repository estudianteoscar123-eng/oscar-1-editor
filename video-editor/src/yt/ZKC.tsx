import React from "react";
import { AbsoluteFill, useCurrentFrame, staticFile, getInputProps } from "remotion";
import { Audio } from "@remotion/media";
import { Cap, Finish } from "./ZK17";
import { rnd } from "./Kit";
import { Soft } from "./CineFX";

// Kit de cine ZK (9 dic.): cámara con inercia, personas con pose articulada y borde de luz, cielo/mar/ciudad/barco,
// partículas, rayos de luz. Mundos largos con fundido; cada cosa ocurre en su palabra (tiempos en segundos de la voz).
export const FPS = 30;
export { rnd };
export const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const io = (v: number, a: number, b: number) => { const p = cl((v - a) / (b - a)); return p * p * (3 - 2 * p); };
export const io3 = (v: number, a: number, b: number) => { const p = cl((v - a) / (b - a)); return 1 - Math.pow(1 - p, 3); };
// interpolación suave entre claves [t, v]
export const kf = (t: number, k: [number, number][]) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 0; i < k.length - 1; i++) if (t < k[i + 1][0]) return k[i][1] + (k[i + 1][1] - k[i][1]) * io(t, k[i][0], k[i + 1][0]);
  return k[k.length - 1][1];
};
export type CamK = [number, number, number, number, number?][]; // t, x, y, escala, rot
export const Cam: React.FC<{ t: number; k: CamK; children: React.ReactNode; cx?: number; cy?: number }> = ({ t, k, children, cx = 540, cy = 960 }) => {
  const x = kf(t, k.map((q) => [q[0], q[1]])), y = kf(t, k.map((q) => [q[0], q[2]])), s = kf(t, k.map((q) => [q[0], q[3]])), r = kf(t, k.map((q) => [q[0], q[4] ?? 0]));
  return <g transform={`translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(${-x} ${-y})`}>{children}</g>;
};
// la cámara mira al punto (x,y) del mundo con escala s: el punto queda en el centro de la pantalla

// ---------- persona articulada ----------
export type Pose = { tr: number; hd?: number; la: [number, number]; ra: [number, number]; ll: [number, number]; rl: [number, number]; robe?: number };
const P = (x: number, y: number, a: number, l: number): [number, number] => [x + Math.sin((a * Math.PI) / 180) * l, y + Math.cos((a * Math.PI) / 180) * l];
export const POSE: Record<string, Pose> = {
  stand: { tr: 0, la: [8, 4], ra: [-8, -4], ll: [4, 0], rl: [-4, 0] },
  armsUp: { tr: 0, hd: -8, la: [160, 175], ra: [-160, -175], ll: [6, 0], rl: [-6, 0] },
  kneel: { tr: 6, hd: 10, la: [20, 40], ra: [-10, 30], ll: [80, 0], rl: [-10, 85] },
  pray: { tr: 12, hd: 25, la: [60, 120], ra: [50, 110], ll: [85, 0], rl: [85, 0] },
  fall: { tr: 160, hd: 150, la: [200, 210], ra: [-200, -190], ll: [20, -30], rl: [-30, -60] },
  point: { tr: -4, la: [10, 4], ra: [-95, -95], ll: [6, 0], rl: [-6, 0] },
  angry: { tr: 4, hd: 6, la: [30, 120], ra: [-30, -120], ll: [12, 0], rl: [-12, 0] },
  sit: { tr: 10, hd: 30, la: [40, 100], ra: [30, 90], ll: [90, -10], rl: [80, -20] },
  lie: { tr: 90, hd: 90, la: [110, 100], ra: [70, 80], ll: [92, 90], rl: [88, 88] },
  carry: { tr: 2, la: [60, 150], ra: [-60, -150], ll: [5, 0], rl: [-5, 0] },
  raise: { tr: -6, hd: -10, la: [10, 4], ra: [-170, -150], ll: [14, 0], rl: [-10, 0] },
  back: { tr: -8, hd: -14, la: [-10, -4], ra: [10, 6], ll: [-4, 0], rl: [6, 0] },
};
export const walkPose = (ph: number): Pose => { const s = Math.sin(ph); return { tr: 3, la: [-s * 22, -s * 22 - 10], ra: [s * 22, s * 22 - 10], ll: [s * 24, s * 24 - Math.max(0, s) * 30], rl: [-s * 24, -s * 24 - Math.max(0, -s) * 30] }; };
export const mix = (a: Pose, b: Pose, k: number): Pose => {
  const m = (x: number, y: number) => x + (y - x) * k;
  return { tr: m(a.tr, b.tr), hd: m(a.hd ?? 0, b.hd ?? 0), la: [m(a.la[0], b.la[0]), m(a.la[1], b.la[1])], ra: [m(a.ra[0], b.ra[0]), m(a.ra[1], b.ra[1])], ll: [m(a.ll[0], b.ll[0]), m(a.ll[1], b.ll[1])], rl: [m(a.rl[0], b.rl[0]), m(a.rl[1], b.rl[1])], robe: m(a.robe ?? 1, b.robe ?? 1) };
};
const Body: React.FC<{ p: Pose; c: string; hood?: boolean; robe?: boolean }> = ({ p, c, hood = true, robe = true }) => {
  const nk = P(0, 0, 180 + p.tr, 150), sh = P(0, 0, 180 + p.tr, 138);
  const head = P(nk[0], nk[1], 180 + p.tr + (p.hd ?? 0), 34);
  const limb = (o: [number, number], a: [number, number], l1: number, l2: number, w: number) => { const e = P(o[0], o[1], a[0], l1), h = P(e[0], e[1], a[1], l2); return <path d={`M${o[0]} ${o[1]} L ${e[0]} ${e[1]} L ${h[0]} ${h[1]}`} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />; };
  const kneeL = P(0, 0, p.ll[0], 92), kneeR = P(0, 0, p.rl[0], 92);
  const rb = p.robe ?? 1;
  const bot = (kneeL[1] + kneeR[1]) / 2 + 14 * rb, bx = (kneeL[0] + kneeR[0]) / 2;
  const ang = ((p.tr) * Math.PI) / 180, ux = Math.cos(ang), uy = Math.sin(ang);
  const shL = [sh[0] - ux * 30, sh[1] - uy * 30], shR = [sh[0] + ux * 30, sh[1] + uy * 30];
  return (
    <g>
      {limb([0, 0], p.ll, 92, 92, 30)}
      {limb([0, 0], p.rl, 92, 92, 30)}
      <path d={`M${shL[0]} ${shL[1]} L ${shR[0]} ${shR[1]} L ${robe ? bx + 46 : 26} ${robe ? bot : 10} L ${robe ? bx - 46 : -26} ${robe ? bot : 10} Z`} fill={c} stroke={c} strokeWidth={8} strokeLinejoin="round" />
      {limb(sh as [number, number], p.la, 78, 72, 24)}
      {limb(sh as [number, number], p.ra, 78, 72, 24)}
      <circle cx={head[0]} cy={head[1]} r={31} fill={c} />
      {hood && <path d={`M${head[0] - 36} ${head[1] + 16} Q ${head[0] - 40} ${head[1] - 46} ${head[0]} ${head[1] - 44} Q ${head[0] + 40} ${head[1] - 46} ${head[0] + 36} ${head[1] + 16} Z`} fill={c} transform={`rotate(${p.tr + (p.hd ?? 0)} ${head[0]} ${head[1]})`} />}
    </g>
  );
};
export const Person: React.FC<{ x: number; y: number; s?: number; p: Pose; rim?: string; side?: number; fill?: string; flip?: boolean; rot?: number; hood?: boolean; robe?: boolean; op?: number }> = ({ x, y, s = 1, p, rim = "#9EC4FF", side = 1, fill = "#05070A", flip, rot = 0, hood, robe, op = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} opacity={op}>
    <g transform={`translate(${side * 4.5} -3)`}><Body p={p} c={rim} hood={hood} robe={robe} /></g>
    <Body p={p} c={fill} hood={hood} robe={robe} />
  </g>
);

// ---------- entorno ----------
let gid = 0;
export const Grad: React.FC<{ id: string; stops: [number, string, number?][]; x2?: number; y2?: number; radial?: boolean }> = ({ id, stops, x2 = 0, y2 = 1, radial }) =>
  radial ? <radialGradient id={id}>{stops.map(([o, c, a], i) => <stop key={i} offset={`${o}%`} stopColor={c} stopOpacity={a ?? 1} />)}</radialGradient>
    : <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>{stops.map(([o, c, a], i) => <stop key={i} offset={`${o}%`} stopColor={c} stopOpacity={a ?? 1} />)}</linearGradient>;
export const CommonDefs: React.FC = () => (
  <defs>
    <filter id="cb2"><feGaussianBlur stdDeviation={2} /></filter>
    <filter id="cb4"><feGaussianBlur stdDeviation={4} /></filter>
    <filter id="cb8"><feGaussianBlur stdDeviation={8} /></filter>
    <filter id="cb16"><feGaussianBlur stdDeviation={16} /></filter>
    <filter id="cb40"><feGaussianBlur stdDeviation={40} /></filter>
    <filter id="cClB"><feTurbulence type="fractalNoise" baseFrequency="0.0035 0.011" numOctaves={4} seed={8} /><feColorMatrix type="matrix" values="0 0 0 0 0.4  0 0 0 0 0.5  0 0 0 0 0.62  0 0 0 1.5 -0.62" /></filter>
    <filter id="cClW"><feTurbulence type="fractalNoise" baseFrequency="0.0035 0.011" numOctaves={4} seed={3} /><feColorMatrix type="matrix" values="0 0 0 0 0.75  0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 1.5 -0.62" /></filter>
    <filter id="cRock"><feTurbulence type="fractalNoise" baseFrequency="0.02 0.04" numOctaves={4} seed={5} /><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 0" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    <Grad id="cLight" radial stops={[[0, "#FFF6DC"], [35, "#F2C66A", 0.55], [100, "#E0A040", 0]]} />
    <Grad id="cCold" radial stops={[[0, "#EAF2FF"], [40, "#9EC4FF", 0.45], [100, "#6A90C0", 0]]} />
    <Grad id="cFire" radial stops={[[0, "#FFE0A0"], [40, "#FF7A2A", 0.6], [100, "#B02A08", 0]]} />
    <Grad id="cBeam" x2={0} y2={1} stops={[[0, "#FFF4D0", 0.9], [100, "#FFD890", 0]]} />
  </defs>
);
export const Clouds: React.FC<{ t: number; warm?: boolean; o?: number; y?: number; h?: number; speed?: number }> = ({ t, warm, o = 0.7, y = -200, h = 1300, speed = 10 }) => (
  <g transform={`translate(${-150 + ((t * speed) % 300)} 0)`}><rect x={-900} y={y} width={3600} height={h} filter={warm ? "url(#cClW)" : "url(#cClB)"} opacity={o} /></g>
);
export const Moon: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 110, o = 1 }) => (
  <g opacity={o}><circle cx={x} cy={y} r={r * 3.4} fill="url(#cCold)" opacity={0.6} /><circle cx={x} cy={y} r={r} fill="#E8F0FC" /></g>
);
export const Sun: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 150, o = 1 }) => (
  <g opacity={o}><circle cx={x} cy={y} r={r * 3.2} fill="url(#cLight)" opacity={0.75} /><circle cx={x} cy={y} r={r} fill="#FFE6B0" /></g>
);
export const Stars: React.FC<{ t: number; n?: number; h?: number }> = ({ t, n = 90, h = 1100 }) => <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 40) * h} r={0.8 + rnd(i + 7) * 1.8} fill="#EAF0FF" opacity={(0.25 + 0.55 * rnd(i + 2)) * (0.7 + 0.3 * Math.sin(t * 3 + i))} />)}</g>;
export const Sea: React.FC<{ y: number; t: number; c1: string; c2: string; rough?: number; line?: string; w?: number; x0?: number }> = ({ y, t, c1, c2, rough = 1, line = "#9EC0DA", w = 1080, x0 = 0 }) => {
  gid++; const id = `sea${y}${c1.slice(1)}`;
  return (
    <g>
      <defs><Grad id={id} stops={[[0, c1], [100, c2]]} /></defs>
      <path d={`M${x0 - 400} ${y} ${Array.from({ length: 30 }, (_, i) => { const x = x0 - 400 + i * ((w + 800) / 29); return `L ${x} ${y + Math.sin(t * 1.6 + i * 0.9) * 14 * rough + Math.sin(t * 0.7 + i * 2.1) * 10 * rough}`; }).join(" ")} L ${x0 + w + 400} 2600 L ${x0 - 400} 2600 Z`} fill={`url(#${id})`} />
      {Array.from({ length: 16 }, (_, i) => { const yy = y + 30 + i * i * 4.5; const xs = ((rnd(i) * 1400 + t * (20 + i * 4) * (i % 2 ? 1 : -1)) % 1600) - 300 + x0; return <path key={i} d={`M${xs} ${yy} q ${50 + i * 8} ${-12 * rough - i * 0.6} ${110 + i * 14} 0`} stroke={line} strokeWidth={1.5 + i * 0.25} fill="none" opacity={0.18 + i * 0.015} />; })}
    </g>
  );
};
export const Hill: React.FC<{ d: string; c: string; rim?: string; ro?: number }> = ({ d, c, rim, ro = 0.7 }) => <g><path d={d} fill={c} />{rim && <path d={d.split("L")[0] + d.split("Z")[0].slice(d.split("L")[0].length).split("L").slice(0, -2).join("L")} stroke={rim} strokeWidth={3} fill="none" opacity={ro} />}</g>;
export const Rain: React.FC<{ t: number; n?: number; c?: string; slant?: number; o?: number }> = ({ t, n = 120, c = "#A8C4E0", slant = -14, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const z = rnd(i + 40); const y = ((rnd(i + 1) * 2200 + t * (1500 + z * 1200)) % 2300) - 200; return <path key={i} d={`M${rnd(i) * 1200 - 60} ${y} l ${slant} ${50 + z * 60}`} stroke={c} strokeWidth={1 + z * 2.4} opacity={0.12 + z * 0.3} />; })}</g>
);
export const Embers: React.FC<{ t: number; n?: number; c?: string; y0?: number }> = ({ t, n = 40, c = "#FFB060", y0 = 1900 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const z = rnd(i + 9); const life = (t * (0.12 + z * 0.25) + rnd(i + 4)) % 1; return <circle key={i} cx={rnd(i + 2) * 1080 + Math.sin(t * 2 + i) * 24} cy={y0 - life * 1500} r={1.5 + z * (z > 0.88 ? 9 : 3)} fill={c} opacity={(1 - life) * (z > 0.88 ? 0.35 : 0.85)} filter={z > 0.88 ? "url(#cb4)" : undefined} />; })}</g>
);
export const Ash: React.FC<{ t: number; n?: number; c?: string }> = ({ t, n = 60, c = "#BFB6AA" }) => (
  <g>{Array.from({ length: n }, (_, i) => { const z = rnd(i + 3); const y = ((rnd(i + 1) * 2000 + t * (40 + z * 70)) % 2100) - 100; return <circle key={i} cx={rnd(i) * 1080 + Math.sin(t + i) * 30} cy={y} r={1.5 + z * 4} fill={c} opacity={0.25 + z * 0.4} filter={z > 0.85 ? "url(#cb2)" : undefined} />; })}</g>
);
export const Dust: React.FC<{ t: number; n?: number; c?: string; cx?: number; cy?: number; r?: number }> = ({ t, n = 50, c = "#FFE2B0", cx = 540, cy = 960, r = 700 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const a = rnd(i) * Math.PI * 2, d = rnd(i + 1) * r; return <circle key={i} cx={cx + Math.cos(a) * d + Math.sin(t * 0.6 + i) * 20} cy={cy + Math.sin(a) * d + Math.cos(t * 0.5 + i) * 20} r={1 + rnd(i + 2) * 2.5} fill={c} opacity={0.15 + 0.4 * rnd(i + 3) * (0.6 + 0.4 * Math.sin(t * 2 + i))} />; })}</g>
);
export const Beam: React.FC<{ x: number; w?: number; o?: number; y1?: number; c?: string }> = ({ x, w = 260, o = 1, y1 = 1900, c = "url(#cBeam)" }) => (
  <g opacity={o}><path d={`M${x - w * 0.25} -100 L ${x + w * 0.25} -100 L ${x + w} ${y1} L ${x - w} ${y1} Z`} fill={c} opacity={0.35} filter="url(#cb16)" /><path d={`M${x - w * 0.08} -100 L ${x + w * 0.08} -100 L ${x + w * 0.35} ${y1} L ${x - w * 0.35} ${y1} Z`} fill={c} opacity={0.5} filter="url(#cb8)" /></g>
);
export const Lightning: React.FC<{ x: number; on: number; seed?: number }> = ({ x, on, seed = 1 }) => {
  if (on <= 0) return null;
  const pts = Array.from({ length: 9 }, (_, k) => `${x + (rnd(k + seed * 13) - 0.5) * 180 + k * 6},${-50 + k * 120}`).join(" L ");
  return <g opacity={on}><rect width={1080} height={1920} fill="#DCE8FF" opacity={0.25 * on} /><path d={`M${pts}`} stroke="#9EC4FF" strokeWidth={26} fill="none" opacity={0.35} filter="url(#cb8)" /><path d={`M${pts}`} stroke="#F4F8FF" strokeWidth={5} fill="none" /></g>;
};
export const flashAt = (t: number, at: number, d = 0.35) => (t >= at && t < at + d ? (1 - (t - at) / d) * (0.6 + 0.4 * Math.sin((t - at) * 90)) : 0);
export const Fire: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; dying?: number }> = ({ x, y, s = 1, t, o = 1, dying = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cy={-60} r={200 * (1 - dying * 0.6)} fill="url(#cFire)" opacity={0.6 + 0.15 * Math.sin(t * 9)} />
    {Array.from({ length: 7 }, (_, i) => { const h = (110 + rnd(i) * 80) * (1 - dying * 0.8) * (0.85 + 0.15 * Math.sin(t * (8 + i) + i)); const xx = (i - 3) * 16; return <path key={i} d={`M${xx - 24} 0 Q ${xx - 18 + Math.sin(t * 7 + i) * 10} ${-h * 0.6} ${xx + Math.sin(t * 6 + i) * 14} ${-h} Q ${xx + 18} ${-h * 0.5} ${xx + 24} 0 Z`} fill={i % 2 ? "#FF8A2A" : "#FFC860"} opacity={0.85} />; })}
  </g>
);
export const Smoke: React.FC<{ x: number; y: number; t: number; dir?: number; c?: string; o?: number; up?: number }> = ({ x, y, t, dir = 0, c = "#C8B8A8", o = 0.5, up = 1 }) => (
  // up=1 sube recto; up<0 cae y se arrastra por el suelo
  <g opacity={o}>{Array.from({ length: 14 }, (_, i) => { const life = (t * 0.18 + i / 14) % 1; const yy = y - life * 900 * up; const xx = x + Math.sin(t + i) * 20 * life + dir * life * life * 500; return <ellipse key={i} cx={xx} cy={up < 0 ? y + Math.min(80, life * 200) : yy} rx={40 + life * 120} ry={30 + life * 70} fill={c} opacity={(1 - life) * 0.5} filter="url(#cb16)" />; })}</g>
);
export const City: React.FC<{ x: number; y: number; s?: number; t: number; lit?: number; gold?: number; c?: string }> = ({ x, y, s = 1, t, lit = 1, gold = 0, c = "#0A0606" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-520 0 L -520 -170 L -470 -170 L -470 -230 L -410 -230 L -410 -170 L -300 -170 L -300 -260 L -230 -300 L -160 -260 L -160 -170 L -40 -170 L -40 -330 L 40 -330 L 40 -170 L 160 -170 L 160 -250 L 220 -250 L 220 -170 L 330 -170 L 330 -280 L 400 -280 L 400 -170 L 520 -170 L 520 0 Z" fill={c} />
    {Array.from({ length: 22 }, (_, i) => <rect key={i} x={-500 + i * 46} y={-200} width={14} height={18} fill="#0A0606" />)}
    <path d="M-60 0 L -60 -90 Q 0 -150 60 -90 L 60 0 Z" fill="#000" />
    {Array.from({ length: 30 }, (_, i) => <rect key={`w${i}`} x={-490 + rnd(i) * 980} y={-150 - rnd(i + 3) * 160} width={8} height={11} fill={gold > 0.5 ? "#FFE2A0" : "#FFA050"} opacity={lit * (0.5 + 0.5 * rnd(i + 5)) * (0.8 + 0.2 * Math.sin(t * 3 + i))} />)}
    {[-480, -300, -160, 0, 160, 300, 480].map((tx, i) => <g key={`t${i}`} opacity={lit}><circle cx={tx} cy={-190} r={9 + Math.sin(t * 9 + i) * 2} fill="#FFB050" /><circle cx={tx} cy={-190} r={40} fill="url(#cFire)" opacity={0.6} /></g>)}
    {gold > 0 && <ellipse cx={0} cy={-150} rx={700} ry={260} fill="url(#cLight)" opacity={gold * 0.8} />}
  </g>
);
export const Ship: React.FC<{ x: number; y: number; s?: number; rock?: number; t: number; c?: string; rim?: string; sail?: number }> = ({ x, y, s = 1, rock = 0, t, c = "#07090C", rim = "#9EC4FF", sail = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.3) * rock}) scale(${s})`}>
    <path d="M-330 -40 L 330 -40 Q 300 70 220 90 L -220 90 Q -300 70 -330 -40 Z" fill={c} />
    <path d="M-330 -40 L 330 -40" stroke={rim} strokeWidth={4} opacity={0.8} />
    {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-240 + i * 80} cy={10} r={8} fill="#1A2028" />)}
    <path d="M0 -40 L 0 -520" stroke={c} strokeWidth={14} />
    <path d="M-150 -470 L 150 -470" stroke={c} strokeWidth={10} />
    <path d={`M-140 -460 Q ${-20 + Math.sin(t * 2) * 30 * sail} ${-300} -150 -120 L 150 -120 Q ${170 + Math.sin(t * 2) * 30 * sail} -300 140 -460 Z`} fill="#1A2026" stroke={rim} strokeWidth={2} opacity={0.95} />
    <path d="M0 -520 L -320 -40 M 0 -520 L 320 -40" stroke={c} strokeWidth={3} opacity={0.8} />
    <circle cx={260} cy={-80} r={10} fill="#FFB860" /><circle cx={260} cy={-80} r={50} fill="url(#cFire)" opacity={0.6} />
  </g>
);
export const Whale: React.FC<{ x: number; y: number; s?: number; open?: number; rot?: number; rim?: string }> = ({ x, y, s = 1, open = 1, rot = -32, rim = "#BCD6F2" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M-560 40 C -420 120 -100 200 300 170 C 420 160 520 120 560 60 C 620 300 300 540 -100 500 C -400 460 -540 220 -560 40 Z`} fill="#111A20" />
    <g transform={`rotate(${-(1 - open) * 18} 560 0)`}>
      <path d="M-540 30 C -400 -60 -120 -170 220 -170 C 380 -170 500 -100 540 20 C 420 120 120 150 -150 130 C -330 110 -460 80 -540 30 Z" fill="#160A0A" opacity={open} />
      <path d="M-580 -10 C -420 -140 -120 -280 240 -270 C 430 -260 560 -170 600 -40 C 680 -300 320 -560 -80 -500 C -380 -450 -560 -220 -580 -10 Z" fill="#1A262E" />
      {Array.from({ length: 30 }, (_, i) => { const xx = -520 + i * 36; const yy = -20 - Math.sin((i / 29) * Math.PI) * 230 + i * 1.5; return <path key={i} d={`M${xx} ${yy} l 3 ${40 + Math.sin((i / 29) * Math.PI) * 36}`} stroke="#4A463C" strokeWidth={9} strokeLinecap="round" opacity={open} />; })}
      <path d="M-580 -10 C -420 -140 -120 -280 240 -270 C 430 -260 560 -170 600 -40" stroke={rim} strokeWidth={6} fill="none" />
      <circle cx={430} cy={-140} r={14} fill="#D8E8F2" />
    </g>
  </g>
);
export const Altar: React.FC<{ x: number; y: number; s?: number; rim?: string }> = ({ x, y, s = 1, rim = "#FFB070" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2].map((r) => Array.from({ length: 4 - r }, (_, i) => <rect key={`${r}${i}`} x={-150 + r * 40 + i * 80} y={-60 - r * 56} width={74} height={54} rx={12} fill="#16100C" stroke={rim} strokeWidth={r === 2 ? 3 : 1.5} strokeOpacity={0.6} />))}
  </g>
);
export const Sheep: React.FC<{ x: number; y: number; s?: number; flip?: boolean; rim?: string; c?: string }> = ({ x, y, s = 1, flip, rim = "#FFD9A0", c = "#E8E0D0" }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    {[-40, -10, 30, 50].map((lx, i) => <rect key={i} x={lx} y={-30} width={10} height={40} fill="#1A1410" />)}
    {[[-40, -60, 34], [-5, -72, 38], [32, -60, 34], [0, -45, 40]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill={c} />)}
    <ellipse cx={78} cy={-70} rx={22} ry={16} fill="#1A1410" />
    <path d="M-70 -90 Q 0 -128 66 -92" stroke={rim} strokeWidth={4} fill="none" opacity={0.8} />
  </g>
);
export const Vig: React.FC<{ o?: number }> = ({ o = 0.75 }) => <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 52%, rgba(0,0,0,0) 48%, rgba(0,0,0,${o}) 100%)` }} />;

// capa de lente (cine): bokeh cercano que flota + sombras desenfocadas en primer plano
const Lens: React.FC<{ t: number }> = ({ t }) => (
  <svg width={1080} height={1920} style={{ position: "absolute" }}>
    {Array.from({ length: 9 }, (_, i) => { const x = (rnd(i + 70) * 1300 + t * (8 + rnd(i) * 14)) % 1300 - 110; const y = 200 + rnd(i + 71) * 1500 + Math.sin(t * 0.4 + i) * 30; const r = 30 + rnd(i + 72) * 60;
      return <Soft key={i} cx={x} cy={y} rx={r * 1.2} ry={r * 1.2} c="#FFF2D8" o={0.07 + rnd(i + 73) * 0.08} />; })}
    <Soft cx={-60} cy={1960} rx={(420) * 1.15} ry={(260) * 1.15} c={"#000"} o={0.55} />
    <Soft cx={1140} cy={1980} rx={(380) * 1.15} ry={(240) * 1.15} c={"#000"} o={0.5} />
  </svg>
);

// ---------- motor de mundos ----------
export type World = { at: number; draw: (lt: number, t: number) => React.ReactNode };
type Wd = { w: string; s: number; e: number };
export const makeFilm = (o: { worlds: World[]; W: Wd[]; voice: string; keys: string[]; songAt?: number; songVol?: number; sfx?: string; fade?: number; cine?: boolean; hits?: number[] }) => {
  const END = o.W[o.W.length - 1].e;
  const total = Math.round((END + 1.0) * FPS);
  const keys = new Set(o.keys);
  const ws = [...o.worlds].sort((a, b) => a.at - b.at);
  const FD = o.fade ?? (o.cine ? 0.35 : 0.6);
  const C: React.FC = () => {
    const f = useCurrentFrame(), t = f / FPS;
    let i = 0; while (i < ws.length - 1 && t >= ws[i + 1].at) i++;
    const cur = ws[i], prev = ws[i - 1];
    const lt = t - cur.at, fade = i > 0 ? 1 - io(lt, 0, FD) : 0;
    if (getInputProps().onlyCap) return <AbsoluteFill><Cap t={t} W={o.W} keys={keys} /></AbsoluteFill>;
    return (
      <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", filter: o.cine && !getInputProps().noBloom ? "contrast(1.1) saturate(1.14)" : undefined }}>
          <CommonDefs />
          {o.cine ? <defs><filter id="cineBloom" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
            <feColorMatrix in="SourceGraphic" type="matrix" values="1.8 0 0 0 -1.0  0 1.8 0 0 -1.0  0 0 1.8 0 -1.0  0 0 0 1 0" result="hi" />
            <feGaussianBlur in="hi" stdDeviation={26} result="bl" />
            <feGaussianBlur in="hi" stdDeviation="110 2" result="st0" />
            <feColorMatrix in="st0" type="matrix" values="0.5 0 0 0 0  0 0.7 0 0 0  0 0 1.2 0 0  0 0 0 1 0" result="st" />
            <feBlend in="SourceGraphic" in2="bl" mode="screen" result="a" />
            <feBlend in="a" in2="st" mode="screen" />
          </filter></defs> : null}
          <g filter={o.cine && !getInputProps().noBloom ? "url(#cineBloom)" : undefined} transform={(() => { const h = (o.hits ?? []).reduce((a, ht) => a + (t >= ht && t < ht + 0.4 ? 1 - (t - ht) / 0.4 : 0), 0); return h > 0 ? `translate(${Math.sin(f * 7.1) * 18 * h} ${Math.cos(f * 5.3) * 14 * h})` : undefined; })()}>
            {cur.draw(lt, t)}
            {prev && fade > 0 ? <g opacity={fade}>{prev.draw(t - prev.at, t)}</g> : null}
          </g>
        </svg>
        {o.cine ? <Lens t={t} /> : null}
        {o.cine && i > 0 ? <AbsoluteFill style={{ background: "#FFF4E0", opacity: 0.28 * Math.max(0, 1 - lt / 0.22) }} /> : null}
        <Vig />
        <Finish f={f} />
        {getInputProps().noCap ? null : <Cap t={t} W={o.W} keys={keys} />}
        <Audio src={staticFile(o.voice)} />
        {o.sfx ? <Audio src={staticFile(o.sfx)} /> : null}
        {(o.songVol ?? 0) > 0 ? <Audio src={staticFile("zk/songs/stargazing_ah.mp3")} trimBefore={(o.songAt ?? 0) * FPS} volume={(fr) => (o.songVol ?? 0.3) * io(fr / FPS, 0, 0.6) * (1 - io(fr / FPS, total / FPS - 0.8, total / FPS))} /> : null}
      </AbsoluteFill>
    );
  };
  return { C, total };
};

// ---------- primer plano: busto de perfil o de frente con borde de luz ----------
export const Bust: React.FC<{ x: number; y: number; s?: number; rim?: string; side?: number; front?: boolean; hood?: boolean; hair?: boolean; beard?: boolean; eye?: number; tear?: number; tilt?: number; fill?: string; glow?: string; flip?: boolean }> = ({ x, y, s = 1, rim = "#FFD9A0", side = 1, front, hood, hair = true, beard, eye = 1, tear = 0, tilt = 0, fill = "#06070A", glow, flip }) => {
  const head = front
    ? "M-120 -40 C -130 -200 -70 -300 0 -300 C 70 -300 130 -200 120 -40 C 110 40 60 90 0 100 C -60 90 -110 40 -120 -40 Z"
    : "M-110 -60 C -120 -220 -40 -300 40 -290 C 110 -280 140 -220 138 -150 L 150 -110 L 178 -52 L 150 -40 L 160 -12 L 146 0 L 152 20 C 150 50 120 70 90 80 L 40 100 C -40 110 -100 60 -110 -60 Z";
  const sh = "M-60 80 C -60 130 -70 150 -90 170 C -200 200 -300 260 -320 420 L 320 420 C 300 260 200 200 90 170 C 70 150 60 130 60 80 Z";
  const rimP = front ? "M120 -40 C 130 -200 70 -300 0 -300" : "M40 -290 C 110 -280 140 -220 138 -150 L 150 -110 L 178 -52 L 150 -40 L 160 -12 L 146 0 L 152 20 C 150 50 120 70 90 80";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${tilt})`}>
      {glow && <Soft cx={40} cy={-100} rx={(260) * 1.15} ry={(300) * 1.15} c={glow} o={0.35} />}
      <path d={sh} fill={fill} />
      <path d="M90 170 C 200 200 300 260 320 420" stroke={rim} strokeWidth={5} fill="none" opacity={0.8} />
      <path d={head} fill={fill} />
      {hair && !hood && <path d={front ? "M-125 -60 C -150 -260 -60 -330 0 -320 C 80 -330 150 -250 125 -60 C 110 -200 60 -250 0 -250 C -60 -250 -110 -200 -125 -60 Z" : "M-115 -40 C -150 -230 -60 -320 40 -305 C 120 -295 150 -240 140 -190 C 90 -250 0 -250 -40 -190 C -70 -140 -90 -80 -115 -40 Z"} fill={fill} />}
      {hood && <path d="M-170 140 C -200 -120 -120 -340 30 -345 C 160 -345 210 -230 200 -120 C 180 -200 120 -270 30 -265 C -80 -260 -130 -120 -110 60 Z" fill={fill} />}
      {beard && <path d={front ? "M-100 0 C -90 110 -30 150 0 150 C 30 150 90 110 100 0 C 70 60 -70 60 -100 0 Z" : "M20 40 C 40 120 110 120 140 40 C 120 70 60 70 20 40 Z"} fill={fill} />}
      <path d={rimP} stroke={rim} strokeWidth={6} fill="none" opacity={0.95} />
      {eye > 0 && (front ? <g><circle cx={-45} cy={-120} r={7} fill="#FFFFFF" opacity={0.85 * eye} /><circle cx={45} cy={-120} r={7} fill="#FFFFFF" opacity={0.85 * eye} /></g> : <ellipse cx={96} cy={-128} rx={9} ry={5} fill="#FFFFFF" opacity={0.85 * eye} />)}
      {tear > 0 && !front && <path d={`M100 -118 Q 104 ${-118 + tear * 90} 98 ${-118 + tear * 120}`} stroke="#DDEBFF" strokeWidth={4} fill="none" opacity={0.9} />}
    </g>
  );
};
export const Tally: React.FC<{ x: number; y: number; n: number; s?: number; c?: string; glow?: boolean }> = ({ x, y, n, s = 1, c = "#F4EEE2", glow = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: Math.ceil(n) }, (_, i) => { const grp = Math.floor(i / 5), k = i % 5, a = Math.min(1, n - i); const gx = grp * 150; return k < 4
      ? <path key={i} d={`M${gx + k * 26} 0 L ${gx + k * 26 + 4} ${100 * a}`} stroke={c} strokeWidth={10} strokeLinecap="round" />
      : <path key={i} d={`M${gx - 14} 80 L ${gx - 14 + 120 * a} ${80 - 70 * a}`} stroke={c} strokeWidth={10} strokeLinecap="round" />; })}
    {glow && <rect x={-40} y={-30} width={Math.ceil(n / 5) * 150 + 40} height={160} fill={c} opacity={0.12} filter="url(#cb16)" />}
  </g>
);
export const Monitor: React.FC<{ x: number; y: number; s?: number; t: number; flat: number; c?: string }> = ({ x, y, s = 1, t, flat, c = "#5AFFA0" }) => {
  const pts = Array.from({ length: 120 }, (_, i) => { const u = i / 119, ph = (u * 3 + t * 1.2) % 1; const beat = ph > 0.45 && ph < 0.55 ? Math.sin((ph - 0.45) * Math.PI * 20) * (ph < 0.5 ? -110 : 60) : 0; return `${-300 + u * 600},${beat * (1 - flat)}`; }).join(" L ");
  return (<g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-340} y={-200} width={680} height={400} rx={30} fill="#050A0A" stroke="#1E2A2A" strokeWidth={10} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-300 + i * 75} -170 L ${-300 + i * 75} 170`} stroke={c} strokeWidth={1} opacity={0.08} />)}
    <path d={`M${pts}`} stroke={c} strokeWidth={14} fill="none" opacity={0.3} filter="url(#cb8)" />
    <path d={`M${pts}`} stroke={c} strokeWidth={5} fill="none" />
    <Soft cx={0} cy={0} rx={(420) * 1.15} ry={(260) * 1.15} c={c} o={0.08} />
  </g>);
};
export const Clock: React.FC<{ x: number; y: number; r?: number; t: number; speed?: number }> = ({ x, y, r = 160, t, speed = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#E8DCC4" stroke="#1A1008" strokeWidth={r * 0.08} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 ${-r * 0.82} L 0 ${-r * 0.7}`} stroke="#1A1008" strokeWidth={r * 0.04} transform={`rotate(${i * 30})`} />)}
    <path d={`M0 0 L 0 ${-r * 0.5}`} stroke="#1A1008" strokeWidth={r * 0.06} strokeLinecap="round" transform={`rotate(${t * 6 * speed})`} />
    <path d={`M0 0 L 0 ${-r * 0.75}`} stroke="#B02A1A" strokeWidth={r * 0.025} strokeLinecap="round" transform={`rotate(${Math.floor(t * speed) * 36})`} />
    <circle r={r * 0.05} fill="#1A1008" />
  </g>
);
export const Cross: React.FC<{ x: number; y: number; s?: number; rim?: string }> = ({ x, y, s = 1, rim = "#FFB070" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-18} y={-600} width={36} height={600} fill="#0A0605" /><rect x={-170} y={-500} width={340} height={32} fill="#0A0605" /><path d="M18 -600 L 18 0 M -170 -468 L 170 -468" stroke={rim} strokeWidth={3} opacity={0.7} /></g>
);
