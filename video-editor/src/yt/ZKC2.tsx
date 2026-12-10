import React from "react";
import { rnd } from "./ZKC";

// Piezas extra del kit de cine (11 dic.): mano (con N dedos), pie gigante, gigante acorazado, lanza, honda/piedra,
// onda de choque, regla de medida, sello brillante.
export const Hand: React.FC<{ x: number; y: number; s?: number; rot?: number; n?: number; curl?: number; spread?: number; fill?: string; rim?: string; flip?: boolean }> = ({ x, y, s = 1, rot = 0, n = 5, curl = 0, spread = 1, fill = "#07080B", rim = "#FFD9A0", flip }) => {
  const fingers = Array.from({ length: n }, (_, i) => {
    const u = n === 1 ? 0 : i / (n - 1);
    const a = (-38 + u * 76) * spread; const L = 190 * (0.78 + 0.22 * Math.sin(u * Math.PI)) * (1 - curl * 0.55);
    const bx = -120 + u * 240, by = -120;
    const ex = bx + Math.sin((a * Math.PI) / 180) * L, ey = by - Math.cos((a * Math.PI) / 180) * L;
    return { bx, by, ex, ey };
  });
  const thumb = { ex: -250, ey: 40 - curl * 60 };
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      {[rim, fill].map((c, k) => (
        <g key={k} transform={k === 0 ? "translate(5 -4)" : undefined}>
          <path d="M-150 -140 C -170 0 -150 130 -90 220 L 110 220 C 160 120 170 0 150 -140 Z" fill={c} />
          <path d="M-90 210 L -80 520 L 90 520 L 110 210 Z" fill={c} />
          {fingers.map((f, i) => <path key={i} d={`M${f.bx} ${f.by} L ${f.ex} ${f.ey}`} stroke={c} strokeWidth={n > 5 ? 50 : 56} strokeLinecap="round" />)}
          <path d={`M-140 20 L ${thumb.ex} ${thumb.ey}`} stroke={c} strokeWidth={60} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};
export const Foot: React.FC<{ x: number; y: number; s?: number; n?: number; fill?: string; rim?: string }> = ({ x, y, s = 1, n = 5, fill = "#07080B", rim = "#FFB070" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[rim, fill].map((c, k) => (
      <g key={k} transform={k === 0 ? "translate(0 -5)" : undefined}>
        <path d="M-120 -700 L -110 -160 C -200 -120 -330 -60 -360 0 L 260 0 C 250 -80 180 -150 110 -170 L 110 -700 Z" fill={c} />
        {Array.from({ length: n }, (_, i) => <ellipse key={i} cx={-330 + i * (560 / n) + 30} cy={-14} rx={30} ry={22} fill={c} />)}
      </g>
    ))}
  </g>
);
// gigante acorazado (Goliat): silueta con casco, escudo y lanza
export const Warrior: React.FC<{ x: number; y: number; s?: number; rim?: string; fill?: string; armUp?: number; lean?: number; spear?: boolean; glint?: number }> = ({ x, y, s = 1, rim = "#FFC070", fill = "#06060A", armUp = 0, lean = 0, spear = true, glint = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${lean}) scale(${s})`}>
    {[rim, fill].map((c, k) => (
      <g key={k} transform={k === 0 ? "translate(6 -4)" : undefined}>
        <path d="M-70 0 L -60 -330 L 60 -330 L 70 0 L 30 0 L 0 -200 L -30 0 Z" fill={c} />
        <path d="M-120 -330 L -140 -640 C -100 -700 100 -700 140 -640 L 120 -330 Z" fill={c} />
        <path d="M-150 -360 L 150 -360 L 140 -300 L -140 -300 Z" fill={c} />
        <circle cx={0} cy={-740} r={70} fill={c} />
        <path d="M-80 -760 C -80 -860 80 -860 80 -760 L 70 -700 L -70 -700 Z" fill={c} />
        <path d="M0 -860 L 0 -920" stroke={c} strokeWidth={18} />
        <ellipse cx={-170} cy={-470} rx={70} ry={160} fill={c} />
        <path d={`M120 -620 L ${200 + armUp * 40} ${-460 - armUp * 300}`} stroke={c} strokeWidth={56} strokeLinecap="round" />
        {spear && <path d={`M${200 + armUp * 40} ${-200 - armUp * 300} L ${200 + armUp * 40} ${-1100 - armUp * 300}`} stroke={c} strokeWidth={22} />}
        {spear && <path d={`M${200 + armUp * 40 - 34} ${-1100 - armUp * 300} L ${200 + armUp * 40} ${-1260 - armUp * 300} L ${200 + armUp * 40 + 34} ${-1100 - armUp * 300} Z`} fill={c} />}
      </g>
    ))}
    {glint > 0 && <g opacity={glint}><circle cx={-20} cy={-560} r={110} fill="#FFF2D0" opacity={0.5} filter="url(#cb16)" /><path d="M-20 -660 L -20 -460 M -120 -560 L 80 -560" stroke="#FFFFFF" strokeWidth={6} /></g>}
  </g>
);
export const Shock: React.FC<{ x: number; y: number; p: number; c?: string; r?: number; flat?: number }> = ({ x, y, p, c = "#FFE0B0", r = 900, flat = 0.25 }) =>
  p <= 0 || p >= 1 ? null : (
    <g opacity={1 - p}>
      <ellipse cx={x} cy={y} rx={r * p} ry={r * p * flat} stroke={c} strokeWidth={14 * (1 - p) + 2} fill="none" />
      <ellipse cx={x} cy={y} rx={r * p * 0.7} ry={r * p * 0.7 * flat} fill={c} opacity={0.18} filter="url(#cb16)" />
      {Array.from({ length: 26 }, (_, i) => { const a = rnd(i) * Math.PI; const d = r * p * (0.5 + 0.5 * rnd(i + 3)); return <circle key={i} cx={x + Math.cos(a) * d * (rnd(i + 1) > 0.5 ? 1 : -1)} cy={y - Math.sin(a) * d * 0.5 * rnd(i + 2)} r={6 + rnd(i + 4) * 20} fill="#B89C7A" opacity={0.6} filter="url(#cb4)" />; })}
    </g>
  );
// regla vertical con marcas que se encienden (0..n)
export const Ruler: React.FC<{ x: number; y: number; h: number; n: number; lit: number; c?: string; o?: number }> = ({ x, y, h, n, lit, c = "#FFD9A0", o = 1 }) => (
  <g opacity={o}>
    <path d={`M${x} ${y} L ${x} ${y - h * Math.min(1, lit / n)}`} stroke={c} strokeWidth={6} />
    {Array.from({ length: n + 1 }, (_, i) => <path key={i} d={`M${x - 30} ${y - (h * i) / n} L ${x + 30} ${y - (h * i) / n}`} stroke={c} strokeWidth={5} opacity={lit >= i ? 1 : 0.12} />)}
    <path d={`M${x} ${y} L ${x} ${y - h * Math.min(1, lit / n)}`} stroke={c} strokeWidth={22} opacity={0.25} filter="url(#cb8)" />
  </g>
);
// sello brillante (marca) con un trazo interior
export const Seal: React.FC<{ x: number; y: number; r?: number; o?: number; c?: string; glyph?: "ring" | "cross" | "eye" }> = ({ x, y, r = 40, o = 1, c = "#FF3A2A", glyph = "ring" }) =>
  o <= 0 ? null : (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r * 3} fill={c} opacity={0.3} filter="url(#cb16)" />
      <circle cx={x} cy={y} r={r} stroke={c} strokeWidth={r * 0.16} fill="none" />
      {glyph === "ring" && <circle cx={x} cy={y} r={r * 0.45} fill={c} />}
      {glyph === "cross" && <path d={`M${x} ${y - r * 0.6} L ${x} ${y + r * 0.6} M ${x - r * 0.42} ${y - r * 0.15} L ${x + r * 0.42} ${y - r * 0.15}`} stroke={c} strokeWidth={r * 0.18} strokeLinecap="round" />}
      {glyph === "eye" && <path d={`M${x - r * 0.6} ${y} Q ${x} ${y - r * 0.6} ${x + r * 0.6} ${y} Q ${x} ${y + r * 0.6} ${x - r * 0.6} ${y} Z`} fill={c} />}
    </g>
  );
// fondo de escena: degradado vertical a pantalla completa
export const Sky: React.FC<{ id: string; stops: [number, string][] }> = ({ id, stops }) => (
  <g><defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1">{stops.map(([o, c], i) => <stop key={i} offset={`${o}%`} stopColor={c} />)}</linearGradient></defs><rect x={-1200} y={-1200} width={3480} height={4400} fill={`url(#${id})`} /></g>
);
