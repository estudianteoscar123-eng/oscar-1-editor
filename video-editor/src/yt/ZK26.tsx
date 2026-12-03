import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import dar from "../../public/zk23/arco.json";
import { FPS, KFONT } from "../kit/Kit";
import { Cap, Finish, words, io, cl, rnd, RED, GOLD } from "./ZK17";
import { HDefs, Dust3D, Rays, Shock, Sparks, Flash, shake, sp } from "./ZK24";

// ZK · ARCOÍRIS HQ (3 dic.): kit de alta calidad, planos de máx. 2 s, siempre ocurre algo.

const merge = (W: ReturnType<typeof words>) => W.reduce((o, w) => { const p = o[o.length - 1]; if (p && /^\./.test(w.w)) { p.w += w.w; p.e = w.e; } else o.push({ ...w }); return o; }, [] as ReturnType<typeof words>);
const WA = merge(words(dar, {}));
export const ZKARCO_HQ_TOTAL = Math.round((WA[WA.length - 1].e + 0.7) * FPS);
type Shot = { at: number; draw: (lt: number, t: number, f: number) => React.ReactNode; z?: [number, number] };

const AD = () => (
  <defs>
    <radialGradient id="lglow"><stop offset="0%" stopColor="#FFF4D8" stopOpacity={1} /><stop offset="35%" stopColor={GOLD} stopOpacity={0.6} /><stop offset="100%" stopColor={GOLD} stopOpacity={0} /></radialGradient>
    <linearGradient id="stormHQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#04060C" /><stop offset="55%" stopColor="#141C2C" /><stop offset="100%" stopColor="#2E3A50" /></linearGradient>
    <linearGradient id="dawnHQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#101830" /><stop offset="45%" stopColor="#4A3A64" /><stop offset="75%" stopColor="#E08A58" /><stop offset="100%" stopColor="#FFE0A8" /></linearGradient>
    <linearGradient id="woodHQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#D8A060" /><stop offset="40%" stopColor="#8A5424" /><stop offset="100%" stopColor="#2A140A" /></linearGradient>
    <linearGradient id="seaHQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2A3A5A" /><stop offset="100%" stopColor="#060A14" /></linearGradient>
    <linearGradient id="landHQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A3428" /><stop offset="100%" stopColor="#0A0806" /></linearGradient>
    <linearGradient id="stoneHQ" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A3028" /><stop offset="100%" stopColor="#120E0A" /></linearGradient>
    <linearGradient id="goldB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF0B0" /><stop offset="45%" stopColor="#E8B040" /><stop offset="100%" stopColor="#7A4E10" /></linearGradient>
    <radialGradient id="globe" cx="38%" cy="32%"><stop offset="0%" stopColor="#5A8ACA" /><stop offset="60%" stopColor="#1A3A6A" /><stop offset="100%" stopColor="#06101E" /></radialGradient>
  </defs>
);
const RB = ["#FF3A40", "#FF8A2A", "#FFD83A", "#4CCF5A", "#3A9AF0", "#5A4AD8", "#9A4AD8"];
const RainbowHQ: React.FC<{ cx: number; cy: number; r: number; p?: number; o?: number; w?: number; t: number }> = ({ cx, cy, r, p = 1, o = 1, w = 28, t }) => {
  const L = Math.PI * r;
  return (
    <g opacity={o}>
      <path d={`M${cx - r + 3 * w} ${cy} A ${r - 3 * w} ${r - 3 * w} 0 0 1 ${cx + r - 3 * w} ${cy}`} stroke="#FFFFFF" strokeWidth={w * 9} fill="none" opacity={0.15 * p} filter="url(#blur14)" />
      {RB.map((c, i) => { const rr = r - i * w; return <path key={i} d={`M${cx - rr} ${cy} A ${rr} ${rr} 0 0 1 ${cx + rr} ${cy}`} stroke={c} strokeWidth={w + 3} fill="none" strokeDasharray={L} strokeDashoffset={L * (1 - p)} opacity={0.9} />; })}
      {RB.map((c, i) => { const rr = r - i * w; return <path key={`g${i}`} d={`M${cx - rr} ${cy} A ${rr} ${rr} 0 0 1 ${cx + rr} ${cy}`} stroke={c} strokeWidth={w * 2} fill="none" strokeDasharray={L} strokeDashoffset={L * (1 - p)} opacity={0.25} filter="url(#blur14)" />; })}
      {p > 0.9 ? Array.from({ length: 6 }, (_, i) => { const a = Math.PI + ((t * 0.25 + i / 6) % 1) * Math.PI; const rr = r - 3 * w; return <circle key={i} cx={cx + Math.cos(a) * rr} cy={cy + Math.sin(a) * rr} r={10} fill="#FFFFFF" opacity={0.85} filter="url(#blur4)" />; }) : null}
    </g>
  );
};
const BowHQ: React.FC<{ cx: number; cy: number; r: number; o?: number; pull?: number; arrow?: number; up?: boolean; gold?: boolean }> = ({ cx, cy, r, o = 1, pull = 0, arrow = 0, up = true, gold }) => (
  <g opacity={o}>
    <path d={`M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} stroke="#000" strokeWidth={60} fill="none" opacity={0.4} transform="translate(6 14)" filter="url(#blur4)" />
    <path d={`M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} stroke={gold ? "url(#goldB)" : "url(#woodHQ)"} strokeWidth={52} fill="none" strokeLinecap="round" filter="url(#tex)" />
    <path d={`M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} stroke={gold ? "#FFF8D8" : "#F0C890"} strokeWidth={5} fill="none" opacity={0.8} transform="translate(0 -16)" />
    <rect x={cx - 34} y={cy - r - 30} width={68} height={60} rx={10} fill="#3A1A0A" stroke="#C88A4A" strokeWidth={3} />
    {[-1, 1].map((sd) => <path key={sd} d={`M${cx + sd * r} ${cy} q ${sd * 30} 24 ${sd * 12} 56`} stroke="#3A1A0A" strokeWidth={30} fill="none" strokeLinecap="round" />)}
    <path d={`M${cx - r} ${cy} L ${cx} ${cy + pull} L ${cx + r} ${cy}`} stroke="#F4ECD8" strokeWidth={6} fill="none" />
    {arrow > 0 ? <g opacity={arrow}><path d={`M${cx} ${cy + pull} L ${cx} ${up ? cy - r - 180 : cy + r + 160}`} stroke="#C8A070" strokeWidth={14} /><path d={up ? `M${cx - 30} ${cy - r - 160} L ${cx} ${cy - r - 240} L ${cx + 30} ${cy - r - 160} Z` : `M${cx - 30} ${cy + r + 140} L ${cx} ${cy + r + 220} L ${cx + 30} ${cy + r + 140} Z`} fill="#E8E8F0" stroke="#FFFFFF" strokeWidth={2} />{[-1, 1].map((sd) => <path key={sd} d={`M${cx} ${cy + pull} l ${sd * 30} ${up ? 56 : -56}`} stroke={RED} strokeWidth={12} />)}</g> : null}
  </g>
);
const RainHQ: React.FC<{ t: number; o?: number; n?: number }> = ({ t, o = 1, n = 120 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const z = rnd(i + 9); const x = rnd(i) * 1200 - 60, y = (rnd(i + 5) * 2100 + t * (1200 + z * 900)) % 2200 - 140; return <path key={i} d={`M${x} ${y} l -16 ${50 + z * 50}`} stroke="#AAC0E0" strokeWidth={1.5 + z * 3} opacity={0.2 + z * 0.35} />; })}</g>
);
const Clouds3: React.FC<{ y: number; t: number; c?: string; o?: number; sp2?: number; hi?: string }> = ({ y, t, c = "#18202E", o = 1, sp2 = 14, hi = "#4A5A78" }) => (
  <g opacity={o}>{Array.from({ length: 12 }, (_, i) => { const cx = ((i * 130 + t * sp2 * (1 + (i % 3) * 0.3)) % 1500) - 200, cy = y + (i % 4) * 44 + Math.sin(t * 0.4 + i) * 8, rx = 230 + (i % 3) * 70, ry = 96 + (i % 2) * 30; return <g key={i}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={c} /><ellipse cx={cx - rx * 0.15} cy={cy - ry * 0.45} rx={rx * 0.7} ry={ry * 0.4} fill={hi} opacity={0.35} /></g>; })}</g>
);
const Lightning: React.FC<{ t: number; at: number; x?: number }> = ({ t, at, x = 600 }) => { const p = (t - at) / 0.35; if (p < 0 || p > 1) return null; const pts = Array.from({ length: 9 }, (_, i) => `${x + (rnd(i + Math.round(at * 10)) - 0.5) * 220},${i * 130}`).join(" L "); return <g opacity={1 - p}><rect width={1080} height={1920} fill="#C8D8FF" opacity={0.3} /><path d={`M${pts}`} stroke="#FFFFFF" strokeWidth={8} fill="none" /><path d={`M${pts}`} stroke="#9AB8FF" strokeWidth={34} fill="none" opacity={0.45} filter="url(#blur14)" /></g>; };
const ArkHQ: React.FC<{ x: number; y: number; s: number; door?: number }> = ({ x, y, s, door = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={110} rx={340} ry={30} fill="#000" opacity={0.5} filter="url(#blur14)" />
    <path d="M-320 0 L 320 0 L 260 110 L -260 110 Z" fill="url(#woodHQ)" filter="url(#tex)" /><path d="M-320 0 L 320 0" stroke="#F0C890" strokeWidth={4} />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M-300 ${24 + i * 22} L 300 ${24 + i * 22}`} stroke="#2A140A" strokeWidth={2} opacity={0.6} />)}
    <rect x={-220} y={-110} width={440} height={110} fill="#6A3E1C" filter="url(#tex)" /><path d="M-250 -110 L 0 -200 L 250 -110 Z" fill="#3A200E" />
    <rect x={-45} y={-90} width={90} height={90} fill="#FFE0A0" opacity={0.25 + door * 0.75} /><rect x={-45} y={-90} width={90 * (1 - door)} height={90} fill="#3A200E" />
    {door > 0 ? <circle cx={0} cy={-45} r={180} fill="url(#lglow)" opacity={door * 0.7} /> : null}
  </g>
);
const Man: React.FC<{ x: number; y: number; s: number; t: number; arms?: number; c?: string; rim?: string; face?: 1 | -1; walk?: number }> = ({ x, y, s, t, arms = 0, c = "#0A0C12", rim = "#FFD8A0", face = 1, walk = 0 }) => {
  const sw = walk ? Math.sin(t * 9) * 10 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
      <ellipse cx={0} cy={6} rx={110} ry={16} fill="#000" opacity={0.5} filter="url(#blur4)" />
      <path d={`M-90 0 Q -110 -260 -70 -470 Q 0 -510 70 -470 Q 110 -260 ${90 + sw} 0 Z`} fill={c} />
      <path d={`M70 -470 Q 110 -260 ${90 + sw} 0`} stroke={rim} strokeWidth={5} fill="none" opacity={0.85} />
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 60} -440 Q ${sd * (100 + arms * 40)} ${-360 - arms * 140} ${sd * (90 + arms * 60)} ${-260 - arms * 300}`} stroke={c} strokeWidth={34} fill="none" strokeLinecap="round" />)}
      <circle cx={0} cy={-550} r={62} fill={c} /><path d="M40 -600 Q 66 -560 44 -510" stroke={rim} strokeWidth={5} fill="none" />
    </g>
  );
};
const CrossHQ: React.FC<{ x: number; y: number; s: number; glow?: number }> = ({ x, y, s, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx={0} cy={-400} r={420} fill="url(#lglow)" opacity={glow} /><rect x={-24} y={-600} width={48} height={620} fill="#140806" filter="url(#tex)" /><rect x={-200} y={-500} width={400} height={42} fill="#140806" filter="url(#tex)" /><rect x={20} y={-600} width={4} height={620} fill="#FFB070" opacity={0.5} /></g>
);
const Big: React.FC<{ txt: string; y: number; p: number; size?: number }> = ({ txt, y, p, size = 150 }) => (
  <g transform={`translate(540 ${y}) scale(${2.2 - 1.2 * p})`} opacity={cl(p * 2)}><text x={0} y={0} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={size} fill="url(#goldB)" stroke="#3A1A08" strokeWidth={3} style={{ filter: "drop-shadow(0 0 24px rgba(255,180,80,0.7))" }}>{txt}</text></g>
);
const XMark: React.FC<{ x: number; y: number; r: number; p: number }> = ({ x, y, r, p }) => (
  <g stroke={RED} strokeWidth={28} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 14px rgba(255,40,40,0.8))" }}><path d={`M${x - r} ${y - r} L ${x - r + 2 * r * io(p, 0, 0.5)} ${y - r + 2 * r * io(p, 0, 0.5)}`} /><path d={`M${x + r} ${y - r} L ${x + r - 2 * r * io(p, 0.5, 1)} ${y - r + 2 * r * io(p, 0.5, 1)}`} /></g>
);
const storm = (t: number) => (<g><rect width={1080} height={1920} fill="url(#stormHQ)" /><Clouds3 y={140} t={t} c="#0C121C" /><Clouds3 y={380} t={t + 7} c="#18202E" o={0.9} sp2={22} /></g>);
const dawn = (t: number) => (<g><rect width={1080} height={1920} fill="url(#dawnHQ)" /><circle cx={540} cy={1240} r={180} fill="#FFE8B0" opacity={0.85} /><circle cx={540} cy={1240} r={600} fill="url(#lglow)" opacity={0.5} /><Clouds3 y={260} t={t} c="#3A3A5A" o={0.55} sp2={6} hi="#C89AA0" /></g>);
const hall = () => (<g><rect width={1080} height={1920} fill="url(#stoneHQ)" />{Array.from({ length: 36 }, (_, i) => <rect key={i} x={(i % 5) * 230 - 40 + (Math.floor(i / 5) % 2) * 115} y={Math.floor(i / 5) * 160 + 200} width={220} height={150} fill="#2A221C" stroke="#4A3C30" strokeWidth={4} filter="url(#tex)" />)}<circle cx={900} cy={640} r={360} fill="url(#warm)" opacity={0.6} /></g>);

const SH: Shot[] = [
  { at: 0, z: [1.0, 1.08], draw: (lt, t, f) => (<g>{storm(t)}<RainbowHQ cx={540} cy={1500} r={640} p={0.5 + 0.5 * io(t, 0.9, 1.4)} t={t} /><RainHQ t={t} /><path d="M-100 1480 Q 300 1420 600 1470 Q 900 1520 1180 1460 L 1180 1920 L -100 1920 Z" fill="#06080E" /><Lightning t={t} at={0.25} x={780} /><Shock x={540} y={1100} t={t} at={1.0} c="#FFFFFF" R={600} /><Dust3D t={t} n={30} /></g>) },
  { at: 1.48, z: [1.5, 1.7], draw: (lt, t, f) => (<g>{storm(t)}<RainbowHQ cx={540} cy={1600} r={700} t={t} /><RainHQ t={t} o={0.6} /><Sparks x={540} y={940} t={t} at={1.7} c="#FFFFFF" /><Dust3D t={t} n={30} /></g>) },
  { at: 2.96, z: [1.0, 1.12], draw: (lt, t, f) => { const lv = io(t, 2.96, 3.6); return (<g>{storm(t)}<Lightning t={t} at={3.0} x={300} /><path d={`M-100 ${1500 - lv * 200} Q 300 ${1460 - lv * 200 + Math.sin(t * 3) * 20} 600 ${1500 - lv * 200} T 1200 ${1490 - lv * 200} L 1200 1920 L -100 1920 Z`} fill="url(#seaHQ)" /><ArkHQ x={540} y={1320 - lv * 200 + Math.sin(t * 2) * 10} s={0.8} /><RainHQ t={t} n={160} /></g>); } },
  { at: 3.64, z: [1.1, 1.0], draw: (lt, t, f) => { const pop = sp(f, 3.7, 9); return (<g><rect width={1080} height={1920} fill="#1A1424" /><circle cx={540} cy={960} r={500} fill="url(#warm)" opacity={0.5} /><g transform={`translate(540 1100) scale(${pop})`}><RainbowHQ cx={0} cy={0} r={300} w={20} t={t} /><ellipse cx={-280} cy={20} rx={110} ry={60} fill="#FFFFFF" /><ellipse cx={280} cy={20} rx={110} ry={60} fill="#FFFFFF" /></g><Sparks x={540} y={950} t={t} at={4.3} c="#FFE8F8" /><Shock x={540} y={950} t={t} at={4.3} c="#FFD0F0" R={400} /><Dust3D t={t} n={30} /></g>); } },
  { at: 5.46, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={600} fill="url(#warm)" opacity={0.6} /><Big txt="קֶשֶׁת" y={1060} p={sp(f, 5.8, 12)} size={240} /><Shock x={540} y={980} t={t} at={5.8} c="#FFD08A" R={600} /><Sparks x={540} y={980} t={t} at={5.8} /><Dust3D t={t} n={40} /></g>) },
  { at: 7.18, z: [1.0, 1.06], draw: (lt, t, f) => (<g>{storm(t)}<RainbowHQ cx={540} cy={1400} r={560} t={t} /><XMark x={540} y={1100} r={300} p={io(t, 7.6, 8.2)} /><Shock x={540} y={1100} t={t} at={7.76} c="#FF4A4A" R={600} /><Flash t={t} at={7.76} c="#FF6A6A" o={0.25} /></g>) },
  { at: 9.16, z: [1.0, 1.1], draw: (lt, t, f) => { const m = io(t, 9.2, 9.9); return (<g>{storm(t)}<RainbowHQ cx={540} cy={1350} r={560} o={1 - m} t={t} /><BowHQ cx={540} cy={1350} r={560} o={m} /><Shock x={540} y={1100} t={t} at={9.54} c="#FFB070" R={600} /><Sparks x={540} y={800} t={t} at={9.54} /><Dust3D t={t} /></g>); } },
  { at: 10.4, z: [1.6, 1.9], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0806" /><circle cx={540} cy={900} r={600} fill="url(#warm)" opacity={0.5} /><g transform="translate(0 -100)"><BowHQ cx={540} cy={1250} r={460} pull={120 + Math.sin(t * 30) * 6 * (1 - io(lt, 0, 0.6))} arrow={1} /></g><Shock x={540} y={1000} t={t} at={10.9} c="#FF8A4A" R={500} /><Dust3D t={t} /></g>) },
  { at: 11.52, z: [1.0, 1.1], draw: (lt, t, f) => (<g>{storm(t)}<path d="M-100 1600 L 1180 1600 L 1180 1920 L -100 1920 Z" fill="#06080C" />{Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(${120 + i * 210} 1640)`}><Man x={0} y={0} s={0.55 + (i % 2) * 0.08} t={t} arms={0.3} c="#05060A" rim="#9AB8FF" /><path d={`M40 -360 Q ${120} -260 40 -160`} stroke="#3A2210" strokeWidth={10} fill="none" transform={`scale(${0.55 + (i % 2) * 0.08})`} /></g>)}<Shock x={540} y={1200} t={t} at={12.48} c="#9AB8FF" R={500} /><RainHQ t={t} o={0.5} /></g>) },
  { at: 13.08, z: [1.0, 1.15], draw: (lt, t, f) => (<g>{storm(t)}{Array.from({ length: 14 }, (_, i) => { const p = cl((lt - i * 0.03) / 0.5); const y = 600 + i * 70; return <g key={i}><path d={`M${-200 + p * 1600} ${y} l -260 ${-40}`} stroke="#FFF0D0" strokeWidth={5} opacity={0.8} /><path d={`M${-200 + p * 1600} ${y} l -40 -12 l 0 24 Z`} fill="#FFFFFF" /></g>; })}<Flash t={t} at={13.1} c="#FF5A4A" o={0.4} /><RainHQ t={t} o={0.5} /></g>) },
  { at: 13.68, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={600} fill="url(#warm)" opacity={0.6} /><Big txt="GÉNESIS 9" y={1020} p={sp(f, 13.7, 12)} size={140} /><Shock x={540} y={980} t={t} at={13.75} c="#FFD08A" R={600} /><Dust3D t={t} n={40} /></g>) },
  { at: 14.7, z: [1.0, 1.12], draw: (lt, t, f) => { const lv = io(t, 14.7, 15.9); return (<g>{dawn(t)}<path d={`M-100 1300 L 250 ${1100 - lv * 120} L 450 1220 L 700 ${1000 - lv * 160} L 1180 1300 Z`} fill="#2A2430" /><path d={`M-100 ${1150 + lv * 250} Q 540 ${1120 + lv * 250} 1180 ${1150 + lv * 250} L 1180 1920 L -100 1920 Z`} fill="url(#seaHQ)" opacity={0.95} /><ArkHQ x={700} y={980 - lv * 160} s={0.5} /><Dust3D t={t} /></g>); } },
  { at: 15.96, z: [1.4, 1.6], draw: (lt, t, f) => { const d = io(t, 16.0, 16.6); return (<g>{dawn(t)}<path d="M-100 1300 L 300 1100 L 1180 1300 L 1180 1920 L -100 1920 Z" fill="#2A2430" /><ArkHQ x={540} y={1050} s={1.1} door={d} /><g opacity={io(t, 16.38, 16.8)}><Man x={540 + io(t, 16.4, 17.5) * 160} y={1180} s={0.4} t={t} walk={1} /></g><Shock x={540} y={1000} t={t} at={16.38} c="#FFE0A0" R={400} /><Dust3D t={t} /></g>); } },
  { at: 17.52, z: [1.0, 1.18], draw: (lt, t, f) => (<g>{dawn(t)}<path d="M-100 1320 Q 540 1260 1180 1330 L 1180 1920 L -100 1920 Z" fill="url(#landHQ)" />{Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={100 + i * 160} cy={1450 + (i % 2) * 130} rx={130} ry={18} fill="#F0A070" opacity={0.3 + 0.1 * Math.sin(t * 2 + i)} />)}<Man x={540 + lt * 40} y={1500} s={0.6} t={t} /><Dust3D t={t} /></g>) },
  { at: 18.72, z: [1.0, 1.1], draw: (lt, t, f) => (<g>{dawn(t)}<rect x={440} y={0} width={200} height={1400 * io(t, 18.75, 19.4)} fill="url(#ray2)" /><path d="M-100 1320 Q 540 1260 1180 1330 L 1180 1920 L -100 1920 Z" fill="url(#landHQ)" /><Man x={540} y={1420} s={0.55} t={t} arms={io(t, 19.0, 19.6) * 0.6} /><Shock x={540} y={1100} t={t} at={19.16} c="#FFF0C0" R={500} /><Dust3D t={t} /></g>) },
  { at: 19.72, z: [1.0, 1.1], draw: (lt, t, f) => (<g>{dawn(t)}<RainbowHQ cx={540} cy={1280} r={620} p={io(t, 19.75, 20.7)} t={t} /><path d="M-100 1320 Q 540 1260 1180 1330 L 1180 1920 L -100 1920 Z" fill="url(#landHQ)" /><Man x={540} y={1420} s={0.5} t={t} arms={0.6} /><Sparks x={540} y={660} t={t} at={20.66} c="#FFFFFF" /><Dust3D t={t} /></g>) },
  { at: 20.84, z: [1.3, 1.0], draw: (lt, t, f) => { const op = io(t, 20.85, 21.6); return (<g>{dawn(t)}<RainbowHQ cx={540} cy={1400} r={680} t={t} /><g transform={`translate(${-op * 500} 0)`}><Clouds3 y={700} t={t} c="#3A3A5A" hi="#C89AA0" /></g><g transform={`translate(${op * 500} 0)`}><Clouds3 y={860} t={t + 3} c="#4A4A6A" hi="#D8AAB0" /></g><Shock x={540} y={900} t={t} at={21.14} c="#FFFFFF" R={600} /></g>); } },
  { at: 21.8, z: [1.0, 1.4], draw: (lt, t, f) => (<g>{dawn(t)}<RainbowHQ cx={540} cy={1300} r={620} t={t} /><circle cx={540} cy={720} r={150 + Math.sin(t * 6) * 6} fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.8} /><path d="M650 830 L 760 940" stroke="#FFFFFF" strokeWidth={22} strokeLinecap="round" /><Shock x={540} y={720} t={t} at={22.02} c="#FFFFFF" R={300} /></g>) },
  { at: 23.02, z: [1.0, 1.08], draw: (lt, t, f) => { const g = io(t, 23.05, 23.8); return (<g>{dawn(t)}<RainbowHQ cx={540} cy={1250} r={620} t={t} /><path d={`M${540 - 620 * g} 1250 L ${540 + 620 * g} 1250`} stroke="#FFFFFF" strokeWidth={6} strokeDasharray="22 14" /><circle cx={540} cy={1250} r={16} fill="#FFFFFF" opacity={g} /><Shock x={540} y={1250} t={t} at={24.04} c="#FFFFFF" R={400} /><path d="M-100 1560 Q 540 1480 1180 1560 L 1180 1920 L -100 1920 Z" fill="#1E1A22" /></g>); } },
  { at: 24.98, z: [1.0, 1.12], draw: (lt, t, f) => { const d = io(t, 25.0, 25.4); return (<g>{dawn(t)}<path d="M-100 1560 Q 540 1480 1180 1560 L 1180 1920 L -100 1920 Z" fill="#1E1A22" /><RainbowHQ cx={540} cy={1250} r={620} t={t} o={0.6} /><path d={`M540 1250 L 540 ${1250 + 400 * d}`} stroke="#E8E0D0" strokeWidth={18} /><path d={`M500 ${1220 + 400 * d} L 540 ${1310 + 400 * d} L 580 ${1220 + 400 * d} Z`} fill="#E8E0D0" /><XMark x={540} y={1500} r={180} p={io(t, 25.6, 26.2)} /><Shock x={540} y={1500} t={t} at={25.82} c="#FF4A4A" R={500} /></g>); } },
  { at: 26.42, z: [1.0, 1.2], draw: (lt, t, f) => { const u = io(t, 26.45, 27.4); return (<g>{dawn(t)}<path d="M-100 1560 Q 540 1480 1180 1560 L 1180 1920 L -100 1920 Z" fill="#1E1A22" /><RainbowHQ cx={540} cy={1250} r={620} t={t} /><path d={`M540 1250 L 540 ${1250 - 900 * u}`} stroke="#FFF4D8" strokeWidth={18} /><path d={`M500 ${1280 - 900 * u} L 540 ${1190 - 900 * u} L 580 ${1280 - 900 * u} Z`} fill="#FFFFFF" /><circle cx={540} cy={1220 - 900 * u} r={160} fill="url(#lglow)" /><Shock x={540} y={400} t={t} at={27.8} c="#FFF4D8" R={500} /><Sparks x={540} y={400} t={t} at={27.8} c="#FFFFFF" /></g>); } },
  { at: 28.1, z: [1.15, 1.0], draw: (lt, t, f) => (<g>{hall()}<Man x={540} y={1760} s={1.2} t={t} arms={0.6} c="#0A0806" rim="#FFB070" /><BowHQ cx={720} cy={1200} r={200} o={1} /><Shock x={540} y={1100} t={t} at={28.82} c="#FFB070" R={500} /><Dust3D t={t} /></g>) },
  { at: 29.6, z: [1.0, 1.12], draw: (lt, t, f) => { const h = sp(f, 29.65, 12); return (<g>{hall()}<circle cx={540} cy={640} r={16} fill="#8A7A60" /><g transform={`translate(0 ${(1 - h) * 500})`}><BowHQ cx={540} cy={760} r={260} /></g><Man x={540} y={1800} s={1.3} t={t} arms={1 - h * 0.8} c="#0A0806" rim="#FFB070" /><Shock x={540} y={760} t={t} at={30.98} c="#FFD08A" R={420} /><Sparks x={540} y={640} t={t} at={30.98} c="#D8C8A8" /></g>); } },
  { at: 31.28, z: [1.0, 1.1], draw: (lt, t, f) => (<g>{hall()}<BowHQ cx={540} cy={760} r={260} arrow={io(t, 31.3, 31.9)} up={false} /><Man x={540} y={1800} s={1.3} t={t} c="#0A0806" rim="#FFB070" /></g>) },
  { at: 32.46, z: [1.8, 2.1], draw: (lt, t, f) => (<g>{hall()}<BowHQ cx={540} cy={560} r={260} arrow={1} up={false} /><Man x={540} y={1800} s={1.3} t={t} c="#0A0806" rim="#FFB070" /><circle cx={540} cy={1180} r={120} fill={RED} opacity={0.45 + 0.25 * Math.sin(t * 10)} filter="url(#blur14)" /><Shock x={540} y={1100} t={t} at={32.72} c="#FF3A2A" R={400} /></g>) },
  { at: 33.64, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#stormHQ)" /><Clouds3 y={600} t={t} c="#2A3044" hi="#8A9AC0" /><rect x={460} y={0} width={160} height={1920} fill="url(#ray2)" opacity={0.8} /><RainbowHQ cx={540} cy={1100} r={460} t={t} o={0.7} /><BowHQ cx={540} cy={1100} r={460} o={0.5} arrow={1} /><Shock x={540} y={900} t={t} at={34.56} c="#FFF4D8" R={500} /><Dust3D t={t} /></g>) },
  { at: 35.22, z: [1.4, 1.7], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#05070E" /><circle cx={540} cy={900} r={500} fill="url(#lglow)" opacity={0.3} /><g transform={`translate(540 1000) rotate(${-90 + Math.sin(t * 2) * 3})`}><path d="M-500 0 L 360 0" stroke="#C8A070" strokeWidth={22} /><path d="M330 -40 L 470 0 L 330 40 Z" fill="#E8E8F0" stroke="#FFFFFF" strokeWidth={3} />{[-1, 1].map((sd) => <path key={sd} d={`M-500 0 l -60 ${sd * 50} l 80 0 Z`} fill={RED} />)}</g><Sparks x={540} y={560} t={t} at={36.62} c="#FFFFFF" /><Shock x={540} y={560} t={t} at={36.62} c="#FFFFFF" R={400} /></g>) },
  { at: 37.02, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#05070E" /><circle cx={540} cy={960} r={200 + io(t, 37.05, 38) * 600} fill="url(#lglow)" /><Big txt="YO" y={1030} p={sp(f, 37.5, 10)} size={260} /><Shock x={540} y={960} t={t} at={37.58} c="#FFE0A0" R={700} /><Flash t={t} at={37.58} c="#FFF4D8" o={0.4} /></g>) },
  { at: 38.12, z: [1.0, 1.08], draw: (lt, t, f) => { const fr = io(t, 38.15, 38.6); return (<g><rect width={1080} height={1920} fill="#05050A" /><RainbowHQ cx={540} cy={1000} r={460} t={t * (1 - fr)} o={0.4} /><rect width={1080} height={1920} fill="#101018" opacity={fr * 0.5} /><circle cx={540} cy={960} r={260 + Math.sin(t * 6) * 10} fill="none" stroke="#FFF0D0" strokeWidth={4} opacity={fr * 0.7} /><Flash t={t} at={38.12} c="#FFFFFF" o={0.35} /></g>); } },
  { at: 39.5, z: [1.0, 1.1], draw: (lt, t, f) => { const g = io(t, 39.55, 40.4); return (<g><rect width={1080} height={1920} fill="#05050A" /><RainbowHQ cx={300} cy={900} r={220} w={14} t={t} /><CrossHQ x={800} y={1500} s={0.7} glow={0.3} /><path d={`M300 680 Q 560 ${560 - 100 * g} ${300 + 500 * g} ${680 + 400 * g}`} stroke="#FFD060" strokeWidth={8} fill="none" style={{ filter: "drop-shadow(0 0 10px #FFB040)" }} /><Shock x={800} y={1100} t={t} at={40.3} c="#FFD060" R={400} /></g>); } },
  { at: 40.46, z: [1.0, 1.35], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#050208" />{Array.from({ length: 80 }, (_, i) => { const a = rnd(i) * Math.PI * 2, r0 = 60 + rnd(i + 1) * 300, L = 80 + lt * 1000 * rnd(i + 2); return <path key={i} d={`M${540 + Math.cos(a) * r0} ${960 + Math.sin(a) * r0} l ${Math.cos(a) * L} ${Math.sin(a) * L}`} stroke="#FFE8C0" strokeWidth={2 + rnd(i + 3) * 3} opacity={0.6} />; })}<circle cx={540} cy={960} r={240} fill="url(#lglow)" opacity={0.4} /></g>) },
  { at: 41.78, z: [1.0, 1.1], draw: (lt, t, f) => { const fall = io(t, 41.8, 43.1); return (<g>{storm(t)}<g transform={`translate(540 ${-200 + fall * 1700}) rotate(90)`}><path d="M-420 0 L 300 0" stroke="#FFF4D8" strokeWidth={14} /><path d="M270 -34 L 400 0 L 270 34 Z" fill="#FFFFFF" /><path d="M-420 0 L -1200 0" stroke="#FFF4D8" strokeWidth={60} opacity={0.25} filter="url(#blur14)" /></g><RainHQ t={t} o={0.5} /><Shock x={540} y={960} t={t} at={42.7} c="#FFFFFF" R={600} /></g>); } },
  { at: 43.24, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#050208" />{Array.from({ length: 80 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 1) * 1920} r={1 + rnd(i + 2) * 2} fill="#FFF" opacity={0.5} />)}<g transform="translate(540 1200)"><circle r={360} fill="url(#globe)" /><circle r={360} fill="none" stroke="#9AC8FF" strokeWidth={4} opacity={0.5} /></g><g transform={`translate(${880} ${-200 + io(t, 43.25, 44.3) * 1500}) rotate(90)`}><path d="M-300 0 L 200 0" stroke="#FFF4D8" strokeWidth={12} /><path d="M180 -30 L 290 0 L 180 30 Z" fill="#FFFFFF" /></g><XMark x={540} y={1200} r={200} p={io(t, 43.5, 44.1)} /></g>) },
  { at: 44.46, z: [1.0, 1.1], draw: (lt, t, f) => { const fall = io(t, 44.5, 45.4); return (<g><rect width={1080} height={1920} fill="url(#stormHQ)" /><path d="M-100 1700 Q 540 1420 1180 1700 L 1180 1920 L -100 1920 Z" fill="#06080C" /><CrossHQ x={540} y={1560} s={1.0} glow={fall * 0.6} />{fall < 1 ? <g transform={`translate(540 ${-200 + fall * 1100}) rotate(90)`}><path d="M-420 0 L 300 0" stroke="#FFF4D8" strokeWidth={14} /><path d="M270 -34 L 400 0 L 270 34 Z" fill="#FFFFFF" /></g> : null}</g>); } },
  { at: 45.48, z: [1.0, 1.12], draw: (lt, t, f) => { const sh2 = shake(t, 45.5, 24); return (<g transform={`translate(${sh2} 0)`}><rect width={1080} height={1920} fill="url(#stormHQ)" /><path d="M-100 1700 Q 540 1420 1180 1700 L 1180 1920 L -100 1920 Z" fill="#06080C" /><CrossHQ x={540} y={1560} s={1.0} glow={1} /><Shock x={540} y={1000} t={t} at={45.5} c="#FFF4D8" R={900} /><Sparks x={540} y={1000} t={t} at={45.5} c="#FFFFFF" n={40} /><Flash t={t} at={45.5} c="#FFFFFF" o={0.7} /><RainHQ t={t} o={0.4} /></g>); } },
  { at: 46.7, z: [1.0, 1.1], draw: (lt, t, f) => { const c = io(t, 46.7, 48.1); return (<g>{dawn(t)}<g opacity={1 - c}><rect width={1080} height={1920} fill="url(#stormHQ)" /></g><g transform={`translate(${-c * 600} 0)`}><Clouds3 y={300} t={t} c="#2A3044" hi="#8A9AC0" /></g><Rays t={t} o={c} /><RainHQ t={t} o={1 - c} /></g>); } },
  { at: 48.12, z: [1.2, 1.0], draw: (lt, t, f) => (<g>{dawn(t)}<Rays t={t} />{Array.from({ length: 8 }, (_, i) => { const q = ((t * 0.8 + i / 8) % 1); return <ellipse key={i} cx={100 + i * 130} cy={400 + q * 1400} rx={6} ry={14} fill="#CCE0FF" opacity={0.6 * (1 - q)} />; })}<path d="M-100 1500 L 1180 1500 L 1180 1920 L -100 1920 Z" fill="url(#seaHQ)" /><Shock x={540} y={1240} t={t} at={48.68} c="#FFE8B0" R={500} /></g>) },
  { at: 49.58, z: [1.0, 1.1], draw: (lt, t, f) => (<g>{dawn(t)}<RainbowHQ cx={540} cy={1360} r={640} p={io(t, 49.6, 50.3)} t={t} /><path d="M-100 1360 L 1180 1360 L 1180 1920 L -100 1920 Z" fill="url(#seaHQ)" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-100 ${1390 + i * 50} L 1180 ${1390 + i * 50}`} stroke="#FFD0A0" strokeWidth={2} opacity={0.2} />)}<Man x={540} y={1720} s={1.0} t={t} arms={io(t, 50.0, 50.6) * 0.4} /><Sparks x={540} y={720} t={t} at={50.04} c="#FFFFFF" /><Dust3D t={t} /></g>) },
  { at: 51.02, z: [1.0, 1.12], draw: (lt, t, f) => { const br = io(t, 51.5, 52.2); return (<g><rect width={1080} height={1920} fill="#1A1424" /><g opacity={1 - br} transform="translate(540 1100)"><RainbowHQ cx={0} cy={0} r={300} w={20} t={t} /></g>{br > 0 ? Array.from({ length: 22 }, (_, i) => { const a = rnd(i) * Math.PI * 2, v = 600 * br; return <rect key={i} x={540 + Math.cos(a) * v} y={1000 + Math.sin(a) * v + 400 * br * br} width={30} height={14} fill={RB[i % 7]} transform={`rotate(${br * 300 * (rnd(i + 1) - 0.5)} ${540 + Math.cos(a) * v} ${1000 + Math.sin(a) * v})`} opacity={1 - br} />; }) : null}<Shock x={540} y={1000} t={t} at={51.84} c="#FF6A6A" R={600} /><XMark x={540} y={1000} r={200} p={io(t, 51.4, 51.9) * (1 - br)} /></g>); } },
  { at: 52.46, z: [1.0, 1.15], draw: (lt, t, f) => { const g = io(t, 52.5, 53.3); return (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={1000} r={700} fill="url(#lglow)" opacity={0.3 + g * 0.4} /><RainbowHQ cx={540} cy={1300} r={560} o={1 - g} t={t} /><BowHQ cx={540} cy={1300} r={560} o={g} gold /><Shock x={540} y={1000} t={t} at={53.18} c="#FFE0A0" R={700} /><Sparks x={540} y={800} t={t} at={53.18} c="#FFE8B0" /><Dust3D t={t} /></g>); } },
  { at: 53.64, z: [1.0, 1.1], draw: (lt, t, f) => { const dn = sp(f, 53.7, 12); return (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={1100} r={700} fill="url(#lglow)" opacity={0.6} /><Rays t={t} /><g transform={`translate(0 ${dn * 500}) rotate(${dn * 0} 540 1000)`}><BowHQ cx={540} cy={900} r={420} gold /></g><path d="M-100 1650 L 1180 1650 L 1180 1920 L -100 1920 Z" fill="#120A06" /><Dust3D t={t} /></g>); } },
  { at: 54.7, z: [1.0, 1.3], draw: (lt, t, f) => (<g>{dawn(t)}<RainbowHQ cx={540} cy={1360} r={660} t={t} /><circle cx={540} cy={1240} r={400 + lt * 600} fill="url(#lglow)" opacity={0.8} /><path d="M-100 1360 L 1180 1360 L 1180 1920 L -100 1920 Z" fill="url(#seaHQ)" /><Man x={540} y={1720} s={1.05} t={t} arms={0.5} rim="#FFF0C0" /><Shock x={540} y={1100} t={t} at={55.66} c="#FFF0C0" R={900} /><Sparks x={540} y={1100} t={t} at={55.66} c="#FFE8B0" n={40} /><Flash t={t} at={55.66} c="#FFF4D8" o={0.5} /><Dust3D t={t} /></g>) },
];
const SHS = [...SH].sort((a, b) => a.at - b.at);
export const ZKArcoHQ: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  let i = 0; while (i < SHS.length - 1 && t >= SHS[i + 1].at) i++;
  const cur = SHS[i], prev = SHS[i - 1], nxt = SHS[i + 1];
  const lt = t - cur.at, dur = (nxt?.at ?? cur.at + 2) - cur.at;
  const [z0, z1] = cur.z ?? [1, 1.08];
  const punch = 1 + 0.06 * (1 - sp(f, cur.at, 13));
  const z = (z0 + (z1 - z0) * io(lt, 0, Math.max(0.6, dur))) * punch;
  const fade = i > 0 ? 1 - io(lt, 0, 0.18) : 0;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <HDefs /><AD />
        <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>{cur.draw(lt, t, f)}</g>
        {prev && fade > 0 ? <g opacity={fade}>{prev.draw(t - prev.at, t, f)}</g> : null}
        {i > 0 ? <rect width={1080} height={1920} fill="#FFE8C8" opacity={(1 - io(lt, 0, 0.15)) * 0.22} /> : null}
      </svg>
      <Finish f={f} />
      <Cap t={Math.max(t, WA[0].s)} W={WA} keys={new Set(["arcoiris", "diluvio", "adorno", "hebreo", "arco", "guerra", "soldados", "matar", "genesis", "noe", "vacio", "nubes", "tierra", "arriba", "cielo", "guerrero", "pared", "mismo", "flecha", "yo", "conecta", "cayo", "hijo", "cruz", "tormenta", "arma", "ti"])} />
      <Audio src={staticFile("zk23/arco.wav")} />
      <Audio src={staticFile("zk/songs/stargazing_ah.mp3")} trimBefore={5 * FPS} volume={(fr) => 0.42 * io(fr / FPS, 0, 0.6) * (1 - io(fr / FPS, ZKARCO_HQ_TOTAL / FPS - 0.6, ZKARCO_HQ_TOTAL / FPS))} />
    </AbsoluteFill>
  );
};
void KFONT;
