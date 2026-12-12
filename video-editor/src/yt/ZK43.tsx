import React from "react";
import d from "../../public/zk43/voz.json";
import { makeFilm, World, Cam, Person, POSE, mix, Bust, Clouds, Moon, Stars, Dust, Beam, Fire, Smoke, City, Altar, io, io3, rnd, flashAt } from "./ZKC";
import { Sky, Warrior } from "./ZKC2";
import { Wing } from "./ZK40";

// ZK43 · El ángel de una noche (2 Reyes 19). Sin música. Paleta: azul noche + oro del ángel; rojo de las antorchas asirias.
// Primer cuadro claro: un ángel enorme con espada de luz sobre un campamento infinito de antorchas.
const W = d as { w: string; s: number; e: number }[];
const GOLD = "#FFE2A0", TORCH = "#FF8A3A", NIGHT = "#0A1430";

const Angel: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; sword?: number }> = ({ x, y, s = 1, t, o = 1, sword = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={520} fill="url(#cLight)" opacity={0.6} />
    <Wing x={-30} y={-40} rot={-70 + Math.sin(t * 2) * 6} s={2.0} c={GOLD} />
    <Wing x={30} y={-40} rot={70 - Math.sin(t * 2) * 6} s={2.0} c={GOLD} />
    <path d="M-70 -120 L 70 -120 L 110 340 L -110 340 Z" fill="#FFF6DC" />
    <circle cx={0} cy={-180} r={56} fill="#FFF8E6" />
    <g opacity={sword}><rect x={110} y={-420} width={22} height={520} rx={6} fill="#FFFFFF" /><rect x={70} y={90} width={100} height={18} fill={GOLD} /><rect x={110} y={-420} width={22} height={520} fill="#FFF0C0" opacity={0.5} filter="url(#cb8)" /></g>
  </g>
);
// campamento: hileras de tiendas y antorchas (on = fracción encendida)
const Camp: React.FC<{ t: number; on?: number; y?: number; rows?: number }> = ({ t, on = 1, y = 1400, rows = 6 }) => (
  <g>{Array.from({ length: rows }, (_, r) => Array.from({ length: 14 + r * 2 }, (_, i) => {
    const sp = 1600 / (14 + r * 2), x = -260 + i * sp + (r % 2) * sp / 2, yy = y + r * 70, sc = 0.4 + r * 0.12, lit = rnd(r * 50 + i) < on;
    return <g key={`${r}-${i}`} transform={`translate(${x} ${yy}) scale(${sc})`}>
      <path d="M-50 0 L 0 -70 L 50 0 Z" fill="#1A1410" />
      {lit && <g><circle cx={60} cy={-30} r={8 + Math.sin(t * 9 + i) * 2} fill={TORCH} /><circle cx={60} cy={-30} r={40} fill="url(#cFire)" opacity={0.55} /></g>}
    </g>;
  }))}</g>
);

const worlds: World[] = [
  // 1 · 0–3.7 · GENERAL luminoso: el ángel de luz se levanta sobre un campamento infinito de antorchas (contrapicado).
  { at: 0, draw: (lt, t) => (
    <g>
      <Sky id="g1" stops={[[0, "#14204A"], [60, "#2A2A4A"], [100, "#05060C"]]} />
      <Cam t={t} k={[[0, 540, 900, 0.95], [3.7, 540, 950, 1.1]]}>
        <Stars t={t} n={80} />
        <Angel x={540} y={700 - io3(t, 0, 1.6) * 60} s={1.0} t={t} />
        <path d="M-600 1350 L 1700 1350 L 1700 2600 L -600 2600 Z" fill="#06070C" />
        <Camp t={t} on={1} y={1360} />
      </Cam>
    </g>) },
  // 2 · 3.7–10.8 · GENERAL: Jerusalén amurallada en la colina, rodeada por anillos de antorchas que se cierran ("rodeó Jerusalén").
  { at: 3.7, draw: (lt, t) => (
    <g>
      <Sky id="g2" stops={[[0, "#05070F"], [60, "#141C30"], [100, "#05060A"]]} />
      <Cam t={t} k={[[3.7, 540, 900, 1.1], [7.2, 540, 1100, 0.75], [10.8, 540, 1100, 0.7]]}>
        <Moon x={850} y={300} r={80} /><Stars t={t} n={60} />
        <path d="M-200 1250 Q 540 900 1280 1250 Z" fill="#0E0C10" />
        <City x={540} y={1120} s={0.7} t={t} lit={0.8} />
        {Array.from({ length: 70 }, (_, i) => { const a = (i / 70) * Math.PI * 2, rr = 900 - io(t, 6.8, 9.6) * 250; return <circle key={i} cx={540 + Math.cos(a) * rr} cy={1250 + Math.sin(a) * rr * 0.35} r={7} fill={TORCH} opacity={0.9} />; })}
        <path d="M-600 1450 L 1700 1450 L 1700 2600 L -600 2600 Z" fill="#05060A" />
      </Cam>
    </g>) },
  // 3 · 10.8–16.5 · PLANO MEDIO: el rey asirio entrega la carta sellada; PRIMER PLANO del rollo con sello rojo en "ningún dios ha podido salvar".
  { at: 10.8, draw: (lt, t) => {
    const close = t > 12.9;
    return (<g>
      <rect width={1080} height={1920} fill="#120806" />
      {!close ? <Cam t={t} k={[[10.8, 540, 1150, 0.9], [12.9, 540, 1100, 1.05]]}>
        <circle cx={540} cy={800} r={600} fill="url(#cFire)" opacity={0.35} />
        <Warrior x={360} y={1500} s={0.8} rim={TORCH} spear={false} />
        <rect x={560} y={1120} width={140} height={36} rx={16} fill="#D8C49A" /><circle cx={630} cy={1138} r={14} fill="#B02A1A" />
      </Cam> : <Cam t={t} k={[[12.9, 540, 960, 1.0], [16.5, 540, 960, 1.15]]}>
        <circle cx={540} cy={960} r={700} fill="url(#cFire)" opacity={0.3} />
        <rect x={140} y={700} width={800} height={520} fill="#D8C49A" />
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={200} y={760 + i * 46} width={600 + rnd(i) * 80} height={12} fill="#4A2A14" opacity={0.6} />)}
        <circle cx={540} cy={1180} r={60} fill="#B02A1A" /><circle cx={540} cy={1180} r={120} fill="#FF3A2A" opacity={io(t, 13.4, 14.2) * 0.3} filter="url(#cb16)" />
      </Cam>}
    </g>);
  } },
  // 4 · 16.5–25.9 · Ezequías solo en el templo: no tiene ejército (pocas figuras); "algo extraño" → extiende la carta delante de la luz del altar y se arrodilla a orar.
  { at: 16.5, draw: (lt, t) => {
    const spread = io(t, 21.0, 22.8), kneel = io(t, 24.2, 25.0);
    return (<g>
      <Sky id="g4" stops={[[0, "#0A0806"], [60, "#2A1A10"], [100, "#060403"]]} />
      <Cam t={t} k={[[16.5, 540, 1100, 0.8], [19.9, 540, 1150, 0.9], [22.8, 560, 1200, 1.1], [25.9, 540, 1150, 1.0]]}>
        {[-200, 1280].map((x, i) => <rect key={i} x={x - 70} y={-200} width={140} height={1700} fill="#120C08" />)}
        <Beam x={540} w={300} o={0.6 + spread * 0.4} y1={1400} />
        <Altar x={540} y={1420} s={1.2} rim={GOLD} />
        <path d="M-400 1420 L 1500 1420 L 1500 2600 L -400 2600 Z" fill="#0A0705" />
        <Person x={300} y={1420} s={0.95} p={mix(mix(POSE.stand, POSE.carry, spread), POSE.kneel, kneel)} rim={GOLD} side={1} hood={false} />
        <rect x={420} y={1180 + kneel * 160} width={240 * spread + 4} height={10 + spread * 140} fill="#D8C49A" opacity={spread} />
        <Dust t={t} n={40} c={GOLD} cx={540} cy={1000} r={500} />
      </Cam>
    </g>);
  } },
  // 5 · 25.9–33.2 · "esa misma noche salió el ángel": GENERAL, baja del cielo sobre el campamento; las antorchas se apagan una a una; aparece 185.000.
  { at: 25.9, draw: (lt, t) => {
    const down = io3(t, 26.6, 28.6), off = io(t, 29.0, 32.6);
    return (<g>
      <Sky id="g5" stops={[[0, NIGHT], [60, "#1A2040"], [100, "#05060C"]]} />
      <Cam t={t} k={[[25.9, 540, 700, 0.8], [28.6, 540, 1000, 0.75], [33.2, 540, 1100, 0.85]]}>
        <Stars t={t} n={70} />
        <Angel x={540} y={-300 + down * 900} s={0.75} t={t} />
        <path d="M-600 1350 L 1700 1350 L 1700 2600 L -600 2600 Z" fill="#06070C" />
        <Camp t={t} on={1 - off} y={1360} />
        <text x={540} y={1950} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={190} fill="#FFF2D0" opacity={io(t, 30.6, 31.4)}>185.000</text>
      </Cam>
    </g>);
  } },
  // 6 · 33.2–37.9 · silencio: "sin batalla, sin espadas, sin un solo ruido" — DETALLE espadas enfundadas, tiendas quietas, humo de antorchas apagadas.
  { at: 33.2, draw: (lt, t) => (
    <g>
      <Sky id="g6" stops={[[0, "#05070F"], [100, "#0C1020"]]} />
      <Cam t={t} k={[[33.2, 540, 1100, 1.2], [37.9, 540, 1100, 1.0]]}>
        <Camp t={t} on={0} y={1200} rows={7} />
        {Array.from({ length: 8 }, (_, i) => <Smoke key={i} x={100 + i * 130} y={1300} t={t + i} c="#6A6A78" o={0.25} />)}
        <g transform="translate(540 1500) rotate(-12)"><rect x={-12} y={-260} width={24} height={300} fill="#5A5A64" /><rect x={-50} y={30} width={100} height={18} fill="#3A2A1A" /></g>
      </Cam>
    </g>) },
  // 7 · 37.9–40.8 · "cuando amaneció": GENERAL al amanecer, el campamento entero en silencio, cascos en el suelo.
  { at: 37.9, draw: (lt, t) => (
    <g>
      <Sky id="g7" stops={[[0, "#3A4A6A"], [55, "#E8B080"], [100, "#2A1A10"]]} />
      <Cam t={t} k={[[37.9, 540, 1100, 0.7], [40.8, 540, 1150, 0.85]]}>
        <circle cx={540} cy={1250} r={300} fill="url(#cLight)" opacity={io(t, 38.0, 39.0)} />
        <Camp t={t} on={0} y={1350} />
        {Array.from({ length: 30 }, (_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={1550 + rnd(i + 3) * 300} rx={26} ry={14} fill="#3A3A40" />)}
      </Cam>
    </g>) },
  // 8 · 40.8–48.1 · "fíjate en lo que hizo Ezequías": PLANO MEDIO, Ezequías duerme en paz junto a la ventana; afuera, la luz del ángel.
  { at: 40.8, draw: (lt, t) => (
    <g>
      <rect width={1080} height={1920} fill="#05070F" />
      <Cam t={t} k={[[40.8, 540, 1100, 0.9], [44.0, 520, 1150, 1.05], [48.1, 520, 1150, 1.12]]}>
        <rect x={620} y={500} width={300} height={420} fill="#1A2448" /><circle cx={770} cy={700} r={180} fill="url(#cLight)" opacity={0.7} />
        <rect x={140} y={1220} width={700} height={60} rx={20} fill="#2A1E16" />
        <Person x={330} y={1225} s={1.0} p={POSE.lie} rim={GOLD} side={1} hood={false} />
        <path d="M600 920 L 900 920 L 1000 1600 L 300 1600 Z" fill={GOLD} opacity={0.08} />
        <rect x={180} y={1120} width={150} height={20} fill="#D8C49A" opacity={0.8} />
      </Cam>
    </g>) },
  // 9 · 48.1–fin · "tu batalla también puede terminar en una noche": PRIMER PLANO de ti dormido; la tormenta de afuera se calma y la luz dorada entra. Empalma con el ángel.
  { at: 48.1, draw: (lt, t) => {
    const calm = io(t, 50.0, 51.6);
    return (<g>
      <rect width={1080} height={1920} fill="#04050A" />
      <Cam t={t} k={[[48.1, 540, 1050, 1.0], [52.7, 540, 1000, 1.1]]}>
        <rect x={120} y={300} width={840} height={600} fill={calm > 0.5 ? "#2A2448" : "#0C1020"} />
        <Clouds t={t} o={0.5 * (1 - calm)} y={300} h={600} />
        <circle cx={540} cy={600} r={400} fill="url(#cLight)" opacity={calm} />
        <g opacity={calm}><Wing x={460} y={640} rot={-60} s={0.6} /><Wing x={620} y={640} rot={60} s={0.6} /></g>
        <rect x={-200} y={900} width={1480} height={1100} fill="#05060C" />
        <Bust x={560} y={1180} s={1.3} rim={calm > 0.5 ? GOLD : "#8AA0C8"} side={1} tilt={-80} eye={0} />
      </Cam>
    </g>);
  } },
];

export const { C: ZKAngelNoche, total: ZK43_TOTAL } = makeFilm({
  worlds, W, voice: "zk43/voz.mp3", songVol: 0,
  keys: ["soldados", "angel", "noche", "exacta", "asiria", "jerusalen", "temido", "carta", "salvar", "ejercito", "extrano", "dios", "oro", "senor", "185000", "batalla", "espadas", "ruido", "muertos", "durmio", "dormir", "duermes"],
});
