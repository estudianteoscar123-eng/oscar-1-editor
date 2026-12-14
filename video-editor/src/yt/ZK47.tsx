import React from "react";
import d from "../../public/zk47/voz.json";
import { makeFilm, World, Cam, Person, POSE, Bust, Embers, io, io3, rnd, flashAt } from "./ZKC";
import { Sky } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Glow, CineBust } from "./CineFX";
import { Wing } from "./ZK46";

// ZK47 · Los 72.000 ángeles (Mt 26:47-54; 2 Re 19:35). Sin música. Fórmula Leviatán + estándar "4 jinetes".
// Primer cuadro: Getsemaní de noche, Jesús de rodillas abajo, el cielo LLENO de ángeles de luz arriba (se entiende en 1 s).
// Paleta: azul noche + oro de las antorchas + blanco de los ángeles.
type Wd = { w: string; s: number; e: number };
const raw = d as Wd[];
const W: Wd[] = [];
for (let i = 0; i < raw.length; i++) {
  const x = raw[i], n = raw[i + 1];
  if (n && /^,000/.test(n.w)) { W.push({ w: x.w + "." + n.w.slice(1), s: x.s, e: n.e }); i++; continue; }
  W.push({ ...x, w: x.w === "Dos" ? "Doce" : x.w === "Hazla" ? "Haz la" : x.w });
}
const GOLD = "#FFC860", NIGHT = "#0A1430", HALO = "#F4F8FF";

