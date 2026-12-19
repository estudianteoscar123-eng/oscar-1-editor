import React from "react";
import d from "../../public/zk55/voz.json";
import { makeFilm, World, Cam, Person, POSE, Embers, io, io3, rnd, flashAt, Lightning, Fire, Smoke, Rain, Sea, walkPose } from "./ZKC";
import { Shock, Warrior, Foot, Ruler } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Soft } from "./CineFX";

// ZK55 · Los Nefilim (Génesis 6; Números 13:33; Judas 6; 1 Samuel 17). Enemigo: la versión de iglesia que se salta Génesis 6.
// Cine: ESCALA como lenguaje (el gigante siempre en contrapicado y el hombre diminuto), silencio en "lo que casi nadie conecta",
// rima final: el gigante que caía en todo el video cae ante un muchacho.
// Paleta: ocre y ámbar de tierra antigua + verde gris del diluvio; acento ámbar en los ojos de los gigantes.
const W = d as { w: string; s: number; e: number }[];
const AMB = "#FFB050", HOT = "#FFF4E0", ICE = "#CFE0F8", MUD = "#2A2018";

const Storm: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <CineSky t={t} top="#05070A" mid="#1A2226" low="#3A4440" c1={[0.16, 0.2, 0.2]} c2={[0.4, 0.46, 0.42]} seed={seed} speed={40} />;
const Dusk: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <CineSky t={t} top="#120A0A" mid="#5A2A18" low="#D8803A" c1={[0.5, 0.24, 0.14]} c2={[0.95, 0.6, 0.3]} seed={seed} speed={10} />;

