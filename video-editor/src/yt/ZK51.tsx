import React from "react";
import d from "../../public/zk51/voz.json";
import { makeFilm, World, Cam, Person, POSE, Bust, io, io3, rnd, flashAt, Lightning, Embers } from "./ZKC";
import { Shock } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Soft } from "./CineFX";

// ZK51 · ¿Cómo son realmente los querubines? (Ez 1 y 10; Gn 3:24; Mt 27:51; Éx 26:31).
// Método viral: pregunta completa en el cuadro 1 + el ser bíblico reconocible (4 caras, alas, ruedas de ojos).
// Paleta: ámbar/bronce ardiente sobre azul noche; rojo-fuego solo para la espada del Edén.
const FIXW: Record<string, string> = { "Vió": "Vio", "vió": "vio", "edén,": "Edén,", "edén": "Edén", "edén.": "Edén.", "amen": "AMÉN", "amen.": "AMÉN.", "Amen": "AMÉN" };
const raw = d as { w: string; s: number; e: number }[];
const W: { w: string; s: number; e: number }[] = [];
for (let i = 0; i < raw.length; i++) {
  const x = raw[i], n = raw[i + 1];
  if (x.w.toLowerCase() === "todo" && n && n.w.toLowerCase().startsWith("poderoso")) { W.push({ w: "Todopoderoso" + n.w.slice(8), s: x.s, e: n.e }); i++; continue; }
  W.push({ ...x, w: FIXW[x.w] ?? x.w });
}
const AMB = "#FFB43A", BRZ = "#E8A050", HOT = "#FFF4DC", NIGHT = "#04060E", FIRE = "#FF5A1E", GOLD = "#FFE2A0";

const Night: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <CineSky t={t} top="#02030A" mid="#0E1226" low="#2A2030" c1={[0.16, 0.18, 0.3]} c2={[0.4, 0.32, 0.36]} seed={seed} speed={14} />;
const FireSky: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <CineSky t={t} top="#0A0402" mid="#3A1606" low="#8A3A0C" c1={[0.4, 0.18, 0.06]} c2={[0.9, 0.5, 0.15]} seed={seed} speed={40} />;

