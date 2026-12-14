import React from "react";
import d from "../../public/zk44/voz.json";
import { makeFilm, World, Cam, Person, POSE, mix, Bust, Clouds, Stars, Dust, Beam, Embers, Smoke, io, io3, rnd, flashAt, Lightning } from "./ZKC";
import { Sky, Seal } from "./ZKC2";

// ZK44 · Las langostas del abismo (Ap 9). Sin música. Fórmula ganadora del Leviatán: pregunta + rasgos aterradores uno por uno + "pero" + cierre personal.
// Paleta: humo negro-verdoso + oro de las coronas + rojo infernal del abismo. Primer cuadro: la criatura completa, de frente, clara.
const W = d as { w: string; s: number; e: number }[];
const GOLD = "#FFD24A", ABYSS = "#FF4A1A", SICK = "#9AD06A";

// langosta del abismo: cuerpo de caballo acorazado, cara humana, cabello largo, dientes de león, corona de oro, alas de insecto, cola de escorpión
// hl: rasgo resaltado (0 nada, 1 corona, 2 cara, 3 cabello, 4 dientes, 5 coraza, 6 alas, 7 cola)
const Locust: React.FC<{ x: number; y: number; s?: number; t: number; hl?: number; flip?: boolean; o?: number; mouth?: number }> = ({ x, y, s = 1, t, hl = 0, flip, o = 1, mouth = 0 }) => {
  const g = (k: number) => (hl === k ? 1 : 0);
  const wing = Math.sin(t * 40) * 10;
  const sting = Math.sin(t * 2.5) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={o}>
      {/* alas (zumbido) */}
      <g opacity={0.55 + 0.35 * g(6)}>
        <path d={`M-40 -300 Q -300 ${-560 + wing} -520 -420 Q -280 -330 -40 -280 Z`} fill="#C8D8C0" opacity={0.35} stroke="#E8F0E0" strokeWidth={3} />
        <path d={`M-20 -300 Q -200 ${-620 - wing} -380 -560 Q -200 -380 -20 -280 Z`} fill="#C8D8C0" opacity={0.3} stroke="#E8F0E0" strokeWidth={3} />
      </g>
      {/* cola de escorpión */}
      <g transform={`rotate(${sting} -330 -160)`}>
        <path d="M-330 -160 Q -520 -140 -560 -320 Q -580 -480 -460 -520" stroke="#1A120C" strokeWidth={44} fill="none" strokeLinecap="round" />
        {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-360 - i * 40} cy={-170 - i * i * 9} r={26} fill="#22160E" stroke={g(7) ? ABYSS : "#5A3A20"} strokeWidth={4} />)}
        <path d="M-470 -520 Q -400 -560 -380 -500 L -430 -490 Z" fill={g(7) ? ABYSS : "#3A2414"} />
        <circle cx={-385} cy={-505} r={40} fill={ABYSS} opacity={0.5 * g(7)} filter="url(#cb8)" />
      </g>
      {/* cuerpo de caballo con coraza de hierro */}
      <path d="M-340 -120 Q -360 -300 -120 -320 L 140 -320 Q 300 -300 300 -150 L 280 -90 L -320 -90 Z" fill="#1A1410" />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-300 + i * 95} -300 L ${-280 + i * 95} -100`} stroke={g(5) ? "#D8E0E8" : "#6A7078"} strokeWidth={g(5) ? 10 : 6} opacity={0.9} />)}
      <path d="M-320 -300 Q 0 -340 290 -300" stroke={g(5) ? "#FFFFFF" : "#8A9098"} strokeWidth={8} fill="none" />
      {[-280, -150, 120, 250].map((lx, i) => <path key={i} d={`M${lx} -90 L ${lx + (i % 2 ? 14 : -14)} 60 L ${lx} 120`} stroke="#14100C" strokeWidth={30} fill="none" strokeLinecap="round" />)}
      {/* cuello y cabeza humana */}
      <path d="M200 -300 Q 300 -420 320 -520 L 420 -500 Q 400 -380 300 -260 Z" fill="#1A1410" />
      <g transform="translate(380 -600)">
        {/* cabello largo */}
        <path d="M-90 -40 Q -110 120 -60 300 Q -30 200 -10 120 Q 20 220 60 290 Q 70 120 90 -40 Z" fill={g(3) ? "#8A5A30" : "#3A2414"} stroke={g(3) ? "#FFC080" : "none"} strokeWidth={4} />
        <ellipse cx={0} cy={0} rx={86} ry={104} fill="#C8A080" />
        <ellipse cx={0} cy={0} rx={86} ry={104} fill="#000" opacity={0.25} />
        {g(2) ? <ellipse cx={0} cy={0} rx={130} ry={150} fill="#FFE8C8" opacity={0.25} filter="url(#cb16)" /> : null}
        <ellipse cx={-32} cy={-20} rx={16} ry={9} fill="#FFF4D0" /><ellipse cx={32} cy={-20} rx={16} ry={9} fill="#FFF4D0" />
        <circle cx={-32} cy={-20} r={6} fill="#B01A0A" /><circle cx={32} cy={-20} r={6} fill="#B01A0A" />
        {/* boca con dientes de león */}
        <path d={`M-50 40 Q 0 ${70 + mouth * 40} 50 40 Q 0 ${50 + mouth * 20} -50 40 Z`} fill="#2A0A06" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-40 + i * 16} ${42 + Math.sin(i) * 2} l 7 ${18 + (i === 0 || i === 5 ? 16 : 0)} l 7 ${-18 - (i === 0 || i === 5 ? 16 : 0)} Z`} fill="#F4EEDD" opacity={0.6 + 0.4 * g(4)} />)}
        {g(4) ? <ellipse cx={0} cy={55} rx={80} ry={40} fill="#FFFFFF" opacity={0.25} filter="url(#cb8)" /> : null}
        {/* corona de oro */}
        <path d="M-80 -90 L -80 -150 L -45 -115 L 0 -170 L 45 -115 L 80 -150 L 80 -90 Z" fill={GOLD} stroke="#FFF0A0" strokeWidth={4} />
        <circle cx={0} cy={-120} r={70} fill={GOLD} opacity={0.35 * (0.4 + g(1))} filter="url(#cb16)" />
      </g>
      <path d="M-340 -300 Q 0 -350 300 -310" stroke={ABYSS} strokeWidth={3} opacity={0.5} fill="none" />
    </g>
  );
};
const Pit: React.FC<{ x: number; y: number; open: number; t: number }> = ({ x, y, open, t }) => (
  <g>
    <ellipse cx={x} cy={y} rx={420} ry={110} fill="#1A0C08" stroke="#5A2A14" strokeWidth={10} />
    <ellipse cx={x} cy={y} rx={380 * open} ry={90 * open} fill="#000" />
    <ellipse cx={x} cy={y} rx={300 * open} ry={70 * open} fill={ABYSS} opacity={0.5 + 0.2 * Math.sin(t * 6)} filter="url(#cb16)" />
  </g>
);