// ángel: túnica de luz + dos alas; s pequeño para multitudes
const Angel: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; sword?: number; detail?: boolean }> = ({ x, y, s = 1, t, o = 1, sword = 0, detail }) => {
  const fl = Math.sin(t * 3 + x * 0.01) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={-160} rx={260} ry={300} fill={HALO} opacity={0.28} filter="url(#cb16)" />
      {detail ? <>
        <defs><linearGradient id="chW0" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="60%" stopColor="#E8EEFF" /><stop offset="100%" stopColor="#9EB4E8" /></linearGradient><linearGradient id="chW1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#DDE6FF" /></linearGradient></defs>
        <g transform={`translate(0 140) scale(0.55) rotate(${-20 + fl * 0.5} 40 -620)`}><Wing len={1} dark={0} t={t} /></g>
        <g transform={`translate(0 140) scale(-0.55 0.55) rotate(${-20 + fl * 0.5} 40 -620)`}><Wing len={1} dark={0} t={t} /></g>
      </> : <>
        <path d={`M-20 -200 C -140 ${-330 + fl} -260 ${-300 + fl} -300 -200 C -220 -220 -120 -180 -20 -150 Z`} fill={HALO} opacity={0.85} />
        <path d={`M20 -200 C 140 ${-330 + fl} 260 ${-300 + fl} 300 -200 C 220 -220 120 -180 20 -150 Z`} fill={HALO} opacity={0.85} />
      </>}
      <path d="M-30 -210 C -60 -210 -70 -190 -72 -170 L -60 -100 C -70 -60 -80 -30 -90 0 L 90 0 C 80 -30 70 -60 60 -100 L 72 -170 C 70 -190 60 -210 30 -210 Z" fill="#FFFFFF" />
      <path d="M30 -210 C 60 -210 70 -190 72 -170 L 60 -100 C 70 -60 80 -30 90 0" stroke="#C8D8FF" strokeWidth={4} fill="none" />
      <circle cx={0} cy={-245} r={34} fill="#FFFFFF" />
      <circle cx={0} cy={-245} r={70} fill={HALO} opacity={0.5} filter="url(#cb16)" />
      {sword > 0 && <><path d="M75 -150 L 75 -470" stroke="#FFFFFF" strokeWidth={10} opacity={sword} /><path d="M75 -150 L 75 -470" stroke={HALO} strokeWidth={30} opacity={0.3 * sword} filter="url(#cb8)" /></>}
    </g>
  );
};
// cielo de ángeles: puntos con alas en varias profundidades (n crece con "dens")
const Host: React.FC<{ t: number; dens: number; y0?: number; y1?: number }> = ({ t, dens, y0 = -200, y1 = 1000 }) => (
  <g>{Array.from({ length: Math.round(260 * dens) }, (_, i) => {
    const z = rnd(i + 11); const x = rnd(i) * 1500 - 210; const y = y0 + rnd(i + 5) * (y1 - y0); const s = 0.04 + z * 0.12;
    return z > 0.8 ? <Angel key={i} x={x} y={y + Math.sin(t + i) * 8} s={s} t={t} o={0.9} /> :
      <g key={i}><circle cx={x} cy={y} r={2 + z * 5} fill={HALO} opacity={0.5 + 0.4 * Math.sin(t * 2 + i)} /><path d={`M${x - 10 - z * 20} ${y - 3} L ${x} ${y} L ${x + 10 + z * 20} ${y - 3}`} stroke={HALO} strokeWidth={1.5} opacity={0.6} /></g>;
  })}</g>
);
// Jesús orando de rodillas (perfil, túnica, cabello largo, borde de luz)
const Kneel: React.FC<{ x: number; y: number; s?: number; rim?: string; flip?: boolean }> = ({ x, y, s = 1, rim = HALO, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <ellipse cx={0} cy={-200} rx={260} ry={300} fill={rim} opacity={0.12} filter="url(#cb40)" />
    <defs><linearGradient id="knG" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#04050A" /><stop offset="65%" stopColor="#0E1220" /><stop offset="100%" stopColor="#3A4A6A" /></linearGradient></defs>
    <path d="M-170 0 C -150 -80 -130 -170 -100 -250 C -80 -300 -50 -330 -10 -335 C 30 -330 50 -300 60 -260 C 70 -200 90 -120 120 -60 L 160 0 Z" fill="url(#knG)" />
    {[-120, -70, -20].map((fx, i) => <path key={i} d={`M${fx} -260 C ${fx - 10} -160 ${fx - 20} -80 ${fx - 30} 0`} stroke="#000" strokeWidth={8} opacity={0.5} />)}
    <path d="M30 -310 C 70 -300 100 -280 118 -250" stroke="#05060A" strokeWidth={34} strokeLinecap="round" fill="none" />
    <ellipse cx={128} cy={-248} rx={22} ry={18} fill="#05060A" />
    <ellipse cx={8} cy={-382} rx={40} ry={48} fill="#05060A" transform="rotate(18 8 -382)" />
    <path d="M-30 -410 C -60 -370 -70 -320 -58 -285 L -16 -300 C -28 -330 -18 -372 4 -428 Z" fill="#05060A" />
    <path d="M40 -405 C 54 -380 52 -350 40 -330 M60 -260 C 70 -200 90 -120 120 -60 L 160 0 M118 -250 C 140 -246 150 -236 150 -226" stroke={rim} strokeWidth={4} fill="none" opacity={0.9} />
  </g>
);
const Olive: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-20 0 C -40 -120 10 -200 -10 -320 M10 0 C 40 -110 0 -220 30 -320" stroke="#0A0C14" strokeWidth={34} fill="none" strokeLinecap="round" />
    {[[-90, -360], [40, -400], [130, -330], [-30, -440], [-150, -300]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={120} ry={70} fill="#0C1420" />)}
  </g>
);
const Torch: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M0 0 L 0 -160" stroke="#2A1A0C" strokeWidth={10} />
    <path d={`M-18 -160 Q 0 ${-230 - Math.sin(t * 12 + x) * 14} 18 -160 Z`} fill="#FFB040" />
    <circle cx={0} cy={-180} r={90} fill={GOLD} opacity={0.3} filter="url(#cb16)" />
  </g>
);
// soldado / guardia del templo: casco con penacho, capa, escudo; lanza o antorcha. Borde de luz cálido.
const Soldier: React.FC<{ x: number; y: number; s?: number; t: number; torch?: boolean; o?: number; flip?: boolean }> = ({ x, y, s = 1, t, torch, o = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
    {torch ? <Torch x={70} y={-250} t={t} s={1.1} /> : <><path d="M70 -470 L 70 40" stroke="#3A2A1C" strokeWidth={8} /><path d="M62 -470 L 70 -520 L 78 -470 Z" fill="#C8CCD8" /></>}
    <defs><linearGradient id="solG" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#05060A" /><stop offset="60%" stopColor="#120E0E" /><stop offset="100%" stopColor="#5A3418" /></linearGradient></defs>
    <path d="M-45 -300 C -70 -290 -80 -250 -82 -200 L -70 -110 L -60 0 L -20 0 L -10 -100 L 10 -100 L 20 0 L 60 0 L 70 -110 L 82 -200 C 80 -250 70 -290 45 -300 Z" fill="url(#solG)" />
    <path d="M-60 -240 L 60 -240 M-62 -200 L 62 -200 M-60 -160 L 60 -160" stroke="#3A2A20" strokeWidth={5} opacity={0.7} />
    <path d="M-64 -120 L -40 -60 M-20 -120 L -12 -60 M20 -120 L 12 -60 M64 -120 L 40 -60" stroke="#2A1E18" strokeWidth={8} />
    <path d="M-45 -300 C -90 -280 -120 -200 -110 -80 L -70 -110 Z" fill="#0C0A0C" />
    <path d="M45 -300 C 70 -290 80 -250 82 -200 L 70 -110 L 60 0" stroke={GOLD} strokeWidth={4} fill="none" opacity={0.85} />
    <circle cx={0} cy={-338} r={36} fill="url(#solG)" /><path d="M-36 -346 L 36 -346" stroke="#8A6A3A" strokeWidth={4} /><path d="M-36 -338 L -30 -300 L -14 -310 M36 -338 L 30 -300 L 14 -310" stroke="#07080C" strokeWidth={10} />
    <path d="M-30 -372 Q 0 -425 36 -372" stroke="#6A1410" strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M36 -338 C 38 -360 30 -370 22 -374" stroke={GOLD} strokeWidth={4} fill="none" />
    <rect x={-132} y={-270} width={70} height={160} rx={14} fill="#3A0E0A" stroke={GOLD} strokeWidth={4} /><circle cx={-97} cy={-190} r={12} fill={GOLD} />
  </g>
);
const Mob: React.FC<{ t: number; x0: number; y: number; n: number; s?: number }> = ({ t, x0, y, n, s = 1 }) => (
  <g>{[2, 1, 0].map((row) => Array.from({ length: n - row * 2 }, (_, i) => {
    const k = 1 - row * 0.22; const x = x0 + (i + row * 0.5) * 110 * s * k + rnd(i + row * 9) * 30; const yy = y - row * 70 * s;
    return <Soldier key={`${row}-${i}`} x={x} y={yy} s={0.62 * s * k} t={t + i} torch={(i + row) % 3 === 0} o={1 - row * 0.25} flip={i % 4 === 1} />;
  }))}<Haze t={t} y={y - 40} c="#8A5A30" o={0.3} /></g>
);

const worlds: World[] = [
  // 1 · 0–3.6 · Getsemaní de noche: abajo Jesús de rodillas y antorchas que se acercan; la cámara sube y revela el cielo lleno de ángeles.
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 540, 1150, 0.95], [2.0, 540, 1000, 0.85], [3.6, 540, 900, 0.78]]}>
      <CineSky t={t} top="#03061A" mid="#14244A" low="#2A3A6A" c1={[0.25, 0.32, 0.55]} c2={[0.5, 0.58, 0.8]} seed={41} />
      <Glow x={540} y={250} r={900} c="#DDE8FF" o={0.8} />
      <GodRays x={540} y={-100} t={t} dir={Math.PI / 2} spread={1.2} n={10} c="#DDE8FF" />
      <Host t={t} dens={1.1} y0={-500} y1={1100} />
      {[0, 1, 2].map((i) => <Angel key={i} x={240 + i * 300} y={800 + (i % 2) * 90} s={0.6} t={t} detail sword={0.8} />)}
      <Haze t={t} y={1380} c="#3A4A7A" o={0.6} />
      <path d="M-700 1500 Q 540 1420 1800 1500 L 1800 2600 L -700 2600 Z" fill="#05070C" />
      <Olive x={120} y={1520} s={1.2} /><Olive x={980} y={1520} s={1.1} />
      <Kneel x={540} y={1500} s={1.25} />
      {[0, 1, 2, 3, 4].map((i) => <Torch key={i} x={1000 + i * 80 - t * 40} y={1490 + (i % 2) * 20} t={t} s={0.5} />)}
    </Cam>
  </g>) },
  // 2 · 3.6–7.3 · "y el número es aterrador": las luces se multiplican y se encienden filas y filas hasta llenar todo; trueno sordo.
  { at: 3.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[3.6, 540, 960, 1.3], [7.3, 540, 960, 0.6]]}>
      <CineSky t={t} top="#02040E" mid="#0C1834" low="#1A2A50" c1={[0.2, 0.26, 0.45]} c2={[0.4, 0.48, 0.7]} seed={42} />
      <GodRays x={540} y={-600} t={t} dir={Math.PI / 2} spread={1.4} n={12} c="#DDE8FF" o={io(t, 5.4, 6.4)} />
      <Host t={t} dens={0.5 + io(t, 4.6, 6.6) * 1.5} y0={-900} y1={2800} />
      <circle cx={540} cy={960} r={900} fill="url(#cLight)" opacity={0.3 * io(t, 5.6, 6.4)} />
    </Cam>
    <rect width={1080} height={1920} fill={HALO} opacity={flashAt(t, 5.9, 0.35) * 0.5} />
  </g>) },
  // 3 · 7.3–9.1 · GENERAL: el huerto de olivos bajo la luna; Jesús ora junto a una roca.
  { at: 7.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[7.3, 540, 1100, 0.7], [9.1, 540, 1150, 0.8]]}>
      <CineSky t={t} top="#03061A" mid="#14244A" low="#2A3A6A" c1={[0.22, 0.3, 0.5]} c2={[0.45, 0.52, 0.75]} seed={43} />
      <GodRays x={820} y={420} t={t} dir={Math.PI * 0.62} spread={0.9} n={8} c="#DDE8FF" />
      <circle cx={820} cy={420} r={110} fill="#EAF0FF" /><circle cx={820} cy={420} r={420} fill="url(#cLight)" opacity={0.6} />
      <path d="M-700 1450 Q 540 1360 1800 1450 L 1800 2600 L -700 2600 Z" fill="#06080E" />
      {[-200, 150, 820, 1150].map((x, i) => <Olive key={i} x={x} y={1460} s={0.9 + (i % 2) * 0.3} />)}
      <Haze t={t} y={1420} c="#3A4A7A" o={0.55} />
      <path d="M560 1460 Q 640 1330 800 1360 Q 880 1400 880 1460 Z" fill="#141A26" /><path d="M640 1345 Q 720 1335 800 1362" stroke="#BFD4FF" strokeWidth={3} fill="none" opacity={0.6} />
      <Kneel x={540} y={1420} s={0.55} rim="#BFD4FF" />
    </Cam>
  </g>) },
  // 4 · 9.1–13.9 · CONTRAPICADO: la multitud entre los árboles, espadas (10.1), palos (11.0), antorchas (11.5); Judas al frente (12.4) se adelanta.
  { at: 9.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[9.1, 300, 1200, 0.8], [11.5, 600, 1150, 0.95], [13.9, 360, 1100, 1.4]]}>
      <CineSky t={t} top="#04060E" mid="#1A1420" low="#3A2414" c1={[0.2, 0.18, 0.25]} c2={[0.45, 0.3, 0.2]} seed={44} />
      {[-200, 150, 1000, 1300].map((x, i) => <Olive key={i} x={x} y={1460} s={1.1} />)}
      <Haze t={t} y={1420} c="#6A4A2A" o={0.5} />
      <circle cx={540} cy={1200} r={800} fill="url(#cFire)" opacity={0.5} />
      <Mob t={t} x0={-120} y={1500} n={14} s={1.0} />
      <g transform={`translate(${io(t, 12.2, 13.4) * 120} 0)`}><Person x={220} y={1620} s={0.9} p={{ ...POSE.stand, la: [40, 60] }} rim={GOLD} side={1} hood robe /></g>
      <Motes t={t} c="#FFB060" n={60} rise={70} />
    </Cam>
  </g>) },
  // 5 · 13.9–16.8 · DETALLE rápido: la espada de Pedro sale de la vaina (destello), golpe en barrido, el siervo cae.
  { at: 13.9, draw: (lt, t) => {
    const draw = io(t, 14.0, 14.6), swing = io3(t, 15.0, 15.6);
    return (<g>
      <Cam t={t} k={[[13.9, 540, 960, 1.4], [15.0, 540, 960, 1.1], [16.8, 600, 1000, 1.2]]}>
        <CineSky t={t} top="#060406" mid="#1A0E0A" low="#3A2010" c1={[0.25, 0.15, 0.1]} c2={[0.5, 0.3, 0.15]} seed={45} speed={25} />
        <Motes t={t} c="#FFB060" n={40} rise={80} />
        <circle cx={540} cy={900} r={600} fill="url(#cFire)" opacity={0.45} />
        <g transform={`rotate(${-70 + swing * 140} 380 1300)`}><path d={`M380 1300 L 380 ${1300 - 600 * draw}`} stroke="#E8ECF4" strokeWidth={24} strokeLinecap="round" /><path d="M340 1300 L 420 1300" stroke="#5A3A1A" strokeWidth={30} /><ellipse cx={380} cy={1345} rx={52} ry={44} fill="#0A0806" stroke={GOLD} strokeWidth={4} /><path d="M380 1390 L 360 1700" stroke="#0A0806" strokeWidth={70} strokeLinecap="round" /></g>
        <path d={`M200 ${700} Q 540 ${600} 900 ${800}`} stroke={HALO} strokeWidth={14} fill="none" opacity={flashAt(t, 15.3, 0.3)} filter="url(#cb8)" />
        <g transform={`rotate(${io(t, 15.6, 16.4) * 35} 780 1500)`}><Soldier x={780} y={1500} s={1.5} t={t} flip /></g>
      </Cam>
      <rect width={1080} height={1920} fill="#FFFFFF" opacity={flashAt(t, 14.5, 0.2) * 0.6} />
    </g>);
  } },
  // 6 · 16.8–24.1 · Jesús alza la mano y lo detiene (PRIMER PLANO, perfil sereno, luz de luna). En "doce legiones de ángeles" (22.4) el cielo detrás se abre en luz.
  { at: 16.8, draw: (lt, t) => {
    const open = io(t, 22.0, 23.4);
    return (<g>
      <Cam t={t} k={[[16.8, 540, 1000, 1.0], [21.8, 540, 980, 1.2], [24.1, 540, 900, 0.9]]}>
        <CineSky t={t} top="#03061A" mid="#10182E" low="#1A2440" c1={[0.2, 0.25, 0.42]} c2={[0.38, 0.45, 0.65]} seed={46} />
        <GodRays x={540} y={-400} t={t} dir={Math.PI / 2} spread={1.6} n={12} c="#DDE8FF" o={open} />
        <circle cx={540} cy={500} r={300 + 900 * open} fill="url(#cLight)" opacity={0.3 + 0.6 * open} />
        <Host t={t} dens={open * 1.2} y0={-300} y1={900} />
        <CineBust x={460} y={1500} s={1.7} key="#E8C8A0" rim={HALO} beard longHair cloth="#1A1820" glow={open > 0 ? HALO : undefined} />
        <g transform={`translate(860 ${1420 - io(t, 16.8, 17.4) * 180})`}><path d="M-60 0 L -60 -150 C -60 -175 -40 -175 -38 -150 L -36 -210 C -36 -235 -12 -235 -12 -210 L -10 -230 C -10 -255 14 -255 14 -230 L 16 -205 C 16 -230 40 -230 40 -205 L 40 -60 C 60 -100 86 -90 76 -60 L 40 40 L -40 60 Z" fill="#06070C" stroke={HALO} strokeWidth={4} /></g>
      </Cam>
    </g>);
  } },
  // 7 · 24.1–30.7 · una legión romana: filas de escudos (6.000) desde arriba → se multiplica por 12 y cada soldado se vuelve un ángel: 72.000.
  { at: 24.1, draw: (lt, t) => {
    const mult = io(t, 26.8, 28.6), turn = io(t, 28.4, 29.6);
    const n = Math.round(240 + mult * 480);
    return (<g>
      <Cam t={t} k={[[24.1, 540, 960, 1.5], [26.8, 540, 960, 1.0], [30.7, 540, 960, 0.6]]}>
        <CineSky t={t} top="#0A0604" mid="#3A1E10" low="#8A5A2A" c1={[0.35, 0.2, 0.12]} c2={[0.7, 0.45, 0.25]} seed={47} />
        <rect x={-1400} y={-1400} width={3880} height={4800} fill="#0A1430" opacity={turn * 0.85} />
        <GodRays x={540} y={-300} t={t} dir={Math.PI / 2} spread={1.4} n={10} c={turn > 0.5 ? "#DDE8FF" : "#FFC890"} />
        {Array.from({ length: n }, (_, i) => { const cols = 24; const rows = Math.ceil(n / cols); const r = Math.floor(i / cols), c = i % cols; const dd = rows > 1 ? r / (rows - 1) : 1; const sc = 0.4 + 0.8 * dd;
          const x = 540 + (c - cols / 2 + 0.5) * 92 * sc, y = 380 + Math.pow(dd, 1.3) * 1500;
          return turn < 0.5 ? <g key={i} transform={`translate(${x} ${y}) scale(${sc})`}><path d="M24 -90 L 24 40" stroke="#5A4A38" strokeWidth={4} /><path d="M20 -90 L 24 -108 L 28 -90 Z" fill="#D8DCE8" /><circle cx={0} cy={-52} r={16} fill="#1A1410" /><path d="M-14 -64 Q 0 -86 16 -64" stroke="#8A1A14" strokeWidth={7} fill="none" /><rect x={-30} y={-36} width={60} height={78} rx={10} fill="#8A1A14" stroke={GOLD} strokeWidth={4} /><circle cx={0} cy={3} r={8} fill={GOLD} /><path d="M-30 -36 Q 0 -44 30 -36" stroke="#FFE0A0" strokeWidth={3} fill="none" /></g>
            : <Angel key={i} x={x} y={y + 30 * sc} s={0.16 * sc} t={t} o={turn} />; })}
        <Haze t={t} y={300} c={turn > 0.5 ? "#9EB4E8" : "#5A3A20"} o={0.6} />
      </Cam>
      <rect width={1080} height={1920} fill={HALO} opacity={flashAt(t, 28.5, 0.4) * 0.6} />
    </g>);
  } },
  // 8 · 30.7–37.1 · Antiguo Testamento: campamento asirio de noche, miles de fogatas; un solo ángel pasa con la espada y las fogatas se apagan una a una.
  { at: 30.7, draw: (lt, t) => {
    const pass = io(t, 32.6, 36.2);
    return (<g>
      <Cam t={t} k={[[30.7, 540, 1100, 0.8], [33.6, 540, 1150, 0.7], [37.1, 540, 1150, 0.65]]}>
        <CineSky t={t} top="#02040A" mid="#0C1428" low="#1A1A28" c1={[0.18, 0.2, 0.32]} c2={[0.35, 0.36, 0.5]} seed={48} />
        <Haze t={t} y={1250} c="#3A3A5A" o={0.5} />
        <path d="M-900 1250 L 2000 1250 L 2000 2600 L -900 2600 Z" fill="#08080C" />
        {Array.from({ length: 120 }, (_, i) => { const r = Math.floor(i / 20), c = i % 20; const k = 0.55 + r * 0.12; const x = -800 + c * 140 + (r % 2) * 70; const y = 1270 + r * 90; const out = x < -800 + pass * 2700;
          return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
            <path d="M-60 0 L 0 -90 L 60 0 Z" fill="#1A1614" /><path d="M0 -90 L 60 0 L 10 0 Z" fill={out ? "#0E0C0C" : "#5A3A20"} opacity={0.9} /><path d="M-6 0 L 0 -30 L 6 0 Z" fill="#000" />
            {!out && <><path d={`M70 -4 Q 80 ${-34 - Math.sin(t * 9 + i) * 6} 90 -4 Z`} fill="#FFB040" /><circle cx={80} cy={-8} r={44} fill={GOLD} opacity={0.3} filter="url(#cb8)" /><ellipse cx={80} cy={4} rx={70} ry={12} fill="#FF8A30" opacity={0.25} /></>}
            {out && <path d={`M80 -10 C ${70 + Math.sin(t + i) * 10} -60 ${90 + Math.sin(t * 1.3 + i) * 10} -100 80 -140`} stroke="#5A5A64" strokeWidth={6} opacity={0.35} fill="none" />}
          </g>; })}
        <Angel x={-800 + pass * 2700} y={1100} s={0.9} t={t} sword={1} />
      </Cam>
    </g>);
  } },
  // 9 · 37.1–43.1 · "haz la cuenta": PICADO sobre el puñado de hombres con antorchas → CONTRAPICADO al cielo: el ejército de 72.000 con espadas de luz.
  { at: 37.1, draw: (lt, t) => t < 40.0 ? (<g>
    <Cam t={t} k={[[37.1, 540, 1100, 0.9], [40.0, 540, 900, 0.75]]}>
      <CineSky t={t} top="#03061A" mid="#14244A" low="#3A4A7A" c1={[0.25, 0.32, 0.55]} c2={[0.55, 0.62, 0.85]} seed={53} />
      <Glow x={540} y={100} r={800} c="#9EB4E8" o={0.45} />
      <GodRays x={540} y={-300} t={t} dir={Math.PI / 2} spread={1.8} n={14} c="#C8D8FF" o={0.6} />
      <Host t={t} dens={1.2} y0={-600} y1={400} />
      {[[7, 140, 760, 0.17, 0.55], [5, 200, 1020, 0.3, 0.75], [3, 340, 1460, 0.52, 1]].map(([n, sp, yy, sc, op], row) => Array.from({ length: n }, (_, i) => <Angel key={`${row}-${i}`} x={540 + (i - (n - 1) / 2) * sp} y={yy + Math.sin(t + i) * 6} s={sc} t={t + i} sword={1} detail={row === 2} o={op} />))}
      <Haze t={t} y={1600} c="#5A6A9A" o={0.4} />
    </Cam>
  </g>) : (<g>
    <Cam t={t} k={[[40.0, 540, 1100, 0.8], [43.1, 540, 1100, 1.2]]}>
      <CineSky t={t} top="#02040E" mid="#0A1020" low="#1A140E" c1={[0.18, 0.2, 0.3]} c2={[0.35, 0.3, 0.25]} seed={49} />
      <GodRays x={540} y={-600} t={t} dir={Math.PI / 2} spread={1.2} n={10} c="#DDE8FF" />
      <circle cx={540} cy={1100} r={500} fill="url(#cFire)" opacity={0.4} />
      <Mob t={t} x0={160} y={1250} n={8} s={0.9} />
      <rect x={-600} y={-400} width={2300} height={700} fill={HALO} opacity={0.1} filter="url(#cb40)" />
    </Cam>
  </g>) },
  // 10 · 43.1–48.7 · "pero no los llamó": las luces del cielo se quedan quietas; DETALLE manos atadas con soga (45.0), golpe (46.0), una cruz sobre la colina (47.8).
  { at: 43.1, draw: (lt, t) => t < 46.6 ? (<g>
    <Cam t={t} k={[[43.1, 540, 960, 1.6], [46.6, 540, 960, 2.0]]}>
      <rect x={-600} y={-600} width={2300} height={3200} fill="#08070A" />
      <Glow x={540} y={900} r={500} c="#FF9A40" o={0.5} />
      <Motes t={t} c="#FFB060" n={25} rise={20} />
      <circle cx={540} cy={960} r={500} fill="url(#cFire)" opacity={0.35} />
      {[-1, 1].map((sd) => <g key={sd}>
        <path d={`M${540 + sd * 420} 1500 L ${540 - sd * 60} 950`} stroke="#120C0A" strokeWidth={110} strokeLinecap="round" />
        <path d={`M${540 + sd * 470} 1480 L ${540 - sd * 10} 930`} stroke="#FFB070" strokeWidth={5} opacity={0.7} />
        <g transform={`translate(${540 - sd * 70} 930)`}><path d="M-44 -10 C -44 -50 44 -50 44 -10 L 40 30 C 20 44 -20 44 -40 30 Z" fill="#120C0A" stroke="#FFB070" strokeWidth={3} />{[-24, -8, 8, 24].map((k) => <path key={k} d={`M${k} -34 L ${k} -8`} stroke="#2A1A12" strokeWidth={4} />)}</g>
      </g>)}
      {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={540} cy={1000 + i * 28 - (1 - io(t, 44.8, 45.6)) * 60 * i} rx={130} ry={22} fill="none" stroke="#C8A060" strokeWidth={14} opacity={io(t, 44.6 + i * 0.1, 45.0 + i * 0.1)} />)}
      <path d="M560 1140 C 600 1260 580 1400 640 1520" stroke="#C8A060" strokeWidth={12} fill="none" opacity={io(t, 45.2, 45.6)} />
    </Cam>
    <rect width={1080} height={1920} fill="#FFFFFF" opacity={flashAt(t, 46.0, 0.2) * 0.7} />
  </g>) : (<g>
    <Cam t={t} k={[[46.6, 540, 1100, 0.8], [48.7, 540, 1000, 1.0]]}>
      <CineSky t={t} top="#05060E" mid="#3A1A14" low="#8A3A1A" c1={[0.3, 0.15, 0.12]} c2={[0.7, 0.35, 0.2]} seed={50} />
      <GodRays x={540} y={950} t={t} dir={-Math.PI / 2} spread={2.4} n={12} c="#FFB070" />
      <path d="M-700 1500 Q 540 1100 1800 1500 L 1800 2600 L -700 2600 Z" fill="#06060A" />
      <g opacity={io(t, 47.4, 48.0)}>
        {[[540, 1, 0], [260, 0.7, 1], [820, 0.7, 1]].map(([cx, k, side], i) => <g key={i} transform={`translate(${cx} ${1260 - (1 - k) * -60}) scale(${k})`}>
          <rect x={-16} y={-520} width={32} height={520} fill="#06060A" /><rect x={-130} y={-420} width={260} height={28} fill="#06060A" />
          {!side && <><path d="M16 -520 L 16 0 M-130 -392 L 130 -392" stroke="#FFB070" strokeWidth={4} opacity={0.8} /><circle cx={0} cy={-300} r={260} fill="#FFB070" opacity={0.18} filter="url(#cb40)" /></>}
        </g>)}
      </g>
      <Host t={t} dens={0.6} y0={-300} y1={600} />
    </Cam>
  </g>) },
  // 11 · 48.7–54.1 · "no te salvaba a ti": PRIMER PLANO de ti mirando la cruz a lo lejos; la luz del cielo te toca la cara.
  { at: 48.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[48.7, 540, 1000, 1.0], [54.1, 540, 980, 1.2]]}>
      <CineSky t={t} top="#05060E" mid="#2A1A24" low="#5A2A1A" c1={[0.25, 0.18, 0.22]} c2={[0.55, 0.32, 0.22]} seed={52} />
      <Haze t={t} y={950} c="#8A5A3A" o={0.35} />
      <g opacity={0.8}><rect x={830} y={600} width={18} height={260} fill="#14141C" /><rect x={770} y={660} width={140} height={16} fill="#14141C" /></g>
      <circle cx={840} cy={640} r={300} fill="url(#cLight)" opacity={0.35 + 0.2 * io(t, 52.4, 53.4)} />
      <CineBust x={360} y={1500} s={1.6} key="#FFB070" rim={HALO} glow={io(t, 52.4, 53.4) > 0.5 ? HALO : undefined} />
    </Cam>
  </g>) },
  // 12 · 54.1–fin · 72.000 ángeles esperando una sola palabra, espadas bajas, en silencio; vuelve al primer cuadro (Getsemaní) para empalmar.
  { at: 54.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[54.1, 540, 700, 0.6], [58.0, 540, 1000, 0.75], [62.2, 540, 1250, 0.85]]}>
      <CineSky t={t} top="#03061A" mid="#14244A" low="#2A3A6A" c1={[0.25, 0.32, 0.55]} c2={[0.5, 0.58, 0.8]} seed={41} />
      <Glow x={540} y={250} r={900} c="#DDE8FF" o={0.8} />
      <Host t={t} dens={1.2} y0={-500} y1={900} />
      {[0, 1, 2, 3, 4].map((i) => <Angel key={i} x={140 + i * 200} y={700 + (i % 2) * 60} s={0.5} t={t} sword={0.8} detail />)}
      <Haze t={t} y={1380} c="#3A4A7A" o={0.6} />
      <path d="M-700 1500 Q 540 1420 1800 1500 L 1800 2600 L -700 2600 Z" fill="#05070C" />
      <Olive x={120} y={1520} s={1.2} /><Olive x={980} y={1520} s={1.1} />
      <Kneel x={540} y={1500} s={0.85} />
    </Cam>
  </g>) },
];

export const { C: ZKAngeles72, total: ZK47_TOTAL } = makeFilm({
  worlds, W, voice: "zk47/voz.mp3", songVol: 0, cine: true, hits: [15.2, 28.4, 46.0],
  keys: ["angeles", "jesus", "noche", "arrestaron", "numero", "aterrador", "getsemani", "multitud", "espadas", "antorchas", "judas", "pedro", "espada", "oreja", "detuvo", "padre", "legiones", "legion", "romana", "soldados", "angel", "noche", "cuenta", "punado", "llamo", "ataran", "golpearan", "cruz", "salvarse", "ti", "palabra", "callado"],
});
