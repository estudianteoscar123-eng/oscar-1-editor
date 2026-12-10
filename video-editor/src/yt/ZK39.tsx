import React from "react";
import d from "../../public/zk39/voz.json";
import { makeFilm, World, Cam, Person, POSE, mix, walkPose, Bust, Clouds, Sun, Moon, Stars, Dust, Beam, Embers, Ash, io, io3, rnd, flashAt, Lightning, Cross } from "./ZKC";
import { Hand, Seal, Sky } from "./ZKC2";

// ZK39 · La marca (11 dic.). Sin música. Paleta: violeta/carmesí (la bestia) contra oro (Dios).
// Primer cuadro luminoso: la mano en el mercado iluminado, con monedas. Escala de planos en cada mundo.
const W = d as { w: string; s: number; e: number }[];
const RED = "#FF3A2A", GOLD = "#FFD98A", VIO = "#B48CFF";
const Coin: React.FC<{ x: number; y: number; r?: number; spin?: number; o?: number }> = ({ x, y, r = 30, spin = 0, o = 1 }) => (
  <g opacity={o}><ellipse cx={x} cy={y} rx={r * Math.abs(Math.cos(spin)) + 3} ry={r} fill="#E8B850" stroke="#8A6020" strokeWidth={3} /><ellipse cx={x} cy={y} rx={r * 2} ry={r * 2} fill="#FFD890" opacity={0.15} filter="url(#cb8)" /></g>
);
const Market: React.FC<{ t: number; lit?: number }> = ({ t, lit = 1 }) => (
  <g>
    {Array.from({ length: 7 }, (_, i) => <g key={i}><path d={`M${-300 + i * 260} 300 L ${-160 + i * 260} 300 L ${-130 + i * 260} 380 L ${-330 + i * 260} 380 Z`} fill={i % 2 ? "#6A1A2A" : "#2A1A4A"} /><circle cx={-230 + i * 260} cy={420} r={14 + Math.sin(t * 7 + i) * 2} fill="#FFD090" opacity={lit} /><circle cx={-230 + i * 260} cy={420} r={160} fill="url(#cFire)" opacity={0.55 * lit} /></g>)}
    {Array.from({ length: 10 }, (_, i) => <Person key={i} x={-300 + i * 190} y={1150} s={0.55} p={walkPose(t * 1.5 + i)} rim="#FFC890" side={i % 2 ? 1 : -1} op={0.6} />)}
  </g>
);

