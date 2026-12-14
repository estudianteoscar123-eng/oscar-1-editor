import React from "react";
import d from "../../public/zk45/voz.json";
import { makeFilm, World, Cam, Person, POSE, mix, Bust, Clouds, Stars, Dust, Beam, Sea, Embers, Fire, Smoke, io, io3, rnd, flashAt, Lightning } from "./ZKC";
import { Sky } from "./ZKC2";

// ZK45 · La bestia de siete cabezas (Ap 13 y 19). Sin música. Fórmula ganadora: pregunta + rasgos uno por uno + "pero" + cierre.
// Paleta: mar negro-violeta + rojo sangre de las coronas; oro en los hilos de "se le dio". Primer cuadro: la bestia completa saliendo del mar.
const W = d as { w: string; s: number; e: number }[];
const RED = "#E8302A", GOLD = "#FFD98A", VIO = "#7A5AB0";

// bestia: cuerpo de leopardo (manchas), patas de oso, siete cuellos con cabezas de boca de león, diez cuernos con coronas
// heads 0..7 visibles; horns 0..1; crowns 0..1; wound 0..1 (herida en una cabeza), heal 0..1; hl: 1 leopardo, 2 oso, 3 león
const Beast7: React.FC<{ x: number; y: number; s?: number; t: number; heads?: number; horns?: number; crowns?: number; wound?: number; heal?: number; hl?: number; strings?: number; o?: number }> = ({ x, y, s = 1, t, heads = 7, horns = 1, crowns = 1, wound = 0, heal = 0, hl = 0, strings = 0, o = 1 }) => {
  const H = Array.from({ length: 7 }, (_, i) => { const a = -150 + i * 50; const len = 380 + (i % 2) * 70; const sway = Math.sin(t * 1.6 + i) * 18; return { a: a + sway, len }; });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {/* cuerpo de leopardo */}
      <ellipse cx={0} cy={0} rx={380} ry={170} fill="#3A2410" />
      {Array.from({ length: 26 }, (_, i) => <ellipse key={i} cx={-320 + rnd(i) * 640} cy={-120 + rnd(i + 3) * 220} rx={16} ry={12} fill="#120A04" opacity={hl === 1 ? 1 : 0.6} />)}
      {hl === 1 && <ellipse cx={0} cy={0} rx={420} ry={210} fill="#FFC060" opacity={0.25} filter="url(#cb16)" />}
      {/* patas de oso */}
      {[-260, -110, 110, 260].map((lx, i) => <g key={i}><rect x={lx - 50} y={100} width={100} height={220} rx={30} fill="#2A1808" /><ellipse cx={lx} cy={320} rx={80} ry={36} fill="#1A0E04" stroke={hl === 2 ? "#FFC060" : "none"} strokeWidth={6} />
        {[0, 1, 2].map((k) => <path key={k} d={`M${lx - 40 + k * 40} 340 l 8 28`} stroke="#E8E0D0" strokeWidth={8} strokeLinecap="round" opacity={hl === 2 ? 1 : 0.5} />)}</g>)}
      {/* cuellos y cabezas */}
      {H.slice(0, Math.ceil(heads)).map((h, i) => {
        const rad = (h.a * Math.PI) / 180; const hx = Math.sin(rad) * h.len, hy = -170 - Math.cos(rad) * h.len * 0.9; const op = Math.min(1, heads - i);
        const isW = i === 2;
        return (
          <g key={i} opacity={op}>
            <path d={`M${Math.sin(rad) * 120} -120 Q ${hx * 0.5} ${-170 - h.len * 0.5} ${hx} ${hy}`} stroke="#3A2410" strokeWidth={70} fill="none" strokeLinecap="round" />
            <g transform={`translate(${hx} ${hy}) rotate(${h.a * 0.4})`}>
              <ellipse rx={80} ry={64} fill="#4A2E14" stroke={hl === 3 ? "#FFC060" : "#6A3A1A"} strokeWidth={hl === 3 ? 6 : 3} />
              <path d="M-60 20 Q 0 60 60 20 L 50 46 Q 0 80 -50 46 Z" fill="#200804" />
              {Array.from({ length: 5 }, (_, k) => <path key={k} d={`M${-40 + k * 20} 26 l 7 16 l 7 -16 Z`} fill="#F0E8D8" />)}
              <circle cx={-26} cy={-14} r={8} fill={RED} /><circle cx={26} cy={-14} r={8} fill={RED} />
              {isW && wound > 0 && <path d="M-70 -40 L 60 30" stroke="#B0100A" strokeWidth={14 * wound * (1 - heal)} strokeLinecap="round" />}
              {isW && heal > 0 && <circle r={110} fill="#FFE0C0" opacity={heal * (1 - heal) * 1.2} filter="url(#cb16)" />}
              {/* cuernos (10 repartidos: 2 en tres cabezas, 1 en el resto) y coronas */}
              {(i < 3 ? [-30, 30] : [0]).map((hxo, k) => <g key={k} opacity={horns}>
                <path d={`M${hxo - 14} -50 L ${hxo} -150 L ${hxo + 14} -50 Z`} fill="#E8DCC0" />
                <g opacity={crowns}><path d={`M${hxo - 24} -150 L ${hxo - 24} -180 L ${hxo - 10} -166 L ${hxo} -186 L ${hxo + 10} -166 L ${hxo + 24} -180 L ${hxo + 24} -150 Z`} fill={RED} stroke="#FF9A80" strokeWidth={3} /></g>
              </g>)}
              {strings > 0 && <path d={`M0 -190 L ${-hx * 0.1} -1400`} stroke={GOLD} strokeWidth={3} opacity={strings} />}
            </g>
          </g>
        );
      })}
      {strings > 0 && <path d="M0 -120 L 0 -1500" stroke={GOLD} strokeWidth={4} opacity={strings} />}
    </g>
  );
};