// Caras: máscaras de bronce ardiente (sin bocas de caricatura), ojos de brasa
const CDefs: React.FC = () => (<defs>
  <radialGradient id="qMask" cx="50%" cy="40%" r="65%"><stop offset="0%" stopColor="#FFE6B0" /><stop offset="35%" stopColor="#E89A3A" /><stop offset="75%" stopColor="#6A2E08" /><stop offset="100%" stopColor="#1A0802" /></radialGradient>
  <linearGradient id="qBody" x1="0" x2="1"><stop offset="0%" stopColor="#FFB040" /><stop offset="18%" stopColor="#5A2006" /><stop offset="50%" stopColor="#1A0802" /><stop offset="82%" stopColor="#5A2006" /><stop offset="100%" stopColor="#FFB040" /></linearGradient>
  <linearGradient id="qFeat" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFF0C8" /><stop offset="45%" stopColor="#FFB43A" /><stop offset="100%" stopColor="#A04A0A" stopOpacity={0.15} /></linearGradient>
  <linearGradient id="qBrz" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF4DC" /><stop offset="50%" stopColor="#E8A050" /><stop offset="100%" stopColor="#6A3008" /></linearGradient>
</defs>);
const Eyes: React.FC<{ y?: number; dx?: number; r?: number }> = ({ y = -14, dx = 28, r = 9 }) => <g>{[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * dx} cy={y} rx={r * 2.6} ry={r * 1.4} fill="#FFF4DC" opacity={0.25} /><ellipse cx={sd * dx} cy={y} rx={r * 1.4} ry={r * 0.7} fill="#FFF8E8" /></g>)}</g>;
const FaceMan: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}><path d="M-62 -70 Q 0 -112 62 -70 Q 74 10 40 70 Q 0 100 -40 70 Q -74 10 -62 -70 Z" fill="url(#qMask)" /><path d="M0 -40 L -6 30 L 6 30 Z" fill="#3A1404" opacity={0.6} /><Eyes /><path d="M-24 52 L 24 52" stroke="#3A1404" strokeWidth={4} opacity={0.6} /></g>;
const FaceLion: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}>{Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2, L = 140 + (i % 3) * 22; return <path key={i} d={`M${Math.cos(a - 0.12) * 60} ${Math.sin(a - 0.12) * 70} Q ${Math.cos(a) * (L * 0.8)} ${Math.sin(a) * (L * 0.8)} ${Math.cos(a + 0.18) * L} ${Math.sin(a + 0.18) * L} Q ${Math.cos(a + 0.1) * 90} ${Math.sin(a + 0.1) * 100} ${Math.cos(a + 0.14) * 60} ${Math.sin(a + 0.14) * 70} Z`} fill={i % 2 ? "#C8601A" : "#FFB43A"} opacity={0.9} />; })}<path d="M-64 -50 Q 0 -100 64 -50 Q 70 30 30 80 L 0 96 L -30 80 Q -70 30 -64 -50 Z" fill="url(#qMask)" /><path d="M-18 40 L 0 58 L 18 40 Z" fill="#2A0C02" /><Eyes y={-10} dx={30} /></g>;
const FaceOx: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}><path d="M-60 -60 Q -150 -80 -170 -180 Q -120 -110 -66 -86 Z M60 -60 Q 150 -80 170 -180 Q 120 -110 66 -86 Z" fill="url(#qBrz)" /><path d="M-70 -76 Q 0 -110 70 -76 L 56 60 Q 0 104 -56 60 Z" fill="url(#qMask)" /><ellipse cx={0} cy={62} rx={36} ry={20} fill="#3A1404" opacity={0.7} /><Eyes y={-22} dx={34} /></g>;
const FaceEagle: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}><path d="M-74 -40 Q 0 -126 74 -40 Q 84 40 0 96 Q -84 40 -74 -40 Z" fill="url(#qMask)" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-60 + i * 24} -70 l 10 -26`} stroke="#FFE2A0" strokeWidth={4} opacity={0.6} />)}<path d="M-14 -6 Q 34 6 30 84 Q 6 60 -14 30 Z" fill="#FFD27A" stroke="#6A2E08" strokeWidth={3} /><Eyes y={-24} dx={34} r={8} /></g>;

// Rueda dentro de otra rueda, llena de ojos
const Wheel: React.FC<{ x: number; y: number; r: number; t: number; eyes?: number; spin?: number; o?: number }> = ({ x, y, r, t, eyes = 1, spin = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <Soft cx={0} cy={0} rx={r * 1.5} ry={r * 1.5} c={AMB} o={0.25} />
    {[0, 1].map((k) => (
      <g key={k} transform={`rotate(${k ? 90 : 0}) scale(1 ${0.35 + 0.65 * Math.abs(Math.cos(t * 0.9 * spin + k * 1.57))})`}>
        <circle r={r} fill="none" stroke={BRZ} strokeWidth={r * 0.1} />
        <circle r={r} fill="none" stroke={HOT} strokeWidth={r * 0.02} opacity={0.8} />
        {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2 + t * spin * (k ? -0.6 : 0.6); const ox = Math.cos(a) * r, oy = Math.sin(a) * r, op = eyes * (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))); return <g key={i} transform={`translate(${ox} ${oy})`} opacity={op}><ellipse rx={r * 0.075} ry={r * 0.045} fill={HOT} /><circle r={r * 0.028} fill="#140A02" /></g>; })}
      </g>
    ))}
  </g>
);
const Wing: React.FC<{ side: number; spread: number; t: number; up?: boolean }> = ({ side, spread, t, up }) => (
  <g transform={`scale(${side} 1) rotate(${(up ? -40 : 30) - spread * (up ? 30 : -10) + Math.sin(t * 3) * 3})`}>
    {Array.from({ length: 14 }, (_, i) => { const L = 300 + i * 26, a = -0.32 + i * 0.05; return <path key={i} d={`M0 0 Q ${L * 0.5} ${Math.sin(a) * L * 0.5 - 50} ${L} ${Math.sin(a) * L} Q ${L * 0.55} ${Math.sin(a) * L * 0.5 + 10} 0 26 Z`} fill="url(#qFeat)" opacity={0.55 + (i % 3) * 0.15} />; })}
    <path d="M0 0 Q 300 -90 640 120" stroke="#FFF4DC" strokeWidth={3} fill="none" opacity={0.7} />
  </g>
);
// Querubín completo: 4 alas, 4 caras, piernas rectas, pies de becerro de bronce, entre fuego
const Cherub: React.FC<{ x: number; y: number; s?: number; t: number; faces?: number; spread?: number; feet?: number }> = ({ x, y, s = 1, t, faces = 1, spread = 1, feet = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Soft cx={0} cy={0} rx={700} ry={800} c={AMB} o={0.25} />
    <g transform="translate(0 -40)">{[1, -1].map((sd) => <g key={sd}><Wing side={sd} spread={spread} t={t} up /><Wing side={sd} spread={spread} t={t} /></g>)}</g>
    <CDefs />
    <path d="M-90 -60 Q 0 -110 90 -60 Q 110 120 70 270 L -70 270 Q -110 120 -90 -60 Z" fill="url(#qBody)" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-50 + i * 16} ${250 - ((t * 120 + i * 50) % 280)} q ${8 * Math.sin(t * 4 + i)} -30 0 -60`} stroke="#FFB43A" strokeWidth={5} fill="none" opacity={0.55} strokeLinecap="round" />)}
    <path d="M-40 270 L -40 480 M40 270 L 40 480" stroke="url(#qBrz)" strokeWidth={40} />
    {[-40, 40].map((fx) => <g key={fx} transform={`translate(${fx} 500)`}><Soft cx={0} cy={0} rx={90} ry={60} c={HOT} o={0.5 * feet} /><path d="M-36 -20 L 36 -20 L 30 20 L 4 20 L 0 6 L -4 20 L -30 20 Z" fill="url(#qBrz)" stroke={HOT} strokeWidth={3} /></g>)}
    <g transform="translate(0 -200)">
      <g transform="translate(0 -10)"><FaceMan o={faces} /></g>
      <g transform="translate(-170 20) scale(0.85)"><FaceLion o={faces} /></g>
      <g transform="translate(170 20) scale(0.85)"><FaceOx o={faces} /></g>
      <g transform="translate(0 -190) scale(0.7)"><FaceEagle o={faces} /></g>
    </g>
  </g>
);
const Babies: React.FC<{ t: number; o: number }> = ({ t, o }) => (
  <g opacity={o}>{[[300, 700], [760, 900], [520, 1250]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y + Math.sin(t * 2 + i) * 20})`}>
    <circle r={70} fill="#F8D8C0" /><circle cx={-20} cy={-10} r={6} fill="#5A3A2A" /><circle cx={20} cy={-10} r={6} fill="#5A3A2A" /><path d="M-15 25 q 15 12 30 0" stroke="#C06050" strokeWidth={4} fill="none" />
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 60} -10 q ${sd * 90} ${-60 - Math.sin(t * 8) * 20} ${sd * 120} 10 q ${-sd * 40} 30 ${-sd * 120} 10`} fill="#FFFFFF" />)}
  </g>)}</g>
);
const Veil: React.FC<{ t: number; tear: number }> = ({ t, tear }) => (
  <g>
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${540 + sd * tear * 260} 0) rotate(${sd * tear * 4} 540 0)`}>
      <path d={`M${sd < 0 ? 40 : 540} 0 L ${sd < 0 ? 540 : 1040} 0 L ${sd < 0 ? 540 - tear * 20 : 1040} 1920 L ${sd < 0 ? 40 : 540 + tear * 20} 1920 Z`} fill="#4A0E1A" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${sd < 0 ? 80 + i * 80 : 580 + i * 80} 0 L ${sd < 0 ? 80 + i * 80 : 580 + i * 80} 1920`} stroke="#2A0610" strokeWidth={10} opacity={0.6} />)}
      <g transform={`translate(${sd < 0 ? 290 : 790} 700) scale(0.32)`} opacity={0.85}><Wing side={1} spread={1} t={t} up /><Wing side={-1} spread={1} t={t} up /><FaceMan /></g>
    </g>)}
  </g>
);