// gigante: silueta enorme con borde ámbar y ojos encendidos
const Giant: React.FC<{ x: number; y: number; s?: number; t: number; p?: typeof POSE.stand; eyes?: number; rim?: string; rot?: number }> = ({ x, y, s = 1, t, p = POSE.stand, eyes = 1, rim = AMB, rot = 0 }) => (
  <g>
    <Person x={x} y={y} s={s} p={p} rim={rim} fill="#060403" rot={rot} />
    {eyes > 0 && rot === 0 && [-1, 1].map((sd) => <circle key={sd} cx={x + sd * 14 * s} cy={y - 552 * s} r={5 * s} fill="#FFD080" opacity={eyes * (0.7 + 0.3 * Math.sin(t * 3))} />)}
  </g>
);
const Fallen: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; open?: number; turn?: number }> = ({ x, y, s = 1, t, o = 1, open = 1, turn = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 - turn * 2 > -1 ? 1 : 1)} ${s})`} opacity={o}>
    {[-1, 1].map((sd) => <path key={sd} transform={`scale(${sd} 1) rotate(${-10 + (1 - open) * 40 + Math.sin(t * 1.4) * 3})`} d="M20 -560 C 200 -900 520 -980 640 -820 C 520 -800 480 -700 520 -600 C 420 -640 380 -560 400 -470 C 300 -520 220 -470 200 -380 Z" fill="#0A0806" stroke={AMB} strokeWidth={3} opacity={0.95} />)}
    <Person x={0} y={0} s={1} p={POSE.stand} rim={AMB} fill="#060403" robe />
  </g>
);
const Chain: React.FC<{ x: number; y1: number; y2: number; o?: number }> = ({ x, y1, y2, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: Math.max(1, Math.floor((y2 - y1) / 46)) }, (_, i) => <ellipse key={i} cx={x} cy={y1 + i * 46} rx={i % 2 ? 6 : 16} ry={26} fill="none" stroke="#6A5A4A" strokeWidth={7} />)}</g>
);
const Village: React.FC<{ y: number; c?: string; lit?: number; t: number }> = ({ y, c = "#140C08", lit = 1, t }) => (
  <g>{Array.from({ length: 11 }, (_, i) => { const x = -200 + i * 150 + rnd(i) * 40, h = 90 + rnd(i + 3) * 70; return <g key={i}><path d={`M${x - 60} ${y} L ${x - 60} ${y - h} L ${x} ${y - h - 50} L ${x + 60} ${y - h} L ${x + 60} ${y} Z`} fill={c} /><rect x={x - 14} y={y - h * 0.6} width={22} height={28} fill="#FFB060" opacity={lit * (0.6 + 0.3 * Math.sin(t * 5 + i))} /></g>; })}</g>
);

const worlds: World[] = [
  // 1 · 0–4.2 · GANCHO: un gigante de pie en la tormenta junto a hombres diminutos. Relámpago.
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 540, 1100, 0.78], [4.2, 540, 1000, 0.9]]}>
      <Storm t={t} seed={551} />
      <path d="M-600 1500 Q 540 1440 1680 1500 L 1680 2600 L -600 2600 Z" fill="#0A0806" />
      <Soft cx={540} cy={800} rx={500} ry={800} c={AMB} o={0.2} />
      <Warrior x={540} y={1500} s={1.25} rim={AMB} armUp={0.2} />
      {[-1, 1].map((sd) => <g key={sd}><Soft cx={540 + sd * 26} cy={575} rx={40} ry={24} c="#FF8A2A" o={0.9} /><ellipse cx={540 + sd * 26} cy={575} rx={14} ry={6} fill="#FFE0A0" /></g>)}
      {Array.from({ length: 6 }, (_, i) => <Person key={i} x={150 + i * 160 + (i > 2 ? 160 : 0)} y={1500} s={0.38} p={POSE.stand} rim={ICE} />)}
      <Rain t={t} n={110} c="#9AB0B8" o={0.5} />
    </Cam>
    <Lightning x={820} on={flashAt(t, 0.05, 0.45)} seed={55} />
    <Lightning x={240} on={flashAt(t, 2.3, 0.35)} seed={56} />
  </g>) },
  // 2 · 4.2–6.4 · "Génesis capítulo 6": una antorcha ilumina en una cueva un grabado de figuras gigantes junto a hombres.
  { at: 4.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[4.2, 380, 1000, 1.1], [6.4, 700, 980, 1.15]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#120C08" />
      <Soft cx={200 + (t - 4.2) * 260} cy={1000} rx={600} ry={600} c={AMB} o={0.55} />
      {Array.from({ length: 5 }, (_, i) => <g key={i} opacity={0.7}><Person x={140 + i * 220} y={1250} s={i % 2 ? 0.9 : 0.3} p={i % 2 ? POSE.armsUp : POSE.stand} fill="#4A2A16" rim="#E0A060" /></g>)}
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${rnd(i) * 1080} ${700 + rnd(i + 1) * 700} l ${20 + rnd(i + 2) * 40} ${-10 + rnd(i + 3) * 20}`} stroke="#3A2418" strokeWidth={3} />)}
      <Fire x={200 + (t - 4.2) * 260} y={1500} s={0.7} t={t} />
    </Cam>
  </g>) },
  // 3 · 6.4–9.8 · "Los hijos de Dios vieron que las hijas de los hombres eran hermosas": desde el cielo, seres de luz miran una aldea junto al río.
  { at: 6.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[6.4, 540, 800, 0.8], [9.8, 540, 1050, 0.85]]}>
      <Dusk t={t} seed={552} />
      {Array.from({ length: 7 }, (_, i) => <g key={i}><Soft cx={120 + i * 140} cy={260 + (i % 2) * 70} rx={60} ry={110} c={HOT} o={0.6} /><Person x={120 + i * 140} y={360 + (i % 2) * 70} s={0.25} p={POSE.stand} fill="#FFF6E6" rim={HOT} robe /></g>)}
      <path d="M-500 1350 Q 540 1290 1580 1350 L 1580 2600 L -500 2600 Z" fill="#20140C" />
      <Village y={1350} t={t} />
      <path d="M-500 1500 Q 540 1440 1580 1520 L 1580 1580 Q 540 1500 -500 1560 Z" fill="#E8A060" opacity={0.6} />
      {[380, 520, 700].map((x, i) => <Person key={i} x={x} y={1480} s={0.32} p={i === 1 ? POSE.carry : POSE.stand} rim={AMB} robe />)}
    </Cam>
  </g>) },
  // 4 · 9.8–12.8 · "y tomaron para sí las que quisieron": las luces bajan del cielo como estrellas fugaces hacia la aldea.
  { at: 9.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[9.8, 540, 1000, 0.85], [12.8, 540, 1100, 0.95]]}>
      <CineSky t={t} top="#05040A" mid="#1A1020" low="#5A2A20" c1={[0.14, 0.1, 0.16]} c2={[0.5, 0.26, 0.2]} seed={553} />
      {Array.from({ length: 9 }, (_, i) => { const p = io(t, 10.0 + i * 0.22, 11.4 + i * 0.22); const x0 = 100 + i * 110, x1 = 200 + rnd(i) * 700; return <g key={i} opacity={p > 0 && p < 1 ? 1 : 0}><path d={`M${x0 + (x1 - x0) * p} ${-100 + p * 1450} L ${x0 + (x1 - x0) * (p - 0.12)} ${-100 + (p - 0.12) * 1450}`} stroke={HOT} strokeWidth={8} strokeLinecap="round" /><Soft cx={x0 + (x1 - x0) * p} cy={-100 + p * 1450} rx={50} ry={50} c={HOT} o={0.8} /></g>; })}
      <path d="M-500 1350 Q 540 1290 1580 1350 L 1580 2600 L -500 2600 Z" fill="#100A08" />
      <Village y={1350} t={t} lit={0.6} />
      {Array.from({ length: 9 }, (_, i) => <Soft key={i} cx={200 + rnd(i) * 700} cy={1340} rx={140} ry={50} c={HOT} o={io(t, 11.4 + i * 0.22, 11.8 + i * 0.22) * 0.6} />)}
    </Cam>
  </g>) },
  // 5 · 12.8–17.0 · "muchos estudiosos creen que eran ángeles": CONTRAPICADO: un ser alado de alas oscuras sobre un techo, contra la luna.
  { at: 12.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[12.8, 540, 1300, 0.75], [17.0, 540, 1150, 0.9]]}>
      <CineSky t={t} top="#020206" mid="#0E0E1A" low="#2A2030" c1={[0.1, 0.1, 0.16]} c2={[0.3, 0.24, 0.3]} seed={554} />
      <Soft cx={540} cy={700} rx={260} ry={260} c="#F0E6D0" o={0.9} /><circle cx={540} cy={700} r={170} fill="#F4ECDA" />
      <path d="M-500 1700 L 300 1700 L 300 1500 L 780 1500 L 780 1700 L 1580 1700 L 1580 2600 L -500 2600 Z" fill="#050404" />
      <Fallen x={540} y={1500} s={0.95} t={t} open={io3(t, 13.4, 15.4)} />
    </Cam>
  </g>) },
  // 6 · 17.0–19.9 · "y de esa unión nacieron los Nefilim": una silueta de niño que crece hasta llenar el cuadro. Trueno.
  { at: 17.0, draw: (lt, t) => { const g = io3(t, 17.6, 19.6); return (<g>
    <Cam t={t} k={[[17.0, 540, 1300, 0.85], [19.9, 540, 1200, 0.85]]}>
      <Storm t={t} seed={555} />
      <path d="M-600 1700 Q 540 1660 1680 1700 L 1680 2600 L -600 2600 Z" fill="#080604" />
      <Giant x={540} y={1700} s={0.4 + g * 2.2} t={t} eyes={g} />
      <Person x={250} y={1700} s={0.6} p={POSE.back} rim={ICE} robe />
    </Cam>
    <Lightning x={700} on={flashAt(t, 19.0, 0.4)} seed={57} />
  </g>); } },
  // 7 · 19.9–23.3 · "los valientes de la antigüedad, hombres de renombre": un gigante con lanza al atardecer; hombres diminutos se inclinan.
  { at: 19.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[19.9, 540, 1250, 0.7], [23.3, 540, 1100, 0.8]]}>
      <Dusk t={t} seed={556} />
      <path d="M-500 1650 Q 540 1600 1580 1650 L 1580 2600 L -500 2600 Z" fill="#140A06" />
      <Warrior x={540} y={1650} s={1.15} rim={AMB} armUp={0.3} />
      {Array.from({ length: 8 }, (_, i) => <Person key={i} x={100 + i * 120 + (i > 3 ? 120 : 0)} y={1660} s={0.28} p={POSE.kneel} rim={AMB} />)}
      <Haze t={t} y={1600} c="#C87A40" o={0.35} />
    </Cam>
  </g>) },
  // 8 · 23.3–26.7 · "la tierra se llenó de violencia": aldeas ardiendo, siluetas que chocan, humo.
  { at: 23.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[23.3, 540, 1100, 0.9, 2], [26.7, 540, 1100, 1.0, -2]]}>
      <CineSky t={t} top="#0A0202" mid="#3A0A06" low="#8A3010" c1={[0.36, 0.08, 0.04]} c2={[0.8, 0.3, 0.1]} seed={557} speed={40} />
      <path d="M-500 1500 L 1580 1500 L 1580 2600 L -500 2600 Z" fill="#0A0404" />
      <Village y={1500} t={t} c="#0A0404" lit={0} />
      {Array.from({ length: 4 }, (_, i) => <Fire key={i} x={60 + i * 320} y={1480} s={1.3} t={t + i} />)}
      {Array.from({ length: 3 }, (_, i) => <g key={i}><Giant x={200 + i * 340} y={1520} s={0.9} t={t} p={POSE.angry} /><Person x={290 + i * 340} y={1520} s={0.35} p={POSE.fall} rim="#FF7A3A" /></g>)}
      <Embers t={t} n={60} c="#FF7A3A" />
    </Cam>
  </g>) },
  // 9 · 26.7–28.8 · "y Dios mandó el diluvio": una ola gigante cae sobre todo; lluvia, oscuridad.
  { at: 26.7, draw: (lt, t) => { const w = io3(t, 27.0, 28.6) * 0.72; return (<g>
    <Cam t={t} k={[[26.7, 540, 1000, 0.85], [28.8, 540, 1000, 0.95]]}>
      <Storm t={t} seed={558} />
      <Rain t={t} n={200} c="#8AA0A8" o={0.7} slant={-24} />
      <path d={`M-600 ${2000 - w * 1700} Q 200 ${1500 - w * 1900} 700 ${1700 - w * 1500} Q 1100 ${1900 - w * 1400} 1700 ${1800 - w * 1700} L 1700 2800 L -600 2800 Z`} fill="#1A2A2E" />
      <path d={`M-600 ${2000 - w * 1700} Q 200 ${1500 - w * 1900} 700 ${1700 - w * 1500}`} stroke="#C8D8D8" strokeWidth={10} fill="none" opacity={0.7} />
    </Cam>
    <Lightning x={540} on={flashAt(t, 27.3, 0.4)} seed={58} />
  </g>); } },
  // 10 · 28.8–31.5 · "pero no desaparecieron del todo": después del agua, en el barro, una huella gigante junto a una huella humana.
  { at: 28.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[28.8, 540, 960, 1.15], [31.5, 540, 960, 0.9]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#2A2420" />
      {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={rnd(i + 4) * 1920} rx={40 + rnd(i + 1) * 80} ry={14} fill="#1E1A16" opacity={0.6} />)}
      <Soft cx={540} cy={900} rx={500} ry={700} c="#8AA0A0" o={0.25} />
      <Foot x={540} y={1300} s={2.4} fill="#14100C" rim="#6A5A4A" />
      <Foot x={860} y={1500} s={0.3} fill="#14100C" rim="#6A5A4A" />
      <Rain t={t} n={30} c="#8AA0A8" o={0.25} />
    </Cam>
  </g>) },
  // 11 · 31.5–34.4 · "doce espías entran a la tierra prometida": doce siluetas en fila por una cresta; dos cargan un racimo enorme en un palo.
  { at: 31.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[31.5, 380, 1100, 0.85], [34.4, 700, 1100, 0.85]]}>
      <CineSky t={t} top="#2A3040" mid="#8A8A70" low="#E8C890" c1={[0.5, 0.5, 0.44]} c2={[0.95, 0.82, 0.56]} seed={559} speed={8} />
      <path d="M-500 1300 Q 540 1150 1580 1300 L 1580 2600 L -500 2600 Z" fill="#2A3018" />
      {Array.from({ length: 12 }, (_, i) => <Person key={i} x={-100 + i * 110 + (t - 31.5) * 60} y={1250 - Math.sin((i / 12) * Math.PI) * 120} s={0.3} p={walkPose(t * 6 + i)} rim="#FFE0A0" robe />)}
      <g transform={`translate(${560 + (t - 31.5) * 60} 1520)`}><Person x={-130} y={0} s={0.55} p={POSE.carry} rim="#FFE0A0" /><Person x={130} y={0} s={0.55} p={POSE.carry} rim="#FFE0A0" /><path d="M-170 -300 L 170 -300" stroke="#5A3A1A" strokeWidth={12} />{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={-40 + (i % 5) * 20 - Math.floor(i / 5) * 2} cy={-260 + Math.floor(i / 5) * 32} r={16 - Math.floor(i / 5)} fill="#4A1A40" stroke="#8A4A7A" strokeWidth={2} />)}</g>
    </Cam>
  </g>) },
  // 12 · 34.4–37.4 · "diez vuelven temblando": diez hombres corren de regreso, mirando atrás; la cámara tiembla.
  { at: 34.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[34.4, 560, 1100, 0.95, 1], [35.4, 520, 1110, 0.97, -1], [36.4, 560, 1100, 0.99, 1], [37.4, 540, 1100, 1.0, 0]]}>
      <Dusk t={t} seed={560} />
      <path d="M-500 1450 L 1580 1450 L 1580 2600 L -500 2600 Z" fill="#1A0E08" />
      {Array.from({ length: 10 }, (_, i) => <Person key={i} x={1100 - (t - 34.4) * 260 - i * 90} y={1450 + (i % 3) * 40} s={0.5 - (i % 3) * 0.06} p={walkPose(t * 14 + i * 2)} rim={AMB} flip />)}
      <Smoke x={1200 - (t - 34.4) * 260} y={1430} t={t} c="#A07050" o={0.35} dir={1} />
    </Cam>
  </g>) },
  // 13 · 37.4–40.6 · "Vimos gigantes, los hijos de Anac": CONTRAPICADO extremo: gigantes sobre las murallas de una ciudad, antorchas.
  { at: 37.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[37.4, 540, 1350, 0.7], [40.6, 540, 1150, 0.8]]}>
      <CineSky t={t} top="#060408" mid="#1E1214" low="#5A2A18" c1={[0.16, 0.1, 0.1]} c2={[0.5, 0.26, 0.14]} seed={561} />
      <path d="M-300 1700 L -300 1200 L 1380 1200 L 1380 1700 Z" fill="#0E0806" />
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-300 + i * 120} y={1150} width={70} height={60} fill="#0E0806" />)}
      {[200, 540, 880].map((x, i) => <Giant key={i} x={x} y={1200} s={1.2 + (i === 1 ? 0.3 : 0)} t={t + i} p={i === 1 ? POSE.angry : POSE.stand} />)}
      {[60, 1020].map((x, i) => <Fire key={i} x={x} y={1150} s={0.9} t={t + i} />)}
      <path d="M-300 1700 L 1380 1700 L 1380 2600 L -300 2600 Z" fill="#050302" />
    </Cam>
  </g>) },
  // 14 · 40.6–44.3 · "y a su lado parecíamos langostas": el pie del gigante llena el cuadro; los hombres, del tamaño de insectos.
  { at: 40.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[40.6, 540, 1300, 1.2], [44.3, 540, 1100, 0.75]]}>
      <Dusk t={t} seed={562} />
      <path d="M-800 1500 L 1880 1500 L 1880 2800 L -800 2800 Z" fill="#1A0E08" />
      <g transform="translate(540 1500)"><path d="M-260 0 L -230 -1400 L 230 -1400 L 260 0 Z" fill="#080504" stroke={AMB} strokeWidth={4} /><path d="M-320 0 Q -340 -140 -220 -180 L 360 -160 Q 520 -120 520 0 Z" fill="#080504" stroke={AMB} strokeWidth={4} /></g>
      {Array.from({ length: 7 }, (_, i) => <Person key={i} x={120 + i * 40 + (i > 3 ? 720 : 0)} y={1500} s={0.08} p={POSE.stand} rim={ICE} />)}
    </Cam>
  </g>) },
  // 15 · 44.3–46.9 · "Y aquí está lo que casi nadie conecta": SILENCIO. Negro; un eslabón de cadena brilla y cae.
  { at: 44.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[44.3, 540, 960, 1.4], [46.9, 540, 960, 1.6]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#010101" />
      <Soft cx={540} cy={700 + (t - 44.3) * 120} rx={160} ry={160} c={AMB} o={0.35} />
      <Chain x={540} y1={400 + (t - 44.3) * 120} y2={1100 + (t - 44.3) * 120} />
    </Cam>
  </g>) },
  // 16 · 46.9–51.5 · "ángeles que abandonaron su propia morada": un ser alado da la espalda a una puerta de luz y camina hacia lo oscuro.
  { at: 46.9, draw: (lt, t) => { const wk = io(t, 47.4, 51.2); return (<g>
    <Cam t={t} k={[[46.9, 540, 1000, 0.75], [51.5, 540, 1100, 0.9]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#030306" />
      <GodRays x={540} y={500} t={t} dir={Math.PI / 2} spread={0.3} n={8} c={HOT} o={0.5} />
      <rect x={430} y={300} width={220} height={420} rx={110} fill={HOT} /><Soft cx={540} cy={520} rx={400} ry={500} c={HOT} o={0.5} />
      <Fallen x={540} y={1100 + wk * 600} s={0.5 + wk * 0.6} t={t} o={1} open={0.6} />
    </Cam>
  </g>); } },
  // 17 · 51.5–55.8 · "Dios guarda encadenados en oscuridad hasta el día del juicio": abismo; figuras aladas colgando de cadenas en la oscuridad.
  { at: 51.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[51.5, 540, 800, 0.85], [55.8, 540, 1200, 0.95]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#030102" />
      <Soft cx={540} cy={2000} rx={900} ry={600} c="#7A1A0A" o={0.4} />
      {[220, 540, 860].map((x, i) => <g key={i}><Chain x={x} y1={-200} y2={700 + i * 120} /><g transform={`rotate(${Math.sin(t + i) * 3} ${x} ${700 + i * 120})`}><Fallen x={x} y={1350 + i * 120} s={0.55} t={t} open={0.15} /></g></g>)}
      <Embers t={t} n={30} c="#C84A1A" />
    </Cam>
  </g>) },
  // 18 · 55.8–60.2 · "en una de las ciudades donde quedaron los hijos de Anac": ciudad filistea al atardecer, estandartes, polvo.
  { at: 55.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[55.8, 540, 1100, 0.8], [60.2, 540, 1150, 0.9]]}>
      <Dusk t={t} seed={563} />
      <path d="M-500 1450 Q 540 1380 1580 1450 L 1580 2600 L -500 2600 Z" fill="#1A0E08" />
      <path d="M100 1420 L 100 1150 L 980 1150 L 980 1420 Z" fill="#120A06" />
      {[200, 540, 880].map((x, i) => <g key={i}><path d={`M${x - 70} 1150 L ${x - 70} 950 L ${x + 70} 950 L ${x + 70} 1150 Z`} fill="#120A06" /><path d={`M${x} 950 L ${x} 820`} stroke="#120A06" strokeWidth={6} /><path d={`M${x} 820 L ${x + 70 + Math.sin(t * 3 + i) * 10} 840 L ${x} 870 Z`} fill="#A01A10" /></g>)}
      <Haze t={t} y={1400} c="#E89A50" o={0.35} />
      <Motes t={t} c="#FFD8A0" n={30} />
    </Cam>
  </g>) },
  // 19 · 60.2–62.6 · "nació un guerrero de casi tres metros": Goliat con armadura, contrapicado; una regla de luz marca su altura junto a un hombre.
  { at: 60.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[60.2, 540, 1250, 0.7], [62.6, 540, 1150, 0.78]]}>
      <Dusk t={t} seed={564} />
      <path d="M-500 1700 L 1580 1700 L 1580 2600 L -500 2600 Z" fill="#100804" />
      <Warrior x={480} y={1700} s={1.05} rim={AMB} glint={io(t, 61.2, 61.8)} />
      <Person x={860} y={1700} s={0.6} p={POSE.stand} rim={ICE} />
      <Ruler x={980} y={1700} h={1250} n={6} lit={io(t, 60.4, 62.0)} c={AMB} />
    </Cam>
  </g>) },
  // 20 · 62.6–64.5 · "Se llamaba Goliat": primerísimo plano al casco en contraluz; trueno.
  { at: 62.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[62.6, 540, 520, 2.4], [64.5, 540, 520, 2.7]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0604" />
      <Soft cx={540} cy={500} rx={500} ry={400} c={AMB} o={0.4} />
      <Warrior x={540} y={1300} s={1} rim={AMB} />
    </Cam>
    <Lightning x={300} on={flashAt(t, 63.2, 0.4)} seed={59} />
  </g>) },
  // 21 · 64.5–fin · "y lo derribó un muchacho con una piedra": el muchacho con la honda; la piedra cruza; impacto; el gigante cae (rima con todo el video).
  { at: 64.5, draw: (lt, t) => { const st = io(t, 64.7, 65.4), fall = io3(t, 65.5, 66.6); return (<g>
    <Cam t={t} k={[[64.5, 540, 1150, 0.7], [66.9, 540, 1150, 0.75]]}>
      <Dusk t={t} seed={565} />
      <path d="M-500 1700 L 1580 1700 L 1580 2600 L -500 2600 Z" fill="#100804" />
      <Person x={180} y={1700} s={0.55} p={POSE.raise} rim={ICE} />
      {st > 0 && st < 1 && <circle cx={220 + st * 560} cy={780 - st * 60} r={14} fill="#FFFFFF" />}
      <Warrior x={760} y={1700} s={0.95} rim={AMB} lean={fall * 70} />
      <Shock x={780} y={720} p={io3(t, 65.4, 66.2)} c={HOT} r={700} flat={0.6} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 65.4, 0.3) * 0.6} />
  </g>); } },
];

export const { C: ZKNefilim, total: ZK55_TOTAL } = makeFilm({
  worlds, W, voice: "zk55/voz.mp3", songVol: 0, cine: true, hits: [0.05, 19.0, 27.3, 65.4],
  keys: ["diluvio", "iglesia", "genesis", "hijos", "dios", "hermosas", "quisieron", "angeles", "nefilim", "valientes", "renombre", "violencia", "desaparecieron", "espias", "prometida", "temblando", "gigantes", "anac", "langostas", "nadie", "conecta", "judas", "morada", "encadenados", "oscuridad", "juicio", "guerrero", "metros", "goliat", "muchacho", "piedra"],
});
