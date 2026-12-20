import React from "react";
import d from "../../public/zk57/voz.json";
import { makeFilm, World, Cam, Person, POSE, Embers, io, io3, rnd, flashAt, Fire, Lightning, Smoke, Dust, walkPose } from "./ZKC";
import { Shock, Hand } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Soft } from "./CineFX";

// ZK57 · ¿Qué le pasaba a quien tocaba el Arca? (2 Samuel 6:3-7; 1 Samuel 5:2-4; 6:13-19; Apocalipsis 11:19).
// Método Víctor: pregunta en el cuadro 1 con el objeto en pantalla; escalada de 3 casos (Uza → Dagón → Bet-semes);
// "¿y sabes lo peor?" con silencio; respuesta final opuesta a lo esperado ("no se perdió: volvió con su dueño"); CTA para compartir.
// Cine: el Arca es la ÚNICA fuente de luz en casi todo el video (luz motivada: el oro y la gloria entre los querubines);
// el ídolo cae dos veces (repetición con escalada); rima final con la cabeza rota de Dagón.
// Paleta: oro cálido + negro profundo; polvo ocre de día; azul celeste solo para el cielo de Apocalipsis.
const W = d as { w: string; s: number; e: number }[];
const GOLD = "#FFCF6A", GLORY = "#FFF4D8", OCHRE = "#C8904A", SKY = "#BFD8FF";

