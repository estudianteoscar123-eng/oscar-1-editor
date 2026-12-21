import React from "react";
import d from "../../public/zk58/voz.json";
import { makeFilm, World, Cam, Person, POSE, io, io3, rnd, flashAt, Dust, Stars, City, Sheep, Fire, Embers, walkPose } from "./ZKC";
import { Hand, Shock } from "./ZKC2";
import { CineSky, GodRays, Motes, Soft, CineBust } from "./CineFX";

// ZK58 · ¿Cómo era la serpiente del Edén antes de la maldición? (Génesis 3:1, 3:14; Ezequiel 28:13-14; Apocalipsis 12:9).
// Método Víctor: pregunta + el ser brillante en el cuadro 1; enemigo = la culebra de cuento; "¿y sabes lo peor?" con silencio;
// la respuesta (llegó brillando) se guarda para el final; segunda persona + CTA de compartir.
// Cine: el ser es la ÚNICA fuente de luz (bronce + gemas); la culebra de cuento es plana y verde (el contraste ES el mensaje);
// la sombra revela lo que el cuerpo esconde; rima final: el mismo brillo vuelve en la ciudad de hoy.
// Paleta: noche verde-azul del jardín + bronce/oro; gemas de colores solo en el ser; rojo solo en el Apocalipsis.
const W = d as { w: string; s: number; e: number }[];
const BRONZE = "#D89A4A", GOLD = "#FFD48A", HOT = "#FFF1D0", NIGHT = "#06110F";
const GEMS = ["#FF3B4E", "#FFD23A", "#F4F8FF", "#3BE08A", "#3A7BFF", "#B24BFF", "#FF8A2A", "#2AE0D0", "#FF4FA8"];