const worlds: World[] = [
  // 1 · 0–6.5 · PRIMER PLANO luminoso de la criatura completa; cada rasgo nombrado se enciende: cara (2.1), dientes (3.4), cola (5.3).
  { at: 0, draw: (lt, t) => {
    const hl = t > 4.6 ? 7 : t > 2.9 ? 4 : t > 1.5 ? 2 : 0;
    return (<g>
      <Sky id="l1" stops={[[0, "#2A1A0C"], [50, "#8A3A14"], [80, "#E8782A"], [100, "#140806"]]} />
      <Cam t={t} k={[[0, 540, 1050, 0.95], [1.6, 820, 700, 1.6], [3.0, 820, 740, 1.9], [4.6, 360, 720, 1.2], [6.5, 480, 900, 0.9]]}>
        <circle cx={540} cy={800} r={520} fill="url(#cFire)" opacity={0.55} />
        <Embers t={t} n={30} c="#FFB060" />
        <Locust x={460} y={1300} s={1.0} t={t} hl={hl} mouth={io(t, 3.2, 3.6)} />
        <path d="M-600 1420 L 1700 1420 L 1700 2600 L -600 2600 Z" fill="#0C0605" />
      </Cam>
    </g>);
  } },
  // 2 · 6.5–10.3 · "no es un demonio de película": un rollo antiguo se abre y aparece "Apocalipsis 9" quemándose en dorado.
  { at: 6.5, draw: (lt, t) => {
    const roll = io(t, 6.6, 8.2);
    return (<g>
      <rect width={1080} height={1920} fill="#0C0806" />
      <Cam t={t} k={[[6.5, 540, 960, 1.3], [10.3, 540, 960, 1.0]]}>
        <circle cx={540} cy={960} r={600} fill="url(#cFire)" opacity={0.3} />
        <rect x={540 - roll * 380} y={760} width={roll * 760} height={400} fill="#D8C49A" />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={540 - roll * 330} y={810 + i * 42} width={roll * (520 + rnd(i) * 120)} height={10} fill="#5A3A1A" opacity={0.5} />)}
        <rect x={520 - roll * 400} y={740} width={40} height={440} rx={20} fill="#3A2210" /><rect x={520 + roll * 400} y={740} width={40} height={440} rx={20} fill="#3A2210" />
        <ellipse cx={540} cy={960} rx={260} ry={120} fill={GOLD} opacity={io(t, 8.6, 9.4) * 0.3} filter="url(#cb16)" />
      </Cam>
    </g>);
  } },
  // 3 · 10.3–17.6 · GENERAL: suena la trompeta (ondas en el cielo); se abre el pozo del abismo; sube humo negro que tapa el sol.
  { at: 10.3, draw: (lt, t) => {
    const open = io(t, 12.4, 13.8), smoke = io(t, 14.4, 16.8);
    return (<g>
      <Sky id="l3" stops={[[0, "#3A4A5A"], [60, "#8A6A4A"], [100, "#1A0C08"]]} />
      <Cam t={t} k={[[10.3, 540, 700, 0.9], [12.4, 540, 1200, 0.85], [17.6, 540, 900, 0.75]]}>
        <circle cx={760} cy={400} r={150} fill="#FFF2D0" opacity={1 - smoke * 0.9} /><circle cx={760} cy={400} r={500} fill="url(#cLight)" opacity={0.6 * (1 - smoke)} />
        {t < 12.4 && [0, 1, 2].map((k) => <circle key={k} cx={540} cy={300} r={80 + ((t * 1.5 + k / 3) % 1) * 700} stroke="#FFE8B0" strokeWidth={8} fill="none" opacity={(1 - ((t * 1.5 + k / 3) % 1)) * io(t, 10.8, 11.2)} />)}
        <path d="M-600 1450 L 1700 1450 L 1700 2600 L -600 2600 Z" fill="#140C08" />
        <Pit x={540} y={1450} open={open} t={t} />
        {Array.from({ length: 22 }, (_, i) => { const life = (t * 0.25 + i / 22) % 1; return <ellipse key={i} cx={540 + Math.sin(i + t) * 120 * life + (rnd(i) - 0.5) * 300 * life} cy={1420 - life * 1500 * smoke} rx={80 + life * 340} ry={60 + life * 200} fill="#0A0806" opacity={smoke * (1 - life * 0.4) * 0.85} filter="url(#cb16)" />; })}
        <rect x={-600} y={-600} width={2300} height={3200} fill="#000" opacity={smoke * 0.45} />
      </Cam>
    </g>);
  } },
  // 4 · 17.6–24.7 · del humo salen langostas (enjambre); "como caballos preparados para la guerra"; "coronas de oro" → brillan las coronas del enjambre.
  { at: 17.6, draw: (lt, t) => {
    const out = io3(t, 17.8, 19.6), crowns = io(t, 23.0, 23.6);
    return (<g>
      <Sky id="l4" stops={[[0, "#0A0806"], [60, "#2A1408"], [100, "#050302"]]} />
      <Cam t={t} k={[[17.6, 540, 1200, 0.8], [20.0, 540, 1000, 0.55], [22.8, 600, 900, 0.9], [24.7, 600, 900, 1.0]]}>
        <Smoke x={540} y={1500} t={t} c="#1A1410" o={0.7} />
        {Array.from({ length: 9 }, (_, i) => <Locust key={i} x={-200 + (i % 3) * 600 + rnd(i) * 200} y={1500 - out * (500 + Math.floor(i / 3) * 380)} s={0.32 + rnd(i + 2) * 0.12} t={t + i} hl={crowns > 0.5 ? 1 : 0} flip={i % 2 === 0} />)}
        <Locust x={420} y={1650} s={0.85} t={t} hl={crowns > 0.5 ? 1 : 0} o={io(t, 20.0, 20.8)} />
      </Cam>
    </g>);
  } },
  // 5 · 24.7–31.2 · PRIMER PLANO: cara de hombre (25.9), cabello de mujer (27.0), dientes de león (29.1): la cámara recorre la cabeza.
  { at: 24.7, draw: (lt, t) => {
    const hl = t > 28.8 ? 4 : t > 26.7 ? 3 : 2;
    return (<g>
      <rect width={1080} height={1920} fill="#100806" />
      <Cam t={t} k={[[24.7, 840, 700, 1.4], [26.6, 840, 680, 1.9], [28.6, 820, 860, 1.6], [31.2, 840, 760, 2.3]]}>
        <circle cx={840} cy={700} r={500} fill="url(#cFire)" opacity={0.4} />
        <Locust x={460} y={1300} s={1.0} t={t} hl={hl} mouth={io(t, 29.0, 29.6)} />
      </Cam>
      <rect width={1080} height={1920} fill="#FFF" opacity={flashAt(t, 30.3, 0.25) * 0.4} />
    </g>);
  } },
  // 6 · 31.2–40.4 · corazas de hierro (destello metálico) → GENERAL: el enjambre vuela como carros a la batalla (barrido de cámara) → DETALLE el aguijón.
  { at: 31.2, draw: (lt, t) => {
    const swarm = t > 33.0 && t < 37.0, sting = t >= 37.0;
    return (<g>
      <Sky id="l6" stops={[[0, "#1A0A06"], [55, "#5A1E0C"], [100, "#0A0403"]]} />
      {!swarm && !sting ? <Cam t={t} k={[[31.2, 440, 1080, 1.5], [33.0, 440, 1100, 1.7]]}>
        <Locust x={460} y={1300} s={1.0} t={t} hl={5} />
        <rect x={-600} y={-600} width={2300} height={3200} fill="#E8F0FF" opacity={flashAt(t, 32.3, 0.35) * 0.3} />
      </Cam> : swarm ? <Cam t={t} k={[[33.0, 900, 1000, 0.6], [37.0, 200, 1000, 0.7]]}>
        <Clouds t={t} warm o={0.4} />
        {Array.from({ length: 16 }, (_, i) => <Locust key={i} x={-300 + (i % 8) * 260 + Math.sin(t * 3 + i) * 30 - (t - 33) * 200} y={700 + Math.floor(i / 8) * 500 + rnd(i) * 200} s={0.28 + rnd(i + 1) * 0.1} t={t + i} hl={6} flip />)}
        <Dust t={t} n={60} c="#C8A880" cx={540} cy={1000} r={900} />
      </Cam> : <Cam t={t} k={[[37.0, 300, 900, 1.2], [38.6, 100, 780, 2.2], [40.4, 120, 760, 2.4]]}>
        <Locust x={460} y={1300} s={1.0} t={t} hl={7} />
      </Cam>}
    </g>);
  } },
  // 7 · 40.4–44.6 · "tienen un rey": sobre el abismo se levanta una sombra coronada enorme, alas negras; "Abadón, el destructor".
  { at: 40.4, draw: (lt, t) => {
    const rise = io3(t, 40.6, 42.6);
    return (<g>
      <Sky id="l7" stops={[[0, "#050202"], [60, "#2A0806"], [100, "#000"]]} />
      <Cam t={t} k={[[40.4, 540, 1300, 0.9], [44.6, 540, 900, 0.85]]}>
        <circle cx={540} cy={1500} r={700} fill="url(#cFire)" opacity={0.6} />
        <g transform={`translate(540 ${1700 - rise * 700})`}>
          <path d="M-60 -500 L -540 -900 Q -420 -500 -120 -260 Z" fill="#0A0404" stroke={ABYSS} strokeWidth={4} />
          <path d="M60 -500 L 540 -900 Q 420 -500 120 -260 Z" fill="#0A0404" stroke={ABYSS} strokeWidth={4} />
          <path d="M-140 -520 L 140 -520 L 220 400 L -220 400 Z" fill="#0A0404" />
          <circle cx={0} cy={-600} r={100} fill="#0A0404" />
          <path d="M-90 -690 L -90 -760 L -45 -720 L 0 -780 L 45 -720 L 90 -760 L 90 -690 Z" fill={GOLD} />
          <circle cx={-34} cy={-610} r={12} fill={ABYSS} /><circle cx={34} cy={-610} r={12} fill={ABYSS} />
        </g>
        <Embers t={t} n={40} c={ABYSS} />
      </Cam>
    </g>);
  } },
  // 8 · 44.6–54.8 · "pero hay una orden": el enjambre pasa sobre un campo verde intacto (no toca la hierba ni los árboles); un hombre de pie con el sello de oro en la frente: las langostas se desvían.
  { at: 44.6, draw: (lt, t) => {
    const pass = io(t, 47.4, 51.0), seal = io(t, 52.6, 53.6);
    return (<g>
      <Sky id="l8" stops={[[0, "#2A2A30"], [60, "#6A6A50"], [100, "#1A1A10"]]} />
      <Cam t={t} k={[[44.6, 540, 900, 0.8], [47.4, 540, 1100, 0.75], [51.4, 540, 1200, 1.1], [54.8, 540, 1100, 1.35]]}>
        <path d="M-600 1400 L 1700 1400 L 1700 2600 L -600 2600 Z" fill="#2A4A1E" />
        {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${-500 + i * 38} 1400 l 6 -40 l 6 40`} fill="#4A7A2A" />)}
        {[-300, 120, 900, 1300].map((x, i) => <g key={i}><rect x={x - 14} y={1150} width={28} height={250} fill="#3A2414" /><circle cx={x} cy={1120} r={110} fill="#2E6A22" /></g>)}
        {Array.from({ length: 10 }, (_, i) => { const ang = (i / 10) * Math.PI * 2; const r = 260 + Math.sin(t * 2 + i) * 30; return <Locust key={i} x={540 + Math.cos(ang + t) * r * 2.2 - 300 + pass * 0} y={900 + Math.sin(ang + t) * r * 0.6} s={0.18} t={t + i} flip={Math.cos(ang + t) < 0} />; })}
        <Person x={540} y={1400} s={1.0} p={{ ...POSE.stand, hd: -10 }} rim={GOLD} side={1} hood={false} />
        <Seal x={548} y={1100} r={22} c={GOLD} glyph="cross" o={seal} />
        <circle cx={540} cy={1100} r={300} fill={GOLD} opacity={seal * 0.12} filter="url(#cb40)" />
      </Cam>
    </g>);
  } },
  // 9 · 54.8–fin · PRIMER PLANO de ti con el sello de luz en la frente; la sombra del enjambre pasa y no te toca. Empalma con la criatura del inicio.
  { at: 54.8, draw: (lt, t) => {
    const seal = io(t, 63.2, 63.9);
    return (<g>
      <Sky id="l9" stops={[[0, "#1A0A06"], [60, "#3A1A0C"], [100, "#050302"]]} />
      <Cam t={t} k={[[54.8, 540, 1050, 0.9], [60.0, 540, 1000, 1.05], [64.8, 540, 960, 1.15]]}>
        {Array.from({ length: 8 }, (_, i) => <Locust key={i} x={((i * 300 + (t - 54.8) * 260) % 1800) - 400} y={500 + (i % 3) * 220} s={0.22} t={t + i} />)}
        <ellipse cx={540} cy={1200} rx={420} ry={320} fill={GOLD} opacity={0.1 + seal * 0.25} filter="url(#cb40)" />
        <Bust x={540} y={1250} s={1.6} front hood rim={GOLD} side={1} fill="#07060A" />
        <Seal x={540} y={930} r={30} c={GOLD} glyph="cross" o={0.3 + seal * 0.7} />
      </Cam>
    </g>);
  } },
];

export const { C: ZKLangostas, total: ZK44_TOTAL } = makeFilm({
  worlds, W, voice: "zk44/voz.mp3", songVol: 0,
  keys: ["hombre", "leon", "escorpion", "demonio", "apocalipsis", "trompeta", "abismo", "negro", "sol", "langostas", "guerra", "oro", "mujer", "hierro", "batalla", "aguijon", "rey", "abadon", "destructor", "orden", "sello", "dios", "frente", "suyos", "tienes"],
});
