import React from "react";
import d from "../../public/zk59/voz.json";
import { makeFilm, World, Cam, Person, POSE, io, io3, rnd, flashAt, Dust, Stars, Moon, Sheep, Fire, Embers, walkPose, Smoke } from "./ZKC";
import { Hand, Shock } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Soft, CineBust } from "./CineFX";

// ZK59 · ¿Qué pasó por Egipto a medianoche? (Éxodo 11–12; 12:23 "el destructor"; Hebreos 11:28; 1 Corintios 5:7).
// Método Víctor: pregunta + el destructor en el cuadro 1; enemigo = la "niebla verde" de la película; loop abierto
// "¿Por qué sangre? Guarda esa pregunta" que se cierra al final (el Cordero); "¿y sabes lo peor?" con silencio; CTA de compartir.
// Cine: noche azul de luna = muerte; la ÚNICA luz cálida está detrás de las puertas con sangre (luz motivada = refugio);
// el destructor es sombra con borde de luz pálida, nunca se le ve la cara; la gota de sangre es el motivo que rima con la cruz.
// Paleta: azul luna + negro; rojo SOLO para la sangre; ámbar solo dentro de las casas protegidas.
const W = d as { w: string; s: number; e: number }[];
const MOON = "#CFE0FF", PALE = "#EAF2FF", BLOOD = "#C0121E", AMBER = "#FFB860", NAVY = "#040814";

