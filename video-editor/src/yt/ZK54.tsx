import React from "react";
import d from "../../public/zk54/voz.json";
import { makeFilm, World, Cam, Person, POSE, Embers, io, io3, rnd, flashAt, Lightning, Fire, Smoke } from "./ZKC";
import { Shock, Warrior, Hand } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Soft } from "./CineFX";
import { Michael } from "./ZK53";

// ZK54 · Un solo ángel (2 Reyes 19). Enemigo: el "angelito con arpa" de las estampitas.
// Cine: escala (una sola luz contra un mar de antorchas), contrapicado para el rey soberbio, picado para el campamento caído,
// silencio total cuando sale el ángel, rima de apertura y cierre (la misma luz sobre la colina).
// Paleta: noche azul acero + brasas naranja del campamento; acento blanco frío del ángel; rojo sangre solo para Asiria.
const W = d as { w: string; s: number; e: number }[];
const ICE = "#DDEBFF", HOT = "#FFF6E6", EMB = "#FF8A3A", BLOOD = "#B01A14", GOLD = "#FFD98A";

const Night: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <CineSky t={t} top="#01030A" mid="#081226" low="#1E2A44" c1={[0.1, 0.14, 0.24]} c2={[0.26, 0.32, 0.46]} seed={seed} speed={18} />;
const Blood: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <CineSky t={t} top="#0A0204" mid="#3A0A08" low="#8A2A10" c1={[0.36, 0.08, 0.05]} c2={[0.8, 0.3, 0.1]} seed={seed} speed={30} />;
const Dawn: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <CineSky t={t} top="#1A2030" mid="#6A5A60" low="#E8A070" c1={[0.5, 0.42, 0.44]} c2={[0.95, 0.7, 0.5]} seed={seed} speed={8} />;

