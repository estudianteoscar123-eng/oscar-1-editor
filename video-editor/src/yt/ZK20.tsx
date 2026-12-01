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
    <linearGradient id="heaven" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A1A2E" /><stop offset="55%" stopColor="#6A5A6A" /><stop offset="100%" stopColor="#F4E0B8" /></linearGradient>
    <linearGradient id="lava" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFD06A" /><stop offset="40%" stopColor="#FF6A1A" /><stop offset="100%" stopColor="#8A0A0A" /></linearGradient>
    <linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFF4D8" stopOpacity={0} /><stop offset="50%" stopColor="#FFF4D8" stopOpacity={0.9} /><stop offset="100%" stopColor="#FFF4D8" stopOpacity={0} /></linearGradient>
    <radialGradient id="rglow"><stop offset="0%" stopColor="#FF3A20" stopOpacity={0.8} /><stop offset="100%" stopColor="#8A0A0A" stopOpacity={0} /></radialGradient>
    <radialGradient id="sun" cx="40%" cy="40%"><stop offset="0%" stopColor="#FFF4C0" /><stop offset="60%" stopColor="#F0B040" /><stop offset="100%" stopColor="#B86A10" /></radialGradient>
    <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A2A44" /><stop offset="100%" stopColor="#05080E" /></linearGradient>
  </defs>
);
// demonio: silueta con contorno rojo brillante, alas de murciélago, cuernos y cola
const Demon: React.FC<{ x: number; y: number; s: number; t: number; arms?: number; wing?: number; o?: number }> = ({ x, y, s, t, arms = 0, wing = 1, o = 1 }) => {
  const f = Math.sin(t * 3) * 6 * wing, a = arms;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke="#FF2A1A" strokeWidth={5} strokeLinejoin="round">
      <circle cx={0} cy={-260} r={380} fill="url(#rglow)" stroke="none" opacity={0.6} />
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 40} -300 L ${sd * 220} ${-470 - f} L ${sd * 330} ${-380 - f} L ${sd * 300} -300 L ${sd * 360} -250 L ${sd * 260} -230 L ${sd * 280} -170 L ${sd * 150} -200 Z`} fill="#140406" />)}
      <path d="M-60 0 Q -80 -150 -70 -300 Q -40 -340 0 -345 Q 40 -340 70 -300 Q 80 -150 60 0 Z" fill="#0A0204" />
      <path d="M60 -20 Q 160 20 180 -60 L 196 -40 L 186 -76 Z" fill="#0A0204" />
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 60} -290 Q ${sd * (120 + a * 40)} ${-240 - a * 160} ${sd * (110 + a * 70)} ${-170 - a * 300}`} stroke="#FF2A1A" strokeWidth={26} fill="none" strokeLinecap="round" />)}
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 60} -290 Q ${sd * (120 + a * 40)} ${-240 - a * 160} ${sd * (110 + a * 70)} ${-170 - a * 300}`} stroke="#0A0204" strokeWidth={16} fill="none" strokeLinecap="round" />)}
      <circle cx={0} cy={-390} r={46} fill="#0A0204" />
      <path d="M-30 -420 Q -70 -470 -60 -510 Q -40 -470 -12 -436 Z M 30 -420 Q 70 -470 60 -510 Q 40 -470 12 -436 Z" fill="#0A0204" />
      <circle cx={-16} cy={-394} r={6} fill="#FF6A3A" stroke="none" /><circle cx={16} cy={-394} r={6} fill="#FF6A3A" stroke="none" />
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
const WD = merge(words(ddi, {}));
const D = finder(WD);
export const ZKDIABLO_TOTAL = Math.round((WD[WD.length - 1].e + 0.4) * FPS);
const hell = (t: number) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Stars t={t} n={60} h={800} /><Embers t={t} n={30} /></g>);
const SD: Sc[] = [
  // 0 · el demonio sobre tierra agrietada (portada)
  { at: 0, cam: [1.0, 1.12, 0, 60], draw: (lt, t) => (<g>{hell(t)}<Cracks y={1450} t={t} /><Demon x={540} y={1450} s={1.6} t={t} /></g>) },
  // 1 · pedir perdón: alza los brazos
  { at: D("perdon", 0, 2.4), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g>{hell(t)}<Cracks y={1450} t={t} /><Demon x={540} y={1450} s={1.5} t={t} arms={io(lt, 0, 0.6)} /></g>) },
  // 2 · ¿lo perdonaría?: una columna de luz cae sobre él
  { at: D("lo", 0, 4.2), cam: [1.0, 1.15, 0, 40], draw: (lt, t) => (<g>{hell(t)}<rect x={460} y={0} width={160} height={1500 * io(lt, 0, 0.5)} fill="url(#beam)" /><Cracks y={1450} t={t} /><Demon x={540} y={1450} s={1.5} t={t} arms={1} /></g>) },
  // 3 · ángel perfecto, lleno de luz
  { at: D("dicen", 0, 6.4), cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#heaven)" /><Beams t={t} n={5} /><Wings x={540} y={900} s={1.1} t={t} /><Clouds y={1350} t={t} c="#FFF4E8" /></g>) },
  // 4 · quiso ser como Dios: sube con los brazos abiertos
  { at: D("pero", 0, 10), cam: [1.0, 1.15, 0, -80], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#heaven)" /><Wings x={540} y={1000 - lt * 80} s={0.9} t={t} /><Clouds y={1400} t={t} c="#FFF4E8" /></g>) },
  // 5 · «subiré al cielo» (Isaías 14)
  { at: D("subire", 0, 12), cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#heaven)" /><Wings x={540} y={760} s={0.7} t={t} /><Clouds y={1400} t={t} c="#FFF4E8" /><g transform="translate(0 260)"><Scroll txt={["«Subiré al cielo…", "y seré semejante", "al Altísimo»"]} ref_="ISAÍAS 14:14" on={io(lt, 0, 0.35)} /></g></g>) },
  // 6 · y Jesús dijo: se vuelve rojo, alas oscuras
  { at: D("jesus", 0, 15), cam: [1.0, 1.12, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#heaven)" /><rect width={1080} height={1920} fill="#5A0A10" opacity={0.5 * io(lt, 0, 1)} /><Clouds y={1400} t={t} c="#F0C8C0" /><g transform={`translate(540 ${820 + io(lt, 0.4, 2) * 200})`}><circle r={300} fill="url(#rglow)" /><Fig x={0} y={220} s={0.8} t={t} arms={0.6} fill="#8A0A12" rim={RIM} /></g></g>) },
  // 7 · «caer del cielo como un rayo» (Lucas 10)
  { at: D("yo", 0, 17), cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0406" /><Lightning on={0.5 + 0.4 * Math.sin(t * 30)} t={t} /><Scroll txt={["«Yo veía a Satanás", "caer del cielo", "como un rayo»"]} ref_="LUCAS 10:18" on={io(lt, 0, 0.35)} /></g>) },
  // 8 · ahora fíjate en algo raro: el demonio bajo columnas de luz
  { at: D("ahora", 0, 21), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g>{hell(t)}<Beams t={t} n={3} /><Cracks y={1450} t={t} /><Demon x={540} y={1450} s={1.4} t={t} /></g>) },
  // 9 · el diablo nunca quiere volver: se da la vuelta
  { at: D("nunca", 0, 24), cam: [1.0, 1.15, 0, 40], draw: (lt, t) => (<g>{hell(t)}<rect x={480} y={0} width={120} height={1500} fill="url(#beam)" /><Cracks y={1450} t={t} /><Demon x={540 + io(lt, 0, 1.5) * 220} y={1450} s={1.3} t={t} o={1 - io(lt, 1, 2) * 0.3} /></g>) },
  // 10 · Santiago: creen y tiemblan
  { at: D("santiago", 0, 27), cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g>{hell(t)}<Scroll txt={["«También los demonios", "creen, y tiemblan»"]} ref_="SANTIAGO 2:19" on={io(lt, 0, 0.35)} /></g>) },
  // 11 · multitud de demonios temblando bajo la luz
  { at: D("tiemblan", 0, 30), cam: [1.0, 1.15, 0, 60], draw: (lt, t) => (<g>{hell(t)}<Beams t={t} n={4} /><Cracks y={1450} t={t} />{Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${Math.sin(t * 40 + i) * 4} 0)`}><Demon x={90 + i * 150} y={1450 + (i % 2) * 40} s={0.55} t={t + i} wing={0.4} /></g>)}</g>) },
  // 12 · creen, pero no se arrepienten
  { at: D("creen", 1, 32), cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g>{hell(t)}<Cracks y={1450} t={t} />{Array.from({ length: 5 }, (_, i) => <Demon key={i} x={140 + i * 200} y={1500} s={0.75} t={t + i} />)}<circle cx={540} cy={1100} r={200} fill="url(#rglow)" opacity={0.8} /></g>) },
  // 13 · padre de mentira: el árbol del Edén y la serpiente
  { at: D("jesus", 1, 35), cam: [1.0, 1.12, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0A14" /><Stars t={t} n={60} /><Tree x={600} y={1500} t={t} /><Ground y={1500} c="#0A0A10" /><Fig x={300} y={1500} s={0.8} t={t} fill="#1A2A4A" rim="#8AB0E8" /><g transform="translate(0 420)"><Scroll txt={["«Es mentiroso,", "y padre de mentira»"]} ref_="JUAN 8:44" on={io(lt, 0.4, 0.8)} /></g></g>) },
  // 14 · desde el Edén no ha dejado de engañar
  { at: D("desde", 0, 37), cam: [1.2, 1.35, 60, -100], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0A14" /><Tree x={600} y={1500} t={t} /><Ground y={1500} c="#0A0A10" /><Fig x={300} y={1500} s={0.8} t={t} arms={0.4} fill="#1A2A4A" rim="#8AB0E8" /></g>) },
  // 15 · por eso el Apocalipsis ya escribió su final
  { at: D("por", 0, 39), cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0204" /><Lava y={1500 + (1 - io(lt, 0, 2)) * 300} t={t} /><Scroll txt={["«El diablo fue lanzado", "al lago de fuego»"]} ref_="APOCALIPSIS 20:10" on={io(lt, 0.3, 0.7)} /></g>) },
  // 16 · el lago de fuego
  { at: D("lago", 0, 42), cam: [1.0, 1.25, 0, 200], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#2A0404" /><Lava y={900} t={t} /><Embers t={t} n={80} /></g>) },
  // 17 · Hebreos: no vino por los ángeles
  { at: D("hebreos", 0, 44), cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#heaven)" /><rect x={460} y={0} width={160} height={1920} fill="url(#beam)" /><Clouds y={700} t={t} c="#E8E0E8" o={0.6} /><Scroll txt={["«No socorrió a los ángeles,", "sino a la descendencia", "de Abraham»"]} ref_="HEBREOS 2:16" on={io(lt, 0, 0.35)} /></g>) },
  // 18 · no vino a rescatar ángeles: filas de ángeles arriba
  { at: D("rescatar", 0, 48), cam: [1.0, 1.12, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#heaven)" />{Array.from({ length: 5 }, (_, i) => <Wings key={i} x={140 + i * 200} y={420 + (i % 2) * 60} s={0.25} t={t + i} />)}<Clouds y={650} t={t} c="#FFF4E8" /><People y={1600} t={t} /></g>) },
  // 19 · vino por nosotros: Jesús de luz baja hasta la gente
  { at: D("vino", 1, 50), cam: [1.0, 1.15, 0, 80], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#heaven)" /><rect x={420} y={0} width={240} height={1600} fill="url(#beam)" /><LightPerson x={540} y={900 + io(lt, 0, 1.5) * 500} s={0.9} t={t} arms={0.8} /><People y={1650} t={t} arms={0.5} /></g>) },
  // 20 · la pregunta no es si Dios lo perdonaría
  { at: D("asi", 0, 52), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g>{hell(t)}<Cracks y={1450} t={t} /><Demon x={540} y={1450} s={1.5} t={t} arms={0.3} /></g>) },
  // 21 · nunca quiso pedirlo: se aleja de la luz
  { at: D("nunca", 1, 55), cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g>{hell(t)}<rect x={440} y={0} width={200} height={1500} fill="url(#beam)" /><Cracks y={1450} t={t} /><Demon x={760 + io(lt, 0, 1.5) * 200} y={1450} s={1.2} t={t} /></g>) },
  // 22 · a ti, Dios te espera con los brazos abiertos: camino de luz
  { at: D("pero", 2, 57), cam: [1.0, 1.2, 0, -120], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#sea)" /><Clouds y={500} t={t} c="#D8D0E0" o={0.5} /><path d="M480 1920 L 600 1920 L 560 900 L 520 900 Z" fill="#FFF4D8" opacity={0.7} /><LightPerson x={540} y={900} s={0.8} t={t} arms={1} /><Fig x={540} y={1700 - io(lt, 0, 3) * 200} s={0.7} t={t} walk={1} fill="#1A2A4A" rim="#FFF4D8" /></g>) },
  // 23 · envíaselo…: nubes
  { at: D("enviaselo", 0, 61), cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#heaven)" /><Clouds y={900} t={t} c="#FFF4E8" /><Clouds y={1300} t={t + 3} c="#FFF4E8" /><LightPerson x={540} y={800} s={0.6} t={t} arms={1} /></g>) },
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
      <Audio src={staticFile("zk/songs/short3_ah.mp3")} volume={(fr) => 0.26 * (1 - io(fr / FPS, T - 0.4, T))} loop />
    </AbsoluteFill>
  );
};

// ======================== 2 · ¿CÓMO SERÁ EL FIN DEL MUNDO? ========================
const WF = merge(words(dfi, { seis: "6" }));
const F = finder(WF);
export const ZKFIN_TOTAL = Math.round((WF[WF.length - 1].e + 0.4) * FPS);
const town = (t: number, lit = 0.5) => (<g><Houses y={1450} lit={lit} /><rect x={-100} y={1450} width={1300} height={500} fill="#0A0808" /><People y={1700} n={10} s={0.42} t={t} /></g>);
const SF: Sc[] = [
  // 0 · sol, luna y meteoro sobre la gente (portada)
  { at: 0, cam: [1.0, 1.1, 0, 40], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} /><Sun x={260} y={700} r={150} /><Moon x={820} y={560} r={80} /><path d={`M${700 - lt * 120} ${300 + lt * 260} l 80 -140`} stroke="#FFF4D8" strokeWidth={6} opacity={0.8} /><circle cx={700 - lt * 120} cy={300 + lt * 260} r={14} fill="#FFF4D8" />{town(t)}</g>) },
  // 1 · el sol se vuelve negro
  { at: F("sol", 0, 3.5), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} /><Sun x={420} y={720} r={170} black={io(lt, 0, 0.8)} /><Moon x={850} y={560} r={70} />{town(t, 0.3)}</g>) },
  // 2 · la luna roja como sangre
  { at: F("luna", 0, 5), cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Stars t={t} /><Sun x={420} y={720} r={170} black={1} /><Moon x={850} y={560} r={80} red={io(lt, 0, 0.8)} />{town(t, 0.2)}</g>) },
  // 3 · las estrellas caen del cielo
  { at: F("estrellas", 0, 7), cam: [1.0, 1.15, 0, 60], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Sun x={420} y={720} r={170} black={1} /><Moon x={850} y={560} r={80} red={1} />{Array.from({ length: 12 }, (_, i) => { const p = ((lt * 0.6 + rnd(i)) % 1); const x = rnd(i + 3) * 1080 - p * 200, y = p * 1400; return <g key={i}><path d={`M${x} ${y} l 90 -160`} stroke="#FFF4D8" strokeWidth={4} opacity={0.7} /><circle cx={x} cy={y} r={10} fill="#FFF4D8" /></g>; })}{town(t, 0.2)}</g>) },
  // 4 · un libro sellado con siete sellos
  { at: F("todo", 0, 10), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0A14" /><Beams t={t} n={3} o={0.6} /><Seals y={1100} broken={0} t={t} /><Big txt="7" y={820} on={io(lt, 0.4, 0.8)} size={160} /></g>) },
  // 5 · que solo Jesús puede abrir
  { at: F("solo", 0, 13), cam: [1.0, 1.12, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0A14" /><rect x={420} y={0} width={240} height={1400} fill="url(#beam)" /><LightPerson x={540} y={1000} s={0.9} t={t} arms={0.3} /><Seals y={1200} broken={0} t={t} /></g>) },
  // 6 · al romperlos
  { at: F("al", 0, 15.4), cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0A14" /><LightPerson x={540} y={950} s={0.8} t={t} arms={0.6} /><Seals y={1200} broken={Math.floor(io(lt, 0, 1) * 7)} t={t} /></g>) },
  // 7 · cuatro jinetes: la conquista (caballo blanco, corona, arco)
  { at: F("conquista", 0, 18), cam: [1.0, 1.1, -60, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} /><Ground y={1500} c="#0A0606" /><Horse x={300 + lt * 120} y={1500} s={1.1} t={t} c="#F0EEE8" crown prop="bow" /></g>) },
  // 8 · la guerra (caballo rojo, espada)
  { at: F("guerra", 0, 19.5), cam: [1.0, 1.1, -60, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Ground y={1500} c="#0A0606" /><Horse x={300 + lt * 120} y={1500} s={1.1} t={t} c="#A01016" prop="sword" /></g>) },
  // 9 · el hambre (caballo negro, balanza)
  { at: F("hambre", 0, 20.5), cam: [1.0, 1.1, -60, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#14141C" /><Ground y={1500} c="#0A0606" /><Horse x={300 + lt * 120} y={1500} s={1.1} t={t} c="#1A1A1E" rider="#0A0A0A" prop="scale" /><path d="M-100 1500 Q 540 1460 1200 1500" stroke={GOLD} strokeWidth={3} opacity={0.6} /></g>) },
  // 10 · la muerte (caballo pálido)
  { at: F("muerte", 0, 21.5), cam: [1.0, 1.1, -60, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0E1410" /><Ground y={1500} c="#0A0606" /><Horse x={300 + lt * 120} y={1500} s={1.1} t={t} c="#8AA090" rider="#1A1A1A" /></g>) },
  // 11 · suenan siete trompetas
  { at: F("despues", 0, 23), cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0A14" /><Stars t={t} /><Trumpets y={800} t={t} n={Math.ceil(io(lt, 0, 1.2) * 7)} />{sea(1450)}</g>) },
  // 12 · una montaña de fuego cae al mar
  { at: F("montana", 0, 25), cam: [1.0, 1.15, 0, 60], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0A14" /><Stars t={t} />{sea(1450)}<Mountain p={io(lt, 0, 1.5)} t={t} /><circle cx={500} cy={1450} r={400 * io(lt, 1.3, 2)} fill="url(#fglow)" opacity={1 - io(lt, 1.8, 2.6)} /></g>) },
  // 13 · aparece la bestia
  { at: F("aparece", 0, 27), cam: [1.0, 1.15, 0, 80], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Beast y={1200} t={t} rise={io(lt, 0, 1.2)} /><People y={1750} n={10} s={0.42} t={t} /></g>) },
  // 14 · a todos les ponen su marca
  { at: F("todos", 0, 29), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#2A0408" /><Beast y={900} t={t} rise={1} />{Array.from({ length: 10 }, (_, i) => <g key={i}><Fig x={70 + i * 105} y={1700 + (i % 2) * 30} s={0.5} t={t + i} fill="#2A3A5A" rim="#FFF4D8" /><circle cx={70 + i * 105} cy={1700 + (i % 2) * 30 - 176} r={8} fill={RED} opacity={io(lt, i * 0.08, i * 0.08 + 0.2)} /></g>)}</g>) },
  // 15 · el 666
  { at: F("6", 0, 31), cam: [1.0, 1.2, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#2A0408" /><Beast y={900} t={t} rise={1} /><Big txt="666" y={1200} on={io(lt, 0, 0.3)} size={260} c="#FFE0D8" /></g>) },
  // 16 · los reyes se reúnen: Armagedón
  { at: F("reyes", 0, 33), cam: [1.0, 1.12, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Armies y={1500} t={t} /><Ground y={1550} c="#140406" /></g>) },
  // 17 · un lugar llamado Armagedón
  { at: F("armagedon", 0, 36), cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Armies y={1500} t={t} /><Ground y={1550} c="#140406" /><Big txt="ARMAGEDÓN" y={800} on={io(lt, 0, 0.4)} size={120} /></g>) },
  // 18 · el cielo se abre
  { at: F("pero", 0, 38), cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#2A0408" /><Beast y={1500} t={t} rise={1} /><rect x={540 - 400 * io(lt, 0, 1)} y={0} width={800 * io(lt, 0, 1)} height={1100} fill="url(#beam)" /></g>) },
  // 19 · Jesús regresa en un caballo blanco
  { at: F("jesus", 1, 40), cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#14080C" /><circle cx={540} cy={700} r={520} fill="url(#lglow)" /><Horse x={480} y={1000 - Math.sin(lt * 2) * 20} s={0.95} t={t} c="#FFFFFF" rider="#FFF4D8" crown /><Beast y={1650} t={t} rise={1} /></g>) },
  // 20 · la bestia es derrotada
  { at: F("bestia", 1, 42), cam: [1.0, 1.15, 0, 120], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#14080C" /><circle cx={540} cy={500} r={600} fill="url(#lglow)" opacity={0.8} /><Beast y={1500} t={t} rise={1 - io(lt, 0.2, 1.6)} /><rect width={1080} height={1920} fill="#FFF4D8" opacity={0.3 * (1 - io(lt, 0, 0.4))} /></g>) },
  // 21 · lo que casi nadie cuenta: «un cielo nuevo y una tierra nueva»
  { at: F("y", -1, 44.5), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0A14" /><Scroll txt={["«Vi un cielo nuevo", "y una tierra nueva»"]} ref_="APOCALIPSIS 21:1" on={io(lt, 0, 0.35)} /></g>) },
  // 22 · amanecer sobre el mar, alguien mira
  { at: F("tierra", 1, 48), cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><Morning t={t} rise={io(lt, 0, 2.5)} />{sea(1350)}<Fig x={540} y={1500} s={0.8} t={t} fill="#1A2A4A" rim="#FFF4D8" /></g>) },
  // 23 · una ciudad de oro baja del cielo
  { at: F("ciudad", 0, 50), cam: [1.0, 1.15, 0, -60], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#heaven)" /><City x={540} y={500 + io(lt, 0, 2.5) * 250} s={0.8} t={t} /><Clouds y={1200} t={t} c="#FFF4E8" /><Fig x={540} y={1700} s={0.9} t={t} fill="#1A2A4A" rim="#FFF4D8" /></g>) },
  // 24 · Dios seca toda lágrima
  { at: F("dios", 0, 53), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#heaven)" /><City x={540} y={650} s={0.6} t={t} /><Clouds y={1250} t={t} c="#FFF4E8" /><Fig x={540} y={1700} s={1.0} t={t} fill="#1A2A4A" rim="#FFF4D8" /><circle cx={560} cy={1290} r={10} fill="#BFE0FF" opacity={1 - io(lt, 0.6, 1.2)} /></g>) },
  // 25 · ya no habrá muerte ni dolor: brazos alzados en la luz
  { at: F("ya", 0, 55), cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#heaven)" /><Beams t={t} n={5} /><LightPerson x={540} y={1500} s={1.1} t={t} arms={io(lt, 0, 0.8)} /></g>) },
  // 26 · así que según el Apocalipsis: sol negro, luna roja (recuerda)
  { at: F("asi", 0, 58), cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Stars t={t} /><Sun x={400} y={800} r={170} black={1} /><Moon x={850} y={600} r={80} red={1} /></g>) },
  // 27 · no es el final: el sol vuelve
  { at: F("final", 0, 60), cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Stars t={t} /><Sun x={540} y={800} r={190} black={1 - io(lt, 0, 1.2)} /></g>) },
  // 28 · es un nuevo comienzo: pueblo iluminado bajo el sol
  { at: F("comienzo", 0, 62), cam: [1.0, 1.12, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hsky)" /><Sun x={540} y={760} r={190} />{town(t, 1)}</g>) },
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
      <Audio src={staticFile("zk/songs/short2_ah.mp3")} trimBefore={200 * FPS} volume={(fr) => 0.26 * (1 - io(fr / FPS, T - 0.4, T))} />
    </AbsoluteFill>
  );
};
void cl; void KFONT; void Label;
