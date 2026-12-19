import React from "react";
import d from "../../public/zk53/voz.json";
import { makeFilm, World, Cam, Person, POSE, Embers, io, io3, rnd, flashAt, Lightning } from "./ZKC";
import { Shock } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Soft } from "./CineFX";
import { Serpent } from "./ZK41";

// ZK53 · ¿Quién es el ángel más poderoso de la Biblia? Miguel (Judas 9; Ap 12:3-9; Dn 12:1).
// Cine: contrapicado y gran escala para Miguel; el dragón rojo como amenaza gigante en primer término; claroscuro;
// paleta azul acero (cielo) vs rojo sangre (dragón) + acento oro blanco de la espada. Silencio en "lo que casi nadie sabe". Rima de apertura y cierre.
const FIX: Record<string, string> = { "Sólo": "Solo" };
const W = (d as { w: string; s: number; e: number }[]).map((x) => ({ ...x, w: FIX[x.w] ?? x.w }));
const STEEL = "#9EC4F0", HOT = "#FFF8E8", RED = "#C8201A", GOLD = "#FFD98A";

const Storm: React.FC<{ t: number; seed: number; red?: boolean }> = ({ t, seed, red }) => red
  ? <CineSky t={t} top="#0A0204" mid="#3A0808" low="#7A1A0A" c1={[0.4, 0.08, 0.06]} c2={[0.8, 0.2, 0.1]} seed={seed} speed={40} />
  : <CineSky t={t} top="#02040C" mid="#0C1630" low="#2A3A5A" c1={[0.14, 0.18, 0.3]} c2={[0.36, 0.44, 0.6]} seed={seed} speed={30} />;

