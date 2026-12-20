import React from "react";
import d from "../../public/zk56/voz.json";
import { makeFilm, World, Cam, Person, POSE, Embers, io, io3, rnd, flashAt, Fire, Sea, Moon, Stars, mix, walkPose } from "./ZKC";
import { Shock, Warrior, Hand } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Soft } from "./CineFX";

// ZK56 · Jacob pelea con Dios (Génesis 27; 32:6-32). Método Víctor: pregunta en el cuadro 1 ("¿por qué lo dejó ganar?"),
// respuesta guardada para el final, "¿y sabes lo peor?" con silencio, moraleja citable y CTA de guardar.
// Cine: cuadro 1 = figura de LUZ trabada con un hombre de sombra (contraste máximo, legible sin sonido);
// la noche avanza hacia el amanecer (la luz es el reloj del relato); rima: la mano que bendice en el recuerdo (Isaac)
// vuelve como la mano de luz que bendice a Jacob. Paleta: noche azul tinta + plata de luna; acento blanco cálido divino; ámbar del alba.
const W = d as { w: string; s: number; e: number }[];
const HOT = "#FFF6E6", SILV = "#BFD4F0", DAWN = "#FFB070", INK = "#03060E";

const NightSky: React.FC<{ t: number; seed: number; dawn?: number }> = ({ t, seed, dawn = 0 }) => (
  <g>
    <CineSky t={t} top="#01030A" mid="#081226" low="#162440" c1={[0.08, 0.12, 0.22]} c2={[0.22, 0.3, 0.46]} seed={seed} speed={14} />
    <g opacity={dawn}><CineSky t={t} top="#1A1E34" mid="#7A5A6A" low="#FFB070" c1={[0.5, 0.4, 0.46]} c2={[1, 0.72, 0.5]} seed={seed + 1} speed={8} /></g>
  </g>
);
// el desconocido: figura humana hecha de luz
const LightMan: React.FC<{ x: number; y: number; s?: number; p?: typeof POSE.stand; t: number; glow?: number; flip?: boolean }> = ({ x, y, s = 1, p = POSE.stand, t, glow = 1, flip }) => (
  <g>
    <Soft cx={x} cy={y - 300 * s} rx={420 * s * glow + 1} ry={560 * s * glow + 1} c={HOT} o={0.55 * glow} />
    <Person x={x} y={y} s={s} p={p} fill="#FBF7EE" rim={HOT} flip={flip} />
    <Soft cx={x} cy={y - 540 * s} rx={120 * s} ry={120 * s} c="#FFFFFF" o={0.8 * glow} />
  </g>
);
// la lucha: dos cuerpos trabados (sombra contra luz), con un balanceo
const Grapple: React.FC<{ x: number; y: number; s?: number; t: number; glow?: number; kneel?: number }> = ({ x, y, s = 1, t, glow = 1, kneel = 0 }) => {
  const sw = Math.sin(t * 2.2) * 5;
  return (
    <g transform={`rotate(${sw} ${x} ${y})`}>
      <g transform={`rotate(-14 ${x + 40 * s} ${y})`}><LightMan x={x + 40 * s} y={y} s={s} p={POSE.carry} t={t} glow={glow} flip /></g>
      <g transform={`rotate(14 ${x - 40 * s} ${y})`}><Person x={x - 40 * s} y={y + kneel * 60 * s} s={s} p={mix(POSE.carry, POSE.kneel, kneel)} rim={SILV} fill="#03040A" /></g>
    </g>
  );
};
const River: React.FC<{ y: number; t: number; moon?: number }> = ({ y, t, moon = 1 }) => (
  <g>
    <Sea y={y} t={t} c1="#0A1424" c2="#02050C" line="#6A88B0" rough={0.5} />
    {Array.from({ length: 14 }, (_, i) => <rect key={i} x={540 - 80 + Math.sin(t * 2 + i) * 30 - i * 3} y={y + 20 + i * 26} width={160 + i * 6} height={4} fill={SILV} opacity={moon * (0.5 - i * 0.03)} />)}
  </g>
);

