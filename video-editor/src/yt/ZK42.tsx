import React from "react";
import d from "../../public/zk42/voz.json";
import { makeFilm, World, Cam, Person, POSE, mix, Clouds, Moon, Stars, Dust, Beam, Sea, Rain, Embers, io, io3, rnd, flashAt, Lightning } from "./ZKC";
import { Sky, Hand, Shock } from "./ZKC2";
import { Serpent } from "./ZK41";

// ZK42 · Behemot (12 dic.). Sin música. Secuela del Leviatán (213 mil vistas). Paleta: rojo tierra/bronce + verde-azul del mar al inicio.
// Primer cuadro claro: el Leviatán en el mar y, en la orilla, una sombra enorme que se levanta.
const W = d as { w: string; s: number; e: number }[];
const BRZ = "#E0A050", RUST = "#FF7A3A", TEAL = "#7FD0C8", GOLD = "#FFE2A0";

// Behemot: cuadrúpedo colosal (lomo alto, patas como columnas, cola de cedro), con borde de luz
const Beast: React.FC<{ x: number; y: number; s?: number; t: number; rim?: string; xray?: number; tail?: number; eye?: number; c?: string }> = ({ x, y, s = 1, t, rim = BRZ, xray = 0, tail = 0, eye = 1, c = "#120A06" }) => {
  const tw = Math.sin(t * 1.4) * 8 + tail * 25;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[rim, c].map((col, k) => (
        <g key={k} transform={k === 0 ? "translate(5 -5)" : undefined}>
          <g transform={`rotate(${tw} -420 -330)`}><path d="M-420 -330 Q -700 -360 -880 -520 Q -760 -330 -440 -270 Z" fill={col} /></g>
          <path d="M-460 -260 Q -480 -560 -120 -600 Q 240 -620 380 -440 Q 470 -330 430 -240 Z" fill={col} />
          <path d="M360 -450 Q 520 -520 600 -430 Q 650 -360 560 -320 Q 470 -300 400 -320 Z" fill={col} />
          {[-380, -180, 120, 330].map((lx, i) => <rect key={i} x={lx - 55} y={-300} width={110} height={300} rx={26} fill={col} />)}
        </g>
      ))}
      {[-380, -180, 120, 330].map((lx, i) => <ellipse key={`p${i}`} cx={lx} cy={0} rx={80} ry={18} fill="#000" opacity={0.6} />)}
      <circle cx={560} cy={-410} r={10} fill="#FFB040" opacity={eye} /><circle cx={560} cy={-410} r={40} fill="#FFB040" opacity={0.25 * eye} filter="url(#cb8)" />
      {xray > 0 && <g opacity={xray}>
        {[-380, -180, 120, 330].map((lx, i) => <g key={i}><rect x={lx - 16} y={-290} width={32} height={270} rx={14} fill="#D89040" stroke="#FFE0A0" strokeWidth={4} /><rect x={lx - 30} y={-40} width={60} height={22} rx={8} fill="#9AA4B0" /></g>)}
        {Array.from({ length: 9 }, (_, i) => <path key={`r${i}`} d={`M${-360 + i * 85} -520 Q ${-340 + i * 85} -400 ${-360 + i * 85} -300`} stroke="#E8B060" strokeWidth={14} fill="none" />)}
        <path d="M-440 -520 Q -80 -600 380 -460" stroke="#E8B060" strokeWidth={22} fill="none" />
      </g>}
    </g>
  );
};
const Cedar: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-18} y={-420} width={36} height={420} fill="#2A1A10" />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-150 + i * 18} ${-120 - i * 70} L 0 ${-200 - i * 70} L ${150 - i * 18} ${-120 - i * 70} Z`} fill="#1E3A22" />)}
  </g>
);

const worlds: World[] = [
  // 1 · 0–4.4 · GENERAL luminoso: el Leviatán en el mar; en "no es la única bestia" la tierra tiembla y una sombra enorme se levanta en la orilla.
  { at: 0, draw: (lt, t) => (
    <g>
      <Sky id="b1" stops={[[0, "#2A3A48"], [55, "#7A5A48"], [100, "#0A0808"]]} />
      <Cam t={t} k={[[0, 380, 1000, 1.05], [2.2, 420, 1000, 1.0], [4.4, 760, 1000, 0.85]]}>
        <Clouds t={t} warm o={0.4} />
        <Lightning x={760} on={flashAt(t, 2.1, 0.4)} seed={6} />
        <Serpent x={150} y={1500} s={1.0} t={t} rise={0.9} eye={1} />
        <Sea y={1440} t={t} c1="#123440" c2="#03080A" rough={1.6} line="#8AB8C8" />
        <path d={`M560 1440 L 1700 1440 L 1700 2600 L 560 2600 Z`} fill="#140C08" />
        <g transform={`translate(${Math.sin(t * 40) * 4 * io(t, 1.6, 2.2)} 0)`}><Beast x={1100} y={1440 + 500 * (1 - io3(t, 1.8, 4.2))} s={0.9} t={t} rim={RUST} /></g>
        <Shock x={1100} y={1440} p={io(t, 2.0, 3.4)} r={900} />
      </Cam>
    </g>) },
  // 2 · 4.4–10.6 · GENERAL: la bestia de pie sobre la colina, contra un cielo rojo; árboles diminutos a sus pies ("todavía más grande"); "Behemot" → rugido (onda).
  { at: 4.4, draw: (lt, t) => (
    <g>
      <Sky id="b2" stops={[[0, "#1A0806"], [55, "#7A2A10"], [80, "#E07A3A"], [100, "#140806"]]} />
      <Cam t={t} k={[[4.4, 540, 1300, 1.3], [7.9, 540, 1000, 0.6], [10.6, 540, 1000, 0.55]]}>
        <circle cx={540} cy={900} r={420} fill="url(#cFire)" opacity={0.5} />
        <path d="M-1200 1500 Q 540 1300 2300 1500 L 2300 3200 L -1200 3200 Z" fill="#100806" />
        <Beast x={540} y={1380} s={1.15} t={t} rim={RUST} eye={io(t, 9.0, 9.4)} />
        {Array.from({ length: 14 }, (_, i) => <Cedar key={i} x={-500 + i * 150} y={1500 + (i % 2) * 20} s={0.18} />)}
        {t > 9.2 && [0, 1, 2].map((k) => <circle key={k} cx={1150} cy={980} r={60 + ((t * 2 + k / 3) % 1) * 600} stroke="#FFD0A0" strokeWidth={6} fill="none" opacity={(1 - ((t * 2 + k / 3) % 1)) * io(t, 9.2, 9.5)} />)}
        <Dust t={t} n={50} c="#E8B080" cx={540} cy={1200} r={900} />
      </Cam>
    </g>) },
  // 3 · 10.6–20.6 · Job 40: PLANO MEDIO lomos que se tensan; la cola se balancea junto a un cedro real ("como un cedro"); RAYOS X: huesos de bronce y barras de hierro.
  { at: 10.6, draw: (lt, t) => (
    <g>
      <Sky id="b3" stops={[[0, "#0E0806"], [60, "#3A1E10"], [100, "#0A0504"]]} />
      <Cam t={t} k={[[10.6, 300, 1000, 1.2], [13.4, 0, 1000, 1.25], [15.6, 300, 1050, 0.8], [17.6, 540, 1100, 0.95], [20.6, 560, 1150, 1.05]]}>
        <path d="M-1200 1450 L 2300 1450 L 2300 3200 L -1200 3200 Z" fill="#0E0705" />
        <Cedar x={-420} y={1450} s={1.5} />
        <Beast x={540} y={1450} s={1.1} t={t} rim={BRZ} tail={io(t, 13.7, 14.6)} xray={io(t, 15.8, 16.6)} />
        <ellipse cx={420} cy={950} rx={380} ry={150} fill="#FFB060" opacity={io(t, 11.6, 12.2) * (1 - io(t, 13.0, 13.6)) * 0.35} filter="url(#cb16)" />
        <Embers t={t} n={24} c="#FFB060" />
      </Cam>
    </g>) },
  // 4 · 20.6–27.2 · el río se desborda y choca contra sus patas: no se mueve. "Solo el que lo hizo puede acercarle la espada" → una espada de luz baja del cielo.
  { at: 20.6, draw: (lt, t) => {
    const flood = io(t, 20.8, 22.6), sword = io(t, 24.4, 26.0);
    return (<g>
      <Sky id="b4" stops={[[0, "#0A1018"], [60, "#24303A"], [100, "#05080A"]]} />
      <Cam t={t} k={[[20.6, 540, 1200, 1.0], [23.6, 540, 1250, 1.1], [24.4, 540, 900, 0.7], [27.2, 540, 900, 0.75]]}>
        <Clouds t={t} o={0.5} />
        <Rain t={t} n={110} o={0.7} />
        <Beast x={540} y={1450} s={1.0} t={t} rim={TEAL} />
        <Sea y={1450 - flood * 140} t={t} c1="#3A4A40" c2="#0A100E" rough={2.2} line="#C8D8D0" />
        {flood > 0.5 && Array.from({ length: 24 }, (_, i) => <circle key={i} cx={100 + rnd(i) * 900} cy={1300 - rnd(i + 1) * 200 * Math.abs(Math.sin(t * 4 + i))} r={6 + rnd(i + 2) * 14} fill="#D8E8E0" opacity={0.6} />)}
        <g opacity={sword}><Beam x={540} w={160} o={1} y1={900} /><rect x={530} y={-300 + sword * 800} width={20} height={420} fill="#FFF4D8" /><rect x={480} y={100 + sword * 800} width={120} height={16} fill="#FFE2A0" /></g>
      </Cam>
    </g>);
  } },
  // 5 · 27.2–34.9 · "una frase que casi nadie lee": un rollo antiguo se abre a la luz de una lámpara; en "hice como a ti" aparecen, lado a lado, la bestia y un hombre, los dos dibujados por la misma luz.
  { at: 27.2, draw: (lt, t) => {
    const roll = io(t, 27.3, 28.8), pair = io(t, 32.6, 33.8);
    return (<g>
      <rect width={1080} height={1920} fill="#0C0806" />
      <Cam t={t} k={[[27.2, 540, 960, 1.3], [30.0, 540, 960, 1.05], [32.6, 540, 1000, 0.9], [34.9, 540, 1000, 0.95]]}>
        <circle cx={540} cy={700} r={600} fill="url(#cFire)" opacity={0.35} />
        <g opacity={1 - pair}>
          <rect x={540 - roll * 380} y={760} width={roll * 760} height={420} fill="#D8C49A" />
          {Array.from({ length: 8 }, (_, i) => <rect key={i} x={540 - roll * 330} y={810 + i * 44} width={roll * (520 + rnd(i) * 120)} height={10} fill="#5A3A1A" opacity={0.6} />)}
          <rect x={520 - roll * 400} y={740} width={40} height={460} rx={20} fill="#3A2210" /><rect x={520 + roll * 400} y={740} width={40} height={460} rx={20} fill="#3A2210" />
        </g>
        <g opacity={pair}>
          <Beam x={540} w={600} o={1} y1={1500} />
          <Beast x={330} y={1400} s={0.42} t={t} rim={GOLD} />
          <Person x={820} y={1400} s={0.85} p={POSE.stand} rim={GOLD} side={-1} hood={false} />
          <path d="M-400 1400 L 1500 1400" stroke={GOLD} strokeWidth={3} opacity={0.6} />
        </g>
      </Cam>
    </g>);
  } },
  // 6 · 34.9–41.8 · PRIMER PLANO: una mano de luz moldea la tierra y de ella se levanta un hombre ("con las mismas manos").
  { at: 34.9, draw: (lt, t) => {
    const rise = io3(t, 38.5, 40.6);
    return (<g>
      <Sky id="b6" stops={[[0, "#1A1008"], [60, "#4A2A14"], [100, "#0A0604"]]} />
      <Cam t={t} k={[[34.9, 540, 1100, 0.8], [38.0, 540, 1200, 1.05], [41.8, 540, 1150, 1.1]]}>
        <circle cx={540} cy={600} r={700} fill="url(#cLight)" opacity={0.6} />
        <Beast x={540} y={900} s={0.5} t={t} rim={BRZ} c="#2A1A0C" />
        <path d="M-400 1450 L 1500 1450 L 1500 2600 L -400 2600 Z" fill="#1A100A" />
        <ellipse cx={540} cy={1440} rx={240} ry={40} fill="#5A3A20" />
        <Person x={540} y={1440} s={0.9} p={mix(POSE.lie, POSE.stand, rise)} rim={GOLD} side={1} hood={false} op={io(t, 37.6, 38.6)} />
        <Hand x={700} y={980} s={0.9} rot={150} rim={GOLD} fill="#FFF2D0" />
        <Dust t={t} n={60} c={GOLD} cx={540} cy={1300} r={400} />
      </Cam>
    </g>);
  } },
  // 7 · 41.8–fin · GENERAL: tú, pequeño, frente a la bestia; en "deja de verte pequeño" tu sombra crece hasta su tamaño; "gigantes" → la luz cae sobre ti. Empalma con el inicio.
  { at: 41.8, draw: (lt, t) => {
    const grow = io3(t, 42.6, 44.4), light = io(t, 45.6, 46.4);
    return (<g>
      <Sky id="b7" stops={[[0, "#1A0806"], [55, "#7A2A10"], [80, "#E07A3A"], [100, "#140806"]]} />
      <Cam t={t} k={[[41.8, 540, 1200, 0.85], [44.4, 540, 1100, 0.7], [47.0, 540, 1100, 0.72]]}>
        <circle cx={540} cy={800} r={500} fill="url(#cFire)" opacity={0.5} />
        <Beast x={760} y={1450} s={1.0} t={t} rim={RUST} />
        <path d="M-1200 1450 L 2300 1450 L 2300 3200 L -1200 3200 Z" fill="#100806" />
        <ellipse cx={200 - grow * 300} cy={1470} rx={60 + grow * 700} ry={14 + grow * 40} fill="#000" opacity={0.6} />
        <Person x={200} y={1450} s={0.5 + grow * 0.25} p={POSE.stand} rim={light > 0.3 ? GOLD : RUST} side={1} hood={false} />
        <Beam x={200} w={220} o={light} y1={1500} />
      </Cam>
    </g>);
  } },
];

export const { C: ZKBehemot, total: ZK42_TOTAL } = makeFilm({
  worlds, W, voice: "zk42/voz.mp3", songVol: 0,
  keys: ["leviatan", "bestia", "tierra", "grande", "behemot", "fuerza", "cola", "cedro", "bronce", "hierro", "rio", "inmuta", "espada", "frase", "ti", "manos", "pequeno", "gigantes"],
});
