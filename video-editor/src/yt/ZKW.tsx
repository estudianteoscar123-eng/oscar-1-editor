import React from "react";
import { io, rnd } from "./ZK17";

// Kit "mundo" estilo referencias virales (8 dic.): cielo nocturno azul-violeta con estrellas y nubes con volumen,
// colinas en capas con borde de luz, personaje fijo encapuchado azul con borde de luz (el "tú"), rayos de luz.

export const WDefs = () => (
  <defs>
    <linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#060A22" /><stop offset="55%" stopColor="#141A46" /><stop offset="100%" stopColor="#3A1C46" /></linearGradient>
    <linearGradient id="wskyR" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#12040C" /><stop offset="55%" stopColor="#4A0E1E" /><stop offset="100%" stopColor="#B0341E" /></linearGradient>
    <linearGradient id="wskyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A1230" /><stop offset="50%" stopColor="#7A4A5A" /><stop offset="100%" stopColor="#F2C27A" /></linearGradient>
    <radialGradient id="wcloud" cx="40%" cy="30%"><stop offset="0%" stopColor="#E8E4F4" /><stop offset="55%" stopColor="#9A94BE" /><stop offset="100%" stopColor="#4A4878" /></radialGradient>
    <radialGradient id="wcloudW" cx="40%" cy="30%"><stop offset="0%" stopColor="#FFF6E4" /><stop offset="60%" stopColor="#F0C890" /><stop offset="100%" stopColor="#B07A5A" /></radialGradient>
    <linearGradient id="whill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2A3270" /><stop offset="100%" stopColor="#0A0E2A" /></linearGradient>
    <linearGradient id="whill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A1F50" /><stop offset="100%" stopColor="#05071A" /></linearGradient>
    <linearGradient id="wrobe" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#1A2560" /><stop offset="60%" stopColor="#3550A8" /><stop offset="100%" stopColor="#5A78D0" /></linearGradient>
    <linearGradient id="wray" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF4D8" stopOpacity={0.9} /><stop offset="100%" stopColor="#FFF4D8" stopOpacity={0} /></linearGradient>
    <radialGradient id="wglow"><stop offset="0%" stopColor="#FFF8E4" stopOpacity={1} /><stop offset="35%" stopColor="#F2C25A" stopOpacity={0.55} /><stop offset="100%" stopColor="#F2C25A" stopOpacity={0} /></radialGradient>
    <radialGradient id="wfire"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="30%" stopColor="#FFD060" /><stop offset="70%" stopColor="#FF5A1A" /><stop offset="100%" stopColor="#FF3A00" stopOpacity={0} /></radialGradient>
    <linearGradient id="wgold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF0B0" /><stop offset="50%" stopColor="#E0A840" /><stop offset="100%" stopColor="#7A4E10" /></linearGradient>
    <linearGradient id="wwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2A3A78" /><stop offset="100%" stopColor="#060A20" /></linearGradient>
  </defs>
);
export const Stars: React.FC<{ t: number; n?: number; h?: number }> = ({ t, n = 120, h = 1300 }) => (
  <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 1) * h} r={0.7 + rnd(i + 2) * 2.4} fill="#FFFFFF" opacity={0.25 + 0.6 * (0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.3))} />)}</g>
);
// Nube con volumen (varias bolas con degradado), deriva lenta
export const Cloud: React.FC<{ x: number; y: number; s: number; t?: number; warm?: boolean; o?: number; sp?: number }> = ({ x, y, s, t = 0, warm, o = 1, sp = 6 }) => (
  <g transform={`translate(${x + t * sp} ${y}) scale(${s})`} opacity={o}>
    {[[-150, 30, 110], [-60, -20, 140], [60, -30, 150], [170, 20, 110], [0, 50, 160]].map(([cx, cy, r], k) => <circle key={k} cx={cx} cy={cy} r={r} fill={warm ? "url(#wcloudW)" : "url(#wcloud)"} />)}
    <ellipse cx={0} cy={110} rx={320} ry={40} fill={warm ? "#B07A5A" : "#3A3868"} opacity={0.5} />
  </g>
);
export const Sky: React.FC<{ t: number; v?: "n" | "r" | "g"; clouds?: number }> = ({ t, v = "n", clouds = 1 }) => (
  <g>
    <rect x={-600} y={-1200} width={2280} height={4300} fill={v === "r" ? "#12040C" : v === "g" ? "#1A1230" : "#060A22"} /><rect width={1080} height={1920} fill={v === "r" ? "url(#wskyR)" : v === "g" ? "url(#wskyG)" : "url(#wsky)"} />
    {v !== "g" ? <Stars t={t} /> : null}
    <circle cx={760} cy={420} r={420} fill={v === "r" ? "#FF5A3A" : "#6A5ACD"} opacity={0.12} filter="url(#blur14)" />
    {clouds > 0 ? <g opacity={clouds}><Cloud x={-120} y={520} s={0.9} t={t} warm={v === "g"} o={0.85} /><Cloud x={720} y={360} s={0.7} t={t} warm={v === "g"} o={0.7} sp={4} /><Cloud x={300} y={780} s={0.6} t={t} warm={v === "g"} o={0.6} sp={8} /></g> : null}
  </g>
);
export const Hills: React.FC<{ y?: number; t?: number }> = ({ y = 1500 }) => (
  <g>
    <path d={`M-100 ${y - 120} Q 200 ${y - 300} 480 ${y - 160} T 1180 ${y - 220} L 1180 1920 L -100 1920 Z`} fill="url(#whill)" opacity={0.85} />
    <path d={`M-100 ${y} Q 300 ${y - 180} 640 ${y - 60} T 1180 ${y - 40} L 1180 1920 L -100 1920 Z`} fill="url(#whill2)" />
    <path d={`M-100 ${y} Q 300 ${y - 180} 640 ${y - 60} T 1180 ${y - 40}`} stroke="#7A8AE0" strokeWidth={4} fill="none" opacity={0.6} />
  </g>
);
export const Rays: React.FC<{ x?: number; o?: number; w?: number }> = ({ x = 540, o = 1, w = 240 }) => (
  <g opacity={o}><path d={`M${x - w / 3} -50 L ${x + w / 3} -50 L ${x + w} 1500 L ${x - w} 1500 Z`} fill="url(#wray)" opacity={0.35} filter="url(#blur14)" /><path d={`M${x - w / 8} -50 L ${x + w / 8} -50 L ${x + w / 3} 1500 L ${x - w / 3} 1500 Z`} fill="url(#wray)" opacity={0.5} /></g>
);
// Personaje fijo: encapuchado azul con borde de luz. kneel 0..1, look -1..1 (mira arriba), walk, arms
export const Hood: React.FC<{ x: number; y: number; s: number; t: number; kneel?: number; look?: number; walk?: number; arms?: number; c?: string; rim?: string; face?: 1 | -1 }> = ({ x, y, s, t, kneel = 0, look = 0, walk = 0, arms = 0, c = "url(#wrobe)", rim = "#C8D8FF", face = 1 }) => {
  const h = 1 - kneel * 0.32, sw = walk ? Math.sin(t * 7) * 8 : 0, br = Math.sin(t * 1.8) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
      <ellipse cx={0} cy={4} rx={130} ry={20} fill="#000" opacity={0.45} filter="url(#blur4)" />
      <path d={`M-115 0 Q -125 ${-240 * h} -78 ${-430 * h + br} Q 0 ${-470 * h + br} 78 ${-430 * h + br} Q 125 ${-240 * h} ${115 + sw} 0 Z`} fill={c} />
      <path d={`M78 ${-430 * h + br} Q 125 ${-240 * h} ${115 + sw} 0`} stroke={rim} strokeWidth={6} fill="none" opacity={0.9} />
      <path d={`M-40 ${-420 * h} L -30 0 M 30 ${-410 * h} L 40 0`} stroke="#0E1640" strokeWidth={4} opacity={0.5} />
      {arms > 0 ? [-1, 1].map((sd) => <path key={sd} d={`M${sd * 60} ${-390 * h} Q ${sd * (110 + arms * 30)} ${(-330 - arms * 120) * h} ${sd * (90 + arms * 60)} ${(-230 - arms * 260) * h}`} stroke="#2A3F90" strokeWidth={34} fill="none" strokeLinecap="round" />) : null}
      <g transform={`translate(0 ${-470 * h + br}) rotate(${-look * 14})`}>
        <path d="M-74 40 Q -86 -70 0 -96 Q 86 -70 74 40 Q 40 20 0 24 Q -40 20 -74 40 Z" fill={c} />
        <ellipse cx={8} cy={0} rx={40} ry={46} fill="#0A1030" />
        <path d="M56 -60 Q 86 -20 74 40" stroke={rim} strokeWidth={6} fill="none" opacity={0.9} />
      </g>
    </g>
  );
};
// Figura de luz (resucitado / ángel / ser querido en el cielo)
export const Glow: React.FC<{ x: number; y: number; s: number; t: number; o?: number; arms?: number; halo?: boolean }> = ({ x, y, s, t, o = 1, arms = 0, halo }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.2) * 8}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-300} r={480} fill="url(#wglow)" opacity={0.8} />
    <path d="M-115 0 Q -140 -280 -76 -460 Q 0 -500 76 -460 Q 140 -280 115 0 Q 0 30 -115 0 Z" fill="#FFF4DC" filter="url(#blur4)" />
    {arms > 0 ? [-1, 1].map((sd) => <path key={sd} d={`M${sd * 64} -420 Q ${sd * (120 + arms * 60)} ${-350 - arms * 60} ${sd * (100 + arms * 150)} ${-240 - arms * 120}`} stroke="#FFF4DC" strokeWidth={36} fill="none" strokeLinecap="round" />) : null}
    <circle cx={0} cy={-545} r={62} fill="#FFFBF0" />
    {halo ? <ellipse cx={0} cy={-630} rx={88} ry={18} fill="none" stroke="#FFE08A" strokeWidth={8} /> : null}
  </g>
);
// aparición suave en una palabra: escala desde 0.85 + opacidad
export const pop = (t: number, at: number, d = 0.5) => io(t, at, at + d);
export const Appear: React.FC<{ t: number; at: number; x: number; y: number; children: React.ReactNode; d?: number }> = ({ t, at, x, y, children, d = 0.5 }) => {
  const p = pop(t, at, d);
  return <g opacity={p} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * p}) translate(${-x} ${-y})`}>{children}</g>;
};
export const GoldWord: React.FC<{ txt: string; y: number; p: number; size?: number }> = ({ txt, y, p, size = 150 }) => (
  <g opacity={p} transform={`translate(540 ${y}) scale(${0.9 + 0.1 * p})`}><text textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={size} fill="url(#wgold)" stroke="#3A1A08" strokeWidth={3} style={{ filter: "drop-shadow(0 0 22px rgba(255,190,90,0.75))" }}>{txt}</text></g>
);
export const Embers: React.FC<{ t: number; x?: number; y?: number; n?: number; w?: number; o?: number }> = ({ t, x = 540, y = 1400, n = 40, w = 300, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const q = (t * (0.25 + rnd(i) * 0.3) + rnd(i + 1)) % 1; return <circle key={i} cx={x + (rnd(i + 2) - 0.5) * w + Math.sin(t * 2 + i) * 20} cy={y - q * 1100} r={2 + rnd(i + 3) * 4} fill={i % 3 ? "#FFB060" : "#FFE8B0"} opacity={(1 - q) * 0.9} />; })}</g>
);
