import React from "react";
import { rnd } from "./ZKC";

// Kit de "cine" (14 dic.) — estándar 4 jinetes: cielo con textura en capas, rayos de luz, bruma, partículas en dos
// profundidades, primer plano desenfocado. Todo en coordenadas de mundo (1080×1920) para usar dentro de <Cam>.

let uid = 0;
const useId = (p: string) => React.useMemo(() => `${p}${uid++}`, []);

// cielo: degradado + dos capas de nubes con textura teñidas (c1 lejos, c2 cerca), con paralaje
export const CineSky: React.FC<{ t: number; top: string; mid: string; low: string; c1: [number, number, number]; c2: [number, number, number]; o1?: number; o2?: number; seed?: number; speed?: number }> = ({ t, top, mid, low, c1, c2, o1 = 0.8, o2 = 0.9, seed = 3, speed = 8 }) => {
  const id = useId("cs");
  return (
    <g>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={top} /><stop offset="55%" stopColor={mid} /><stop offset="100%" stopColor={low} /></linearGradient>
        <filter id={`${id}a`}><feTurbulence type="fractalNoise" baseFrequency="0.0032 0.010" numOctaves={5} seed={seed} /><feColorMatrix type="matrix" values={`0 0 0 0 ${c1[0]}  0 0 0 0 ${c1[1]}  0 0 0 0 ${c1[2]}  0 0 0 1.6 -0.62`} /></filter>
        <filter id={`${id}b`}><feTurbulence type="fractalNoise" baseFrequency="0.005 0.016" numOctaves={4} seed={seed + 9} /><feColorMatrix type="matrix" values={`0 0 0 0 ${c2[0]}  0 0 0 0 ${c2[1]}  0 0 0 0 ${c2[2]}  0 0 0 1.9 -0.78`} /></filter>
      </defs>
      <rect x={-1400} y={-1400} width={3880} height={4800} fill={`url(#${id}g)`} />
      <g transform={`translate(${(t * speed) % 400 - 200} 0)`}><rect x={-1400} y={-1400} width={3880} height={3000} filter={`url(#${id}a)`} opacity={o1} /></g>
      <g transform={`translate(${-((t * speed * 1.8) % 400) + 200} 80)`}><rect x={-1400} y={-1400} width={3880} height={2800} filter={`url(#${id}b)`} opacity={o2} /></g>
    </g>
  );
};

// rayos de luz volumétricos desde (x,y) hacia abajo/afuera
export const GodRays: React.FC<{ x: number; y: number; t: number; c?: string; o?: number; n?: number; spread?: number; dir?: number; len?: number }> = ({ x, y, t, c = "#FFF0C8", o = 1, n = 9, spread = 1.4, dir = Math.PI / 2, len = 2400 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => {
    const a = dir - spread / 2 + (i / (n - 1)) * spread + Math.sin(t * 0.3 + i) * 0.015; const w = 0.025 + rnd(i + 3) * 0.05;
    return <path key={i} d={`M${x} ${y} L ${x + Math.cos(a - w) * len} ${y + Math.sin(a - w) * len} L ${x + Math.cos(a + w) * len} ${y + Math.sin(a + w) * len} Z`} fill={c} opacity={0.05 + rnd(i) * 0.07} filter="url(#cb16)" />;
  })}</g>
);

// bruma en bandas horizontales
export const Haze: React.FC<{ t: number; y: number; c?: string; o?: number; h?: number }> = ({ t, y, c = "#C8D0E0", o = 0.35, h = 160 }) => (
  <g opacity={o}>{[0, 1, 2].map((k) => <ellipse key={k} cx={540 + Math.sin(t * 0.2 + k) * 200} cy={y + k * h * 0.6} rx={1600} ry={h * (1 - k * 0.2)} fill={c} opacity={0.5 - k * 0.12} filter="url(#cb40)" />)}</g>
);

// partículas en dos profundidades (lejos nítidas, cerca grandes y desenfocadas)
export const Motes: React.FC<{ t: number; c?: string; n?: number; rise?: number; x0?: number; x1?: number; y0?: number; y1?: number }> = ({ t, c = "#FFD8A0", n = 50, rise = 40, x0 = -200, x1 = 1280, y0 = -200, y1 = 2100 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const z = rnd(i + 31); const h = y1 - y0; const y = y1 - ((t * rise * (0.5 + z) + rnd(i + 3) * h) % h); const x = x0 + rnd(i + 7) * (x1 - x0) + Math.sin(t * 0.8 + i) * 20;
    const near = z > 0.86;
    return <circle key={i} cx={x} cy={y} r={near ? 8 + z * 10 : 1.2 + z * 2.4} fill={c} opacity={near ? 0.25 : 0.45 + 0.4 * Math.sin(t * 2 + i)} filter={near ? "url(#cb8)" : undefined} />;
  })}</g>
);

// viñeta de luz cálida/fría que "baña" una zona (luz motivada)
export const Glow: React.FC<{ x: number; y: number; r: number; c: string; o?: number }> = ({ x, y, r, c, o = 0.5 }) => (
  <g><circle cx={x} cy={y} r={r} fill={c} opacity={o * 0.35} filter="url(#cb40)" /><circle cx={x} cy={y} r={r * 0.45} fill={c} opacity={o * 0.35} filter="url(#cb40)" /></g>
);
