import React from "react";
import d from "../../public/zk40/voz.json";
import { makeFilm, World, Cam, Person, POSE, mix, Bust, Clouds, Moon, Stars, Dust, Beam, Sheep, io, io3, rnd, flashAt } from "./ZKC";
import { Sky } from "./ZKC2";

// ZK40 · Los ángeles reales (11 dic.). Sin música. Paleta: noche azul profundo + fuego blanco-dorado de los seres celestiales.
// Primer cuadro luminoso y claro: las ruedas llenas de ojos girando (la imagen más viral del tema).
const W = d as { w: string; s: number; e: number }[];
const GOLD = "#FFE2A0", FIRE = "#FFB14A", ICE = "#BFE0FF";

// ruedas dentro de ruedas con ojos en los aros (ofanim)
const Wheels: React.FC<{ x: number; y: number; r?: number; t: number; open?: number; o?: number }> = ({ x, y, r = 300, t, open = 1, o = 1 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r * 1.9} fill="url(#cLight)" opacity={0.55} />
    {[0, 1, 2].map((k) => {
      const a = t * (0.5 + k * 0.25) + k * 1.1, sx = Math.abs(Math.cos(a)) * 0.85 + 0.15, rot = k * 60 + t * 8;
      return (
        <g key={k} transform={`translate(${x} ${y}) rotate(${rot}) scale(${sx} 1)`}>
          <circle r={r * (1 - k * 0.14)} stroke={k === 1 ? FIRE : GOLD} strokeWidth={26} fill="none" />
          <circle r={r * (1 - k * 0.14)} stroke="#FFF6DC" strokeWidth={6} fill="none" opacity={0.9} />
          {Array.from({ length: 12 }, (_, i) => {
            const an = (i / 12) * Math.PI * 2, rr = r * (1 - k * 0.14), ex = Math.cos(an) * rr, ey = Math.sin(an) * rr;
            const op = io(open, (i + k * 4) / 30, (i + k * 4) / 30 + 0.15);
            return (
              <g key={i} transform={`translate(${ex} ${ey}) scale(${1 / sx} 1)`}>
                <ellipse rx={22} ry={13 * op + 1} fill="#FFFFFF" />
                <circle r={8 * op} fill="#3A6AB0" /><circle r={4 * op} fill="#05070C" />
              </g>
            );
          })}
        </g>
      );
    })}
    <circle cx={x} cy={y} r={r * 0.25} fill="#FFF8E6" />
  </g>
);
// ala de plumas (abanico)
export const Wing: React.FC<{ x: number; y: number; rot: number; s?: number; c?: string; o?: number }> = ({ x, y, rot, s = 1, c = GOLD, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 0 Q ${40 + i * 6} ${-60 - i * 8} ${20 + i * 18} ${-300 + i * 22} Q ${-10 + i * 12} ${-160 + i * 4} 0 0 Z`} fill={i % 2 ? c : "#FFF6DC"} opacity={0.55 + i * 0.04} />)}
  </g>
);
// serafín: núcleo de fuego y seis alas (dos cubren la cara, dos los pies, dos vuelan)
const Seraph: React.FC<{ x: number; y: number; s?: number; t: number; o?: number }> = ({ x, y, s = 1, t, o = 1 }) => {
  const flap = Math.sin(t * 5) * 12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <circle r={420} fill="url(#cFire)" opacity={0.55} />
      <Wing x={-20} y={40} rot={-110 - flap} s={1.6} c={FIRE} />
      <Wing x={20} y={40} rot={110 + flap} s={1.6} c={FIRE} />
      <ellipse rx={70} ry={150} fill="#FFF6DC" />
      <Wing x={-10} y={-40} rot={-20} s={0.9} />
      <Wing x={10} y={-40} rot={20} s={0.9} />
      <Wing x={-10} y={120} rot={-160} s={0.75} />
      <Wing x={10} y={120} rot={160} s={0.75} />
    </g>
  );
};
// querubín de cuatro caras (hombre, león, buey, águila), cuerpo de bronce
const Cherub: React.FC<{ x: number; y: number; s?: number; t: number; faces?: number; glow?: number }> = ({ x, y, s = 1, t, faces = 4, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy={-200} r={500} fill="url(#cFire)" opacity={0.35 * glow} />
    <Wing x={-60} y={-260} rot={-60 + Math.sin(t * 3) * 6} s={1.3} c="#E8A860" />
    <Wing x={60} y={-260} rot={60 - Math.sin(t * 3) * 6} s={1.3} c="#E8A860" />
    <path d="M-90 -260 L 90 -260 L 70 60 L -70 60 Z" fill="#7A4A1E" stroke="#FFD08A" strokeWidth={6} />
    <rect x={-60} y={60} width={34} height={260} fill="#8A5A26" /><rect x={26} y={60} width={34} height={260} fill="#8A5A26" />
    <ellipse cx={-43} cy={330} rx={40} ry={22} fill="#C08A40" /><ellipse cx={43} cy={330} rx={40} ry={22} fill="#C08A40" />
    {/* cuatro caras */}
    <g opacity={io(faces, 0, 1)}><circle cx={0} cy={-340} r={70} fill="#E8C49A" stroke="#FFF0C8" strokeWidth={5} /><circle cx={-22} cy={-350} r={7} fill="#2A1A0A" /><circle cx={22} cy={-350} r={7} fill="#2A1A0A" /></g>
    <g opacity={io(faces, 1, 2)}><circle cx={-140} cy={-330} r={78} fill="#C8862A" /><circle cx={-140} cy={-330} r={52} fill="#E8B060" /><circle cx={-158} cy={-338} r={6} fill="#2A1A0A" /></g>
    <g opacity={io(faces, 2, 3)}><ellipse cx={140} cy={-330} rx={58} ry={66} fill="#8A6A4A" /><path d="M95 -380 Q 70 -430 60 -400 M 185 -380 Q 210 -430 220 -400" stroke="#F0E6D0" strokeWidth={12} fill="none" strokeLinecap="round" /><circle cx={158} cy={-338} r={6} fill="#1A0E06" /></g>
    <g opacity={io(faces, 3, 4)}><circle cx={0} cy={-450} r={56} fill="#5A3A1A" /><circle cx={0} cy={-450} r={30} fill="#F0E8DC" /><path d="M0 -440 L 28 -420 L 0 -416 Z" fill="#E8A830" /><circle cx={-12} cy={-458} r={5} fill="#1A0E06" /></g>
  </g>
);

const worlds: World[] = [
  // 1 · 0–5.9 · PRIMER PLANO luminoso: las ruedas llenas de ojos giran y los ojos se abren uno a uno; en "no tengas miedo" todos miran a cámara (destello).
  { at: 0, draw: (lt, t) => (
    <g>
      <Sky id="a1" stops={[[0, "#0A1430"], [55, "#2A3A7A"], [100, "#05070F"]]} />
      <Cam t={t} k={[[0, 540, 940, 1.0], [4.0, 540, 960, 1.15], [5.9, 540, 960, 1.35]]}>
        <Stars t={t} n={80} h={1920} />
        <Wheels x={540} y={960} r={330} t={t} open={io(t, 0.1, 3.9)} />
        <Dust t={t} n={50} c={GOLD} cx={540} cy={960} r={700} />
      </Cam>
      <rect width={1080} height={1920} fill="#FFFFFF" opacity={flashAt(t, 4.6, 0.4) * 0.6} />
    </g>) },
  // 2 · 5.9–9.1 · GENERAL: el ángel "de calendario" (figura blanca con alas) se rompe en pedazos de luz: "no se parecen a lo que te enseñaron".
  { at: 5.9, draw: (lt, t) => {
    const br = io(t, 7.2, 8.6);
    return (<g>
      <Sky id="a2" stops={[[0, "#F4E8D0"], [100, "#C8B090"]]} />
      <Cam t={t} k={[[5.9, 540, 1000, 1.1], [9.1, 540, 980, 0.95]]}>
        <g opacity={1 - br}>
          <path d="M540 700 Q 360 600 300 900 Q 420 860 540 900 Q 660 860 780 900 Q 720 600 540 700 Z" fill="#FFFFFF" stroke="#D8C8A8" strokeWidth={4} />
          <circle cx={540} cy={620} r={60} fill="#F8E8D8" /><ellipse cx={540} cy={545} rx={70} ry={16} stroke="#E8C060" strokeWidth={8} fill="none" />
          <path d="M470 690 L 610 690 L 660 1250 L 420 1250 Z" fill="#FFFFFF" stroke="#D8C8A8" strokeWidth={4} />
        </g>
        {Array.from({ length: 60 }, (_, i) => <rect key={i} x={430 + rnd(i) * 220 + (rnd(i + 1) - 0.5) * 900 * br} y={560 + rnd(i + 2) * 700 - br * 400 * rnd(i + 3)} width={14 + rnd(i + 4) * 30} height={14 + rnd(i + 5) * 30} fill="#FFFFFF" opacity={br * (1 - br * 0.6)} transform={`rotate(${rnd(i) * 360 * br} 540 900)`} />)}
      </Cam>
      <rect width={1080} height={1920} fill="#000" opacity={io(t, 8.6, 9.1)} />
    </g>);
  } },
  // 3 · 9.1–18.0 · Isaías: CONTRAPICADO al serafín en llamas; "dos cubren la cara / los pies / vuelan" → la cámara se acerca a cada par de alas.
  { at: 9.1, draw: (lt, t) => (
    <g>
      <Sky id="a3" stops={[[0, "#1A0604"], [55, "#5A1A08"], [100, "#0A0302"]]} />
      <Cam t={t} k={[[9.1, 540, 980, 0.7], [11.0, 540, 960, 0.85], [13.4, 540, 820, 1.5], [14.6, 540, 880, 1.2], [15.4, 540, 1180, 1.5], [16.3, 540, 980, 0.9], [18, 540, 960, 0.8]]}>
        <Seraph x={540} y={960} s={1.25} t={t} />
        <Beam x={540} w={500} o={0.5} y1={1900} />
        <Dust t={t} n={60} c="#FFC870" cx={540} cy={960} r={800} />
      </Cam>
    </g>) },
  // 4 · 18.0–29.4 · Ezequiel: el querubín aparece en el fuego; las cuatro caras se encienden en "hombre, león, buey, águila"; DETALLE pies de becerro; brillo de bronce.
  { at: 18.0, draw: (lt, t) => {
    const faces = io(t, 20.8, 21.2) + io(t, 21.6, 22.0) + io(t, 22.4, 22.8) + io(t, 23.1, 23.5);
    return (<g>
      <Sky id="a4" stops={[[0, "#0A0A14"], [60, "#2A1A10"], [100, "#050302"]]} />
      <Cam t={t} k={[[18, 540, 1100, 0.6], [20.5, 540, 760, 1.2], [23.6, 540, 760, 1.25], [24.6, 540, 1250, 1.3], [26.2, 540, 1300, 1.6], [27.5, 540, 1000, 0.85], [29.4, 540, 1000, 0.8]]}>
        <Clouds t={t} warm o={0.3} />
        <Cherub x={540} y={1100} s={1.4} t={t} faces={faces} glow={0.6 + 0.4 * io(t, 26.6, 27.6)} />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#FFB040" opacity={io(t, 26.8, 27.4) * (1 - io(t, 28.0, 29.0)) * 0.18} />
      </Cam>
    </g>);
  } },
  // 5 · 29.4–35.6 · las ruedas otra vez, ahora en PLANO GENERAL junto al querubín: "una rueda dentro de otra… los aros llenos de ojos".
  { at: 29.4, draw: (lt, t) => (
    <g>
      <Sky id="a5" stops={[[0, "#050A1A"], [60, "#14204A"], [100, "#03050A"]]} />
      <Cam t={t} k={[[29.4, 540, 1000, 0.7], [31.8, 540, 1000, 0.9], [34.4, 540, 960, 1.5], [35.6, 540, 960, 1.7]]}>
        <Stars t={t} n={70} h={1920} />
        <Cherub x={540} y={1450} s={0.5} t={t} faces={4} glow={0.5} />
        <Wheels x={540} y={900} r={260} t={t} open={io(t, 32.6, 34.6)} />
      </Cam>
    </g>) },
  // 6 · 35.6–39.5 · GENERAL: pastores de noche caen de rodillas bajo la luz (temblaron); PRIMER PLANO María se cubre la boca.
  { at: 35.6, draw: (lt, t) => {
    const mary = t > 37.5;
    return (<g>
      <Sky id="a6" stops={[[0, "#03050E"], [60, "#0C1430"], [100, "#05060A"]]} />
      {!mary ? <Cam t={t} k={[[35.6, 540, 1150, 0.95], [37.5, 540, 1150, 1.1]]}>
        <Stars t={t} n={70} />
        <Beam x={540} w={520} o={io(t, 35.7, 36.3)} y1={1500} />
        <circle cx={540} cy={300} r={260} fill="url(#cLight)" opacity={io(t, 35.7, 36.3)} />
        <path d="M-400 1450 Q 540 1380 1500 1450 L 1500 2600 L -400 2600 Z" fill="#070806" />
        {[300, 460, 700].map((x, i) => <Person key={i} x={x} y={1450} s={0.9} p={mix(POSE.stand, POSE.kneel, io(t, 36.2 + i * 0.15, 36.8 + i * 0.15))} rim={GOLD} side={i === 2 ? -1 : 1} />)}
        <Sheep x={850} y={1460} s={0.8} /><Sheep x={140} y={1465} s={0.7} flip />
      </Cam> : <Cam t={t} k={[[37.5, 540, 1050, 1.0], [39.5, 540, 1030, 1.12]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#0A0A14" />
        <circle cx={860} cy={600} r={600} fill="url(#cLight)" opacity={0.7} />
        <Bust x={480} y={1200} s={1.5} rim={GOLD} side={1} hood tilt={-8} />
      </Cam>}
    </g>);
  } },
  // 7 · 39.5–50.0 · "lo que casi nadie nota": el trono de luz; los serafines alrededor se tapan la cara con las alas (PLANO GENERAL → MEDIO).
  { at: 39.5, draw: (lt, t) => {
    const cover = io(t, 44.9, 46.0);
    return (<g>
      <Sky id="a7" stops={[[0, "#14100A"], [50, "#3A2A14"], [100, "#0A0805"]]} />
      <Cam t={t} k={[[39.5, 540, 700, 0.55], [42.0, 540, 820, 0.7], [45.0, 300, 900, 1.2], [47.5, 300, 900, 1.3], [50, 540, 760, 0.75]]}>
        <circle cx={540} cy={500} r={700} fill="url(#cLight)" opacity={0.9} />
        <Beam x={540} w={700} o={0.7} y1={1900} />
        <rect x={420} y={360} width={240} height={300} rx={20} fill="#FFF4D8" opacity={0.9} filter="url(#cb16)" />
        {[[150, 900], [930, 900], [300, 1350], [780, 1350]].map(([x, y], i) => (
          <g key={i}>
            <Seraph x={x} y={y} s={0.42} t={t + i} />
            <Wing x={x + (i % 2 ? 18 : -18)} y={y - 20} rot={(i % 2 ? 1 : -1) * (60 - cover * 60)} s={0.5} c="#FFF6DC" o={0.95} />
          </g>
        ))}
        <Dust t={t} n={60} c={GOLD} cx={540} cy={800} r={800} />
      </Cam>
    </g>);
  } },
  // 8 · 50.0–54.2 · "¿cómo será Dios?": la cámara sube hacia una luz tan grande que lo blanquea todo.
  { at: 50.0, draw: (lt, t) => {
    const w = io(t, 52.6, 54.0);
    return (<g>
      <Sky id="a8" stops={[[0, "#FFF6E0"], [40, "#E0B060"], [100, "#2A1A0A"]]} />
      <Cam t={t} k={[[50, 540, 1300, 0.7], [54.2, 540, 300, 1.4]]}>
        <circle cx={540} cy={200} r={900 + w * 900} fill="url(#cLight)" />
        {[[200, 1200], [880, 1200]].map(([x, y], i) => <Seraph key={i} x={x} y={y} s={0.5} t={t + i} o={1 - w} />)}
      </Cam>
      <rect width={1080} height={1920} fill="#FFFFFF" opacity={w * 0.9} />
    </g>);
  } },
  // 9 · 54.2–fin · PRIMER PLANO: tú (encapuchado) en la oscuridad; en "te llamé por tu nombre" baja un rayo de luz y te alumbra la cara; empalma con las ruedas.
  { at: 54.2, draw: (lt, t) => {
    const call = io(t, 59.0, 60.2), mio = io(t, 60.8, 61.8);
    return (<g>
      <rect width={1080} height={1920} fill="#03040A" />
      <Cam t={t} k={[[54.2, 540, 1100, 0.9], [59.0, 540, 1080, 1.05], [62.7, 540, 1060, 1.15]]}>
        <Stars t={t} n={50} />
        <Beam x={540} w={360} o={call} y1={1700} />
        <circle cx={540} cy={900} r={500} fill="url(#cLight)" opacity={call * 0.6 + mio * 0.3} />
        <Bust x={540} y={1250} s={1.6} front hood rim={call > 0.3 ? GOLD : ICE} side={1} fill="#06070C" glow={call > 0 ? "#FFE2A0" : undefined} />
        <Wheels x={540} y={420} r={150} t={t} open={mio} o={mio * 0.8} />
      </Cam>
    </g>);
  } },
];

export const { C: ZKAngeles, total: ZK40_TOTAL } = makeFilm({
  worlds, W, voice: "zk40/voz.mp3", songVol: 0,
  keys: ["angel", "miedo", "nada", "serafines", "seis", "alas", "cara", "pies", "volaban", "querubines", "cuatro", "hombre", "leon", "buey", "aguila", "bronce", "ruedas", "ojos", "temblaron", "maria", "nota", "poderosas", "respeto", "dios", "nombre", "mio"],
});
