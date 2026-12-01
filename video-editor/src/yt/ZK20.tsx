import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import ddi from "../../public/zk20/diablo.json";
import dfi from "../../public/zk20/fin.json";
import { FPS, KFONT } from "../kit/Kit";
import { Stage, Cap, Finish, words, finder, io, cl, rnd, Stars, Embers, Flames, Fig, Scroll, Ground, Lightning, Morning, GOLD, RED, RIM, type Sc } from "./ZK17";
import { PDefs, Clouds, City, Wings, Big, Label } from "./ZK18";

// ZK · clones de las referencias épicas (1 dic.): mismo guion (reescrito), mismas escenas y orden, estilo Dark.

const merge = (W: ReturnType<typeof words>) => W.reduce((o, w) => { const p = o[o.length - 1]; if (p && /^\./.test(w.w)) { p.w += w.w; p.e = w.e; } else o.push({ ...w }); return o; }, [] as ReturnType<typeof words>);

// ---------- piezas ----------
const XDefs = () => (
  <defs>
    <linearGradient id="hellsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A0204" /><stop offset="60%" stopColor="#2A0608" /><stop offset="100%" stopColor="#6A0A0E" /></linearGradient>
    <linearGradient id="navy" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A0E22" /><stop offset="60%" stopColor="#1E2444" /><stop offset="100%" stopColor="#3A3A5A" /></linearGradient>
    <linearGradient id="heaven" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A1A2E" /><stop offset="55%" stopColor="#6A5A6A" /><stop offset="100%" stopColor="#F4E0B8" /></linearGradient>
    <linearGradient id="lava" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFD06A" /><stop offset="40%" stopColor="#FF6A1A" /><stop offset="100%" stopColor="#8A0A0A" /></linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFF4D8" stopOpacity={0} /><stop offset="50%" stopColor="#FFF4D8" stopOpacity={0.9} /><stop offset="100%" stopColor="#FFF4D8" stopOpacity={0} /></linearGradient>
    <linearGradient id="dbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A0E14" /><stop offset="100%" stopColor="#1A0406" /></linearGradient>
    <linearGradient id="dwing" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A080C" /><stop offset="100%" stopColor="#120204" /></linearGradient>
    <radialGradient id="rglow"><stop offset="0%" stopColor="#FF3A20" stopOpacity={0.8} /><stop offset="100%" stopColor="#8A0A0A" stopOpacity={0} /></radialGradient>
    <radialGradient id="sun" cx="40%" cy="40%"><stop offset="0%" stopColor="#FFF4C0" /><stop offset="60%" stopColor="#F0B040" /><stop offset="100%" stopColor="#B86A10" /></radialGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A2A44" /><stop offset="100%" stopColor="#05080E" /></linearGradient>
  </defs>
);
// demonio: silueta con contorno rojo brillante, alas de murciélago, cuernos y cola
const Demon: React.FC<{ x: number; y: number; s: number; t: number; arms?: number; wing?: number; o?: number }> = ({ x, y, s, t, arms = 0, wing = 1, o = 1 }) => {
  const f = Math.sin(t * 3) * 6 * wing, a = arms;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke="#FF3A24" strokeWidth={6} strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 10px rgba(255,40,20,0.9))" }}>
      <circle cx={0} cy={-260} r={380} fill="url(#rglow)" stroke="none" opacity={0.6} />
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 40} -300 L ${sd * 220} ${-470 - f} L ${sd * 330} ${-380 - f} L ${sd * 300} -300 L ${sd * 360} -250 L ${sd * 260} -230 L ${sd * 280} -170 L ${sd * 150} -200 Z`} fill="url(#dwing)" />)}
      <path d="M-60 0 Q -80 -150 -70 -300 Q -40 -340 0 -345 Q 40 -340 70 -300 Q 80 -150 60 0 Z" fill="url(#dbody)" />
      <path d="M60 -20 Q 160 20 180 -60 L 196 -40 L 186 -76 Z" fill="url(#dbody)" />
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 60} -290 Q ${sd * (120 + a * 40)} ${-240 - a * 160} ${sd * (110 + a * 70)} ${-170 - a * 300}`} stroke="#FF3A24" strokeWidth={34} fill="none" strokeLinecap="round" />)}
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 60} -290 Q ${sd * (120 + a * 40)} ${-240 - a * 160} ${sd * (110 + a * 70)} ${-170 - a * 300}`} stroke="#3A0A0E" strokeWidth={22} fill="none" strokeLinecap="round" />)}
      <circle cx={0} cy={-390} r={48} fill="url(#dbody)" />
      <path d="M-26 -418 C -78 -426 -98 -462 -76 -500 C -74 -468 -52 -448 -10 -436 Z M 26 -418 C 78 -426 98 -462 76 -500 C 74 -468 52 -448 10 -436 Z" fill="url(#dbody)" />
      <circle cx={-17} cy={-394} r={8} fill="#FF2A1A" stroke="none" style={{ filter: "drop-shadow(0 0 8px #FF2A1A)" }} /><circle cx={17} cy={-394} r={8} fill="#FF2A1A" stroke="none" style={{ filter: "drop-shadow(0 0 8px #FF2A1A)" }} />
    </g>
  );
};
const Cracks: React.FC<{ y: number; t: number }> = ({ y, t }) => (
  <g>
    <rect x={-100} y={y} width={1300} height={900} fill="#0E0406" />
    {Array.from({ length: 14 }, (_, i) => { const x0 = rnd(i) * 1080, y0 = y + 20 + rnd(i + 3) * 300; return <path key={i} d={`M${x0} ${y0} l ${(rnd(i + 5) - 0.5) * 200} ${40 + rnd(i + 6) * 60} l ${(rnd(i + 7) - 0.5) * 200} ${30 + rnd(i + 8) * 60}`} stroke="#FF4A1A" strokeWidth={3 + rnd(i + 9) * 4} fill="none" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />; })}
    <path d={`M-100 ${y} L 1200 ${y}`} stroke="#FF3A1A" strokeWidth={4} />
  </g>
);
const Beams: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 3, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const x = 180 + i * (720 / Math.max(1, n - 1)) + Math.sin(t + i) * 10; return <rect key={i} x={x - 40} y={-50} width={80} height={1700} fill="url(#beam)" opacity={0.45 + 0.2 * Math.sin(t * 2 + i)} />; })}</g>
);
const People: React.FC<{ y: number; n?: number; s?: number; c?: string; arms?: number; t: number }> = ({ y, n = 9, s = 0.45, c = "#2A3A5A", arms = 0, t }) => (
  <g>{Array.from({ length: n }, (_, i) => <Fig key={i} x={70 + i * (940 / Math.max(1, n - 1))} y={y + (i % 2) * 30} s={s} t={t + i} arms={arms} fill={c} rim="#FFF4D8" />)}</g>
);
const Tree: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-40 0 Q -60 -260 -20 -420 L 30 -420 Q 60 -260 40 0 Z" fill="#2A1A10" />
    <circle cx={0} cy={-560} r={300} fill="#1A3A24" /><circle cx={-180} cy={-470} r={170} fill="#1A3A24" /><circle cx={180} cy={-470} r={170} fill="#1A3A24" />
    {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={-240 + rnd(i) * 480} cy={-720 + rnd(i + 4) * 360} r={16} fill="#FFB040" opacity={0.7 + 0.3 * Math.sin(t * 3 + i)} />)}
    <path d={`M-30 -60 Q 80 -120 -20 -200 Q -120 -280 20 -340 Q 120 -380 ${60 + Math.sin(t * 3) * 10} -430`} stroke={RED} strokeWidth={22} fill="none" strokeLinecap="round" />
    <circle cx={60 + Math.sin(t * 3) * 10} cy={-436} r={18} fill={RED} />
  </g>
);
const Lava: React.FC<{ y: number; t: number }> = ({ y, t }) => (
  <g>
    <rect x={-100} y={y} width={1300} height={2000} fill="url(#lava)" />
    {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${(i % 11) * 110 - 20} ${y + 40 + Math.floor(i / 11) * 140} q 30 ${-60 - Math.sin(t * 5 + i) * 30} 60 0`} fill="#FFE08A" opacity={0.6} />)}
    <Flames x0={-60} x1={1140} y={y + 20} h={160 + Math.sin(t * 3) * 20} t={t} n={18} />
  </g>
);
const Sun: React.FC<{ x: number; y: number; r: number; black?: number }> = ({ x, y, r, black = 0 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.2} fill={black > 0.5 ? "url(#rglow)" : "url(#lglow)"} opacity={0.7} />
    <circle cx={x} cy={y} r={r} fill="url(#sun)" />
    <circle cx={x} cy={y} r={r} fill="#050203" opacity={black} />
    <circle cx={x} cy={y} r={r + 4} fill="none" stroke="#FF3A1A" strokeWidth={6} opacity={black} />
  </g>
);
const Moon: React.FC<{ x: number; y: number; r: number; red?: number }> = ({ x, y, r, red = 0 }) => (
  <g><circle cx={x} cy={y} r={r} fill="#B8B4AC" /><circle cx={x} cy={y} r={r} fill="#B80A12" opacity={red * 0.85} /><circle cx={x - r * 0.3} cy={y - r * 0.2} r={r * 0.18} fill="#000" opacity={0.15} /><circle cx={x} cy={y} r={r * 2} fill="url(#rglow)" opacity={red * 0.5} /></g>
);
const Houses: React.FC<{ y: number; lit?: number }> = ({ y, lit = 0.5 }) => (
  <g>{Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={i * 125 - 10} y={y - 70 - (i % 3) * 20} width={110} height={90 + (i % 3) * 20} fill="#1A1414" /><rect x={i * 125 + 30} y={y - 40 - (i % 3) * 20} width={26} height={26} fill="#FFC060" opacity={lit} /></g>)}</g>
);
const Seals: React.FC<{ y: number; broken: number; t: number }> = ({ y, broken, t }) => (
  <g>
    <rect x={120} y={y - 70} width={840} height={140} fill="url(#parch)" stroke={GOLD} strokeWidth={6} />
    {Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${200 + i * 113} ${y}) scale(${i < broken ? 0.4 : 1})`} opacity={i < broken ? 0.3 : 1}><circle r={42} fill="#A00A10" stroke="#5A0408" strokeWidth={6} /><circle r={22} fill="none" stroke="#FF6A5A" strokeWidth={4} opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} /></g>)}
  </g>
);
const Horse: React.FC<{ x: number; y: number; s: number; t: number; c: string; rider?: string; prop?: "bow" | "sword" | "scale" | "none"; crown?: boolean }> = ({ x, y, s, t, c, rider = "#2A1A1A", prop = "none", crown }) => {
  const g = Math.sin(t * 12) * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-170} rx={190} ry={80} fill={c} />
      <path d="M150 -210 Q 230 -300 260 -360 L 300 -350 Q 290 -280 210 -170 Z" fill={c} /><ellipse cx={280} cy={-360} rx={48} ry={30} fill={c} transform="rotate(25 280 -360)" />
      {[[-140, g], [-90, -g], [100, -g], [150, g]].map(([lx, d], i) => <path key={i} d={`M${lx} -120 L ${lx + d} -10`} stroke={c} strokeWidth={26} strokeLinecap="round" />)}
      <path d={`M-180 -200 Q -260 ${-150 + g} -250 -60`} stroke={c} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M-20 -240 Q -40 -330 -10 -400 L 40 -400 Q 60 -330 40 -240 Z" fill={rider} /><circle cx={14} cy={-440} r={38} fill={rider} />
      {crown ? <path d="M-14 -476 L -18 -506 L 0 -490 L 14 -514 L 28 -490 L 46 -506 L 42 -476 Z" fill={GOLD} /> : null}
      {prop === "bow" ? <path d="M70 -480 Q 140 -380 70 -280" stroke={GOLD} strokeWidth={8} fill="none" /> : null}
      {prop === "sword" ? <rect x={40} y={-560} width={14} height={240} fill="#D8D8E0" transform="rotate(20 47 -440)" /> : null}
      {prop === "scale" ? <g stroke={GOLD} strokeWidth={6} fill="none"><path d="M60 -480 L 60 -360 M 0 -460 L 120 -460" /><path d="M0 -460 l -20 50 l 40 0 Z M 120 -460 l -20 50 l 40 0 Z" fill={GOLD} /></g> : null}
    </g>
  );
};
const Trumpets: React.FC<{ y: number; t: number; n: number }> = ({ y, t, n }) => (
  <g>{Array.from({ length: 7 }, (_, i) => <g key={i} opacity={i < n ? 1 : 0.15} transform={`translate(${90 + i * 150} ${y + Math.abs(i - 3) * 30})`}><circle r={70} fill="url(#lglow)" opacity={0.6} /><path d="M-14 120 Q -20 20 -10 -40 L 10 -40 Q 20 20 14 120 Z" fill="#FFF4D8" /><circle cx={0} cy={-60} r={18} fill="#FFF4D8" /><path d="M8 -50 L 70 -120 L 86 -100 Z" fill={GOLD} /><path d={`M78 -110 l ${20 + Math.sin(t * 9 + i) * 6} -24`} stroke="#FFF4D8" strokeWidth={3} /></g>)}</g>
);
const Beast: React.FC<{ y: number; t: number; rise: number }> = ({ y, t, rise }) => (
  <g transform={`translate(540 ${y + (1 - rise) * 500})`}>
    <circle cx={0} cy={-80} r={420} fill="url(#rglow)" />
    <path d="M-300 120 Q -200 -100 0 -120 Q 200 -100 300 120 Z" fill="#140406" stroke={RIM} strokeWidth={5} />
    {Array.from({ length: 7 }, (_, i) => { const a = -Math.PI + (i + 0.5) * (Math.PI / 7); const L = 300 + Math.sin(t * 2 + i) * 20; const hx = Math.cos(a) * L, hy = -100 + Math.sin(a) * L; return <g key={i}><path d={`M${Math.cos(a) * 80} ${-100 + Math.sin(a) * 60} Q ${hx * 0.6} ${hy * 0.8} ${hx} ${hy}`} stroke="#140406" strokeWidth={34} fill="none" /><path d={`M${Math.cos(a) * 80} ${-100 + Math.sin(a) * 60} Q ${hx * 0.6} ${hy * 0.8} ${hx} ${hy}`} stroke={RIM} strokeWidth={4} fill="none" /><circle cx={hx} cy={hy} r={30} fill="#140406" stroke={RIM} strokeWidth={4} /><path d={`M${hx - 18} ${hy - 22} l -12 -30 M ${hx + 18} ${hy - 22} l 12 -30`} stroke={RIM} strokeWidth={6} /><circle cx={hx + 8} cy={hy - 4} r={5} fill="#FF6A3A" /></g>; })}
  </g>
);
const Mountain: React.FC<{ p: number; t: number }> = ({ p, t }) => (
  <g transform={`translate(${780 - p * 280} ${-200 + p * 1350})`}>
    <path d="M0 -300 L 200 -360" stroke="#FF8A2A" strokeWidth={70} opacity={0.35} strokeLinecap="round" />
    <circle r={160} fill="url(#fglow)" /><path d="M-110 60 L -40 -110 L 20 -50 L 70 -130 L 120 60 Z" fill="#3A1A0A" stroke="#FF6A1A" strokeWidth={6} />
    <Flames x0={-120} x1={120} y={-60} h={120} t={t} n={6} />
  </g>
);
const sea = (y: number) => (<g><rect x={-100} y={y} width={1300} height={1000} fill="url(#sea)" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M-100 ${y + 30 + i * 40} L 1200 ${y + 30 + i * 40}`} stroke="#4A6A9A" strokeWidth={2} opacity={0.3} />)}</g>);
const Armies: React.FC<{ y: number; t: number }> = ({ y, t }) => (
  <g>
    <path d={`M-100 ${y - 200} L 150 ${y - 420} L 380 ${y - 230} L 560 ${y - 480} L 780 ${y - 260} L 950 ${y - 440} L 1200 ${y - 220} L 1200 ${y} L -100 ${y} Z`} fill="#3A0608" />
    {[-1, 1].map((sd) => Array.from({ length: 6 }, (_, i) => { const x = 540 + sd * (120 + i * 70); return <g key={`${sd}${i}`}><Fig x={x} y={y + 40 + (i % 2) * 20} s={0.5} t={t + i} face={sd > 0 ? -1 : 1} fill="#140406" rim={RIM} /><path d={`M${x - sd * 30} ${y - 140} l ${-sd * 60} -90`} stroke="#D8D8E0" strokeWidth={6} /></g>; }))}
  </g>
);
const LightPerson: React.FC<{ x: number; y: number; s: number; t: number; arms?: number }> = ({ x, y, s, t, arms = 1 }) => (
  <g><circle cx={x} cy={y - 220 * s} r={260 * s} fill="url(#lglow)" /><Fig x={x} y={y} s={s} t={t} arms={arms} fill="#FFF4D8" rim="#FFFFFF" /></g>
);