// el ser del Edén: serpiente erguida de bronce pulido, escamas-gema, alas de luz, cabeza de dragón con corona de rayos.
// legs = patas (antes de la maldición); curse 0→1 = pierde alas/brillo y cae al polvo, oscura.
const Being: React.FC<{ x: number; y: number; s?: number; t: number; glow?: number; legs?: number; curse?: number; gems?: number; crest?: number; mouth?: number; eye?: number; lean?: number; wings?: number }> = ({ x, y, s = 1, t, glow = 1, legs = 0, curse = 0, gems = 1, crest = 1, mouth = 0, eye = 1, lean = 0, wings = 1 }) => {
  const N = 60, H = 1050 * (1 - curse * 0.93), L = 900 * curse, dark = curse > 0.5;
  const pts = Array.from({ length: N }, (_, i) => {
    const u = i / (N - 1);
    const sw = Math.sin(u * Math.PI * 2.1 + t * 1.6) * 120 * (1 - u * 0.5) * (1 - curse) + Math.sin(u * 9 + t * 3) * 40 * curse;
    return { x: sw + u * L + lean * u * u * 260, y: -u * H + (curse ? Math.sin(u * 12 + t * 4) * 14 : 0), r: (78 - u * 40) * (1 - curse * 0.4), u };
  });
  const hd = pts[N - 1], wp = pts[Math.round(0.74 * (N - 1))], wg = wings * (1 - curse);
  const col = (u: number) => dark ? "#1C1A12" : `rgb(${Math.round(150 + u * 90)},${Math.round(86 + u * 70)},${Math.round(30 + u * 40)})`;
  const ang = (i: number) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)]; return Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI; };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Soft cx={0} cy={-H * 0.6} rx={700} ry={900} c={GOLD} o={0.42 * glow * (1 - curse)} />
      {wg > 0 && [-1, 1].map((sd) => <g key={sd} transform={`translate(${wp.x} ${wp.y}) scale(${sd} 1) rotate(${-8 + Math.sin(t * 2.2) * 6})`} opacity={wg}>
        <Soft cx={300} cy={-160} rx={420} ry={300} c={GOLD} o={0.35 * glow} />
        {Array.from({ length: 9 }, (_, k) => { const a = -0.15 - k * 0.16, len = 560 - k * 34; return <path key={k} d={`M20 0 Q ${Math.cos(a) * len * 0.5} ${Math.sin(a) * len * 0.5 - 60} ${Math.cos(a) * len} ${Math.sin(a) * len}`} stroke={k % 2 ? GOLD : HOT} strokeWidth={22 - k * 1.6} strokeLinecap="round" fill="none" opacity={0.55 + 0.4 * glow * (k % 2 ? 0.6 : 1)} />; })}
      </g>)}
      {legs > 0 && [0.22, 0.4].map((lu, k) => { const p = pts[Math.round(lu * (N - 1))]; return [-1, 1].map((sd) => {
        const ph = t * 5 + k * Math.PI + (sd > 0 ? Math.PI : 0);
        const kx = p.x + sd * 70 + Math.sin(ph) * 50, ky = p.y + 160, fx = p.x + sd * 50 + Math.sin(ph) * 90, fy = -Math.max(0, Math.cos(ph)) * 30;
        return <path key={`${k}${sd}`} d={`M${p.x} ${p.y} L ${kx} ${ky} L ${fx} ${fy}`} stroke="#9A6424" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={legs} />;
      }); })}
      {pts.slice(0, -1).map((p, i) => <path key={i} d={`M${p.x} ${p.y} L ${pts[i + 1].x} ${pts[i + 1].y}`} stroke={col(p.u)} strokeWidth={p.r * 2} strokeLinecap="round" />)}
      {pts.slice(0, -1).map((p, i) => <path key={`h${i}`} d={`M${p.x - p.r * 0.35} ${p.y} L ${pts[i + 1].x - pts[i + 1].r * 0.35} ${pts[i + 1].y}`} stroke={HOT} strokeWidth={p.r * 0.45} strokeLinecap="round" opacity={(0.25 + 0.4 * (0.5 + 0.5 * Math.sin(t * 2.4 - p.u * 8))) * glow * (1 - curse)} />)}
      {pts.map((p, i) => i % 2 === 0 && i < N - 3 && <g key={`s${i}`} transform={`translate(${p.x} ${p.y}) rotate(${ang(i) + 90})`}>
        <path d={`M${-p.r * 0.75} ${-p.r * 0.1} L 0 ${p.r * 0.32} L ${p.r * 0.75} ${-p.r * 0.1}`} stroke={dark ? "#0A0906" : "#6A3A10"} strokeWidth={4} fill="none" opacity={0.7} />
        {gems > 0 && i % 6 === 2 && <g opacity={gems * (1 - curse)}><Soft cx={0} cy={0} rx={p.r * 0.9} ry={p.r * 0.9} c={GEMS[(i / 2) % 9]} o={0.7} /><path d={`M0 ${-p.r * 0.42} L ${p.r * 0.3} 0 L 0 ${p.r * 0.42} L ${-p.r * 0.3} 0 Z`} fill={GEMS[(i / 2) % 9]} stroke={HOT} strokeWidth={3} /></g>}
      </g>)}
      <g transform={`translate(${hd.x} ${hd.y}) rotate(${curse * 80 + lean * 25})`}>
        {crest > 0 && Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + (i - 6) * 0.22; const len = 210 + (i % 2) * 90 + Math.sin(t * 3 + i) * 16; return <path key={i} d={`M0 -30 L ${Math.cos(a) * len} ${Math.sin(a) * len - 30}`} stroke={i % 2 ? GOLD : HOT} strokeWidth={11 - Math.abs(i - 6) * 0.8} strokeLinecap="round" opacity={crest * glow * (1 - curse)} />; })}
        <path d={`M-74 10 L -66 -70 Q -40 -130 0 -140 Q 40 -130 66 -70 L 74 10 Q 46 ${70 + mouth * 30} 0 ${96 + mouth * 40} Q -46 ${70 + mouth * 30} -74 10 Z`} fill={dark ? "#1C1A12" : "#E8B060"} stroke={dark ? "#0A0906" : "#7A4A18"} strokeWidth={5} />
        <path d="M-66 -70 L -96 -120 L -40 -96 M66 -70 L 96 -120 L 40 -96" stroke={dark ? "#0A0906" : "#B87A30"} strokeWidth={12} strokeLinejoin="round" fill={dark ? "#1C1A12" : "#C88A3A"} />
        <path d="M0 -130 L 0 40" stroke={HOT} strokeWidth={8} opacity={0.5 * glow * (1 - curse)} />
        {mouth > 0 && <path d={`M-30 66 Q 0 ${66 + mouth * 60} 30 66`} fill="#1A0804" />}
        {[-1, 1].map((sd) => <g key={sd}><path d={`M${sd * 14} -36 L ${sd * 54} -50 L ${sd * 50} -26 Z`} fill={HOT} opacity={eye} /><path d={`M${sd * 34} -48 L ${sd * 34} -28`} stroke="#120802" strokeWidth={4} opacity={eye} /><Soft cx={sd * 36} cy={-38} rx={70} ry={44} c={GOLD} o={0.7 * eye * glow} /></g>)}
      </g>
    </g>
  );
};
// la culebra "de cuento": plana, verde, ojos de caricatura, sobre una página de libro infantil.
const Storybook: React.FC<{ t: number; burn?: number; crumple?: number }> = ({ t, burn = 0, crumple = 0 }) => (
  <g transform={`translate(540 980) scale(${1 - crumple * 0.6}) rotate(${crumple * 18})`}>
    <rect x={-470} y={-640} width={940} height={1280} rx={18} fill="#F2E6C8" stroke="#B89A60" strokeWidth={10} />
    <rect x={-430} y={-600} width={860} height={1200} fill="none" stroke="#C8A86A" strokeWidth={4} strokeDasharray="18 10" />
    <circle cx={260} cy={-420} r={70} fill="#FFD04A" />
    <path d="M-430 380 Q -100 300 430 380 L 430 600 L -430 600 Z" fill="#8FD06A" />
    <path d={`M-300 300 C -200 ${200 + Math.sin(t * 4) * 20} -60 ${380 - Math.sin(t * 4) * 20} 60 280 S 260 ${200 + Math.sin(t * 4 + 1) * 20} 300 120`} stroke="#3FB04A" strokeWidth={70} strokeLinecap="round" fill="none" />
    <path d={`M-300 300 C -200 ${200 + Math.sin(t * 4) * 20} -60 ${380 - Math.sin(t * 4) * 20} 60 280 S 260 ${200 + Math.sin(t * 4 + 1) * 20} 300 120`} stroke="#1E5A22" strokeWidth={6} strokeLinecap="round" fill="none" />
    <ellipse cx={310} cy={100} rx={70} ry={52} fill="#3FB04A" stroke="#1E5A22" strokeWidth={6} />
    {[290, 340].map((ex) => <g key={ex}><circle cx={ex} cy={80} r={18} fill="#fff" stroke="#1E5A22" strokeWidth={4} /><circle cx={ex + 4} cy={82} r={8} fill="#111" /></g>)}
    <path d="M370 120 l 40 6 l 14 -12 M410 126 l 14 10" stroke="#E0303A" strokeWidth={6} fill="none" />
    {burn > 0 && <g>
      <path d={`M-470 640 L 470 640 L 470 ${640 - burn * 1300} Q 200 ${600 - burn * 1300} 0 ${660 - burn * 1300} Q -260 ${600 - burn * 1300} -470 ${650 - burn * 1300} Z`} fill="#050403" />
      <path d={`M470 ${640 - burn * 1300} Q 200 ${600 - burn * 1300} 0 ${660 - burn * 1300} Q -260 ${600 - burn * 1300} -470 ${650 - burn * 1300}`} stroke="#FF8A2A" strokeWidth={14} fill="none" opacity={burn < 1 ? 1 : 0} />
    </g>}
  </g>
);
// el árbol del conocimiento: tronco retorcido y fruto que brilla.
const Tree: React.FC<{ x: number; y: number; s?: number; t: number; fruit?: number; rim?: string }> = ({ x, y, s = 1, t, fruit = 0.6, rim = GOLD }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-60 0 C -40 -300 -120 -500 -40 -760 L 40 -760 C 100 -500 50 -300 70 0 Z" fill="#0A0F0C" stroke={rim} strokeWidth={3} strokeOpacity={0.4} />
    {[[-1, 0.8], [1, 0.9], [-1, 1.1]].map(([sd, k], i) => <path key={i} d={`M0 ${-600 - i * 60} Q ${sd * 200} ${-760 - i * 40} ${sd * 380 * k} ${-820 - i * 30}`} stroke="#0A0F0C" strokeWidth={34 - i * 8} fill="none" strokeLinecap="round" />)}
    {Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(rnd(i + 11) - 0.5) * 900} cy={-860 - rnd(i + 5) * 380} r={120 + rnd(i) * 90} fill="#0B1A14" opacity={0.95} />)}
    {[[-220, -820], [160, -900], [-40, -1040], [300, -760]].map(([fx, fy], i) => <g key={i}><Soft cx={fx} cy={fy} rx={90} ry={90} c="#FF7A4A" o={fruit * (0.6 + 0.3 * Math.sin(t * 2 + i))} /><circle cx={fx} cy={fy} r={26} fill="#E8402A" opacity={fruit} /></g>)}
  </g>
);
// jardín de noche: cielo, colinas, río que brilla y hojas en primer plano.
const Garden: React.FC<{ t: number; seed: number; warm?: number }> = ({ t, seed, warm = 0 }) => (
  <g>
    <CineSky t={t} top="#020807" mid={warm ? "#2A3A2A" : "#0C2420"} low={warm ? "#8A7A4A" : "#2A5A4A"} c1={[0.1, 0.22, 0.2]} c2={[0.3 + warm * 0.4, 0.5, 0.42]} seed={seed} speed={4} />
    <Stars t={t} n={60} h={700} />
    <path d="M-800 1350 Q 0 1200 540 1300 T 1880 1280 L 1880 2700 L -800 2700 Z" fill="#071512" />
    <path d="M-800 1520 Q 300 1460 1880 1560 L 1880 1600 Q 300 1500 -800 1560 Z" fill="#5AA8A0" opacity={0.25 + 0.1 * Math.sin(t * 2)} />
    <path d="M-800 1600 L 1880 1600 L 1880 2700 L -800 2700 Z" fill="#040C0A" />
    {Array.from({ length: 16 }, (_, i) => { const lx = -200 + rnd(i + seed) * 1500, h = 220 + rnd(i + 3) * 260; return <path key={i} d={`M${lx} 2000 Q ${lx - 60 + Math.sin(t + i) * 10} ${2000 - h * 0.6} ${lx + 30} ${2000 - h} Q ${lx + 40} ${2000 - h * 0.5} ${lx + 30} 2000 Z`} fill="#030806" />; })}
  </g>
);
const Beast: React.FC<{ x: number; y: number; s?: number; kind: "lion" | "deer" | "bird"; o?: number }> = ({ x, y, s = 1, kind, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    {kind === "lion" && <g><ellipse cx={0} cy={-110} rx={170} ry={70} fill="#030806" /><circle cx={150} cy={-160} r={80} fill="#030806" />{[-120, -60, 80, 130].map((lx) => <rect key={lx} x={lx} y={-80} width={26} height={80} fill="#030806" />)}<path d="M-170 -120 Q -260 -180 -240 -60" stroke="#030806" strokeWidth={14} fill="none" /></g>}
    {kind === "deer" && <g><ellipse cx={0} cy={-150} rx={130} ry={55} fill="#030806" /><path d="M110 -180 L 170 -300 L 200 -290 L 150 -170 Z" fill="#030806" />{[-90, -40, 60, 100].map((lx) => <rect key={lx} x={lx} y={-110} width={16} height={110} fill="#030806" />)}<path d="M180 -300 L 150 -420 M180 -300 L 240 -410 M160 -360 L 120 -390 M220 -360 L 260 -380" stroke="#030806" strokeWidth={9} /></g>}
    {kind === "bird" && <path d="M-80 0 Q -40 -40 0 0 Q 40 -40 80 0" stroke="#030806" strokeWidth={10} fill="none" />}
  </g>
);
// letras hebreas נחש dibujadas a mano (de izquierda a derecha en pantalla: ש ח נ), de bronce que brilla.
const Nachash: React.FC<{ x: number; y: number; s?: number; t: number; heat?: number; o?: number }> = ({ x, y, s = 1, t, heat = 0, o = 1 }) => {
  const st = { stroke: heat > 0.5 ? HOT : BRONZE, strokeWidth: 34, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <Soft cx={0} cy={0} rx={520} ry={260} c={GOLD} o={0.25 + heat * 0.5} />
      <g transform="translate(-300 0)"><path d="M-80 -110 L -80 60 Q -80 110 -30 110 L 70 110 Q 110 110 110 60 L 110 -110 M15 -110 L 15 40" {...st} /></g>
      <g transform="translate(0 0)"><path d="M-90 -110 L 90 -110 Q 110 -110 110 -80 L 110 110 M-80 -110 L -80 110" {...st} /></g>
      <g transform="translate(280 0)"><path d="M-40 -110 L 30 -110 Q 60 -110 60 -80 L 60 110 L -50 110" {...st} /></g>
      <rect x={-420 + ((t * 420) % 1300)} y={-160} width={60} height={320} fill={HOT} opacity={0.18 + heat * 0.2} transform="skewX(-20)" />
    </g>
  );
};
const Scroll: React.FC<{ x: number; y: number; s?: number; open: number; t: number }> = ({ x, y, s = 1, open, t }) => {
  const w = 60 + open * 760;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Soft cx={0} cy={0} rx={w * 0.7} ry={420} c={GOLD} o={0.35 * open} />
      <rect x={-w / 2} y={-360} width={w} height={720} fill="#D8C090" />
      {Array.from({ length: 11 }, (_, i) => <rect key={i} x={-w / 2 + 50} y={-300 + i * 56} width={Math.max(0, w - 100) * (0.6 + rnd(i) * 0.4)} height={14} rx={7} fill="#6A3A1A" opacity={0.55 * open} />)}
      {[-1, 1].map((sd) => <rect key={sd} x={sd * w / 2 - 30} y={-400} width={60} height={800} rx={30} fill="#8A5A2A" stroke="#4A2A10" strokeWidth={6} />)}
    </g>
  );
};

