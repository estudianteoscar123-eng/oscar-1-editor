import React from "react";
import d from "../../public/zk47/voz.json";
import { makeFilm, World, Cam, Person, POSE, Bust, Embers, io, io3, rnd, flashAt } from "./ZKC";
import { Sky } from "./ZKC2";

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
const Angel: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; sword?: number }> = ({ x, y, s = 1, t, o = 1, sword = 0 }) => {
  const fl = Math.sin(t * 3 + x * 0.01) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={-120} rx={170} ry={200} fill={HALO} opacity={0.25} filter="url(#cb16)" />
      <path d={`M-20 -200 C -140 ${-330 + fl} -260 ${-300 + fl} -300 -200 C -220 -220 -120 -180 -20 -150 Z`} fill={HALO} opacity={0.85} />
      <path d={`M20 -200 C 140 ${-330 + fl} 260 ${-300 + fl} 300 -200 C 220 -220 120 -180 20 -150 Z`} fill={HALO} opacity={0.85} />
      <path d="M-40 -200 L 40 -200 L 70 0 L -70 0 Z" fill="#FFFFFF" />
      <circle cx={0} cy={-235} r={34} fill="#FFFFFF" />
      {sword > 0 && <path d="M60 -150 L 60 -420" stroke="#FFFFFF" strokeWidth={10} opacity={sword} />}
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
const Mob: React.FC<{ t: number; x0: number; y: number; n: number; s?: number }> = ({ t, x0, y, n, s = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = x0 + i * 90 * s + rnd(i) * 40; const yy = y + (i % 3) * 20 * s;
    return <g key={i}><Person x={x} y={yy} s={0.55 * s} p={{ ...POSE.stand, ra: [-150, -170] }} rim={GOLD} side={-1} fill="#06070C" />{i % 2 === 0 ? <Torch x={x - 30 * s} y={yy - 230 * s} t={t} s={0.6 * s} /> : <path d={`M${x - 30 * s} ${yy - 230 * s} L ${x - 30 * s} ${yy - 420 * s}`} stroke="#9AA4B8" strokeWidth={6 * s} />}</g>; })}</g>
);