const worlds: World[] = [
  // 1 · 0–2.4 · GANCHO: un hombre de sombra trabado con una figura de luz; polvo y chispas; la cámara empuja.
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 540, 1150, 1.0, -2], [2.4, 540, 1100, 1.16, 1]]}>
      <NightSky t={t} seed={561} />
      <path d="M-300 1500 Q 540 1440 1380 1500 L 1380 2600 L -300 2600 Z" fill={INK} />
      <Grapple x={540} y={1560} s={1.7} t={t} />
      <Motes t={t} c={HOT} n={50} rise={50} />
      <Embers t={t} n={20} c="#FFE6B8" />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 0.05, 0.35) * 0.5} />
  </g>) },
  // 2 · 2.4–4.8 · "y Dios lo dejó ganar": primer plano a dos manos que se aprietan: una de sombra, otra de luz.
  { at: 2.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[2.4, 540, 960, 1.0], [4.8, 540, 960, 1.12]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#02030A" />
      <Soft cx={640} cy={960} rx={500} ry={400} c={HOT} o={0.45} />
      <Hand x={640} y={980} s={1.3} rot={200} curl={0.6} fill="#FBF7EE" rim={HOT} />
      <Hand x={440} y={940} s={1.3} rot={-20} curl={0.8} fill="#03040A" rim={SILV} />
    </Cam>
  </g>) },
  // 3 · 4.8–6.8 · "¿Por qué?": SILENCIO. Negro; el perfil de un hombre se enciende con un filo de luz plateada.
  { at: 4.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[4.8, 540, 700, 2.2], [6.8, 540, 700, 2.4]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#010102" />
      <g opacity={io(t, 5.0, 5.8)}><Person x={540} y={1300} s={1.1} p={POSE.back} rim={SILV} fill="#010102" /></g>
    </Cam>
  </g>) },
  // 4 · 6.8–10.3 · "Se llamaba Jacob y estaba aterrado": Jacob sentado junto a un fuego pequeño, encogido; la cámara tiembla apenas.
  { at: 6.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[6.8, 560, 1300, 0.95, 1], [8.0, 520, 1310, 1.0, -1], [9.2, 560, 1300, 1.03, 1], [10.3, 540, 1300, 1.06, 0]]}>
      <NightSky t={t} seed={562} />
      <path d="M-300 1500 L 1380 1500 L 1380 2600 L -300 2600 Z" fill={INK} />
      <Fire x={700} y={1500} s={0.9} t={t} />
      <Soft cx={700} cy={1400} rx={400} ry={260} c={DAWN} o={0.45} />
      <Person x={460} y={1520} s={0.95} p={POSE.sit} rim={DAWN} />
      <Embers t={t} n={30} c={DAWN} y0={1450} />
    </Cam>
  </g>) },
  // 5 · 10.3–13.6 · "le había robado la bendición a su hermano": RECUERDO en sepia: un anciano ciego en su lecho pone la mano sobre Jacob arrodillado.
  { at: 10.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[10.3, 540, 1150, 0.9], [13.6, 560, 1100, 1.0]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#1E140A" />
      <Soft cx={300} cy={700} rx={500} ry={600} c="#FFD098" o={0.5} />
      <path d="M140 1380 L 940 1380 L 940 1460 L 140 1460 Z" fill="#3A2412" />
      <Person x={720} y={1390} s={0.85} p={POSE.lie} rim="#FFD098" fill="#2A1A0C" robe />
      <Person x={400} y={1560} s={0.95} p={POSE.kneel} rim="#FFD098" fill="#1A0E06" />
      <Hand x={430} y={1120} s={0.55} rot={170} curl={0.2} fill="#2A1A0C" rim="#FFD098" /><path d="M640 1340 Q 560 1200 450 1150" stroke="#2A1A0C" strokeWidth={30} fill="none" strokeLinecap="round" />
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#6A4A20" opacity={0.18} />
    </Cam>
  </g>) },
  // 6 · 13.6–18.4 · "Esaú venía a buscarlo… con 400 hombres": horizonte rojo, nube de polvo y filas de lanzas que avanzan.
  { at: 13.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[13.6, 540, 1200, 1.2], [18.4, 540, 1150, 0.8]]}>
      <CineSky t={t} top="#120404" mid="#4A1408" low="#B0461A" c1={[0.4, 0.1, 0.05]} c2={[0.9, 0.4, 0.14]} seed={563} speed={20} />
      <Soft cx={540} cy={1250} rx={1200} ry={220} c="#C87040" o={0.5} />
      {Array.from({ length: 4 }, (_, r) => <g key={r}>{Array.from({ length: 16 }, (_, i) => <Warrior key={i} x={-300 + i * 110 + (r % 2) * 50 + (t - 13.6) * 20} y={1300 + r * 60} s={0.1 + r * 0.03} rim="#FF8A4A" />)}</g>)}
      <path d="M-300 1500 L 1380 1500 L 1380 2600 L -300 2600 Z" fill="#0E0604" />
      <Haze t={t} y={1330} c="#8A3A1A" o={0.5} />
    </Cam>
  </g>) },
  // 7 · 18.4–23.4 · "se queda solo junto al río. Oscuridad total": río bajo la luna, una figura sola en la orilla; la cámara avanza.
  { at: 18.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[18.4, 540, 1000, 0.75], [23.4, 540, 1150, 0.95]]}>
      <NightSky t={t} seed={564} />
      <Stars t={t} n={70} h={900} />
      <Moon x={540} y={560} r={90} o={1 - io(t, 21.4, 23.2) * 0.8} />
      <River y={1250} t={t} moon={1 - io(t, 21.4, 23.2) * 0.8} />
      <path d="M-300 1560 Q 540 1500 1380 1560 L 1380 2600 L -300 2600 Z" fill={INK} />
      <Person x={540} y={1560} s={0.7} p={POSE.stand} rim={SILV} />
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#000" opacity={io(t, 21.4, 23.2) * 0.55} />
    </Cam>
  </g>) },
  // 8 · 23.4–25.9 · "y de pronto alguien se le lanza encima": la luz cae sobre él desde la oscuridad; impacto.
  { at: 23.4, draw: (lt, t) => { const j = io3(t, 23.6, 24.6); return (<g>
    <Cam t={t} k={[[23.4, 540, 1200, 1.0, 0], [24.6, 540, 1200, 1.15, -4], [25.9, 540, 1200, 1.1, 2]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020308" />
      <path d="M-300 1560 L 1380 1560 L 1380 2600 L -300 2600 Z" fill={INK} />
      <g transform={`translate(${(1 - j) * 900} ${-(1 - j) * 500})`}><LightMan x={640} y={1560} s={1.0} p={POSE.carry} t={t} flip /></g>
      <Person x={440} y={1560} s={1.0} p={j > 0.8 ? POSE.carry : POSE.back} rim={SILV} fill="#03040A" />
      <Shock x={540} y={1300} p={io3(t, 24.6, 25.5)} c={HOT} r={900} flat={0.4} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 24.6, 0.3) * 0.6} />
  </g>); } },
  // 9 · 25.9–29.2 · "No sabe quién es. Solo sabe que tiene que aguantar": plano cercano a la lucha; polvo que sube.
  { at: 25.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[25.9, 540, 1000, 1.5, 2], [29.2, 540, 1050, 1.7, -2]]}>
      <NightSky t={t} seed={565} />
      <Grapple x={540} y={1560} s={1.0} t={t} glow={0.6} />
      <Motes t={t} c="#C8B89A" n={60} rise={60} />
    </Cam>
  </g>) },
  // 10 · 29.2–32.4 · "Pelean hasta el amanecer. Ninguno cede": TIME-LAPSE: el cielo pasa de noche a alba detrás del par trabado en la colina.
  { at: 29.2, draw: (lt, t) => { const dw = io(t, 29.4, 32.2); return (<g>
    <Cam t={t} k={[[29.2, 540, 1150, 0.7], [32.4, 540, 1150, 0.78]]}>
      <NightSky t={t * 6} seed={566} dawn={dw} />
      <g opacity={1 - dw}><Stars t={t} n={80} h={1000} /></g>
      <path d="M-500 1450 Q 540 1250 1580 1450 L 1580 2600 L -500 2600 Z" fill="#05060A" />
      <Grapple x={540} y={1300} s={0.5} t={t * 3} glow={1 - dw * 0.4} />
    </Cam>
  </g>); } },
  // 11 · 32.4–33.7 · "¿Y sabes lo peor?": SILENCIO. Negro; solo el ojo de Jacob con un filo de luz.
  { at: 32.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[32.4, 540, 960, 1.0], [33.7, 540, 960, 1.1]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#010102" />
      <path d="M360 960 Q 540 860 720 960 Q 540 1040 360 960 Z" fill="none" stroke={SILV} strokeWidth={4} opacity={io(t, 32.5, 33.0)} />
      <circle cx={540} cy={960} r={40} fill="#0A0E18" stroke={SILV} strokeWidth={3} opacity={io(t, 32.5, 33.0)} />
      <circle cx={556} cy={948} r={8} fill="#FFFFFF" opacity={io(t, 32.5, 33.0)} />
    </Cam>
  </g>) },
  // 12 · 33.7–38.9 · "le toca la cadera y se la disloca. Con un solo toque": una mano de luz toca la cadera; destello en el hueso; Jacob se dobla.
  { at: 33.7, draw: (lt, t) => { const tc = io3(t, 34.6, 35.4), bk = io3(t, 36.1, 36.8); return (<g>
    <Cam t={t} k={[[33.7, 540, 1250, 1.3], [36.3, 540, 1300, 1.55, -3], [38.9, 540, 1250, 1.35, 0]]}>
      <NightSky t={t} seed={567} dawn={0.3} />
      <Person x={480} y={1560 + bk * 50} s={1.1} p={mix(POSE.carry, POSE.kneel, bk * 0.7)} rim={SILV} fill="#03040A" />
      <Hand x={820 - tc * 230} y={1180} s={0.75} rot={190} curl={0.1} fill="#FBF7EE" rim={HOT} />
      <Soft cx={500} cy={1200} rx={80 + bk * 200} ry={80 + bk * 200} c={HOT} o={tc} />
      <Shock x={500} y={1200} p={io3(t, 36.1, 37.0)} c={HOT} r={600} flat={0.9} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 36.1, 0.3) * 0.45} />
  </g>); } },
  // 13 · 38.9–44.8 · "si con un toque podía romperlo… pudo haber ganado en el primer segundo": la figura de luz crece, majestuosa; Jacob, pequeño, de rodillas, aferrado.
  { at: 38.9, draw: (lt, t) => { const g = io3(t, 39.6, 43.6); return (<g>
    <Cam t={t} k={[[38.9, 540, 1350, 0.9], [44.8, 540, 1100, 0.72]]}>
      <NightSky t={t} seed={568} dawn={0.45} />
      <GodRays x={540} y={600} t={t} dir={Math.PI / 2} spread={1.2} n={12} c={HOT} o={g * 0.6} />
      <path d="M-500 1600 L 1580 1600 L 1580 2600 L -500 2600 Z" fill="#05060A" />
      <LightMan x={640} y={1600} s={1 + g * 0.5} p={POSE.stand} t={t} glow={0.7 + g * 0.3} />
      <Person x={400} y={1600} s={0.7} p={POSE.kneel} rim={SILV} fill="#03040A" />
    </Cam>
  </g>); } },
  // 14 · 44.8–46.9 · "«Suéltame, que ya amanece»": el primer rayo del sol asoma en el horizonte y cruza el cuadro.
  { at: 44.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[44.8, 540, 1200, 0.8], [46.9, 540, 1200, 0.86]]}>
      <NightSky t={t} seed={569} dawn={1} />
      <Soft cx={540} cy={1450} rx={260 + io(t, 45, 46.6) * 300} ry={160 + io(t, 45, 46.6) * 100} c="#FFE2A0" o={0.9} />
      <circle cx={540} cy={1480} r={110} fill="#FFF2C8" opacity={io(t, 45.0, 46.4)} />
      <path d="M-500 1480 L 1580 1480 L 1580 2600 L -500 2600 Z" fill="#06070A" />
      <Grapple x={540} y={1480} s={0.45} t={t} glow={0.6} kneel={0.6} />
    </Cam>
  </g>) },
  // 15 · 46.9–50.6 · "Jacob, cojeando, sin fuerzas": contraluz del alba; Jacob de rodillas, aferrado al brazo de la luz.
  { at: 46.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[46.9, 540, 1250, 1.0], [50.6, 540, 1200, 1.1]]}>
      <NightSky t={t} seed={570} dawn={1} />
      <path d="M-500 1600 L 1580 1600 L 1580 2600 L -500 2600 Z" fill="#08070A" />
      <LightMan x={660} y={1600} s={1.1} p={POSE.point} t={t} glow={0.7} flip />
      <Person x={420} y={1600} s={1.0} p={POSE.kneel} rim={DAWN} fill="#05040A" />
      <path d="M470 1080 L 600 1050" stroke="#05040A" strokeWidth={34} strokeLinecap="round" />
    </Cam>
  </g>) },
  // 16 · 50.6–54.2 · "«No te soltaré… hasta que me bendigas»": PRIMERÍSIMO PLANO: la mano de sombra aprieta la muñeca de luz; empuje lento.
  { at: 50.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[50.6, 540, 960, 1.1], [54.2, 540, 960, 1.4]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#120A08" />
      <Soft cx={600} cy={900} rx={600} ry={500} c="#FFE2A0" o={0.5} />
      <path d="M1200 780 L 640 900" stroke="#FBF7EE" strokeWidth={110} strokeLinecap="round" />
      <Hand x={560} y={930} s={2.0} rot={-30} curl={0.95} fill="#05040A" rim={DAWN} />
    </Cam>
  </g>) },
  // 17 · 54.2–62.0 · "le cambia el nombre… Israel… luchaste con Dios y venciste": la mano de luz sobre la cabeza de Jacob (rima con Isaac); estallido de luz en "Israel".
  { at: 54.2, draw: (lt, t) => { const b = io3(t, 57.6, 59.0); return (<g>
    <Cam t={t} k={[[54.2, 540, 1200, 0.9], [62.0, 540, 1100, 1.05]]}>
      <NightSky t={t} seed={571} dawn={1} />
      <GodRays x={540} y={900} t={t} dir={Math.PI / 2} spread={2.2} n={16} c={HOT} o={0.25 + b * 0.4} />
      <path d="M-500 1600 L 1580 1600 L 1580 2600 L -500 2600 Z" fill="#08070A" />
      <LightMan x={640} y={1600} s={1.25} p={POSE.stand} t={t} glow={0.8 + b * 0.4} />
      <Person x={460} y={1600} s={0.9} p={POSE.pray} rim={DAWN} fill="#05040A" />
      <Hand x={500} y={980} s={0.9} rot={170} curl={0.1} fill="#FBF7EE" rim={HOT} />
      <Motes t={t} c={HOT} n={60} rise={40} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 58.0, 0.4) * 0.6} />
  </g>); } },
  // 18 · 62.0–63.9 · "Génesis 32": la orilla al amanecer, ya vacía: huellas en el barro y una piedra.
  { at: 62.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[62.0, 540, 1100, 1.0], [63.9, 540, 1100, 1.08]]}>
      <NightSky t={t} seed={572} dawn={1} />
      <River y={1250} t={t} moon={0.2} />
      <path d="M-300 1500 Q 540 1440 1380 1500 L 1380 2600 L -300 2600 Z" fill="#2A1E16" />
      {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={300 + i * 45 + (i % 2) * 20} cy={1600 + rnd(i) * 60} rx={18} ry={9} fill="#120C08" />)}
    </Cam>
  </g>) },
  // 19 · 63.9–69.7 · "no lo dejó ganar porque fuera fuerte… porque no lo soltó": PLANO GENERAL: Jacob cojeando hacia el ejército, con el sol detrás.
  { at: 63.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[63.9, 540, 1250, 0.85], [69.7, 600, 1200, 0.95]]}>
      <NightSky t={t} seed={573} dawn={1} />
      <Soft cx={300} cy={1350} rx={600} ry={300} c="#FFE2A0" o={0.6} />
      <path d="M-500 1500 L 1580 1500 L 1580 2600 L -500 2600 Z" fill="#100A08" />
      {Array.from({ length: 18 }, (_, i) => <Warrior key={i} x={760 + i * 30} y={1490} s={0.06} rim="#FF9A5A" />)}
      <Person x={360 + (t - 63.9) * 40} y={1520} s={0.6} p={walkPose(t * 3)} rim={DAWN} rot={Math.sin(t * 3) * 4} />
    </Cam>
  </g>) },
  // 20 · 69.7–fin · "Si hoy sientes que estás peleando con Dios… no lo sueltes": hoy: una persona de rodillas junto a la cama, de noche; una luz suave a su lado (rima con el cuadro 1). Funde a negro.
  { at: 69.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[69.7, 540, 1200, 1.0], [75.6, 540, 1150, 1.15]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#05070C" />
      <rect x={160} y={500} width={300} height={420} fill="#0E1628" stroke="#2A3A5A" strokeWidth={6} /><Moon x={310} y={640} r={50} o={0.7} />
      <path d="M520 1350 L 1000 1350 L 1000 1520 L 520 1520 Z" fill="#141826" />
      <Person x={460} y={1580} s={0.95} p={POSE.pray} rim={SILV} />
      <g opacity={io(t, 71.0, 73.0)}><Soft cx={720} cy={1150} rx={300} ry={500} c={HOT} o={0.4} /></g>
      <Motes t={t} c={HOT} n={30} rise={20} />
    </Cam>
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 75.0, 75.6)} />
  </g>) },
];

export const { C: ZKJacob, total: ZK56_TOTAL } = makeFilm({
  worlds, W, voice: "zk56/voz.mp3", songVol: 0, cine: true, hits: [0.05, 24.6, 36.1, 58.0],
  keys: ["peleo", "dios", "noche", "ganar", "jacob", "aterrado", "robado", "bendicion", "esau", "400", "rio", "oscuridad", "encima", "aguantar", "amanecer", "cede", "peor", "cadera", "disloca", "toque", "clave", "romperlo", "segundo", "sueltame", "cojeando", "soltare", "bendigas", "nombre", "israel", "venciste", "genesis", "fuerte", "solto", "sueltes", "guarda"],
});