const worlds: World[] = [
  // 1 · 0–6.1 · GENERAL luminoso: la bestia completa sobre el mar bajo un relámpago; "siete cabezas" (se cuentan), "diez cuernos", "el mundo entero la siga".
  { at: 0, draw: (lt, t) => (
    <g>
      <Sky id="b1" stops={[[0, "#2A1A3A"], [50, "#6A2A3A"], [80, "#C0503A"], [100, "#0A0408"]]} />
      <Cam t={t} k={[[0, 540, 1050, 0.9], [2.4, 540, 900, 1.0], [6.1, 540, 1050, 0.82]]}>
        <Clouds t={t} warm o={0.35} />
        <Lightning x={820} on={Math.max(flashAt(t, 0.05, 0.5), flashAt(t, 2.4, 0.4))} seed={9} />
        <Beast7 x={540} y={1350} s={0.95} t={t} heads={7} horns={io(t, 2.3, 2.8)} crowns={io(t, 2.3, 2.8)} />
        <Sea y={1420} t={t} c1="#1A1030" c2="#050208" rough={1.8} line="#B08AC8" />
        {t > 3.8 && Array.from({ length: 14 }, (_, i) => <Person key={i} x={-120 + i * 95} y={1900} s={0.5} p={mix(POSE.stand, POSE.kneel, io(t, 4.2 + i * 0.04, 4.8 + i * 0.04))} rim={RED} side={1} hood />)}
      </Cam>
    </g>) },
  // 2 · 6.1–9.3 · "no es una leyenda": rollo que arde en los bordes, "Apocalipsis 13".
  { at: 6.1, draw: (lt, t) => {
    const roll = io(t, 6.2, 7.6);
    return (<g>
      <rect width={1080} height={1920} fill="#0C0608" />
      <Cam t={t} k={[[6.1, 540, 960, 1.3], [9.3, 540, 960, 1.0]]}>
        <circle cx={540} cy={960} r={600} fill="url(#cFire)" opacity={0.3} />
        <rect x={540 - roll * 380} y={760} width={roll * 760} height={400} fill="#D8C49A" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={540 - roll * 330} y={810 + i * 42} width={roll * (520 + rnd(i) * 120)} height={10} fill="#5A3A1A" opacity={0.5} />)}
        <rect x={520 - roll * 400} y={740} width={40} height={440} rx={20} fill="#3A2210" /><rect x={520 + roll * 400} y={740} width={40} height={440} rx={20} fill="#3A2210" />
        <Embers t={t} n={30} c="#FF8A3A" />
      </Cam>
    </g>);
  } },
  // 3 · 9.3–15.5 · "sube del mar": el mar se abre y salen las cabezas una por una (siete), luego los cuernos, luego las coronas rojas.
  { at: 9.3, draw: (lt, t) => {
    const rise = io3(t, 9.3, 11.0), heads = io(t, 10.6, 11.6) * 7;
    return (<g>
      <Sky id="b3" stops={[[0, "#0A0610"], [60, "#24142E"], [100, "#05030A"]]} />
      <Cam t={t} k={[[9.3, 540, 1300, 0.8], [11.6, 540, 1000, 0.85], [13.4, 540, 820, 1.15], [15.5, 540, 760, 1.3]]}>
        <Stars t={t} n={50} h={900} />
        <Beast7 x={540} y={1700 - rise * 380} s={0.95} t={t} heads={heads} horns={io(t, 12.1, 12.6)} crowns={io(t, 14.2, 14.8)} />
        <Sea y={1450} t={t} c1="#1A1030" c2="#050208" rough={2.4} line="#B08AC8" />
      </Cam>
    </g>);
  } },
  // 4 · 15.5–20.9 · leopardo (16.4), oso (18.4), león (20.2): la cámara recorre el cuerpo y se enciende cada parte.
  { at: 15.5, draw: (lt, t) => {
    const hl = t > 19.1 ? 3 : t > 17.3 ? 2 : 1;
    return (<g>
      <Sky id="b4" stops={[[0, "#0A0610"], [60, "#2A1410"], [100, "#05030A"]]} />
      <Cam t={t} k={[[15.5, 540, 1350, 1.5], [17.3, 340, 1700, 1.8], [19.1, 540, 900, 1.3], [20.9, 540, 860, 1.4]]}>
        <circle cx={540} cy={1100} r={700} fill="url(#cFire)" opacity={0.3} />
        <Beast7 x={540} y={1450} s={1.0} t={t} hl={hl} />
        <path d="M-600 1780 L 1700 1780 L 1700 2600 L -600 2600 Z" fill="#0A0606" />
      </Cam>
    </g>);
  } },
  // 5 · 20.9–32.4 · PRIMER PLANO: una cabeza recibe la herida de muerte (22.5) y se sana (24.5) con un resplandor; GENERAL: multitudes de rodillas.
  { at: 20.9, draw: (lt, t) => {
    const crowd = t > 25.0;
    return (<g>
      <Sky id="b5" stops={[[0, "#14060A"], [60, "#4A1414"], [100, "#0A0405"]]} />
      {!crowd ? <Cam t={t} k={[[20.9, 330, 750, 1.8], [25.0, 330, 760, 2.0]]}>
        <Beast7 x={540} y={1450} s={1.0} t={t} wound={io(t, 22.4, 22.8)} heal={io(t, 24.2, 24.9)} />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#B0100A" opacity={flashAt(t, 22.5, 0.3) * 0.35} />
      </Cam> : <Cam t={t} k={[[25.0, 540, 900, 0.6], [28.4, 540, 1000, 0.7], [32.4, 540, 1100, 0.8]]}>
        <Beast7 x={540} y={1000} s={0.6} t={t} />
        <path d="M-1200 1200 L 2300 1200 L 2300 3200 L -1200 3200 Z" fill="#100606" />
        {Array.from({ length: 60 }, (_, i) => <Person key={i} x={-700 + (i % 15) * 170 + (Math.floor(i / 15) % 2) * 80} y={1300 + Math.floor(i / 15) * 160} s={0.4 + Math.floor(i / 15) * 0.08} p={mix(POSE.stand, POSE.pray, io(t, 25.6 + (i % 15) * 0.05, 26.6 + (i % 15) * 0.05))} rim={RED} side={1} hood />)}
        <Embers t={t} n={30} c="#FF6A3A" />
      </Cam>}
    </g>);
  } },
  // 6 · 32.4–43.6 · "pero hay dos palabras": silencio; "se le dio" → hilos de oro bajan del cielo a cada cabeza (como una marioneta). "42 meses" → un reloj de arena.
  { at: 32.4, draw: (lt, t) => {
    const str = io(t, 36.9, 38.6), glass = t > 40.8;
    return (<g>
      <Sky id="b6" stops={[[0, "#14100A"], [50, "#3A2A14"], [100, "#0A0705"]]} />
      <Cam t={t} k={[[32.4, 540, 1100, 0.8], [36.8, 540, 1000, 0.7], [39.5, 540, 800, 0.6], [43.6, 540, 900, 0.75]]}>
        <Beam x={540} w={600} o={str} y1={1800} />
        <circle cx={540} cy={-200} r={500} fill="url(#cLight)" opacity={str} />
        <Beast7 x={540} y={1450} s={0.85} t={t} strings={str} />
        {glass && <g transform="translate(900 600)" opacity={io(t, 40.8, 41.4)}>
          <path d="M-90 -160 L 90 -160 L 10 0 L 90 160 L -90 160 L -10 0 Z" fill="none" stroke={GOLD} strokeWidth={10} />
          <path d={`M-70 ${-140 + io(t, 41.6, 43.6) * 130} L 70 ${-140 + io(t, 41.6, 43.6) * 130} L 0 0 Z`} fill={GOLD} opacity={0.8} />
          <path d={`M-70 150 L 70 150 L 0 ${150 - io(t, 41.6, 43.6) * 130} Z`} fill={GOLD} opacity={0.8} />
        </g>}
      </Cam>
    </g>);
  } },
  // 7 · 43.6–47.7 · "nada de lo que tiene es suyo": los hilos se cortan, las coronas caen; "hasta su tiempo tiene fecha" → el reloj termina.
  { at: 43.6, draw: (lt, t) => {
    const fall = io(t, 44.4, 46.0);
    return (<g>
      <Sky id="b7" stops={[[0, "#0C0A08"], [60, "#2A1E10"], [100, "#060403"]]} />
      <Cam t={t} k={[[43.6, 540, 1000, 0.75], [47.7, 540, 1100, 0.85]]}>
        <Beast7 x={540} y={1450} s={0.85} t={t} crowns={1 - fall} strings={1 - fall} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${200 + i * 70} ${600 + fall * 1100 * (0.6 + rnd(i) * 0.4)} l 20 0 l 6 -16 l 8 14 l 8 -14 l 6 16 l 20 0 l 0 24 l -68 0 Z`} fill={RED} opacity={fall * (1 - io(t, 46.6, 47.4))} />)}
      </Cam>
    </g>);
  } },
  // 8 · 47.7–53.9 · Apocalipsis 19: la bestia es atrapada (cadenas de luz) y cae viva al lago de fuego (PLANO GENERAL, llamas inmensas).
  { at: 47.7, draw: (lt, t) => {
    const cast = io3(t, 51.4, 53.4);
    return (<g>
      <Sky id="b8" stops={[[0, "#1A0402"], [50, "#6A1406"], [100, "#2A0602"]]} />
      <Cam t={t} k={[[47.7, 540, 1000, 0.8], [50.5, 540, 1000, 0.85], [53.9, 540, 1350, 0.8]]}>
        <circle cx={540} cy={1700} r={900} fill="url(#cFire)" opacity={0.6 + cast * 0.3} />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${140 + i * 160} -200 L 540 ${1000 + cast * 600}`} stroke={GOLD} strokeWidth={6} opacity={io(t, 50.4, 51.0)} />)}
        <g transform={`rotate(${cast * 15} 540 1000)`}><Beast7 x={540} y={1000 + cast * 900} s={0.75} t={t} crowns={0} /></g>
        {Array.from({ length: 9 }, (_, i) => <Fire key={i} x={-100 + i * 160} y={1750} s={2.2} t={t + i} />)}
        <Embers t={t} n={60} c="#FFB060" />
      </Cam>
    </g>);
  } },
  // 9 · 53.9–fin · PRIMER PLANO: tú frente a una sombra que te aterra; un reloj de arena se vacía en tu mano y la luz de Dios cae sobre ti. Empalma con la bestia.
  { at: 53.9, draw: (lt, t) => {
    const done = io(t, 55.6, 57.0), light = io(t, 57.4, 58.2);
    return (<g>
      <Sky id="b9" stops={[[0, "#0A0610"], [60, "#20142A"], [100, "#05030A"]]} />
      <Cam t={t} k={[[53.9, 540, 1050, 0.9], [58.9, 540, 1000, 1.1]]}>
        <g opacity={0.5 * (1 - done)}><Beast7 x={540} y={1200} s={0.7} t={t} /></g>
        <Beam x={540} w={360} o={light} y1={1700} />
        <circle cx={540} cy={900} r={500} fill="url(#cLight)" opacity={light * 0.6} />
        <Bust x={540} y={1300} s={1.5} front hood rim={light > 0.4 ? GOLD : VIO} side={1} fill="#06050A" />
        <g transform="translate(540 1650)"><path d="M-60 -100 L 60 -100 L 8 0 L 60 100 L -60 100 L -8 0 Z" fill="none" stroke={GOLD} strokeWidth={8} /><path d={`M-48 ${-88 + done * 86} L 48 ${-88 + done * 86} L 0 0 Z`} fill={GOLD} /><path d={`M-48 92 L 48 92 L 0 ${92 - done * 86} Z`} fill={GOLD} /></g>
      </Cam>
    </g>);
  } },
];

export const { C: ZKBestia7, total: ZK45_TOTAL } = makeFilm({
  worlds, W, voice: "zk45/voz.mp3", songVol: 0,
  keys: ["bestia", "siete", "cabezas", "diez", "cuernos", "siga", "leyenda", "apocalipsis", "mar", "corona", "leopardo", "oso", "leon", "muerte", "sana", "maravillada", "pelear", "dio", "poder", "boca", "autoridad", "meses", "suyo", "fecha", "fuego", "aterra", "vencimiento", "dios"],
});