// el ángel del Señor: columna de luz blanca, alas largas hechas de hilos de luz (no plumas: distinto de Miguel), sin rostro.
const Angel: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; open?: number }> = ({ x, y, s = 1, t, o = 1, open = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Soft cx={0} cy={-500} rx={600} ry={900} c={ICE} o={0.35} />
    {[-1, 1].map((sd) => <g key={sd} transform={`scale(${sd} 1) translate(0 -640) rotate(${-70 + (1 - open) * 60 + Math.sin(t * 1.6) * 2})`}>
      {Array.from({ length: 22 }, (_, i) => { const L = 420 + i * 40; const a = -0.5 + i * 0.045; return <path key={i} d={`M0 0 Q ${L * 0.45} ${Math.sin(a) * L * 0.4 - 80} ${L} ${Math.sin(a) * L}`} stroke={HOT} strokeWidth={7 + (i % 4) * 2} fill="none" opacity={0.45 + (i % 5) * 0.1} />; })}
    </g>)}
    <path d="M-120 -700 Q -170 -200 -230 0 L 230 0 Q 170 -200 120 -700 Q 0 -760 -120 -700 Z" fill="#F2F7FF" />
    <path d="M-60 -650 Q -80 -300 -110 0 M60 -650 Q 80 -300 110 0" stroke="#B8CCE8" strokeWidth={4} fill="none" opacity={0.6} />
    <g transform="translate(0 -800)"><ellipse rx={62} ry={76} fill="#FFFFFF" /><Soft cx={0} cy={0} rx={200} ry={200} c={HOT} o={0.9} /></g>
  </g>
);
// campamento asirio: tiendas y antorchas que se pierden en el horizonte
const Camp: React.FC<{ t: number; y?: number; lit?: number; rows?: number }> = ({ t, y = 1300, lit = 1, rows = 9 }) => (
  <g>{Array.from({ length: rows }, (_, r) => { const yy = y + r * r * 14 + r * 40, sc = 0.25 + r * 0.12; return <g key={r}>{Array.from({ length: 14 - r }, (_, i) => { const xx = -300 + (i + (r % 2) * 0.5) * (1700 / (14 - r)) + rnd(r * 30 + i) * 40; return <g key={i}>
    <path d={`M${xx - 60 * sc} ${yy} L ${xx} ${yy - 90 * sc} L ${xx + 60 * sc} ${yy} Z`} fill="#0A0A10" />
    <Soft cx={xx + 80 * sc} cy={yy - 10} rx={70 * sc + 6} ry={50 * sc + 4} c={EMB} o={lit * (0.55 + 0.35 * Math.sin(t * 7 + i * 3 + r))} />
    <circle cx={xx + 80 * sc} cy={yy - 10} r={6 * sc + 1.5} fill="#FFD080" opacity={lit} />
  </g>; })}</g>; })}</g>
);
const Walls: React.FC<{ y: number; c?: string; rim?: string }> = ({ y, c = "#0C0A10", rim }) => (
  <g>
    <path d={`M140 ${y} L 140 ${y - 160} ${Array.from({ length: 16 }, (_, i) => `L ${140 + i * 50} ${y - 160 - (i % 2) * 30} L ${165 + i * 50} ${y - 160 - (i % 2) * 30}`).join(" ")} L 940 ${y - 160} L 940 ${y} Z`} fill={c} />
    <path d={`M420 ${y - 160} L 420 ${y - 300} L 540 ${y - 360} L 660 ${y - 300} L 660 ${y - 160} Z`} fill={c} />
    {rim && <path d={`M140 ${y - 160} L 940 ${y - 160}`} stroke={rim} strokeWidth={3} opacity={0.7} />}
  </g>
);
// ídolo de piedra (toro alado asirio, de frente): ojos que brillan; puede agrietarse.
const Idol: React.FC<{ x: number; y: number; s?: number; t: number; crack?: number; eyes?: number }> = ({ x, y, s = 1, t, crack = 0, eyes = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 140} -760 L ${sd * 560} -1020 L ${sd * 520} -820 L ${sd * 600} -760 L ${sd * 480} -600 L ${sd * 160} -420 Z`} fill="#2A2018" stroke="#5A4630" strokeWidth={3} transform={`translate(${sd * crack * 120} ${crack * 260}) rotate(${sd * crack * 14})`} />)}
    <g transform={`translate(${-crack * 30} ${crack * 120})`}><path d="M-200 0 L -230 -620 L 230 -620 L 200 0 Z" fill="#3A2C20" /></g>
    <path d="M-150 -620 L -170 -980 Q 0 -1060 170 -980 L 150 -620 Z" fill="#4A3828" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-120 + i * 48} -900 L ${-120 + i * 48} -660`} stroke="#2A1E14" strokeWidth={10} />)}
    <path d="M-170 -980 L -150 -1120 L 150 -1120 L 170 -980 Z" fill="#2A2018" />
    {[-60, 60].map((ex) => <g key={ex}><Soft cx={ex} cy={-930} rx={60} ry={40} c="#FF4A1A" o={eyes * (0.7 + 0.3 * Math.sin(t * 4))} /><ellipse cx={ex} cy={-930} rx={22} ry={10} fill="#FFB060" opacity={eyes} /></g>)}
    {crack > 0 && <path d={`M-10 -1120 L 20 -900 L -30 -700 L 40 -420 L -20 -120 L 10 0`} stroke="#FFB060" strokeWidth={6 + crack * 10} fill="none" opacity={crack} />}
  </g>
);
const King: React.FC<{ x: number; y: number; s?: number; p?: typeof POSE.stand; rim?: string }> = ({ x, y: y0, s = 1, p = POSE.sit, rim = "#FF6A30" }) => { const y = y0 + (p === POSE.sit ? 200 : p === POSE.kneel ? 140 : 0) * s; return (
  <g>
    <Person x={x} y={y0} s={s} p={p} rim={rim} robe />
    <path d={`M${x - 46 * s} ${y - 520 * s} L ${x - 50 * s} ${y - 600 * s} L ${x - 20 * s} ${y - 560 * s} L ${x} ${y - 620 * s} L ${x + 20 * s} ${y - 560 * s} L ${x + 50 * s} ${y - 600 * s} L ${x + 46 * s} ${y - 520 * s} Z`} fill={GOLD} />
  </g>
); };
const Scroll: React.FC<{ x: number; y: number; s?: number; open?: number; glow?: number }> = ({ x, y, s = 1, open = 1, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <Soft cx={0} cy={0} rx={500} ry={300} c={HOT} o={glow} />}
    <rect x={-300 * open} y={-170} width={600 * open + 1} height={340} fill="#E8D8B0" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-250 * open} ${-120 + i * 40} L ${(180 - (i % 3) * 60) * open} ${-120 + i * 40}`} stroke="#6A4A2A" strokeWidth={6} opacity={0.6} />)}
    {[-1, 1].map((sd) => <rect key={sd} x={sd * 300 * open - 24} y={-190} width={48} height={380} rx={20} fill="#8A6A3A" />)}
  </g>
);

const worlds: World[] = [
  // 1 · 0–2.7 · GANCHO: una sola luz en la colina contra un mar de antorchas enemigas. Relámpago.
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 540, 1000, 0.9], [2.7, 540, 980, 1.0]]}>
      <Night t={t} seed={541} />
      <Camp t={t} y={1250} lit={1} />
      <path d="M-300 1260 Q 300 1120 540 1100 Q 780 1120 1380 1260 L 1380 1300 L -300 1300 Z" fill="#04050A" />
      <Angel x={540} y={1110} s={0.62} t={t} />
      <Motes t={t} c={ICE} n={30} rise={30} />
    </Cam>
    <Lightning x={860} on={flashAt(t, 0.05, 0.45)} seed={54} />
  </g>) },
  // 2 · 2.7–6.9 · "lo dice con un número": PLANO GENERAL que se abre: filas infinitas de soldados con lanzas contra el cielo rojo.
  { at: 2.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[2.7, 540, 1100, 1.3], [6.9, 540, 1000, 0.62]]}>
      <Blood t={t} seed={542} />
      {Array.from({ length: 6 }, (_, r) => <g key={r}>{Array.from({ length: 12 + r * 2 }, (_, i) => <Warrior key={i} x={-500 + i * (2100 / (12 + r * 2)) + (r % 2) * 40} y={1200 + r * 110} s={0.12 + r * 0.05} rim={EMB} />)}</g>)}
      <Haze t={t} y={1300} c="#5A1A0A" o={0.5} />
      <Embers t={t} n={40} c={EMB} />
    </Cam>
  </g>) },
  // 3 · 6.9–10.5 · "Olvídate de los angelitos con arpa": la estampita rosa con el angelito… se quema desde el borde.
  { at: 6.9, draw: (lt, t) => { const b = io(t, 9.0, 10.4); return (<g>
    <Cam t={t} k={[[6.9, 540, 960, 1.0, -2], [10.5, 540, 960, 1.08, 1]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#060408" />
      <g opacity={1 - b}>
        <rect x={240} y={560} width={600} height={800} rx={20} fill="#F6DCE4" stroke={GOLD} strokeWidth={14} />
        <Soft cx={540} cy={900} rx={260} ry={260} c="#FFF6C8" o={0.8} />
        <circle cx={540} cy={860} r={70} fill="#F8D8C0" /><circle cx={540} cy={790} r={80} fill="none" stroke={GOLD} strokeWidth={8} />
        {[-1, 1].map((sd) => <ellipse key={sd} cx={540 + sd * 110} cy={930} rx={70} ry={40} fill="#FFFFFF" transform={`rotate(${sd * 30} ${540 + sd * 110} 930)`} />)}
        <path d="M480 940 Q 540 1150 600 940 Z" fill="#F8D8C0" />
        <path d="M620 960 Q 700 1040 640 1140 L 620 960" stroke={GOLD} strokeWidth={6} fill="none" />{Array.from({ length: 4 }, (_, i) => <path key={i} d={`M${626 + i * 6} ${970 + i * 10} L ${630 + i * 6} ${1120 - i * 10}`} stroke={GOLD} strokeWidth={2} />)}
      </g>
      <rect x={240} y={560 + (1 - b) * 800} width={600} height={b * 800} fill="#060408" />
      <path d={`M240 ${1360 - b * 800} Q 400 ${1330 - b * 800} 540 ${1370 - b * 800} Q 700 ${1330 - b * 800} 840 ${1360 - b * 800}`} stroke={EMB} strokeWidth={10 * (b > 0 && b < 1 ? 1 : 0)} fill="none" />
      {b > 0 && <Embers t={t} n={40} c={EMB} y0={1400 - b * 800} />}
    </Cam>
  </g>); } },
  // 4 · 10.5–13.2 · "Año 701 a.C.": amanecer en el desierto, las murallas de Jerusalén en la colina.
  { at: 10.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[10.5, 540, 1150, 0.8], [13.2, 540, 1100, 0.86]]}>
      <Dawn t={t} seed={543} />
      <path d="M-500 1500 Q 540 1150 1580 1500 L 1580 2600 L -500 2600 Z" fill="#2A1A14" />
      <Walls y={1300} c="#1A1210" rim="#FFC890" />
      <Haze t={t} y={1450} c="#E8B080" o={0.35} />
      <Motes t={t} c="#FFE0B0" n={30} />
    </Cam>
  </g>) },
  // 5 · 13.2–17.8 · "el ejército de Asiria rodea Jerusalén": PICADO cenital: la ciudad al centro, anillo de fuegos alrededor.
  { at: 13.2, draw: (lt, t) => { const r = io3(t, 13.4, 17.0); return (<g>
    <Cam t={t} k={[[13.2, 540, 960, 1.15, 0], [17.8, 540, 960, 0.95, 8]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0C0A08" />
      <Soft cx={540} cy={960} rx={300} ry={300} c="#C8A070" o={0.3} />
      <rect x={400} y={820} width={280} height={280} fill="#2A2018" stroke="#C8A070" strokeWidth={6} />
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={430 + (i % 3) * 80} y={850 + Math.floor(i / 3) * 110} width={60} height={70} fill="#1A140E" />)}
      {Array.from({ length: 120 }, (_, i) => { const a = (i / 120) * Math.PI * 2 + rnd(i) * 0.05, R = (420 + rnd(i + 3) * 380) * (0.6 + 0.4 * r); return <g key={i} opacity={io(t, 13.3 + (i % 40) * 0.06, 13.6 + (i % 40) * 0.06)}><Soft cx={540 + Math.cos(a) * R} cy={960 + Math.sin(a) * R} rx={26} ry={26} c={EMB} o={0.8} /><circle cx={540 + Math.cos(a) * R} cy={960 + Math.sin(a) * R} r={6} fill="#FFD080" /></g>; })}
    </Cam>
  </g>); } },
  // 6 · 17.8–20.4 · "ya habían arrasado ciudad tras ciudad": horizonte con ciudades ardiendo una tras otra.
  { at: 17.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[17.8, 300, 1100, 0.9], [20.4, 780, 1100, 0.9]]}>
      <Blood t={t} seed={544} />
      <path d="M-800 1350 L 1900 1350 L 1900 2600 L -800 2600 Z" fill="#0A0606" />
      {Array.from({ length: 5 }, (_, i) => <g key={i} opacity={io(t, 17.9 + i * 0.45, 18.3 + i * 0.45)}><Walls y={1350} c="#100808" /><g transform={`translate(${-700 + i * 520} 0)`}><Fire x={540} y={1300} s={1.4} t={t + i} /><Smoke x={540} y={1100} t={t + i} c="#3A2A24" o={0.6} /></g></g>)}
    </Cam>
  </g>) },
  // 7 · 20.4–24.2 · "Su rey, Senaquerib, le manda una carta": CONTRAPICADO: el rey en su trono, rojo, el pergamino en la mano de un mensajero.
  { at: 20.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[20.4, 540, 1200, 0.85], [24.2, 540, 1100, 0.95]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0404" />
      <Soft cx={540} cy={800} rx={700} ry={700} c={BLOOD} o={0.5} />
      <path d="M220 1560 L 280 260 L 800 260 L 860 1560 Z" fill="#1A0A08" stroke={GOLD} strokeWidth={5} opacity={0.9} />
      <King x={540} y={1560} s={2.1} />
      <g transform={`translate(${1000 - io3(t, 22.0, 23.6) * 200} 1300)`}><Person x={0} y={260} s={0.9} p={POSE.carry} rim="#C8A070" /><Scroll x={0} y={-60} s={0.22} /></g>
    </Cam>
  </g>) },
  // 8 · 24.2–27.9 · "Ningún dios ha podido librar a nadie de mi mano": PRIMER PLANO: la mano del rey se cierra en puño ante el fuego.
  { at: 24.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[24.2, 540, 1000, 1.0], [27.9, 540, 980, 1.2]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#080202" />
      <Fire x={540} y={1500} s={3.2} t={t} />
      <Soft cx={540} cy={1100} rx={700} ry={500} c={EMB} o={0.5} />
      <Hand x={540} y={1000} s={2.6} curl={io3(t, 25.6, 26.9)} fill="#0A0404" rim="#FF7A30" />
    </Cam>
  </g>) },
  // 9 · 27.9–30.2 · "Ezequías no responde con espadas": una espada cae sobre la piedra (destello y polvo).
  { at: 27.9, draw: (lt, t) => { const f = io(t, 28.2, 29.0); return (<g>
    <Cam t={t} k={[[27.9, 540, 1100, 1.2], [30.2, 540, 1150, 1.3]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0C0A08" />
      <Soft cx={540} cy={600} rx={300} ry={600} c="#FFE0B0" o={0.4} />
      <path d="M-300 1450 L 1380 1450 L 1380 2600 L -300 2600 Z" fill="#1A1612" />
      <g transform={`translate(540 ${700 + f * 680}) rotate(${-80 + f * 170})`}><path d="M0 -20 L 380 -12 L 420 0 L 380 12 L 0 20 Z" fill="#C8CCD4" /><rect x={-90} y={-18} width={90} height={36} fill="#5A3A1A" /><rect x={-10} y={-60} width={20} height={120} fill={GOLD} /></g>
      <Shock x={540} y={1450} p={io3(t, 29.0, 29.8)} c="#FFE0B0" r={700} flat={0.2} />
    </Cam>
  </g>); } },
  // 10 · 30.2–36.0 · "toma la carta, entra al templo, la extiende delante de Dios… y ora": interior del templo, columnas, luz cenital.
  { at: 30.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[30.2, 540, 1100, 0.75], [36.0, 540, 1250, 1.05]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0E0A06" />
      {[-1, 1].map((sd) => Array.from({ length: 4 }, (_, i) => <rect key={`${sd}${i}`} x={540 + sd * (220 + i * 190) - 40} y={300 - i * 60} width={80 + i * 20} height={1300 + i * 120} fill="#1E160E" stroke="#5A4228" strokeWidth={2} />))}
      <GodRays x={540} y={-200} t={t} dir={Math.PI / 2} spread={0.35} n={8} c="#FFE6B8" o={0.6 + io(t, 33.5, 35.0) * 0.4} />
      <path d="M380 1350 L 700 1350 L 680 1420 L 400 1420 Z" fill="#3A2A18" />
      <Scroll x={540} y={1300} s={0.5} open={io3(t, 32.4, 33.6)} glow={io(t, 33.5, 35) * 0.5} />
      <Person x={540} y={1640} s={0.9} p={t < 34.6 ? POSE.kneel : POSE.pray} rim="#FFC890" robe />
      <Motes t={t} c="#FFE0B0" n={40} rise={20} />
    </Cam>
  </g>) },
  // 11 · 36.0–42.4 · "Esa misma noche salió el ángel del Señor. Uno solo. Sin ejército. Sin ruido.": SILENCIO. Una luz baja del cielo sobre el campamento dormido.
  { at: 36.0, draw: (lt, t) => { const dsc = io3(t, 36.4, 39.0); return (<g>
    <Cam t={t} k={[[36.0, 540, 900, 0.7], [42.4, 540, 1000, 0.95]]}>
      <Night t={t} seed={545} />
      <Camp t={t} y={1350} lit={0.7} rows={8} />
      <g transform={`translate(0 ${-900 + dsc * 900})`}><Soft cx={540} cy={1000} rx={200 + dsc * 200} ry={300 + dsc * 400} c={ICE} o={0.6} /><Angel x={540} y={1300} s={0.55} t={t} o={io(t, 38.6, 39.6)} open={io(t, 39.0, 41.0)} /></g>
      <Motes t={t} c={ICE} n={40} rise={-20} />
    </Cam>
  </g>); } },
  // 12 · 42.4–47.7 · "Y cuando amaneció… 185.000 soldados estaban muertos": PICADO al amanecer: lanzas caídas y cascos vacíos hasta el horizonte, humo.
  { at: 42.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[42.4, 540, 900, 0.7], [47.7, 540, 1150, 0.85]]}>
      <Dawn t={t} seed={546} />
      <path d="M-800 1000 L 1900 1000 L 1900 2800 L -800 2800 Z" fill="#2A1E18" />
      {Array.from({ length: 140 }, (_, i) => { const r = Math.floor(i / 14), y = 1020 + r * r * 12 + r * 30, x = -400 + (i % 14) * 140 + rnd(i) * 80, sc = 0.3 + r * 0.1; return <g key={i} transform={`translate(${x} ${y}) scale(${sc}) rotate(${rnd(i + 2) * 60 - 30})`}><path d="M-200 0 L 200 0" stroke="#0A0604" strokeWidth={12} /><path d="M200 0 L 240 -10 L 200 -20" fill="#C8B8A0" /><ellipse cx={-40} cy={-10} rx={50} ry={30} fill="#0A0604" stroke="#E8B898" strokeWidth={3} /></g>; })}
      {Array.from({ length: 6 }, (_, i) => <Smoke key={i} x={-100 + i * 260} y={1100 + (i % 2) * 120} t={t + i} c="#8A7A70" o={0.35} />)}
      <Haze t={t} y={1050} c="#E8B898" o={0.45} />
    </Cam>
  </g>) },
  // 13 · 47.7–50.4 · "Pero aquí viene lo que casi nadie lee": SILENCIO. Negro; un pergamino se desenrolla con luz.
  { at: 47.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[47.7, 540, 960, 1.0], [50.4, 540, 960, 1.15]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020202" />
      <Scroll x={540} y={960} s={1.1} open={io3(t, 48.2, 49.8)} glow={0.4} />
    </Cam>
  </g>) },
  // 14 · 50.4–52.5 · "Senaquerib huyó a su tierra": PLANO GENERAL al atardecer: una figura sola con corona cruza el desierto, el polvo detrás.
  { at: 50.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[50.4, 540, 1100, 0.85], [52.5, 600, 1100, 0.9]]}>
      <CineSky t={t} top="#1A0A08" mid="#7A2A14" low="#E87A30" c1={[0.6, 0.24, 0.12]} c2={[1, 0.6, 0.3]} seed={547} speed={10} />
      <path d="M-800 1350 Q 540 1300 1900 1350 L 1900 2600 L -800 2600 Z" fill="#1A0A06" />
      <King x={200 + (t - 50.4) * 150} y={1350} s={0.45} p={POSE.stand} rim="#FFB060" />
      <Smoke x={120 + (t - 50.4) * 150} y={1330} t={t} c="#C8906A" o={0.4} dir={-1} />
    </Cam>
  </g>) },
  // 15 · 52.5–56.0 · "mientras adoraba a su dios dentro de su propio templo": el ídolo gigante de piedra con ojos de brasa; el rey de rodillas.
  { at: 52.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[52.5, 540, 1300, 0.62], [56.0, 540, 1250, 0.7]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#080404" />
      <Soft cx={540} cy={700} rx={700} ry={700} c={EMB} o={0.25} />
      <Idol x={540} y={1500} s={1.1} t={t} />
      <Fire x={160} y={1500} s={1} t={t} /><Fire x={920} y={1500} s={1} t={t + 1} />
      <King x={540} y={1780} s={0.6} p={POSE.kneel} rim={EMB} />
    </Cam>
  </g>) },
  // 16 · 56.0–58.9 · "sus propios hijos lo mataron a espada": dos sombras con espadas se levantan detrás; corte a negro con destello rojo (sin sangre).
  { at: 56.0, draw: (lt, t) => { const up = io3(t, 56.6, 57.6); return (<g>
    <Cam t={t} k={[[56.0, 540, 1200, 1.1], [58.9, 540, 1250, 1.25]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#060202" />
      <Soft cx={540} cy={900} rx={500} ry={600} c={EMB} o={0.3} />
      <King x={540} y={1650} s={1.6} p={POSE.kneel} rim={EMB} />
      {[-1, 1].map((sd) => <g key={sd}><Person x={540 + sd * 330} y={1700} s={2.0} p={POSE.raise} flip={sd < 0} fill="#020101" rim="#5A1208" /><path d={`M${540 + sd * 330} ${760 - up * 120} L ${540 + sd * 300} ${300 - up * 260}`} stroke="#C8CCD4" strokeWidth={16} opacity={up} /></g>)}
    </Cam>
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 58.1, 58.3)} />
    <rect width={1080} height={1920} fill={BLOOD} opacity={flashAt(t, 58.1, 0.3) * 0.7} />
  </g>); } },
  // 17 · 58.9–63.2 · "El dios en el que confiaba no pudo salvarlo": el ídolo se agrieta, se apagan sus ojos y se parte en dos.
  { at: 58.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[58.9, 540, 1000, 0.75], [63.2, 540, 1100, 0.85]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#060404" />
      <Idol x={540} y={1550} s={1.1} t={t} crack={io3(t, 60.4, 62.6)} eyes={1 - io(t, 59.8, 60.8)} />
      <Embers t={t} n={30} c="#8A6A4A" />
      <Shock x={540} y={1500} p={io3(t, 61.4, 62.6)} c="#C8A070" r={900} flat={0.2} />
    </Cam>
  </g>) },
  // 18 · 63.2–66.0 · "Segundo de Reyes, capítulo 19": un libro abierto con luz, página que pasa.
  { at: 63.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[63.2, 540, 1000, 0.95], [66.0, 540, 980, 1.1]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0806" />
      <Soft cx={540} cy={1000} rx={600} ry={400} c="#FFE6B8" o={0.5} />
      {[-1, 1].map((sd) => <path key={sd} d={`M540 1150 Q ${540 + sd * 220} 1100 ${540 + sd * 440} 1160 L ${540 + sd * 440} 760 Q ${540 + sd * 220} 700 540 750 Z`} fill="#F0E4C8" />)}
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${140 + (i % 2) * 440} ${820 + Math.floor(i / 2) * 50} L ${480 + (i % 2) * 440} ${820 + Math.floor(i / 2) * 50}`} stroke="#6A5A40" strokeWidth={5} opacity={0.5} transform={i % 2 ? "" : "translate(-30 0)"} />)}
      <path d={`M540 1150 Q ${540 + 220 * Math.cos(io(t, 63.6, 64.6) * Math.PI)} 1100 ${540 + 440 * Math.cos(io(t, 63.6, 64.6) * Math.PI)} 1160 L ${540 + 440 * Math.cos(io(t, 63.6, 64.6) * Math.PI)} 760 Q ${540 + 220 * Math.cos(io(t, 63.6, 64.6) * Math.PI)} 700 540 750 Z`} fill="#E6D6B6" />
    </Cam>
  </g>) },
  // 19 · 66.0–68.9 · "Y si un solo ángel hizo eso en una noche": RIMA con el cuadro 1, ahora de espaldas: el ángel mira el campamento apagado.
  { at: 66.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[66.0, 540, 1150, 1.1], [68.9, 540, 1100, 0.95]]}>
      <Night t={t} seed={548} />
      <Camp t={t} y={1300} lit={0} />
      <path d="M-300 1300 Q 540 1200 1380 1300 L 1380 2600 L -300 2600 Z" fill="#04050A" />
      <Angel x={540} y={1700} s={1.0} t={t} />
    </Cam>
  </g>) },
  // 20 · 68.9–fin · "imagina a Miguel, el que dirige a los ángeles en la guerra del Apocalipsis": Miguel con la espada en alto y su ejército de luz detrás.
  { at: 68.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[68.9, 540, 1250, 0.7], [73.2, 540, 1050, 0.85]]}>
      <CineSky t={t} top="#02040C" mid="#0C1630" low="#2A3A5A" c1={[0.14, 0.18, 0.3]} c2={[0.36, 0.44, 0.6]} seed={549} speed={30} />
      {Array.from({ length: 36 }, (_, i) => <Person key={i} x={-300 + rnd(i) * 1680} y={500 + rnd(i + 7) * 700} s={0.16 + rnd(i) * 0.1} p={POSE.raise} rim="#9EC4F0" fill="#E8F0FF" />)}
      <GodRays x={540} y={-300} t={t} dir={Math.PI / 2} spread={0.7} n={10} c={HOT} o={0.5} />
      <Michael x={540} y={1550} s={1.0} t={t} raise={io3(t, 70.4, 71.6)} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 71.6, 0.3) * 0.5} />
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 72.7, 73.2)} />
  </g>) },
];

export const { C: ZKUnAngel, total: ZK54_TOTAL } = makeFilm({
  worlds, W, voice: "zk54/voz.mp3", songVol: 0, cine: true, hits: [0.05, 29.0, 58.1, 61.4],
  keys: ["poderoso", "angel", "biblia", "numero", "185.000", "angelitos", "arpa", "asiria", "jerusalen", "temido", "arrasado", "senaquerib", "carta", "ezequias", "mano", "espadas", "templo", "dios", "ora", "noche", "solo", "ruido", "muertos", "nadie", "huyo", "adoraba", "hijos", "espada", "confiaba", "casa", "reyes", "miguel", "apocalipsis"],
});
