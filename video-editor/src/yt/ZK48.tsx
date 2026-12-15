import React from "react";
import d from "../../public/zk48/voz.json";
import { makeFilm, World, Cam, Person, POSE, Bust, Smoke, Fire, Altar, Embers, io, io3, rnd, flashAt, mix } from "./ZKC";
import { Hand } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Glow, Soft } from "./CineFX";

// ZK48 · El serafín (Is 6:1-7). Sin música. 3 primeros segundos imposibles de saltar + corte cada ~2 s.
// Paleta: negro + fuego (oro → naranja → brasa) + blanco incandescente del trono. Isaías en azul frío (humano) → se calienta al ser limpiado.
const FIX: Record<string, string> = { "Serafín,": "serafín,", "Serafín": "serafín", "El": "El", "Tu": "tu" };
const W = (d as { w: string; s: number; e: number }[]).map((x, i, a) => ({ ...x, w: (i > 0 && x.w === "El" && a[i - 1].w === "significa") ? "el" : (FIX[x.w] ?? x.w) }));
const FIRE = "#FF7A1A", GOLD = "#FFC860", HOT = "#FFF4DC", COLD = "#8FB4E8", EMB = "#C8300A";

// pluma de fuego: forma de hoja con raquis; color por gradiente srF
const Feather: React.FC<{ L: number; w: number; a: number; t: number; k: number }> = ({ L, w, a, t, k }) => (
  <g transform={`rotate(${a + Math.sin(t * 3 + k) * 1.4})`}>
    <path d={`M0 0 Q ${L * 0.5} ${-w} ${L} 0 Q ${L * 0.5} ${w} 0 0 Z`} fill="url(#srF)" stroke={HOT} strokeWidth={1.4} strokeOpacity={0.55} />
    <path d={`M2 0 L ${L * 0.94} 0`} stroke="#FFE6B0" strokeWidth={1.6} opacity={0.7} />
    <Soft cx={L * 0.98} cy={0} rx={w * 1.5} ry={w * 1.5} c={GOLD} o={0.4 + 0.25 * Math.sin(t * 8 + k)} />
  </g>
);
// abanico de plumas que nace en (x,y), apunta a "dir" (grados, 0 = derecha) y se abre "open"
const Fan: React.FC<{ x: number; y: number; dir: number; spread: number; n: number; L: number; t: number; open?: number; flip?: boolean }> = ({ x, y, dir, spread, n, L, t, open = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    {[0, 1, 2].map((r) => Array.from({ length: n - r * 2 }, (_, i) => {
      const m = n - r * 2, u = m > 1 ? i / (m - 1) : 0.5;
      const len = L * (r === 0 ? 0.75 + 0.25 * Math.sin(u * Math.PI) : r === 1 ? 0.55 : 0.36) * (0.5 + 0.5 * open);
      return <Feather key={`${r}-${i}`} L={len} w={(r === 0 ? 30 : 24) * (L / 520)} a={dir + (u - 0.5) * spread * (0.25 + 0.75 * open)} t={t} k={i + r * 9} />;
    }))}
  </g>
);
// el serafín: cuerpo de llama, seis alas. face/feet = cuánto cubren (0..1), fly = apertura de las alas de vuelo
const Seraph: React.FC<{ x: number; y: number; s?: number; t: number; face?: number; feet?: number; fly?: number; o?: number; heat?: number }> = ({ x, y, s = 1, t, face = 1, feet = 1, fly = 1, o = 1, heat = 1 }) => {
  const flap = Math.sin(t * 2.2) * 7 * fly;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <defs>
        <linearGradient id="srF" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFF6DE" /><stop offset="35%" stopColor="#FFC24A" /><stop offset="75%" stopColor="#FF6A14" /><stop offset="100%" stopColor="#B0200A" /></linearGradient>
        <linearGradient id="srB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFC24A" /><stop offset="45%" stopColor="#E8500E" /><stop offset="100%" stopColor="#3A0802" /></linearGradient>
        <linearGradient id="srC" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#000" stopOpacity={0.55} /><stop offset="45%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#FFE0A0" stopOpacity={0.25} /></linearGradient>
      </defs>
      <Soft cx={0} cy={-520} rx={(900) * 1.15} ry={(900) * 1.15} c={FIRE} o={0.13 * heat} />
      <ellipse cx={0} cy={-560} rx={420} ry={560} fill="url(#cFire)" opacity={0.32 * heat} />
      {/* alas de vuelo (las grandes, atrás) */}
      <Fan x={90} y={-640} dir={-40 - flap} spread={110} n={15} L={640} t={t} open={fly} />
      <Fan x={-90} y={-640} dir={-40 - flap} spread={110} n={15} L={640} t={t} open={fly} flip />
      {/* cuerpo de llama */}
      <path d="M-150 -700 C -190 -660 -175 -560 -130 -470 C -110 -420 -120 -380 -140 -330 C -190 -200 -240 -90 -280 0 L 280 0 C 240 -90 190 -200 140 -330 C 120 -380 110 -420 130 -470 C 175 -560 190 -660 150 -700 C 100 -730 -100 -730 -150 -700 Z" fill="url(#srB)" />
      <path d="M-150 -700 C -190 -660 -175 -560 -130 -470 C -110 -420 -120 -380 -140 -330 C -190 -200 -240 -90 -280 0 L 280 0 C 240 -90 190 -200 140 -330 C 120 -380 110 -420 130 -470 C 175 -560 190 -660 150 -700 C 100 -730 -100 -730 -150 -700 Z" fill="url(#srC)" />
      {Array.from({ length: 7 }, (_, i) => { const fx = -150 + i * 50, sw = Math.sin(t * 2.5 + i) * 18; return <path key={`f${i}`} d={`M${fx * 0.4} -440 C ${fx * 0.5 + sw} -300 ${fx * 0.8 - sw} -150 ${fx} 0`} stroke="#7A1806" strokeWidth={10} opacity={0.45} fill="none" />; })}
      {Array.from({ length: 9 }, (_, i) => { const xx = -200 + i * 50, h = 120 + 70 * Math.sin(t * 7 + i * 1.7); return <path key={i} d={`M${xx - 30} -40 Q ${xx + Math.sin(t * 5 + i) * 20} ${-40 - h} ${xx + 30} -40 Z`} fill="#FFD070" opacity={0.55} />; })}
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 150} -700 C ${sd * 190} -660 ${sd * 175} -560 ${sd * 130} -470 C ${sd * 110} -420 ${sd * 120} -380 ${sd * 140} -330 C ${sd * 190} -200 ${sd * 240} -90 ${sd * 280} 0`} stroke={sd > 0 ? HOT : GOLD} strokeWidth={sd > 0 ? 6 : 3} fill="none" opacity={0.85} />)}
      {/* cabeza: luz pura */}
      <circle cx={0} cy={-800} r={92} fill={HOT} />
      <Soft cx={0} cy={-800} rx={(170) * 1.15} ry={(170) * 1.15} c={HOT} o={0.3} />
      {/* alas que cubren los pies (abajo, se cruzan) */}
      <Fan x={160} y={-340} dir={115 - 25 * (1 - feet)} spread={60} n={11} L={420} t={t} open={0.6 + 0.4 * feet} />
      <Fan x={-160} y={-340} dir={115 - 25 * (1 - feet)} spread={60} n={11} L={420} t={t} open={0.6 + 0.4 * feet} flip />
      {/* alas que cubren el rostro (arriba, se cierran delante de la cara) */}
      <g opacity={0.25 + 0.75 * face}><Fan x={170} y={-760} dir={-150 + 60 * (1 - face)} spread={55} n={11} L={300} t={t} open={face} />
        <Fan x={-170} y={-760} dir={-150 + 60 * (1 - face)} spread={55} n={11} L={300} t={t} open={face} flip /></g>
    </g>
  );
};
// Isaías: hombre con manto (persona articulada) o busto barbado
const Isaiah: React.FC<{ x: number; y: number; s?: number; p?: typeof POSE.stand; rim?: string; flip?: boolean }> = ({ x, y, s = 1, p = POSE.stand, rim = COLD, flip }) => <Person x={x} y={y} s={s} p={p} rim={rim} side={1} robe hood flip={flip} />;
// templo: columnas colosales, puertas de bronce y escalinata
const Temple: React.FC<{ t: number; shake?: number; doors?: number; c?: string }> = ({ t, shake = 0, doors = 1, c = GOLD }) => {
  const sx = Math.sin(t * 60) * 10 * shake;
  return (
    <g transform={`translate(${sx} 0)`}>
      {[-520, -260, 1340, 1600].map((x, i) => <g key={i}><rect x={x - 90} y={-600} width={180} height={2500} fill="#0C0806" /><rect x={x + (x < 540 ? 70 : -90)} y={-600} width={20} height={2500} fill={c} opacity={0.35} /><rect x={x - 130} y={1720} width={260} height={60} fill="#140C08" /></g>)}
      <g opacity={doors}>
        {[-1, 1].map((sd) => <g key={sd} transform={`translate(${540 + sd * 170} 1000) rotate(${Math.sin(t * 45 + sd) * 1.5 * shake})`}>
          <rect x={-165} y={-640} width={330} height={1000} fill="#2A1A0E" stroke="#7A5A2A" strokeWidth={10} />
          {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-110 + (i % 3) * 110} cy={-540 + Math.floor(i / 3) * 230} r={16} fill="#8A6A30" />)}
          <path d={`M${sd * -165} -640 L ${sd * -165} 360`} stroke={c} strokeWidth={6} opacity={0.6} />
        </g>)}
      </g>
      {[0, 1, 2, 3].map((k) => <rect key={k} x={-800 + k * 60} y={1360 + k * 70} width={2680 - k * 120} height={70} fill={k % 2 ? "#120A06" : "#0E0806"} stroke={c} strokeOpacity={0.25} strokeWidth={2} />)}
    </g>
  );
};
// trono: luz insoportable + el borde del manto que llena el templo
const Throne: React.FC<{ x: number; y: number; t: number; s?: number; o?: number }> = ({ x, y, t, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <GodRays x={0} y={0} t={t} dir={Math.PI / 2} spread={Math.PI * 2} n={18} c="#FFF0C8" len={2600} />
    <circle r={1100} fill="url(#cLight)" opacity={0.9} />
    {Array.from({ length: 7 }, (_, i) => { const a = -0.9 + i * 0.3; return <path key={i} d={`M0 120 C ${Math.sin(a) * 300} 500 ${Math.sin(a) * 900} 900 ${Math.sin(a) * 1500} ${1500 + Math.sin(t * 0.8 + i) * 30}`} stroke="#FFE8B8" strokeWidth={120 - i * 8} fill="none" opacity={0.16} />; })}
    <circle r={260} fill={HOT} /><Soft cx={0} cy={0} rx={(520) * 1.15} ry={(520) * 1.15} c={HOT} o={0.5} />
  </g>
);
const Coal: React.FC<{ x: number; y: number; s?: number; t: number; o?: number }> = ({ x, y, s = 1, t, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={180} fill="url(#cFire)" opacity={0.75 + 0.15 * Math.sin(t * 7)} />
    <path d="M-62 -10 L -40 -52 L 12 -60 L 58 -30 L 64 18 L 30 54 L -30 50 L -66 22 Z" fill="#2A0A04" />
    <path d="M-50 0 L -10 -20 L 20 -50 M-10 -20 L 10 20 L 50 10 M10 20 L -20 44" stroke="#FFB040" strokeWidth={7} fill="none" opacity={0.7 + 0.3 * Math.sin(t * 9)} />
    <path d="M-62 -10 L -40 -52 L 12 -60 L 58 -30" stroke="#FFE0A0" strokeWidth={4} fill="none" />
    <circle r={70} fill="#FF8A2A" opacity={0.35} filter="url(#cb8)" />
  </g>
);
const Tongs: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0 L -40 -560 M0 0 L 40 -560" stroke="#3A3434" strokeWidth={18} strokeLinecap="round" fill="none" />
    <path d="M0 0 L -40 -560" stroke={GOLD} strokeWidth={4} opacity={0.7} />
    <path d="M-30 -20 C -70 30 -70 70 -40 90 M30 -20 C 70 30 70 70 40 90" stroke="#3A3434" strokeWidth={16} fill="none" strokeLinecap="round" />
  </g>
);
const Dark: React.FC = () => <rect x={-2000} y={-2000} width={5080} height={5920} fill="#030203" />;

const worlds: World[] = [
  // 1 · 0–1.8 · NEGRO TOTAL → seis alas de fuego se abren de golpe; dos tapan un rostro de luz. Contrapicado.
  { at: 0, draw: (lt, t) => { const op = io3(t, 0.05, 0.7); return (<g>
    <Cam t={t} k={[[0, 540, 820, 1.25], [1.8, 540, 760, 1.05]]}>
      <Dark />
      <Glow x={540} y={500} r={1100 * op} c={FIRE} o={0.6 * op} />
      <Embers t={t} n={70} c="#FFB060" />
      <Seraph x={540} y={1500} s={1.15} t={t} fly={op} feet={1} face={0.4 + 0.6 * op} heat={op} />
      <Motes t={t} c="#FFD08A" n={40} rise={120} />
    </Cam>
    <rect width={1080} height={1920} fill="#FFE8C0" opacity={flashAt(t, 0.12, 0.4) * 0.8} />
  </g>); } },
  // 2 · 1.8–3.6 · DE ESPALDAS: el serafín frente a una luz insoportable; se cubre aún más.
  { at: 1.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[1.8, 540, 900, 0.75], [3.6, 540, 860, 0.9]]}>
      <Dark />
      <Throne x={540} y={250} t={t} s={0.9} />
      <Haze t={t} y={1300} c="#8A4A20" o={0.5} />
      <g transform="translate(1080 0) scale(-1 1)"><Seraph x={540} y={1750} s={0.8} t={t} face={1} feet={1} fly={0.85} heat={0.6} /></g>
      <rect x={-500} y={1700} width={2100} height={900} fill="#050303" />
    </Cam>
  </g>) },
  // 3 · 3.6–5.5 · "se llama serafín": MACRO de plumas ardiendo, chispas que suben.
  { at: 3.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[3.6, 540, 960, 2.4, -8], [5.5, 620, 900, 2.0, -4]]}>
      <Dark />
      <Glow x={540} y={960} r={800} c={FIRE} o={0.5} />
      <Fan x={200} y={1300} dir={-35} spread={90} n={13} L={900} t={t} />
      <Embers t={t} n={90} c="#FFC070" />
    </Cam>
  </g>) },
  // 4 · 5.5–7.2 · "su nombre significa": cuerpo de llama de cuerpo entero, la llama crece.
  { at: 5.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[5.5, 400, 1250, 1.35, -7], [7.2, 600, 1000, 1.0, 3]]}>
      <Dark />
      <Glow x={540} y={900} r={1000} c={FIRE} o={0.45} />
      <Seraph x={540} y={1650} s={0.95} t={t} face={1} feet={1} fly={0.6 + 0.4 * io(t, 5.5, 7.2)} heat={0.7 + 0.3 * io(t, 5.5, 7.2)} />
      <Embers t={t} n={60} />
    </Cam>
  </g>) },
  // 5 · 7.2–8.7 · "el que arde": estallido de fuego que llena la pantalla.
  { at: 7.2, draw: (lt, t) => { const b = io3(t, 7.35, 8.0); return (<g>
    <Cam t={t} k={[[7.2, 540, 960, 1.0], [8.7, 540, 960, 1.25]]}>
      <Dark />
      <circle cx={540} cy={1000} r={200 + 1400 * b} fill="url(#cFire)" opacity={0.95} />
      {Array.from({ length: 16 }, (_, i) => <Fire key={i} x={540 + Math.cos(i * 0.4) * (200 + 500 * b)} y={1400 - (i % 4) * 60} s={1.2 + b * 1.5} t={t + i} />)}
      <Embers t={t} n={120} c="#FFD080" />
    </Cam>
    <rect width={1080} height={1920} fill="#FFF0D0" opacity={flashAt(t, 7.4, 0.45) * 0.7} />
  </g>); } },
  // 6 · 8.7–10.7 · PLANO GENERAL: Isaías pequeño en el templo, de espaldas, ante la luz.
  { at: 8.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[8.7, 540, 1250, 0.55], [10.7, 540, 1250, 0.65]]}>
      <Dark />
      <Throne x={540} y={500} t={t} s={0.8} />
      <Temple t={t} doors={0} />
      <Haze t={t} y={1500} c="#6A3A1A" o={0.5} />
      <Isaiah x={540} y={1760} s={0.8} p={POSE.back} rim={GOLD} />
    </Cam>
  </g>) },
  // 7 · 10.7–12.3 · "tenía seis alas": de frente, las alas se abren par por par (10.9 / 11.3 / 11.8).
  { at: 10.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[10.7, 540, 1050, 0.8, -5], [12.3, 540, 1000, 0.95, 4]]}>
      <Dark />
      <Glow x={540} y={800} r={1000} c={FIRE} o={0.4} />
      <Seraph x={540} y={1640} s={0.9} t={t} face={io3(t, 10.8, 11.2)} feet={io3(t, 11.2, 11.6)} fly={io3(t, 11.6, 12.1)} heat={0.85} />
      <Embers t={t} n={50} />
    </Cam>
  </g>) },
  // 8 · 12.3–14.3 · "con dos se cubría el rostro": PRIMER PLANO, las alas se cierran sobre la luz de la cara.
  { at: 12.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[12.3, 540, 820, 2.0], [14.3, 540, 800, 2.4]]}>
      <Dark />
      <Glow x={540} y={760} r={600} c={FIRE} o={0.3} />
      <Seraph x={540} y={1600} s={1} t={t} face={io(t, 12.6, 13.6)} feet={1} fly={1} />
    </Cam>
  </g>) },
  // 9 · 14.3–16.0 · "con dos los pies": PICADO bajo, las alas se cruzan sobre los pies, humo en el suelo.
  { at: 14.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[14.3, 540, 1450, 1.9], [16.0, 540, 1500, 2.2]]}>
      <Dark />
      <Glow x={540} y={1500} r={600} c={FIRE} o={0.5} />
      <Seraph x={540} y={1650} s={1} t={t} face={1} feet={io(t, 14.4, 15.3)} fly={1} />
      <Haze t={t} y={1640} c="#7A3A1A" o={0.7} />
    </Cam>
  </g>) },
  // 10 · 16.0–18.1 · "y con dos volaba": travelling lateral, aleteo potente, humo que pasa delante.
  { at: 16.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[16.0, 380, 1050, 0.7, -3], [18.1, 700, 950, 0.8, 3]]}>
      <CineSky t={t} top="#0A0402" mid="#2A0E06" low="#5A1E08" c1={[0.35, 0.15, 0.06]} c2={[0.7, 0.35, 0.12]} seed={61} speed={40} />
      <Seraph x={540} y={1500 - Math.sin(t * 2.2) * 40} s={0.8} t={t * 1.6} face={1} feet={1} fly={1} />
      <Smoke x={-200} y={1900} t={t} dir={1} c="#3A2018" o={0.7} />
      <Embers t={t} n={60} />
    </Cam>
  </g>) },
  // 11 · 18.1–19.8 · "¿por qué un ser de fuego…": MUY CERCA de las alas cerradas sobre el rostro, parpadeo de luz.
  { at: 18.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[18.1, 540, 780, 3.0], [19.8, 540, 790, 3.4]]}>
      <Dark />
      <Seraph x={540} y={1600} s={1} t={t} face={1} feet={1} fly={1} heat={0.7 + 0.3 * Math.sin(t * 13)} />
    </Cam>
  </g>) },
  // 12 · 19.8–21.5 · "…se taparía la cara?": empuje lento hacia la rendija de luz entre las plumas.
  { at: 19.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[19.8, 540, 800, 3.6], [21.5, 540, 800, 5.5]]}>
      <Dark />
      <Seraph x={540} y={1600} s={1} t={t} face={0.92} feet={1} fly={1} />
      <rect x={520} y={700} width={40} height={200} fill={HOT} opacity={0.4} filter="url(#cb16)" />
    </Cam>
  </g>) },
  // 13 · 21.5–24.4 · "delante del trono de Dios": CONTRAPICADO, el trono de luz enorme, serafines pequeños alrededor.
  { at: 21.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[21.5, 540, 1300, 0.55], [24.4, 540, 900, 0.62]]}>
      <Dark />
      <Throne x={540} y={500} t={t} s={1.1} />
      {[[-150, 900, 0.32], [1230, 900, 0.32], [60, 1250, 0.24], [1020, 1250, 0.24]].map(([x, y, s], i) => <Seraph key={i} x={x} y={y} s={s} t={t + i} face={1} feet={1} fly={1} heat={0.7} />)}
      <Haze t={t} y={1600} c="#8A5A2A" o={0.5} />
      <rect x={-900} y={1700} width={2900} height={900} fill="#080404" />
    </Cam>
  </g>) },
  // 14 · 24.4–26.7 · "ni siquiera él podía mirarlo": el serafín inclina la cabeza; la luz le quema los bordes.
  { at: 24.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[24.4, 540, 1000, 1.2], [26.7, 540, 1050, 1.35, 4]]}>
      <Dark />
      <Throne x={1250} y={300} t={t} s={0.7} />
      <g transform={`rotate(${-10 * io(t, 24.5, 25.5)} 540 1600)`}><Seraph x={540} y={1700} s={0.95} t={t} face={1} feet={1} fly={0.7} heat={0.8} /></g>
    </Cam>
  </g>) },
  // 15 · 26.7–28.3 · "y gritaba ¡santo!": onda de sonido que sale del serafín (anillos de luz).
  { at: 26.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[26.7, 380, 1350, 0.95, -9], [28.3, 440, 1250, 1.05, -5]]}>
      <Dark />
      <Glow x={540} y={800} r={900} c={FIRE} o={0.4} />
      {[27.2, 27.5, 27.8].map((at, i) => { const p = io3(t, at, at + 0.9); return <ellipse key={i} cx={540} cy={760} rx={100 + 1400 * p} ry={60 + 900 * p} fill="none" stroke={HOT} strokeWidth={30 * (1 - p)} opacity={1 - p} />; })}
      <Seraph x={540} y={1600} s={0.85} t={t} face={1} feet={1} fly={1} />
    </Cam>
  </g>) },
  // 16 · 28.3–29.3 · "¡santo!": otro serafín al otro lado responde (contraplano).
  { at: 28.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[28.3, 600, 1000, 1.0], [29.3, 560, 980, 1.1]]}>
      <Dark />
      <Throne x={-300} y={400} t={t} s={0.6} />
      {[28.4, 28.7].map((at, i) => { const p = io3(t, at, at + 0.8); return <ellipse key={i} cx={700} cy={720} rx={100 + 1300 * p} ry={60 + 800 * p} fill="none" stroke={GOLD} strokeWidth={26 * (1 - p)} opacity={1 - p} />; })}
      <g transform="translate(1340 0) scale(-1 1)"><Seraph x={640} y={1650} s={0.9} t={t + 3} face={1} feet={1} fly={1} /></g>
    </Cam>
  </g>) },
  // 17 · 29.3–30.6 · "¡santo!": todo el templo, decenas de serafines, la onda recorre todo.
  { at: 29.3, draw: (lt, t) => { const p = io3(t, 29.35, 30.5); return (<g>
    <Cam t={t} k={[[29.3, 540, 960, 0.5], [30.6, 540, 960, 0.45]]}>
      <Dark />
      <Throne x={540} y={300} t={t} s={1} />
      {Array.from({ length: 14 }, (_, i) => <Seraph key={i} x={-500 + (i % 7) * 350} y={1300 + Math.floor(i / 7) * 600} s={0.28 + Math.floor(i / 7) * 0.1} t={t + i} face={1} feet={1} fly={1} heat={0.6} />)}
      <circle cx={540} cy={960} r={200 + 2400 * p} fill="none" stroke={HOT} strokeWidth={60 * (1 - p)} opacity={1 - p} />
    </Cam>
  </g>); } },
  // 18 · 30.6–32.3 · "su voz era tan fuerte": las puertas de bronce del templo, CONTRAPICADO, polvo cayendo.
  { at: 30.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[30.6, 540, 900, 0.8], [32.3, 540, 960, 0.9]]}>
      <Dark />
      <Glow x={540} y={500} r={900} c={GOLD} o={0.35} />
      <Temple t={t} shake={0.3} />
      <Motes t={t} c="#C8A880" n={60} rise={-60} />
    </Cam>
  </g>) },
  // 19 · 32.3–33.8 · "las puertas del templo temblaron": GOLPE, las puertas vibran, el polvo cae a chorros.
  { at: 32.3, draw: (lt, t) => { const sh = Math.max(io(t, 32.9, 33.2), 1 - io(t, 33.3, 33.8)); return (<g>
    <Cam t={t} k={[[32.3, 540, 1000, 1.1], [33.8, 540, 1000, 1.25]]}>
      <Dark />
      <Glow x={540} y={600} r={900} c={GOLD} o={0.4} />
      <Temple t={t} shake={sh * 1.5} />
      <Motes t={t} c="#C8A880" n={140} rise={-260} />
    </Cam>
  </g>); } },
  // 20 · 33.8–36.2 · "y todo se llenó de humo": el humo inunda el templo; solo queda la luz del trono.
  { at: 33.8, draw: (lt, t) => { const sm = io(t, 33.9, 35.6); return (<g>
    <Cam t={t} k={[[33.8, 540, 1100, 0.7], [36.2, 540, 1000, 0.8]]}>
      <Dark />
      <Throne x={540} y={500} t={t} s={0.7} o={1 - sm * 0.5} />
      <Temple t={t} doors={0} />
      {Array.from({ length: 6 }, (_, i) => <Smoke key={i} x={-100 + i * 260} y={1900} t={t + i * 2} dir={i % 2 ? 1 : -1} c="#6A5A52" o={0.3 + 0.5 * sm} />)}
      <Haze t={t} y={1400 - sm * 900} c="#4A3A34" o={0.4 + 0.5 * sm} h={600} />
    </Cam>
  </g>); } },
  // 21 · 36.2–38.2 · "Isaías cayó al suelo": PICADO, el hombre cae de rodillas entre el humo.
  { at: 36.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[36.2, 540, 1200, 1.0], [38.2, 540, 1300, 1.2]]}>
      <rect x={-2000} y={-2000} width={5080} height={5920} fill="#0A0806" />
      <Glow x={540} y={700} r={800} c={GOLD} o={0.35} />
      <Haze t={t} y={1500} c="#4A3A34" o={0.7} h={400} />
      <Isaiah x={540} y={1650} s={1.7} p={mix(POSE.stand, POSE.kneel, io3(t, 36.5, 37.3))} rim={GOLD} />
    </Cam>
  </g>) },
  // 22 · 38.2–39.9 · "¡Ay de mí!": PRIMER PLANO del rostro de Isaías, luz dura desde arriba.
  { at: 38.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[38.2, 540, 1000, 1.1], [39.9, 540, 980, 1.25]]}>
      <rect x={-2000} y={-2000} width={5080} height={5920} fill="#060404" />
      <GodRays x={900} y={-200} t={t} dir={Math.PI * 0.62} spread={0.6} n={6} c="#FFE0A0" o={0.5} />
      <Bust x={480} y={1200} s={1.5} rim={GOLD} beard hair eye={1} tilt={-6} />
      <Haze t={t} y={1700} c="#3A2A24" o={0.6} />
    </Cam>
  </g>) },
  // 23 · 39.9–41.9 · "labios impuros": MACRO de la boca en sombra, la luz no la alcanza.
  { at: 39.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[39.9, 650, 1000, 2.4], [41.9, 650, 1000, 2.7]]}>
      <rect x={-2000} y={-2000} width={5080} height={5920} fill="#040303" />
      <Bust x={480} y={1200} s={1.5} rim="#7A5A3A" beard hair eye={0.5} tilt={-6} />
    </Cam>
  </g>) },
  // 24 · 41.9–44.5 · "el serafín voló hacia él": el serafín se lanza a cámara, las alas barren la pantalla.
  { at: 41.9, draw: (lt, t) => { const p = io(t, 41.9, 44.5); return (<g>
    <Cam t={t} k={[[41.9, 540, 960, 0.5, 8], [44.5, 540, 860, 1.6, -4]]}>
      <CineSky t={t} top="#0A0402" mid="#2A0E06" low="#4A1606" c1={[0.35, 0.15, 0.06]} c2={[0.7, 0.35, 0.12]} seed={62} speed={60} />
      <Seraph x={540} y={1500} s={0.6 + p * 0.5} t={t * 1.8} face={1} feet={1} fly={1} />
      <Embers t={t} n={80} />
    </Cam>
  </g>); } },
  // 25 · 44.5–46.9 · "con un carbón encendido en la mano": MACRO del carbón vivo, calor, chispas.
  { at: 44.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[44.5, 540, 960, 1.6], [46.9, 540, 940, 1.9]]}>
      <Dark />
      <Glow x={540} y={960} r={700} c={FIRE} o={0.5} />
      <Coal x={540} y={900} s={1.6} t={t} />
      <Hand x={540} y={1200} s={1.6} curl={0.6} fill="#1A0A04" rim="#FFB060" />
      <Motes t={t} c="#FFC070" n={50} rise={160} />
    </Cam>
  </g>) },
  // 26 · 46.9–48.1 · "lo había sacado del altar": el altar de piedra con brasas.
  { at: 46.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[46.9, 540, 1150, 1.2], [48.1, 540, 1100, 1.35]]}>
      <Dark />
      <Glow x={540} y={1000} r={800} c={FIRE} o={0.45} />
      <Altar x={540} y={1400} s={2.2} rim="#FF9A40" />
      {[-140, -40, 60, 160].map((dx, i) => <Fire key={i} x={540 + dx} y={1040} s={0.8} t={t + i} />)}
      <Embers t={t} n={70} y0={1100} />
    </Cam>
  </g>) },
  // 27 · 48.1–49.9 · "con unas tenazas": DETALLE, las tenazas atrapan el carbón y lo levantan.
  { at: 48.1, draw: (lt, t) => { const up = io3(t, 48.6, 49.6); return (<g>
    <Cam t={t} k={[[48.1, 540, 1000, 1.5], [49.9, 540, 900, 1.6]]}>
      <Dark />
      <Glow x={540} y={1100} r={700} c={FIRE} o={0.4} />
      <Coal x={540} y={1180 - up * 380} s={0.9} t={t} />
      <Tongs x={540} y={1110 - up * 380} s={1.2} rot={180} />
      <Embers t={t} n={50} y0={1300} />
    </Cam>
  </g>); } },
  // 28 · 49.9–51.3 · "y le tocó la boca": PERFIL, el carbón toca los labios: destello y golpe.
  { at: 49.9, draw: (lt, t) => { const c = io3(t, 49.9, 50.2); return (<g>
    <Cam t={t} k={[[49.9, 640, 1000, 1.8], [51.3, 640, 1000, 2.0]]}>
      <rect x={-2000} y={-2000} width={5080} height={5920} fill="#050303" />
      <Bust x={480} y={1200} s={1.5} rim={FIRE} beard hair eye={1} tilt={-4} />
      <Coal x={760 + (1 - c) * 300} y={1050 + (1 - c) * -120} s={0.55} t={t} />
    </Cam>
    <rect width={1080} height={1920} fill="#FFF0D0" opacity={flashAt(t, 50.1, 0.5) * 0.85} />
  </g>); } },
  // 29 · 51.3–53.0 · "pero no lo quemó": silencio; la brasa se vuelve luz blanca y suave sobre el rostro.
  { at: 51.3, draw: (lt, t) => { const g = io(t, 51.5, 52.8); return (<g>
    <Cam t={t} k={[[51.3, 600, 1000, 1.6], [53.0, 580, 1000, 1.45]]}>
      <rect x={-2000} y={-2000} width={5080} height={5920} fill="#060505" />
      <Glow x={720} y={1000} r={500 + 400 * g} c={HOT} o={0.3 + 0.3 * g} />
      <Bust x={480} y={1200} s={1.5} rim={g > 0.5 ? HOT : FIRE} beard hair eye={1} tilt={-4 + g * 6} glow={g > 0.3 ? HOT : undefined} />
    </Cam>
  </g>); } },
  // 30 · 53.0–55.8 · "tu culpa es quitada": manchas de ceniza se desprenden del hombre y suben convertidas en luz.
  { at: 53.0, draw: (lt, t) => { const p = io(t, 53.4, 55.6); return (<g>
    <Cam t={t} k={[[53.0, 540, 1100, 0.9], [55.8, 540, 1000, 1.0]]}>
      <CineSky t={t} top="#0A0806" mid="#2A1A0E" low="#4A2A10" c1={[0.3, 0.22, 0.12]} c2={[0.6, 0.45, 0.25]} seed={63} />
      <Glow x={540} y={700} r={900} c={GOLD} o={0.3 + 0.3 * p} />
      <Isaiah x={540} y={1700} s={1.5} p={{ ...POSE.kneel, hd: 10 - 25 * p }} rim={p > 0.5 ? GOLD : COLD} />
      {Array.from({ length: 60 }, (_, i) => { const life = cl01(p * 1.3 - rnd(i) * 0.3); const x = 470 + rnd(i + 2) * 160 + Math.sin(t * 2 + i) * 20 * life, y = 1300 - rnd(i + 5) * 260 - life * 900;
        return <rect key={i} x={x} y={y} width={10 + rnd(i) * 10} height={8} fill={life > 0.5 ? GOLD : "#2A2420"} opacity={life > 0 ? 1 - life * 0.7 : 0} transform={`rotate(${i * 37} ${x} ${y})`} />; })}
    </Cam>
  </g>); } },
  // 31 · 55.8–58.6 · "tu pecado, perdonado": el humo se abre, luz cálida cae sobre él de rodillas (contrapicado).
  { at: 55.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[55.8, 540, 1300, 0.75], [58.6, 540, 1200, 0.85]]}>
      <CineSky t={t} top="#1A1008" mid="#4A2A10" low="#8A5A2A" c1={[0.45, 0.3, 0.15]} c2={[0.85, 0.6, 0.35]} seed={64} />
      <GodRays x={540} y={-200} t={t} dir={Math.PI / 2} spread={0.7} n={9} c="#FFE8B8" />
      <Glow x={540} y={1400} r={700} c={GOLD} o={0.5} />
      <Haze t={t} y={1700} c="#8A6A4A" o={0.4} />
      <Isaiah x={540} y={1760} s={1.5} p={{ ...POSE.kneel, hd: -14 }} rim={HOT} />
      <Motes t={t} c="#FFE0A0" n={50} rise={60} />
    </Cam>
  </g>) },
  // 32 · 58.6–62.4 · "el ser más ardiente del cielo no vino a destruirlo": CONTRAPICADO, el serafín enorme sobre el hombre pequeño.
  { at: 58.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[58.6, 540, 1300, 0.5], [62.4, 540, 1150, 0.6]]}>
      <Dark />
      <Seraph x={540} y={1650} s={1.25} t={t} face={1} feet={1} fly={1} heat={0.9} />
      <Haze t={t} y={1750} c="#6A3A1A" o={0.6} />
      <Isaiah x={540} y={1900} s={0.55} p={POSE.kneel} rim={GOLD} />
      <Embers t={t} n={50} />
    </Cam>
  </g>) },
  // 33 · 62.4–64.5 · "vino a limpiarlo": el ala baja y lo envuelve; la luz se vuelve cálida y quieta.
  { at: 62.4, draw: (lt, t) => { const w = io(t, 62.5, 64.0); return (<g>
    <Cam t={t} k={[[62.4, 540, 1500, 1.0], [64.5, 540, 1500, 1.1]]}>
      <rect x={-2000} y={-2000} width={5080} height={5920} fill="#0A0604" />
      <Glow x={540} y={1450} r={700} c={GOLD} o={0.5} />
      <Fan x={1000} y={900} dir={140 - 30 * w} spread={60} n={13} L={760} t={t * 0.4} open={0.7 + 0.3 * w} />
      <Isaiah x={540} y={1800} s={1.45} p={POSE.kneel} rim={HOT} />
    </Cam>
  </g>); } },
  // 34 · 64.5–67.5 · "si un serafín se cubre el rostro ante Dios": eco del primer cuadro, lento.
  { at: 64.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[64.5, 700, 900, 1.3, 7], [67.5, 600, 800, 1.7, 2]]}>
      <Dark />
      <Glow x={540} y={500} r={1000} c={FIRE} o={0.4} />
      <Seraph x={540} y={1500} s={1.15} t={t} face={1} feet={1} fly={1} />
      <Motes t={t} c="#FFD08A" n={40} rise={100} />
    </Cam>
  </g>) },
  // 35 · 67.5–fin · "imagina lo que significa que Él quiera mirarte a ti": la luz del trono gira hacia cámara y nos inunda; vuelve al negro del inicio.
  { at: 67.5, draw: (lt, t) => { const p = io(t, 68.6, 70.6); return (<g>
    <Cam t={t} k={[[67.5, 540, 700, 0.6], [70.6, 540, 900, 1.6]]}>
      <Dark />
      <Throne x={540} y={700} t={t} s={0.7 + p * 0.8} />
      {[0, 1].map((i) => <Seraph key={i} x={i ? 1150 : -70} y={1350} s={0.45} t={t + i} face={1} feet={1} fly={1} heat={0.6} />)}
    </Cam>
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 71.0, 71.6)} />
  </g>); } },
];
function cl01(v: number) { return Math.min(1, Math.max(0, v)); }

export const { C: ZKSerafin, total: ZK48_TOTAL } = makeFilm({
  worlds, W, voice: "zk48/voz.mp3", songVol: 0, cine: true, hits: [7.4, 33.2, 50.1],
  keys: ["angel", "dios", "serafin", "arde", "isaias", "alas", "rostro", "pies", "volaba", "fuego", "cara", "trono", "mirarlo", "santo", "voz", "templo", "temblaron", "humo", "suelo", "impuros", "carbon", "encendido", "altar", "tenazas", "boca", "quemo", "culpa", "quitada", "pecado", "perdonado", "ardiente", "destruirlo", "limpiarlo", "mirarte", "ti"],
});
