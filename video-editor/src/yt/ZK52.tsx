import React from "react";
import d from "../../public/zk52/voz.json";
import { makeFilm, World, Cam, Person, POSE, Sea, Embers, io, io3, rnd, flashAt } from "./ZKC";
import { Hand, Shock } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Soft } from "./CineFX";

// ZK52 · ¿Cómo se ve Jesús hoy, según la Biblia? (Apocalipsis 1:10-18). Patrón ganador: figura luminosa centrada + dato oculto.
// Cine (skill cine-visual): empezar en negro, luz motivada (el propio rostro es la fuente), contrapicado para el poder,
// picado para Juan caído, paleta extremos (oro-fuego / azul noche) + acento: brasa de los ojos. Rima: abre y cierra con la misma figura.
const FIX: Record<string, string> = { "Olvide": "Olvida", "1.": "uno." };
const W = (d as { w: string; s: number; e: number }[]).map((x) => ({ ...x, w: FIX[x.w] ?? x.w }));
const GOLD = "#FFD98A", HOT = "#FFF6E0", FIRE = "#FF7A1A", NAVY = "#050A18", BRONZE = "#E89A40", ROBE = "#F2EEE6";

const Night: React.FC<{ t: number; seed: number; warm?: boolean }> = ({ t, seed, warm }) => warm
  ? <CineSky t={t} top="#0A0604" mid="#2A1608" low="#5A3410" c1={[0.3, 0.2, 0.1]} c2={[0.6, 0.4, 0.2]} seed={seed} speed={10} />
  : <CineSky t={t} top="#02040A" mid="#0A1428" low="#16243A" c1={[0.12, 0.16, 0.26]} c2={[0.26, 0.32, 0.44]} seed={seed} speed={12} />;