const worlds: World[] = [
  // 1 · 0–2.4 · GANCHO: el querubín completo, de frente, abre sus alas en fuego. Pregunta completa en pantalla.
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 540, 900, 0.95], [2.4, 540, 880, 1.05]]}>
      <Night t={t} seed={51} />
      <GodRays x={540} y={600} t={t} dir={-Math.PI / 2} spread={2.8} n={16} c={AMB} o={0.6} />
      <Wheel x={200} y={1450} r={190} t={t} /><Wheel x={880} y={1450} r={190} t={t} spin={-1} />
      <Cherub x={540} y={880} s={0.95} t={t} spread={0.4 + 0.6 * io3(t, 0, 1.2)} />
      <Embers t={t} n={50} c={AMB} />
    </Cam>
    <Lightning x={540} on={flashAt(t, 0.05, 0.45)} seed={11} />
  </g>) },
  // 2 · 2.4–4.3 · "Olvida a los bebés con alas": bebés rosados… se borran como ceniza.
  { at: 2.4, draw: (lt, t) => (<g>
    <CineSky t={t} top="#7AA8D8" mid="#B8D4EC" low="#F4E0D0" c1={[0.85, 0.88, 0.95]} c2={[1, 1, 1]} seed={65} />
    <g transform={`translate(540 960) scale(${1.5 + (t - 2.4) * 0.1}) translate(-540 -960)`}><Babies t={t} o={1 - io(t, 3.3, 4.2)} /></g>
    <Embers t={t} n={60} c="#FF8A2A" y0={1900 - io(t, 3.2, 4.2) * 600} />
    <rect width={1080} height={1920} fill={NIGHT} opacity={io(t, 3.5, 4.3)} />
  </g>) },
  // 3 · 4.3–6.9 · "La Biblia los describe muy diferente": rollo antiguo bajo una luz en la oscuridad.
  { at: 4.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[4.3, 540, 1000, 1.0], [6.9, 540, 980, 1.25]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#060402" />
      <Soft cx={540} cy={1000} rx={600} ry={500} c={GOLD} o={0.35} />
      <rect x={260} y={820} width={560} height={360} fill="#E8D8B0" />
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M300 ${860 + i * 40} L ${720 - (i % 3) * 50} ${860 + i * 40}`} stroke="#5A4020" strokeWidth={7} opacity={0.6} />)}
      {[240, 840].map((x) => <rect key={x} x={x - 28} y={790} width={56} height={420} rx={26} fill="#8A5A2A" />)}
      <Motes t={t} c={GOLD} n={30} rise={20} />
    </Cam>
  </g>) },
  // 4 · 6.9–10.7 · "Ezequiel estaba junto a un río… el cielo se abrió": profeta junto al río, el cielo se rasga en luz.
  { at: 6.9, draw: (lt, t) => { const op = io3(t, 8.8, 10.2); return (<g>
    <Cam t={t} k={[[6.9, 540, 1200, 0.7], [10.7, 540, 1050, 0.8]]}>
      <Night t={t} seed={52} />
      <path d={`M540 ${-200} L ${540 - op * 300} 500 L 540 ${300 + op * 600} L ${540 + op * 300} 500 Z`} fill={HOT} opacity={op} />
      <Soft cx={540} cy={400} rx={700 * op + 1} ry={600 * op + 1} c={GOLD} o={0.7 * op} />
      <path d="M-900 1500 Q 540 1460 1980 1500 L 1980 1700 L -900 1700 Z" fill="#0A1426" />
      {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${(i * 160 + t * 40) % 1400 - 200} ${1560 + (i % 3) * 30} q 40 -6 80 0`} stroke="#8AA8D0" strokeWidth={3} opacity={0.5} />)}
      <path d="M-900 1700 L 1980 1700 L 1980 2800 L -900 2800 Z" fill="#06080C" />
      <Person x={420} y={1700} s={1.0} p={POSE.back} rim={GOLD} robe />
    </Cam>
  </g>); } },
  // 5 · 10.7–14.6 · "una nube de fuego… cuatro seres": la nube de fuego gira; dentro, 4 siluetas.
  { at: 10.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[10.7, 540, 900, 0.7], [14.6, 540, 900, 0.9]]}>
      <FireSky t={t} seed={53} />
      <g transform={`rotate(${t * 20} 540 900)`}>{Array.from({ length: 10 }, (_, i) => <ellipse key={i} cx={540} cy={900} rx={300 + i * 60} ry={160 + i * 30} fill="none" stroke={i % 2 ? AMB : FIRE} strokeWidth={14} opacity={0.35} transform={`rotate(${i * 18} 540 900)`} />)}</g>
      {[[380, 760], [700, 760], [380, 1060], [700, 1060]].map(([x, y], i) => <g key={i} opacity={io(t, 12.0 + i * 0.25, 12.6 + i * 0.25)}><Cherub x={x} y={y} s={0.25} t={t} /></g>)}
      <Embers t={t} n={70} c={AMB} />
    </Cam>
    <Lightning x={760} on={flashAt(t, 11.2, 0.4)} seed={5} />
  </g>) },
  // 6 · 14.6–16.0 · "cuatro caras": PRIMER PLANO de la cabeza, las 4 caras encendiéndose una a una.
  { at: 14.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[14.6, 540, 700, 1.8], [16.0, 540, 700, 2.0]]}>
      <Night t={t} seed={54} />
      <Cherub x={540} y={900} s={1} t={t} faces={io(t, 14.7, 15.4)} />
    </Cam>
  </g>) },
  // 7 · 16.0–19.7 · "de hombre, de león, de buey y de águila": la cámara salta a cada cara al ritmo de la voz.
  { at: 16.0, draw: (lt, t) => { const k = t < 16.9 ? 0 : t < 17.8 ? 1 : t < 18.6 ? 2 : 3; const pick = [<FaceMan />, <FaceLion />, <FaceOx />, <FaceEagle />][k]; return (<g>
    <Cam t={t} k={[[16.0, 540, 960, 3.2], [19.7, 540, 960, 3.6]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NIGHT} />
      <Soft cx={540} cy={960} rx={260} ry={260} c={[GOLD, AMB, BRZ, HOT][k]} o={0.5} />
      <g transform="translate(540 960)">{pick}</g>
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={[16.0, 16.9, 17.8, 18.6].reduce((a, b) => a + flashAt(t, b, 0.15), 0) * 0.5} />
  </g>); } },
  // 8 · 19.7–21.4 · "cuatro alas": las alas se despliegan de golpe hacia la cámara.
  { at: 19.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[19.7, 540, 860, 1.3], [21.4, 540, 860, 1.0]]}>
      <Night t={t} seed={55} />
      <GodRays x={540} y={860} t={t} dir={-Math.PI / 2} spread={3} n={14} c={AMB} o={0.5} />
      <Cherub x={540} y={900} s={1} t={t} spread={io3(t, 19.8, 20.6)} />
    </Cam>
  </g>) },
  // 9 · 21.4–23.5 · "pies como de becerro, brillaban como bronce pulido": MACRO a los pies que arden.
  { at: 21.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[21.4, 540, 1380, 2.4], [23.5, 540, 1390, 2.7]]}>
      <Night t={t} seed={56} />
      <Cherub x={540} y={900} s={1} t={t} feet={0.6 + 0.4 * Math.sin(t * 6)} />
      <Embers t={t} n={40} c={BRZ} y0={1500} />
    </Cam>
  </g>) },
  // 10 · 23.5–27.8 · "no giraban al caminar; iban derecho hacia donde el espíritu los llevaba": se desplazan en línea recta, rápidos, sin girar.
  { at: 23.5, draw: (lt, t) => { const p = io(t, 23.6, 27.6); return (<g>
    <Cam t={t} k={[[23.5, 540, 960, 0.6], [27.8, 540, 960, 0.7]]}>
      <Night t={t} seed={57} />
      {Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-400 + p * 1700 - 600 - rnd(i) * 300} ${500 + rnd(i + 4) * 900} l 400 0`} stroke={AMB} strokeWidth={3} opacity={0.4} />)}
      <Cherub x={-400 + p * 1700} y={960} s={0.55} t={t} />
      <Wheel x={-400 + p * 1700} y={1300} r={140} t={t * 3} />
    </Cam>
  </g>); } },
  // 11 · 27.8–31.7 · "ruedas, dentro de otras ruedas": las ruedas gigantes giran en 3D.
  { at: 27.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[27.8, 540, 960, 0.8], [31.7, 540, 960, 1.0, 6]]}>
      <Night t={t} seed={58} />
      <Wheel x={540} y={960} r={420} t={t} eyes={0} spin={1.4} />
      <Wheel x={540} y={960} r={280} t={t + 1} eyes={0} spin={-1.8} />
      <Haze t={t} y={1500} c="#3A2A20" o={0.4} />
    </Cam>
  </g>) },
  // 12 · 31.7–34.4 · "y sus aros estaban llenos de ojos": los ojos se abren todos a la vez.
  { at: 31.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[31.7, 540, 960, 1.4], [34.4, 600, 900, 1.9]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NIGHT} />
      <Wheel x={540} y={960} r={420} t={t} eyes={io3(t, 32.4, 32.9)} spin={0.6} />
      <Wheel x={540} y={960} r={280} t={t + 1} eyes={io3(t, 32.6, 33.1)} spin={-0.8} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 32.5, 0.25) * 0.5} />
  </g>) },
  // 13 · 34.4–39.6 · "el ruido de sus alas era como muchas aguas… como la voz del Todopoderoso": ondas de sonido y una catarata de luz.
  { at: 34.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[34.4, 540, 1000, 0.55], [39.6, 540, 960, 0.7]]}>
      <Night t={t} seed={59} />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${100 + i * 30} -400 L ${100 + i * 30 + Math.sin(t * 3 + i) * 20} 2400`} stroke="#BFD8F0" strokeWidth={6 + (i % 4) * 3} opacity={0.12 + 0.08 * Math.sin(t * 5 + i)} />)}
      <Cherub x={540} y={900} s={0.9} t={t * 2} spread={0.8 + 0.2 * Math.sin(t * 12)} />
      {[0, 1, 2].map((i) => <Shock key={i} x={540} y={900} p={((t - 34.4) * 0.6 + i / 3) % 1} c={GOLD} r={1300} flat={0.9} />)}
    </Cam>
    <Lightning x={300} on={flashAt(t, 37.6, 0.4)} seed={9} />
  </g>) },
  // 14 · 39.6–40.8 · "¿Y sabes qué hacían?": silencio; el querubín gira la cabeza hacia la cámara, todos los ojos se abren.
  { at: 39.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[39.6, 540, 720, 1.7], [40.8, 540, 720, 2.1]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020205" />
      <Cherub x={540} y={900} s={1} t={t} faces={1} />
    </Cam>
  </g>) },
  // 15 · 40.8–44.3 · "la primera vez… a la entrada del Edén": jardín de noche; un querubín de pie ante la puerta.
  { at: 40.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[40.8, 540, 1100, 0.6], [44.3, 540, 1050, 0.75]]}>
      <CineSky t={t} top="#020A06" mid="#0E2A1A" low="#3A4A2A" c1={[0.14, 0.26, 0.18]} c2={[0.36, 0.48, 0.3]} seed={60} />
      {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${-100 + i * 160} ${1400 - (i % 2) * 60})`}><path d="M0 0 L 0 -300" stroke="#06100A" strokeWidth={26} /><ellipse cx={0} cy={-360} rx={140} ry={110} fill="#06140C" /></g>)}
      <path d="M-900 1450 L 1980 1450 L 1980 2800 L -900 2800 Z" fill="#030804" />
      <Cherub x={540} y={1050} s={0.5} t={t} />
    </Cam>
  </g>) },
  // 16 · 44.3–48.9 · "con una espada de fuego, para que nadie volviera a entrar": la espada de fuego gira; Adán y Eva, pequeños, de espaldas, saliendo.
  { at: 44.3, draw: (lt, t) => { const a = t * 260; return (<g>
    <Cam t={t} k={[[44.3, 540, 960, 0.8], [48.9, 540, 1000, 0.95]]}>
      <FireSky t={t} seed={61} />
      <g transform={`translate(540 860) rotate(${a})`}>
        <Soft cx={0} cy={0} rx={700} ry={140} c={FIRE} o={0.6} />
        <path d="M-560 -24 L 520 -24 L 600 0 L 520 24 L -560 24 Z" fill="#FFE0A0" />
        <path d="M-560 0 L 560 0" stroke={HOT} strokeWidth={8} />
      </g>
      <Soft cx={540} cy={860} rx={900} ry={900} c={FIRE} o={0.3} />
      <Embers t={t} n={80} c={FIRE} />
      <path d="M-900 1600 L 1980 1600 L 1980 2800 L -900 2800 Z" fill="#0A0402" />
      <Person x={460} y={1610} s={0.6} p={POSE.back} rim={FIRE} /><Person x={560} y={1610} s={0.56} p={POSE.back} rim={FIRE} />
    </Cam>
  </g>); } },
  // 17 · 48.9–51.8 · "pero cuando Jesús murió": la cruz en el monte, cielo negro.
  { at: 48.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[48.9, 540, 1150, 0.7], [51.8, 540, 1100, 0.8]]}>
      <CineSky t={t} top="#020203" mid="#14100E" low="#3A2018" c1={[0.14, 0.12, 0.12]} c2={[0.36, 0.24, 0.2]} seed={62} speed={30} />
      <path d="M-900 1500 Q 540 1260 1980 1500 L 1980 2800 L -900 2800 Z" fill="#050303" />
      <path d="M540 1290 L 540 700 M420 820 L 660 820" stroke="#0A0605" strokeWidth={34} strokeLinecap="round" />
      <path d="M540 1290 L 540 700" stroke="#8A3A2A" strokeWidth={3} opacity={0.6} />
    </Cam>
    <Lightning x={720} on={flashAt(t, 49.4, 0.4)} seed={4} />
  </g>) },
  // 18 · 51.8–54.9 · "el velo… con querubines bordados, se rasgó de arriba abajo": el velo rojo con querubines se rasga y entra luz.
  { at: 51.8, draw: (lt, t) => { const r = io3(t, 53.0, 54.4); return (<g>
    <rect width={1080} height={1920} fill="#0A0406" />
    <Soft cx={540} cy={960} rx={700 * r + 1} ry={1100 * r + 1} c={HOT} o={r} />
    <GodRays x={540} y={960} t={t} dir={-Math.PI / 2} spread={3.1} n={16} c={HOT} o={r} />
    <Cam t={t} k={[[51.8, 540, 960, 1.15], [54.9, 540, 960, 1.0]]}><Veil t={t} tear={r} /></Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 53.0, 0.4) * 0.6} />
  </g>); } },
  // 19 · 54.9–58.7 · "el camino que ellos cuidaban volvió a abrirse": la puerta del Edén abierta; el querubín baja la espada y se aparta; luz dorada.
  { at: 54.9, draw: (lt, t) => { const o = io(t, 55.2, 57.4); return (<g>
    <Cam t={t} k={[[54.9, 540, 1050, 0.75], [58.7, 540, 950, 1.0]]}>
      <CineSky t={t} top="#1A2A3A" mid="#7A6A5A" low="#FFD8A0" c1={[0.5, 0.48, 0.5]} c2={[0.95, 0.82, 0.6]} seed={63} />
      <GodRays x={540} y={700} t={t} dir={Math.PI / 2} spread={1.4} n={14} c={GOLD} o={0.7} />
      <path d={`M${540 - 120 - o * 160} 1500 L ${540 - 120 - o * 160} 800 Q 540 640 ${540 + 120 + o * 160} 800 L ${540 + 120 + o * 160} 1500 Z`} fill={HOT} opacity={0.85} />
      <Cherub x={540 + o * 340} y={1050} s={0.42} t={t} spread={1 - o * 0.6} />
      <path d="M-900 1500 L 1980 1500 L 1980 2800 L -900 2800 Z" fill="#14100A" />
      <Motes t={t} c={GOLD} n={50} rise={40} />
    </Cam>
  </g>); } },
  // 20 · 58.7–fin · CTA "comenta AMÉN…": vuelve el querubín del cuadro 1, ahora en paz, en luz dorada; cae a negro.
  { at: 58.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[58.7, 540, 900, 1.0], [62.8, 540, 880, 1.15]]}>
      <CineSky t={t} top="#0A0A14" mid="#3A2A2A" low="#C88A40" c1={[0.3, 0.26, 0.26]} c2={[0.85, 0.6, 0.3]} seed={64} />
      <GodRays x={540} y={600} t={t} dir={-Math.PI / 2} spread={2.8} n={14} c={GOLD} o={0.5} />
      <Wheel x={200} y={1450} r={190} t={t} /><Wheel x={880} y={1450} r={190} t={t} spin={-1} />
      <Cherub x={540} y={880} s={0.95} t={t} />
    </Cam>
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 62.3, 62.8)} />
  </g>) },
];

export const { C: ZKQuerubines, total: ZK51_TOTAL } = makeFilm({
  worlds, W, voice: "zk51/voz.mp3", songVol: 0, cine: true, hits: [0.05, 32.5, 53.0],
  keys: ["querubines", "bebes", "biblia", "ezequiel", "cielo", "fuego", "cuatro", "caras", "hombre", "leon", "buey", "aguila", "alas", "bronce", "espiritu", "ruedas", "ojos", "aguas", "todopoderoso", "hacian", "eden", "espada", "nadie", "jesus", "velo", "rasgo", "camino", "abrirse", "amen"],
});