const FDefs: React.FC = () => (<defs>
  <linearGradient id="mFeat" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="50%" stopColor="#CFE0F8" /><stop offset="100%" stopColor="#4A6A9A" stopOpacity={0.2} /></linearGradient>
  <linearGradient id="mArmor" x1="0" x2="1"><stop offset="0%" stopColor="#E8F0FF" /><stop offset="40%" stopColor="#6A80A8" /><stop offset="100%" stopColor="#1A2238" /></linearGradient>
</defs>);
const MWing: React.FC<{ side: number; open: number; t: number }> = ({ side, open, t }) => (
  <g transform={`scale(${side} 1) rotate(${-55 + (1 - open) * 50 + Math.sin(t * 2.4) * 3})`}>
    {Array.from({ length: 16 }, (_, i) => { const L = 340 + i * 30, a = -0.4 + i * 0.05; return <path key={i} d={`M0 0 Q ${L * 0.5} ${Math.sin(a) * L * 0.5 - 60} ${L} ${Math.sin(a) * L} Q ${L * 0.55} ${Math.sin(a) * L * 0.5 + 14} 0 30 Z`} fill="url(#mFeat)" opacity={0.5 + (i % 3) * 0.16} />; })}
  </g>
);
// Miguel: armadura de acero con borde de luz, alas grandes, rostro en contraluz (sin facciones), espada de luz.
export const Michael: React.FC<{ x: number; y: number; s?: number; t: number; sword?: number; open?: number; raise?: number; o?: number; glow?: number }> = ({ x, y, s = 1, t, sword = 1, open = 1, raise = 0, o = 1, glow = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <FDefs />
    <Soft cx={0} cy={-420} rx={700} ry={800} c={STEEL} o={0.25 * glow} />
    <g transform="translate(0 -520)"><MWing side={1} open={open} t={t} /><MWing side={-1} open={open} t={t} /></g>
    <path d={`M-150 -560 Q ${-300 + Math.sin(t * 1.5) * 20} -100 ${-240 + Math.sin(t * 1.5) * 30} 300 L 240 300 Q 300 -100 150 -560 Z`} fill="#3A0A10" />
    <path d="M-150 -560 Q -40 -600 0 -600 Q 40 -600 150 -560 L 120 -330 Q 0 -280 -120 -330 Z" fill="url(#mArmor)" />
    <path d="M-150 -560 Q 0 -610 150 -560" stroke={HOT} strokeWidth={5} fill="none" opacity={0.8 * glow} />
    <path d="M-120 -330 Q 0 -280 120 -330 L 100 -170 L -100 -170 Z" fill="#2A3450" />
    {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-110 + i * 36} -170 L ${-120 + i * 40} -20 L ${-92 + i * 40} -20 L ${-82 + i * 36} -170 Z`} fill={i % 2 ? "#4A5A80" : "#6A80A8"} />)}
    {[-46, 46].map((lx) => <g key={lx}><path d={`M${lx - 26} -20 L ${lx + 26} -20 L ${lx + 22} 280 L ${lx - 22} 280 Z`} fill="#1A2238" /><path d={`M${lx - 26} 120 L ${lx + 26} 120 L ${lx + 22} 260 L ${lx - 22} 260 Z`} fill="url(#mArmor)" /></g>)}
    <path d="M-70 -480 Q 0 -440 70 -480 M-80 -400 Q 0 -360 80 -400" stroke="#C8D8F0" strokeWidth={3} fill="none" opacity={0.6} />
    <g transform="translate(0 -640)"><ellipse rx={58} ry={70} fill="#0E1424" /><Soft cx={0} cy={-10} rx={150} ry={150} c={HOT} o={0.5 * glow} /><path d="M-58 -10 Q 0 -110 58 -10" stroke={HOT} strokeWidth={5} fill="none" /></g>
    <g transform={`translate(150 -470) rotate(${-20 - raise * 140})`}>
      <path d="M0 0 L 0 60" stroke="#8A6A30" strokeWidth={22} /><rect x={-60} y={-8} width={120} height={18} rx={8} fill={GOLD} />
      {sword > 0 && <g opacity={sword}><Soft cx={0} cy={-330} rx={110} ry={420} c={HOT} o={0.7} /><path d="M-22 -10 L -22 -620 L 0 -700 L 22 -620 L 22 -10 Z" fill="#F8FBFF" /><path d="M0 -10 L 0 -690" stroke="#FFFFFF" strokeWidth={4} /></g>}
    </g>
  </g>
);
// dragón rojo: siete cuellos de serpiente (Serpent de ZK41 en rojo) con cuernos, alas membranosas, cola larga.
const Dragon: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; tail?: number; jaw?: number; fire?: number }> = ({ x, y, s = 1, t, o = 1, tail = 0, jaw = 0, fire = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Soft cx={0} cy={-300} rx={1100} ry={800} c={RED} o={0.25} />
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 120} -200 L ${sd * 900} -900 L ${sd * 820} -500 L ${sd * 980} -420 L ${sd * 720} -260 L ${sd * 860} -120 L ${sd * 300} -60 Z`} fill="#3A0606" stroke="#E8401A" strokeWidth={4} opacity={0.95} />)}
    <path d={`M200 120 C 700 300 ${900 + tail * 300} ${600 - tail * 700} ${1300 + tail * 400} ${200 - tail * 1300}`} stroke="#4A0808" strokeWidth={90} fill="none" strokeLinecap="round" />
    <ellipse cx={0} cy={0} rx={360} ry={220} fill="#4A0808" />
    {Array.from({ length: 7 }, (_, i) => { const a = -60 + i * 20; return <g key={i} transform={`translate(${-180 + i * 60} -40) rotate(${a * 0.6}) scale(${0.55 + (i === 3 ? 0.15 : 0)})`}><Serpent x={-200} y={300} s={1} t={t + i * 0.7} rise={1} eye={1} jaw={jaw} fire={fire} c="#3A0404" rim="#FF5A30" /></g>; })}
  </g>
);
const Stars: React.FC<{ t: number; fall?: number }> = ({ t, fall = 0 }) => (
  <g>{Array.from({ length: 90 }, (_, i) => { const x = rnd(i) * 1080, y0 = rnd(i + 5) * 1400; const f = i % 3 === 0 ? fall : 0; const y = y0 + f * (400 + rnd(i + 9) * 1200); return <g key={i}>{f > 0 && <path d={`M${x} ${y} L ${x - 30 * f} ${y - 260 * f}`} stroke="#FFE0B0" strokeWidth={3} opacity={0.6} />}<circle cx={x} cy={y} r={2 + rnd(i + 2) * 3} fill="#FFFFFF" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} /></g>; })}</g>
);