// Jesús glorificado: túnica hasta los pies, cinto de oro al pecho, cabello blanco, rostro = fuente de luz (sin rasgos dibujados),
// ojos = dos brasas, espada de luz de dos filos desde la boca, pies de bronce incandescente, siete estrellas en la diestra.
const Glorified: React.FC<{ x: number; y: number; s?: number; t: number; blaze?: number; eyes?: number; sword?: number; stars?: number; feet?: number; o?: number }> = ({ x, y, s = 1, t, blaze = 1, eyes = 1, sword = 0, stars = 1, feet = 1, o = 1 }) => {
  const sway = Math.sin(t * 0.8) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <Soft cx={0} cy={-520} rx={900 * blaze + 200} ry={1100 * blaze + 200} c={GOLD} o={0.16 * blaze} />
      {/* túnica */}
      <path d={`M-120 -560 C -200 -300 -240 -80 ${-290 + sway} 300 L ${290 + sway} 300 C 240 -80 200 -300 120 -560 Z`} fill={ROBE} stroke="#7A6E5A" strokeWidth={4} />
      <path d={`M-120 -560 C -200 -300 -240 -80 ${-290 + sway} 300 L -150 300 C -130 -80 -110 -300 -60 -560 Z`} fill="#C8C0B0" opacity={0.55} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-180 + i * 70} -200 Q ${-200 + i * 75 + sway} 100 ${-230 + i * 92 + sway} 300`} stroke="#B8AE9C" strokeWidth={3} fill="none" opacity={0.5} />)}
      {/* cinto de oro al pecho */}
      <rect x={-150} y={-470} width={300} height={34} rx={8} fill={GOLD} /><rect x={-150} y={-470} width={300} height={8} fill="#FFF4C8" />
      {/* brazos y mano derecha con siete estrellas */}
      <path d="M120 -520 Q 240 -420 300 -300" stroke={ROBE} strokeWidth={70} strokeLinecap="round" fill="none" />
      <circle cx={310} cy={-290} r={34} fill="#F4E2C8" />
      {Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2 + t * 0.6; return <g key={i} opacity={stars}><Soft cx={310 + Math.cos(a) * 70} cy={-290 + Math.sin(a) * 70} rx={26} ry={26} c={HOT} o={0.9} /><circle cx={310 + Math.cos(a) * 70} cy={-290 + Math.sin(a) * 70} r={6} fill="#FFFFFF" /></g>; })}
      <path d="M-120 -520 Q -220 -400 -250 -260" stroke={ROBE} strokeWidth={70} strokeLinecap="round" fill="none" />
      {/* cabeza: cabello blanco como lana y nieve, rostro como el sol */}
      <g transform="translate(0 -660)">
        <Soft cx={0} cy={0} rx={300 * blaze + 80} ry={300 * blaze + 80} c={HOT} o={0.32 * blaze} />
        {Array.from({ length: 22 }, (_, i) => { const a = -Math.PI + (i / 21) * Math.PI; return <g key={i}><path d={`M${Math.cos(a) * 70} ${Math.sin(a) * 80 + 10} q ${Math.cos(a) * 60 + Math.sin(t + i) * 8} ${60 + i % 3 * 20} ${Math.cos(a) * 40} ${150 + (i % 4) * 30}`} stroke="#F4F2EE" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.95} /><path d={`M${Math.cos(a) * 70} ${Math.sin(a) * 80 + 10} q ${Math.cos(a) * 60} ${60 + i % 3 * 20} ${Math.cos(a) * 40} ${150 + (i % 4) * 30}`} stroke="#A8A4A0" strokeWidth={3} fill="none" opacity={0.5} /></g>; })}
        <ellipse cx={0} cy={0} rx={78} ry={96} fill="#F6EBD8" />
        <Soft cx={0} cy={10} rx={110} ry={130} c="#FFFFFF" o={0.5 * Math.min(1, blaze)} />
        {/* ojos: dos llamas */}
        {[-30, 30].map((ex) => <g key={ex} opacity={eyes}><Soft cx={ex} cy={-6} rx={36} ry={22} c={FIRE} o={0.9} /><path d={`M${ex - 16} -4 Q ${ex} ${-30 - Math.sin(t * 9 + ex) * 6} ${ex + 16} -4 Q ${ex} 6 ${ex - 16} -4 Z`} fill="#FFE070" /></g>)}
        {/* espada de dos filos desde la boca */}
        {sword > 0 && <g opacity={sword} transform="translate(0 40)">
          <Soft cx={300 * sword} cy={0} rx={420 * sword} ry={50} c={HOT} o={0.7} />
          <path d={`M0 -16 L ${620 * sword} -6 L ${700 * sword} 0 L ${620 * sword} 6 L 0 16 Z`} fill="#F8FBFF" />
          <path d={`M0 0 L ${690 * sword} 0`} stroke="#FFFFFF" strokeWidth={3} />
        </g>}
      </g>
      {/* pies de bronce incandescente */}
      {[-90, 90].map((fx) => <g key={fx} transform={`translate(${fx + sway} 320)`} opacity={feet}>
        <Soft cx={0} cy={0} rx={160} ry={70} c={FIRE} o={0.6} />
        <path d="M-60 -24 L 60 -24 L 70 20 L -70 20 Z" fill={BRONZE} /><path d="M-60 -24 L 60 -24" stroke="#FFF0C8" strokeWidth={6} />
      </g>)}
    </g>
  );
};
// candelero de oro (siete en Ap 1:12)
const Lamp: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Soft cx={0} cy={-300} rx={90} ry={120} c={FIRE} o={0.5 + 0.1 * Math.sin(t * 7 + x)} />
    <path d={`M0 -300 q ${8 + Math.sin(t * 8 + x) * 5} -30 0 -60 q -8 30 0 60`} fill="#FFE080" />
    <rect x={-8} y={-290} width={16} height={290} fill={GOLD} /><path d="M-60 0 L 60 0 L 30 -30 L -30 -30 Z" fill={GOLD} />
    <rect x={-40} y={-300} width={80} height={14} rx={6} fill={GOLD} />
  </g>
);
// cuadro "de cuento": marco dorado con figura pastel suave; burn 0..1 lo quema
const Painting: React.FC<{ x: number; y: number; s?: number; burn?: number; t: number }> = ({ x, y, s = 1, burn = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-260} y={-340} width={520} height={680} fill="#6A4A1A" stroke="#C8A050" strokeWidth={26} />
    <rect x={-230} y={-310} width={460} height={620} fill="#C8D8E8" />
    <Soft cx={0} cy={-100} rx={200} ry={220} c="#FFF8E8" o={0.8} />
    <ellipse cx={0} cy={-120} rx={60} ry={76} fill="#E8C8A8" /><path d="M-70 -150 Q 0 -230 70 -150 L 80 -40 L -80 -40 Z" fill="#8A5A30" opacity={0.8} />
    <path d="M-150 300 Q -120 -20 0 -40 Q 120 -20 150 300 Z" fill="#F0E8F8" /><path d="M-60 -20 L 60 -20 L 90 300 L -90 300 Z" fill="#C83040" opacity={0.6} />
    {burn > 0 && <g>
      <path d={`M-230 ${310 - burn * 640} Q -100 ${280 - burn * 660} 0 ${300 - burn * 640} T 230 ${290 - burn * 650} L 230 310 L -230 310 Z`} fill="#0A0604" />
      {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={-230 + rnd(i) * 460} cy={300 - burn * 640 + Math.sin(t * 6 + i) * 6} r={6 + rnd(i + 1) * 10} fill={FIRE} opacity={0.9 * (1 - burn * 0.5)} />)}
      <Soft cx={0} cy={300 - burn * 640} rx={300} ry={60} c={FIRE} o={0.8 * (1 - io(burn, 0.9, 1))} />
    </g>}
  </g>
);
const Patmos: React.FC<{ t: number; y?: number }> = ({ t, y = 1500 }) => (
  <g>
    <Sea y={y} t={t} c1="#0A1A2A" c2="#020608" rough={1.4} line="#6A8AA8" />
    <path d={`M-200 ${y + 40} L 120 ${y - 220} L 260 ${y - 140} L 420 ${y - 300} L 640 ${y - 120} L 900 ${y - 60} L 1300 ${y + 40} Z`} fill="#06080C" />
    <path d={`M120 ${y - 220} L 260 ${y - 140} L 420 ${y - 300}`} stroke="#3A4A60" strokeWidth={4} fill="none" />
  </g>
);

const worlds: World[] = [
  // 1 · 0–3.1 · GANCHO: contrapicado de la figura enorme con el rostro como sol, candeleros alrededor; negro absoluto alrededor.
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 540, 960, 0.78], [3.1, 540, 900, 0.86]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020306" />
      <GodRays x={540} y={300} t={t} dir={-Math.PI / 2} spread={3} n={16} c={GOLD} o={0.55} />
      {[-120, 140, 920, 1200].map((lx, i) => <Lamp key={i} x={lx} y={1700 - (i % 2) * 60} s={1.1} t={t} />)}
      <Glorified x={540} y={1450} s={1.15} t={t} />
      <Embers t={t} n={50} c={FIRE} />
    </Cam>
  </g>) },
  // 2 · 3.1–5.7 · "Olvida el cuadro de Jesús que tienes en tu casa": el cuadro suave en una pared oscura; empieza a arder.
  { at: 3.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[3.1, 540, 900, 1.0], [5.7, 540, 900, 1.12]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#120C08" />
      <Soft cx={540} cy={600} rx={700} ry={500} c="#FFD9A0" o={0.18} />
      <Painting x={540} y={900} s={1.1} t={t} burn={io(t, 4.6, 5.7) * 0.4} />
    </Cam>
  </g>) },
  // 3 · 5.7–8.7 · "La Biblia dice cómo se ve hoy": el cuadro termina de arder; detrás, una luz real se abre paso.
  { at: 5.7, draw: (lt, t) => { const b = io3(t, 5.7, 7.6); return (<g>
    <Cam t={t} k={[[5.7, 540, 900, 1.12], [8.7, 540, 880, 1.25]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#060404" />
      <GodRays x={540} y={880} t={t} dir={-Math.PI / 2} spread={3.1} n={18} c={HOT} o={b} />
      <Painting x={540} y={900} s={1.1} t={t} burn={0.4 + 0.6 * b} />
      <Soft cx={540} cy={880} rx={500 * b + 1} ry={700 * b + 1} c={HOT} o={b * 0.8} />
    </Cam>
  </g>); } },
  // 4 · 8.7–12.2 · "Y el que lo vio cayó al suelo como muerto": PICADO, un hombre cae de bruces ante un resplandor que llena el cuadro.
  { at: 8.7, draw: (lt, t) => { const f = io3(t, 9.4, 10.6); return (<g>
    <Cam t={t} k={[[8.7, 540, 1100, 0.9], [12.2, 540, 1150, 1.0]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0806" />
      <Soft cx={540} cy={200} rx={1100} ry={800} c={HOT} o={0.9} />
      <path d="M-900 1500 L 1980 1500 L 1980 2800 L -900 2800 Z" fill="#1A140E" />
      <Person x={540} y={1450} s={1.5} p={f < 0.5 ? POSE.kneel : POSE.lie} rim={GOLD} robe />
      <Shock x={540} y={1500} p={io(t, 10.4, 11.4)} c={GOLD} r={800} flat={0.2} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 9.6, 0.3) * 0.6} />
  </g>); } },
  // 5 · 12.2–14.8 · "Fue Juan, su mejor amigo": anciano Juan sentado en la roca de Patmos, de noche, viento en el manto.
  { at: 12.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[12.2, 520, 1250, 1.1], [14.8, 540, 1220, 1.2]]}>
      <Night t={t} seed={201} />
      <circle cx={820} cy={420} r={70} fill="#E8F0F8" /><Soft cx={820} cy={420} rx={300} ry={300} c="#BFD8F0" o={0.35} />
      <Patmos t={t} />
      <Person x={430} y={1290} s={0.9} p={POSE.sit} rim="#BFD8F0" robe hood />
      <Haze t={t} y={1400} c="#4A6A8A" o={0.4} />
    </Cam>
  </g>) },
  // 6 · 14.8–17.1 · "Apocalipsis, capítulo uno": PLANO GENERAL de la isla en el mar abierto; Juan diminuto.
  { at: 14.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[14.8, 540, 1300, 0.5], [17.1, 540, 1260, 0.56]]}>
      <Night t={t} seed={202} />
      <Patmos t={t} y={1400} />
      <Person x={500} y={1190} s={0.25} p={POSE.sit} rim="#BFD8F0" robe hood />
      <Motes t={t} c="#BFD8F0" n={30} rise={10} />
    </Cam>
  </g>) },
  // 7 · 17.1–21.3 · "una voz detrás de él, fuerte como una trompeta": de frente a Juan; detrás crece una pared de luz y ondas de sonido.
  { at: 17.1, draw: (lt, t) => { const v = io(t, 17.6, 19.6); return (<g>
    <Cam t={t} k={[[17.1, 540, 1150, 1.1], [21.3, 540, 1100, 1.25]]}>
      <Night t={t} seed={203} />
      <Soft cx={540} cy={800} rx={1200 * v + 1} ry={900 * v + 1} c={GOLD} o={0.7 * v} />
      {[0, 1, 2].map((i) => <Shock key={i} x={540} y={820} p={((t - 17.6) * 0.5 + i / 3) % 1 * v} c={HOT} r={1100} flat={0.55} />)}
      <Patmos t={t} />
      <Person x={540} y={1290} s={1.0} p={POSE.sit} rim={GOLD} robe hood />
    </Cam>
  </g>); } },
  // 8 · 21.3–24.4 · "Se da vuelta… y lo ve": por encima del hombro de Juan (silueta en primer término), la figura aparece en un destello.
  { at: 21.3, draw: (lt, t) => { const r = io3(t, 22.6, 23.4); return (<g>
    <Cam t={t} k={[[21.3, 540, 1000, 0.85], [24.4, 540, 950, 0.95]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#03050A" />
      <g opacity={r}><GodRays x={540} y={600} t={t} dir={-Math.PI / 2} spread={3} n={14} c={GOLD} o={0.6} /><Glorified x={540} y={1420} s={0.95} t={t} /></g>
      <path d="M-200 2100 Q -150 1500 200 1350 Q 420 1300 520 1500 L 700 2100 Z" fill="#010203" />
      <Soft cx={300} cy={1380} rx={260} ry={60} c={GOLD} o={0.4 * r} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 22.6, 0.5) * 0.8} />
  </g>); } },
  // 9 · 24.4–27.3 · "Su cabello, blanco como la nieve": MACRO en claroscuro: mechones blancos que se mueven contra el negro, nieve.
  { at: 24.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[24.4, 540, 900, 1.0], [27.3, 540, 960, 1.12]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020306" />
      <Soft cx={760} cy={500} rx={500} ry={600} c={HOT} o={0.25} />
      {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${100 + i * 22} ${200 + (i % 5) * 20} C ${200 + i * 22 + Math.sin(t * 1.2 + i) * 40} 700 ${100 + i * 24 + Math.sin(t + i * 0.4) * 60} 1200 ${160 + i * 22} ${1700 + (i % 3) * 60}`} stroke={i % 4 ? "#E8E6E2" : "#FFFFFF"} strokeWidth={4 + (i % 3) * 3} fill="none" opacity={0.35 + (i % 5) * 0.12} />)}
      <Motes t={t} c="#FFFFFF" n={70} rise={-40} />
    </Cam>
  </g>) },

  // 10 · 27.3–29.7 · "Sus ojos, como llamas de fuego": NEGRO; solo el contorno dorado del rostro y dos llamas vivas. Acento de color.
  { at: 27.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[27.3, 540, 900, 1.0], [29.7, 540, 900, 1.25]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#050200" />
      <path d="M300 700 Q 300 400 540 380 Q 780 400 780 700 Q 780 1100 540 1240 Q 300 1100 300 700 Z" fill="none" stroke={GOLD} strokeWidth={3} opacity={0.5} />
      {[-120, 120].map((ex) => <g key={ex} transform={`translate(${540 + ex} 820)`}>
        <Soft cx={0} cy={0} rx={150} ry={90} c={FIRE} o={0.75} />
        <path d={`M-70 10 Q -30 ${-90 - Math.sin(t * 9 + ex) * 25} 0 ${-120 - Math.sin(t * 7 + ex) * 30} Q 30 ${-80 - Math.cos(t * 8 + ex) * 25} 70 10 Q 0 50 -70 10 Z`} fill="#FFB030" />
        <path d={`M-36 10 Q -10 ${-50 - Math.sin(t * 11 + ex) * 15} 0 ${-70 - Math.sin(t * 9 + ex) * 15} Q 14 -40 36 10 Q 0 30 -36 10 Z`} fill="#FFF4C0" />
      </g>)}
      <Embers t={t} n={30} c={FIRE} y0={1100} />
    </Cam>
  </g>) },

  // 11 · 29.7–33.0 · "Sus pies, como bronce ardiendo en un horno": CONTRAPICADO a ras de suelo, calor, brasas.
  { at: 29.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[29.7, 540, 1420, 2.4], [33.0, 560, 1420, 2.7]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0402" />
      <Soft cx={540} cy={1500} rx={800} ry={300} c={FIRE} o={0.6} />
      <Glorified x={540} y={1100} s={1} t={t} blaze={0.4} />
      <Embers t={t} n={90} c={FIRE} y0={1600} />
    </Cam>
  </g>) },
  // 12 · 33.0–36.4 · "Su voz, como el ruido de muchas aguas": cortina de agua que cae a sus espaldas y ondas de luz.
  { at: 33.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[33.0, 540, 1000, 0.7], [36.4, 540, 980, 0.8]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#02060C" />
      {Array.from({ length: 34 }, (_, i) => <path key={i} d={`M${-100 + i * 40} -600 L ${-100 + i * 40 + Math.sin(t * 3 + i) * 14} 2600`} stroke="#9AC8E8" strokeWidth={6 + (i % 4) * 4} opacity={0.12 + 0.08 * Math.sin(t * 5 + i)} />)}
      <Glorified x={540} y={1420} s={0.9} t={t} />
      {[0, 1, 2].map((i) => <Shock key={i} x={540} y={830} p={((t - 33) * 0.7 + i / 3) % 1} c="#CFE8FF" r={1200} flat={0.9} />)}
    </Cam>
  </g>) },
  // 13 · 36.4–39.6 · "De su boca sale una espada afilada de dos filos": PERFIL en silueta con borde de oro; la hoja de luz se extiende.
  { at: 36.4, draw: (lt, t) => { const k = io3(t, 36.6, 37.8); return (<g>
    <Cam t={t} k={[[36.4, 500, 960, 1.0], [39.6, 620, 960, 1.05]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020306" />
      <Soft cx={300} cy={700} rx={500} ry={700} c={GOLD} o={0.25} />
      <path d="M300 700 Q 300 400 540 380 Q 780 400 780 700 Q 780 1100 540 1240 Q 300 1100 300 700 Z" fill="#000000" stroke={GOLD} strokeWidth={4} opacity={0.9} />
      {[-120, 120].map((ex) => <g key={ex}><Soft cx={540 + ex} cy={820} rx={90} ry={50} c={FIRE} o={0.5} /><ellipse cx={540 + ex} cy={820} rx={34} ry={14} fill="#FFB030" /></g>)}
      <g transform="translate(540 1040)"><Soft cx={360 * k} cy={0} rx={520 * k + 1} ry={60} c={HOT} o={0.8} /><path d={`M0 -18 L ${760 * k} -6 L ${860 * k} 0 L ${760 * k} 6 L 0 18 Z`} fill="#F8FBFF" /><path d={`M0 0 L ${850 * k} 0`} stroke="#FFFFFF" strokeWidth={3} /></g>
    </Cam>
    <rect width={1080} height={1920} fill="#FFFFFF" opacity={flashAt(t, 37.8, 0.2) * 0.4} />
  </g>); } },

  // 14 · 39.6–43.5 · "Y su rostro brilla como el sol del mediodía": la luz crece hasta casi blanco; Juan se cubre, en silueta.
  { at: 39.6, draw: (lt, t) => { const s = io(t, 40.2, 42.6); return (<g>
    <Cam t={t} k={[[39.6, 540, 900, 0.8], [43.5, 540, 850, 0.9]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#06050A" />
      <Glorified x={540} y={1450} s={1} t={t} blaze={1 + s * 1.5} />
      <Soft cx={540} cy={800} rx={2000 * s + 1} ry={2000 * s + 1} c="#FFFFFF" o={s * 0.85} />
      <Person x={300} y={1800} s={0.8} p={POSE.raise} fill="#020202" />
    </Cam>
  </g>); } },
  // 15 · 43.5–48.6 · "caminó con él tres años… se recostó en su pecho": RECUERDO cálido, cena a la luz de una lámpara; Juan reclinado.
  { at: 43.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[43.5, 540, 1100, 0.9], [48.6, 540, 1080, 1.1]]}>
      <Night t={t} seed={204} warm />
      <Soft cx={540} cy={1000} rx={700} ry={500} c="#FFB060" o={0.5} />
      <rect x={140} y={1180} width={800} height={40} rx={10} fill="#3A2010" />
      <Lamp x={540} y={1180} s={0.5} t={t} />
      <Person x={460} y={1180} s={0.95} p={POSE.sit} rim="#FFB060" robe />
      <Person x={620} y={1200} s={0.9} p={{ ...POSE.sit, tr: -30, hd: -40 }} rim="#FFB060" robe />
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#3A2008" opacity={0.15} />
    </Cam>
  </g>) },
  // 16 · 48.6–51.8 · "Pero esta vez no pudo ni mantenerse de pie": vuelve el azul frío; las rodillas de Juan ceden (contrapicado bajo).
  { at: 48.6, draw: (lt, t) => { const k = io3(t, 49.6, 51.4); return (<g>
    <Cam t={t} k={[[48.6, 540, 1300, 1.3], [51.8, 540, 1350, 1.4, -4]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#04060C" />
      <Soft cx={540} cy={500} rx={900} ry={700} c={HOT} o={0.7} />
      <path d="M-900 1600 L 1980 1600 L 1980 2800 L -900 2800 Z" fill="#0A0C12" />
      <Person x={540} y={1600} s={1.2} p={k < 0.5 ? POSE.stand : POSE.kneel} rim={HOT} robe />
    </Cam>
  </g>); } },
  // 17 · 51.8–55.0 · "Cayó a sus pies como muerto": PICADO CENITAL; Juan tendido ante los pies de bronce. Quietud total.
  { at: 51.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[51.8, 540, 1300, 0.9], [55.0, 540, 1300, 0.95]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0C0A08" />
      <Soft cx={540} cy={700} rx={900} ry={600} c={GOLD} o={0.45} />
      {[-90, 90].map((fx) => <g key={fx} transform={`translate(${540 + fx} 900)`}><Soft cx={0} cy={0} rx={160} ry={80} c={FIRE} o={0.6} /><path d="M-60 -24 L 60 -24 L 70 20 L -70 20 Z" fill={BRONZE} /></g>)}
      <path d="M-200 920 L 1280 920 L 1280 2800 L -200 2800 Z" fill="#14100C" />
      <Person x={540} y={1250} s={1.1} p={POSE.lie} rim={GOLD} robe />
    </Cam>
  </g>) },
  // 18 · 55.0–57.5 · "Y aquí pasa lo que casi nadie nota": oscuridad, un solo destello que respira; acercamiento lento.
  { at: 55.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[55.0, 540, 960, 1.0], [57.5, 540, 960, 1.3]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#010102" />
      <Soft cx={540} cy={960} rx={160 + Math.sin(t * 3) * 30} ry={160 + Math.sin(t * 3) * 30} c={GOLD} o={0.6} />
      <circle cx={540} cy={960} r={10} fill="#FFFFFF" />
    </Cam>
  </g>) },
  // 19 · 57.5–63.1 · "el que hace temblar la tierra… pone su mano derecha sobre Juan": la tierra se agrieta; una mano de luz desciende suave.
  { at: 57.5, draw: (lt, t) => { const q = io(t, 58.6, 60.0) * (1 - io(t, 60.3, 60.9)); const h = io3(t, 60.6, 62.4); return (<g>
    <Cam t={t} k={[[57.5, 540 + Math.sin(t * 40) * 10 * q, 1200, 0.9], [63.1, 540, 1250, 1.05]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0806" />
      <Soft cx={540} cy={500} rx={1000} ry={700} c={GOLD} o={0.4} />
      <path d="M-900 1500 L 1980 1500 L 1980 2800 L -900 2800 Z" fill="#14100C" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${540} 1500 l ${(rnd(i) - 0.5) * 900 * io(t, 58.4, 60)} ${rnd(i + 1) * 300}`} stroke={FIRE} strokeWidth={4} opacity={0.6} />)}
      <Person x={540} y={1500} s={1.0} p={POSE.lie} rim={GOLD} robe />
      <g transform={`translate(0 ${-600 * (1 - h)})`}><Soft cx={560} cy={1270} rx={220} ry={150} c={HOT} o={0.35 * h} /><Hand x={560} y={1290} s={1.0} rot={180} curl={0.2} spread={1.0} fill="#F4E2C8" rim={GOLD} /></g>
    </Cam>
  </g>); } },
  // 20 · 63.1–68.2 · "No tengas miedo. Yo soy el primero y el último": Juan levanta el rostro; la luz pasa de cegadora a cálida.
  { at: 63.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[63.1, 540, 1200, 1.3], [68.2, 540, 1150, 1.5]]}>
      <Night t={t} seed={205} warm />
      <Soft cx={540} cy={800} rx={800} ry={700} c="#FFC870" o={0.55} />
      <Person x={540} y={1450} s={1.2} p={POSE.kneel} rim="#FFC870" robe />
      <Motes t={t} c={GOLD} n={40} rise={30} />
    </Cam>
  </g>) },
  // 21 · 68.2–72.4 · "Estuve muerto… y mira: vivo para siempre": una mano abierta con la marca del clavo que se enciende; amanecer detrás.
  { at: 68.2, draw: (lt, t) => { const g = io(t, 69.4, 71.0); return (<g>
    <Cam t={t} k={[[68.2, 540, 1000, 1.0], [72.4, 540, 960, 1.15]]}>
      <CineSky t={t} top="#0A1020" mid="#4A3A3A" low="#FFC080" c1={[0.3, 0.3, 0.35]} c2={[0.95, 0.75, 0.5]} seed={206} />
      <GodRays x={540} y={1600} t={t} dir={-Math.PI / 2} spread={2} n={12} c={GOLD} o={0.4 + 0.4 * g} />
      <Hand x={540} y={1250} s={1.1} rot={0} spread={1.1} fill="#E8D2B4" rim={GOLD} />
      <Soft cx={540} cy={1150} rx={90} ry={90} c={FIRE} o={0.3 + 0.6 * g} /><circle cx={540} cy={1150} r={12} fill="#4A1206" />
    </Cam>
  </g>); } },

  // 22 · 72.4–75.0 · "Te enseñaron un Jesús tierno": RIMA con la escena 2: el cuadro suave, intacto.
  { at: 72.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[72.4, 540, 900, 1.15], [75.0, 540, 900, 1.05]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#120C08" />
      <Soft cx={540} cy={600} rx={700} ry={500} c="#FFD9A0" o={0.18} />
      <Painting x={540} y={900} s={1.1} t={t} />
    </Cam>
  </g>) },
  // 23 · 75.0–79.4 · "también es tierno… pero hace caer a los hombres al suelo": la cámara se abre y revela la figura gigante; hombres postrados.
  { at: 75.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[75.0, 540, 1100, 0.6], [79.4, 540, 1050, 0.7]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020306" />
      <GodRays x={540} y={500} t={t} dir={-Math.PI / 2} spread={3} n={16} c={GOLD} o={0.6} />
      <Glorified x={540} y={1500} s={1.1} t={t} />
      {[180, 360, 720, 900].map((px, i) => <Person key={i} x={px} y={1900} s={0.5} p={io(t, 76.8 + i * 0.15, 77.6 + i * 0.15) > 0.5 ? POSE.lie : POSE.kneel} rim={GOLD} robe />)}
    </Cam>
  </g>) },
  // 24 · 79.4–fin · "Y aun así, te pone la mano encima": RIMA con el cuadro 1, ahora la mano baja sobre el hombro de alguien como tú; funde a negro.
  { at: 79.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[79.4, 540, 1100, 0.9], [82.6, 540, 1150, 1.05]]}>
      <Night t={t} seed={207} warm />
      <Soft cx={540} cy={700} rx={900} ry={800} c={GOLD} o={0.5} />
      <Person x={540} y={1550} s={1.1} p={POSE.kneel} rim={GOLD} />
      <Hand x={600} y={1260 + 120 * (1 - io3(t, 79.6, 80.8))} s={0.95} rot={180} curl={0.2} spread={1} fill="#F4E2C8" rim={GOLD} />
    </Cam>
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 82.0, 82.6)} />
  </g>) },
];

export const { C: ZKJesusHoy, total: ZK52_TOTAL } = makeFilm({
  worlds, W, voice: "zk52/voz.mp3", songVol: 0, cine: true, hits: [9.6, 22.6, 60.0],
  keys: ["jesus", "biblia", "cuadro", "muerto", "juan", "amigo", "apocalipsis", "trompeta", "cabello", "nieve", "ojos", "fuego", "pies", "bronce", "voz", "aguas", "espada", "rostro", "sol", "pecho", "cayo", "nadie", "mano", "miedo", "primero", "ultimo", "vivo", "siempre", "tierno", "suelo", "encima"],
});