// ======================== 1 · ¿Y SI EL DIABLO SE ARREPINTIERA? ========================
const WD = merge(words(ddi, { perdonar: "perdón a", "Enviáselo": "Envíaselo", hebreos: "Hebreos", apocalipsis: "Apocalipsis", "edén": "Edén" }));
const D = finder(WD);
export const ZKDIABLO_TOTAL = Math.round((WD[WD.length - 1].e + 0.4) * FPS);
const hell = (t: number) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Stars t={t} n={60} h={800} /><Embers t={t} n={30} /></g>);
// ángel de luz (o rojo) con alas horizontales de plumas, estrella sobre la cabeza y brazos que se alzan
const LightAngel: React.FC<{ x: number; y: number; s: number; t: number; arms?: number; red?: number; star?: number }> = ({ x, y, s, t, arms = 0, red = 0, star = 1 }) => {
  const W = red > 0.5 ? "#8A1A20" : "#FFE6A8", B = red > 0.5 ? "#B0141C" : "#FFF4D8", f = Math.sin(t * 2.4) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={-220} r={420} fill={red > 0.5 ? "url(#rglow)" : "url(#lglow)"} opacity={0.8} />
      {[-1, 1].map((sd) => <g key={sd} transform={`scale(${sd} 1)`}><path d={`M20 -250 Q 260 ${-330 - f} 560 ${-300 - f} L 520 -262 L 540 -240 L 480 -222 L 500 -200 L 430 -190 L 440 -166 L 360 -164 L 360 -140 L 270 -150 L 260 -126 L 170 -150 Q 80 -170 20 -170 Z`} fill={W} opacity={0.95} /><path d={`M20 -250 Q 260 ${-330 - f} 560 ${-300 - f}`} stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={red > 0.5 ? 0.2 : 0.8} /></g>)}
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 40} -250 Q ${sd * (90 + arms * 30)} ${-200 - arms * 120} ${sd * (80 + arms * 70)} ${-130 - arms * 280}`} stroke={B} strokeWidth={30} fill="none" strokeLinecap="round" />)}
      <path d="M-62 120 Q -76 -60 -50 -250 Q 0 -280 50 -250 Q 76 -60 62 120 Z" fill={B} />
      <circle cx={0} cy={-300} r={46} fill={B} />
      <g opacity={star}><circle cx={0} cy={-470} r={110} fill={red > 0.5 ? "url(#rglow)" : "url(#lglow)"} /><circle cx={0} cy={-470} r={26} fill="#FFFFFF" />{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M0 -470 L ${Math.cos(k * 0.785 + t * 0.4) * 150} ${-470 + Math.sin(k * 0.785 + t * 0.4) * 150}`} stroke="#FFFFFF" strokeWidth={3} opacity={0.6} />)}</g>
    </g>
  );
};
const Shatter: React.FC<{ p: number }> = ({ p }) => p <= 0 || p >= 1 ? null : (
  <g>
    {p < 0.45 ? <g stroke="#FFFFFF" strokeWidth={3} fill="none" opacity={0.9}>{Array.from({ length: 12 }, (_, k) => <path key={k} d={`M540 1000 L ${540 + Math.cos(k * 0.52) * 1400 * io(p, 0, 0.3)} ${1000 + Math.sin(k * 0.52) * 1400 * io(p, 0, 0.3)}`} />)}{[120, 260, 420].map((r, k) => <circle key={k} cx={540} cy={1000} r={r * io(p, 0.1, 0.4)} />)}<circle cx={540} cy={1000} r={30} fill="#FFFFFF" /></g> : null}
    {p >= 0.45 ? Array.from({ length: 26 }, (_, i) => { const q = io(p, 0.45, 1); const x = rnd(i) * 1080, y = rnd(i + 2) * 1920 + q * q * 1400; return <path key={i} d={`M${x} ${y} l ${60 + rnd(i + 3) * 90} ${-30 + rnd(i + 4) * 80} l ${-40 + rnd(i + 5) * 60} ${70 + rnd(i + 6) * 80} Z`} fill="#2A0A0C" stroke="#FFFFFF" strokeWidth={2} transform={`rotate(${q * 200 * (rnd(i + 7) - 0.5)} ${x} ${y})`} opacity={1 - q} />; }) : null}
  </g>
);
const DemonBig: React.FC<{ t: number; arms: number; wing?: number; y?: number; s?: number; o?: number }> = ({ t, arms, wing = 1, y = 1450, s = 1.6, o = 1 }) => (
  <g opacity={o}><g transform={`translate(540 ${y}) scale(${0.4 + 0.6 * wing} 1) translate(-540 ${-y})`}><Demon x={540} y={y} s={s * 1.25} t={t} arms={0} o={0.0001} /></g><Demon x={540} y={y} s={s} t={t} arms={arms} wing={wing} /></g>
);
const nightSky = (t: number) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><Stars t={t} n={90} h={1200} /></g>);
const SD: Sc[] = [
  // 0 · primer plano de la cara → la cámara se aleja, abre las alas y extiende los brazos (portada)
  { at: 0, cam: [1.0, 1.0, 0, 0], draw: (lt, t) => { const z = 3.2 - 2.2 * io(lt, 0, 1.4); return (<g>{hell(t)}<g transform={`translate(540 ${840 + (1 - io(lt, 0, 1.4)) * 0}) scale(${z}) translate(-540 -840)`}><Cracks y={1450} t={t} /><Demon x={540} y={1450} s={1.6} t={t} arms={io(lt, 1.8, 2.3) * 0.45} wing={io(lt, 1.0, 1.6)} /></g><circle cx={540} cy={1450} r={260 * io(lt, 1.4, 1.7)} fill="url(#rglow)" opacity={1 - io(lt, 1.7, 2.3)} /></g>); } },
  // 1 · perdón: alza los brazos en V, alas abiertas
  { at: 2.4, cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g>{hell(t)}<Cracks y={1450} t={t} /><Demon x={540} y={1450} s={1.6} t={t} arms={0.45 + 0.55 * io(lt, 0, 0.4)} /></g>) },
  // 2 · ¿lo perdonaría?: un haz de luz baja desde arriba hasta él
  { at: 4.0, cam: [1.06, 1.12, 0, 0], draw: (lt, t) => (<g>{hell(t)}<rect x={490} y={0} width={100} height={260 + 1190 * io(lt, 0.2, 0.95)} fill="url(#beam)" /><Cracks y={1450} t={t} /><Demon x={540} y={1450} s={1.6} t={t} arms={1} /></g>) },
  // 3 · era un ángel perfecto, lleno de luz: el haz lo envuelve y aparece el ángel
  { at: 5.0, cam: [1.25, 1.05, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><rect x={440} y={0} width={200} height={1920} fill="url(#beam)" opacity={1 - io(lt, 0.4, 1.2) * 0.6} /><LightAngel x={540} y={1050} s={1.05} t={t} star={io(lt, 0.6, 1.4)} /><Clouds y={1380} t={t} c="#F0DCC0" /><Clouds y={1560} t={t + 4} c="#C8B49A" /></g>) },
  // 4 · quiso ser como Dios: alza los brazos
  { at: 8.4, cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><LightAngel x={540} y={1050} s={1.05} t={t} arms={io(lt, 0.7, 1.2)} /><Clouds y={1380} t={t} c="#F0DCC0" /><Clouds y={1560} t={t + 4} c="#C8B49A" /></g>) },
  // 5 · «subiré al cielo»: rollo abajo, el ángel arriba con los brazos alzados
  { at: 10.0, cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><LightAngel x={540} y={900} s={0.9} t={t} arms={1} /><Clouds y={1380} t={t} c="#F0DCC0" /><g transform="translate(0 420)"><Scroll txt={["«Subiré al cielo…", "y seré semejante", "al Altísimo»"]} ref_="ISAÍAS 14:13-14" on={io(lt, 0, 0.35)} /></g></g>) },
  // 6 · al Altísimo: destello rojo y el ángel se vuelve rojo
  { at: 12.3, cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><rect width={1080} height={1920} fill="#3A0A10" opacity={0.5} /><LightAngel x={540} y={900} s={0.9} t={t} red={io(lt, 0.1, 0.3)} star={0.6} /><circle cx={540} cy={700} r={120 + io(lt, 0, 0.6) * 500} fill="none" stroke={RED} strokeWidth={8} opacity={1 - io(lt, 0.3, 0.8)} /><Clouds y={1380} t={t} c="#E8C8C0" /><g transform="translate(0 420)"><Scroll txt={["«Subiré al cielo…", "y seré semejante", "al Altísimo»"]} ref_="ISAÍAS 14:13-14" on={1 - io(lt, 0.8, 1.1)} /></g></g>) },
  // 7 · «yo veía a Satanás caer del cielo como un rayo»: rollo, rayo, cae como punto rojo entre nubes
  { at: 14.4, cam: [1.0, 1.0, 0, 0], draw: (lt, t) => { const fall = io(lt, 1.2, 2.8); return (<g><rect width={1080} height={1920} fill="url(#navy)" /><g transform={`translate(0 ${-fall * 900})`}><g opacity={1 - io(lt, 1.1, 1.4)}><LightAngel x={540} y={900} s={0.9} t={t} red={1} star={0.6} /></g><Clouds y={1380} t={t} c="#E8C8C0" /><Clouds y={2100} t={t + 2} c="#C8B4B0" /><Clouds y={2500} t={t + 5} c="#C8B4B0" /></g><g opacity={io(lt, 1.0, 1.12) * (1 - io(lt, 2.6, 2.9))}><Lightning on={0.6 + 0.4 * Math.sin(t * 30)} t={t} /><circle cx={540} cy={700 + fall * 900} r={22} fill={RED} /><circle cx={540} cy={700 + fall * 900} r={90} fill="url(#rglow)" /></g><g transform="translate(0 420)"><Scroll txt={["«Yo veía a Satanás", "caer del cielo", "como un rayo»"]} ref_="LUCAS 10:18" on={io(lt, 0, 0.3) * (1 - io(lt, 1.1, 1.3))} /></g></g>); } },
  // 8 · ahora fíjate en algo raro: aterriza el demonio (chispas) y aparece un haz a la izquierda
  { at: 17.3, cam: [1.12, 1.0, 0, 0], draw: (lt, t) => { const d = io(lt, 0, 0.25); return (<g>{hell(t)}<rect x={220} y={0} width={110} height={1500} fill="url(#beam)" opacity={io(lt, 1.0, 1.4)} /><Cracks y={1300} t={t} /><Demon x={540} y={1300 - (1 - d) * 900} s={1.3} t={t} wing={0.4 + 0.6 * io(lt, 0.2, 0.6)} /><circle cx={540} cy={1300} r={300} fill="url(#rglow)" opacity={io(lt, 0.2, 0.3) * (1 - io(lt, 0.4, 1))} /><Embers t={t} n={50} /></g>); } },
  // 9 · el diablo nunca quiere volver: retrocede y se desvanece
  { at: 20.3, cam: [1.0, 1.05, 0, 0], draw: (lt, t) => { const b = io(lt, 0.6, 1.8); return (<g>{hell(t)}<rect x={220} y={0} width={110} height={1500} fill="url(#beam)" /><Cracks y={1300} t={t} /><Demon x={540} y={1300 - b * 120} s={1.3 - b * 0.6} t={t} o={1 - b * 0.7} /></g>); } },
  // 10 · Santiago escribió
  { at: 22.2, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g>{hell(t)}<rect x={220} y={0} width={110} height={1500} fill="url(#beam)" /><Cracks y={1300} t={t} /><Scroll txt={["«También los demonios", "creen, y tiemblan»"]} ref_="SANTIAGO 2:19" on={io(lt, 0, 0.3)} /></g>) },
  // 11 · los demonios creen en Dios… y tiemblan: multitud bajo el haz
  { at: 23.3, cam: [1.0, 1.1, 0, 60], draw: (lt, t) => { const sh = io(lt, 1.4, 1.6); return (<g>{hell(t)}<rect x={180} y={0} width={160} height={1500} fill="url(#beam)" /><Cracks y={1320} t={t} />{Array.from({ length: 3 }, (_, r) => Array.from({ length: 7 + r * 2 }, (_, i) => <g key={`${r}${i}`} transform={`translate(${Math.sin(t * 45 + i + r) * 5 * sh} 0)`}><Demon x={40 + i * (1000 / (6 + r * 2))} y={1320 + r * 110} s={0.32 + r * 0.1} t={t + i} wing={0.7} /></g>))}</g>); } },
  // 12 · creen, pero no se arrepienten: la multitud se oscurece, brillo rojo abajo
  { at: 25.5, cam: [1.12, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#1A0204" /><Cracks y={1320} t={t} />{Array.from({ length: 2 }, (_, r) => Array.from({ length: 9 }, (_, i) => <Demon key={`${r}${i}`} x={60 + i * 120} y={1340 + r * 110} s={0.38 + r * 0.1} t={t + i} wing={0.7} o={0.7} />))}<circle cx={540} cy={1700} r={260} fill="url(#rglow)" /></g>) },
  // 13 · padre de mentira: el Edén
  { at: 27.0, cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<Tree x={620} y={1450} t={t} /><Ground y={1450} c="#0E1222" /><Fig x={290} y={1450} s={1.1} t={t} fill="#2C3E70" rim="#A8C8FF" /><g transform="translate(0 120)"><Scroll txt={["«Es mentiroso,", "y padre de mentira»"]} ref_="JUAN 8:44" on={io(lt, 1.5, 1.8)} /></g></g>) },
  // 14 · desde el Edén no ha dejado de engañar: estira la mano y toma el fruto, que brilla en rojo
  { at: 29.5, cam: [1.0, 1.1, 60, 0], draw: (lt, t) => { const r = io(lt, 0.5, 1.4); return (<g>{nightSky(t)}<Tree x={620} y={1450} t={t} /><Ground y={1450} c="#0E1222" /><Fig x={290} y={1450} s={1.1} t={t} fill="#2C3E70" rim="#A8C8FF" /><path d={`M330 1170 L ${330 + r * 220} ${1170 - r * 100}`} stroke="#2C3E70" strokeWidth={30} strokeLinecap="round" /><circle cx={560} cy={1060} r={18 + io(lt, 1.5, 1.8) * 6} fill={io(lt, 1.5, 1.8) > 0.5 ? RED : "#FFB040"} /><circle cx={560} cy={1060} r={90} fill="url(#rglow)" opacity={io(lt, 1.5, 1.9)} /></g>); } },
  // 15 · por eso el Apocalipsis ya escribió su final: rollo sobre la lava; el rollo se inclina y cae
  { at: 31.9, cam: [1.0, 1.06, 0, 0], draw: (lt, t) => { const fl = io(lt, 2.1, 2.8); return (<g><rect width={1080} height={1920} fill="#140406" /><Lava y={1650 - io(lt, 2.0, 2.8) * 200} t={t} /><g transform={`translate(${fl * 60} ${fl * 700}) rotate(${fl * 25} 540 960)`} opacity={1 - io(lt, 2.6, 2.8)}><Scroll txt={["«El diablo fue lanzado", "al lago de fuego»"]} ref_="APOCALIPSIS 20:10" on={io(lt, 0.2, 0.5)} /></g></g>); } },
  // 16 · el lago de fuego: la lava sube y lo llena todo
  { at: 34.7, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#2A0404" /><Lava y={1450 - io(lt, 0, 0.6) * 550} t={t} /><circle cx={540} cy={900} r={300} fill="url(#lglow)" opacity={0.6} /><Embers t={t} n={80} /></g>) },
  // 17 · Hebreos: cielo azul de noche, haz central, ángeles en V y el rollo
  { at: 35.6, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<rect x={440} y={0} width={200} height={1920} fill="url(#beam)" />{Array.from({ length: 8 }, (_, i) => { const sd = i < 4 ? -1 : 1, k = i % 4; return <LightAngel key={i} x={540 + sd * (130 + k * 110)} y={1250 - k * 60} s={0.22} t={t + i} star={0} />; })}<Clouds y={1600} t={t} c="#B8A890" o={0.6} /><Scroll txt={["«No socorrió a los ángeles,", "sino a la descendencia", "de Abraham»"]} ref_="HEBREOS 2:16" on={io(lt, 0, 0.3)} /></g>) },
  // 18 · no vino a rescatar ángeles: los ángeles en V suben, la gente abajo, Jesús baja por el haz
  { at: 38.5, cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<rect x={440} y={0} width={200} height={1920} fill="url(#beam)" />{Array.from({ length: 8 }, (_, i) => { const sd = i < 4 ? -1 : 1, k = i % 4; return <LightAngel key={i} x={540 + sd * (130 + k * 110)} y={560 - k * 60 - lt * 40} s={0.2} t={t + i} star={0} />; })}<Clouds y={900} t={t} c="#B8A890" o={0.5} /><g transform={`translate(0 ${io(lt, 0.4, 2) * 500})`}><circle cx={540} cy={880} r={220} fill="url(#lglow)" /><Fig x={540} y={1050} s={0.75} t={t} fill="#FFF4D8" rim="#FFFFFF" /></g><People y={1760} n={11} s={0.5} t={t} /></g>) },
  // 19 · vino por nosotros: Jesús entre la gente abre los brazos
  { at: 40.6, cam: [1.05, 1.15, 0, 80], draw: (lt, t) => (<g>{nightSky(t)}<rect x={440} y={0} width={200} height={1920} fill="url(#beam)" /><LightPerson x={540} y={1560} s={0.8} t={t} arms={io(lt, 0.4, 0.8)} /><circle cx={540} cy={1300} r={500} fill="url(#lglow)" opacity={io(lt, 0.4, 0.9) * 0.7} /><People y={1780} n={11} s={0.5} t={t} /></g>) },
  // 20 · así que la pregunta no es si Dios lo perdonaría: el demonio con los brazos en V, haz pequeño arriba
  { at: 42.1, cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g>{hell(t)}<rect x={490} y={0} width={100} height={300} fill="url(#beam)" /><Cracks y={1450} t={t} /><Demon x={540} y={1450} s={1.6} t={t} arms={1} /></g>) },
  // 21 · es que el diablo nunca quiso pedirlo: la pantalla se rompe; queda lejos, de espaldas a la luz, y se va
  { at: 45.4, cam: [1.0, 1.0, 0, 0], draw: (lt, t) => { const b = io(lt, 1.2, 2.2); return (<g>{hell(t)}<rect x={220} y={0} width={130} height={1500} fill="url(#beam)" opacity={io(lt, 0.5, 0.8)} /><Cracks y={1450} t={t} />{lt < 0.35 ? <Demon x={540} y={1450} s={1.6} t={t} arms={1} /> : <Demon x={620} y={1450 - b * 100} s={1.0 - b * 0.4} t={t} o={1 - b * 0.8} />}<Shatter p={io(lt, 0, 0.8)} /></g>); } },
  // 22 · pero a ti, Dios todavía te espera con los brazos abiertos: camino de luz sobre el mar
  { at: 47.6, cam: [1.0, 1.08, 0, 0], draw: (lt, t) => { const op = io(lt, 2.0, 2.4); return (<g>{nightSky(t)}<Clouds y={500} t={t} c="#C8B49A" o={0.7} /><Clouds y={760} t={t + 3} c="#A89880" o={0.5} />{sea(1080)}<path d="M500 1080 L 580 1080 L 900 1920 L 180 1920 Z" fill="#FFE6A8" opacity={0.55} /><g opacity={io(lt, 0.3, 0.9)}><LightPerson x={540} y={1080} s={0.55} t={t} arms={op} /></g><circle cx={540} cy={960} r={500} fill="url(#lglow)" opacity={op * (1 - io(lt, 2.5, 3)) * 0.9} /><Fig x={540} y={1760 - io(lt, 0, 2.5) * 120} s={0.85} t={t} walk={1 - op} arms={io(lt, 2.2, 2.6) * 0.5} fill="#1A2A4A" rim="#FFF4D8" /></g>); } },
];
const SDS = [...SD].sort((a, b) => a.at - b.at);
export const ZKDiablo: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKDIABLO_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><PDefs /><XDefs /></svg>
      <Stage scenes={SDS} t={t} />
      <Finish f={f} />
      <Cap t={Math.max(t, WD[0].s)} W={WD} keys={new Set(["diablo", "perdon", "perdonaria", "perfecto", "luz", "dios", "satanas", "rayo", "raro", "tiemblan", "arrepienten", "mentira", "final", "fuego", "angeles", "nosotros", "abiertos"])} />
      <Audio src={staticFile("zk20/diablo.wav")} />
      <Audio src={staticFile("zk/songs/zk1_ah.mp3")} volume={(fr) => 0.32 * (1 - io(fr / FPS, T - 0.4, T))} />
    </AbsoluteFill>
  );
};