const worlds: World[] = [
  // 1 · 0–10 · PRIMER PLANO (luminoso): una mano ofrece monedas en un puesto del mercado; "vender" → el comerciante
  // retira el pan; "sin una marca" → una luz roja recorre el dorso de la mano y la rechaza. Luego PRIMER PLANO de frente:
  // "mano derecha" se enciende en la mano, "frente" en la frente.
  { at: 0, draw: (lt, t) => {
    const scan = io(t, 2.6, 3.6), deny = flashAt(t, 3.6, 0.5), face = t > 6.9;
    return (<g>
      <Sky id="m1" stops={[[0, "#2A1A3A"], [50, "#C07040"], [75, "#FFC890"], [100, "#2A1408"]]} />
      {!face ? <Cam t={t} k={[[0, 540, 1050, 1.15], [2.6, 540, 1050, 1.25], [4.4, 540, 1000, 1.05], [6.9, 540, 1050, 1.15]]}>
        <Market t={t} />
        <rect x={-400} y={1300} width={1900} height={120} fill="#3A2210" /><rect x={-400} y={1420} width={1900} height={1200} fill="#120A06" />
        <g opacity={1 - io(t, 2.1, 2.7) * 0.0}><ellipse cx={820 + io(t, 2.1, 2.8) * 500} cy={1270} rx={110} ry={50} fill="#C08A40" /><ellipse cx={820 + io(t, 2.1, 2.8) * 500} cy={1255} rx={90} ry={34} fill="#E0AA60" /></g>
        <Hand x={420} y={1250} s={0.9} rot={10} rim="#FFD9A0" fill="#0A0807" />
        {[0, 1, 2].map((i) => { const drop = io(t, 1.3 + i * 0.1, 1.7 + i * 0.1); const back = io(t, 3.7, 4.3); return <Coin key={i} x={430 + i * 40 - back * 120} y={1180 + drop * 110} spin={t * 6 + i} />; })}
        <rect x={250} y={1000 + scan * 420} width={360} height={10} fill={RED} opacity={scan > 0 && scan < 1 ? 1 : 0} />
        <rect x={250} y={1000 + scan * 420 - 50} width={360} height={60} fill={RED} opacity={scan > 0 && scan < 1 ? 0.25 : 0} filter="url(#cb8)" />
        <rect x={-600} y={-600} width={2400} height={3200} fill={RED} opacity={deny * 0.35} />
        <Seal x={430} y={1290} r={34} o={io(t, 7.3, 7.8)} c={RED} />
      </Cam> : <Cam t={t} k={[[6.9, 700, 1250, 1.4], [8.4, 640, 1050, 1.15], [10, 560, 1000, 1.3]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#120814" />
        <circle cx={540} cy={800} r={700} fill={VIO} opacity={0.12} filter="url(#cb40)" />
        <Bust x={540} y={1250} s={1.6} front hood rim={VIO} side={1} fill="#07050A" />
        <Hand x={860} y={1700} s={0.75} rot={-15} rim={VIO} />
        <Seal x={860} y={1720} r={30} o={io(t, 7.4, 7.9)} c={RED} />
        <Seal x={540} y={930} r={34} o={io(t, 8.9, 9.3)} c={RED} glyph="eye" />
      </Cam>}
    </g>);
  } },
  // 2 · 10–13.9 · la cámara se mete dentro de la marca de la frente: túnel de anillos rojos que se vuelven dorados.
  { at: 10, draw: (lt, t) => {
    const p = io(t, 10, 13.9);
    return (<g>
      <rect width={1080} height={1920} fill="#06030A" />
      {Array.from({ length: 14 }, (_, i) => { const z = ((i / 14 + p * 1.4) % 1); const r = 30 + z * z * 1400; const c = i % 3 === 0 && p > 0.55 ? GOLD : RED; return <circle key={i} cx={540} cy={960} r={r} stroke={c} strokeWidth={2 + z * 16} fill="none" opacity={z * (1 - z) * 2.2} />; })}
      <circle cx={540} cy={960} r={120 + p * 80} fill={p > 0.55 ? GOLD : RED} opacity={0.35} filter="url(#cb40)" />
    </g>);
  } },
  // 3 · 13.9–27.7 · GENERAL: un rollo se abre (Apocalipsis 13) → la multitud: "pequeños y grandes", "ricos y pobres";
  // "una marca, un nombre o un número" → tres sellos se encienden sobre ella; "666" tallado en piedra roja.
  { at: 13.9, draw: (lt, t) => {
    const crowd = t > 16.0, num = t > 23.9;
    const roll = io(t, 13.9, 15.3);
    return (<g>
      <Sky id="m3" stops={[[0, "#08040E"], [55, "#2A0E24"], [85, "#7A1E1E"], [100, "#0A0404"]]} />
      {!crowd ? <Cam t={t} k={[[13.9, 540, 960, 1.0], [16.0, 540, 960, 1.2]]}>
        <rect x={540 - roll * 380} y={760} width={roll * 760} height={400} fill="#D8C49A" opacity={0.9} />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={540 - roll * 330} y={810 + i * 42} width={roll * (500 + rnd(i) * 160)} height={10} fill="#5A3A1A" opacity={0.6} />)}
        <rect x={520 - roll * 400} y={740} width={40} height={440} rx={20} fill="#3A2210" /><rect x={520 + roll * 400} y={740} width={40} height={440} rx={20} fill="#3A2210" />
      </Cam> : <Cam t={t} k={num ? [[23.9, 540, 960, 1.4], [27.7, 540, 960, 1.1]] : [[16.0, 540, 1150, 1.25], [19.0, 540, 1150, 1.0], [20.6, 540, 1100, 0.9], [23.9, 540, 1050, 0.95]]}>
        <Clouds t={t} warm o={0.25} />
        <Embers t={t} n={20} c="#FF6A3A" />
        {!num && Array.from({ length: 34 }, (_, i) => { const row = Math.floor(i / 9), col = i % 9; const big = rnd(i) > 0.5, rich = rnd(i + 3) > 0.55; const s = (0.45 + row * 0.12) * (io(t, 17.2, 18.4) > 0 ? (big ? 1.15 : 0.7) : 1); return <Person key={i} x={60 + col * 120 + (row % 2) * 60} y={1180 + row * 140} s={s} p={POSE.stand} rim={io(t, 19.0, 19.9) > 0.5 ? (rich ? GOLD : "#8A7A90") : "#C88A9A"} side={col < 4 ? 1 : -1} hood={!rich} />; })}
        {!num && [[260, 21.0, "ring"], [540, 22.1, "cross"], [820, 23.3, "eye"]].map(([x, at, g], i) => <Seal key={i} x={x as number} y={620} r={70} c={RED} o={io(t, at as number, (at as number) + 0.4)} glyph={g as "ring"} />)}
        {num && <g>
          <rect x={90} y={640} width={900} height={640} rx={30} fill="#1A0808" stroke="#5A1A1A" strokeWidth={6} />
          <text x={540} y={1120} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={430} fill="#2A0606" stroke={RED} strokeWidth={6} opacity={io(t, 24.1, 24.6)}>666</text>
          <text x={540} y={1120} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={430} fill={RED} opacity={io(t, 24.2, 24.9) * 0.5} filter="url(#cb16)">666</text>
          <Person x={540} y={1700} s={0.9} p={{ ...POSE.stand, hd: -20 }} rim="#C88A9A" side={1} hood op={io(t, 26.0, 26.6)} />
        </g>}
      </Cam>}
    </g>);
  } },
  // 4 · 27.7–36.8 · DETALLE: una copa de oro rebosa vino rojo oscuro; "ira de Dios" → relámpago y la copa se vuelca;
  // "miedo durante 2.000 años" → GENERAL: generaciones pasan bajo cielos que cambian (velas, rostros, ruinas).
  { at: 27.7, draw: (lt, t) => {
    const fear = t > 32.6, tip = io(t, 31.6, 32.4);
    return (<g>
      <Sky id="m4" stops={[[0, "#06030A"], [60, "#1A0A14"], [100, "#050203"]]} />
      {!fear ? <Cam t={t} k={[[27.7, 540, 1000, 1.25], [31.4, 540, 1050, 1.05], [32.6, 540, 1080, 1.1, -3]]}>
        <circle cx={540} cy={900} r={500} fill="url(#cFire)" opacity={0.3} />
        <g transform={`rotate(${tip * 55} 540 1300)`}>
          <path d="M360 760 L 720 760 Q 700 1040 560 1080 L 560 1260 L 660 1300 L 420 1300 L 520 1260 L 520 1080 Q 380 1040 360 760 Z" fill="#C89A40" stroke="#FFE2A0" strokeWidth={4} />
          <ellipse cx={540} cy={770} rx={180} ry={30} fill="#5A0610" />
        </g>
        {tip > 0 && Array.from({ length: 20 }, (_, i) => <circle key={i} cx={780 + rnd(i) * 120 + tip * 60} cy={820 + tip * rnd(i + 1) * 900} r={8 + rnd(i + 2) * 16} fill="#7A0A14" opacity={tip} />)}
        <Lightning x={760} on={flashAt(t, 31.5, 0.45)} seed={5} />
      </Cam> : <Cam t={t} k={[[32.6, 540, 1100, 1.0], [36.8, 540, 1100, 1.15]]}>
        {(() => { const yrs = io(t, 33.6, 36.3); return <g>
          <rect x={-400} y={-400} width={1900} height={2900} fill={`rgb(${20 + 40 * Math.abs(Math.sin(yrs * 30))},${10 + 20 * Math.abs(Math.sin(yrs * 30))},${30})`} />
          {Array.from({ length: 6 }, (_, i) => <Person key={i} x={180 + i * 150} y={1450} s={0.7} p={mix(POSE.stand, POSE.pray, ((yrs * 6 + i) % 1))} rim={["#9EC4FF", "#FFB070", "#C88AFF", "#FFD9A0", "#8AE0C0", "#FF8A8A"][Math.floor(yrs * 12 + i) % 6]} side={1} op={0.4 + 0.6 * Math.sin(((yrs * 6 + i) % 1) * Math.PI)} />)}
          <path d="M-400 1450 L 1500 1450 L 1500 2600 L -400 2600 Z" fill="#050304" />
          {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={60 + i * 85} y={1500} width={14} height={40} fill="#E8DCC4" /><circle cx={67 + i * 85} cy={1492} r={8} fill="#FFB060" opacity={(Math.floor(yrs * 24) + i) % 3 ? 1 : 0.2} /></g>)}
        </g>; })()}
      </Cam>}
    </g>);
  } },
  // 5 · 36.8–51.9 · "vuelve 1.500 años atrás" → rebobinado (giro y luz). GENERAL: el campamento en el desierto de noche,
  // la luz baja del monte en "Dios le dio una orden". PLANO MEDIO: un hombre se ata la Palabra en la mano ("átalas")
  // y entre los ojos; "en la mano y en la frente" → las dos señales doradas brillan.
  { at: 36.8, draw: (lt, t) => {
    const rew = t < 39.2, close = t > 43.4;
    return (<g>
      <Sky id="m5" stops={[[0, "#04060E"], [60, "#14182A"], [100, "#0A0806"]]} />
      {rew ? <g>
        <rect width={1080} height={1920} fill="#0A0610" />
        {Array.from({ length: 40 }, (_, i) => { const a = i * 0.7 - io(t, 36.8, 39.2) * 30; return <path key={i} d={`M540 960 L ${540 + Math.cos(a) * 1400} ${960 + Math.sin(a) * 1400}`} stroke={i % 2 ? GOLD : VIO} strokeWidth={3} opacity={0.25} />; })}
        <circle cx={540} cy={960} r={200 + io(t, 37.8, 39.2) * 900} fill="#FFF0D0" opacity={io(t, 38.4, 39.2) * 0.9} />
      </g> : !close ? <Cam t={t} k={[[39.2, 540, 1000, 0.8], [41.2, 540, 900, 0.85], [43.4, 540, 1100, 1.0]]}>
        <Stars t={t} n={90} h={1200} />
        <path d="M-200 1300 L 300 600 L 520 900 L 700 700 L 1300 1300 Z" fill="#0A0A10" />
        <Beam x={300} w={220} o={io(t, 41.2, 42.0)} y1={700} />
        <circle cx={300} cy={600} r={120} fill="#FFF0C8" opacity={io(t, 41.2, 42.0) * 0.7} filter="url(#cb16)" />
        <path d="M-400 1300 L 1500 1300 L 1500 2600 L -400 2600 Z" fill="#0A0806" />
        {Array.from({ length: 9 }, (_, i) => <g key={i}><path d={`M${-100 + i * 150} 1450 L ${-30 + i * 150} 1350 L ${40 + i * 150} 1450 Z`} fill="#2A1E14" /><circle cx={-30 + i * 150} cy={1470} r={9} fill="#FFB060" /><circle cx={-30 + i * 150} cy={1470} r={60} fill="url(#cFire)" opacity={0.5} /></g>)}
        <Person x={540} y={1600} s={0.7} p={{ ...POSE.stand, hd: -25 }} rim={GOLD} side={1} />
      </Cam> : <Cam t={t} k={[[43.4, 540, 1100, 1.0], [47.4, 600, 1250, 1.3], [48.2, 540, 900, 1.3], [49.6, 540, 1050, 1.0], [51.9, 540, 1050, 1.05]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#100A06" />
        <circle cx={300} cy={900} r={500} fill="url(#cFire)" opacity={0.35} />
        <Bust x={540} y={1250} s={1.5} front rim={GOLD} side={1} beard fill="#08060A" />
        <Hand x={780} y={1650} s={0.7} rot={-20} rim={GOLD} />
        <path d={`M700 1640 L ${700 + io(t, 45.4, 46.6) * 180} 1700`} stroke="#3A2210" strokeWidth={14} />
        <rect x={750} y={1610} width={60} height={50} fill="#2A1A10" stroke={GOLD} strokeWidth={3} opacity={io(t, 46.3, 46.8)} />
        <Seal x={780} y={1640} r={36} c={GOLD} glyph="cross" o={io(t, 46.6, 47.0) * (t < 49.6 ? 1 : 1)} />
        <Seal x={540} y={960} r={36} c={GOLD} glyph="cross" o={io(t, 48.4, 48.8)} />
        <circle cx={540} cy={1250} r={600} fill={GOLD} opacity={io(t, 49.7, 50.9) * 0.12} filter="url(#cb40)" />
      </Cam>}
    </g>);
  } },
  // 6 · 51.9–58.7 · PLANO MEDIO dividido: a la izquierda la mano con la señal de oro; a la derecha una mano roja la imita
  // y en "copió" se sella en rojo. "La mano es lo que haces" → la mano agarra monedas; "la frente lo que piensas" →
  // pensamientos girando alrededor de una cabeza.
  { at: 51.9, draw: (lt, t) => {
    const copy = io(t, 52.2, 53.4), stamp = flashAt(t, 53.5, 0.4), act = t > 54.3;
    return (<g>
      <rect width={1080} height={1920} fill="#08040C" />
      {!act ? <Cam t={t} k={[[51.9, 540, 1000, 1.0], [54.3, 540, 1000, 1.1]]}>
        <rect x={-400} y={-400} width={940} height={2900} fill="#1A1206" />
        <rect x={540} y={-400} width={1000} height={2900} fill="#1A0608" />
        <path d="M540 -400 L 540 2600" stroke="#000" strokeWidth={8} />
        <Hand x={280} y={1100} s={0.8} rim={GOLD} />
        <Seal x={280} y={1130} r={36} c={GOLD} glyph="cross" />
        <Hand x={800} y={1100} s={0.8} rim={RED} flip />
        <g opacity={copy}><Seal x={800} y={1130} r={36} c={RED} glyph="ring" /></g>
        <rect x={540} y={-400} width={1000} height={2900} fill={RED} opacity={stamp * 0.35} />
      </Cam> : t < 56.4 ? <Cam t={t} k={[[54.3, 540, 1050, 1.2], [56.4, 540, 1100, 1.0]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#0E0608" />
        <rect x={-400} y={1300} width={1900} height={120} fill="#2A1A10" />
        <Hand x={540} y={1150 + Math.sin(io(t, 54.6, 55.8) * Math.PI) * 120} s={0.85} curl={io(t, 55.2, 55.8)} rim="#FFB070" />
        <Seal x={540} y={1180 + Math.sin(io(t, 54.6, 55.8) * Math.PI) * 120} r={30} c={RED} o={0.8} />
        {Array.from({ length: 5 }, (_, i) => <Coin key={i} x={380 + i * 80} y={1290} spin={t * 4 + i} o={1 - io(t, 55.4, 55.8)} />)}
      </Cam> : <Cam t={t} k={[[56.4, 540, 1050, 1.0], [58.7, 540, 1000, 1.15]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#0A060E" />
        <Bust x={540} y={1300} s={1.5} front hood rim={VIO} side={1} fill="#07050A" />
        {Array.from({ length: 10 }, (_, i) => { const a = i * 0.63 + t * 0.8; return <g key={i} opacity={io(t, 56.8, 57.6)}><rect x={540 + Math.cos(a) * 380 - 40} y={850 + Math.sin(a) * 160 - 26} width={80} height={52} rx={8} fill={i % 3 ? "#DCC8FF" : "#FF8A8A"} opacity={0.6} /></g>; })}
        <Seal x={540} y={1000} r={30} c={RED} o={io(t, 57.4, 57.9)} glyph="eye" />
      </Cam>}
    </g>);
  } },
  // 7 · 58.7–66.9 · "se va poniendo": PLANO MEDIO, días que pasan en un cuarto: la mano toca el celular una y otra vez,
  // la marca roja se va llenando; "cada noche" → PRIMER PLANO de frente iluminado por la pantalla; la marca de la frente crece.
  { at: 58.7, draw: (lt, t) => {
    const fill = io(t, 60.4, 64.0), night = t > 64.0;
    return (<g>
      <rect width={1080} height={1920} fill="#05040A" />
      {!night ? <Cam t={t} k={[[58.7, 540, 1100, 0.95], [64.0, 540, 1150, 1.2]]}>
        {(() => { const day = Math.sin(io(t, 59.0, 64.0) * Math.PI * 8); return <rect x={-400} y={-400} width={1900} height={2900} fill={day > 0 ? "#2A2030" : "#0A0612"} />; })()}
        <rect x={680} y={400} width={300} height={400} fill="#3A4A70" opacity={0.3} />
        <rect x={-400} y={1350} width={1900} height={60} fill="#2A1E16" />
        <Hand x={480} y={1250} s={0.8} rot={-8} curl={0.3 + 0.3 * Math.max(0, Math.sin(t * 5))} rim="#C8B8FF" />
        <Seal x={480} y={1280} r={34} c={RED} o={0.15 + fill * 0.85} />
        <rect x={600} y={1180} width={120} height={200} rx={16} fill="#0A0E14" stroke="#6A7A90" strokeWidth={3} /><rect x={610} y={1192} width={100} height={176} rx={10} fill="#BFD8FF" opacity={0.5 + 0.5 * Math.max(0, Math.sin(t * 5))} />
      </Cam> : <Cam t={t} k={[[64.0, 540, 1050, 1.0], [66.9, 540, 980, 1.2]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#030408" />
        <ellipse cx={540} cy={1300} rx={420} ry={300} fill="#BFD8FF" opacity={0.22} filter="url(#cb40)" />
        <Bust x={540} y={1250} s={1.6} front hood rim="#BFD8FF" side={1} fill="#06070C" />
        <Seal x={540} y={930} r={22 + io(t, 64.5, 66.0) * 16} c={RED} o={0.3 + io(t, 64.5, 66.0) * 0.7} glyph="eye" />
        <rect x={430} y={1560} width={220} height={380} rx={26} fill="#0A0E14" stroke="#BFD8FF" strokeWidth={4} /><rect x={445} y={1580} width={190} height={340} rx={16} fill="#DCEBFF" opacity={0.9} />
      </Cam>}
    </g>);
  } },
  // 8 · 66.9–75 · GENERAL: el cielo se abre en oro sobre una multitud que levanta la vista; "en la frente" → un sello de oro
  // se enciende en cada frente; "con su nombre" → la luz baña a todos.
  { at: 66.9, draw: (lt, t) => {
    const open = io(t, 68.9, 70.6), seal = io(t, 72.7, 73.4), name = io(t, 73.7, 74.6);
    return (<g>
      <Sky id="m8" stops={[[0, "#0A0610"], [55, "#2A1A30"], [100, "#0A0605"]]} />
      <Cam t={t} k={[[66.9, 540, 1300, 1.1], [70.6, 540, 900, 0.85], [73.0, 540, 1200, 1.1], [75, 540, 1180, 1.05]]}>
        <circle cx={540} cy={-100} r={900 * open + 50} fill="url(#cLight)" opacity={open} />
        <Beam x={540} w={520} o={open} y1={1700} />
        <Clouds t={t} warm o={0.3 * (1 - open)} />
        <path d="M-400 1500 L 1500 1500 L 1500 2600 L -400 2600 Z" fill="#070506" />
        {Array.from({ length: 11 }, (_, i) => { const x = 40 + i * 100, s = 0.8 + (i % 3) * 0.08; return <g key={i}>
          <Person x={x} y={1500} s={s} p={{ ...POSE.stand, hd: -30 * open }} rim={open > 0.4 ? GOLD : "#8A7A9A"} side={i < 5 ? 1 : -1} hood={i % 2 === 0} />
          <Seal x={x + (i < 5 ? 6 : -6)} y={1500 - 300 * s} r={10} c={GOLD} o={seal} glyph="cross" />
        </g>; })}
        <rect x={-400} y={-400} width={1900} height={2900} fill={GOLD} opacity={name * 0.18} />
        <Dust t={t} n={50} c={GOLD} cx={540} cy={900} r={700} />
      </Cam>
    </g>);
  } },
  // 9 · 75–80 · PLANO MEDIO: dos manos tendidas hacia ti: una con la marca roja, otra con la de oro; la cámara se queda en
  // medio en "¿de quién?".
  { at: 75, draw: (lt, t) => (<g>
    <rect width={1080} height={1920} fill="#060408" />
    <Cam t={t} k={[[75, 540, 1050, 1.25], [78.8, 540, 1050, 1.0], [80, 540, 1050, 1.08]]}>
      <circle cx={180} cy={1050} r={500} fill={RED} opacity={0.15} filter="url(#cb40)" />
      <circle cx={900} cy={1050} r={500} fill={GOLD} opacity={0.15} filter="url(#cb40)" />
      <Hand x={250} y={1150} s={0.8} rot={30} rim={RED} />
      <Seal x={250} y={1180} r={32} c={RED} o={io(t, 76.8, 77.3)} />
      <Hand x={830} y={1150} s={0.8} rot={-30} rim={GOLD} flip />
      <Seal x={830} y={1180} r={32} c={GOLD} o={io(t, 76.8, 77.3)} glyph="cross" />
      <circle cx={540} cy={1050} r={10 + io(t, 78.6, 79.3) * 30} fill="#FFFFFF" opacity={io(t, 78.6, 79.3)} />
    </Cam>
  </g>) },
  // 10 · 80–fin · "Ellos te marcan para que puedas comprar" → vuelve el mercado: la luz roja sella la mano y las monedas
  // pasan. "Dios te marca… porque ya pagó" → PRIMER PLANO: una mano con la herida del clavo, bañada en luz; la cruz atrás.
  // Empalma con la mano del inicio.
  { at: 80, draw: (lt, t) => {
    const god = t > 82.4, pay = io(t, 84.0, 84.6);
    return (<g>
      {!god ? <g>
        <Sky id="m10" stops={[[0, "#2A1A3A"], [50, "#C07040"], [75, "#FFC890"], [100, "#2A1408"]]} />
        <Cam t={t} k={[[80, 540, 1050, 1.1], [82.4, 540, 1100, 1.25]]}>
          <Market t={t} lit={0.6} />
          <rect x={-400} y={1300} width={1900} height={120} fill="#3A2210" /><rect x={-400} y={1420} width={1900} height={1200} fill="#120A06" />
          <Hand x={420} y={1250} s={0.9} rot={10} rim="#FFD9A0" fill="#0A0807" />
          <Seal x={430} y={1290} r={34} c={RED} o={io(t, 80.5, 80.9)} />
          {[0, 1, 2].map((i) => <Coin key={i} x={430 + i * 40 + io(t, 81.2, 81.9) * 300} y={1290} spin={t * 6 + i} />)}
        </Cam>
      </g> : <g>
        <rect width={1080} height={1920} fill="#0A0605" />
        <Cam t={t} k={[[82.4, 540, 1100, 1.0], [84.4, 540, 1080, 1.12], [85.9, 540, 1060, 1.18]]}>
          <Cross x={540} y={1900} s={2.4} rim={GOLD} />
          <circle cx={540} cy={900} r={700} fill="url(#cLight)" opacity={0.45 + pay * 0.4} />
          <Beam x={540} w={420} o={0.6 + pay * 0.4} y1={1500} />
          <Hand x={540} y={1150} s={1.2} rot={0} rim={GOLD} />
          <ellipse cx={540} cy={1150} rx={22} ry={28} fill="#3A0606" />
          <ellipse cx={540} cy={1150} rx={60 + pay * 60} ry={70 + pay * 60} fill="#FFF0C8" opacity={0.25 + pay * 0.5} filter="url(#cb16)" />
          <Dust t={t} n={50} c={GOLD} cx={540} cy={1000} r={700} />
        </Cam>
      </g>}
    </g>);
  } },
];

export const { C: ZKMarca, total: ZK39_TOTAL } = makeFilm({
  worlds, W, voice: "zk39/voz.mp3", songVol: 0,
  keys: ["comprar", "vender", "marca", "mano", "frente", "esconden", "todos", "pequenos", "grandes", "ricos", "pobres", "nombre", "numero", "666", "ira", "miedo", "2000", "1500", "orden", "atalas", "senal", "ojos", "bestia", "copio", "haces", "piensas", "poniendo", "mente", "noche", "suyos", "quien", "pago"],
});
