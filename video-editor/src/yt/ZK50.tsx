import React from "react";
import d from "../../public/zk50/voz.json";
import { makeFilm, World, Cam, Person, POSE, Bust, Sea, Ship, Embers, io, io3, rnd, flashAt, Lightning } from "./ZKC";
import { Hand, Shock } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Soft } from "./CineFX";
import { Serpent } from "./ZK41";

// ZK50 · ¿Quién puede vencer al Leviatán? (Job 41; Is 27:1; Sal 104:26). Repite al ganador (842k) con versión nueva.
// Método viral: pregunta completa en el cuadro 1 + el ser reconocible al instante; respuesta al final; frase citable; CTA.
// Paleta: mar verde-azul profundo + fuego naranja; oro/blanco para la espada del Señor.
const raw = d as { w: string; s: number; e: number }[];
const W: { w: string; s: number; e: number }[] = [];
for (let i = 0; i < raw.length; i++) {
  const x = raw[i], n = raw[i + 1];
  if (x.w === "es" && n && n.w === "tornuda,") { W.push({ w: "estornuda,", s: x.s, e: n.e }); i++; continue; }
  W.push({ ...x, w: x.w === "Job." && raw[i - 1]?.w === "a" ? "Job:" : x.w });
}
const SEA1 = "#0E2A34", SEA2 = "#020A0E", TEAL = "#7FD0C8", FIRE = "#FF8A2A", GOLD = "#FFE2A0", HOT = "#FFF4DC";