// ======================== 2 · ¿CÓMO SERÁ EL FIN DEL MUNDO? ========================
const WF = merge(words(dfi, { seis: "6", apocalipsis: "Apocalipsis" })).reduce((o, w) => { const p = o[o.length - 1]; if (p && /^6+[.,]?$/.test(p.w) && /^6[.,]?$/.test(w.w) && p.w.replace(/[.,]/g, "").length < 3) { p.w = p.w.replace(/[.,]/g, "") + w.w; p.e = w.e; } else o.push({ ...w }); return o; }, [] as ReturnType<typeof words>);
const F = finder(WF);
export const ZKFIN_TOTAL = Math.round((WF[WF.length - 1].e + 0.4) * FPS);
// ---- piezas del fin del mundo (fieles a la referencia) ----
const Hooded: React.FC<{ x: number; y: number; s: number; c?: string; mark?: number }> = ({ x, y, s, c = "#2A3A6A", mark = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 Q -70 -120 -50 -200 Q -46 -250 0 -262 Q 46 -250 50 -200 Q 70 -120 60 0 Z" fill={c} stroke="#FFE6A8" strokeWidth={3} strokeOpacity={0.6} />
    <circle cx={0} cy={-232} r={10} fill={RED} opacity={mark} /><circle cx={0} cy={-232} r={30} fill="url(#rglow)" opacity={mark} />
  </g>
);
const Crowd: React.FC<{ y: number; c?: string; mark?: number; n?: number }> = ({ y, c, mark = 0, n = 9 }) => (
  <g>{Array.from({ length: n }, (_, i) => <Hooded key={i} x={60 + i * (960 / (n - 1))} y={y + (i % 2) * 24} s={0.9 + (i % 3) * 0.08} c={c} mark={mark * io(mark * 10, i * 0.6, i * 0.6 + 1)} />)}</g>
);
const Town: React.FC<{ y: number; lit?: number; gold?: number; mark?: number }> = ({ y, lit = 0.8, gold = 0, mark = 0 }) => (
  <g><Houses y={y} lit={lit} /><rect x={-100} y={y + 20} width={1300} height={700} fill={gold > 0.5 ? "#3A2414" : "#121628"} /><path d={`M-100 ${y + 20} L 1200 ${y + 20}`} stroke="#FFE6A8" strokeWidth={2} opacity={0.5} /><Crowd y={y + 330} c={gold > 0.5 ? "#8A6A3A" : "#2A3A6A"} mark={mark} /></g>
);
const Meteor: React.FC<{ x0: number; p: number; y1: number }> = ({ x0, p, y1 }) => p <= 0 ? null : p < 1 ? (
  <g><path d={`M${x0 - p * 260} ${-80 + p * (y1 + 80)} l 200 -300`} stroke="url(#beam)" strokeWidth={50} opacity={0.7} /><circle cx={x0 - p * 260} cy={-80 + p * (y1 + 80)} r={26} fill="#FFE0A0" /><circle cx={x0 - p * 260} cy={-80 + p * (y1 + 80)} r={70} fill="url(#lglow)" /></g>
) : <circle cx={x0 - 260} cy={y1} r={60 + (p - 1) * 500} fill="none" stroke="#FFD08A" strokeWidth={6} opacity={Math.max(0, 1 - (p - 1) * 2.5)} />;
const Cone: React.FC<{ o?: number }> = ({ o = 1 }) => <path d="M380 -40 L 700 -40 L 1000 1700 L 80 1700 Z" fill="url(#beam)" opacity={0.35 * o} />;
const Kings: React.FC<{ t: number; cross: number }> = ({ t, cross }) => (
  <g>{[-1, 1].map((sd) => <g key={sd}><Fig x={540 + sd * 230} y={1600} s={1.2} crown t={t} face={sd > 0 ? -1 : 1} fill="#3A0A10" rim="#FFC08A" /><path d={`M${540 + sd * 150} 1250 L ${540 + sd * (150 - 120 * cross) - sd * 20} ${1250 - 260}`} stroke="#FFD8C8" strokeWidth={10} strokeLinecap="round" /><path d={`M${540 + sd * 150} 1250 L ${540 + sd * (150 - 120 * cross) - sd * 20} ${1250 - 260}`} stroke={RED} strokeWidth={26} opacity={0.35} strokeLinecap="round" /></g>)}</g>
);
const Earth: React.FC<{ y: number }> = ({ y }) => (
  <g><circle cx={320} cy={y} r={300} fill="url(#lglow)" opacity={0.5} /><circle cx={320} cy={y} r={230} fill="#2A5A9A" /><path d={`M200 ${y - 120} q 60 -40 120 10 q 40 60 -20 90 q -80 20 -100 -100 Z M 380 ${y + 20} q 80 -10 90 60 q -40 80 -110 30 Z`} fill="#3A8A4A" /><circle cx={320} cy={y} r={230} fill="none" stroke="#BFE0FF" strokeWidth={8} opacity={0.6} /></g>
);
const Rock: React.FC<{ y: number }> = ({ y }) => <path d={`M560 ${y} Q 700 ${y - 120} 860 ${y - 60} Q 1000 ${y} 1080 ${y + 60} L 1080 1920 L 520 1920 Z`} fill="#10121E" stroke="#FFE6A8" strokeWidth={3} strokeOpacity={0.4} />;
const SF: Sc[] = [
  // 0 · sol, luna gris, meteoros que impactan el pueblo (portada)
  { at: 0, cam: [1.0, 1.1, 0, 40], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><Stars t={t} /><Sun x={270} y={620} r={170} /><Moon x={850} y={480} r={80} /><Meteor x0={900} p={io(lt, 0, 0.9) + Math.max(0, lt - 0.9) * 1.2} y1={1250} /><Meteor x0={1100} p={io(lt, 0.8, 1.7) + Math.max(0, lt - 1.7) * 1.2} y1={1250} /><Meteor x0={700} p={io(lt, 1.9, 2.6) + Math.max(0, lt - 2.6) * 1.2} y1={1250} /><Town y={1250} /></g>) },
  // 1 · el sol se vuelve negro
  { at: F("sol", 0, 3.5), cam: [1.12, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><rect width={1080} height={1920} fill="#5A0A12" opacity={0.35 * io(lt, 0.3, 1.2)} /><Stars t={t} /><Sun x={300} y={640} r={180} black={io(lt, 0.3, 1.0)} /><Moon x={850} y={480} r={80} /><Town y={1250} lit={0.6} /></g>) },
  // 2 · la luna roja como sangre
  { at: F("luna", 0, 5), cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Stars t={t} /><Sun x={300} y={640} r={180} black={1} /><Moon x={850} y={480} r={80} red={io(lt, 0.1, 0.8)} /><Town y={1250} lit={0.5} /></g>) },
  // 3 · las estrellas caen del cielo e impactan
  { at: F("estrellas", 0, 7), cam: [1.0, 1.12, 0, 40], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Sun x={300} y={640} r={180} black={1} /><Moon x={850} y={480} r={80} red={1} />{Array.from({ length: 6 }, (_, i) => { const st = i * 0.35; return <Meteor key={i} x0={500 + rnd(i) * 650} p={io(lt, st, st + 0.8) + Math.max(0, lt - st - 0.8) * 1.2} y1={1250} />; })}<Town y={1250} lit={0.5} /></g>) },
  // 4 · un libro sellado con siete sellos: entra inclinado bajo un foco
  { at: F("todo", 0, 10), cam: [1.0, 1.06, 0, 0], draw: (lt, t) => { const k = io(lt, 0, 0.8); return (<g><rect width={1080} height={1920} fill="url(#navy)" /><Stars t={t} n={60} /><Cone /><g transform={`translate(${(1 - k) * -200} ${(1 - k) * -400}) rotate(${(1 - k) * -14} 540 1150)`}><Seals y={1150} broken={0} t={t} /></g></g>); } },
  // 5 · que solo Jesús puede abrir: aparece detrás, de luz
  { at: F("solo", 0, 13), cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><Stars t={t} n={60} /><Cone /><g opacity={io(lt, 0, 0.6)}><LightPerson x={540} y={1100} s={0.95} t={t} arms={0.2} /></g><Seals y={1150} broken={0} t={t} /></g>) },
  // 6 · al romperlos: los sellos se rompen y el rollo queda limpio
  { at: F("romperlos", 0, 15.4), cam: [1.08, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><Cone /><LightPerson x={540} y={1100} s={0.95} t={t} arms={0.2} /><Seals y={1150} broken={Math.floor(io(lt, 0, 0.6) * 8)} t={t} /></g>) },
  // 7 · salen cuatro jinetes: los cuatro en fila galopando
  { at: F("cuatro", 0, 16.5), cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><Stars t={t} />{sea(1100)}{[["#F0EEE8", "bow"], ["#A01016", "sword"], ["#1A1A1E", "scale"], ["#8AA090", "none"]].map(([c, pr], i) => <Horse key={i} x={-120 + i * 280 + lt * 140} y={1100} s={0.42} t={t + i} c={c} rider={i === 0 ? "#F0EEE8" : "#1A1A1A"} prop={pr as "bow"} crown={i === 0} />)}</g>) },
  // 8–11 · cada jinete entra galopando de cerca
  { at: F("conquista", 0, 18), cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><circle cx={540} cy={1000} r={600} fill="url(#lglow)" opacity={0.35} />{sea(1350)}<Horse x={-200 + io(lt, 0, 0.5) * 680} y={1350} s={1.15} t={t} c="#F0EEE8" rider="#F0EEE8" crown prop="bow" /></g>) },
  { at: F("guerra", 0, 19.5), cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#1A0A12" /><circle cx={540} cy={1000} r={600} fill="url(#rglow)" opacity={0.6} />{sea(1350)}<Horse x={-200 + io(lt, 0, 0.5) * 680} y={1350} s={1.15} t={t} c="#A01016" prop="sword" /></g>) },
  { at: F("hambre", 0, 20.5), cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#2A2A3A" /><circle cx={540} cy={1000} r={600} fill="url(#lglow)" opacity={0.25} />{sea(1350)}<Horse x={-200 + io(lt, 0, 0.5) * 680} y={1350} s={1.15} t={t} c="#1A1A1E" rider="#0A0A0A" prop="scale" /></g>) },
  { at: F("muerte", 0, 21.5), cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#14221C" /><circle cx={540} cy={1000} r={600} fill="url(#lglow)" opacity={0.2} />{sea(1350)}<Horse x={-200 + io(lt, 0, 0.5) * 680} y={1350} s={1.15} t={t} c="#6A8A70" rider="#1A1A1A" /></g>) },
  // 12 · suenan siete trompetas: ángeles en arco con ondas de sonido, mar abajo
  { at: F("despues", 0, 23), cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><Stars t={t} /><Trumpets y={900} t={t} n={Math.ceil(io(lt, 0, 0.8) * 7)} />{[0, 1, 2].map((k) => <path key={k} d={`M${140 - k * 40} ${700 - k * 40} Q 540 ${420 - k * 60} ${940 + k * 40} ${700 - k * 40}`} stroke="#FFF4D8" strokeWidth={3} fill="none" opacity={0.4 * (0.5 + 0.5 * Math.sin(t * 6 - k))} />)}{sea(1400)}</g>) },
  // 13 · una montaña de fuego cae al mar: salpicadura roja
  { at: F("montana", 0, 25), cam: [1.0, 1.12, 0, 40], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><Stars t={t} /><g opacity={1 - io(lt, 0.2, 0.8)}><Trumpets y={700} t={t} n={7} /></g>{sea(1400)}<Mountain p={io(lt, 0, 1.4)} t={t} /><circle cx={500} cy={1420} r={500 * io(lt, 1.3, 1.9)} fill="url(#rglow)" opacity={1 - io(lt, 1.9, 2.8)} /></g>) },
  // 14 · aparece la bestia: sube detrás del horizonte, sobre la fila de gente
  { at: F("aparece", 0, 27), cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Beast y={1050} t={t} rise={io(lt, 0, 1.0)} /><rect x={-100} y={1150} width={1300} height={900} fill="#3A0A10" /><Crowd y={1650} /></g>) },
  // 15 · a todos les ponen su marca: puntos rojos en la frente
  { at: F("todos", 0, 29), cam: [1.06, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Beast y={1000} t={t} rise={1} /><rect x={-100} y={1100} width={1300} height={900} fill="#3A0A10" /><Crowd y={1600} mark={io(lt, 0.2, 1.4)} /></g>) },
  // 16 · el 666
  { at: F("6", 0, 31), cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Beast y={1000} t={t} rise={1} /><rect x={-100} y={1100} width={1300} height={900} fill="#3A0A10" /><Crowd y={1600} mark={1} /><Big txt="666" y={1270} on={io(lt, 0, 0.4)} size={220} c="#FFE0D8" /></g>) },
  // 17 · los reyes se reúnen: dos reyes cruzan espadas delante de los ejércitos
  { at: F("reyes", 0, 33), cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Armies y={1350} t={t} /><Kings t={t} cross={io(lt, 1.0, 1.8)} /></g>) },
  // 18 · Armagedón
  { at: F("armagedon", 0, 36), cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Armies y={1350} t={t} /><Kings t={t} cross={1} /><Big txt="ARMAGEDÓN" y={760} on={io(lt, 0, 0.5)} size={110} /></g>) },
  // 19 · pero entonces el cielo se abre: la bestia abajo, una luz nace arriba
  { at: F("pero", 0, 38), cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#1A0408" /><Beast y={1820} t={t} rise={1} /><circle cx={540} cy={800} r={80 + io(lt, 0.6, 1.6) * 500} fill="url(#lglow)" opacity={io(lt, 0.5, 1.2)} /></g>) },
  // 20 · Jesús regresa en un caballo blanco: baja dentro de la luz
  { at: F("jesus", 1, 40), cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#1A0408" /><circle cx={540} cy={900} r={620} fill="url(#lglow)" /><Horse x={440} y={900 + io(lt, 0, 1.5) * 260} s={0.9} t={t} c="#FFFFFF" rider="#FFF4D8" crown /><Beast y={1820} t={t} rise={1} /></g>) },
  // 21 · la bestia es derrotada: anillos de luz y se hunde
  { at: F("derrotada", 0, 42), cam: [1.0, 1.08, 0, 60], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#1A0408" /><circle cx={540} cy={900} r={620} fill="url(#lglow)" /><Horse x={440} y={1160} s={0.9} t={t} c="#FFFFFF" rider="#FFF4D8" crown />{[0, 1].map((k) => <ellipse key={k} cx={540} cy={1700} rx={200 + io(lt, k * 0.3, k * 0.3 + 0.8) * 400} ry={50 + io(lt, k * 0.3, k * 0.3 + 0.8) * 90} fill="none" stroke="#FFF4D8" strokeWidth={8} opacity={1 - io(lt, k * 0.3 + 0.5, k * 0.3 + 1)} />)}<Beast y={1820} t={t} rise={1 - io(lt, 0.2, 1.2)} /></g>) },
  // 22 · lo que casi nadie cuenta: rollo Apocalipsis 21:1
  { at: F("casi", 0, 44.5), cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0A14" /><Stars t={t} n={60} /><Scroll txt={["«Vi un cielo nuevo", "y una tierra nueva»"]} ref_="APOCALIPSIS 21:1" on={io(lt, 0, 0.35)} /></g>) },
  // 23 · Juan vio un cielo nuevo: Juan sobre una roca frente al mar, amanece
  { at: F("juan", 0, 46), cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><rect width={1080} height={1920} fill="url(#dsky)" opacity={io(lt, 0.4, 1.8)} /><circle cx={540} cy={1100} r={200 + io(lt, 0.4, 1.8) * 300} fill="url(#lglow)" opacity={io(lt, 0.3, 1.5)} />{sea(1120)}<Rock y={1500} /><Fig x={760} y={1460} s={1.0} t={t} fill="#1A2244" rim="#FFE6A8" /></g>) },
  // 24 · y una tierra nueva: la Tierra sube y Juan la señala
  { at: F("tierra", 1, 48), cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#dsky)" /><Earth y={1120 - io(lt, 0, 1.2) * 200} />{sea(1120)}<Rock y={1500} /><Fig x={760} y={1460} s={1.0} t={t} fill="#1A2244" rim="#FFE6A8" /><path d={`M730 1170 L ${730 - io(lt, 0.5, 1) * 150} ${1170 - io(lt, 0.5, 1) * 120}`} stroke="#1A2244" strokeWidth={26} strokeLinecap="round" /></g>) },
  // 25 · una ciudad de oro baja del cielo
  { at: F("ciudad", 0, 50), cam: [1.0, 1.12, 0, -60], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hsky)" /><circle cx={540} cy={1250} r={400} fill="url(#lglow)" /><City x={540} y={300 + io(lt, 0, 2.2) * 350} s={0.85} t={t} /><Clouds y={1000} t={t} c="#FFF4E8" o={0.8} /><path d="M-100 1500 Q 540 1420 1180 1500 L 1180 1920 L -100 1920 Z" fill="#2A1E2A" /><Hooded x={540} y={1760} s={1.4} /></g>) },
  // 26 · Dios seca toda lágrima: de cerca, la luz llena la escena
  { at: F("dios", 0, 53), cam: [1.15, 1.25, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hsky)" /><City x={540} y={500} s={1.1} t={t} /><Clouds y={1050} t={t} c="#FFF4E8" /><circle cx={540} cy={1300} r={500} fill="url(#lglow)" opacity={0.6 + io(lt, 0, 1.5) * 0.4} /><path d="M-100 1550 Q 540 1480 1180 1550 L 1180 1920 L -100 1920 Z" fill="#2A1E2A" /><Hooded x={540} y={1880} s={2.0} /></g>) },
  // 27 · ya no habrá muerte ni dolor: alza los brazos en la luz
  { at: F("ya", 0, 55), cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hsky)" /><Clouds y={700} t={t} c="#FFF4E8" o={0.7} /><circle cx={540} cy={1100} r={700} fill="url(#lglow)" /><LightPerson x={540} y={1700} s={1.25} t={t} arms={io(lt, 0, 0.6)} /></g>) },
  // 28 · así que, según el Apocalipsis: sol negro y luna roja entre nubes
  { at: F("asi", 0, 58), cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Stars t={t} /><Sun x={300} y={700} r={180} black={1} /><Moon x={860} y={520} r={80} red={1} /><g opacity={1 - io(lt, 0.4, 1.4)}><Clouds y={600} t={t * 3} c="#C8B4B0" /><Clouds y={1100} t={t * 3 + 4} c="#C8B4B0" /></g></g>) },
  // 29 · el fin del mundo no es el final: vuelve el pueblo, bajo el sol negro
  { at: F("fin", 1, 60), cam: [1.0, 1.06, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Stars t={t} /><Sun x={300} y={640} r={180} black={1} /><Moon x={860} y={480} r={80} red={1} /><g transform={`translate(0 ${(1 - io(lt, 0, 0.8)) * 500})`}><Town y={1250} lit={0.5} /></g></g>) },
  // 30 · es un nuevo comienzo: el sol vuelve a ser de oro y el pueblo se ilumina
  { at: F("nuevo", 1, 62), cam: [1.0, 1.08, 0, 0], draw: (lt, t) => { const g = io(lt, 0, 0.8); return (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><rect width={1080} height={1920} fill="url(#hsky)" opacity={g} /><Sun x={300} y={640} r={180} black={1 - g} /><Moon x={860} y={480} r={80} red={1} /><circle cx={540} cy={1250} r={600} fill="url(#lglow)" opacity={g * 0.7} /><Town y={1250} lit={1} gold={g} /></g>); } },
];
const SFS = [...SF].sort((a, b) => a.at - b.at);
export const ZKFin: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKFIN_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><PDefs /><XDefs /></svg>
      <Stage scenes={SFS} t={t} />
      <Finish f={f} />
      <Cap t={Math.max(t, WF[0].s)} W={WF} keys={new Set(["fin", "apocalipsis", "negro", "sangre", "estrellas", "sellos", "jesus", "jinetes", "conquista", "guerra", "hambre", "muerte", "trompetas", "fuego", "bestia", "marca", "666", "armagedon", "blanco", "nuevo", "nueva", "oro", "lagrima", "dolor", "comienzo"])} />
      <Audio src={staticFile("zk20/fin.wav")} />
      <Audio src={staticFile("zk/songs/short2_ah.mp3")} trimBefore={200 * FPS} volume={(fr) => 0.32 * (1 - io(fr / FPS, T - 0.4, T))} />
    </AbsoluteFill>
  );
};
void cl; void KFONT; void Label;
