import React from "react";
import d from "../../public/zk49/voz.json";
import { makeFilm, World, Cam, Person, POSE, Bust, Smoke, City, Sea, Tally, Lightning, Embers, Stars, io, io3, rnd, flashAt, mix } from "./ZKC";
import { Hand, Warrior, Shock } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Glow, Soft } from "./CineFX";

// ZK49 · Los 21 días de Daniel (Dn 10:2-13; Ap 12:7-9). Sin música. 3 primeros segundos imposibles de saltar + corte cada ~2 s.
// Paleta: azul noche (la tierra, la espera) + oro/blanco (el mensajero, Miguel) + rojo sangre en la sombra del "príncipe de Persia".
const FIX: Record<string, string> = { "Príncipe": "príncipe", "Reino": "reino" };
const W = (d as { w: string; s: number; e: number }[]).map((x) => ({ ...x, w: FIX[x.w] ?? x.w }));
const GOLD = "#FFC860", HALO = "#F4F8FF", BLOOD = "#E0201A", NIGHT = "#0A1430", MOON = "#BFD4FF";

// pluma dorada / abanico (alas del mensajero y de Miguel)
const Plume: React.FC<{ x: number; y: number; dir: number; spread: number; n: number; L: number; t: number; open?: number; flip?: boolean; c?: string }> = ({ x, y, dir, spread, n, L, t, open = 1, flip, c = "url(#mgF)" }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    {[0, 1, 2].map((r) => Array.from({ length: n - r * 2 }, (_, i) => {
      const m = n - r * 2, u = m > 1 ? i / (m - 1) : 0.5, len = L * (r === 0 ? 0.75 + 0.25 * Math.sin(u * Math.PI) : r === 1 ? 0.55 : 0.36) * (0.4 + 0.6 * open), w = (r === 0 ? 30 : 24) * (L / 520);
      return <g key={`${r}-${i}`} transform={`rotate(${dir + (u - 0.5) * spread * (0.3 + 0.7 * open) + Math.sin(t * 3 + i) * 1.2})`}>
        <path d={`M0 0 Q ${len * 0.5} ${-w} ${len} 0 Q ${len * 0.5} ${w} 0 0 Z`} fill={c} stroke="#FFFFFF" strokeWidth={1.4} strokeOpacity={0.5} />
        <path d={`M2 0 L ${len * 0.94} 0`} stroke="#C8A050" strokeWidth={1.4} opacity={0.6} />
      </g>;
    }))}
  </g>
);
const PlumeDefs: React.FC = () => (
  <defs>
    <linearGradient id="mgF" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="55%" stopColor="#F4E2B0" /><stop offset="100%" stopColor="#C89A4A" /></linearGradient>
    <linearGradient id="lnR" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#F4F8FF" /><stop offset="55%" stopColor="#C8D4EA" /><stop offset="100%" stopColor="#5A6A90" /></linearGradient>
    <linearGradient id="prB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A0406" /><stop offset="100%" stopColor="#2A0608" /></linearGradient>
  </defs>
);
// el hombre vestido de lino (Dn 10:5-6): túnica blanca, cinto de oro, rostro como relámpago, ojos como antorchas
const Linen: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; face?: number; wings?: number }> = ({ x, y, s = 1, t, o = 1, face = 1, wings = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Soft cx={0} cy={-600} rx={(700) * 1.15} ry={(900) * 1.15} c={HALO} o={0.14} />
    {wings > 0 && <><Plume x={80} y={-650} dir={-35} spread={100} n={13} L={620 * wings} t={t} /><Plume x={-80} y={-650} dir={-35} spread={100} n={13} L={620 * wings} t={t} flip /></>}
    <path d="M-70 -720 C -150 -715 -210 -690 -230 -640 C -250 -560 -250 -460 -240 -360 C -250 -220 -270 -90 -290 0 L 290 0 C 270 -90 250 -220 240 -360 C 250 -460 250 -560 230 -640 C 210 -690 150 -715 70 -720 Z" fill="url(#lnR)" />
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 225} -620 C ${sd * 260} -520 ${sd * 270} -420 ${sd * 250} -300`} stroke="#B8C6E0" strokeWidth={70} strokeLinecap="round" fill="none" />)}
    <path d="M230 -640 C 250 -560 250 -460 240 -360 C 250 -220 270 -90 290 0" stroke="#6A7AA0" strokeWidth={6} fill="none" />
    <path d="M-40 -720 L -34 -680 L 34 -680 L 40 -720" fill="#DCE4F4" />
    {[-160, -80, 0, 80, 160].map((fx, i) => <path key={i} d={`M${fx * 0.4} -460 C ${fx * 0.6} -300 ${fx * 0.85} -150 ${fx} 0`} stroke="#8A9AC0" strokeWidth={8} opacity={0.35} fill="none" />)}
    <rect x={-215} y={-470} width={430} height={34} rx={8} fill={GOLD} /><rect x={-215} y={-470} width={430} height={34} rx={8} fill="#FFFFFF" opacity={0.3} />
    <Soft cx={0} cy={-790} rx={(110 + 60 * face) * 1.15} ry={(110 + 60 * face) * 1.15} c={HALO} o={0.35} />
    <defs><radialGradient id="lnFace" cx="0.62" cy="0.4" r="0.75"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="55%" stopColor="#C8D6F0" /><stop offset="100%" stopColor="#5A6A90" /></radialGradient></defs>
    <path d="M-78 -800 C -82 -880 -40 -905 0 -905 C 40 -905 82 -880 78 -800 C 76 -740 40 -700 0 -695 C -40 -700 -76 -740 -78 -800 Z" fill="url(#lnFace)" />
    <path d="M-92 -790 C -100 -900 -40 -935 0 -935 C 40 -935 100 -900 92 -790 C 86 -860 40 -890 0 -890 C -40 -890 -86 -860 -92 -790 Z" fill="#C8D4EC" />
    <path d="M78 -800 C 76 -740 40 -700 0 -695" stroke="#8A9AC0" strokeWidth={5} fill="none" />
    {face > 0 && [-34, 34].map((ex) => <g key={ex}><ellipse cx={ex} cy={-800} rx={14} ry={22} fill="#FF9A30" opacity={face} /><path d={`M${ex - 10} -800 Q ${ex} ${-850 - Math.sin(t * 12 + ex) * 8} ${ex + 10} -800 Z`} fill="#FFE070" opacity={face} /></g>)}
  </g>
);
// el "príncipe de Persia": sombra colosal entre las nubes, corona de púas, ojos rojos
const Prince: React.FC<{ x: number; y: number; s?: number; t: number; eyes?: number; o?: number }> = ({ x, y, s = 1, t, eyes = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <Soft cx={0} cy={-500} rx={(900) * 1.15} ry={(800) * 1.15} c={"#3A0406"} o={0.4} />
    <path d="M-700 400 C -600 0 -420 -300 -300 -420 C -260 -560 -200 -640 -130 -680 L -150 -820 L -90 -760 L -60 -900 L -20 -780 L 0 -940 L 20 -780 L 60 -900 L 90 -760 L 150 -820 L 130 -680 C 200 -640 260 -560 300 -420 C 420 -300 600 0 700 400 Z" fill="url(#prB)" />
    <path d={`M-700 400 L -760 ${700 + Math.sin(t) * 30} L -600 620 L -560 ${900 + Math.sin(t * 1.3) * 40} L -380 700 L -300 ${1000 + Math.sin(t * 0.9) * 40} L -120 760 L 0 ${1050 + Math.sin(t * 1.1) * 30} L 120 760 L 300 ${1000 + Math.sin(t * 1.2) * 40} L 380 700 L 560 ${900 + Math.sin(t * 0.8) * 40} L 600 620 L 760 ${700 + Math.sin(t * 1.4) * 30} L 700 400 Z`} fill="#0E0406" />
    <path d="M-300 -420 C -420 -380 -520 -330 -560 -250 M300 -420 C 420 -380 520 -330 560 -250" stroke={BLOOD} strokeWidth={5} fill="none" opacity={0.6} />
    <path d="M-110 -700 C -200 -780 -260 -880 -230 -1000 C -200 -900 -150 -840 -80 -780 Z M110 -700 C 200 -780 260 -880 230 -1000 C 200 -900 150 -840 80 -780 Z" fill="#0A0406" stroke={BLOOD} strokeWidth={3} />
    <path d="M-130 -680 L -150 -820 L -90 -760 L -60 -900 L -20 -780 L 0 -940 L 20 -780 L 60 -900 L 90 -760 L 150 -820 L 130 -680" stroke={BLOOD} strokeWidth={4} fill="none" opacity={0.7} />
    {[-50, 50].map((ex) => <g key={ex} opacity={eyes}><ellipse cx={ex} cy={-600} rx={26} ry={9} fill="#FF3A20" /><Soft cx={ex} cy={-600} rx={(90) * 1.15} ry={(40) * 1.15} c={BLOOD} o={0.6} /></g>)}
  </g>
);
// Miguel: guerrero con armadura, alas doradas y espada de luz
const Michael: React.FC<{ x: number; y: number; s?: number; t: number; o?: number; arm?: number; lean?: number }> = ({ x, y, s = 1, t, o = 1, arm = 1, lean = 0 }) => {
  const hx = 200 + arm * 40, hy = -460 - arm * 300;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <Soft cx={0} cy={-600} rx={(800) * 1.15} ry={(900) * 1.15} c={GOLD} o={0.22} />
      <Plume x={90} y={-640} dir={-45 - Math.sin(t * 2) * 6} spread={110} n={15} L={720} t={t} />
      <Plume x={-90} y={-640} dir={-45 - Math.sin(t * 2) * 6} spread={110} n={15} L={720} t={t} flip />
      <path d={`M-130 -660 C -260 -500 ${-330 + Math.sin(t * 3) * 40} -200 ${-380 + Math.sin(t * 2.4) * 60} 60 L -60 0 Z`} fill="#3A0A08" stroke={GOLD} strokeWidth={4} />
      <Warrior x={0} y={0} s={1} rim={GOLD} fill="#0C0A10" armUp={arm} lean={lean} spear={false} glint={0} />
      <path d={`M${hx} ${hy + 40} L ${hx + 30} ${hy - 760}`} stroke="#FFFFFF" strokeWidth={22} strokeLinecap="round" />
      <path d={`M${hx} ${hy + 40} L ${hx + 30} ${hy - 760}`} stroke={GOLD} strokeWidth={80} opacity={0.35} filter="url(#cb16)" />
      <path d={`M${hx - 70} ${hy + 20} L ${hx + 70} ${hy + 30}`} stroke={GOLD} strokeWidth={18} strokeLinecap="round" />
    </g>
  );
};
// el dragón (Ap 12): serpiente alada roja con varias cabezas
const Dragon: React.FC<{ x: number; y: number; s?: number; t: number; rot?: number; o?: number }> = ({ x, y, s = 1, t, rot = 0, o = 1 }) => {
  const body = Array.from({ length: 24 }, (_, i) => `${-900 + i * 70},${Math.sin(t * 2 + i * 0.5) * 60 + i * 4}`).join(" L ");
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <path d={`M-300 -40 C -500 -500 -100 -700 100 -620 C 0 -480 60 -300 0 -60 Z`} fill="#2A0606" stroke={BLOOD} strokeWidth={4} />
      <path d={`M${body}`} stroke="#3A0808" strokeWidth={110} fill="none" strokeLinecap="round" />
      <path d={`M${body}`} stroke={BLOOD} strokeWidth={6} fill="none" opacity={0.6} />
      {[-0.5, -0.2, 0.1, 0.4, 0.7].map((a, i) => { const hx = 760 + Math.cos(a) * 280, hy = -60 + Math.sin(a) * 300 + Math.sin(t * 3 + i) * 20; return <g key={i}>
        <path d={`M700 0 Q 760 ${hy * 0.4} ${hx} ${hy}`} stroke="#3A0808" strokeWidth={50} fill="none" />
        <path d={`M${hx - 40} ${hy - 30} L ${hx + 90} ${hy} L ${hx - 40} ${hy + 30} Z`} fill="#3A0808" stroke={BLOOD} strokeWidth={3} />
        <circle cx={hx + 20} cy={hy - 8} r={7} fill="#FFB020" />
      </g>; })}
    </g>
  );
};
// cuarto de Daniel: muro, ventana abierta hacia Jerusalén (Dn 6:10), lámpara de aceite
const Room: React.FC<{ t: number; sky?: number; lamp?: number }> = ({ t, sky = 1, lamp = 1 }) => (
  <g>
    <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0C0A0E" />
    <path d="M300 1300 L 300 650 Q 540 380 780 650 L 780 1300 Z" fill={NIGHT} />
    <g clipPath="url(#winC)"><CineSky t={t} top="#020410" mid="#0A1630" low="#16264A" c1={[0.2, 0.26, 0.45]} c2={[0.4, 0.48, 0.7]} seed={71} o1={0.6 * sky} o2={0.7 * sky} /><Stars t={t} n={40} h={1300} /></g>
    <defs><clipPath id="winC"><path d="M300 1300 L 300 650 Q 540 380 780 650 L 780 1300 Z" /></clipPath></defs>
    <path d="M300 1300 L 300 650 Q 540 380 780 650 L 780 1300" stroke="#3A2E2A" strokeWidth={30} fill="none" />
    <rect x={-1500} y={1600} width={4080} height={1200} fill="#08070A" />
    <g opacity={lamp}><path d="M880 1600 Q 960 1560 1040 1600 Q 960 1640 880 1600 Z" fill="#3A2A1A" /><path d={`M1030 1596 Q 1040 ${1560 - Math.sin(t * 11) * 8} 1050 1596 Z`} fill="#FFC060" /><circle cx={1040} cy={1580} r={300} fill="url(#cFire)" opacity={0.35} /></g>
  </g>
);
// figura de rodillas (perfil, manto con capucha, borde de luz) — misma calidad que Getsemaní
const Kneel: React.FC<{ x: number; y: number; s?: number; rim?: string; flip?: boolean; bow?: number }> = ({ x, y, s = 1, rim = MOON, flip, bow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${bow * 55} 120 0)`}>
    <Soft cx={0} cy={-200} rx={(260) * 1.15} ry={(300) * 1.15} c={rim} o={0.12} />
    <defs><linearGradient id="knD" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#04050A" /><stop offset="65%" stopColor="#0E1220" /><stop offset="100%" stopColor="#3A4A6A" /></linearGradient></defs>
    <path d="M-170 0 C -150 -80 -130 -170 -100 -250 C -80 -300 -50 -330 -10 -335 C 30 -330 50 -300 60 -260 C 70 -200 90 -120 120 -60 L 160 0 Z" fill="url(#knD)" />
    {[-120, -70, -20].map((fx, i) => <path key={i} d={`M${fx} -260 C ${fx - 10} -160 ${fx - 20} -80 ${fx - 30} 0`} stroke="#000" strokeWidth={8} opacity={0.5} />)}
    <path d="M30 -310 C 70 -300 100 -280 118 -250" stroke="#05060A" strokeWidth={34} strokeLinecap="round" fill="none" />
    <ellipse cx={128} cy={-248} rx={22} ry={18} fill="#05060A" />
    <ellipse cx={8} cy={-382} rx={40} ry={48} fill="#05060A" transform="rotate(18 8 -382)" />
    <path d="M-30 -410 C -60 -370 -70 -320 -58 -285 L -16 -300 C -28 -330 -18 -372 4 -428 Z" fill="#05060A" />
    <path d="M40 -405 C 54 -380 52 -350 40 -330 M60 -260 C 70 -200 90 -120 120 -60 L 160 0 M118 -250 C 140 -246 150 -236 150 -226" stroke={rim} strokeWidth={4} fill="none" opacity={0.9} />
  </g>
);
const Daniel: React.FC<{ x: number; y: number; s?: number; p?: typeof POSE.stand; rim?: string; flip?: boolean }> = ({ x, y, s = 1, p = POSE.pray, rim = MOON, flip }) => <Person x={x} y={y} s={s} p={p} rim={rim} robe hood flip={flip} />;
const Bread: React.FC<{ x: number; y: number }> = ({ x, y }) => (<g transform={`translate(${x} ${y})`}><ellipse rx={240} ry={60} fill="#1A120C" /><path d="M-190 -10 C -180 -120 180 -120 190 -10 Z" fill="#6A4422" /><path d="M-120 -70 L -80 -30 M-30 -88 L 10 -40 M60 -84 L 100 -40" stroke="#2A180C" strokeWidth={10} /><path d="M-190 -10 C -180 -120 180 -120 190 -10" stroke="#FFC070" strokeWidth={4} fill="none" /></g>);
const Meat: React.FC<{ x: number; y: number }> = ({ x, y }) => (<g transform={`translate(${x} ${y})`}><ellipse rx={240} ry={60} fill="#1A120C" /><path d="M-140 -20 C -150 -120 60 -150 120 -60 C 140 -20 60 10 -140 -20 Z" fill="#5A1E14" /><path d="M110 -60 L 220 -110" stroke="#E8DCC4" strokeWidth={26} strokeLinecap="round" /><path d="M-140 -20 C -150 -120 60 -150 120 -60" stroke="#FFB070" strokeWidth={4} fill="none" /></g>);
const Cup: React.FC<{ x: number; y: number }> = ({ x, y }) => (<g transform={`translate(${x} ${y})`}><path d="M-110 -330 L 110 -330 C 110 -200 70 -140 0 -130 C -70 -140 -110 -200 -110 -330 Z" fill="#4A3420" stroke="#FFC070" strokeWidth={5} /><ellipse cx={0} cy={-330} rx={110} ry={22} fill="#5A0A14" stroke="#FFC070" strokeWidth={4} /><path d="M0 -130 L 0 -10" stroke="#4A3420" strokeWidth={24} /><path d="M12 -130 L 12 -10" stroke="#FFC070" strokeWidth={4} /><ellipse cx={0} cy={0} rx={90} ry={20} fill="#4A3420" stroke="#FFC070" strokeWidth={4} /></g>);
const Cross: React.FC<{ x: number; y: number; on: number }> = ({ x, y, on }) => <g opacity={on}><path d={`M${x - 280} ${y - 280} L ${x + 280} ${y + 280} M${x + 280} ${y - 280} L ${x - 280} ${y + 280}`} stroke="#000" strokeWidth={90} strokeLinecap="round" opacity={0.65} /></g>;
const Clash: React.FC<{ x: number; y: number; t: number; p: number }> = ({ x, y, t, p }) => (
  <g>{Array.from({ length: 40 }, (_, i) => { const a = rnd(i) * Math.PI * 2, r = 60 + rnd(i + 3) * 500 * p; return <path key={i} d={`M${x} ${y} L ${x + Math.cos(a) * r} ${y + Math.sin(a) * r}`} stroke={i % 3 ? GOLD : HALO} strokeWidth={4 + rnd(i) * 6} opacity={(1 - p) * (0.5 + 0.5 * Math.sin(t * 30 + i))} />; })}
    <Soft cx={x} cy={y} rx={(120 + 200 * p) * 1.15} ry={(120 + 200 * p) * 1.15} c={HALO} o={0.6 * (1 - p)} /></g>
);
const Night: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <CineSky t={t} top="#02040E" mid="#0A1430" low="#1A2A50" c1={[0.2, 0.26, 0.45]} c2={[0.42, 0.5, 0.72]} seed={seed} />;
const Storm: React.FC<{ t: number; seed: number }> = ({ t, seed }) => <CineSky t={t} top="#050206" mid="#1A0A10" low="#3A1418" c1={[0.25, 0.12, 0.14]} c2={[0.5, 0.25, 0.25]} seed={seed} speed={30} />;