const worlds: World[] = [
  // 1 · 0–2.6 · GANCHO: Miguel en contrapicado con la espada en alto sobre el dragón rojo, cielo en guerra, relámpago.
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 540, 1000, 0.62], [2.6, 540, 950, 0.7]]}>
      <Storm t={t} seed={301} red />
      <Dragon x={540} y={1750} s={0.9} t={t} jaw={0.6} />
      <Michael x={540} y={900} s={1.05} t={t} raise={0.4} />
      <Embers t={t} n={60} c="#FF8A40" />
    </Cam>
    <Lightning x={820} on={flashAt(t, 0.05, 0.45)} seed={31} />
  </g>) },
  // 2 · 2.6–5.5 · "No es Gabriel. Y no es Lucifer.": dos siluetas, una con trompeta, otra brillante; ambas se apagan en negro.
  { at: 2.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[2.6, 540, 1000, 0.9], [5.5, 540, 1000, 1.0]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#04050A" />
      <g opacity={1 - io(t, 3.3, 3.9)}><Soft cx={300} cy={900} rx={300} ry={500} c={STEEL} o={0.4} /><Person x={300} y={1350} s={1} p={POSE.raise} rim={STEEL} robe /><path d="M330 800 L 460 700" stroke={GOLD} strokeWidth={14} strokeLinecap="round" /></g>
      <g opacity={io(t, 3.5, 3.9) * (1 - io(t, 4.9, 5.4))}><Soft cx={780} cy={900} rx={320} ry={520} c={GOLD} o={0.6} /><Person x={780} y={1350} s={1} p={POSE.stand} rim={GOLD} robe /></g>
    </Cam>
  </g>) },
  // 3 · 5.5–10.4 · "el único que la Biblia llama arcángel por su nombre: Miguel": revelación en contrapicado; las alas se abren.
  { at: 5.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[5.5, 540, 1300, 0.9], [10.4, 540, 1000, 0.75]]}>
      <Storm t={t} seed={302} />
      <GodRays x={540} y={-300} t={t} dir={Math.PI / 2} spread={0.8} n={10} c={HOT} o={0.5} />
      <Michael x={540} y={1500} s={1.15} t={t} open={io3(t, 6.0, 8.6)} sword={io(t, 8.8, 9.6)} />
      <Haze t={t} y={1600} c="#3A4A6A" o={0.5} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 9.4, 0.3) * 0.5} />
  </g>) },
  // 4 · 10.4–13.1 · "Y su historia da miedo": primer plano al casco en contraluz; trueno.
  { at: 10.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[10.4, 540, 380, 2.6], [13.1, 540, 380, 3.0]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#02030A" />
      <Michael x={540} y={1050} s={1} t={t} glow={0.6} />
    </Cam>
    <Lightning x={300} on={flashAt(t, 11.4, 0.4)} seed={7} />
  </g>) },
  // 5 · 13.1–17.1 · "el cielo entra en guerra. Apocalipsis 12": PLANO GENERAL, el cielo partido: luz azul arriba, rojo abajo.
  { at: 13.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[13.1, 540, 960, 0.5], [17.1, 540, 960, 0.6]]}>
      <Storm t={t} seed={303} />
      <path d={`M-900 1000 Q 540 ${900 + Math.sin(t) * 40} 1980 1000 L 1980 2800 L -900 2800 Z`} fill="#3A0606" opacity={0.85} />
      <Soft cx={540} cy={1000} rx={1600} ry={160} c="#FF5A30" o={0.5} />
      {Array.from({ length: 30 }, (_, i) => <Person key={i} x={-200 + rnd(i) * 1480} y={300 + rnd(i + 3) * 500} s={0.18} p={POSE.raise} rim={STEEL} fill="#DDE8FF" />)}
      <Lightning x={540} on={flashAt(t, 14.9, 0.4)} seed={3} />
    </Cam>
  </g>) },
  // 6 · 17.1–22.4 · "un dragón enorme, rojo, con siete cabezas y diez cuernos": el dragón surge en primer término, gigante.
  { at: 17.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[17.1, 540, 1300, 0.5], [22.4, 540, 1100, 0.62]]}>
      <Storm t={t} seed={304} red />
      <Dragon x={540} y={1700 - io3(t, 17.2, 19.0) * 300} s={1.1} t={t} jaw={io(t, 20.0, 20.6)} fire={io(t, 20.8, 21.6) * 0.6} />
      <Embers t={t} n={70} c="#FF6A30" />
    </Cam>
  </g>) },
  // 7 · 22.4–26.3 · "con su cola arrastra la tercera parte de las estrellas": la cola barre el cielo, estrellas caen como fuego.
  { at: 22.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[22.4, 540, 900, 0.6], [26.3, 540, 1000, 0.7]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#020208" />
      <Stars t={t} fall={io(t, 23.4, 25.6)} />
      <Dragon x={-200} y={1900} s={0.9} t={t} tail={io3(t, 22.6, 24.4)} />
    </Cam>
  </g>) },
  // 8 · 26.3–29.8 · "Del otro lado, Miguel y sus ángeles. Pelean.": Miguel al frente de un ejército de luz, cargan.
  { at: 26.3, draw: (lt, t) => { const c = io(t, 28.4, 29.8); return (<g>
    <Cam t={t} k={[[26.3, 540, 1000, 0.6], [29.8, 600, 900, 0.8]]}>
      <Storm t={t} seed={305} />
      {Array.from({ length: 40 }, (_, i) => <g key={i} transform={`translate(${c * 300} ${-c * 200})`}><Person x={-300 + rnd(i) * 1600} y={500 + rnd(i + 7) * 900} s={0.22 + rnd(i) * 0.12} p={POSE.raise} rim={STEEL} fill="#E8F0FF" /></g>)}
      <Michael x={540 + c * 200} y={1500 - c * 200} s={0.8} t={t} raise={c} />
    </Cam>
  </g>); } },
  // 9 · 29.8–32.3 · "Y el dragón… pierde": CHOQUE: espada contra el dragón, destello, impacto doble.
  { at: 29.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[29.8, 540, 960, 0.8, -3], [32.3, 540, 960, 0.95, 2]]}>
      <Storm t={t} seed={306} red />
      <Dragon x={600} y={1500} s={0.95} t={t} jaw={1} />
      <Michael x={460} y={1000} s={0.9} t={t} raise={1 - io(t, 30.6, 30.9)} />
      <Shock x={600} y={1100} p={io3(t, 30.8, 31.8)} c={HOT} r={1500} flat={0.4} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 30.8, 0.4) * 0.85} />
  </g>) },
  // 10 · 32.3–35.9 · "Lo arrojan a la tierra": PICADO: el dragón cae en llamas desde el cielo hacia la tierra.
  { at: 32.3, draw: (lt, t) => { const f = io(t, 32.4, 35.4); return (<g>
    <Cam t={t} k={[[32.3, 540, 900, 0.55], [35.9, 540, 1200, 0.6]]}>
      <CineSky t={t} top="#0A0A14" mid="#2A2030" low="#5A2A1A" c1={[0.2, 0.18, 0.2]} c2={[0.5, 0.3, 0.2]} seed={307} />
      <path d="M-900 2000 Q 540 1880 1980 2000 L 1980 2800 L -900 2800 Z" fill="#100806" />
      <g transform={`translate(${f * 200} ${-400 + f * 1700}) rotate(${f * 40} 540 900)`}><Dragon x={540} y={900} s={0.45} t={t} /><Soft cx={540} cy={700} rx={500} ry={300} c="#FF6A30" o={0.6} /></g>
      <Shock x={740} y={2000} p={io3(t, 35.0, 35.9)} c="#FF8A40" r={1200} flat={0.25} />
    </Cam>
  </g>); } },
  // 11 · 35.9–37.6 · "es Satanás": primerísimo plano a un ojo rojo de serpiente que se cierra en la oscuridad.
  { at: 35.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[35.9, 540, 960, 1.4], [37.6, 540, 960, 1.6]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#060102" />
      <Soft cx={540} cy={960} rx={380} ry={220} c={RED} o={0.5} />
      <ellipse cx={540} cy={960} rx={300} ry={150 * (1 - io(t, 36.8, 37.5)) + 2} fill="#E8301A" />
      <ellipse cx={540} cy={960} rx={40} ry={140 * (1 - io(t, 36.8, 37.5)) + 2} fill="#0A0202" />
    </Cam>
  </g>) },
  // 12 · 37.6–40.2 · "Pero aquí está lo que casi nadie sabe": SILENCIO; negro y una pluma blanca que cae lento.
  { at: 37.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[37.6, 540, 960, 1.0], [40.2, 540, 960, 1.15]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#010102" />
      <g transform={`translate(${540 + Math.sin(t * 2) * 80} ${500 + (t - 37.6) * 260}) rotate(${Math.sin(t * 2) * 25})`}><Soft cx={0} cy={0} rx={120} ry={120} c={STEEL} o={0.4} /><path d="M0 -90 Q 40 0 0 90 Q -40 0 0 -90 Z" fill="#F4F8FF" /><path d="M0 -90 L 0 110" stroke="#C8D8F0" strokeWidth={3} /></g>
    </Cam>
  </g>) },
  // 13 · 40.2–43.4 · "Ese mismo Miguel, el que sacó al diablo del cielo": Miguel de pie, en calma, alas recogidas, contraluz.
  { at: 40.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[40.2, 540, 1100, 0.8], [43.4, 540, 1050, 0.9]]}>
      <Storm t={t} seed={308} />
      <Michael x={540} y={1500} s={1.05} t={t} open={0.3} sword={0.6} raise={0} />
    </Cam>
  </g>) },
  // 14 · 43.4–46.3 · "discutió con él por el cuerpo de Moisés": monte en el desierto, el cuerpo envuelto sobre la roca; Miguel a un lado, una sombra del otro.
  { at: 43.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[43.4, 540, 1200, 0.6], [46.3, 540, 1150, 0.7]]}>
      <CineSky t={t} top="#0A0A14" mid="#3A2A2A" low="#A0603A" c1={[0.3, 0.24, 0.22]} c2={[0.7, 0.45, 0.3]} seed={309} />
      <path d="M-900 1500 L 200 900 L 540 1100 L 900 800 L 1980 1500 L 1980 2800 L -900 2800 Z" fill="#1A1008" />
      <path d="M380 1320 L 700 1320 L 680 1360 L 400 1360 Z" fill="#3A2A1A" /><path d="M410 1300 Q 540 1260 670 1300 L 670 1320 L 410 1320 Z" fill="#E8DCC0" />
      <Michael x={180} y={1420} s={0.5} t={t} open={0.4} sword={0} />
      <g><Soft cx={900} cy={1150} rx={240} ry={360} c="#000000" o={0.8} /><Person x={900} y={1420} s={0.9} p={POSE.angry} fill="#050203" rim="#7A1A10" /><circle cx={885} cy={1095} r={6} fill="#FF3A1A" /><circle cx={905} cy={1095} r={6} fill="#FF3A1A" /></g>
    </Cam>
  </g>) },
  // 15 · 46.3–48.3 · "y no se atrevió ni a insultarlo": Miguel baja la mirada y la espada; la sombra se acerca.
  { at: 46.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[46.3, 400, 1050, 1.3], [48.3, 420, 1050, 1.4]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0806" />
      <Soft cx={300} cy={900} rx={600} ry={700} c={STEEL} o={0.3} />
      <Michael x={300} y={1500} s={1} t={t} open={0.3} sword={0.3} raise={0} />
      <Soft cx={1000 - io(t, 46.4, 48.2) * 100} cy={1000} rx={400} ry={700} c="#000000" o={0.9} />
    </Cam>
  </g>) },
  // 16 · 48.3–51.4 · "Solo le dijo: El Señor te reprenda": un rayo de luz desde arriba cae entre ambos; la sombra retrocede.
  { at: 48.3, draw: (lt, t) => { const b = io3(t, 49.4, 50.2); return (<g>
    <Cam t={t} k={[[48.3, 540, 1100, 0.7], [51.4, 540, 1100, 0.8]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#060504" />
      <path d={`M${540 - 60 * b} -800 L ${540 + 60 * b} -800 L ${540 + 160 * b} 1500 L ${540 - 160 * b} 1500 Z`} fill={HOT} opacity={0.9 * b} />
      <Soft cx={540} cy={1400} rx={500 * b + 1} ry={200 * b + 1} c={HOT} o={b} />
      <Michael x={260} y={1500} s={0.8} t={t} open={0.3} sword={0.2} />
      <g transform={`translate(${b * 260} 0)`} opacity={1 - b * 0.6}><Person x={860} y={1500} s={1} p={POSE.fall} fill="#050203" rim="#7A1A10" /></g>
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 49.4, 0.4) * 0.6} />
  </g>); } },
  // 17 · 51.4–54.9 · "no peleó con su propia fuerza": la espada de Miguel se apaga; él, de rodillas, mira hacia arriba.
  { at: 51.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[51.4, 540, 1100, 1.0], [54.9, 540, 1050, 1.15]]}>
      <Storm t={t} seed={310} />
      <Michael x={540} y={1500} s={1} t={t} open={0.5} sword={1 - io(t, 51.8, 53.4)} glow={0.5} />
    </Cam>
  </g>) },
  // 18 · 54.9–57.7 · "Peleó con el nombre de Dios": un haz desde el cielo enciende de nuevo la espada, más brillante que nunca.
  { at: 54.9, draw: (lt, t) => { const r = io3(t, 55.4, 56.6); return (<g>
    <Cam t={t} k={[[54.9, 540, 1000, 0.85], [57.7, 540, 900, 0.95]]}>
      <Storm t={t} seed={311} />
      <GodRays x={540} y={-300} t={t} dir={Math.PI / 2} spread={0.5} n={10} c={HOT} o={r} />
      <Michael x={540} y={1500} s={1} t={t} open={1} sword={r * 1.2} raise={r} glow={1 + r} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 56.6, 0.3) * 0.5} />
  </g>); } },
  // 19 · 57.7–62.6 · "al final de los tiempos, Miguel se va a levantar otra vez": la tierra a oscuras; en el horizonte se levanta una figura gigante de luz.
  { at: 57.7, draw: (lt, t) => { const u = io3(t, 59.6, 62.2); return (<g>
    <Cam t={t} k={[[57.7, 540, 1300, 0.55], [62.6, 540, 1150, 0.62]]}>
      <CineSky t={t} top="#020208" mid="#0A0E1C" low="#3A3A4A" c1={[0.12, 0.14, 0.22]} c2={[0.34, 0.36, 0.46]} seed={312} />
      <Soft cx={540} cy={1500} rx={1400 * u + 1} ry={600 * u + 1} c={STEEL} o={0.5 * u} />
      <g transform={`translate(0 ${900 * (1 - u)})`}><Michael x={540} y={1700} s={1.2} t={t} open={u} sword={u} raise={0.3} /></g>
      <path d="M-900 1650 Q 540 1600 1980 1650 L 1980 2800 L -900 2800 Z" fill="#030306" />
      {Array.from({ length: 14 }, (_, i) => <rect key={i} x={-200 + i * 110} y={1600 - rnd(i) * 160} width={60} height={200} fill="#05060A" />)}
    </Cam>
  </g>); } },
  // 20 · 62.6–fin · "Si el ángel más fuerte no usa su propia fuerza… ¿por qué tú sigues peleando con la tuya?": una persona sola con los puños cerrados; detrás, la luz de Miguel (rima con el cuadro 1). Funde a negro.
  { at: 62.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[62.6, 540, 1300, 1.0], [68.6, 540, 1200, 1.2]]}>
      <Storm t={t} seed={313} />
      <g opacity={io(t, 65.6, 67.0)}><Michael x={540} y={1250} s={1.3} t={t} open={1} sword={1} glow={0.8} o={0.45} /></g>
      <path d="M-900 1700 L 1980 1700 L 1980 2800 L -900 2800 Z" fill="#05060A" />
      <Person x={540} y={1700} s={1.2} p={POSE.angry} rim={STEEL} />
      <Motes t={t} c={STEEL} n={40} rise={20} />
    </Cam>
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 68.1, 68.6)} />
  </g>) },
];

export const { C: ZKMiguel, total: ZK53_TOTAL } = makeFilm({
  worlds, W, voice: "zk53/voz.mp3", songVol: 0, cine: true, hits: [0.05, 30.8, 49.4],
  keys: ["angel", "poderoso", "biblia", "gabriel", "lucifer", "arcangel", "miguel", "miedo", "guerra", "apocalipsis", "dragon", "rojo", "siete", "cabezas", "diez", "cuernos", "cola", "estrellas", "pelean", "pierde", "tierra", "satanas", "nadie", "diablo", "moises", "insultarlo", "reprenda", "fuerza", "dios", "daniel", "levantar", "tuya"],
});
