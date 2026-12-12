import React from "react";
import d from "../../public/zk41/voz.json";
import { makeFilm, World, Cam, Person, POSE, mix, Bust, Clouds, Moon, Stars, Dust, Beam, Sea, Ship, Rain, Embers, Smoke, City, io, io3, rnd, flashAt, Lightning } from "./ZKC";
import { Sky, Warrior } from "./ZKC2";

// ZK41 · Leviatán (11 dic.). Sin música. Paleta: mar verde-azul oscuro + fuego naranja de su boca; oro en el Salmo 104.
// Primer cuadro claro: la cabeza del Leviatán saliendo del mar bajo un relámpago.
const W = d as { w: string; s: number; e: number }[];
const SEA1 = "#0E2A34", SEA2 = "#020A0E", TEAL = "#7FD0C8", FIRE = "#FF8A2A", GOLD = "#FFE2A0";

// serpiente marina: cuerpo ondulado con escamas, cabeza con mandíbula y ojo
export const Serpent: React.FC<{ x: number; y: number; s?: number; t: number; rise?: number; jaw?: number; eye?: number; fire?: number; smoke?: number; c?: string; rim?: string; flip?: boolean }> = ({ x, y, s = 1, t, rise = 1, jaw = 0, eye = 1, fire = 0, smoke = 0, c = "#0A1A1E", rim = TEAL, flip }) => {
  const pts = Array.from({ length: 40 }, (_, i) => { const u = i / 39; return [-700 + u * 820, 200 - Math.pow(u, 1.6) * 720 * rise + Math.sin(u * 7 - t * 2) * 60 * (1 - u)]; });
  const path = "M" + pts.map((p) => p.join(" ")).join(" L ");
  const [hx, hy] = pts[39];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={path} stroke={rim} strokeWidth={150} fill="none" strokeLinecap="round" opacity={0.5} />
      <path d={path} stroke={c} strokeWidth={140} fill="none" strokeLinecap="round" />
      {pts.filter((_, i) => i % 2 === 0 && i < 38).map(([px, py], i) => <path key={i} d={`M${px - 24} ${py - 30} q 24 -26 48 0`} stroke={rim} strokeWidth={4} fill="none" opacity={0.45} />)}
      {/* aletas dorsales */}
      {pts.filter((_, i) => i % 5 === 2 && i < 36).map(([px, py], i) => <path key={`f${i}`} d={`M${px - 30} ${py - 60} L ${px} ${py - 150} L ${px + 30} ${py - 60} Z`} fill={c} stroke={rim} strokeWidth={3} />)}
      <g transform={`translate(${hx} ${hy}) rotate(-20)`}>
        <path d="M-90 -40 Q 40 -140 260 -60 L 270 -20 Q 120 -10 -90 30 Z" fill={c} stroke={rim} strokeWidth={5} />
        <g transform={`rotate(${jaw * 28} -60 20)`}><path d="M-90 20 Q 60 40 250 10 L 240 50 Q 80 90 -80 70 Z" fill={c} stroke={rim} strokeWidth={5} />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-20 + i * 30} 16 l 10 -26 l 10 26 Z`} fill="#E8E0D0" opacity={jaw > 0.1 ? 1 : 0} />)}</g>
        <ellipse cx={60} cy={-70} rx={26} ry={14 * eye + 1} fill="#FFB040" /><ellipse cx={60} cy={-70} rx={6} ry={12 * eye + 1} fill="#140A02" />
        <circle cx={60} cy={-70} r={70} fill="#FFB040" opacity={0.2 * eye} filter="url(#cb16)" />
        {fire > 0 && <g opacity={fire}>{Array.from({ length: 10 }, (_, i) => { const l = 200 + i * 60 + Math.sin(t * 20 + i) * 30; return <ellipse key={i} cx={250 + l * 0.5} cy={15 + Math.sin(i) * 25} rx={l * 0.45} ry={50 + i * 6} fill={i % 2 ? FIRE : "#FFD070"} opacity={0.35} filter="url(#cb8)" />; })}</g>}
        {smoke > 0 && <Smoke x={250} y={-60} t={t} dir={1} c="#B8B0A8" o={smoke * 0.8} />}
      </g>
    </g>
  );
};

const worlds: World[] = [
  // 1 · 0–4.9 · PRIMER PLANO luminoso: un relámpago ilumina la cabeza del Leviatán saliendo de la tormenta; abre el ojo en "vencer".
  { at: 0, draw: (lt, t) => (
    <g>
      <Sky id="l1" stops={[[0, "#1A2A3A"], [50, "#3A5A6A"], [100, "#05090C"]]} />
      <Cam t={t} k={[[0, 600, 980, 1.0], [4.9, 620, 900, 1.2]]}>
        <Clouds t={t} o={0.55} />
        <Lightning x={300} on={Math.max(flashAt(t, 0.05, 0.5), flashAt(t, 3.6, 0.4))} seed={4} />
        <Serpent x={480} y={1500} s={1.25} t={t} rise={0.7 + 0.3 * io3(t, 0, 2.4)} eye={io(t, 3.4, 3.9)} jaw={io(t, 3.8, 4.4) * 0.6} />
        <Sea y={1450} t={t} c1={SEA1} c2={SEA2} rough={2} line="#8AB8C8" />
        <Rain t={t} n={140} o={0.8} />
      </Cam>
    </g>) },
  // 2 · 4.9–9.5 · "no es un ejército" → filas de soldados que se apagan; "no es un rey" → una corona cae; "una criatura del mar" → el mar se abre.
  { at: 4.9, draw: (lt, t) => {
    const army = t < 6.3, king = t >= 6.3 && t < 7.6;
    return (<g>
      <Sky id="l2" stops={[[0, "#0A0E14"], [60, "#1A2430"], [100, "#05070A"]]} />
      {army ? <Cam t={t} k={[[4.9, 540, 1150, 0.9], [6.3, 540, 1150, 1.0]]}>
        <path d="M-400 1450 L 1500 1450 L 1500 2600 L -400 2600 Z" fill="#06080A" />
        {Array.from({ length: 16 }, (_, i) => <Person key={i} x={80 + (i % 8) * 130} y={1350 + Math.floor(i / 8) * 120} s={0.55} p={POSE.stand} rim="#8AA8C0" side={1} hood={false} op={1 - io(t, 5.6 + (i % 8) * 0.04, 6.1)} />)}
      </Cam> : king ? <Cam t={t} k={[[6.3, 540, 1000, 1.2], [7.6, 540, 1100, 1.3]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#120C06" />
        <circle cx={540} cy={800} r={500} fill="url(#cFire)" opacity={0.3} />
        <g transform={`translate(540 ${800 + io(t, 6.6, 7.4) * 700}) rotate(${io(t, 6.6, 7.4) * 40})`}><path d="M-160 0 L -160 -120 L -90 -60 L 0 -150 L 90 -60 L 160 -120 L 160 0 Z" fill="#E8B850" stroke="#FFE8A0" strokeWidth={6} /></g>
      </Cam> : <Cam t={t} k={[[7.6, 540, 1100, 0.85], [9.5, 540, 1050, 1.0]]}>
        <Clouds t={t} o={0.4} />
        <Sea y={1150 + io(t, 7.7, 8.8) * 120} t={t} c1={SEA1} c2={SEA2} rough={1.6} line="#8AB8C8" />
        <Serpent x={300} y={1700} s={0.9} t={t} rise={io3(t, 8.3, 9.4)} eye={1} />
      </Cam>}
    </g>);
  } },
  // 3 · 9.5–17.6 · Job 41: PRIMER PLANO de la cabeza: abre la boca y salen llamas en "llamas"; humo de la nariz en "humo"; la cámara retrocede.
  { at: 9.5, draw: (lt, t) => (
    <g>
      <Sky id="l3" stops={[[0, "#14080A"], [55, "#3A1A10"], [100, "#05030A"]]} />
      <Cam t={t} k={[[9.5, 620, 900, 0.8], [12.8, 820, 760, 1.3], [15.0, 900, 720, 1.4], [17.6, 760, 900, 1.0]]}>
        <Embers t={t} n={40} c={FIRE} />
        <Serpent x={360} y={1500} s={1.25} t={t} rise={1} eye={1} jaw={io(t, 12.9, 13.6)} fire={io(t, 13.2, 13.7) * (1 - io(t, 14.4, 15.0))} smoke={io(t, 14.8, 15.4)} />
        <Sea y={1450} t={t} c1="#1A1410" c2="#050302" rough={1.5} line="#E8A060" />
      </Cam>
    </g>) },
  // 4 · 17.6–26.3 · DETALLE escamas tan juntas que ni el aire pasa; una lanza de hierro se dobla como paja; la espada se parte.
  { at: 17.6, draw: (lt, t) => {
    const iron = t > 21.3 && t < 24.0, sword = t >= 24.0;
    return (<g>
      <rect width={1080} height={1920} fill="#04100F" />
      <Cam t={t} k={[[17.6, 540, 960, 1.4], [21.3, 540, 960, 1.1], [26.3, 540, 960, 1.15]]}>
        {Array.from({ length: 14 }, (_, r) => Array.from({ length: 8 }, (_, c) => <path key={`${r}-${c}`} d={`M${(c - 0.5 + (r % 2) * 0.5) * 160} ${r * 120 + 200} q 80 -110 160 0 q -80 60 -160 0 Z`} fill="#0F2A2C" stroke={TEAL} strokeWidth={3} opacity={0.85} />))}
        {[0, 1, 2].map((k) => <path key={k} d={`M${-100 + ((t * 300 + k * 400) % 1400)} ${600 + k * 300} l 60 0`} stroke="#E0F0F0" strokeWidth={3} opacity={io(t, 19.8, 20.3) * (1 - io(t, 20.8, 21.2))} />)}
        {iron && <g transform={`translate(${200 + io(t, 21.6, 22.6) * 300} 800) rotate(${io(t, 22.6, 23.2) * 70})`}><rect x={-300} y={-8} width={600} height={16} fill="#8A8A90" /><path d="M300 -20 L 360 0 L 300 20 Z" fill="#B0B0B8" /></g>}
        {sword && <g><g transform={`translate(540 900) rotate(${-30 + io(t, 24.6, 25.2) * 30})`}><rect x={-12} y={-400} width={24} height={360} fill="#D0D0D8" /><rect x={-60} y={-40} width={120} height={20} fill="#8A6A3A" /></g>
          <g transform={`translate(${560 + io(t, 25.2, 26.0) * 200} ${560 + io(t, 25.2, 26.0) * 400}) rotate(${io(t, 25.2, 26.0) * 140})`} opacity={io(t, 25.1, 25.3)}><rect x={-12} y={-160} width={24} height={160} fill="#D0D0D8" /></g>
          <circle cx={540} cy={560} r={120} fill="#FFF4E0" opacity={flashAt(t, 25.15, 0.3)} /></g>}
      </Cam>
    </g>);
  } },
  // 5 · 26.3–31.2 · GENERAL: el Leviatán enrosca el océano entero; un barco diminuto entre sus anillos. "Hecho para no tener miedo."
  { at: 26.3, draw: (lt, t) => (
    <g>
      <Sky id="l5" stops={[[0, "#0A1418"], [60, "#20343A"], [100, "#05080A"]]} />
      <Cam t={t} k={[[26.3, 540, 1100, 1.2], [31.2, 540, 1000, 0.6]]}>
        <Moon x={800} y={300} r={90} /><Clouds t={t} o={0.35} />
        <Sea y={1250} t={t} c1={SEA1} c2={SEA2} rough={1.2} line="#8AB8C8" />
        {[0, 1, 2, 3].map((k) => <path key={k} d={`M${-300 + k * 420} 1320 q 210 -${260 + k * 20} 420 0`} stroke="#0A1A1E" strokeWidth={110} fill="none" />)}
        <Serpent x={-100} y={1550} s={1.1} t={t} rise={1} eye={1} />
        <Ship x={560} y={1330} s={0.18} t={t} rock={6} />
      </Cam>
    </g>) },
  // 6 · 31.2–38.4 · Salmo 104: el cielo se abre en oro; el mar se calma; el Leviatán salta y juega como un delfín gigante.
  { at: 31.2, draw: (lt, t) => {
    const gold = io(t, 31.4, 33.0), play = io(t, 35.0, 37.6);
    return (<g>
      <Sky id="l6" stops={[[0, "#FFF2D0"], [40, "#E8B060"], [70, "#3A5A6A"], [100, "#0A1A20"]]} />
      <Cam t={t} k={[[31.2, 540, 900, 0.8], [34.2, 540, 1000, 0.9], [38.4, 540, 1050, 0.8]]}>
        <circle cx={540} cy={300} r={500 + gold * 400} fill="url(#cLight)" opacity={gold} />
        <Beam x={540} w={600} o={gold} y1={1400} />
        <Sea y={1250} t={t} c1="#2A6A7A" c2="#0A2A34" rough={0.5} line={GOLD} />
        <g transform={`translate(${-200 + play * 900} ${1500 - Math.sin(play * Math.PI) * 600}) rotate(${-40 + play * 80})`}>
          <Serpent x={0} y={0} s={0.7} t={t} rise={0.8} eye={1} c="#123A44" rim={GOLD} />
        </g>
        {play > 0.9 && Array.from({ length: 20 }, (_, i) => <circle key={i} cx={700 + (rnd(i) - 0.5) * 300} cy={1250 - io(t, 37.4, 38.2) * 300 * rnd(i + 1)} r={6 + rnd(i + 2) * 10} fill="#E8F4F8" opacity={1 - io(t, 37.8, 38.4)} />)}
      </Cam>
    </g>);
  } },
  // 7 · 38.4–42.4 · "para cualquier hombre… temblar" → un hombre tiembla en la orilla; "para Dios es un juguete" → una mano de luz enorme lo sostiene pequeño.
  { at: 38.4, draw: (lt, t) => {
    const hand = t > 40.4;
    return (<g>
      <Sky id="l7" stops={[[0, hand ? "#FFF0D0" : "#0A0E14"], [60, hand ? "#C89050" : "#1A2430"], [100, "#05070A"]]} />
      {!hand ? <Cam t={t} k={[[38.4, 540, 1150, 1.0], [40.4, 540, 1150, 1.15]]}>
        <Serpent x={1200} y={1600} s={1.4} t={t} rise={1} eye={1} flip />
        <path d="M-400 1450 L 1500 1450 L 1500 2600 L -400 2600 Z" fill="#06080A" />
        <g transform={`translate(${Math.sin(t * 40) * 3} 0)`}><Person x={260} y={1450} s={0.9} p={mix(POSE.stand, POSE.kneel, io(t, 39.4, 40.0))} rim={TEAL} side={1} hood={false} /></g>
      </Cam> : <Cam t={t} k={[[40.4, 540, 900, 0.8], [42.4, 540, 900, 0.9]]}>
        <circle cx={540} cy={900} r={900} fill="url(#cLight)" />
        <path d="M200 1500 Q 180 1100 300 1000 L 380 1000 Q 400 900 470 900 L 520 1000 Q 560 880 620 900 L 640 1000 Q 700 900 760 940 L 770 1050 Q 860 1000 880 1080 Q 880 1300 820 1500 Z" fill="#FFF6E0" opacity={0.85} filter="url(#cb4)" />
        <g transform="translate(540 1010) scale(0.32)"><Serpent x={0} y={0} s={1} t={t} rise={0.8} eye={1} c="#123A44" rim={GOLD} /></g>
      </Cam>}
    </g>);
  } },
  // 8 · 42.4–50.6 · Job sentado en la ceniza, de noche (PLANO MEDIO); la voz de Dios como luz desde la tormenta; el Leviatán se enrosca y baja la cabeza ("tenía dueño").
  { at: 42.4, draw: (lt, t) => {
    const owner = io(t, 48.4, 49.8);
    return (<g>
      <Sky id="l8" stops={[[0, "#0A0A10"], [55, "#20202A"], [100, "#060505"]]} />
      <Cam t={t} k={[[42.4, 540, 1150, 1.1], [46.4, 480, 1200, 1.3], [48.2, 540, 1050, 0.8], [50.6, 540, 1000, 0.75]]}>
        <Clouds t={t} o={0.5} />
        <Beam x={700} w={300} o={io(t, 43.0, 44.0)} y1={1500} />
        <Serpent x={1000} y={1600 + owner * 200} s={1.1} t={t} rise={1 - owner * 0.4} eye={1 - owner * 0.7} flip c="#0A1A1E" rim={owner > 0.5 ? GOLD : TEAL} />
        <path d="M-400 1500 L 1500 1500 L 1500 2600 L -400 2600 Z" fill="#0A0806" />
        <Person x={380} y={1500} s={1.0} p={POSE.sit} rim="#C8B8A8" side={1} hood={false} />
        <Smoke x={380} y={1500} t={t} c="#8A8078" o={0.3} up={-1} />
      </Cam>
    </g>);
  } },
  // 9 · 50.6–fin · "Tu tormenta también lo tiene": un bote pequeño en la tormenta; las nubes se abren y la luz cae; el mar se calma. Empalma con el relámpago del inicio.
  { at: 50.6, draw: (lt, t) => {
    const calm = io(t, 51.4, 52.6);
    return (<g>
      <Sky id="l9" stops={[[0, calm > 0.5 ? "#3A5A6A" : "#1A2A3A"], [60, calm > 0.5 ? "#E8C080" : "#2A3A44"], [100, "#05090C"]]} />
      <Cam t={t} k={[[50.6, 540, 1150, 1.2], [53.4, 540, 1050, 0.95]]}>
        <circle cx={540} cy={300} r={500} fill="url(#cLight)" opacity={calm} />
        <Beam x={540} w={420} o={calm} y1={1400} />
        <Clouds t={t} o={0.5 * (1 - calm)} />
        <Sea y={1300} t={t} c1={SEA1} c2={SEA2} rough={2 - calm * 1.6} line="#8AB8C8" />
        <Ship x={540} y={1300} s={0.35} t={t} rock={8 - calm * 7} />
        <Rain t={t} n={120} o={1 - calm} />
      </Cam>
    </g>);
  } },
];

export const { C: ZKLeviatan, total: ZK41_TOTAL } = makeFilm({
  worlds, W, voice: "zk41/voz.mp3", songVol: 0,
  keys: ["unico", "vencer", "ejercito", "rey", "mar", "leviatan", "llamas", "humo", "escamas", "aire", "hierro", "paja", "espada", "nada", "miedo", "104", "jugar", "temblar", "juguete", "job", "sufrimiento", "dueno", "tormenta", "tiene"],
});
