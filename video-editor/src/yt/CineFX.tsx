import React from "react";
import { rnd } from "./ZKC";

// Kit de "cine" (14 dic.) — estándar 4 jinetes: cielo con textura en capas, rayos de luz, bruma, partículas en dos
// profundidades, primer plano desenfocado. Todo en coordenadas de mundo (1080×1920) para usar dentro de <Cam>.

let uid = 0;
const useId = (p: string) => React.useMemo(() => `${p}${uid++}`, []);

// textura de nubes como imagen SVG estática: el navegador la rasteriza UNA vez y luego solo la mueve (mismo look, mucho más rápido)
const noiseCache = new Map<string, string>();
const noise = (seed: number, c: [number, number, number], bf: string, oct: number, k1: number, k2: number, w: number, h: number) => {
  const key = [seed, c.join(","), bf, oct, k1, k2, w, h].join("|");
  let v = noiseCache.get(key);
  if (!v) {
    v = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='-1400 -1400 ${w} ${h}'><filter id='f' filterUnits='userSpaceOnUse' x='-1400' y='-1400' width='${w}' height='${h}'><feTurbulence type='fractalNoise' baseFrequency='${bf}' numOctaves='${oct}' seed='${seed}'/><feColorMatrix type='matrix' values='0 0 0 0 ${c[0]}  0 0 0 0 ${c[1]}  0 0 0 0 ${c[2]}  0 0 0 ${k1} ${k2}'/></filter><rect x='-1400' y='-1400' width='${w}' height='${h}' filter='url(#f)'/></svg>`);
    noiseCache.set(key, v);
  }
  return v;
};
// mancha de luz suave: degradado radial (se ve como un círculo desenfocado pero cuesta casi nada al renderizar)
export const Soft: React.FC<{ cx: number; cy: number; rx: number; ry: number; c: string; o?: number }> = ({ cx, cy, rx, ry, c, o = 1 }) => {
  const id = `sf${c.replace(/[^0-9a-zA-Z]/g, "")}`;
  return <g><defs><radialGradient id={id}><stop offset="0%" stopColor={c} /><stop offset="55%" stopColor={c} stopOpacity={0.8} /><stop offset="100%" stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></g>;
};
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
      <g transform={`translate(${(t * speed) % 400 - 200} 0)`}><image href={noise(seed, c1, "0.0032 0.010", 5, 1.6, -0.62, 3880, 3000)} x={-1400} y={-1400} width={3880} height={3000} opacity={o1} preserveAspectRatio="none" /></g>
      <g transform={`translate(${-((t * speed * 1.8) % 400) + 200} 80)`}><image href={noise(seed + 9, c2, "0.005 0.016", 4, 1.9, -0.78, 3880, 2800)} x={-1400} y={-1400} width={3880} height={2800} opacity={o2} preserveAspectRatio="none" /></g>
    </g>
  );
};

// rayos de luz volumétricos desde (x,y) hacia abajo/afuera
export const GodRays: React.FC<{ x: number; y: number; t: number; c?: string; o?: number; n?: number; spread?: number; dir?: number; len?: number }> = ({ x, y, t, c = "#FFF0C8", o = 1, n = 9, spread = 1.4, dir = Math.PI / 2, len = 2400 }) => (
  <g opacity={o} filter="url(#cb16)">{Array.from({ length: n }, (_, i) => {
    const a = dir - spread / 2 + (i / (n - 1)) * spread + Math.sin(t * 0.3 + i) * 0.015; const w = 0.025 + rnd(i + 3) * 0.05;
    return <path key={i} d={`M${x} ${y} L ${x + Math.cos(a - w) * len} ${y + Math.sin(a - w) * len} L ${x + Math.cos(a + w) * len} ${y + Math.sin(a + w) * len} Z`} fill={c} opacity={0.05 + rnd(i) * 0.07} />;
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
  <g><Soft cx={x} cy={y} rx={(r) * 1.15} ry={(r) * 1.15} c={c} o={o * 0.35} /><Soft cx={x} cy={y} rx={(r * 0.45) * 1.15} ry={(r * 0.45) * 1.15} c={c} o={o * 0.35} /></g>
);

// busto de perfil con volumen: luz principal en la cara (key), lado oscuro, borde de luz (rim), cabello,
// oreja, ojo con brillo, barba opcional, hombros con pliegues de tela.
export const CineBust: React.FC<{ x: number; y: number; s?: number; key?: string; rim?: string; beard?: boolean; longHair?: boolean; skin?: string; cloth?: string; flip?: boolean; glow?: string; tilt?: number }> = ({ x, y, s = 1, key = "#FFB070", rim = "#DDE8FF", beard, longHair, skin = "#3A2418", cloth = "#14121A", flip, glow, tilt = 0 }) => {
  const id = useId("bu");
  const head = "M-110 -60 C -120 -220 -40 -300 40 -290 C 110 -280 140 -220 138 -150 L 150 -110 L 178 -52 L 150 -40 L 160 -12 L 146 0 L 152 20 C 150 50 120 70 90 80 L 40 100 C -40 110 -100 60 -110 -60 Z";
  const face = "M40 -290 C 110 -280 140 -220 138 -150 L 150 -110 L 178 -52 L 150 -40 L 160 -12 L 146 0 L 152 20 C 150 50 120 70 90 80";
  const sh = "M-60 80 C -60 130 -70 150 -90 170 C -200 200 -300 260 -320 420 L 320 420 C 300 260 200 200 90 170 C 70 150 60 130 60 80 Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${tilt})`}>
      <defs>
        <linearGradient id={`${id}h`} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#05050A" /><stop offset="55%" stopColor="#0C0A0E" /><stop offset="82%" stopColor={skin} /><stop offset="100%" stopColor={key} /></linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#040406" /><stop offset="70%" stopColor={cloth} /><stop offset="100%" stopColor="#2A2230" /></linearGradient>
      </defs>
      {glow && <Soft cx={40} cy={-100} rx={(300) * 1.15} ry={(340) * 1.15} c={glow} o={0.35} />}
      <path d={sh} fill={`url(#${id}c)`} />
      {[-200, -110, 120, 210].map((fx, i) => <path key={i} d={`M${fx * 0.5} 190 C ${fx * 0.7} 260 ${fx * 0.85} 340 ${fx} 420`} stroke="#000" strokeWidth={10} opacity={0.45} fill="none" />)}
      <path d="M90 170 C 200 200 300 260 320 420" stroke={rim} strokeWidth={4} fill="none" opacity={0.7} />
      {longHair && <path d="M-60 -270 C -170 -230 -190 -60 -150 120 C -120 200 -80 200 -40 160 C -80 40 -90 -80 -40 -180 Z" fill="#07060A" />}
      <path d={head} fill={`url(#${id}h)`} />
      <path d="M-110 -60 C -120 -220 -40 -300 40 -290 C 70 -286 96 -272 112 -250 C 60 -270 0 -262 -40 -230 C -70 -200 -80 -140 -70 -80 Z" fill="#07060A" />
      <path d="M-20 -110 C -40 -130 -40 -70 -16 -60 C 0 -70 0 -100 -20 -110 Z" fill="#120C0C" stroke={key} strokeWidth={2} strokeOpacity={0.4} />
      <ellipse cx={104} cy={-140} rx={9} ry={5} fill="#0A0606" /><circle cx={107} cy={-142} r={2.4} fill="#FFFFFF" opacity={0.9} />
      <path d="M86 -170 C 100 -176 116 -174 126 -166" stroke="#0A0606" strokeWidth={6} fill="none" />
      {beard && <path d="M150 20 C 150 60 120 90 80 110 C 30 125 -10 110 -30 80 C 10 90 60 80 90 50 C 110 30 130 20 150 20 Z" fill="#0A0808" />}
      <path d={face} stroke={rim} strokeWidth={5} fill="none" opacity={0.95} />
      <path d={face} stroke={rim} strokeWidth={18} fill="none" opacity={0.15} filter="url(#cb8)" />
    </g>
  );
};
