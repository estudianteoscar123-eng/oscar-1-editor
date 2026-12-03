import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import dco from "../../public/zk23/corona.json";
import { FPS, KFONT } from "../kit/Kit";
import { Cap, Finish, words, io, cl, rnd, RED, GOLD } from "./ZK17";
import { HDefs, Dust3D, Rays, Shock, Sparks, Flash, shake, Crown3D, Book3D, RomanSil, sp, crownPts } from "./ZK24";

// ZK · CORONA HQ (3 dic.): kit de alta calidad + ritmo dopaminérgico (2–3 golpes visuales por frase).

const merge = (W: ReturnType<typeof words>) => W.reduce((o, w) => { const p = o[o.length - 1]; if (p && /^\./.test(w.w)) { p.w += w.w; p.e = w.e; } else o.push({ ...w }); return o; }, [] as ReturnType<typeof words>);
const WC = merge(words(dco, {}));
export const ZKCORONA_FULL_TOTAL = Math.round((WC[WC.length - 1].e + 0.7) * FPS);

type Shot = { at: number; draw: (lt: number, t: number, f: number) => React.ReactNode; z?: [number, number] };

// ---------- piezas nuevas HQ ----------
const XD = () => (
  <defs>
    <radialGradient id="lglow"><stop offset="0%" stopColor="#FFF4D8" stopOpacity={1} /><stop offset="35%" stopColor={GOLD} stopOpacity={0.6} /><stop offset="100%" stopColor={GOLD} stopOpacity={0} /></radialGradient>
    <radialGradient id="rglow2"><stop offset="0%" stopColor="#FF3A20" stopOpacity={0.85} /><stop offset="100%" stopColor="#8A0A0A" stopOpacity={0} /></radialGradient>
    <linearGradient id="goldB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF0B0" /><stop offset="45%" stopColor="#E8B040" /><stop offset="100%" stopColor="#7A4E10" /></linearGradient>
    <linearGradient id="duskHQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A0406" /><stop offset="45%" stopColor="#3A0E12" /><stop offset="80%" stopColor="#A8401E" /><stop offset="100%" stopColor="#F0A050" /></linearGradient>
    <linearGradient id="edenSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A1430" /><stop offset="55%" stopColor="#6A3A5A" /><stop offset="100%" stopColor="#F0B070" /></linearGradient>
    <linearGradient id="groundHQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2A160E" /><stop offset="100%" stopColor="#080304" /></linearGradient>
    <radialGradient id="leaf" cx="40%" cy="35%"><stop offset="0%" stopColor="#5A8A3A" /><stop offset="70%" stopColor="#24401A" /><stop offset="100%" stopColor="#0E1A0A" /></radialGradient>
    <radialGradient id="apple" cx="35%" cy="30%"><stop offset="0%" stopColor="#FF8A7A" /><stop offset="45%" stopColor="#D0141C" /><stop offset="100%" stopColor="#5A0408" /></radialGradient>
    <radialGradient id="globe" cx="38%" cy="32%"><stop offset="0%" stopColor="#5A8ACA" /><stop offset="60%" stopColor="#1A3A6A" /><stop offset="100%" stopColor="#06101E" /></radialGradient>
    <linearGradient id="vineHQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#A87A4A" /><stop offset="50%" stopColor="#5A3A1C" /><stop offset="100%" stopColor="#1E1006" /></linearGradient>
    <linearGradient id="robe" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#2A0830" /><stop offset="50%" stopColor="#6A1A6A" /><stop offset="100%" stopColor="#2A0830" /></linearGradient>
    <linearGradient id="parchHQ" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F6E8C8" /><stop offset="100%" stopColor="#C8A06A" /></linearGradient>
  </defs>
);
// enredadera HQ que crece (p 0..1): tallo con volumen y espinas con brillo
const VineHQ: React.FC<{ pts: [number, number][]; p: number; w?: number; seed?: number; gold?: boolean }> = ({ pts, p, w = 18, seed = 0, gold }) => {
  const n = Math.max(2, Math.floor(pts.length * cl(p)));
  const P = pts.slice(0, n);
  const d = P.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  return (
    <g>
      <path d={d} stroke="#000" strokeWidth={w + 8} fill="none" strokeLinecap="round" opacity={0.4} transform="translate(4 8)" filter="url(#blur4)" />
      <path d={d} stroke={gold ? "url(#goldB)" : "url(#vineHQ)"} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#tex)" />
      <path d={d} stroke={gold ? "#FFF8D0" : "#E8C090"} strokeWidth={2.5} fill="none" opacity={0.7} transform="translate(-2 -4)" />
      {P.map(([x, y], i) => { if (i % 3 || i === 0) return null; const [px, py] = P[i - 1]; const ang = Math.atan2(y - py, x - px) + (rnd(i + seed) > 0.5 ? 1.57 : -1.57) + (rnd(i + seed + 1) - 0.5) * 0.6; const L = w * (1.8 + rnd(i + seed + 3) * 1.6); const nx = Math.cos(ang), ny = Math.sin(ang); return <path key={i} d={`M${x - ny * w * 0.35} ${y + nx * w * 0.35} L ${x + nx * L} ${y + ny * L} L ${x + ny * w * 0.35} ${y - nx * w * 0.35} Z`} fill="url(#thornG)" />; })}
      {p < 1 && P.length ? <circle cx={P[P.length - 1][0]} cy={P[P.length - 1][1]} r={w * 1.4} fill="url(#lglow)" opacity={0.6} /> : null}
    </g>
  );
};
const wave = (x0: number, y0: number, x1: number, y1: number, amp: number, seed: number, n = 60) => Array.from({ length: n }, (_, i) => { const u = i / (n - 1); const nx = -(y1 - y0), ny = x1 - x0; const L = Math.hypot(nx, ny) || 1; const o = Math.sin(u * 8 + seed) * amp * Math.sin(u * Math.PI); return [x0 + (x1 - x0) * u + (nx / L) * o, y0 + (y1 - y0) * u + (ny / L) * o] as [number, number]; });
const CrownGold: React.FC<{ x: number; y: number; s: number; t: number; rot: number; g: number }> = ({ x, y, s, t, rot, g }) => (
  <g>
    <g opacity={1 - g}><Crown3D x={x} y={y} s={s} t={t} rot={rot} /></g>
    <g opacity={g} transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={600} ry={420} fill="url(#lglow)" opacity={0.8} />
      {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + t * 0.3; return <path key={i} d={`M0 0 L ${Math.cos(a) * 900} ${Math.sin(a) * 900}`} stroke="#FFF0C0" strokeWidth={10} opacity={0.18} />; })}
      {[0, 1, 2].map((k) => { const P = crownPts(k, rot + k * 0.7, 330, 120); const d = P.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" "); return <g key={k}><path d={d} stroke="url(#goldB)" strokeWidth={24} fill="none" strokeLinecap="round" /><path d={d} stroke="#FFF8D8" strokeWidth={3} fill="none" opacity={0.85} transform="translate(0 -7)" />{P.map((p, i) => i % 6 === k * 2 % 6 && p.z >= 0 ? <path key={i} d={`M${p.x - 6} ${p.y} L ${p.x + (rnd(i) - 0.5) * 30} ${p.y - 60 - rnd(i + k) * 40} L ${p.x + 6} ${p.y} Z`} fill="#FFE8A0" /> : null)}</g>; })}
    </g>
  </g>
);
const Tree: React.FC<{ x: number; y: number; s: number; t: number; fruit: number }> = ({ x, y, s, t, fruit }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={260} ry={34} fill="#000" opacity={0.55} filter="url(#blur14)" />
    <path d="M-50 0 Q -70 -220 -30 -380 L 40 -380 Q 70 -220 50 0 Z" fill="#3A2210" filter="url(#tex)" /><path d="M40 -380 Q 70 -220 50 0" stroke="#E8A060" strokeWidth={4} fill="none" opacity={0.6} />
    {[[-150, -470, 190], [130, -500, 210], [0, -640, 230], [-230, -360, 120], [230, -380, 130]].map(([cx, cy, r], i) => <circle key={i} cx={cx + Math.sin(t * 1.2 + i) * 4} cy={cy} r={r} fill="url(#leaf)" filter="url(#tex)" />)}
    {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-200 + rnd(i) * 400} cy={-700 + rnd(i + 3) * 380} r={4} fill="#FFE8A0" opacity={0.5 + 0.5 * Math.sin(t * 3 + i)} />)}
    <g opacity={fruit}><circle cx={120} cy={-380} r={44} fill="url(#apple)" /><circle cx={106} cy={-396} r={12} fill="#FFFFFF" opacity={0.6} /><circle cx={120} cy={-380} r={120} fill="url(#rglow2)" opacity={0.5} /></g>
  </g>
);
const Cracks: React.FC<{ cx: number; cy: number; p: number; t: number }> = ({ cx, cy, p, t }) => (
  <g>{Array.from({ length: 9 }, (_, i) => { const a = -Math.PI + (i / 8) * Math.PI + (rnd(i) - 0.5) * 0.3; const L = (220 + rnd(i + 2) * 420) * cl(p * 1.3 - i * 0.03); let x = cx, y = cy; const pts: string[] = [`M${x} ${y}`]; for (let k = 1; k <= 6; k++) { x = cx + Math.cos(a) * L * (k / 6) * 1.6 + (rnd(i * 7 + k) - 0.5) * 40; y = cy + Math.abs(Math.sin(a)) * L * (k / 6) * 0.35 + (rnd(i * 5 + k) - 0.5) * 20; pts.push(`L${x.toFixed(1)} ${y.toFixed(1)}`); } const d = pts.join(" "); return <g key={i}><path d={d} stroke="#FF5A20" strokeWidth={14} fill="none" opacity={0.35} filter="url(#blur4)" /><path d={d} stroke="#FFC070" strokeWidth={4} fill="none" opacity={0.6 + 0.4 * Math.sin(t * 8 + i)} /></g>; })}</g>
);
const Globe: React.FC<{ x: number; y: number; r: number; t: number; scars: number; gold?: number }> = ({ x, y, r, t, scars, gold = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.5} fill={gold > 0.5 ? "url(#lglow)" : "url(#rglow2)"} opacity={0.35 + gold * 0.3} />
    <circle r={r} fill="url(#globe)" />
    <g opacity={0.9}>{[[-0.3, -0.25, 0.35, 0.22], [0.2, 0.15, 0.3, 0.18], [-0.1, 0.4, 0.25, 0.12]].map(([u, v, a, b], i) => <ellipse key={i} cx={(u + Math.sin(t * 0.3) * 0.1) * r} cy={v * r} rx={a * r} ry={b * r} fill="#3A6A3A" />)}</g>
    {Array.from({ length: 7 }, (_, i) => { const a = rnd(i) * Math.PI * 2; const x0 = Math.cos(a) * r * 0.2, y0 = Math.sin(a) * r * 0.2; const pts = Array.from({ length: 6 }, (_, k) => [x0 + Math.cos(a + (rnd(i + k) - 0.5)) * r * 0.85 * (k / 5) * cl(scars * 1.2 - i * 0.05), y0 + Math.sin(a + (rnd(i * 3 + k) - 0.5)) * r * 0.85 * (k / 5) * cl(scars * 1.2 - i * 0.05)]); const d = pts.map(([px, py], k) => `${k ? "L" : "M"}${px} ${py}`).join(" "); return <g key={i}><path d={d} stroke={gold > 0.5 ? "#FFD060" : "#FF3A20"} strokeWidth={14} fill="none" opacity={0.45} filter="url(#blur4)" /><path d={d} stroke={gold > 0.5 ? "#FFF0C0" : "#FF9A70"} strokeWidth={4} fill="none" /></g>; })}
    <circle r={r} fill="none" stroke="#9AC8FF" strokeWidth={4} opacity={0.5} />
    <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.25} ry={r * 0.14} fill="#FFFFFF" opacity={0.15} />
  </g>
);
const Head: React.FC<{ x: number; y: number; s: number; t: number; crown: number; rim?: string }> = ({ x, y, s, t, crown, rim = "#FFB070" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-260 600 Q -250 260 -120 170 L 120 170 Q 250 260 260 600 Z" fill="url(#robe)" />
    <path d="M-60 170 L -50 60 L 50 60 L 60 170 Z" fill="#0A0606" />
    <ellipse cx={0} cy={-40} rx={120} ry={140} fill="#0A0606" />
    <path d="M-120 -60 Q -150 100 -110 180 M 120 -60 Q 150 100 110 180" stroke="#0A0606" strokeWidth={40} fill="none" />
    <path d="M100 -130 Q 140 -40 118 60" stroke={rim} strokeWidth={6} fill="none" opacity={0.85} />
    <g transform={`translate(0 ${-110 - (1 - crown) * 500})`} opacity={cl(crown * 3)}><Crown3D x={0} y={0} s={0.42} t={t} rot={1.2} /></g>
  </g>
);
const BigText: React.FC<{ txt: string; y: number; p: number; size?: number; fill?: string }> = ({ txt, y, p, size = 150, fill = "url(#goldB)" }) => (
  <g transform={`translate(540 ${y}) scale(${2.2 - 1.2 * p})`} opacity={cl(p * 2)}>
    <text x={0} y={0} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={size} fill={fill} stroke="#3A1A08" strokeWidth={3} style={{ filter: "drop-shadow(0 0 24px rgba(255,180,80,0.7))" }}>{txt}</text>
  </g>
);
const ScrollHQ: React.FC<{ lines: string[]; ref_: string; p: number }> = ({ lines, ref_, p }) => {
  const h = 90 + lines.length * 66;
  return (
    <g transform={`translate(540 980) scale(${0.7 + 0.3 * p})`} opacity={cl(p * 2)}>
      <ellipse cx={0} cy={h / 2 + 50} rx={420} ry={40} fill="#000" opacity={0.6} filter="url(#blur14)" />
      <rect x={-400} y={(-h / 2) * p} width={800} height={h * p} fill="url(#parchHQ)" filter="url(#tex)" />
      {[-1, 1].map((sd) => <g key={sd} transform={`translate(0 ${sd * (h / 2) * p})`}><rect x={-430} y={-22} width={860} height={44} rx={22} fill="#6A3A18" /><rect x={-430} y={-22} width={860} height={14} rx={7} fill="#C8905A" opacity={0.6} /></g>)}
      <g opacity={io(p, 0.6, 1)}>{lines.map((l, i) => <text key={i} x={0} y={-h / 2 + 80 + i * 66} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={48} fill="#3A1A0A">{l}</text>)}<text x={0} y={h / 2 - 26} textAnchor="middle" fontFamily={KFONT} fontWeight={800} fontSize={34} fill="#8A0A12">{ref_}</text></g>
    </g>
  );
};
const Drop: React.FC<{ x: number; y0: number; y1: number; p: number }> = ({ x, y0, y1, p }) => {
  const y = y0 + (y1 - y0) * cl(p / 0.7); const sp2 = cl((p - 0.7) / 0.3);
  return <g>{p < 0.7 ? <g><ellipse cx={x} cy={y} rx={26} ry={36} fill="url(#apple)" /><ellipse cx={x - 8} cy={y - 12} rx={7} ry={10} fill="#FFFFFF" opacity={0.6} /></g> : <g><ellipse cx={x} cy={y1} rx={40 + sp2 * 260} ry={8 + sp2 * 40} fill="none" stroke="#D0141C" strokeWidth={6 * (1 - sp2) + 1} opacity={1 - sp2} />{Array.from({ length: 10 }, (_, i) => { const a = -Math.PI * (0.1 + 0.8 * rnd(i)); return <circle key={i} cx={x + Math.cos(a) * 200 * sp2} cy={y1 + Math.sin(a) * 260 * sp2 + 300 * sp2 * sp2} r={8 * (1 - sp2) + 2} fill="#D0141C" />; })}</g>}</g>;
};

const Person: React.FC<{ x: number; y: number; s: number; t: number; face?: 1 | -1; bow?: number; c?: string }> = ({ x, y, s, t, face = 1, bow = 0, c = "#160A0A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
    <ellipse cx={0} cy={-420} rx={230} ry={400} fill="url(#warm)" opacity={0.6} />
    <path d={`M-110 0 Q -130 -280 -85 -500 Q 0 ${-540 + bow * 40} 85 -500 Q 130 -280 110 0 Z`} fill={c} stroke="#FF9A6A" strokeWidth={4} strokeOpacity={0.8} />
    <circle cx={bow * 30} cy={-590 + bow * 60} r={62} fill={c} stroke="#FF9A6A" strokeWidth={4} strokeOpacity={0.8} />
    <path d={`M40 ${-650 + bow * 60} Q 66 ${-600 + bow * 60} 50 ${-560 + bow * 60}`} stroke="#FFD0A0" strokeWidth={5} fill="none" />
  </g>
);
// ---------- guion visual: 25 planos, cada uno con golpes internos ----------
const darkRed = (t: number) => (<g><rect width={1080} height={1920} fill="url(#redbg)" /><Rays t={t} /></g>);
const SH: Shot[] = [
  { at: 0, z: [1.0, 1.08], draw: (lt, t, f) => { const sol = sp(f, 3.4, 10); return (<g>{darkRed(t)}<path d="M-200 1350 L 1280 1350 L 1280 2100 L -200 2100 Z" fill="url(#floor)" /><ellipse cx={540} cy={1400} rx={380} ry={60} fill="#000" opacity={0.7} filter="url(#blur14)" /><g transform="translate(0 2780) scale(1 -1)" opacity={0.18}><Crown3D x={540} y={1380} s={1} t={t} rot={t * 0.6} /></g><g opacity={sol}><RomanSil x={190 - (1 - sol) * 300} y={1820} s={0.72} t={t} face={1} laugh={1} /><RomanSil x={890 + (1 - sol) * 300} y={1820} s={0.72} t={t + 1} face={-1} laugh={1} /></g><Crown3D x={540} y={1000 + Math.sin(t * 1.4) * 14} s={1.1} t={t} rot={t * 0.6} tilt={Math.sin(t * 0.8) * 4} /><Shock x={540} y={1000} t={t} at={0.15} c="#FFB070" /><Sparks x={540} y={1000} t={t} at={0.15} /><Shock x={540} y={1000} t={t} at={1.36} c="#FFD08A" R={400} /><Shock x={540} y={1000} t={t} at={4.28} c="#FF5A3A" R={700} /><Dust3D t={t} /></g>); } },
  { at: 5.46, z: [1.2, 1.05], draw: (lt, t, f) => { const flip = io(t, 7.5, 8.9); return (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={1000} r={700} fill="url(#warm)" opacity={0.5} /><Rays t={t} o={0.7} /><Book3D t={t} open={sp(f, 5.7, 14)} flip={flip} />{flip >= 1 ? <text x={780} y={1320} textAnchor="middle" fontFamily="Georgia, serif" fontSize={60} fill="#5A3A1A">3</text> : null}<Shock x={540} y={1100} t={t} at={8.75} c="#FFE0A0" R={420} /><Sparks x={540} y={1100} t={t} at={8.75} c="#FFE8B0" /><Dust3D t={t} n={40} /></g>); } },
  { at: 9.16, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={600} fill="url(#warm)" opacity={0.6} /><BigText txt="GÉNESIS 3" y={1020} p={sp(f, 9.2, 12)} size={140} /><Shock x={540} y={980} t={t} at={9.3} c="#FFD08A" R={600} /><Dust3D t={t} n={40} /></g>) },
  { at: 9.9, z: [1.15, 1.0], draw: (lt, t, f) => { const pick = io(t, 10.1, 10.5), bite = 10.5; return (<g><rect width={1080} height={1920} fill="url(#edenSky)" /><circle cx={540} cy={1180} r={180} fill="#FFE0A0" opacity={0.8} /><Rays t={t} o={0.7} /><path d="M-100 1400 Q 540 1320 1180 1400 L 1180 1920 L -100 1920 Z" fill="#1A2410" /><Tree x={540} y={1420} s={1.25} t={t} fruit={1 - pick} /><g transform={`translate(${-pick * 180} ${pick * 120})`}><circle cx={690} cy={945} r={55 * (t < bite ? 1 : 0.8)} fill="url(#apple)" opacity={pick > 0 ? 1 : 0} /></g><Person x={250} y={1500} s={0.85} t={t} c="#0E0808" /><path d={`M300 1060 Q 420 ${1000 - pick * 40} ${560 + pick * 60} ${980 - pick * 10}`} stroke="#0E0808" strokeWidth={34} fill="none" strokeLinecap="round" /><Sparks x={510} y={1065} t={t} at={bite} c="#FF6A5A" n={20} /><Shock x={510} y={1065} t={t} at={bite} c="#FF3A2A" R={360} /><Dust3D t={t} n={30} /></g>); } },
  { at: 11.14, z: [1.0, 1.12], draw: (lt, t, f) => { const beam = io(t, 11.2, 11.8), cr = io(t, 11.96, 13.2); return (<g><rect width={1080} height={1920} fill="url(#edenSky)" /><rect width={1080} height={1920} fill="#3A0006" opacity={cr * 0.55} /><path d="M-100 1300 Q 540 1240 1180 1300 L 1180 1920 L -100 1920 Z" fill="url(#groundHQ)" /><rect x={440} y={0} width={200} height={1300 * beam} fill="url(#ray2)" opacity={0.9} /><Tree x={760} y={1320} s={0.8} t={t} fruit={0} /><Cracks cx={540} cy={1330} p={cr} t={t} /><Shock x={540} y={1330} t={t} at={11.96} c="#FF5A20" R={600} /><Flash t={t} at={11.96} c="#FF8A50" o={0.35} /><Dust3D t={t} n={30} /></g>); } },
  { at: 13.68, z: [1.0, 1.18], draw: (lt, t, f) => { const g1 = io(t, 13.7, 15.0), g2 = io(t, 14.22, 15.4); return (<g><rect width={1080} height={1920} fill="url(#duskHQ)" /><circle cx={540} cy={1250} r={170} fill="#FFC070" opacity={0.8} /><path d="M-100 1380 Q 540 1320 1180 1390 L 1180 1920 L -100 1920 Z" fill="url(#groundHQ)" /><Cracks cx={540} cy={1400} p={1} t={t} />{[0, 1, 2, 3].map((i) => <VineHQ key={i} pts={wave(120 + i * 280, 1500, 60 + i * 300, 700 + (i % 2) * 150, 50, i)} p={g1} w={20} seed={i * 9} />)}{[0, 1, 2].map((i) => <VineHQ key={`b${i}`} pts={wave(260 + i * 280, 1600, 320 + i * 260, 900, 40, i + 5)} p={g2} w={16} seed={i * 4 + 3} />)}<Shock x={540} y={1400} t={t} at={13.7} c="#FFB070" R={500} /><Sparks x={540} y={1400} t={t} at={14.22} c="#FFC090" /><Dust3D t={t} /></g>); } },
  { at: 15.72, z: [1.3, 1.5], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0406" /><circle cx={540} cy={980} r={520} fill="url(#rglow2)" opacity={0.6} /><g transform={`translate(540 1000) rotate(${-20 + lt * 4})`}><VineHQ pts={wave(-700, 120, 700, -60, 30, 2)} p={1} w={64} seed={5} /></g><circle cx={600} cy={860} r={30} fill="#FFF0D0" opacity={0.6 + 0.4 * Math.sin(t * 6)} filter="url(#blur4)" /><Shock x={540} y={1000} t={t} at={17.06} c="#FF7A50" R={500} /><Dust3D t={t} n={30} /></g>) },
  { at: 18.48, z: [1.0, 1.05], draw: (lt, t, f) => { const p = io(t, 18.5, 18.95); return (<g><rect width={1080} height={1920} fill="#0A0406" /><circle cx={540} cy={980} r={520} fill="url(#rglow2)" opacity={0.6} /><g opacity={1 - p}><g transform="translate(540 1000) rotate(-16)"><VineHQ pts={wave(-700, 120, 700, -60, 30, 2)} p={1} w={64} seed={5} /></g></g>{Array.from({ length: 28 }, (_, i) => { const x = rnd(i) * 1080, y = rnd(i + 2) * 1920; return <path key={i} d={`M${x} ${y + p * p * 900} l ${60 + rnd(i + 3) * 120} ${-40 + rnd(i + 4) * 80} l ${-50 + rnd(i + 5) * 60} ${80 + rnd(i + 6) * 100} Z`} fill="#2A0A0C" stroke="#FF8A6A" strokeWidth={2} opacity={p > 0 ? 1 - p * 0.8 : 0} transform={`rotate(${p * 160 * (rnd(i + 7) - 0.5)} ${x} ${y})`} />; })}<Flash t={t} at={18.48} c="#FFB090" o={0.55} /></g>); } },
  { at: 18.98, z: [1.25, 1.0], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#duskHQ)" /><circle cx={760} cy={1200} r={150} fill="#FFC070" opacity={0.8} /><circle cx={760} cy={1200} r={500} fill="url(#warm)" opacity={0.6} /><path d="M-100 1280 Q 540 1220 1180 1290 L 1180 1920 L -100 1920 Z" fill="url(#groundHQ)" />{Array.from({ length: 10 }, (_, i) => <VineHQ key={i} pts={wave(i * 120 - 40 + lt * 30 * (i % 3), 1900, i * 120 + 40, 1280 + (i % 3) * 90, 30, i)} p={1} w={10 + (i % 3) * 5} seed={i * 3} />)}<Rays t={t} o={0.5} /><Dust3D t={t} /></g>) },
  { at: 21.4, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#050208" />{Array.from({ length: 90 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 1) * 1920} r={1 + rnd(i + 2) * 2} fill="#FFF" opacity={0.5} />)}<Globe x={540} y={1000} r={330} t={t} scars={io(t, 21.6, 22.8)} /><Shock x={540} y={1000} t={t} at={21.82} c="#FF5A3A" R={560} /><Dust3D t={t} n={20} /></g>) },
  { at: 23.18, z: [1.0, 1.3], draw: (lt, t, f) => { const n = Math.round(io(t, 23.2, 24.4) * 4000); return (<g><rect width={1080} height={1920} fill="#050208" />{Array.from({ length: 80 }, (_, i) => { const a = rnd(i) * Math.PI * 2, r0 = 60 + rnd(i + 1) * 300, L = 80 + lt * 900 * rnd(i + 2); return <path key={i} d={`M${540 + Math.cos(a) * r0} ${960 + Math.sin(a) * r0} l ${Math.cos(a) * L} ${Math.sin(a) * L}`} stroke="#FFE8C0" strokeWidth={2 + rnd(i + 3) * 3} opacity={0.6} />; })}<circle cx={540} cy={960} r={260} fill="url(#lglow)" opacity={0.4} /><BigText txt={`${n.toLocaleString("es")} AÑOS`} y={1010} p={1} size={120} /></g>); } },
  { at: 24.68, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#duskHQ)" /><circle cx={540} cy={1250} r={180} fill="#FFC070" opacity={0.7} /><path d="M-100 1500 L 1180 1500 L 1180 1920 L -100 1920 Z" fill="url(#groundHQ)" />{Array.from({ length: 7 }, (_, i) => <RomanSil key={i} x={((i * 220 + lt * 260) % 1500) - 200} y={1650 + (i % 2) * 40} s={0.5 + (i % 3) * 0.06} t={t * 0.4 + i} face={1} laugh={0.15} />)}{[0, 1].map((k) => <g key={k}><rect x={200 + k * 600} y={700} width={10} height={600} fill="#3A2210" /><path d={`M210 ${720} l 150 30 l -150 50 Z`} fill={RED} transform={`translate(${k * 600} 0) skewY(${Math.sin(t * 4 + k) * 6})`} /></g>)}<Shock x={540} y={1100} t={t} at={25.22} c="#FFB070" R={500} /><Dust3D t={t} /></g>) },
  { at: 26.1, z: [1.15, 1.0], draw: (lt, t, f) => (<g>{darkRed(t)}<path d="M-200 1500 L 1280 1500 L 1280 2100 L -200 2100 Z" fill="url(#floor)" /><Head x={540} y={1050} s={1.0} t={t} crown={0} /><RomanSil x={150} y={1800} s={0.8} t={t} face={1} laugh={1} /><RomanSil x={930} y={1800} s={0.8} t={t + 1} face={-1} laugh={1} /><Shock x={540} y={1000} t={t} at={26.36} c="#FF5A3A" R={600} /><Shock x={540} y={1000} t={t} at={28.28} c="#FFD08A" R={500} /><Dust3D t={t} /></g>) },
  { at: 28.86, z: [1.0, 1.2], draw: (lt, t, f) => { const form = io(t, 28.9, 30.6); return (<g><rect width={1080} height={1920} fill="#0A0406" /><circle cx={540} cy={1000} r={600} fill="url(#warm)" opacity={0.45} /><Rays t={t} />{[0, 1, 2].map((k) => { const P = crownPts(k, k * 0.7 + t * 0.8, 330 * (1.6 - 0.6 * form), 120 * (1.6 - 0.6 * form)).slice(0, Math.max(2, Math.floor(120 * form))); return <VineHQ key={k} pts={P.map((p) => [540 + p.x, 1000 + p.y] as [number, number])} p={1} w={22} seed={k * 11} />; })}<Sparks x={540} y={1000} t={t} at={29.92} c="#FFD08A" /><Shock x={540} y={1000} t={t} at={29.92} c="#FFB070" R={500} /><Dust3D t={t} /></g>); } },
  { at: 30.76, z: [1.0, 1.08], draw: (lt, t, f) => { const c = io(t, 30.8, 31.05); const sh2 = shake(t, 31.0, 22); return (<g transform={`translate(${sh2} 0)`}>{darkRed(t)}<Head x={540} y={1150} s={1.5} t={t} crown={c} /><Shock x={540} y={850} t={t} at={31.0} c="#FF2A1A" R={800} /><Sparks x={540} y={850} t={t} at={31.0} c="#FF5A4A" n={34} /><Flash t={t} at={31.0} c="#FF3A2A" o={0.45} />{[0, 1, 2].map((i) => { const q = ((t - 31.2) * 0.6 + i / 3) % 1; return t > 31.2 ? <ellipse key={i} cx={470 + i * 70} cy={930 + q * 500} rx={9} ry={14} fill="#B80A12" /> : null; })}<Dust3D t={t} /></g>); } },
  { at: 32.58, z: [1.12, 1.0], draw: (lt, t, f) => (<g>{darkRed(t)}<path d="M-200 1500 L 1280 1500 L 1280 2100 L -200 2100 Z" fill="url(#floor)" /><Head x={540} y={1100} s={0.85} t={t} crown={1} />{[-1, 1].map((sd) => [0, 1].map((k) => <g key={`${sd}${k}`} transform={`translate(${540 + sd * (260 + k * 200)} ${1820 + k * 30}) scale(1 ${0.85 - 0.12 * (0.5 + 0.5 * Math.sin(t * 5 + k))}) translate(${-(540 + sd * (260 + k * 200))} ${-(1820 + k * 30)})`}><RomanSil x={540 + sd * (260 + k * 200)} y={1820 + k * 30} s={0.65} t={t + k} face={sd > 0 ? -1 : 1} laugh={1} /></g>))}<Shock x={540} y={900} t={t} at={33.66} c="#FF5A3A" R={500} /><Dust3D t={t} /></g>) },
  { at: 34.56, z: [1.0, 1.05], draw: (lt, t, f) => { const fr = io(t, 34.6, 35.0); return (<g>{darkRed(t)}<Head x={540} y={1100} s={0.85} t={t * (1 - fr) + 34.6 * fr} crown={1} /><rect width={1080} height={1920} fill="#1A1A22" opacity={fr * 0.6} style={{ mixBlendMode: "saturation" }} /><rect width={1080} height={1920} fill="#0A0A14" opacity={fr * 0.35} /><circle cx={540} cy={960} r={220 + Math.sin(t * 6) * 10} fill="none" stroke="#FFF0D0" strokeWidth={4} opacity={fr * 0.7} /><Flash t={t} at={34.56} c="#FFFFFF" o={0.4} /></g>); } },
  { at: 35.84, z: [1.0, 1.1], draw: (lt, t, f) => { const v = io(t, 36.0, 38.6); return (<g><rect width={1080} height={1920} fill="url(#duskHQ)" /><g opacity={0.45}><path d="M-100 1500 Q 300 1440 600 1500 L 600 1920 L -100 1920 Z" fill="url(#groundHQ)" /><Tree x={180} y={1500} s={0.6} t={t} fruit={0} /></g><Head x={800} y={1150} s={0.85} t={t} crown={1} /><VineHQ pts={wave(60, 1600, 790, 1010, 140, 3, 90)} p={v} w={20} seed={7} /><circle cx={800} cy={1000} r={200} fill="url(#rglow2)" opacity={io(t, 38.4, 38.8)} /><Shock x={800} y={1010} t={t} at={38.68} c="#FF3A2A" R={500} /><Dust3D t={t} /></g>); } },
  { at: 39.34, z: [1.0, 1.15], draw: (lt, t, f) => { const sc = sp(f, 40.9, 8, 1.2); return (<g><rect width={1080} height={1920} fill="url(#duskHQ)" /><path d="M-100 1600 L 1180 1600 L 1180 1920 L -100 1920 Z" fill="url(#groundHQ)" /><g transform={`translate(540 ${1600}) scale(1 ${1 - 0.06 * Math.abs(Math.sin(t * 4))})`}><Person x={0} y={0} s={0.95} t={t} bow={0.5} /></g><g transform={`translate(540 ${780 - (1 - sc) * 400}) rotate(-4)`}><rect x={-300} y={-110} width={600} height={180} rx={16} fill="url(#parchHQ)" filter="url(#tex)" /><text x={0} y={20} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={110} fill="#7A0A12">DEUDA</text></g><Shock x={540} y={800} t={t} at={40.98} c="#FFD08A" R={500} /><Dust3D t={t} /></g>); } },
  { at: 42.94, z: [1.15, 1.0], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0406" /><rect x={400} y={0} width={280} height={1700} fill="url(#ray2)" opacity={0.8} /><path d="M-100 1650 L 1180 1650 L 1180 1920 L -100 1920 Z" fill="url(#floor)" /><Person x={540} y={1650} s={0.9} t={t} bow={0.5} /><g transform="translate(540 920) rotate(-4)"><rect x={-260} y={-90} width={520} height={150} rx={14} fill="url(#parchHQ)" /><text x={0} y={18} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={90} fill="#7A0A12">DEUDA</text></g>{[-1, 1].map((sd) => [0, 1, 2].map((k) => <Person key={`${sd}${k}`} x={540 + sd * (290 + k * 150)} y={1800 + k * 20} s={0.45} t={t + k} face={sd > 0 ? -1 : 1} />))}<Shock x={540} y={920} t={t} at={43.5} c="#FFE0A0" R={460} /></g>) },
  { at: 44.44, z: [1.05, 1.0], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={600} fill="url(#warm)" opacity={0.5} /><ScrollHQ lines={["«Cristo nos redimió…", "hecho por nosotros", "maldición»"]} ref_="GÁLATAS 3:13" p={sp(f, 44.5, 12)} /><Shock x={540} y={980} t={t} at={44.5} c="#FFE0A0" R={520} /><Dust3D t={t} n={30} /></g>) },
  { at: 45.88, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#duskHQ)" /><circle cx={540} cy={1200} r={600} fill="url(#rglow2)" opacity={0.6} /><path d="M-100 1600 Q 540 1350 1180 1600 L 1180 1920 L -100 1920 Z" fill="#0A0406" /><g transform="translate(540 1450)"><rect x={-24} y={-760} width={48} height={780} fill="#140806" /><rect x={-220} y={-640} width={440} height={44} fill="#140806" /><g transform="translate(0 -700)"><Crown3D x={0} y={0} s={0.26} t={t} rot={0.8} /></g></g><Shock x={540} y={760} t={t} at={46.44} c="#FF5A3A" R={600} /><Rays t={t} o={0.6} /><Dust3D t={t} /></g>) },
  { at: 47.88, z: [1.0, 1.22], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0406" /><circle cx={540} cy={900} r={650} fill="url(#lglow)" opacity={0.4 + 0.1 * Math.sin(t * 2)} /><Head x={540} y={1150} s={1.6} t={t} crown={1} rim="#FFE0A0" /><Shock x={540} y={900} t={t} at={49.68} c="#FFE0A0" R={500} /><Dust3D t={t} /></g>) },
  { at: 49.98, z: [1.1, 1.0], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={1500} r={500} fill="url(#rglow2)" opacity={0.4} /><path d="M-200 1500 L 1280 1500 L 1280 2100 L -200 2100 Z" fill="url(#floor)" /><Drop x={540} y0={300} y1={1500} p={io(t, 50.0, 51.3)} /><Dust3D t={t} n={30} /></g>) },
  { at: 51.88, z: [1.0, 1.15], draw: (lt, t, f) => { const g = io(t, 52.9, 53.7); return (<g><rect width={1080} height={1920} fill="#050208" />{Array.from({ length: 90 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 1) * 1920} r={1 + rnd(i + 2) * 2} fill="#FFF" opacity={0.5} />)}<Globe x={540} y={1000} r={340} t={t} scars={1} gold={g} /><Shock x={540} y={1000} t={t} at={52.96} c="#FFD060" R={600} /><Sparks x={540} y={1000} t={t} at={53.3} c="#FFE0A0" /><Dust3D t={t} n={20} /></g>); } },
  { at: 53.8, z: [1.0, 1.2], draw: (lt, t, f) => { const g = io(t, 53.85, 54.6); return (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={1000} r={700} fill={g > 0.3 ? "url(#lglow)" : "url(#redbg)"} opacity={0.5 + g * 0.4} /><CrownGold x={540} y={1000} s={1.1} t={t} rot={t * 0.6} g={g} /><Shock x={540} y={1000} t={t} at={53.9} c="#FFE0A0" R={700} /><Shock x={540} y={1000} t={t} at={55.0} c="#FFF0C0" R={900} /><Sparks x={540} y={1000} t={t} at={55.0} c="#FFE8B0" n={40} /><Flash t={t} at={55.0} c="#FFF4D8" o={0.6} /><Dust3D t={t} /></g>); } },
];
// motor: corte con "punch" (zoom elástico) + crossfade corto + destello sutil en cada plano
export const ZKCoronaFull: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  let i = 0; while (i < SH.length - 1 && t >= SH[i + 1].at) i++;
  const cur = SH[i], prev = SH[i - 1], nxt = SH[i + 1];
  const lt = t - cur.at, dur = (nxt?.at ?? cur.at + 4) - cur.at;
  const [z0, z1] = cur.z ?? [1, 1.08];
  const punch = 1 + 0.06 * (1 - sp(f, cur.at, 13));
  const z = (z0 + (z1 - z0) * io(lt, 0, Math.max(0.6, dur))) * punch;
  const fade = i > 0 ? 1 - io(lt, 0, 0.18) : 0;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <HDefs /><XD />
        <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>{cur.draw(lt, t, f)}</g>
        {prev && fade > 0 ? <g opacity={fade}>{prev.draw(t - prev.at, t, f)}</g> : null}
        {i > 0 ? <rect width={1080} height={1920} fill="#FFE8C8" opacity={(1 - io(lt, 0, 0.15)) * 0.22} /> : null}
      </svg>
      <Finish f={f} />
      <Cap t={Math.max(t, WC[0].s)} W={WC} keys={new Set(["corona", "espinas", "burla", "biblia", "genesis", "adan", "maldita", "espinos", "rompio", "cicatriz", "anos", "romanos", "rey", "puas", "cabeza", "humillarlo", "saberlo", "maldicion", "jesus", "deuda", "vean", "galatas", "cristo", "dolor", "herida", "coronada", "vencida"])} />
      <Audio src={staticFile("zk23/corona.wav")} />
      <Audio src={staticFile("zk/songs/stargazing_ah.mp3")} trimBefore={75 * FPS} volume={(fr) => 0.16 * io(fr / FPS, 0, 0.6) * (1 - io(fr / FPS, ZKCORONA_FULL_TOTAL / FPS - 0.6, ZKCORONA_FULL_TOTAL / FPS))} />
    </AbsoluteFill>
  );
};