const worlds: World[] = [
  // 1 · 0–4.28 · GANCHO: el ser de bronce erguido junto al árbol, cresta de luz, escamas-gema; la cámara avanza hacia sus ojos.
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 540, 1000, 1.0], [4.28, 540, 820, 1.22]]}>
      <Garden t={t} seed={581} />
      <Tree x={250} y={1640} s={1.1} t={t} />
      <Being x={600} y={1650} s={1.05} t={t} />
      <Motes t={t} c={GOLD} n={50} rise={30} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={flashAt(t, 0.05, 0.3) * 0.35} />
  </g>) },
  // 2 · 4.28–6.32 · "Te la pintaron como una culebra": página de cuento infantil, culebra verde de caricatura (el enemigo).
  { at: 4.28, draw: (lt, t) => (<g>
    <rect width={1080} height={1920} fill="#2A2418" />
    <Cam t={t} k={[[4.28, 540, 980, 1.08, -2], [6.32, 540, 980, 1.0, 1]]}><Storybook t={t} /></Cam>
  </g>) },
  // 3 · 6.32–9.18 · "Pero en la Biblia… no se arrastraba": la página se quema hacia arriba; detrás, en la oscuridad, el ser se alza.
  { at: 6.32, draw: (lt, t) => { const up = io3(t, 7.0, 8.8); return (<g>
    <Cam t={t} k={[[6.32, 540, 1100, 0.9], [9.18, 540, 1000, 1.0]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NIGHT} />
      <Being x={540} y={1750} s={0.4 + up * 0.75} t={t} glow={up} />
      <Embers t={t} n={40} c="#FFB060" />
    </Cam>
    <g opacity={1 - io(t, 7.6, 8.4)}><Storybook t={t} burn={io(t, 6.4, 7.9)} /></g>
  </g>); } },
  // 4 · 9.18–10.74 · "Fíjate en el castigo": desde arriba baja una luz blanca sobre el jardín; el ser mira hacia arriba.
  { at: 9.18, draw: (lt, t) => (<g>
    <Cam t={t} k={[[9.18, 540, 1200, 0.72], [10.74, 540, 1150, 0.78]]}>
      <Garden t={t} seed={582} />
      <GodRays x={540} y={-300} t={t} dir={Math.PI / 2} spread={0.35} n={10} c="#F4F8FF" o={0.5 * io(t, 9.2, 10.2)} />
      <Tree x={200} y={1640} s={0.8} t={t} />
      <Being x={620} y={1650} s={0.8} t={t} lean={-0.6} />
    </Cam>
  </g>) },
  // 5 · 10.74–14.1 · "Sobre tu pecho andarás, y polvo comerás": la luz golpea; el ser cae al suelo, se apaga, el polvo se levanta.
  { at: 10.74, draw: (lt, t) => { const c = io3(t, 11.0, 12.6); return (<g>
    <Cam t={t} k={[[10.74, 480, 1150, 1.0, 0], [11.6, 500, 1280, 1.15, 2], [14.1, 420, 1500, 1.5, 0]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#101814" />
      <Soft cx={540} cy={1400} rx={900} ry={600} c="#F4F8FF" o={0.25 * (1 - io(t, 12.0, 14.0))} />
      <path d="M-800 1650 L 1880 1650 L 1880 2700 L -800 2700 Z" fill="#5A4A34" />
      <Being x={300 - c * 200} y={1650} s={0.9} t={t} curse={c} glow={1 - c} legs={(1 - c) * 0.9} crest={1 - c} />
      <Dust t={t} n={70} c="#B8A07A" cx={540} cy={1600} r={100 + c * 500} />
      <Shock x={540} y={1650} p={io3(t, 11.0, 11.9)} c="#F4F8FF" r={900} flat={0.2} />
    </Cam>
    <rect width={1080} height={1920} fill="#F4F8FF" opacity={flashAt(t, 10.95, 0.4) * 0.8} />
  </g>); } },
  // 6 · 14.1–15.96 · "Si ese fue el castigo…": plano cenital del polvo: el rastro ondulado que deja al arrastrarse.
  { at: 14.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[14.1, 540, 960, 1.2, 0], [15.96, 540, 960, 1.35, 6]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#6A5A40" />
      {Array.from({ length: 200 }, (_, i) => <circle key={i} cx={rnd(i) * 1600 - 260} cy={rnd(i + 9) * 2400 - 240} r={2 + rnd(i + 3) * 5} fill="#8A7454" />)}
      <path d={`M540 -300 ${Array.from({ length: 12 }, (_, i) => `Q ${540 + (i % 2 ? 1 : -1) * 220} ${-300 + i * 220 + 110} 540 ${-300 + (i + 1) * 220}`).join(" ")}`} stroke="#1E1810" strokeWidth={70} fill="none" strokeLinecap="round" strokeDasharray={7000} strokeDashoffset={7000 - io(t, 14.1, 15.8) * 7000} />
      <Soft cx={540} cy={960} rx={600} ry={900} c="#000" o={0.35} />
    </Cam>
  </g>) },
  // 7 · 15.96–16.92 · "antes caminaba": a contraluz, la silueta del ser caminando erguido sobre patas.
  { at: 15.96, draw: (lt, t) => (<g>
    <Cam t={t} k={[[15.96, 520, 1150, 0.85], [16.92, 600, 1150, 0.88]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0C1A16" />
      <Soft cx={540} cy={1200} rx={800} ry={500} c={GOLD} o={0.55} />
      <path d="M-800 1640 L 1880 1640 L 1880 2700 L -800 2700 Z" fill="#020504" />
      <Being x={300 + (t - 15.96) * 320} y={1640} s={0.7} t={t * 1.4} legs={1} glow={0.5} />
    </Cam>
  </g>) },
  // 8 · 16.92–18.84 · "O algo peor": negro total; dos ojos enormes se abren. Silencio.
  { at: 16.92, draw: (lt, t) => { const o = io3(t, 17.3, 17.9); return (<g>
    <rect width={1080} height={1920} fill="#010202" />
    {[-1, 1].map((sd) => <g key={sd}><ellipse cx={540 + sd * 190} cy={900} rx={120} ry={70 * o + 1} fill={HOT} /><ellipse cx={540 + sd * 190} cy={900} rx={16} ry={60 * o + 1} fill="#120802" /><Soft cx={540 + sd * 190} cy={900} rx={320} ry={200} c={GOLD} o={0.5 * o} /></g>)}
  </g>); } },
  // 9 · 18.84–20.14 · "Además, hablaba": primer plano de la cabeza; la boca se mueve y salen anillos de sonido dorados.
  { at: 18.84, draw: (lt, t) => (<g>
    <Cam t={t} k={[[18.84, 640, 600, 1.9], [20.14, 640, 620, 2.05]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill={NIGHT} />
      <Being x={540} y={1650} s={1.0} t={t} mouth={0.5 + 0.5 * Math.sin(t * 18)} />
      {[0, 1, 2].map((i) => { const p = ((t - 18.84) * 1.3 + i / 3) % 1; return <ellipse key={i} cx={760} cy={640} rx={60 + p * 360} ry={40 + p * 240} fill="none" stroke={GOLD} strokeWidth={6} opacity={1 - p} />; })}
    </Cam>
  </g>) },
  // 10 · 20.14–23.96 · "Y Eva no se asustó. Como si fuera normal": plano a dos: Eva tranquila frente al ser, junto al árbol.
  { at: 20.14, draw: (lt, t) => (<g>
    <Cam t={t} k={[[20.14, 500, 1250, 0.82], [23.96, 560, 1220, 0.92]]}>
      <Garden t={t} seed={583} />
      <Tree x={560} y={1640} s={0.95} t={t} fruit={0.8} />
      <Being x={780} y={1650} s={0.72} t={t} lean={-0.8} mouth={t < 22 ? 0.5 + 0.5 * Math.sin(t * 16) : 0} />
      <Person x={290} y={1660} s={1.05} p={POSE.stand} robe rim={GOLD} fill="#06100C" />
    </Cam>
  </g>) },
  // 11 · 23.96–27.66 · "la más astuta de todos los animales del campo": plano general del campo; animales en sombra, solo ella brilla.
  { at: 23.96, draw: (lt, t) => (<g>
    <Cam t={t} k={[[23.96, 540, 1250, 0.62], [27.66, 560, 1250, 0.7]]}>
      <Garden t={t} seed={584} warm={0.4} />
      <Beast x={120} y={1620} s={0.9} kind="lion" /><Beast x={860} y={1620} s={0.85} kind="deer" />
      <Sheep x={300} y={1640} s={0.55} rim="#2A4A40" c="#0A1410" /><Sheep x={1000} y={1650} s={0.5} flip rim="#2A4A40" c="#0A1410" />
      {[0, 1, 2].map((i) => <Beast key={i} x={300 + i * 200 + ((t - 23.96) * 60) % 200} y={700 + i * 60} s={0.8} kind="bird" />)}
      <Being x={560} y={1640} s={0.55} t={t} />
    </Cam>
  </g>) },
  // 12 · 27.66–30.14 · "Pero no era un animal": los animales se desvanecen; su sombra en la roca no es de serpiente: alas y cuernos.
  { at: 27.66, draw: (lt, t) => { const sh = io3(t, 28.0, 29.4); return (<g>
    <Cam t={t} k={[[27.66, 540, 1150, 0.82], [30.14, 540, 1050, 0.92]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A1410" />
      <rect x={-400} y={200} width={1880} height={1450} fill="#4A5A4A" /><Soft cx={540} cy={1300} rx={800} ry={700} c={GOLD} o={0.45} />
      <g opacity={sh} transform={`translate(540 1500) scale(${0.8 + sh * 0.5})`}>
        <path d="M0 -1150 L -60 -1260 L -20 -1120 M0 -1150 L 60 -1260 L 20 -1120" stroke="#020403" strokeWidth={30} fill="none" />
        <ellipse cx={0} cy={-1060} rx={90} ry={110} fill="#020403" />
        <path d="M-60 -960 Q -700 -1300 -900 -700 Q -600 -820 -500 -600 Q -300 -800 -60 -700 Z M60 -960 Q 700 -1300 900 -700 Q 600 -820 500 -600 Q 300 -800 60 -700 Z" fill="#020403" />
        <path d="M-90 -960 L 90 -960 L 140 0 L -140 0 Z" fill="#020403" />
      </g>
      <Being x={540} y={1650} s={0.6} t={t} glow={1.2} />
      <path d="M-800 1650 L 1880 1650 L 1880 2700 L -800 2700 Z" fill="#040A08" />
    </Cam>
  </g>); } },
  // 13 · 30.14–32.56 · "En el Apocalipsis se revela su nombre": un rollo antiguo se abre entre estrellas, con luz.
  { at: 30.14, draw: (lt, t) => (<g>
    <Cam t={t} k={[[30.14, 540, 960, 0.9], [32.56, 540, 960, 1.05]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#04040C" />
      <Stars t={t} n={140} h={1920} />
      <Scroll x={540} y={960} s={1.0} open={io3(t, 30.3, 31.9)} t={t} />
    </Cam>
  </g>) },
  // 14 · 32.56–37.0 · "La serpiente antigua, que se llama Diablo y Satanás": el ser enroscado ocupando el cielo rojo; ojos sobre la ciudad dormida.
  { at: 32.56, draw: (lt, t) => (<g>
    <Cam t={t} k={[[32.56, 540, 1000, 0.55], [37.0, 540, 900, 0.7]]}>
      <CineSky t={t} top="#0A0204" mid="#4A0A10" low="#A0281A" c1={[0.3, 0.04, 0.06]} c2={[0.7, 0.18, 0.1]} seed={585} speed={10} />
      <Being x={540} y={2100} s={1.8} t={t * 0.6} glow={0.7} gems={0.4} />
      <City x={540} y={2000} s={1.2} t={t} lit={0.3} />
      <Embers t={t} n={60} c="#FF6A3A" />
    </Cam>
  </g>) },
  // 15 · 37.0–37.88 · "¿Y sabes lo peor?": SILENCIO. Una sola escama de bronce en la oscuridad; un destello la recorre.
  { at: 37.0, draw: (lt, t) => (<g>
    <rect width={1080} height={1920} fill="#010101" />
    <Cam t={t} k={[[37.0, 540, 960, 1.0], [37.88, 540, 960, 1.12]]}>
      <path d="M540 700 Q 760 900 540 1240 Q 320 900 540 700 Z" fill="#5A3A14" stroke={BRONZE} strokeWidth={6} />
      <path d={`M${420 + (t - 37) * 300} 700 l 60 0 l -120 560 l -60 0 Z`} fill={HOT} opacity={0.35} />
    </Cam>
  </g>) },
  // 16 · 37.88–40.92 · "En hebreo, serpiente se dice nachash": las letras נחש aparecen grabadas en bronce.
  { at: 37.88, draw: (lt, t) => (<g>
    <rect width={1080} height={1920} fill="#0A0604" />
    <Cam t={t} k={[[37.88, 540, 960, 1.1], [40.92, 540, 960, 1.0]]}>
      <Nachash x={540} y={960} s={1.0} t={t} o={io(t, 37.95, 38.6)} />
      <Embers t={t} n={30} c={GOLD} />
    </Cam>
  </g>) },
  // 17 · 40.92–45.44 · "viene de una raíz que significa brillar, como el bronce": las letras se ponen al rojo y brillan; bronce fundido.
  { at: 40.92, draw: (lt, t) => { const h = io3(t, 41.6, 43.6); return (<g>
    <rect width={1080} height={1920} fill="#0A0604" />
    <Cam t={t} k={[[40.92, 540, 960, 1.0], [45.44, 540, 980, 1.25]]}>
      <Soft cx={540} cy={1500} rx={900} ry={400} c="#FF7A2A" o={0.4 * h} />
      <path d={`M-300 ${1700 - h * 300} Q 540 ${1640 - h * 320 + Math.sin(t * 3) * 20} 1380 ${1700 - h * 300} L 1380 2400 L -300 2400 Z`} fill="#FF9A3A" opacity={0.9} />
      <path d={`M-300 ${1720 - h * 300} Q 540 ${1660 - h * 320 + Math.sin(t * 3) * 20} 1380 ${1720 - h * 300}`} stroke={HOT} strokeWidth={8} fill="none" />
      <Nachash x={540} y={960} s={1.0} t={t} heat={h} />
      <Motes t={t} c="#FFB060" n={50} rise={80} />
    </Cam>
  </g>); } },
  // 18 · 45.44–48.18 · "El profeta Ezequiel describe a alguien que estuvo en el Edén": el profeta de perfil, iluminado por la visión.
  { at: 45.44, draw: (lt, t) => (<g>
    <Cam t={t} k={[[45.44, 540, 1000, 1.0], [48.18, 520, 980, 1.1]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#080A10" />
      <Soft cx={900} cy={700} rx={600} ry={600} c={GOLD} o={0.5} />
      <CineBust x={420} y={1300} s={1.5} key={GOLD} beard longHair />
      <Motes t={t} c={GOLD} n={30} rise={20} />
    </Cam>
  </g>) },
  // 19 · 48.18–52.80 · "cubierto de piedras preciosas, brillando como fuego": el ser cubierto de gemas entre piedras de fuego que giran.
  { at: 48.18, draw: (lt, t) => (<g>
    <Cam t={t} k={[[48.18, 540, 1100, 0.7], [52.8, 540, 950, 0.95]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#05040A" />
      {Array.from({ length: 9 }, (_, i) => { const a = i / 9 * Math.PI * 2 + t * 0.7; return <g key={i}><Soft cx={540 + Math.cos(a) * 620} cy={1000 + Math.sin(a) * 260} rx={110} ry={110} c={GEMS[i]} o={0.7} /><Fire x={540 + Math.cos(a) * 620} y={1040 + Math.sin(a) * 260} s={0.25} t={t + i} /></g>; })}
      <Being x={540} y={1750} s={1.0} t={t} gems={1} glow={1.4} />
      <Motes t={t} c={HOT} n={40} rise={40} />
    </Cam>
  </g>) },
  // 20 · 52.80–54.36 · "No era una culebra": la culebra de cuento se arruga y se quema.
  { at: 52.8, draw: (lt, t) => (<g>
    <rect width={1080} height={1920} fill="#0A0604" />
    <Storybook t={t} crumple={io3(t, 52.9, 54.2)} burn={io(t, 53.2, 54.3)} />
  </g>) },
  // 21 · 54.36–58.66 · "Era algo hermoso. Brillante. Imposible de ignorar": plano heroico; dos estallidos de luz en "Brillante" e "Imposible".
  { at: 54.36, draw: (lt, t) => (<g>
    <Cam t={t} k={[[54.36, 540, 1100, 0.8], [55.7, 540, 900, 1.0], [57.06, 540, 780, 1.2], [58.66, 540, 760, 1.3]]}>
      <Garden t={t} seed={586} />
      <GodRays x={540} y={700} t={t} dir={-Math.PI / 2} spread={2.6} n={16} c={GOLD} o={0.5 + io(t, 55.6, 57.2) * 0.4} />
      <Being x={540} y={1700} s={1.0} t={t} glow={1.2 + io(t, 55.6, 57.2) * 0.6} />
    </Cam>
    <rect width={1080} height={1920} fill={HOT} opacity={(flashAt(t, 55.7, 0.4) + flashAt(t, 57.06, 0.4)) * 0.45} />
  </g>) },
  // 22 · 58.66–60.66 · "Por eso Eva se acercó": Eva camina hacia la luz; su silueta se recorta contra el brillo.
  { at: 58.66, draw: (lt, t) => (<g>
    <Cam t={t} k={[[58.66, 540, 1250, 0.85], [60.66, 600, 1230, 0.95]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#071210" />
      <Soft cx={820} cy={1200} rx={700} ry={800} c={GOLD} o={0.7} />
      <Being x={860} y={1660} s={0.7} t={t} lean={-0.9} />
      <path d="M-800 1660 L 1880 1660 L 1880 2700 L -800 2700 Z" fill="#020504" />
      <Person x={260 + io(t, 58.7, 60.6) * 260} y={1660} s={1.1} p={walkPose(t * 3)} robe rim={GOLD} fill="#020504" />
    </Cam>
  </g>) },
  // 23 · 60.66–63.22 · "El mal no llegó feo y arrastrándose": lo que imaginamos: una cosa negra y fea que se arrastra… y se disuelve.
  { at: 60.66, draw: (lt, t) => { const g = io(t, 62.0, 63.1); return (<g>
    <rect width={1080} height={1920} fill="#0C0C0A" />
    <Cam t={t} k={[[60.66, 540, 1300, 1.0], [63.22, 540, 1300, 1.08]]}>
      <path d="M-800 1500 L 1880 1500 L 1880 2700 L -800 2700 Z" fill="#1A1812" />
      <g opacity={1 - g} transform={`translate(${200 + (t - 60.66) * 120} 1500)`}>
        <path d={`M0 0 Q 100 ${-60 + Math.sin(t * 6) * 20} 200 0 T 400 0 T 600 0`} stroke="#050504" strokeWidth={60} fill="none" strokeLinecap="round" />
        <circle cx={620} cy={-10} r={46} fill="#050504" /><circle cx={636} cy={-20} r={8} fill="#8A2A1A" />
      </g>
      <Dust t={t} n={40} c="#6A604A" cx={540} cy={1450} r={400 * g + 40} />
    </Cam>
  </g>); } },
  // 24 · 63.22–65.20 · "Llegó brillando": la mano de Eva se acerca al fruto que brilla; el ser detrás, radiante.
  { at: 63.22, draw: (lt, t) => (<g>
    <Cam t={t} k={[[63.22, 540, 900, 1.4], [65.2, 560, 880, 1.6]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#060E0C" />
      <Being x={820} y={1800} s={0.9} t={t} glow={1.5} />
      <Soft cx={540} cy={820} rx={200} ry={200} c="#FF7A4A" o={0.8} />
      <circle cx={540} cy={820} r={70} fill="#E8402A" />
      <Hand x={-60 + io3(t, 63.3, 65.0) * 300} y={900} s={1.1} rot={-20} curl={0.2} fill="#020504" rim={GOLD} />
    </Cam>
  </g>) },
  // 25 · 65.20–67.52 · "Y hoy… tampoco llega feo": ciudad de hoy de noche; una persona iluminada solo por el brillo de su pantalla.
  { at: 65.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[65.2, 540, 1200, 0.8], [67.52, 540, 1260, 0.95]]}>
      <CineSky t={t} top="#03040A" mid="#0A1020" low="#2A2A4A" c1={[0.06, 0.08, 0.14]} c2={[0.2, 0.2, 0.36]} seed={587} />
      <City x={540} y={1500} s={1.1} t={t} lit={1} />
      <path d="M-800 1500 L 1880 1500 L 1880 2700 L -800 2700 Z" fill="#020206" />
      <Soft cx={600} cy={1330} rx={240} ry={200} c={GOLD} o={0.8} />
      <Person x={540} y={1600} s={1.0} p={POSE.carry} rim={GOLD} fill="#020206" />
      <rect x={586} y={1300} width={44} height={70} rx={6} fill={HOT} />
    </Cam>
  </g>) },
  // 26 · 67.52–fin · "Mándaselo a alguien…": el ser se hunde en el polvo, el brillo se va; fundido a negro.
  { at: 67.52, draw: (lt, t) => { const c = io(t, 67.6, 70.2); return (<g>
    <Cam t={t} k={[[67.52, 500, 1250, 1.15], [71.0, 520, 1450, 1.35]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#060806" />
      <path d="M-800 1650 L 1880 1650 L 1880 2700 L -800 2700 Z" fill="#1A1812" />
      <Being x={340} y={1650} s={0.8} t={t} curse={c} glow={1 - c} crest={1 - c} />
      <Dust t={t} n={40} c="#8A7A5A" cx={540} cy={1600} r={300} />
    </Cam>
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 70.3, 70.9)} />
  </g>); } },
];

export const { C: ZKSerpiente, total: ZK58_TOTAL } = makeFilm({
  worlds, W, voice: "zk58/voz.mp3", songVol: 0, cine: true, hits: [0.05, 10.95, 17.4, 55.7, 57.06],
  keys: ["serpiente", "eden", "maldijera", "culebra", "biblia", "arrastraba", "castigo", "pecho", "polvo", "caminaba", "peor", "hablaba", "eva", "asusto", "astuta", "animal", "apocalipsis", "nombre", "diablo", "satanas", "hebreo", "nachash", "brillar", "bronce", "ezequiel", "piedras", "preciosas", "fuego", "hermoso", "brillante", "ignorar", "mal", "feo", "brillando", "hoy"],
});