// el Arca: cofre de oro con varas y dos querubines arrodillados frente a frente; la gloria brilla entre sus alas.
const Ark: React.FC<{ x: number; y: number; s?: number; t: number; glory?: number; tilt?: number; open?: number }> = ({ x, y, s = 1, t, glory = 1, tilt = 0, open = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <Soft cx={0} cy={-260} rx={520} ry={420} c={GOLD} o={0.35 * glory} />
    <path d="M-420 -40 L 420 -40" stroke="#8A6420" strokeWidth={26} strokeLinecap="round" />
    <rect x={-260} y={-200} width={520} height={260} rx={10} fill="#B8862A" stroke={GOLD} strokeWidth={6} />
    <rect x={-240} y={-180} width={480} height={30} fill={GOLD} opacity={0.7} />
    {Array.from({ length: 5 }, (_, i) => <rect key={i} x={-220 + i * 96} y={-130} width={60} height={150} fill="#9A6E1E" opacity={0.6} />)}
    <g transform={`translate(0 -200) rotate(${-open * 60} -270 0)`}><rect x={-270} y={-24} width={540} height={28} fill={GOLD} /></g>
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 170} -228) scale(${-sd} 1)`}>
      <path d="M0 0 L -30 -110 L 20 -120 L 40 0 Z" fill="#D8A440" />
      <circle cx={-6} cy={-138} r={24} fill="#D8A440" />
      <path d="M-10 -100 C 60 -220 180 -230 200 -170 C 150 -170 110 -130 90 -90 Z" fill={GOLD} stroke="#8A6420" strokeWidth={3} />
    </g>)}
    <Soft cx={0} cy={-300} rx={110} ry={150} c={GLORY} o={glory * (0.8 + 0.2 * Math.sin(t * 3))} />
    {open > 0 && <path d={`M-200 -210 L 200 -210 L ${420 + open * 200} -1400 L ${-420 - open * 200} -1400 Z`} fill={GLORY} opacity={open * 0.7} />}
  </g>
);
// Dagón: ídolo de piedra, torso de hombre con cola de pez; puede caer y romperse.
const Dagon: React.FC<{ x: number; y: number; s?: number; fall?: number; broken?: number; eyes?: number; t: number }> = ({ x, y, s = 1, fall = 0, broken = 0, eyes = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${fall * 88} 0 0)`}>
      <path d="M-120 0 Q -160 -300 -90 -520 L 90 -520 Q 160 -300 120 0 Z" fill="#3A3024" stroke="#6A5A44" strokeWidth={4} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M-100 ${-60 - i * 60} Q 0 ${-30 - i * 60} 100 ${-60 - i * 60}`} stroke="#2A2218" strokeWidth={8} fill="none" />)}
      <path d="M-120 0 L -230 80 L -60 40 L 0 110 L 60 40 L 230 80 L 120 0 Z" fill="#3A3024" />
      <path d="M-120 -760 L -90 -520 L 90 -520 L 120 -760 Z" fill="#4A3E2E" />
      {broken < 1 && <g opacity={1 - broken}>
        <g transform="translate(0 -840)"><ellipse rx={80} ry={96} fill="#4A3E2E" /><path d="M-90 -60 L -60 -150 L 0 -110 L 60 -150 L 90 -60 Z" fill="#5A4A34" />{[-30, 30].map((ex) => <ellipse key={ex} cx={ex} cy={-10} rx={14} ry={6} fill="#FF5A2A" opacity={eyes * (0.6 + 0.4 * Math.sin(t * 4))} />)}</g>
        {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 120} -740 L ${sd * 230} -560 L ${sd * 210} -540`} stroke="#4A3E2E" strokeWidth={46} strokeLinecap="round" fill="none" />)}
      </g>}
    </g>
    {broken > 0 && <g opacity={broken}>
      <g transform="translate(860 60) rotate(-70)"><ellipse rx={80} ry={96} fill="#4A3E2E" /><path d="M-90 -60 L -60 -150 L 0 -110 L 60 -150 L 90 -60 Z" fill="#5A4A34" /></g>
      {[-1, 1].map((sd) => <path key={sd} d={`M${700 + sd * 90} 90 l 60 -30 l 30 40`} stroke="#4A3E2E" strokeWidth={34} strokeLinecap="round" fill="none" />)}
    </g>}
  </g>
);
const Ox: React.FC<{ x: number; y: number; s?: number; t: number; trip?: number }> = ({ x, y, s = 1, t, trip = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${trip * 14}) scale(${s})`}>
    <ellipse cx={0} cy={-150} rx={180} ry={90} fill="#120C08" />
    <path d="M150 -190 Q 230 -220 260 -160 Q 250 -110 190 -120 Z" fill="#120C08" />
    <path d="M220 -200 Q 250 -260 290 -250 M210 -205 Q 190 -270 150 -265" stroke="#D8C8A0" strokeWidth={8} fill="none" />
    {[-120, -60, 60, 120].map((lx, i) => <path key={lx} d={`M${lx} -90 L ${lx + Math.sin(t * 6 + i) * 14 + (i === 3 ? trip * 40 : 0)} 0`} stroke="#120C08" strokeWidth={26} />)}
  </g>
);
const Cart: React.FC<{ x: number; y: number; s?: number; t: number; tilt?: number; glory?: number }> = ({ x, y, s = 1, t, tilt = 0, glory = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <rect x={-340} y={-80} width={680} height={50} fill="#2A1A0E" />
    {[-240, 240].map((wx) => <g key={wx} transform={`translate(${wx} 0) rotate(${t * 60})`}><circle r={80} fill="none" stroke="#2A1A0E" strokeWidth={16} />{[0, 60, 120].map((a) => <path key={a} d="M-80 0 L 80 0" stroke="#2A1A0E" strokeWidth={8} transform={`rotate(${a})`} />)}</g>)}
    <Ark x={0} y={-90} s={0.7} t={t} glory={glory} />
  </g>
);

const worlds: World[] = [
  // 1 · 0–3.0 · GANCHO: el Arca de oro brillando en la oscuridad; una mano de sombra se acerca desde abajo; chispas.
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 540, 1000, 1.0], [3.0, 540, 980, 1.14]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#050302" />
      <GodRays x={540} y={-200} t={t} dir={Math.PI / 2} spread={0.3} n={8} c={GLORY} o={0.45} />
      <Ark x={540} y={1150} s={1.2} t={t} />
      <Hand x={540} y={1700 - io3(t, 0.2, 2.6) * 300} s={1.6} rot={-90} curl={0.1} fill="#050302" rim={GOLD} />
      <Motes t={t} c={GOLD} n={50} rise={40} />
    </Cam>
    <rect width={1080} height={1920} fill={GLORY} opacity={flashAt(t, 0.05, 0.3) * 0.4} />
  </g>) },
  // 2 · 3.0–5.1 · "Uza lo hizo con buena intención": un hombre camina junto a la carreta, la cara iluminada por el oro.
  { at: 3.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[3.0, 600, 1150, 1.2], [5.1, 560, 1150, 1.25]]}>
      <CineSky t={t} top="#5A6A88" mid="#C8B090" low="#F0D8A8" c1={[0.6, 0.6, 0.6]} c2={[1, 0.88, 0.66]} seed={571} speed={6} />
      <path d="M-300 1500 L 1380 1500 L 1380 2600 L -300 2600 Z" fill="#6A4A2A" />
      <Cart x={760} y={1470} s={0.9} t={t} />
      <Person x={330} y={1520} s={0.9} p={walkPose(t * 4)} rim={GOLD} fill="#2A1A0E" />
      <Dust t={t} n={30} c="#E8C890" cx={540} cy={1450} r={600} />
    </Cam>
  </g>) },
  // 3 · 5.1–7.0 · "Llevaban el arca en una carreta": PLANO GENERAL: la procesión, bueyes, gente con palmas y tambores, polvo.
  { at: 5.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[5.1, 540, 1150, 0.7], [7.0, 600, 1150, 0.74]]}>
      <CineSky t={t} top="#5A6A88" mid="#C8B090" low="#F0D8A8" c1={[0.6, 0.6, 0.6]} c2={[1, 0.88, 0.66]} seed={572} speed={6} />
      <path d="M-800 1400 Q 540 1340 1880 1400 L 1880 2600 L -800 2600 Z" fill="#7A5A34" />
      <Ox x={60} y={1400} s={0.5} t={t} /><Cart x={380} y={1390} s={0.5} t={t} />
      {Array.from({ length: 14 }, (_, i) => <Person key={i} x={560 + i * 70} y={1410 + (i % 3) * 12} s={0.24} p={i % 3 ? walkPose(t * 4 + i) : POSE.armsUp} rim={GOLD} fill="#2A1A0E" />)}
      <Haze t={t} y={1380} c="#E8C890" o={0.4} />
    </Cam>
  </g>) },
  // 4 · 7.0–9.9 · "Los bueyes tropezaron, el arca se ladeó": el buey tropieza, la carreta se inclina, polvo; la cámara se sacude.
  { at: 7.0, draw: (lt, t) => { const tr = io3(t, 7.3, 8.2); return (<g>
    <Cam t={t} k={[[7.0, 540, 1250, 1.0, 0], [8.2, 560, 1260, 1.06, -3], [9.9, 540, 1250, 1.1, 1]]}>
      <CineSky t={t} top="#5A6A88" mid="#C8B090" low="#F0D8A8" c1={[0.6, 0.6, 0.6]} c2={[1, 0.88, 0.66]} seed={573} speed={6} />
      <path d="M-300 1500 L 1380 1500 L 1380 2600 L -300 2600 Z" fill="#6A4A2A" />
      <Ox x={180} y={1500} s={0.9} t={t} trip={tr} />
      <Cart x={720} y={1480} s={0.85} t={t} tilt={tr * 14} />
      <Dust t={t} n={60} c="#E8C890" cx={400} cy={1480} r={400 * tr + 50} />
    </Cam>
  </g>); } },
  // 5 · 9.9–12.3 · "y él estiró la mano para que no cayera": cámara lenta: la mano avanza hacia el borde de oro.
  { at: 9.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[9.9, 540, 960, 1.4], [12.3, 560, 960, 1.6]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#1A120A" />
      <Ark x={760} y={1150} s={1.0} t={t} tilt={12} />
      <Hand x={100 + io(t, 10.0, 12.2) * 320} y={980} s={1.8} rot={-10} curl={0.05} fill="#2A1A0E" rim={GOLD} />
    </Cam>
  </g>) },
  // 6 · 12.3–14.7 · "Cayó muerto. Ahí mismo.": destello blanco; la silueta de Uza cae; luego silencio.
  { at: 12.3, draw: (lt, t) => { const f = io3(t, 12.5, 13.4); return (<g>
    <Cam t={t} k={[[12.3, 540, 1200, 1.0], [14.7, 540, 1250, 0.95]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#120C08" />
      <Ark x={720} y={1350} s={0.8} t={t} glory={1.5} tilt={8} />
      <Person x={360} y={1560} s={1.0} p={f > 0.5 ? POSE.lie : POSE.raise} rim={GOLD} fill="#1A0E06" rot={f * 10} />
      <Shock x={560} y={1150} p={io3(t, 12.4, 13.2)} c={GLORY} r={1000} flat={0.5} />
    </Cam>
    <rect width={1080} height={1920} fill={GLORY} opacity={flashAt(t, 12.4, 0.45) * 0.85} />
  </g>); } },
  // 7 · 14.7–16.6 · "Segundo de Samuel, seis": el polvo baja; el arca sigue brillando; la gente de rodillas a lo lejos.
  { at: 14.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[14.7, 540, 1200, 0.75], [16.6, 540, 1180, 0.8]]}>
      <CineSky t={t} top="#3A3A48" mid="#8A7A70" low="#C8A07A" c1={[0.4, 0.38, 0.4]} c2={[0.8, 0.62, 0.48]} seed={574} speed={4} />
      <path d="M-500 1450 L 1580 1450 L 1580 2600 L -500 2600 Z" fill="#4A3420" />
      <Cart x={540} y={1440} s={0.6} t={0} tilt={8} glory={1.2} />
      {Array.from({ length: 12 }, (_, i) => <Person key={i} x={60 + i * 90 + (i > 5 ? 120 : 0)} y={1560} s={0.3} p={POSE.kneel} rim={GOLD} fill="#2A1A0E" />)}
      <Dust t={t} n={40} c="#C8A07A" cx={540} cy={1400} r={500} />
    </Cam>
  </g>) },
  // 8 · 16.6–18.8 · "Pero no solo pasaba con los de Israel": de noche, soldados filisteos se llevan el arca con antorchas.
  { at: 16.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[16.6, 400, 1200, 0.9], [18.8, 700, 1200, 0.9]]}>
      <CineSky t={t} top="#02030A" mid="#0E1020" low="#2A1A1A" c1={[0.08, 0.08, 0.12]} c2={[0.3, 0.18, 0.14]} seed={575} />
      <path d="M-500 1500 L 1580 1500 L 1580 2600 L -500 2600 Z" fill="#05040A" />
      {[260, 820].map((px, i) => <g key={i}><Person x={px + (t - 16.6) * 120} y={1520} s={0.7} p={POSE.carry} rim="#FF8A3A" fill="#0A0604" /><Fire x={px + 80 + (t - 16.6) * 120} y={1120} s={0.4} t={t + i} /></g>)}
      <Ark x={540 + (t - 16.6) * 120} y={1250} s={0.55} t={t} />
    </Cam>
  </g>) },
  // 9 · 18.8–22.9 · "la pusieron en el templo de su dios, Dagón": interior del templo pagano; el ídolo gigante con ojos de brasa; el arca a sus pies.
  { at: 18.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[18.8, 540, 1300, 0.65], [22.9, 540, 1200, 0.78]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#080504" />
      {[-1, 1].map((sd) => Array.from({ length: 3 }, (_, i) => <rect key={`${sd}${i}`} x={540 + sd * (380 + i * 160) - 50} y={300} width={100} height={1400} fill="#140C08" />))}
      <Soft cx={540} cy={900} rx={600} ry={700} c="#FF6A2A" o={0.2} />
      <Dagon x={540} y={1450} s={1.1} t={t} />
      <Fire x={200} y={1500} s={0.8} t={t} /><Fire x={880} y={1500} s={0.8} t={t + 1} />
      <Ark x={540} y={1720} s={0.55} t={t} />
    </Cam>
  </g>) },
  // 10 · 22.9–27.0 · "A la mañana siguiente, la estatua estaba tirada boca abajo frente al arca": rayo de luz de la mañana; el ídolo en el suelo.
  { at: 22.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[22.9, 540, 1250, 0.8], [27.0, 540, 1300, 0.9]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0806" />
      <GodRays x={200} y={-100} t={t} dir={1.15} spread={0.2} n={6} c="#FFE2B0" o={0.6} />
      <Dagon x={120} y={1560} s={0.9} fall={1} t={t} eyes={0} />
      <Ark x={940} y={1620} s={0.42} t={t} glory={1.3} />
      <Dust t={t} n={40} c="#FFE2B0" cx={500} cy={1000} r={500} />
    </Cam>
  </g>) },
  // 11 · 27.0–28.4 · "La levantaron": hombres tiran de cuerdas y el ídolo vuelve a ponerse de pie.
  { at: 27.0, draw: (lt, t) => { const up = io3(t, 27.1, 28.3); return (<g>
    <Cam t={t} k={[[27.0, 540, 1250, 0.75], [28.4, 540, 1250, 0.8]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0806" />
      <Dagon x={540} y={1560} s={0.9} fall={1 - up} t={t} eyes={0} />
      {[160, 260, 860].map((px, i) => <g key={i}><Person x={px} y={1580} s={0.6} p={POSE.carry} rim={OCHRE} fill="#120A06" /><path d={`M${px} 1250 L 540 ${1560 - 700 * up}`} stroke="#8A6A3A" strokeWidth={5} /></g>)}
    </Cam>
  </g>); } },
  // 12 · 28.4–33.8 · "Al otro día amaneció otra vez en el suelo… con la cabeza y las manos cortadas": el ídolo caído y roto en el umbral.
  { at: 28.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[28.4, 540, 1300, 1.1], [33.8, 540, 1400, 0.85]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0806" />
      <GodRays x={540} y={-100} t={t} dir={Math.PI / 2} spread={0.25} n={6} c="#FFE2B0" o={0.5} />
      <path d="M-300 1700 L 1380 1700 L 1380 1740 L -300 1740 Z" fill="#2A2018" />
      <Dagon x={120} y={1640} s={0.9} fall={1} broken={io(t, 29.6, 31.0)} t={t} eyes={0} />
      <Ark x={960} y={1640} s={0.4} t={t} glory={1.4} />
      <Shock x={760} y={1680} p={io3(t, 30.6, 31.6)} c="#C8A070" r={500} flat={0.2} />
    </Cam>
  </g>) },
  // 13 · 33.8–35.0 · "¿Y sabes lo peor?": SILENCIO. Negro; solo el brillo entre los querubines.
  { at: 33.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[33.8, 540, 820, 2.2], [35.0, 540, 820, 2.4]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#010101" />
      <Ark x={540} y={1150} s={1.0} t={t} glory={0.8} />
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#010101" opacity={0.55} />
    </Cam>
  </g>) },
  // 14 · 35.0–38.8 · "En Bet-semes, unos hombres solo se asomaron a mirar adentro": campo de trigo; hombres inclinados sobre el arca abierta; la luz sale hacia arriba.
  { at: 35.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[35.0, 540, 1250, 0.8], [38.8, 540, 1250, 0.95]]}>
      <CineSky t={t} top="#3A4A6A" mid="#C8A878" low="#F0C888" c1={[0.5, 0.5, 0.5]} c2={[1, 0.8, 0.5]} seed={576} speed={5} />
      <path d="M-500 1450 L 1580 1450 L 1580 2600 L -500 2600 Z" fill="#B8903A" />
      {Array.from({ length: 90 }, (_, i) => <path key={i} d={`M${-400 + rnd(i) * 1900} ${1460 + rnd(i + 3) * 500} l 0 -${40 + rnd(i + 1) * 40}`} stroke="#E8C060" strokeWidth={4} />)}
      <Ark x={540} y={1560} s={0.7} t={t} open={io3(t, 35.6, 37.2)} />
      {[330, 750].map((px, i) => <Person key={i} x={px} y={1600} s={0.75} p={POSE.carry} rim={GOLD} fill="#2A1A0E" flip={i > 0} />)}
    </Cam>
  </g>) },
  // 15 · 38.8–39.9 · "y murieron": estallido de luz; las siluetas caen.
  { at: 38.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[38.8, 540, 1250, 0.95], [39.9, 540, 1250, 1.0]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#B8903A" />
      <Ark x={540} y={1560} s={0.7} t={t} open={1} glory={2} />
      {[330, 750].map((px, i) => <Person key={i} x={px} y={1600} s={0.75} p={POSE.lie} rim={GOLD} fill="#2A1A0E" />)}
    </Cam>
    <rect width={1080} height={1920} fill={GLORY} opacity={flashAt(t, 38.9, 0.5) * 0.9} />
  </g>) },
  // 16 · 39.9–44.1 · "todos se preguntan dónde está hoy… un día desapareció": el Lugar Santísimo vacío; un pedestal con polvo y un haz de luz.
  { at: 39.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[39.9, 540, 1150, 0.9], [44.1, 540, 1200, 1.05]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#060504" />
      <path d="M200 400 L 880 400 L 880 1700 L 200 1700 Z" fill="#0E0A08" stroke="#3A2A1A" strokeWidth={6} />
      <GodRays x={540} y={300} t={t} dir={Math.PI / 2} spread={0.15} n={5} c="#FFE2B0" o={0.45} />
      <rect x={380} y={1500} width={320} height={60} fill="#2A2018" />
      <Dust t={t} n={50} c="#FFE2B0" cx={540} cy={1100} r={300} />
    </Cam>
  </g>) },
  // 17 · 44.1–47.8 · "la Biblia no vuelve a nombrarla… hasta el último libro": viaje rápido a través de estrellas hacia una luz.
  { at: 44.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[44.1, 540, 960, 1.0], [47.8, 540, 960, 1.3]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020208" />
      {Array.from({ length: 120 }, (_, i) => { const a = rnd(i) * Math.PI * 2, r0 = 50 + rnd(i + 3) * 900, r = r0 * (1 + ((t - 44.1) * 0.6 + rnd(i + 5)) % 1.5); return <path key={i} d={`M${540 + Math.cos(a) * r} ${960 + Math.sin(a) * r} L ${540 + Math.cos(a) * r * 1.12} ${960 + Math.sin(a) * r * 1.12}`} stroke={SKY} strokeWidth={2 + rnd(i) * 3} opacity={0.6} />; })}
      <Soft cx={540} cy={960} rx={140 + io(t, 44.5, 47.6) * 500} ry={140 + io(t, 44.5, 47.6) * 500} c={GLORY} o={0.8} />
    </Cam>
  </g>) },
  // 18 · 47.8–54.3 · "Apocalipsis 11: el templo de Dios fue abierto en el cielo, y el arca se veía": puertas de luz se abren en las nubes; el arca aparece; relámpagos.
  { at: 47.8, draw: (lt, t) => { const o = io3(t, 49.2, 51.6); return (<g>
    <Cam t={t} k={[[47.8, 540, 1100, 0.7], [54.3, 540, 1000, 0.95]]}>
      <CineSky t={t} top="#0A1430" mid="#3A5A8A" low="#BFD8FF" c1={[0.3, 0.4, 0.6]} c2={[0.8, 0.88, 1]} seed={577} speed={20} />
      <Soft cx={540} cy={900} rx={700} ry={900} c={GLORY} o={0.4 + o * 0.4} />
      {[-1, 1].map((sd) => <path key={sd} d={`M540 300 L ${540 + sd * (60 + o * 380)} 300 L ${540 + sd * (60 + o * 380)} 1500 L 540 1500 Z`} fill="#E8EEF8" stroke="#FFFFFF" strokeWidth={4} opacity={1 - o * 0.85} />)}
      <GodRays x={540} y={900} t={t} dir={Math.PI / 2} spread={2.4} n={18} c={GLORY} o={o * 0.7} />
      <Ark x={540} y={1200} s={0.9 * o + 0.01} t={t} glory={1.6} />
      <path d="M-500 1650 Q 540 1500 1580 1650 L 1580 2600 L -500 2600 Z" fill="#DDE6F4" opacity={0.85} />
    </Cam>
    <Lightning x={180} on={flashAt(t, 52.0, 0.35)} seed={71} />
    <Lightning x={900} on={flashAt(t, 52.6, 0.35)} seed={72} />
  </g>); } },
  // 19 · 54.3–58.1 · "El arca no se perdió. Volvió con su dueño": el arca en el templo del cielo, en calma, rodeada de luz.
  { at: 54.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[54.3, 540, 1100, 1.0], [58.1, 540, 1080, 1.15]]}>
      <CineSky t={t} top="#1A2A4A" mid="#7A9AC8" low="#E8F0FF" c1={[0.4, 0.5, 0.7]} c2={[0.9, 0.94, 1]} seed={578} speed={6} />
      <GodRays x={540} y={-300} t={t} dir={Math.PI / 2} spread={0.6} n={12} c={GLORY} o={0.6} />
      <Ark x={540} y={1250} s={1.2} t={t} glory={1.8} />
      <Motes t={t} c={GLORY} n={60} rise={30} />
    </Cam>
  </g>) },
  // 20 · 58.1–fin · "La próxima vez que alguien te diga que Dios es un cuento… cuéntale lo de Dagón": la cabeza rota de Dagón en el polvo; la luz pasa sobre ella (rima). Funde a negro.
  { at: 58.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[58.1, 540, 1300, 1.4], [62.5, 540, 1300, 1.7]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#080604" />
      <Soft cx={300 + (t - 58.1) * 120} cy={1250} rx={360} ry={260} c={GOLD} o={0.45} />
      <g transform="translate(540 1300) rotate(-70)"><ellipse rx={130} ry={150} fill="#3A3024" stroke="#6A5A44" strokeWidth={4} /><path d="M-140 -90 L -100 -230 L 0 -170 L 100 -230 L 140 -90 Z" fill="#4A3E2E" /></g>
      <Dust t={t} n={40} c="#C8A070" cx={540} cy={1200} r={400} />
    </Cam>
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 62.0, 62.5)} />
  </g>) },
];

export const { C: ZKArca, total: ZK57_TOTAL } = makeFilm({
  worlds, W, voice: "zk57/voz.mp3", songVol: 0, cine: true, hits: [0.05, 12.4, 30.6, 38.9, 52.0],
  keys: ["arca", "alianza", "uza", "intencion", "carreta", "bueyes", "tropezaron", "ladeo", "mano", "muerto", "samuel", "israel", "filisteos", "robaron", "templo", "dagon", "estatua", "abajo", "levantaron", "cabeza", "manos", "cortadas", "peor", "bet-semes", "mirar", "murieron", "hoy", "desaparecio", "biblia", "apocalipsis", "cielo", "pacto", "perdio", "dueño", "cuento"],
});