const worlds: World[] = [
  // 1 · 0–1.9 · GANCHO: Daniel de rodillas abajo; arriba una luz baja del cielo… y una sombra gigante le cierra el paso.
  { at: 0, draw: (lt, t) => { const blk = io3(t, 0.5, 1.4); return (<g>
    <Cam t={t} k={[[0, 540, 1150, 0.82], [1.9, 540, 1000, 0.72]]}>
      <PlumeDefs />
      <Storm t={t} seed={70} />
      <rect x={480} y={-900} width={120} height={700 + 500 * (1 - blk)} fill={HALO} opacity={0.75} filter="url(#cb16)" />
      <circle cx={540} cy={-200 + 500 * (1 - blk)} r={140} fill={HALO} opacity={0.9} />
      <Prince x={540} y={500} s={0.95} t={t} o={blk} eyes={io(t, 1.0, 1.4)} />
      <Clash x={540} y={-200} t={t} p={io(t, 1.2, 1.9)} />
      <Haze t={t} y={1500} c="#2A2440" o={0.6} />
      <path d="M-900 1750 L 1980 1750 L 1980 2800 L -900 2800 Z" fill="#05060A" />
      <Kneel x={560} y={1760} s={1.15} rim={HALO} />
    </Cam>
    <rect width={1080} height={1920} fill={BLOOD} opacity={flashAt(t, 1.3, 0.3) * 0.35} />
  </g>); } },
  // 2 · 1.9–3.4 · "la respuesta de Dios tardó": la luz se queda frenada en el aire, chispas contra la sombra.
  { at: 1.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[1.9, 540, 500, 1.3], [3.4, 540, 520, 1.5]]}>
      <PlumeDefs />
      <Storm t={t} seed={72} />
      <rect x={480} y={-900} width={120} height={1300} fill={HALO} opacity={0.8} filter="url(#cb16)" />
      <circle cx={540} cy={400} r={160} fill={HALO} />
      <Clash x={540} y={420} t={t} p={(t * 1.7) % 1} />
      <Prince x={540} y={1500} s={0.9} t={t} />
    </Cam>
  </g>) },
  // 3 · 3.4–4.8 · "veintiún días": marcas en la pared a la luz de la lámpara, se tachan rápido 1→21.
  { at: 3.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[3.4, 540, 960, 1.2], [4.8, 560, 960, 1.35]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#120E0C" />
      <rect x={-1500} y={-1500} width={4080} height={4920} filter="url(#cRock)" opacity={0.8} fill="#1A1410" />
      <circle cx={900} cy={1400} r={900} fill="url(#cFire)" opacity={0.35} />
      <Tally x={140} y={860} n={1 + 20 * io(t, 3.5, 4.5)} s={1.3} c="#E8D8B8" />
    </Cam>
  </g>) },
  // 4 · 4.8–7.0 · "porque alguien la detuvo": la sombra abre los ojos rojos entre las nubes (golpe en 6.0).
  { at: 4.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[4.8, 540, 520, 1.6], [7.0, 540, 560, 2.2]]}>
      <PlumeDefs />
      <Storm t={t} seed={73} />
      <Prince x={540} y={1100} s={1.1} t={t} eyes={io(t, 5.9, 6.1)} />
      <Lightning x={180} on={flashAt(t, 6.0, 0.4)} seed={3} />
    </Cam>
  </g>) },
  // 5 · 7.0–9.4 · "tres semanas de ayuno": Daniel en su cuarto; por la ventana pasan días y noches.
  { at: 7.0, draw: (lt, t) => { const day = (Math.sin((t - 7) * 5) + 1) / 2; return (<g>
    <Cam t={t} k={[[7.0, 540, 1150, 0.8], [9.4, 540, 1200, 0.9]]}>
      <Room t={t * 6} lamp={1 - day} />
      <rect x={300} y={380} width={480} height={920} fill="#FFD9A0" opacity={day * 0.5} />
      <GodRays x={540} y={700} t={t} dir={Math.PI * 0.55} spread={0.5} n={6} c="#FFE0B0" o={day * 0.6} len={1400} />
      <Kneel x={520} y={1640} s={1.3} rim={day > 0.5 ? "#FFD9A0" : MOON} />
    </Cam>
  </g>); } },
  // 6 · 9.4–10.3 · "sin pan": DETALLE, el plato de pan se aleja.
  { at: 9.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[9.4, 540, 1000, 1.6], [10.3, 540, 1000, 1.8]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0C0806" />
      <circle cx={540} cy={900} r={700} fill="url(#cFire)" opacity={0.35} />
      <g transform={`translate(${io(t, 9.6, 10.2) * 260} 0)`}><Bread x={540} y={1050} /></g>
      <Cross x={540} y={980} on={io(t, 9.8, 10.0)} />
    </Cam>
  </g>) },
  // 7 · 10.3–11.2 · "sin carne".
  { at: 10.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[10.3, 540, 1000, 1.6], [11.2, 540, 1000, 1.8, 3]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0C0806" />
      <circle cx={540} cy={900} r={700} fill="url(#cFire)" opacity={0.35} />
      <g transform={`translate(${-io(t, 10.5, 11.1) * 260} 0)`}><Meat x={540} y={1050} /></g>
      <Cross x={540} y={980} on={io(t, 10.7, 10.9)} />
    </Cam>
  </g>) },
  // 8 · 11.2–12.2 · "sin vino": la copa se vuelca vacía.
  { at: 11.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[11.2, 540, 960, 1.5], [12.2, 540, 960, 1.7, -3]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0C0806" />
      <circle cx={540} cy={900} r={700} fill="url(#cFire)" opacity={0.35} />
      <g transform={`rotate(${-50 * io3(t, 11.5, 12.0)} 540 1200)`}><Cup x={540} y={1200} /></g>
      <Cross x={540} y={940} on={io(t, 11.7, 11.9)} />
    </Cam>
  </g>) },
  // 9 · 12.2–14.2 · "junto a un río": el gran río (Tigris) al amanecer, plano general, Daniel pequeño en la orilla.
  { at: 12.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[12.2, 540, 1100, 0.7], [14.2, 540, 1050, 0.78]]}>
      <CineSky t={t} top="#0A1020" mid="#3A3040" low="#C88A5A" c1={[0.3, 0.28, 0.35]} c2={[0.85, 0.6, 0.45]} seed={74} />
      <circle cx={540} cy={1120} r={130} fill="#FFE0B0" /><circle cx={540} cy={1120} r={600} fill="url(#cLight)" opacity={0.6} />
      <Sea y={1150} t={t} c1="#5A4A5A" c2="#0A0A14" rough={0.4} line="#FFD9A0" />
      {[-150, 1180].map((px, i) => <g key={i} transform={`translate(${px} 1500)`}><path d="M0 0 C 10 -200 -10 -400 20 -600" stroke="#0A0806" strokeWidth={30} fill="none" />{Array.from({ length: 7 }, (_, k) => <path key={k} d={`M20 -600 Q ${20 + Math.cos(k) * 160} ${-680 + Math.sin(k) * 60} ${20 + Math.cos(k) * 300} ${-560 + Math.sin(k * 2) * 80}`} stroke="#0A0806" strokeWidth={22} fill="none" />)}</g>)}
      <path d="M-900 1500 Q 540 1440 1980 1500 L 1980 2800 L -900 2800 Z" fill="#0A0806" />
      <Daniel x={420} y={1500} s={0.45} p={POSE.stand} rim="#FFD9A0" />
    </Cam>
  </g>) },
  // 10 · 14.2–16.4 · "apareció un hombre vestido de lino": una figura de luz se alza sobre el agua.
  { at: 14.2, draw: (lt, t) => { const a = io3(t, 14.3, 15.4); return (<g>
    <Cam t={t} k={[[14.2, 540, 1100, 0.7], [16.4, 540, 1000, 0.85]]}>
      <PlumeDefs />
      <CineSky t={t} top="#0A1020" mid="#3A3040" low="#C88A5A" c1={[0.3, 0.28, 0.35]} c2={[0.85, 0.6, 0.45]} seed={74} />
      <Sea y={1150} t={t} c1="#5A4A5A" c2="#0A0A14" rough={0.4} line="#FFF0D0" />
      <GodRays x={700} y={600} t={t} dir={Math.PI / 2} spread={Math.PI * 2} n={14} c="#FFF4DC" o={a} />
      <Linen x={700} y={1200 + (1 - a) * 200} s={0.6} t={t} o={a} />
      <path d="M-900 1500 Q 540 1440 1980 1500 L 1980 2800 L -900 2800 Z" fill="#0A0806" />
      <Daniel x={300} y={1500} s={0.45} p={POSE.back} rim="#FFF0D0" flip />
    </Cam>
  </g>); } },
  // 11 · 16.4–18.8 · "su rostro brillaba como un relámpago": PRIMER PLANO, relámpago que cruza la cara (17.9).
  { at: 16.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[16.4, 540, 850, 2.0], [18.8, 540, 840, 2.4, 3]]}>
      <PlumeDefs />
      <Storm t={t} seed={75} />
      <Linen x={540} y={1700} s={1.1} t={t} face={0.6 + 0.4 * io(t, 17.6, 18.0)} />
      <Lightning x={540} on={flashAt(t, 17.9, 0.45)} seed={5} />
    </Cam>
  </g>) },
  // 12 · 18.8–20.7 · "sus ojos como antorchas de fuego": MACRO de los ojos, dos llamas.
  { at: 18.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[18.8, 540, 840, 5.0], [20.7, 540, 840, 6.0]]}>
      <PlumeDefs />
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#05060A" />
      <Linen x={540} y={1640} s={1} t={t} face={1} />
      <Embers t={t} n={40} y0={900} />
    </Cam>
  </g>) },
  // 13 · 20.7–23.9 · "su voz sonaba como una multitud": ondas sobre el río, palmeras que se doblan.
  { at: 20.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[20.7, 540, 1150, 0.6], [23.9, 540, 1150, 0.7]]}>
      <PlumeDefs />
      <CineSky t={t} top="#0A1020" mid="#3A3040" low="#C88A5A" c1={[0.3, 0.28, 0.35]} c2={[0.85, 0.6, 0.45]} seed={76} speed={50} />
      <Sea y={1150} t={t} c1="#5A4A5A" c2="#0A0A14" rough={1.6} line="#FFF0D0" />
      {[21.4, 21.9, 22.4, 22.9].map((at, i) => <Shock key={i} x={700} y={1180} p={io3(t, at, at + 1.0)} c={HALO} r={1400} flat={0.2} />)}
      <Linen x={700} y={1200} s={0.6} t={t} />
      {[-150, 1180].map((px, i) => <g key={i} transform={`translate(${px} 1500) rotate(${(i ? 1 : -1) * (10 + 6 * Math.sin(t * 6))})`}><path d="M0 0 C 10 -200 -10 -400 20 -600" stroke="#0A0806" strokeWidth={30} fill="none" />{Array.from({ length: 7 }, (_, k) => <path key={k} d={`M20 -600 Q ${20 + Math.cos(k) * 160} ${-680 + Math.sin(k) * 60} ${20 + Math.cos(k) * 300} ${-560 + Math.sin(k * 2) * 80}`} stroke="#0A0806" strokeWidth={22} fill="none" />)}</g>)}
      <path d="M-900 1500 Q 540 1440 1980 1500 L 1980 2800 L -900 2800 Z" fill="#0A0806" />
    </Cam>
  </g>) },
  // 14 · 23.9–25.5 · "Daniel se quedó sin fuerzas": las rodillas se le doblan.
  { at: 23.9, draw: (lt, t) => (<g>
    <Cam t={t} k={[[23.9, 540, 1250, 1.2], [25.5, 540, 1350, 1.35]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0A10" />
      <Glow x={900} y={900} r={900} c={HALO} o={0.45} />
      <Kneel x={520} y={1700} s={1.5} rim={HALO} bow={io3(t, 24.4, 25.3) * 0.4} />
      <Haze t={t} y={1650} c="#4A4A6A" o={0.5} />
    </Cam>
  </g>) },
  // 15 · 25.5–27.3 · "y cayó con la cara en el suelo": PICADO cenital, Daniel postrado, la figura de luz arriba.
  { at: 25.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[25.5, 540, 1300, 0.9], [27.3, 540, 1250, 0.8]]}>
      <PlumeDefs />
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0C0A08" />
      <Linen x={540} y={1000} s={0.75} t={t} />
      <Kneel x={500} y={1800} s={1.0} rim={HALO} bow={0.4 + io3(t, 25.6, 26.3) * 0.6} />
      <Haze t={t} y={1800} c="#5A4A3A" o={0.5} />
    </Cam>
  </g>) },
  // 16 · 27.3–30.9 · "el ángel le dijo algo que da escalofríos": una mano de luz le toca el hombro.
  { at: 27.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[27.3, 600, 1100, 1.3], [30.9, 600, 1080, 1.55]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#06070C" />
      <Bust x={460} y={1300} s={1.4} rim={HALO} beard hair hood eye={1} tilt={12} />
      <g transform={`translate(${900 - io3(t, 27.5, 28.6) * 220} ${780 + io3(t, 27.5, 28.6) * 200})`}><Hand x={0} y={0} s={1.3} rot={-150} fill="#F4F8FF" rim={GOLD} curl={0.2} /><Soft cx={0} cy={0} rx={(260) * 1.15} ry={(260) * 1.15} c={HALO} o={0.35} /></g>
    </Cam>
  </g>) },
  // 17 · 30.9–33.0 · "desde el primer día que oraste": RECUERDO, día 1, una lucecita sube de Daniel al cielo.
  { at: 30.9, draw: (lt, t) => { const up = io(t, 31.2, 33.0); return (<g>
    <Cam t={t} k={[[30.9, 540, 1200, 0.85], [33.0, 540, 700, 0.8]]}>
      <Room t={t} />
      <Kneel x={520} y={1640} s={1.3} />
      <circle cx={540} cy={1250 - up * 1200} r={30} fill={HALO} /><Soft cx={540} cy={1250 - up * 1200} rx={(120) * 1.15} ry={(120) * 1.15} c={HALO} o={0.4} />
      <path d={`M540 1250 L 540 ${1250 - up * 1200}`} stroke={HALO} strokeWidth={6} opacity={0.4} />
    </Cam>
  </g>); } },
  // 18 · 33.0–36.6 · "tus palabras fueron oídas, y por eso he venido": el mensajero baja desde el cielo entre las nubes.
  { at: 33.0, draw: (lt, t) => { const dn = io(t, 33.2, 36.4); return (<g>
    <Cam t={t} k={[[33.0, 540, 900, 0.6], [36.6, 540, 1100, 0.85]]}>
      <PlumeDefs />
      <CineSky t={t} top="#1A1A2A" mid="#4A4A6A" low="#8A8AA8" c1={[0.5, 0.52, 0.65]} c2={[0.85, 0.86, 0.95]} seed={77} speed={60} />
      <GodRays x={540} y={-400} t={t} dir={Math.PI / 2} spread={1.0} n={10} c="#FFF8E8" />
      <Linen x={540} y={400 + dn * 1100} s={0.6} t={t} wings={1} />
      <Motes t={t} c="#FFFFFF" n={50} rise={-200} />
    </Cam>
  </g>); } },
  // 19 · 36.6–38.4 · "pero el príncipe del reino de Persia": la sombra colosal sobre una ciudad persa de noche.
  { at: 36.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[36.6, 540, 1100, 0.6], [38.4, 540, 1000, 0.7]]}>
      <PlumeDefs />
      <Storm t={t} seed={78} />
      <Prince x={540} y={1100} s={1.05} t={t} />
      <City x={540} y={1650} s={1.6} t={t} lit={0.8} />
      <Haze t={t} y={1600} c="#4A1A1A" o={0.6} />
      <rect x={-900} y={1650} width={2900} height={1200} fill="#050304" />
    </Cam>
  </g>) },
  // 20 · 38.4–40.4 · "se me opuso veintiún días": CHOQUE, la luz del mensajero contra la sombra (golpe 38.7).
  { at: 38.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[38.4, 540, 900, 0.9, -4], [40.4, 540, 900, 1.05, 4]]}>
      <PlumeDefs />
      <Storm t={t} seed={79} />
      <Prince x={760} y={1500} s={0.9} t={t} />
      <Linen x={260} y={1450} s={0.55} t={t} wings={1} />
      <Clash x={520} y={900} t={t} p={(t - 38.6) * 1.3 % 1} />
    </Cam>
    <rect width={1080} height={1920} fill={HALO} opacity={flashAt(t, 38.7, 0.35) * 0.6} />
  </g>) },
  // 21 · 40.4–44.4 · "un ser invisible bloqueando la respuesta": abajo, cielo tranquilo; la cámara sube y atraviesa las nubes: la guerra arriba.
  { at: 40.4, draw: (lt, t) => { const up = io(t, 40.6, 43.6); return (<g>
    <Cam t={t} k={[[40.4, 540, 2600, 0.6], [44.4, 540, 300, 0.6]]}>
      <PlumeDefs />
      <rect x={-900} y={1500} width={2900} height={2400} fill={NIGHT} />
      <Stars t={t} n={60} h={1500} />
      <g transform="translate(0 1900)"><Night t={t} seed={80} /></g>
      <path d="M-900 3200 L 1980 3200 L 1980 4000 L -900 4000 Z" fill="#05060A" />
      <path d="M200 3200 L 200 2900 L 880 2900 L 880 3200 Z" fill="#0A0A10" stroke="#3A3A5A" strokeWidth={4} />
      <Kneel x={540} y={3200} s={0.7} />
      <Haze t={t} y={1500} c="#3A3A5A" o={0.9} h={500} />
      <Storm t={t} seed={81} />
      <Prince x={700} y={600} s={0.7} t={t} o={up} />
      <Linen x={250} y={600} s={0.45} t={t} wings={1} o={up} />
      <Clash x={480} y={200} t={t} p={(t * 1.5) % 1} />
    </Cam>
  </g>); } },
  // 22 · 44.4–46.0 · "¿y quién rompió el bloqueo?": la sombra aplasta a la luz; casi se apaga.
  { at: 44.4, draw: (lt, t) => { const dim = io(t, 44.4, 45.8); return (<g>
    <Cam t={t} k={[[44.4, 540, 960, 1.0], [46.0, 540, 960, 1.3]]}>
      <PlumeDefs />
      <Storm t={t} seed={82} />
      <Linen x={540} y={1500} s={0.6} t={t} wings={1 - dim * 0.5} o={1 - dim * 0.6} />
      <Prince x={540} y={900} s={1.1} t={t} />
    </Cam>
  </g>); } },
  // 23 · 46.0–47.5 · "Miguel": GOLPE, Miguel atraviesa las nubes desde arriba con la espada en alto.
  { at: 46.0, draw: (lt, t) => { const p = io3(t, 46.0, 46.8); return (<g>
    <Cam t={t} k={[[46.0, 540, 900, 0.55], [47.5, 540, 1000, 0.65]]}>
      <PlumeDefs />
      <CineSky t={t} top="#2A1A08" mid="#6A4A1A" low="#3A1A10" c1={[0.5, 0.35, 0.15]} c2={[0.9, 0.7, 0.35]} seed={83} speed={70} />
      <GodRays x={540} y={-500} t={t} dir={Math.PI / 2} spread={1.4} n={14} c="#FFE8B0" />
      <Michael x={540} y={-100 + p * 1900} s={1.25} t={t} lean={-6 + 6 * p} />
      <Shock x={540} y={1100} p={io3(t, 46.3, 47.3)} c={GOLD} r={1600} flat={0.3} />
    </Cam>
    <rect width={1080} height={1920} fill="#FFF0C8" opacity={flashAt(t, 46.05, 0.45) * 0.8} />
  </g>); } },
  // 24 · 47.5–50.0 · "uno de los principales príncipes, vino a ayudarme": CONTRAPICADO heroico de Miguel.
  { at: 47.5, draw: (lt, t) => (<g>
    <Cam t={t} k={[[47.5, 540, 1300, 0.7], [50.0, 540, 1150, 0.78]]}>
      <PlumeDefs />
      <CineSky t={t} top="#1A1006" mid="#4A3010" low="#8A5A20" c1={[0.45, 0.3, 0.12]} c2={[0.95, 0.75, 0.4]} seed={84} />
      <GodRays x={540} y={300} t={t} dir={-Math.PI / 2} spread={2.4} n={12} c="#FFE8B0" o={0.6} />
      <Michael x={560} y={2250} s={1.55} t={t} arm={0.8 + 0.2 * Math.sin(t * 2)} lean={-4} />
      <Motes t={t} c="#FFE0A0" n={50} rise={80} />
    </Cam>
  </g>) },
  // 25 · 50.0–52.5 · "el mismo que en Apocalipsis pelea contra el dragón": Miguel contra el dragón rojo, plano amplio.
  { at: 50.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[50.0, 540, 1000, 0.5], [52.5, 540, 1000, 0.58]]}>
      <PlumeDefs />
      <Storm t={t} seed={85} />
      <Dragon x={-100} y={1300} s={0.9} t={t} />
      <Michael x={1050} y={1450} s={0.85} t={t} arm={0.6 + 0.4 * Math.sin(t * 4)} lean={-12} />
      <Clash x={760} y={900} t={t} p={(t * 1.2) % 1} />
    </Cam>
  </g>) },
  // 26 · 52.5–55.7 · "y lo echa del cielo": el dragón cae en picada con estela de fuego (golpe 54.4).
  { at: 52.5, draw: (lt, t) => { const f = io(t, 53.6, 55.6); return (<g>
    <Cam t={t} k={[[52.5, 540, 700, 0.6], [55.7, 540, 1500, 0.6]]}>
      <PlumeDefs />
      <Storm t={t} seed={86} />
      <Michael x={540} y={900} s={0.75} t={t} arm={1} lean={6} />
      <path d={`M540 ${900} L ${540 + f * 200} ${900 + f * 1500}`} stroke="#FF6A1A" strokeWidth={90} opacity={0.4 * f} filter="url(#cb16)" />
      <Dragon x={540 + f * 200} y={1000 + f * 1500} s={0.6} t={t} rot={70} />
      <Embers t={t} n={80} />
    </Cam>
    <rect width={1080} height={1920} fill="#FFD0A0" opacity={flashAt(t, 54.4, 0.4) * 0.6} />
  </g>); } },
  // 27 · 55.7–57.6 · "Daniel nunca vio esa batalla": la ventana, cielo quieto; detrás de las nubes, destellos mudos.
  { at: 55.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[55.7, 540, 1100, 0.85], [57.6, 540, 1050, 0.95]]}>
      <Room t={t} />
      <Soft cx={420 + rnd(Math.floor(t * 3)) * 240} cy={600} rx={(120) * 1.15} ry={(120) * 1.15} c={GOLD} o={0.25 * flashAt(t % 0.9 + 56, 56.2, 0.5)} />
      <Kneel x={520} y={1640} s={1.3} />
    </Cam>
  </g>) },
  // 28 · 57.6–61.3 · "solo vio silencio. Veintiún días sin respuesta": las 21 marcas, una por una, y la lámpara se apaga.
  { at: 57.6, draw: (lt, t) => (<g>
    <Cam t={t} k={[[57.6, 540, 960, 1.1], [61.3, 540, 960, 1.25]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#120E0C" />
      <rect x={-1500} y={-1500} width={4080} height={4920} filter="url(#cRock)" opacity={0.8} fill="#1A1410" />
      <circle cx={900} cy={1400} r={900} fill="url(#cFire)" opacity={0.35 * (1 - io(t, 60.4, 61.2))} />
      <Tally x={140} y={860} n={21 * io(t, 58.0, 60.3)} s={1.3} c="#E8D8B8" />
    </Cam>
  </g>) },
  // 29 · 61.3–64.8 · "si llevas días orando y no pasa nada": TÚ, de rodillas junto a la cama, de noche, ciudad de hoy por la ventana.
  { at: 61.3, draw: (lt, t) => (<g>
    <Cam t={t} k={[[61.3, 540, 1250, 0.9], [64.8, 540, 1300, 1.05]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#0A0C14" />
      <rect x={560} y={500} width={420} height={600} fill={NIGHT} stroke="#2A2E3A" strokeWidth={20} />
      {Array.from({ length: 24 }, (_, i) => <rect key={i} x={590 + (i % 6) * 64} y={900 - Math.floor(i / 6) * 70 - rnd(i) * 60} width={40} height={300} fill="#05070C" />)}
      {Array.from({ length: 20 }, (_, i) => <rect key={`l${i}`} x={600 + rnd(i) * 360} y={760 + rnd(i + 4) * 300} width={6} height={8} fill="#FFD080" opacity={0.7} />)}
      <rect x={-200} y={1500} width={760} height={200} rx={30} fill="#141824" /><rect x={-200} y={1440} width={760} height={80} rx={30} fill="#1E2434" />
      <Kneel x={700} y={1720} s={1.05} rim="#9EB4E8" flip />
      <rect x={-1500} y={1700} width={4080} height={1200} fill="#06070C" />
    </Cam>
  </g>) },
  // 30 · 64.8–66.7 · "tal vez no es que Dios no te oyó": PRIMER PLANO, ojos cerrados; una lucecita sube.
  { at: 64.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[64.8, 560, 1050, 1.3], [66.7, 560, 1000, 1.45]]}>
      <rect x={-1500} y={-1500} width={4080} height={4920} fill="#06070C" />
      <Bust x={480} y={1300} s={1.4} rim="#9EB4E8" hair eye={0} tilt={10} />
      <circle cx={680} cy={1000 - io(t, 65.2, 66.7) * 700} r={22} fill={HALO} /><Soft cx={680} cy={1000 - io(t, 65.2, 66.7) * 700} rx={(90) * 1.15} ry={(90) * 1.15} c={HALO} o={0.4} />
    </Cam>
  </g>) },
  // 31 · 66.7–69.4 · "tal vez tu respuesta ya viene en camino": la cámara sube sobre la ciudad; una luz baja entre las nubes hacia tu ventana.
  { at: 66.7, draw: (lt, t) => { const dn = io(t, 66.9, 69.4); return (<g>
    <Cam t={t} k={[[66.7, 540, 1300, 0.6], [69.4, 540, 900, 0.55]]}>
      <PlumeDefs />
      <Night t={t} seed={87} />
      <GodRays x={540} y={-300 + dn * 900} t={t} dir={Math.PI / 2} spread={0.6} n={8} c="#FFF4DC" o={0.7} />
      <Linen x={540} y={-100 + dn * 1000} s={0.35} t={t} wings={1} />
      {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-300 + i * 60} y={1500 - rnd(i) * 400} width={50} height={1200} fill="#05070C" />)}
      {Array.from({ length: 60 }, (_, i) => <rect key={`w${i}`} x={-280 + rnd(i) * 1700} y={1200 + rnd(i + 3) * 500} width={6} height={9} fill="#FFD080" opacity={0.6} />)}
    </Cam>
  </g>); } },
  // 32 · 69.4–fin · "y alguien está peleando para que llegue": sobre las nubes, Miguel abre paso con la espada; vuelve a la sombra del inicio.
  { at: 69.4, draw: (lt, t) => (<g>
    <Cam t={t} k={[[69.4, 540, 900, 0.75], [72.2, 540, 900, 0.62]]}>
      <PlumeDefs />
      <Storm t={t} seed={70} />
      <Prince x={900} y={1300} s={0.8} t={t} o={1 - io(t, 70.4, 71.6) * 0.7} />
      <Michael x={320} y={1750} s={0.95} t={t} arm={0.5 + 0.5 * Math.sin(t * 5)} lean={8} />
      <Clash x={620} y={850} t={t} p={(t * 1.4) % 1} />
    </Cam>
    <rect width={1080} height={1920} fill="#000" opacity={io(t, 71.9, 72.5)} />
  </g>) },
];

export const { C: ZKDaniel21, total: ZK49_TOTAL } = makeFilm({
  worlds, W, voice: "zk49/voz.mp3", songVol: 0, cine: true, hits: [6.0, 38.7, 46.05, 54.4],
  keys: ["daniel", "respuesta", "dios", "veintiun", "dias", "alguien", "detuvo", "ayuno", "pan", "carne", "vino", "rio", "hombre", "lino", "rostro", "relampago", "ojos", "antorchas", "fuego", "voz", "multitud", "fuerzas", "suelo", "angel", "escalofrios", "primer", "oraste", "oidas", "venido", "principe", "persia", "opuso", "invisible", "bloqueando", "bloqueo", "miguel", "ayudarme", "dragon", "cielo", "batalla", "silencio", "orando", "nada", "oyo", "camino", "peleando", "llegue"],
});