const worlds: World[] = [
  // 1 · 0–3.6 · Getsemaní de noche: abajo Jesús de rodillas y antorchas que se acercan; la cámara sube y revela el cielo lleno de ángeles.
  { at: 0, draw: (lt, t) => (<g>
    <Sky id="b1" stops={[[0, "#050A1E"], [55, "#14244A"], [100, "#070A12"]]} />
    <Cam t={t} k={[[0, 540, 1150, 0.95], [2.0, 540, 1000, 0.85], [3.6, 540, 900, 0.78]]}>
      <Host t={t} dens={1.1} y0={-500} y1={1100} />
      <circle cx={540} cy={300} r={700} fill="url(#cLight)" opacity={0.35} />
      <path d="M-700 1500 Q 540 1420 1800 1500 L 1800 2600 L -700 2600 Z" fill="#05070C" />
      <Olive x={120} y={1520} s={1.2} /><Olive x={980} y={1520} s={1.1} />
      <Person x={540} y={1500} s={1.4} p={POSE.kneel} rim={HALO} side={1} robe />
      {[0, 1, 2, 3, 4].map((i) => <Torch key={i} x={1000 + i * 80 - t * 40} y={1490 + (i % 2) * 20} t={t} s={0.5} />)}
    </Cam>
  </g>) },
  // 2 · 3.6–7.3 · "y el número es aterrador": las luces se multiplican y se encienden filas y filas hasta llenar todo; trueno sordo.
  { at: 3.6, draw: (lt, t) => (<g>
    <Sky id="b2" stops={[[0, "#04081A"], [100, "#0C1834"]]} />
    <Cam t={t} k={[[3.6, 540, 960, 1.3], [7.3, 540, 960, 0.6]]}>
      <Host t={t} dens={0.5 + io(t, 4.6, 6.6) * 1.5} y0={-900} y1={2800} />
      <circle cx={540} cy={960} r={900} fill="url(#cLight)" opacity={0.3 * io(t, 5.6, 6.4)} />
    </Cam>
    <rect width={1080} height={1920} fill={HALO} opacity={flashAt(t, 5.9, 0.35) * 0.5} />
  </g>) },
  // 3 · 7.3–9.1 · GENERAL: el huerto de olivos bajo la luna; Jesús ora junto a una roca.
  { at: 7.3, draw: (lt, t) => (<g>
    <Sky id="b3" stops={[[0, "#060C20"], [60, "#1A2A50"], [100, "#06080E"]]} />
    <Cam t={t} k={[[7.3, 540, 1100, 0.7], [9.1, 540, 1150, 0.8]]}>
      <circle cx={820} cy={420} r={110} fill="#EAF0FF" /><circle cx={820} cy={420} r={420} fill="url(#cLight)" opacity={0.6} />
      <path d="M-700 1450 Q 540 1360 1800 1450 L 1800 2600 L -700 2600 Z" fill="#06080E" />
      {[-200, 150, 820, 1150].map((x, i) => <Olive key={i} x={x} y={1460} s={0.9 + (i % 2) * 0.3} />)}
      <path d="M380 1460 Q 460 1330 620 1360 Q 700 1400 700 1460 Z" fill="#141A26" />
      <Person x={560} y={1420} s={0.6} p={POSE.kneel} rim="#BFD4FF" side={1} robe />
    </Cam>
  </g>) },
  // 4 · 9.1–13.9 · CONTRAPICADO: la multitud entre los árboles, espadas (10.1), palos (11.0), antorchas (11.5); Judas al frente (12.4) se adelanta.
  { at: 9.1, draw: (lt, t) => (<g>
    <Sky id="b4" stops={[[0, "#060A18"], [70, "#2A1A14"], [100, "#0A0604"]]} />
    <Cam t={t} k={[[9.1, 300, 1200, 0.8], [11.5, 600, 1150, 0.95], [13.9, 360, 1100, 1.4]]}>
      <circle cx={540} cy={1200} r={800} fill="url(#cFire)" opacity={0.5} />
      <Mob t={t} x0={-120} y={1500} n={14} s={1.0} />
      <g transform={`translate(${io(t, 12.2, 13.4) * 120} 0)`}><Person x={220} y={1620} s={0.9} p={{ ...POSE.stand, la: [40, 60] }} rim={GOLD} side={1} hood robe /></g>
      <Embers t={t} n={30} c={GOLD} />
    </Cam>
  </g>) },
  // 5 · 13.9–16.8 · DETALLE rápido: la espada de Pedro sale de la vaina (destello), golpe en barrido, el siervo cae.
  { at: 13.9, draw: (lt, t) => {
    const draw = io(t, 14.0, 14.6), swing = io3(t, 15.0, 15.6);
    return (<g>
      <rect width={1080} height={1920} fill="#0A0806" />
      <Cam t={t} k={[[13.9, 540, 960, 1.4], [15.0, 540, 960, 1.1], [16.8, 600, 1000, 1.2]]}>
        <circle cx={540} cy={900} r={600} fill="url(#cFire)" opacity={0.45} />
        <g transform={`rotate(${-70 + swing * 140} 380 1300)`}><path d={`M380 1300 L 380 ${1300 - 600 * draw}`} stroke="#E8ECF4" strokeWidth={24} strokeLinecap="round" /><path d="M340 1300 L 420 1300" stroke="#5A3A1A" strokeWidth={30} /></g>
        <path d={`M200 ${700} Q 540 ${600} 900 ${800}`} stroke={HALO} strokeWidth={14} fill="none" opacity={flashAt(t, 15.3, 0.3)} filter="url(#cb8)" />
        <Person x={780} y={1500 + io(t, 15.6, 16.4) * 60} s={1.0} rot={io(t, 15.6, 16.4) * 35} p={POSE.stand} rim={GOLD} side={-1} />
      </Cam>
      <rect width={1080} height={1920} fill="#FFFFFF" opacity={flashAt(t, 14.5, 0.2) * 0.6} />
    </g>);
  } },
  // 6 · 16.8–24.1 · Jesús alza la mano y lo detiene (PRIMER PLANO, perfil sereno, luz de luna). En "doce legiones de ángeles" (22.4) el cielo detrás se abre en luz.
  { at: 16.8, draw: (lt, t) => {
    const open = io(t, 22.0, 23.4);
    return (<g>
      <Sky id="b6" stops={[[0, "#060A1C"], [100, "#10182E"]]} />
      <Cam t={t} k={[[16.8, 540, 1000, 1.0], [21.8, 540, 980, 1.2], [24.1, 540, 900, 0.9]]}>
        <circle cx={540} cy={500} r={300 + 900 * open} fill="url(#cLight)" opacity={0.3 + 0.6 * open} />
        <Host t={t} dens={open * 1.2} y0={-300} y1={900} />
        <Bust x={460} y={1500} s={1.7} rim={HALO} side={1} beard hair glow={open > 0 ? HALO : undefined} />
        <g transform={`translate(${880} ${1300 - io(t, 16.8, 17.4) * 160})`}><ellipse cx={0} cy={0} rx={70} ry={90} fill="#06070C" stroke={HALO} strokeWidth={4} /><path d="M-40 90 L 40 90 L 60 400 L -60 400 Z" fill="#06070C" /></g>
      </Cam>
    </g>);
  } },
  // 7 · 24.1–30.7 · una legión romana: filas de escudos (6.000) desde arriba → se multiplica por 12 y cada soldado se vuelve un ángel: 72.000.
  { at: 24.1, draw: (lt, t) => {
    const mult = io(t, 26.8, 28.6), turn = io(t, 28.4, 29.6);
    const n = Math.round(240 + mult * 480);
    return (<g>
      <Sky id="b7" stops={[[0, "#0E0A08"], [100, "#2A1C10"]]} />
      <rect width={1080} height={1920} fill="#0A1430" opacity={turn} />
      <Cam t={t} k={[[24.1, 540, 960, 1.5], [26.8, 540, 960, 1.0], [30.7, 540, 960, 0.6]]}>
        {Array.from({ length: n }, (_, i) => { const cols = 24; const x = -560 + (i % cols) * 92; const y = 420 + Math.floor(i / cols) * 92;
          return turn < 0.5 ? <g key={i}><rect x={x} y={y} width={60} height={70} rx={8} fill="#8A1A14" stroke={GOLD} strokeWidth={4} /><circle cx={x + 30} cy={y + 35} r={8} fill={GOLD} /></g>
            : <Angel key={i} x={x + 30} y={y + 70} s={0.16} t={t} o={turn} />; })}
      </Cam>
      <rect width={1080} height={1920} fill={HALO} opacity={flashAt(t, 28.5, 0.4) * 0.6} />
    </g>);
  } },
  // 8 · 30.7–37.1 · Antiguo Testamento: campamento asirio de noche, miles de fogatas; un solo ángel pasa con la espada y las fogatas se apagan una a una.
  { at: 30.7, draw: (lt, t) => {
    const pass = io(t, 32.6, 36.2);
    return (<g>
      <Sky id="b8" stops={[[0, "#04060E"], [60, "#101A30"], [100, "#06060A"]]} />
      <Cam t={t} k={[[30.7, 540, 1100, 0.8], [33.6, 540, 1150, 0.7], [37.1, 540, 1150, 0.65]]}>
        <path d="M-900 1250 L 2000 1250 L 2000 2600 L -900 2600 Z" fill="#08080C" />
        {Array.from({ length: 160 }, (_, i) => { const x = -800 + (i % 20) * 140 + (Math.floor(i / 20) % 2) * 70; const y = 1280 + Math.floor(i / 20) * 80; const out = x < -800 + pass * 2700;
          return <g key={i}><path d={`M${x - 30} ${y} L ${x} ${y - 50} L ${x + 30} ${y} Z`} fill="#141418" />{!out && <circle cx={x + 50} cy={y - 6} r={8} fill="#FFA040" />}{!out && <circle cx={x + 50} cy={y - 6} r={26} fill={GOLD} opacity={0.25} filter="url(#cb8)" />}</g>; })}
        <Angel x={-800 + pass * 2700} y={1100} s={0.9} t={t} sword={1} />
      </Cam>
    </g>);
  } },
  // 9 · 37.1–43.1 · "haz la cuenta": PICADO sobre el puñado de hombres con antorchas → CONTRAPICADO al cielo: el ejército de 72.000 con espadas de luz.
  { at: 37.1, draw: (lt, t) => t < 40.0 ? (<g>
    <Sky id="b9" stops={[[0, "#050A1E"], [100, "#0A1428"]]} />
    <Cam t={t} k={[[37.1, 540, 960, 0.6], [40.0, 540, 960, 0.45]]}>
      <Host t={t} dens={2} y0={-1400} y1={3200} />
      {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${-600 + (i % 15) * 160} ${-200 + Math.floor(i / 15) * 700} l 0 -120`} stroke={HALO} strokeWidth={4} opacity={0.6} />)}
    </Cam>
  </g>) : (<g>
    <rect width={1080} height={1920} fill="#07080C" />
    <Cam t={t} k={[[40.0, 540, 1100, 0.8], [43.1, 540, 1100, 1.2]]}>
      <circle cx={540} cy={1100} r={500} fill="url(#cFire)" opacity={0.4} />
      <Mob t={t} x0={160} y={1250} n={8} s={0.9} />
      <rect x={-600} y={-400} width={2300} height={700} fill={HALO} opacity={0.1} filter="url(#cb40)" />
    </Cam>
  </g>) },
  // 10 · 43.1–48.7 · "pero no los llamó": las luces del cielo se quedan quietas; DETALLE manos atadas con soga (45.0), golpe (46.0), una cruz sobre la colina (47.8).
  { at: 43.1, draw: (lt, t) => t < 46.6 ? (<g>
    <rect width={1080} height={1920} fill="#08070A" />
    <Cam t={t} k={[[43.1, 540, 960, 1.6], [46.6, 540, 960, 2.0]]}>
      <circle cx={540} cy={960} r={500} fill="url(#cFire)" opacity={0.35} />
      <path d="M300 1050 C 400 980 500 990 540 1000 C 580 990 680 980 780 1050 L 780 1150 L 300 1150 Z" fill="#2A1A12" />
      <path d="M430 990 L 450 1150 M500 985 L 515 1150 M570 985 L 560 1150 M640 990 L 620 1150" stroke="#C8A060" strokeWidth={12 * io(t, 44.8, 45.4)} />
    </Cam>
    <rect width={1080} height={1920} fill="#FFFFFF" opacity={flashAt(t, 46.0, 0.2) * 0.7} />
  </g>) : (<g>
    <Sky id="b10" stops={[[0, "#0A0C1A"], [60, "#3A1A14"], [100, "#0A0606"]]} />
    <Cam t={t} k={[[46.6, 540, 1100, 0.8], [48.7, 540, 1000, 1.0]]}>
      <path d="M-700 1500 Q 540 1100 1800 1500 L 1800 2600 L -700 2600 Z" fill="#06060A" />
      <g opacity={io(t, 47.4, 48.0)}><rect x={526} y={780} width={28} height={420} fill="#06060A" /><rect x={430} y={880} width={220} height={26} fill="#06060A" /></g>
      <Host t={t} dens={0.6} y0={-300} y1={600} />
    </Cam>
  </g>) },
  // 11 · 48.7–54.1 · "no te salvaba a ti": PRIMER PLANO de ti mirando la cruz a lo lejos; la luz del cielo te toca la cara.
  { at: 48.7, draw: (lt, t) => (<g>
    <Sky id="b11" stops={[[0, "#0A0C1A"], [60, "#2A1A20"], [100, "#06060A"]]} />
    <Cam t={t} k={[[48.7, 540, 1000, 1.0], [54.1, 540, 980, 1.2]]}>
      <g opacity={0.8}><rect x={830} y={600} width={18} height={260} fill="#14141C" /><rect x={770} y={660} width={140} height={16} fill="#14141C" /></g>
      <circle cx={840} cy={640} r={300} fill="url(#cLight)" opacity={0.35 + 0.2 * io(t, 52.4, 53.4)} />
      <Bust x={360} y={1500} s={1.6} rim={HALO} side={1} glow={io(t, 52.4, 53.4) > 0.5 ? HALO : undefined} />
    </Cam>
  </g>) },
  // 12 · 54.1–fin · 72.000 ángeles esperando una sola palabra, espadas bajas, en silencio; vuelve al primer cuadro (Getsemaní) para empalmar.
  { at: 54.1, draw: (lt, t) => (<g>
    <Sky id="b12" stops={[[0, "#050A1E"], [55, "#14244A"], [100, "#070A12"]]} />
    <Cam t={t} k={[[54.1, 540, 700, 0.6], [58.0, 540, 1000, 0.75], [62.2, 540, 1250, 0.85]]}>
      <Host t={t} dens={1.2} y0={-500} y1={900} />
      {[0, 1, 2, 3, 4].map((i) => <Angel key={i} x={140 + i * 200} y={700 + (i % 2) * 60} s={0.5} t={t} sword={0.8} />)}
      <path d="M-700 1500 Q 540 1420 1800 1500 L 1800 2600 L -700 2600 Z" fill="#05070C" />
      <Olive x={120} y={1520} s={1.2} /><Olive x={980} y={1520} s={1.1} />
      <Person x={540} y={1500} s={0.9} p={POSE.kneel} rim={HALO} side={1} robe />
    </Cam>
  </g>) },
];

export const { C: ZKAngeles72, total: ZK47_TOTAL } = makeFilm({
  worlds, W, voice: "zk47/voz.mp3", songVol: 0,
  keys: ["angeles", "jesus", "noche", "arrestaron", "numero", "aterrador", "getsemani", "multitud", "espadas", "antorchas", "judas", "pedro", "espada", "oreja", "detuvo", "padre", "legiones", "legion", "romana", "soldados", "angel", "noche", "cuenta", "punado", "llamo", "ataran", "golpearan", "cruz", "salvarse", "ti", "palabra", "callado"],
});