const Storm: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <CineSky t={t} top="#03080C" mid="#0E2230" low="#1E3A44" c1={[0.16, 0.26, 0.3]} c2={[0.32, 0.46, 0.5]} seed={seed} speed={30} />;
const Ember: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <CineSky t={t} top="#0A0404" mid="#2A0E06" low="#4A1A08" c1={[0.3, 0.14, 0.06]} c2={[0.6, 0.3, 0.12]} seed={seed} speed={20} />;
// escudos (escamas) en filas apretadas
const Scales: React.FC<{ t: number; tight?: number; rim?: string }> = ({ t, tight = 1, rim = TEAL }) => (
  <g>{Array.from({ length: 14 }, (_, r) => Array.from({ length: 9 }, (_, c) => {
    const x = -60 + c * 150 + (r % 2) * 75, y = -100 + r * (150 - 40 * tight);
    return <g key={`${r}-${c}`} transform={`translate(${x} ${y})`}>
      <path d="M-80 0 Q 0 -110 80 0 Q 0 60 -80 0 Z" fill="#0C2028" stroke={rim} strokeWidth={4} />
      <path d="M-60 -6 Q 0 -80 60 -6" stroke={HOT} strokeWidth={2} opacity={0.18 + 0.12 * Math.sin(t * 2 + r + c)} fill="none" />
    </g>; }))}</g>
);
const Scroll: React.FC<{ x: number; y: number; s?: number; open?: number; glow?: string }> = ({ x, y, s = 1, open = 1, glow = GOLD }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Soft cx={0} cy={0} rx={520} ry={420} c={glow} o={0.35} />
    <rect x={-300 * open} y={-220} width={600 * open} height={440} fill="#E8D8B0" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-250 * open} ${-160 + i * 40} L ${(150 + (i % 3) * 40) * open} ${-160 + i * 40}`} stroke="#5A4020" strokeWidth={7} opacity={0.55} />)}
    {[-1, 1].map((sd) => <rect key={sd} x={sd * 300 * open - 30} y={-250} width={60} height={500} rx={28} fill="#8A5A2A" stroke="#3A2010" strokeWidth={4} />)}
  </g>
);
const GreatSword: React.FC<{ x: number; y: number; s?: number; rot?: number; o?: number }> = ({ x, y, s = 1, rot = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
    <Soft cx={0} cy={-500} rx={260} ry={900} c={HOT} o={0.45} />
    <path d="M-50 0 L -50 -1200 L 0 -1340 L 50 -1200 L 50 0 Z" fill="#F4F8FF" />
    <path d="M0 0 L 0 -1300" stroke="#FFFFFF" strokeWidth={10} />
    <rect x={-200} y={-10} width={400} height={50} rx={20} fill={GOLD} />
    <rect x={-28} y={40} width={56} height={260} fill="#8A6A30" /><circle cx={0} cy={320} r={44} fill={GOLD} />
  </g>
);

const worlds: World[] = [
  // 1 · 0–4.4 · GANCHO: relámpago; la cabeza del Leviatán surge de la tormenta y abre el ojo en "vencer".
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 600, 900, 1.15], [4.4, 560, 950, 0.95]]}>
      <Storm t={t} seed={91} />
      <Sea y={1250} t={t} c1={SEA1} c2={SEA2} rough={2} line="#8AB8C8" />
      <Serpent x={380} y={1650} s={1.25} t={t} rise={0.8 + 0.2 * io3(t, 0, 1.6)} eye={1} jaw={io(t, 3.0, 3.6) * 0.6} />
      <Haze t={t} y={1300} c="#5A8A9A" o={0.5} />
    </Cam>
    <Lightning x={760} on={flashAt(t, 0.1, 0.5)} seed={7} />
  </g>) },
  // 2 · 4.4–6.3 · "Se llama Leviatán": plano general, el cuerpo inmenso arquea sobre el mar, un barco diminuto.
  { at: 4.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[4.4, 540, 1100, 0.55], [6.3, 540, 1050, 0.62]]}>
      <Storm t={t} seed={92} />
      <Sea y={1350} t={t} c1={SEA1} c2={SEA2} rough={1.8} line="#8AB8C8" />
      <Serpent x={200} y={1800} s={1.6} t={t} rise={1} eye={1} />
      <Ship x={880} y={1380} s={0.35} t={t} rock={0.5} />
    </Cam>
  </g>) },
  // 3 · 6.3–9.0 · "Dios mismo lo describe en Job": luz que baja entre las nubes sobre un hombre sentado en ceniza.
  { at: 6.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[6.3, 540, 1250, 0.8], [9.0, 540, 1200, 0.9]]}>
      <CineSky t={t} top="#0A0A14" mid="#2A2A3A" low="#5A4A3A" c1={[0.3, 0.3, 0.35]} c2={[0.6, 0.55, 0.5]} seed={93} />
      <GodRays x={540} y={-200} t={t} dir={Math.PI / 2} spread={0.6} n={9} c={HOT} />
      <path d="M-900 1600 Q 540 1540 1980 1600 L 1980 2800 L -900 2800 Z" fill="#14100C" />
      <Person x={540} y={1610} s={1.1} p={POSE.kneel} rim={GOLD} robe hood />
      <Motes t={t} c="#C8B8A0" n={40} rise={-20} />
    </Cam>
  </g>) },
  // 4 · 9.0–11.1 · "su espalda cubierta de escudos": MACRO de las escamas, la cámara recorre la espalda.
  { at: 9.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[9.0, 400, 700, 1.0, -8], [11.1, 700, 900, 1.15, -4]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020A0E" />
      <Scales t={t} tight={0.6} />
      <Soft cx={700} cy={600} rx={700} ry={500} c={TEAL} o={0.18} />
    </Cam>
  </g>) },
  // 5 · 11.1–14.2 · "tan pegados que ni el aire pasa": las escamas se cierran del todo; una hoja de viento choca y se deshace.
  { at: 11.1, draw: (lt, t) => { const c = io3(t, 11.3, 12.6), wind = io(t, 12.4, 13.4); return (<g>
    <Cam t={t} k={[[11.1, 540, 960, 1.3], [14.2, 540, 960, 1.6]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020A0E" />
      <Scales t={t} tight={0.6 + 0.4 * c} />
      {Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${-300 + wind * 700} ${700 + i * 40} q 120 -20 240 0`} stroke="#DDEFF0" strokeWidth={3} opacity={0.5 * (1 - io(t, 13.2, 13.9))} />)}
    </Cam>
  </g>); } },
  // 6 · 14.2–16.4 · "cuando estornuda, sale luz": la cabeza estornuda y una luz blanca ilumina el mar de noche.
  { at: 14.2, draw: (lt, t) => { const b = flashAt(t, 15.2, 0.6); return (<g>
    <Cam t={t} k={[[14.2, 620, 900, 1.0], [16.4, 600, 900, 1.1]]}>
      <Storm t={t} seed={94} />
      <Sea y={1400} t={t} c1={SEA1} c2={SEA2} rough={1.2} line="#8AB8C8" />
      <Serpent x={300} y={1750} s={1.3} t={t} rise={1} eye={1} jaw={io(t, 15.0, 15.2) * 0.4} />
      <Soft cx={860} cy={720} rx={900} ry={700} c={HOT} o={b * 0.9} />
    </Cam>
  </g>); } },
  // 7 · 16.4–18.6 · "de su boca salen antorchas de fuego": PRIMER PLANO, abre la boca y escupe llamas.
  { at: 16.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[16.4, 760, 820, 1.4], [18.6, 820, 800, 1.6]]}>
      <Ember t={t} seed={95} />
      <Embers t={t} n={60} c={FIRE} />
      <Serpent x={360} y={1500} s={1.25} t={t} rise={1} eye={1} jaw={io(t, 16.6, 17.2)} fire={io(t, 17.1, 17.6)} />
    </Cam>
  </g>) },
  // 8 · 18.6–20.4 · "de su nariz, humo": perfil, humo espeso que cubre la luna.
  { at: 18.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[18.6, 760, 860, 1.3], [20.4, 700, 900, 1.15]]}>
      <Storm t={t} seed={96} />
      <circle cx={900} cy={380} r={110} fill="#EAF0F0" /><Soft cx={900} cy={380} rx={420} ry={420} c="#BFE0E0" o={0.4} />
      <Serpent x={360} y={1500} s={1.25} t={t} rise={1} eye={1} smoke={io(t, 18.8, 19.6)} />
      <Haze t={t} y={600} c="#8A8A8A" o={0.5 * io(t, 19.2, 20.2)} h={400} />
    </Cam>
  </g>) },
  // 9 · 20.4–22.4 · "la espada que lo alcanza no sirve": un guerrero clava la espada; chispas, la hoja se parte.
  { at: 20.4, draw: (lt, t) => { const hit = io3(t, 20.6, 21.0), brk = io(t, 21.5, 21.8); return (<g>
    <Cam t={t} k={[[20.4, 540, 960, 1.3], [22.4, 540, 960, 1.45]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020A0E" />
      <g transform="translate(0 400)"><Scales t={t} tight={1} /></g>
      <g transform={`translate(${200 + hit * 260} ${400 + hit * 300}) rotate(${45 + brk * 30})`}>
        <path d="M0 0 L 0 -520" stroke="#D8DCE8" strokeWidth={26} strokeLinecap="round" />
        <path d="M-70 0 L 70 0" stroke="#8A6A30" strokeWidth={22} /><path d="M0 0 L 0 160" stroke="#3A2A1A" strokeWidth={30} />
      </g>
      {brk > 0 && <path d={`M${480 + brk * 120} ${880 - brk * 200} L ${540 + brk * 260} ${760 - brk * 320}`} stroke="#D8DCE8" strokeWidth={26} strokeLinecap="round" />}
      <Shock x={500} y={900} p={io3(t, 21.4, 22.2)} c="#FFE0A0" r={600} flat={0.6} />
    </Cam>
    <rect width={1080} height={1920} fill="#FFF4DC" opacity={flashAt(t, 21.5, 0.25) * 0.7} />
  </g>); } },
  // 10 · 22.4–24.2 · "la lanza tampoco": una lanza rebota y gira en el aire.
  { at: 22.4, draw: (lt, t) => { const p = io(t, 22.5, 23.4); return (<g>
    <Cam t={t} k={[[22.4, 540, 1000, 1.0], [24.2, 540, 1000, 1.1, 4]]}>
      <Storm t={t} seed={97} />
      <Serpent x={-100} y={1900} s={1.6} t={t} rise={1} eye={1} />
      <g transform={`translate(${900 - p * 400} ${600 + Math.sin(p * Math.PI) * -300}) rotate(${-30 + p * 400})`}><path d="M-300 0 L 300 0" stroke="#5A4A38" strokeWidth={14} /><path d="M300 -18 L 360 0 L 300 18 Z" fill="#D8DCE8" /></g>
    </Cam>
  </g>); } },
  // 11 · 24.2–26.8 · "el hierro, para él, es como paja": una barra de hierro se dobla como una paja.
  { at: 24.2, draw: (lt, t) => { const b = io(t, 25.2, 26.2); return (<g>
    <Cam t={t} k={[[24.2, 540, 960, 1.3], [26.8, 540, 960, 1.5]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0806" />
      <Soft cx={540} cy={900} rx={700} ry={500} c={FIRE} o={0.25} />
      <path d={`M140 960 Q 540 ${960 + b * 520} 940 960`} stroke="#7A7E88" strokeWidth={60} fill="none" strokeLinecap="round" />
      <path d={`M140 940 Q 540 ${940 + b * 520} 940 940`} stroke="#C8CCD8" strokeWidth={8} fill="none" opacity={0.6} />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${200 + rnd(i) * 680} ${1300 + rnd(i + 1) * 300} l ${20 + rnd(i + 2) * 40} -6`} stroke="#C8A060" strokeWidth={4} opacity={b * 0.8} />)}
    </Cam>
  </g>); } },
  // 12 · 26.8–28.4 · "Dios le pregunta a Job": CONTRAPICADO, Job alza la vista hacia una tormenta con luz.
  { at: 26.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[26.8, 540, 1000, 1.0], [28.4, 540, 950, 1.1]]}>
      <CineSky t={t} top="#05060E" mid="#1A1A2A" low="#3A3020" c1={[0.25, 0.25, 0.3]} c2={[0.5, 0.45, 0.4]} seed={98} speed={50} />
      <GodRays x={540} y={-100} t={t} dir={Math.PI / 2} spread={1.0} n={10} c={HOT} />
      <Bust x={480} y={1500} s={1.5} rim={GOLD} beard hair eye={1} tilt={-18} />
    </Cam>
  </g>) },
  // 13 · 28.4–30.6 · "¿lo sacarás tú con un anzuelo?": un anzuelo diminuto baja frente al ojo gigante.
  { at: 28.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[28.4, 540, 900, 1.2], [30.6, 560, 900, 1.35]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020A10" />
      <Soft cx={600} cy={1000} rx={420} ry={260} c="#FFB040" o={0.35} />
      <ellipse cx={600} cy={1000} rx={300} ry={150} fill="#FFB040" /><ellipse cx={600} cy={1000} rx={60} ry={140} fill="#140A02" />
      <ellipse cx={600} cy={1000} rx={300} ry={150} fill="none" stroke="#3A2006" strokeWidth={20} />
      <g transform={`translate(380 ${-200 + io(t, 28.5, 29.8) * 780})`}><path d="M0 -900 L 0 0" stroke="#D8DCE8" strokeWidth={3} /><path d="M0 0 Q 0 60 -40 60 Q -70 60 -70 30" stroke="#C8CCD8" strokeWidth={8} fill="none" /></g>
    </Cam>
  </g>) },
  // 14 · 30.6–32.8 · "¿jugarás con él como con un pájaro?": un pajarito vuela frente a la mandíbula abierta.
  { at: 30.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[30.6, 700, 850, 1.2], [32.8, 760, 850, 1.3]]}>
      <Storm t={t} seed={99} />
      <Serpent x={360} y={1500} s={1.25} t={t} rise={1} eye={1} jaw={0.6} />
      <g transform={`translate(${1000 - io(t, 30.7, 32.6) * 260} ${640 + Math.sin(t * 9) * 20})`}><path d={`M-40 0 Q -20 ${-30 - Math.sin(t * 30) * 20} 0 0 Q 20 ${-30 - Math.sin(t * 30) * 20} 40 0`} stroke="#F4F8FF" strokeWidth={6} fill="none" /><circle r={9} fill="#F4F8FF" /></g>
    </Cam>
  </g>) },
  // 15 · 32.8–34.9 · "la respuesta es no": silencio, el ojo se cierra lento.
  { at: 32.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[32.8, 600, 1000, 1.5], [34.9, 600, 1000, 1.7]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#010608" />
      <ellipse cx={600} cy={1000} rx={300} ry={150 * (1 - io(t, 33.6, 34.6)) + 2} fill="#FFB040" />
      <ellipse cx={600} cy={1000} rx={60} ry={140 * (1 - io(t, 33.6, 34.6)) + 2} fill="#140A02" />
    </Cam>
  </g>) },
  // 16 · 34.9–36.9 · "nada en la tierra se le parece": PLANO cenital, la silueta enorme bajo el agua, ballenas pequeñas a su lado.
  { at: 34.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[34.9, 540, 960, 0.6], [36.9, 540, 960, 0.75]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#06303A" />
      <Soft cx={540} cy={960} rx={1500} ry={1100} c="#0E5A66" o={0.6} />
      <path d={`M-600 ${1300 + Math.sin(t) * 40} C -100 900 300 1500 700 1000 S 1500 600 1700 ${900 + Math.sin(t * 1.2) * 40}`} stroke="#021A20" strokeWidth={260} fill="none" strokeLinecap="round" opacity={0.85} />
      {[[200, 500], [900, 1500], [1100, 400]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={70} ry={26} fill="#021A20" opacity={0.7} />)}
      {Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${rnd(i) * 1080} ${rnd(i + 3) * 1920} q 30 -10 60 0`} stroke="#9ADCE0" strokeWidth={3} opacity={0.2} />)}
    </Cam>
  </g>) },
  // 17 · 36.9–39.6 · "es rey sobre todos los soberbios": CONTRAPICADO, alza la cabeza bajo una corona de relámpagos.
  { at: 36.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[36.9, 540, 1200, 0.75], [39.6, 540, 1050, 0.8]]}>
      <Storm t={t} seed={100} />
      <Sea y={1550} t={t} c1={SEA1} c2={SEA2} rough={2.2} line="#8AB8C8" />
      <Serpent x={200} y={1950} s={1.7} t={t} rise={1} eye={1} jaw={0.3} />
    </Cam>
    <Lightning x={300} on={flashAt(t, 37.6, 0.4)} seed={3} /><Lightning x={820} on={flashAt(t, 38.2, 0.4)} seed={8} />
  </g>) },
  // 18 · 39.6–42.3 · "pero hay un versículo que casi nadie lee": silencio; un rollo cerrado en la oscuridad, una sola luz.
  { at: 39.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[39.6, 540, 1000, 0.9], [42.3, 540, 980, 1.2]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#050403" />
      <Soft cx={540} cy={700} rx={500} ry={700} c={GOLD} o={0.3} />
      <Scroll x={540} y={1100} s={0.9} open={0.12} />
      <Motes t={t} c={GOLD} n={30} rise={20} />
    </Cam>
  </g>) },
  // 19 · 42.3–44.2 · "Isaías 27": el rollo se abre de golpe y brilla.
  { at: 42.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[42.3, 540, 1050, 1.1], [44.2, 540, 1020, 1.25]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0806" />
      <GodRays x={540} y={1050} t={t} dir={-Math.PI / 2} spread={2.6} n={14} c={GOLD} o={io(t, 42.4, 43.0)} />
      <Scroll x={540} y={1050} s={1.1} open={0.12 + 0.88 * io3(t, 42.4, 43.0)} />
    </Cam>
  </g>) },
  // 20 · 44.2–47.6 · "el Señor castigará con su espada dura, grande y fuerte": una espada de luz desciende entre las nubes.
  { at: 44.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[44.2, 540, 700, 0.55], [47.6, 540, 900, 0.65]]}>
      <CineSky t={t} top="#1A1408" mid="#4A3A1A" low="#14202A" c1={[0.45, 0.35, 0.18]} c2={[0.85, 0.7, 0.4]} seed={101} speed={60} />
      <GodRays x={540} y={-600} t={t} dir={Math.PI / 2} spread={1.2} n={14} c={HOT} />
      <GreatSword x={540} y={-900 + io3(t, 44.4, 46.8) * 1300} s={1.1} />
    </Cam>
  </g>) },
  // 21 · 47.6–49.9 · "a Leviatán": la espada apunta al mar, el Leviatán alza la cabeza y ruge.
  { at: 47.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[47.6, 540, 1100, 0.55], [49.9, 540, 1050, 0.62]]}>
      <Storm t={t} seed={102} />
      <GreatSword x={760} y={200} s={0.8} rot={15} />
      <Sea y={1450} t={t} c1={SEA1} c2={SEA2} rough={2.4} line="#8AB8C8" />
      <Serpent x={100} y={1900} s={1.6} t={t} rise={1} eye={1} jaw={io(t, 48.4, 49.0)} fire={io(t, 48.8, 49.2) * 0.6} />
    </Cam>
  </g>) },
  // 22 · 49.9–53.0 · "y matará al dragón que está en el mar": GOLPE (50.2), la espada cae, onda de luz, el monstruo se hunde.
  { at: 49.9, draw: (lt, t) => { const fall = io3(t, 49.9, 50.3), sink = io(t, 50.6, 52.8); return (<g>
    <Cam t={t} k={[[49.9, 540, 1050, 0.6, -4], [53.0, 540, 1100, 0.68, 2]]}>
      <Storm t={t} seed={103} />
      <Sea y={1450} t={t} c1={SEA1} c2={SEA2} rough={2.4 - sink * 2} line="#8AB8C8" />
      <g transform={`translate(0 ${sink * 900})`}><Serpent x={100} y={1900} s={1.6} t={t} rise={1 - sink * 0.6} eye={1 - sink} /></g>
      <GreatSword x={540} y={-400 + fall * 1700} s={0.9} />
      <Shock x={540} y={1450} p={io3(t, 50.2, 51.4)} c={HOT} r={1600} flat={0.2} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 50.2, 0.5) * 0.85} />
  </g>); } },
  // 23 · 53.0–55.9 · "el monstruo que ningún hombre pudo tocar": mar en calma al amanecer; solo burbujas.
  { at: 53.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[53.0, 540, 1200, 0.7], [55.9, 540, 1150, 0.8]]}>
      <CineSky t={t} top="#1A2A3A" mid="#7A6A5A" low="#E8B880" c1={[0.5, 0.48, 0.5]} c2={[0.95, 0.8, 0.6]} seed={104} />
      <circle cx={540} cy={1190} r={120} fill="#FFE8C0" /><Soft cx={540} cy={1190} rx={700} ry={500} c={GOLD} o={0.5} />
      <Sea y={1250} t={t} c1="#4A5A6A" c2="#0A1418" rough={0.3} line="#FFE0B0" />
      {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={460 + rnd(i) * 160} cy={1300 - ((t * 60 + rnd(i + 2) * 200) % 200)} r={6 + rnd(i) * 8} fill="none" stroke="#FFE0B0" strokeWidth={2} opacity={0.6} />)}
    </Cam>
  </g>) },
  // 24 · 55.9–57.3 · "tiene fecha": un reloj de arena cuyo último grano cae.
  { at: 55.9, draw: (lt, t) => { const s = io(t, 55.9, 57.0); return (<g>
    <Cam t={t} k={[[55.9, 540, 960, 1.3], [57.3, 540, 960, 1.5]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0806" />
      <Soft cx={540} cy={960} rx={500} ry={600} c={GOLD} o={0.3} />
      <path d="M340 560 L 740 560 L 560 960 L 740 1360 L 340 1360 L 520 960 Z" fill="none" stroke="#E8D8B0" strokeWidth={10} />
      <path d={`M${400 + s * 120} ${600 + s * 300} L ${680 - s * 120} ${600 + s * 300} L 540 940 Z`} fill="#E8C070" opacity={1 - s} />
      <path d={`M380 1340 L 700 1340 L 540 ${1340 - 240 * (0.3 + 0.7 * s)} Z`} fill="#E8C070" />
      <path d="M540 940 L 540 1320" stroke="#E8C070" strokeWidth={4} opacity={1 - io(t, 56.8, 57.1)} />
      <rect x={300} y={530} width={480} height={30} fill="#8A5A2A" /><rect x={300} y={1360} width={480} height={30} fill="#8A5A2A" />
    </Cam>
  </g>); } },
  // 25 · 57.3–62.0 · "Salmo 104, una traducción dice algo todavía más fuerte": segundo rollo dorado se abre; mar de luz detrás.
  { at: 57.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[57.3, 540, 1050, 0.9], [62.0, 540, 1000, 1.1]]}>
      <CineSky t={t} top="#0A1020" mid="#2A3A4A" low="#C8A070" c1={[0.3, 0.35, 0.4]} c2={[0.85, 0.75, 0.55]} seed={105} />
      <GodRays x={540} y={-300} t={t} dir={Math.PI / 2} spread={1.0} n={10} c={GOLD} o={0.6} />
      <Scroll x={540} y={1050} s={1.0} open={io3(t, 57.5, 58.6)} glow={HOT} />
      <Motes t={t} c={GOLD} n={40} rise={30} />
    </Cam>
  </g>) },
  // 26 · 62.0–66.1 · "Dios formó a Leviatán para jugar con él": una mano de luz enorme sobre el océano; el Leviatán, diminuto, juega entre sus dedos.
  { at: 62.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[62.0, 540, 900, 0.5], [66.1, 540, 1000, 0.62]]}>
      <CineSky t={t} top="#1A2A3A" mid="#6A7A8A" low="#E8C890" c1={[0.5, 0.52, 0.6]} c2={[0.95, 0.85, 0.65]} seed={106} />
      <Soft cx={540} cy={700} rx={1200} ry={900} c={HOT} o={0.5} />
      <Sea y={1500} t={t} c1="#3A5A6A" c2="#0A1A20" rough={0.8} line="#FFE0B0" />
      <Hand x={540} y={1250} s={2.4} rot={180} curl={0.3} spread={1.3} fill="#FFF4DC" rim={GOLD} />
      <g transform={`translate(${360 + Math.sin(t * 1.5) * 40} ${1560})`}><Serpent x={0} y={0} s={0.42} t={t * 1.5} rise={1} eye={1} c="#020608" rim="#0A3A44" /></g>
    </Cam>
  </g>) },
  // 27 · 66.1–70.7 · "lo que a ti te parece imposible de vencer, para Dios es un juguete": TÚ frente a una ola gigante… que se hace pequeña como un juguete en una mano de luz.
  { at: 66.1, draw: (lt, t) => { const sh = io(t, 68.6, 70.0); return (<g>
    <Cam t={t} k={[[66.1, 540, 1200, 0.85], [70.7, 540, 1150, 0.95]]}>
      <Storm t={t} seed={107} />
      <g transform={`translate(540 1500) scale(${1 - sh * 0.85}) translate(-540 -1500)`}>
        <path d={`M-300 1500 Q 200 ${300 + Math.sin(t * 2) * 40} 900 500 Q 1200 600 1400 1500 Z`} fill="#0E3A44" stroke={TEAL} strokeWidth={8} />
        <path d="M900 500 Q 1000 560 1060 700" stroke="#EAF6F6" strokeWidth={18} fill="none" />
      </g>
      <Soft cx={540} cy={1400} rx={600 * sh} ry={400 * sh} c={HOT} o={0.6 * sh} />
      <path d="M-900 1700 Q 540 1650 1980 1700 L 1980 2800 L -900 2800 Z" fill="#06080A" />
      <Person x={540} y={1720} s={0.9} p={POSE.stand} rim={sh > 0.5 ? GOLD : TEAL} />
    </Cam>
  </g>); } },
  // 28 · 70.7–fin · "Guárdalo para el día en que tu problema parezca más grande que tú": vuelve al Leviatán bajo el relámpago (eco del cuadro 1) y cae a negro.
  { at: 70.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[70.7, 560, 950, 0.9], [74.8, 600, 900, 1.15]]}>
      <Storm t={t} seed={91} />
      <Sea y={1250} t={t} c1={SEA1} c2={SEA2} rough={2} line="#8AB8C8" />
      <Serpent x={380} y={1650} s={1.25} t={t} rise={1} eye={1} />
      <GodRays x={540} y={-400} t={t} dir={Math.PI / 2} spread={0.8} n={8} c={HOT} o={0.4} />
    </Cam>
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 74.3, 74.8)} />
  </g>) },
];

export const { C: ZKLeviatan2, total: ZK50_TOTAL } = makeFilm({
  worlds, W, voice: "zk50/voz.mp3", songVol: 0, cine: true, hits: [0.1, 21.5, 50.2],
  keys: ["vencer", "biblia", "leviatan", "dios", "job", "escudos", "aire", "estornuda", "luz", "boca", "fuego", "nariz", "humo", "espada", "lanza", "hierro", "paja", "anzuelo", "pajaro", "no", "tierra", "rey", "soberbios", "versiculo", "isaias", "senor", "dragon", "mar", "monstruo", "fecha", "salmo", "jugar", "imposible", "juguete", "problema"],
});