// el destructor: figura encapuchada inmensa, de sombra, con borde de luz pálida y una espada de luz. Nunca muestra la cara.
const Destroyer: React.FC<{ x: number; y: number; s?: number; t: number; sword?: number; o?: number; lower?: number }> = ({ x, y, s = 1, t, sword = 1, o = 1, lower = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Soft cx={0} cy={-700} rx={600} ry={900} c={MOON} o={0.28} />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-300 + i * 100} 0 Q ${-340 + i * 100 + Math.sin(t * 2 + i) * 40} 180 ${-420 + i * 110} ${300 + rnd(i) * 120}`} stroke="#0A1020" strokeWidth={90} strokeLinecap="round" opacity={0.6} fill="none" />)}
    <Soft cx={0} cy={-900} rx={260} ry={260} c={PALE} o={0.25} />
    <path d={`M-460 60 L -400 -20 L -340 70 L -270 -10 L -190 80 L -110 0 L -30 90 L 50 0 L 130 80 L 210 -10 L 290 70 L 370 -20 L 460 50 Q ${420 + Math.sin(t * 2) * 30} -400 300 -760 Q 260 -860 150 -900 Q 120 -1120 0 -1240 Q -120 -1120 -150 -900 Q -260 -860 -300 -760 Q ${-420 - Math.sin(t * 2) * 30} -400 -460 60 Z`} fill="#02030A" stroke={PALE} strokeWidth={8} strokeOpacity={0.9} strokeLinejoin="round" />
    <path d="M-150 -900 Q -60 -940 0 -1240 M150 -900 Q 60 -940 0 -1240" stroke={PALE} strokeWidth={3} strokeOpacity={0.35} fill="none" />
    <path d="M-110 -980 Q 0 -1160 110 -980 Q 100 -880 0 -850 Q -100 -880 -110 -980 Z" fill="#000" />
    {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 34} cy={-960} rx={14} ry={5} fill={PALE} opacity={0.5 + 0.3 * Math.sin(t * 3)} />)}
    <g transform={`rotate(${-30 + lower * 70} 200 -620)`} opacity={sword}>
      <path d="M200 -620 L 200 -1560" stroke={PALE} strokeWidth={20} strokeLinecap="round" />
      <Soft cx={200} cy={-1090} rx={60} ry={520} c={PALE} o={0.6} />
      <path d="M140 -640 L 260 -640" stroke={PALE} strokeWidth={14} strokeLinecap="round" />
    </g>
  </g>
);
// puerta de casa de adobe; blood 0→1 pinta los postes y el dintel; lit = luz cálida dentro.
const Door: React.FC<{ x: number; y: number; s?: number; blood?: number; lit?: number; open?: number }> = ({ x, y, s = 1, blood = 0, lit = 0, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-420} y={-1100} width={840} height={1100} fill="#2A2418" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-420 + rnd(i) * 800} y={-1100 + rnd(i + 4) * 1060} width={30 + rnd(i + 2) * 40} height={8} fill="#1E1A10" />)}
    <rect x={-220} y={-760} width={440} height={760} fill="#0C0806" />
    <Soft cx={0} cy={-380} rx={220 + open * 120} ry={380} c={AMBER} o={lit * 0.9} />
    <rect x={-200 + open * 380} y={-740} width={400 * (1 - open)} height={740} fill="#3A2A1A" stroke="#1A120A" strokeWidth={6} />
    <rect x={-270} y={-820} width={540} height={70} fill="#4A3A24" />
    <rect x={-270} y={-760} width={56} height={760} fill="#4A3A24" /><rect x={214} y={-760} width={56} height={760} fill="#4A3A24" />
    <g fill={BLOOD} opacity={0.95}>
      <path d={`M-240 -800 l ${480 * io(blood, 0.0, 0.35)} 0 l 0 30 l ${-480 * io(blood, 0.0, 0.35)} 0 Z`} />
      <rect x={-262} y={-750} width={40} height={600 * io(blood, 0.35, 0.68)} />
      <rect x={222} y={-750} width={40} height={600 * io(blood, 0.68, 1)} />
      {blood > 0.3 && [-140, -40, 80, 170].map((dx, i) => <rect key={i} x={dx} y={-770} width={8} height={30 + rnd(i) * 50} rx={4} />)}
    </g>
  </g>
);
// faraón: busto frontal con el tocado nemes de rayas; manos cruzadas o señalando.
const Pharaoh: React.FC<{ x: number; y: number; s?: number; t: number; point?: number; grief?: number }> = ({ x, y, s = 1, t, point = 0, grief = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${grief * 18})`}>
    <path d="M-330 0 Q -320 -300 -150 -360 L 150 -360 Q 320 -300 330 0 Z" fill="#0A0806" stroke={AMBER} strokeWidth={4} strokeOpacity={0.6} />
    <path d="M-120 -660 Q 0 -720 120 -660 L 200 -420 L 170 -250 L 110 -250 L 100 -420 L -100 -420 L -110 -250 L -170 -250 L -200 -420 Z" fill="#1A3A7A" stroke="#D8A440" strokeWidth={6} />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-132 - i * 13} ${-620 + i * 40} L ${-100} ${-620 + i * 40} M${132 + i * 13} ${-620 + i * 40} L 100 ${-620 + i * 40}`} stroke="#E8B84A" strokeWidth={16} />)}
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M-180 ${-390 + i * 38} L -110 ${-390 + i * 38} M180 ${-390 + i * 38} L 110 ${-390 + i * 38}`} stroke="#E8B84A" strokeWidth={14} />)}
    <ellipse cx={0} cy={-500} rx={92} ry={120} fill="#120C08" stroke={AMBER} strokeWidth={4} strokeOpacity={0.7} />
    <path d="M-110 -640 Q 0 -700 110 -640 L 104 -610 Q 0 -660 -104 -610 Z" fill="#E8B84A" />
    <path d="M0 -700 Q -18 -740 0 -770 Q 18 -740 0 -700" fill="#E8B84A" />
    <path d="M-16 -380 L 16 -380 L 10 -330 L -10 -330 Z" fill="#E8B84A" />
    
    {point > 0 ? <path d={`M200 -260 L ${420 + point * 120} ${-420 - point * 60}`} stroke="#0A0806" strokeWidth={60} strokeLinecap="round" /> : <path d="M-200 -200 L 200 -160 M200 -200 L -200 -160" stroke="#0A0806" strokeWidth={70} strokeLinecap="round" />}
    <Soft cx={-140} cy={-480} rx={120} ry={200} c={AMBER} o={0.25 + 0.1 * Math.sin(t * 8)} />
  </g>
);
// ciudad egipcia de noche: pirámides, palmeras, casas de adobe con ventanas (lit por casa).
const Egypt: React.FC<{ t: number; seed: number; lights?: (i: number) => number; moon?: boolean }> = ({ t, seed, lights = () => 1, moon = true }) => (
  <g>
    <CineSky t={t} top="#01030A" mid="#0A1430" low="#2A3A5A" c1={[0.04, 0.06, 0.14]} c2={[0.2, 0.26, 0.4]} seed={seed} speed={5} />
    <Stars t={t} n={90} h={900} />
    {moon && <Moon x={780} y={420} r={150} />}
    <path d="M-300 1300 L 120 820 L 540 1300 Z" fill="#0C1424" /><path d="M120 820 L 540 1300 L 360 1300 Z" fill="#081020" />
    <path d="M420 1300 L 760 920 L 1100 1300 Z" fill="#0A1222" />
    <path d="M-800 1300 L 1880 1300 L 1880 2700 L -800 2700 Z" fill="#05080F" />
    {Array.from({ length: 9 }, (_, i) => { const hx = -160 + i * 170, hh = 160 + rnd(i + seed) * 140, L = lights(i); return <g key={i}>
      <rect x={hx} y={1520 - hh} width={150} height={hh} fill="#0A0E16" stroke={MOON} strokeOpacity={0.12} strokeWidth={2} />
      <rect x={hx + 50} y={1520 - hh + 40} width={44} height={50} fill={AMBER} opacity={0.85 * L} />
      <Soft cx={hx + 72} cy={1520 - hh + 65} rx={70} ry={60} c={AMBER} o={0.5 * L} />
    </g>; })}
    {[60, 980].map((px, i) => <g key={i}><path d={`M${px} 1520 Q ${px + 10} 1300 ${px - 10} 1150`} stroke="#03050A" strokeWidth={22} fill="none" />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${px - 10} 1150 Q ${px - 10 + Math.cos(k * 1.3) * 120} ${1100 + Math.sin(k) * 40} ${px - 10 + Math.cos(k * 1.3) * 200} ${1190}`} stroke="#03050A" strokeWidth={18} fill="none" />)}</g>)}
    <path d="M-800 1520 L 1880 1520 L 1880 2700 L -800 2700 Z" fill="#03050A" />
  </g>
);
// la cruz en la colina al atardecer.
const Cross: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <rect x={-30} y={-900} width={60} height={900} fill="#0A0606" /><rect x={-260} y={-700} width={520} height={56} fill="#0A0606" />
  </g>
);
const plagues = (k: number, t: number) => {
  switch (k) {
    case 0: return <g><rect width={1080} height={1920} fill="#2A0406" /><path d={`M-100 1100 Q 540 ${1000 + Math.sin(t * 4) * 30} 1180 1100 L 1180 1920 L -100 1920 Z`} fill={BLOOD} /></g>;
    case 1: return <g><rect width={1080} height={1920} fill="#0C1A0C" />{Array.from({ length: 14 }, (_, i) => <g key={i} transform={`translate(${rnd(i) * 1000 + 40} ${500 + rnd(i + 3) * 1200})`}><ellipse rx={70} ry={44} fill="#2A5A1A" /><circle cx={-30} cy={-34} r={16} fill="#3A7A2A" /><circle cx={30} cy={-34} r={16} fill="#3A7A2A" /></g>)}</g>;
    case 2: return <g><rect width={1080} height={1920} fill="#1A1610" />{Array.from({ length: 400 }, (_, i) => <circle key={i} cx={(rnd(i) * 1080 + t * 300 * (rnd(i + 1) - 0.5)) % 1080} cy={rnd(i + 7) * 1920} r={3} fill="#CFC8B0" />)}</g>;
    case 3: return <g><rect width={1080} height={1920} fill="#141008" />{Array.from({ length: 120 }, (_, i) => <path key={i} d={`M${rnd(i) * 1080} ${rnd(i + 2) * 1920} l 14 -8 l 14 8`} stroke="#000" strokeWidth={6} fill="none" />)}</g>;
    case 4: return <g><rect width={1080} height={1920} fill="#1A1208" /><g transform="translate(540 1300) rotate(80)"><ellipse rx={260} ry={130} fill="#050302" /></g></g>;
    case 5: return <g><rect width={1080} height={1920} fill="#2A1A14" /><ellipse cx={540} cy={960} rx={300} ry={420} fill="#4A2A20" />{Array.from({ length: 18 }, (_, i) => <circle key={i} cx={400 + rnd(i) * 280} cy={700 + rnd(i + 5) * 520} r={14 + rnd(i) * 16} fill="#8A2A1A" />)}</g>;
    case 6: return <g><rect width={1080} height={1920} fill="#0A1018" />{Array.from({ length: 80 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={((rnd(i + 3) * 1920 + t * 2400) % 1920)} r={10 + rnd(i) * 14} fill={PALE} />)}</g>;
    case 7: return <g><rect width={1080} height={1920} fill="#2A2410" />{Array.from({ length: 160 }, (_, i) => <ellipse key={i} cx={(rnd(i) * 1300 + t * 500) % 1300 - 100} cy={rnd(i + 4) * 1920} rx={18} ry={6} fill="#0A0802" />)}</g>;
    default: return <rect width={1080} height={1920} fill="#000" />;
  }
};

const worlds: World[] = [
  // 1 · 0–2.22 · GANCHO: Egipto a medianoche; el destructor inmenso, de sombra y luz pálida, sobre los techos.
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 540, 1050, 0.95], [2.22, 540, 960, 1.1]]}>
      <Egypt t={t} seed={591} />
      <Destroyer x={560} y={1500} s={1.0} t={t} />
      <Haze t={t} y={1480} c={MOON} o={0.3} />
    </Cam>
    <rect width={1080} height={1920} fill={PALE} opacity={flashAt(t, 0.05, 0.3) * 0.35} />
  </g>) },
  // 2 · 2.22–5.5 · "y solo se detenía al ver sangre?": la puerta con sangre; la sombra del destructor se detiene en el umbral.
  { at: 2.22, draw: (lt, t) => (<g>
    <Cam t={t} k={[[2.22, 540, 1250, 1.0], [5.5, 540, 1200, 1.1]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NAVY} />
      <Door x={540} y={1650} s={1.0} blood={1} lit={1} />
      <path d={`M-800 1650 L 1880 1650 L 1880 2700 L -800 2700 Z`} fill="#0A0C14" />
      <path d={`M${-900 + io3(t, 2.4, 4.0) * 1000} 1650 L ${-100 + io3(t, 2.4, 4.0) * 1000} 1650 L ${-300 + io3(t, 2.4, 4.0) * 1000} 2300 L ${-1100 + io3(t, 2.4, 4.0) * 1000} 2300 Z`} fill="#000" opacity={0.7} />
    </Cam>
  </g>) },
  // 3 · 5.5–8.58 · "En la película te lo muestran como una niebla verde": cuadro de película vieja, niebla verde de efectos baratos.
  { at: 5.5, draw: (lt, t) => (<g>
    <rect width={1080} height={1920} fill="#1A1A14" />
    <g transform="translate(540 960)">
      <rect x={-470} y={-700} width={940} height={1400} fill="#1C2A24" />
      {Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={-500 + ((t - 5.5) * 160 + i * 160) % 1100} cy={300 + Math.sin(t + i) * 60} rx={260} ry={110} fill="#5AFF6A" opacity={0.35} />)}
      <rect x={-470} y={-700} width={940} height={1400} fill="none" stroke="#000" strokeWidth={30} />
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-540} y={-680 + i * 180} width={40} height={60} rx={6} fill="#E8E0C8" />)}
      {Array.from({ length: 8 }, (_, i) => <rect key={i} x={500} y={-680 + i * 180} width={40} height={60} rx={6} fill="#E8E0C8" />)}
      <rect x={-470} y={-700} width={940} height={1400} fill="#FFF" opacity={0.05 + 0.05 * Math.sin(t * 50)} />
      <path d={`M${-200 + rnd(Math.floor(t * 12)) * 400} -700 L ${-200 + rnd(Math.floor(t * 12)) * 400} 700`} stroke="#FFF" strokeWidth={2} opacity={0.3} />
    </g>
  </g>) },
  // 4 · 8.58–11.1 · "La Biblia dice algo mucho peor": el cuadro de película se quema y cae al negro; queda una luz roja.
  { at: 8.58, draw: (lt, t) => { const b = io(t, 8.7, 10.2); return (<g>
    <rect width={1080} height={1920} fill="#000" />
    <Soft cx={540} cy={960} rx={300 + b * 300} ry={300 + b * 300} c={BLOOD} o={0.5 * b} />
    <g opacity={1 - b}><rect x={70} y={260} width={940} height={1400} fill="#1C2A24" /><ellipse cx={540} cy={1260} rx={500} ry={150} fill="#5AFF6A" opacity={0.3} /></g>
    <circle cx={540} cy={960} r={260 * b} fill="#000" />
    <circle cx={540} cy={960} r={260 * b} fill="none" stroke="#FF8A2A" strokeWidth={10} opacity={b < 1 ? 1 : 0} />
  </g>); } },
  // 5 · 11.1–13.68 · "Dios ya había mandado nueve plagas": montaje rápido de las 9 plagas, una por golpe.
  { at: 11.1, draw: (lt, t) => { const k = Math.min(8, Math.floor((t - 11.1) / 0.28)); return (<g>
    <Cam t={t} k={[[11.1, 540, 960, 1.05], [13.68, 540, 960, 1.15]]}>{plagues(k, t)}</Cam>
    <rect width={1080} height={1920} fill="#FFF" opacity={flashAt(t, 11.1 + k * 0.28, 0.08) * 0.2} />
  </g>); } },
  // 6 · 13.68–15.86 · "Y el faraón seguía diciendo que no": el faraón en su trono, brazos cruzados, antorchas.
  { at: 13.68, draw: (lt, t) => (<g>
    <Cam t={t} k={[[13.68, 540, 1150, 0.95], [15.86, 540, 1100, 1.05]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0604" />
      {[-1, 1].map((sd) => <g key={sd}><rect x={540 + sd * 420 - 60} y={200} width={120} height={1500} fill="#140C08" /><Fire x={540 + sd * 300} y={900} s={0.6} t={t + sd} /></g>)}
      <Pharaoh x={540} y={1700} s={1.4} t={t} />
    </Cam>
  </g>) },
  // 7 · 15.86–18.02 · "Entonces Moisés dio un aviso": Moisés con el bastón frente al trono; el bastón golpea el piso.
  { at: 15.86, draw: (lt, t) => (<g>
    <Cam t={t} k={[[15.86, 540, 1250, 0.8], [18.02, 520, 1250, 0.88]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0604" />
      <Fire x={540} y={1100} s={0.7} t={t} />
      <Pharaoh x={820} y={1500} s={0.75} t={t} />
      <Person x={300} y={1640} s={1.1} p={POSE.raise} robe rim={AMBER} fill="#060404" />
      <path d={`M380 ${1080 + io3(t, 16.6, 16.9) * 40} L 400 1660`} stroke="#3A2A1A" strokeWidth={14} />
      <Shock x={400} y={1660} p={io3(t, 16.85, 17.6)} c={AMBER} r={500} flat={0.2} />
      <path d="M-800 1660 L 1880 1660 L 1880 2700 L -800 2700 Z" fill="#100A06" />
    </Cam>
  </g>) },
  // 8 · 18.02–21.58 · "A medianoche, algo va a pasar por todo Egipto": gran plano de Egipto; la luna sube al centro.
  { at: 18.02, draw: (lt, t) => (<g>
    <Cam t={t} k={[[18.02, 380, 1150, 0.6], [21.58, 700, 1100, 0.7]]}>
      <Egypt t={t} seed={592} />
      <Haze t={t} y={1450} c={MOON} o={0.25} />
    </Cam>
  </g>) },
  // 9 · 21.58–23.42 · "La Biblia no lo llama ejército": una fila de soldados en sombra que se desvanece.
  { at: 21.58, draw: (lt, t) => { const f = io(t, 22.4, 23.3); return (<g>
    <Cam t={t} k={[[21.58, 540, 1300, 0.85], [23.42, 540, 1300, 0.9]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NAVY} />
      <Soft cx={540} cy={1200} rx={900} ry={400} c={MOON} o={0.2} />
      {Array.from({ length: 12 }, (_, i) => <g key={i} opacity={1 - f * (0.5 + rnd(i) * 0.5)}><Person x={-60 + i * 110} y={1560} s={0.6} p={walkPose(t * 3 + i)} rim={MOON} fill="#020408" /><path d={`M${-30 + i * 110} 1560 L ${-20 + i * 110} 1100`} stroke="#020408" strokeWidth={8} /></g>)}
      <path d="M-800 1560 L 1880 1560 L 1880 2700 L -800 2700 Z" fill="#020408" />
    </Cam>
  </g>); } },
  // 10 · 23.42–24.94 · "Lo llama 'el destructor'": aparece de golpe, cerca, desde abajo; la espada se enciende.
  { at: 23.42, draw: (lt, t) => (<g>
    <Cam t={t} k={[[23.42, 540, 1000, 0.75], [24.94, 540, 900, 0.85]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#01030A" />
      <Stars t={t} n={80} h={1200} />
      <Destroyer x={540} y={2000} s={1.45} t={t} sword={io(t, 23.5, 24.0)} />
    </Cam>
    <rect width={1080} height={1920} fill={PALE} opacity={flashAt(t, 23.5, 0.35) * 0.7} />
  </g>) },
  // 11 · 24.94–27.26 · "Y dio una sola regla": un cordero blanco en la única luz; un cuenco al lado.
  { at: 24.94, draw: (lt, t) => (<g>
    <Cam t={t} k={[[24.94, 540, 1350, 1.0], [27.26, 540, 1350, 1.12]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#08060A" />
      <GodRays x={540} y={-200} t={t} dir={Math.PI / 2} spread={0.25} n={6} c={PALE} o={0.45} />
      <Sheep x={540} y={1520} s={1.3} rim={PALE} />
      <ellipse cx={820} cy={1520} rx={90} ry={30} fill="#2A1A10" />
      <path d="M-800 1520 L 1880 1520 L 1880 2700 L -800 2700 Z" fill="#0A0808" />
    </Cam>
  </g>) },
  // 12 · 27.26–29.10 · "pongan sangre en el marco de la puerta": la mano pinta el dintel y los postes.
  { at: 27.26, draw: (lt, t) => { const b = io(t, 27.3, 29.0); return (<g>
    <Cam t={t} k={[[27.26, 540, 950, 1.55], [29.1, 540, 1150, 1.2]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NAVY} />
      <Door x={540} y={1650} s={1.0} blood={b} lit={0.6} />
      <Hand x={300 + b * 500} y={b < 0.35 ? 820 : 900 + (b - 0.35) * 700} s={1.3} rot={-30} curl={0.6} fill="#0A0604" rim={AMBER} />
    </Cam>
  </g>); } },
  // 13 · 29.10–30.94 · "Donde vea sangre…": contrapicado de la puerta; la sombra enorme se acerca por la calle.
  { at: 29.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[29.1, 540, 1300, 0.7], [30.94, 540, 1250, 0.75]]}>
      <Egypt t={t} seed={593} lights={(i) => (i === 4 ? 1 : 0.3)} />
      <Door x={540} y={1650} s={0.45} blood={1} lit={1} />
      <Destroyer x={-200 + io(t, 29.1, 30.9) * 400} y={1700} s={0.8} t={t} o={0.85} />
    </Cam>
  </g>) },
  // 14 · 30.94–32.18 · "pasará de largo": vista desde arriba; la sombra pasa sobre el techo marcado sin tocarlo.
  { at: 30.94, draw: (lt, t) => (<g>
    <Cam t={t} k={[[30.94, 540, 960, 1.0, 0], [32.18, 540, 960, 1.05, 4]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0E16" />
      {Array.from({ length: 20 }, (_, i) => <rect key={i} x={-100 + (i % 4) * 330} y={-100 + Math.floor(i / 4) * 440} width={280} height={380} fill="#2A3242" stroke="#3A4458" strokeWidth={6} />)}
      <rect x={230} y={780} width={280} height={380} fill="#2A2018" stroke={BLOOD} strokeWidth={14} />
      <Soft cx={370} cy={970} rx={200} ry={240} c={AMBER} o={0.5} />
      <ellipse cx={-400 + io(t, 30.94, 32.1) * 1900} cy={960} rx={320} ry={700} fill="#000" opacity={0.6} />
    </Cam>
  </g>) },
  // 15 · 32.18–33.50 · "¿Por qué sangre?": SILENCIO. Una gota cae en el negro y hace una onda.
  { at: 32.18, draw: (lt, t) => { const fall = io(t, 32.2, 32.8), r = io(t, 32.8, 33.5); return (<g>
    <rect width={1080} height={1920} fill="#000" />
    {fall < 1 && <ellipse cx={540} cy={300 + fall * 760} rx={18} ry={28} fill={BLOOD} />}
    <ellipse cx={540} cy={1080} rx={20 + r * 400} ry={6 + r * 80} fill="none" stroke={BLOOD} strokeWidth={6} opacity={(1 - r) * (fall >= 1 ? 1 : 0)} />
  </g>); } },
  // 16 · 33.50–35.06 · "Guarda esa pregunta": la gota queda brillando, quieta; la cámara se aleja (bucle abierto).
  { at: 33.5, draw: (lt, t) => (<g>
    <rect width={1080} height={1920} fill="#000" />
    <Cam t={t} k={[[33.5, 540, 1080, 1.3], [35.06, 540, 1080, 0.8]]}>
      <Soft cx={540} cy={1080} rx={120} ry={120} c={BLOOD} o={0.8} />
      <circle cx={540} cy={1080} r={22} fill="#FF3A3A" />
    </Cam>
  </g>) },
  // 17 · 35.06–37.88 · "Esa noche, en Egipto nadie durmió": calle con ventanas encendidas; niebla oscura avanza por el suelo.
  { at: 35.06, draw: (lt, t) => (<g>
    <Cam t={t} k={[[35.06, 540, 1300, 0.9], [37.88, 600, 1300, 0.95]]}>
      <Egypt t={t} seed={594} moon={false} />
      {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={-600 + ((t - 35.06) * 300 + i * 300) % 2200} cy={1560 + Math.sin(i) * 30} rx={400} ry={90} fill="#000" opacity={0.6} />)}
    </Cam>
  </g>) },
  // 18 · 37.88–39.98 · "Murió el primer hijo de cada casa": las ventanas se apagan una por una.
  { at: 37.88, draw: (lt, t) => (<g>
    <Cam t={t} k={[[37.88, 540, 1250, 0.72], [39.98, 540, 1250, 0.78]]}>
      <Egypt t={t} seed={595} lights={(i) => 1 - io(t, 38.0 + i * 0.2, 38.15 + i * 0.2)} />
    </Cam>
  </g>) },
  // 19 · 39.98–41.06 · "Del palacio del faraón…": el faraón inclinado de dolor junto a un lecho.
  { at: 39.98, draw: (lt, t) => (<g>
    <Cam t={t} k={[[39.98, 540, 1250, 0.9], [41.06, 540, 1270, 0.95]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0604" />
      <Fire x={200} y={1100} s={0.5} t={t} />
      <rect x={300} y={1520} width={560} height={70} fill="#3A2A14" /><ellipse cx={560} cy={1500} rx={220} ry={40} fill="#E8E0D0" opacity={0.7} />
      <Pharaoh x={360} y={1800} s={0.95} t={t} grief={1} />
    </Cam>
  </g>) },
  // 20 · 41.06–43.14 · "hasta el último calabozo": barrotes; un preso de rodillas; la antorcha se apaga.
  { at: 41.06, draw: (lt, t) => (<g>
    <Cam t={t} k={[[41.06, 540, 1150, 1.0], [43.14, 540, 1180, 1.1]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#060504" />
      <Fire x={820} y={900} s={0.45} t={t} dying={io(t, 41.8, 42.9)} />
      <Person x={460} y={1560} s={0.9} p={POSE.kneel} rim={AMBER} fill="#030202" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={60 + i * 160} y={200} width={34} height={1500} fill="#0E0C0A" stroke="#2A241A" strokeWidth={4} />)}
    </Cam>
  </g>) },
  // 21 · 43.14–44.40 · "¿Y sabes lo peor?": SILENCIO. Negro; solo el humo de la antorcha recién apagada.
  { at: 43.14, draw: (lt, t) => (<g>
    <rect width={1080} height={1920} fill="#010101" />
    <Smoke x={540} y={1300} t={t} c="#9A9AA8" o={0.8} /><Soft cx={540} cy={1400} rx={60} ry={30} c="#FF7A2A" o={0.6 * (1 - io(t, 43.2, 44.3))} />
  </g>) },
  // 22 · 44.40–46.04 · "Hasta los animales": establo a la luz de la luna; el ganado cae mientras la sombra pasa.
  { at: 44.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[44.4, 540, 1300, 0.85], [46.04, 540, 1300, 0.9]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0C1A34" />
      <Soft cx={700} cy={900} rx={900} ry={700} c={MOON} o={0.35} />
      <Moon x={820} y={500} r={110} />
      {[200, 540, 880].map((cx, i) => { const f = io3(t, 44.7 + i * 0.3, 45.3 + i * 0.3); return <g key={i} transform={`translate(${cx} 1560) rotate(${f * 80})`}><ellipse cx={0} cy={-110} rx={150} ry={70} fill="#020408" /><path d="M120 -140 Q 190 -170 220 -120 Q 210 -80 150 -90 Z" fill="#020408" />{[-90, -40, 50, 100].map((lx) => <rect key={lx} x={lx} y={-60} width={22} height={60} fill="#020408" />)}</g>; })}
      <ellipse cx={-400 + io(t, 44.4, 46.0) * 1900} cy={1400} rx={380} ry={500} fill="#000" opacity={0.4} />
      <path d="M-800 1560 L 1880 1560 L 1880 2700 L -800 2700 Z" fill="#020408" />
    </Cam>
  </g>) },
  // 23 · 46.04–51.42 · "hubo un grito en todo Egipto como nunca lo hubo… ni lo volverá a haber": la cámara sube; ondas salen de cada casa.
  { at: 46.04, draw: (lt, t) => (<g>
    <Cam t={t} k={[[46.04, 540, 1300, 0.85], [51.42, 540, 1150, 0.5]]}>
      <Egypt t={t} seed={596} lights={() => 0.15} />
      {Array.from({ length: 9 }, (_, i) => { const p = ((t - 46.04) * 0.7 + rnd(i)) % 1; return <ellipse key={i} cx={-90 + i * 170} cy={1400} rx={40 + p * 520} ry={20 + p * 260} fill="none" stroke={PALE} strokeWidth={5} opacity={(1 - p) * 0.6} />; })}
    </Cam>
  </g>) },
  // 24 · 51.42–53.98 · "No había una sola casa sin un muerto": fila de puertas oscuras con figuras de rodillas.
  { at: 51.42, draw: (lt, t) => (<g>
    <Cam t={t} k={[[51.42, 300, 1300, 0.8], [53.98, 780, 1300, 0.8]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NAVY} />
      {Array.from({ length: 7 }, (_, i) => <g key={i}><Door x={-300 + i * 380} y={1600} s={0.32} /><Person x={-300 + i * 380 + 90} y={1600} s={0.45} p={POSE.kneel} rim={MOON} fill="#020408" /></g>)}
      <path d="M-800 1600 L 1880 1600 L 1880 2700 L -800 2700 Z" fill="#03050A" />
    </Cam>
  </g>) },
  // 25 · 53.98–56.70 · "Menos en las que tenían sangre en la puerta": UNA puerta con sangre y luz cálida; la familia unida adentro.
  { at: 53.98, draw: (lt, t) => (<g>
    <Cam t={t} k={[[53.98, 540, 1250, 0.85], [56.7, 540, 1250, 1.0]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NAVY} />
      <Door x={540} y={1650} s={0.9} blood={1} lit={1} open={0.55} />
      {[440, 520, 610].map((px, i) => <Person key={i} x={px} y={1640} s={0.42 - (i === 1 ? 0.1 : 0)} p={POSE.stand} rim={AMBER} fill="#1A0E06" />)}
      <path d="M-800 1650 L 1880 1650 L 1880 2700 L -800 2700 Z" fill="#0A0C14" />
    </Cam>
  </g>) },
  // 26 · 56.70–58.66 · "Ahí, el destructor se detenía": la figura inmensa frena delante de la puerta; la espada baja.
  { at: 56.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[56.7, 540, 1150, 0.6], [58.66, 540, 1150, 0.65]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#01030A" />
      <Door x={860} y={1650} s={0.5} blood={1} lit={1} />
      <Destroyer x={300} y={1700} s={1.1} t={t} lower={io3(t, 57.2, 58.4)} />
      <path d="M-800 1650 L 1880 1650 L 1880 2700 L -800 2700 Z" fill="#03050A" />
    </Cam>
  </g>) },
  // 27 · 58.66–59.88 · "Miraba la sangre…": macro de la sangre en el dintel; reflejo pálido que la recorre.
  { at: 58.66, draw: (lt, t) => (<g>
    <Cam t={t} k={[[58.66, 540, 900, 2.0], [59.88, 560, 900, 2.2]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NAVY} />
      <Door x={540} y={1650} s={1.0} blood={1} lit={0.5} />
      <rect x={180 + (t - 58.66) * 500} y={820} width={40} height={60} fill={PALE} opacity={0.5} />
    </Cam>
  </g>) },
  // 28 · 59.88–61.88 · "y seguía de largo": el destructor se va por la calle; la niebla se arrastra tras él.
  { at: 59.88, draw: (lt, t) => (<g>
    <Cam t={t} k={[[59.88, 540, 1200, 0.65], [61.88, 760, 1200, 0.65]]}>
      <Egypt t={t} seed={597} lights={(i) => (i === 2 ? 1 : 0.1)} />
      <Destroyer x={500 + io(t, 59.9, 61.8) * 800} y={1650} s={0.75} t={t} sword={0.4} o={0.9} />
    </Cam>
  </g>) },
  // 29 · 61.88–65.02 · "Esa misma noche, el faraón los echó de Egipto": el faraón señala; la multitud sale con antorchas.
  { at: 61.88, draw: (lt, t) => (<g>
    {t < 63.2 ? <Cam t={t} k={[[61.88, 540, 1100, 1.0], [63.2, 540, 1080, 1.1]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0604" />
      <Fire x={160} y={900} s={0.6} t={t} />
      <Pharaoh x={440} y={1700} s={1.3} t={t} point={io3(t, 61.9, 62.4)} />
    </Cam> : <Cam t={t} k={[[63.2, 540, 1380, 0.95], [65.02, 640, 1380, 1.0]]}>
      <CineSky t={t} top="#060A1A" mid="#2A2A4A" low="#8A5A4A" c1={[0.1, 0.1, 0.2]} c2={[0.6, 0.36, 0.3]} seed={598} />
      {Array.from({ length: 40 }, (_, i) => <Person key={i} x={-200 + i * 45 + (t - 63.2) * 60} y={1500 + (i % 4) * 14} s={0.45} p={walkPose(t * 4 + i)} rim={AMBER} fill="#0A0604" />)}
      {Array.from({ length: 8 }, (_, i) => <Fire key={i} x={-100 + i * 200 + (t - 63.2) * 60} y={1380} s={0.12} t={t + i} />)}
      <path d="M-800 1520 L 1880 1520 L 1880 2700 L -800 2700 Z" fill="#0A0604" />
    </Cam>}
  </g>) },
  // 30 · 65.02–66.50 · "De ahí nace la Pascua": la mesa de la Pascua: cordero, pan sin levadura, copa, a la luz de una lámpara.
  { at: 65.02, draw: (lt, t) => (<g>
    <Cam t={t} k={[[65.02, 540, 1250, 1.0], [66.5, 540, 1230, 1.08]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0C0604" />
      <Soft cx={540} cy={1150} rx={700} ry={500} c={AMBER} o={0.55} />
      <rect x={-200} y={1300} width={1480} height={60} fill="#3A2412" />
      <ellipse cx={540} cy={1280} rx={220} ry={50} fill="#8A5A2A" /><ellipse cx={540} cy={1250} rx={150} ry={50} fill="#6A3A1A" />
      <rect x={180} y={1240} width={160} height={40} rx={10} fill="#E8D0A0" />
      <path d="M780 1300 L 760 1180 L 860 1180 L 840 1300 Z" fill="#8A1A1A" />
      <Fire x={950} y={1220} s={0.18} t={t} />
    </Cam>
  </g>) },
  // 31 · 66.50–69.16 · "Pascua significa 'pasar de largo'": la sombra vuelve a pasar sobre la casa marcada, más lento.
  { at: 66.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[66.5, 540, 1200, 0.85], [69.16, 540, 1200, 0.9]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NAVY} />
      <Moon x={300} y={500} r={120} />
      <Door x={540} y={1650} s={0.7} blood={1} lit={1} />
      <ellipse cx={-500 + io(t, 66.6, 69.0) * 2100} cy={1000} rx={600} ry={1100} fill="#000" opacity={0.55} />
      <path d="M-800 1650 L 1880 1650 L 1880 2700 L -800 2700 Z" fill="#0A0C14" />
    </Cam>
  </g>) },
  // 32 · 69.16–73.48 · "quince siglos después, a Jesús lo llamaron el Cordero de la Pascua": cruz en la colina al atardecer; luz detrás.
  { at: 69.16, draw: (lt, t) => (<g>
    <Cam t={t} k={[[69.16, 540, 1150, 0.7], [73.48, 540, 1050, 0.9]]}>
      <CineSky t={t} top="#1A0A14" mid="#6A2A2A" low="#E8904A" c1={[0.3, 0.1, 0.12]} c2={[0.9, 0.5, 0.3]} seed={599} speed={5} />
      <GodRays x={540} y={1000} t={t} dir={-Math.PI / 2} spread={2.6} n={14} c="#FFD8A0" o={0.4} />
      <path d="M-800 1500 Q 540 1150 1880 1500 L 1880 2700 L -800 2700 Z" fill="#0A0606" />
      <Cross x={540} y={1300} s={0.8} />
      <Sheep x={540} y={1560} s={0.6} rim="#FFD8A0" c="#0A0606" />
    </Cam>
  </g>) },
  // 33 · 73.48–74.24 · "Por eso la sangre": la misma gota roja de la pregunta vuelve (rima), ahora sobre madera.
  { at: 73.48, draw: (lt, t) => (<g>
    <rect width={1080} height={1920} fill="#1A0E08" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0 ${200 + i * 170} Q 540 ${180 + i * 170 + Math.sin(i) * 30} 1080 ${200 + i * 170}`} stroke="#2A180C" strokeWidth={6} fill="none" />)}
    <Soft cx={540} cy={1080} rx={140} ry={140} c={BLOOD} o={0.8} />
    <circle cx={540} cy={1080} r={26} fill="#FF3A3A" />
  </g>) },
  // 34 · 74.24–76.98 · "Siempre fue una señal de lo que vendría": la puerta con sangre se funde con la cruz: las mismas marcas.
  { at: 74.24, draw: (lt, t) => { const m = io3(t, 74.6, 76.4); return (<g>
    <Cam t={t} k={[[74.24, 540, 1250, 0.9], [76.98, 540, 1200, 0.95]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0606" />
      <g opacity={1 - m}><Door x={540} y={1650} s={0.9} blood={1} lit={1} /></g>
      <g opacity={m}><Soft cx={540} cy={1000} rx={700} ry={700} c="#FFD8A0" o={0.4} /><Cross x={540} y={1650} s={1.0} /></g>
    </Cam>
  </g>); } },
  // 35 · 76.98–fin · "Mándaselo a alguien…": la puerta marcada se cierra con la luz cálida dentro; fundido a negro.
  { at: 76.98, draw: (lt, t) => (<g>
    <Cam t={t} k={[[76.98, 540, 1250, 1.0], [80.0, 540, 1250, 1.08]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NAVY} />
      <Door x={540} y={1650} s={0.9} blood={1} lit={1} open={0.5 * (1 - io(t, 77.5, 79.0))} />
      <path d="M-800 1650 L 1880 1650 L 1880 2700 L -800 2700 Z" fill="#0A0C14" />
    </Cam>
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 79.2, 79.8)} />
  </g>) },
];

export const { C: ZKEgipto, total: ZK59_TOTAL } = makeFilm({
  worlds, W, voice: "zk59/voz.mp3", songVol: 0, cine: true, hits: [0.05, 23.5, 32.8, 57.2, 73.5],
  keys: ["egipto", "medianoche", "sangre", "pelicula", "niebla", "verde", "peor", "plagas", "faraon", "no", "moises", "aviso", "ejercito", "destructor", "regla", "puerta", "largo", "pregunta", "nadie", "durmio", "hijo", "palacio", "calabozo", "animales", "grito", "muerto", "detenia", "echo", "pascua", "jesus", "cordero", "señal"],
});
