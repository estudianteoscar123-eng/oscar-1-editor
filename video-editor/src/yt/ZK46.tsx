import React from "react";
import d from "../../public/zk46/voz.json";
import { makeFilm, World, Cam, Bust, Clouds, Embers, io, io3, rnd, flashAt } from "./ZKC";
import { Sky } from "./ZKC2";
import { CineSky, GodRays, Haze, Motes, Glow, CineBust } from "./CineFX";

// ZK46 · Lucifer antes de caer (Ez 28:12-17). Sin música. Fórmula Leviatán + estándar "4 jinetes":
// el ser en pantalla en el segundo 0, contrapicado y contraluz, rasgos uno a uno (las piedras), "Pero…", caída, cierre personal.
// Paleta: oro + blanco celeste (antes) → rojo brasa y negro (después de la caída).
const FIX: Record<string, string> = { "safiro,": "zafiro,", "onise,": "ónice,", "edén,": "Edén," };
const W = (d as { w: string; s: number; e: number }[]).map((x) => ({ ...x, w: FIX[x.w] ?? x.w }));
const GOLD = "#FFD36A", WHITE = "#FFF8E6", EMBER = "#FF4A1A";
const GEMS: [string, string][] = [["#E0112B", "rubí"], ["#F4FBFF", "diamante"], ["#1E4BFF", "zafiro"], ["#2A2430", "ónice"], ["#13C46A", "esmeralda"]];

const Grain: React.FC<{ id: string }> = ({ id }) => (
  <g><filter id={id}><feTurbulence type="fractalNoise" baseFrequency="0.005 0.016" numOctaves={5} seed={7} /><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 0.92  0 0 0 0 0.75  0 0 0 1.5 -0.62" /></filter></g>
);

// Querubín (cine): alas de plumas en capas con degradado y borde de luz, manto con pliegues, pectoral de 9 piedras
// en oro (Ez 28:13), rostro de luz pura. dark 0→1 = la caída (oro se apaga, piedras a brasa, alas a negro, ojos de brasa).
const PECT = [0, 1, 2, 3, 4, 0, 2, 4, 1]; // posición → piedra (rubí, diamante, zafiro, ónice, esmeralda)
export const Wing: React.FC<{ len: number; dark: number; t: number }> = ({ len, dark, t }) => {
  const rows = [0, 1, 2].map((r) => {
    const N = 13 - r * 3;
    return Array.from({ length: N }, (_, k) => {
      const tt = k / (N - 1);
      const x = 30 + tt * 560 * len, y = -600 - Math.sin(tt * Math.PI * 0.85) * 320 * len + r * 46;
      const L = (r === 0 ? 170 + 300 * tt : r === 1 ? 120 + 150 * tt : 80 + 70 * tt) * len, w = (r === 0 ? 30 : r === 1 ? 26 : 22) * len;
      const ang = 100 - 82 * tt + Math.sin(t * 2 + k) * 1.5;
      return <g key={`${r}-${k}`} transform={`translate(${x} ${y}) rotate(${ang})`}>
        <path d={`M0 0 Q ${L * 0.5} ${-w} ${L} 0 Q ${L * 0.5} ${w} 0 0 Z`} fill={dark > 0.5 ? (r === 0 ? "#120606" : "#1C0A08") : r === 0 ? "url(#chW0)" : "url(#chW1)"} stroke={dark > 0.5 ? "#5A1408" : "#FFF6DC"} strokeWidth={1.6} strokeOpacity={0.6} />
        <path d={`M2 0 L ${L * 0.92} 0`} stroke={dark > 0.5 ? "#3A0A06" : "#C8A050"} strokeWidth={1.4} opacity={0.6} />
      </g>;
    });
  });
  return <g>{rows[0]}{rows[1]}{rows[2]}</g>;
};
const Cherub: React.FC<{ x: number; y: number; s?: number; t: number; dark?: number; open?: number; hl?: number; o?: number }> = ({ x, y, s = 1, t, dark = 0, open = 1, hl = -1, o = 1 }) => {
  const flap = Math.sin(t * 1.4) * 4;
  const D = dark > 0.5;
  const wing = (side: number, up: number, len: number) => (
    <g transform={`scale(${side} 1) rotate(${(up + flap) * open - 50 * (1 - open)} 40 -620)`}><Wing len={len} dark={dark} t={t} /></g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <defs>
        <linearGradient id="chW0" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFF4D8" /><stop offset="60%" stopColor="#F2D58A" /><stop offset="100%" stopColor="#B88A3A" /></linearGradient>
        <linearGradient id="chW1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="100%" stopColor="#F4E2B0" /></linearGradient>
        <linearGradient id="chR" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor={D ? "#0A0404" : "#2A2448"} /><stop offset="45%" stopColor={D ? "#140606" : "#14122A"} /><stop offset="100%" stopColor={D ? "#2A0A06" : "#3A2E58"} /></linearGradient>
        <radialGradient id="chF"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="45%" stopColor="#FFF2CC" /><stop offset="100%" stopColor="#FFD36A" stopOpacity={0} /></radialGradient>
      </defs>
      <ellipse cx={0} cy={-700} rx={720} ry={820} fill={D ? EMBER : GOLD} opacity={0.2 * (1 - dark * 0.5)} filter="url(#cb40)" />
      {wing(1, 40, 0.78)}{wing(-1, 40, 0.78)}{wing(1, -18, 1)}{wing(-1, -18, 1)}
      {/* cuerpo: hombros anchos, brazos, cintura con cinto de oro, manto que se abre */}
      <path d="M-110 -720 C -190 -715 -230 -690 -240 -640 L -220 -520 C -170 -480 -140 -420 -130 -380 C -170 -250 -240 -120 -300 0 L 300 0 C 240 -120 170 -250 130 -380 C 140 -420 170 -480 220 -520 L 240 -640 C 230 -690 190 -715 110 -720 Z" fill="url(#chR)" />
      {[-200, -100, 0, 100, 200].map((fx, i) => <path key={i} d={`M${fx * 0.3} -360 C ${fx * 0.5} -260 ${fx * 0.8} -130 ${fx} 0`} stroke="#000" strokeWidth={12} opacity={0.3} fill="none" />)}
      {[-1, 1].map((sd) => <g key={sd}>
        <path d={`M${sd * 232} -630 C ${sd * 262} -540 ${sd * 268} -440 ${sd * 258} -330`} stroke={D ? "#0C0404" : "#221E3C"} strokeWidth={62} strokeLinecap="round" fill="none" />
        <path d={`M${sd * 262} -630 C ${sd * 292} -540 ${sd * 296} -440 ${sd * 284} -330`} stroke={sd > 0 ? (D ? EMBER : "#FFF6DC") : D ? "#5A1408" : GOLD} strokeWidth={4} fill="none" opacity={0.85} />
        <ellipse cx={sd * 258} cy={-310} rx={28} ry={34} fill={D ? "#1A0806" : "#F0D8A8"} />
        <ellipse cx={sd * 236} cy={-650} rx={58} ry={42} fill={D ? "#2A0A06" : "#C89A3A"} stroke={D ? EMBER : "#FFE9A8"} strokeWidth={4} />
      </g>)}
      <path d="M-110 -720 C -190 -715 -230 -690 -240 -640 L -220 -520 C -170 -480 -140 -420 -130 -380 C -170 -250 -240 -120 -300 0" stroke={D ? EMBER : GOLD} strokeWidth={6} fill="none" />
      <path d="M110 -720 C 190 -715 230 -690 240 -640 L 220 -520 C 170 -480 140 -420 130 -380 C 170 -250 240 -120 300 0" stroke={D ? EMBER : "#FFF6DC"} strokeWidth={6} fill="none" />
      <rect x={-136} y={-394} width={272} height={26} rx={8} fill={D ? "#3A0A06" : GOLD} />
      <path d="M-34 -748 L 34 -748 L 40 -700 L -40 -700 Z" fill={D ? "#0A0404" : "#3A2E48"} /><path d="M-40 -705 Q 0 -690 40 -705" stroke={D ? EMBER : GOLD} strokeWidth={6} fill="none" />
      {/* pectoral 3×3 en oro (Ez 28:13) */}
      <rect x={-98} y={-650} width={196} height={200} rx={16} fill={D ? "#1A0806" : "#C89A3A"} stroke={D ? "#3A0A06" : "#FFE9A8"} strokeWidth={5} />
      {PECT.map((gi, i) => { const gx = -62 + (i % 3) * 62, gy = -612 + Math.floor(i / 3) * 62; const on = hl < 0 || hl === gi ? 1 : 0.25; const tw = 0.6 + 0.4 * Math.sin(t * 4 + i * 1.9);
        return <g key={i} opacity={on}>
          <circle cx={gx} cy={gy} r={26} fill={D ? "#2A0A06" : "#8A6420"} />
          <ellipse cx={gx} cy={gy} rx={19} ry={21} fill={D ? (gi === 0 ? EMBER : "#140606") : GEMS[gi][0]} />
          <ellipse cx={gx - 6} cy={gy - 7} rx={6} ry={4} fill="#FFFFFF" opacity={0.85 * tw * (1 - dark)} />
          {hl === gi && <circle cx={gx} cy={gy} r={60} fill={GEMS[gi][0]} opacity={0.5} filter="url(#cb16)" />}
        </g>; })}
      {/* cabello y rostro de luz */}
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 40} -890 C ${sd * 120} -870 ${sd * 130} -770 ${sd * 118} -700 C ${sd * 110} -660 ${sd * 96} -640 ${sd * 84} -626 C ${sd * 90} -680 ${sd * 80} -760 ${sd * 56} -800 Z`} fill={D ? "#1A0806" : "#D8A850"} opacity={0.9} />)}
      {[-1, 1].map((sd) => <path key={`h${sd}`} d={`M${sd * 50} -880 C ${sd * 110} -850 ${sd * 118} -760 ${sd * 104} -680`} stroke={D ? "#3A0A06" : "#FFE6A8"} strokeWidth={3} fill="none" opacity={0.7} />)}
      <ellipse cx={0} cy={-810} rx={70} ry={88} fill={D ? "#0A0404" : "url(#chF)"} />
      {!D && <circle cx={0} cy={-810} r={190} fill="#FFF6DC" opacity={0.35} filter="url(#cb40)" />}
      {D && <><ellipse cx={-24} cy={-816} rx={11} ry={5} fill={EMBER} /><ellipse cx={24} cy={-816} rx={11} ry={5} fill={EMBER} /><circle cx={0} cy={-816} r={60} fill={EMBER} opacity={0.25} filter="url(#cb16)" /></>}
      <circle cx={0} cy={-810} r={150} fill="none" stroke={D ? "#5A1408" : GOLD} strokeWidth={6} opacity={0.7 * (1 - dark)} />
    </g>
  );
};

// el diablo "de dibujo" que te enseñaron: rojo, cuernos, tridente
const Cartoon: React.FC<{ x: number; y: number; o: number; crack: number }> = ({ x, y, o, crack }) => o <= 0 ? null : (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <path d="M-60 -520 L -90 -620 L -30 -560 Z M60 -520 L 90 -620 L 30 -560 Z" fill="#C8141A" />
    <circle cx={0} cy={-480} r={70} fill="#C8141A" />
    <path d="M-110 -400 L 110 -400 L 140 0 L -140 0 Z" fill="#B0101A" />
    <path d="M140 -100 Q 260 -60 240 60 L 270 40" stroke="#B0101A" strokeWidth={16} fill="none" />
    <path d="M-200 -560 L -200 40 M-240 -560 L -200 -620 L -160 -560 M-200 -620 L -200 -560" stroke="#3A2A20" strokeWidth={14} fill="none" />
    {crack > 0 && <path d="M0 -620 L -30 -420 L 30 -300 L -20 -120 L 20 0" stroke={WHITE} strokeWidth={8 * crack} fill="none" filter="url(#cb8)" />}
  </g>
);

const FireStones: React.FC<{ t: number; y: number }> = ({ t, y }) => (
  <g>{Array.from({ length: 26 }, (_, i) => { const x = -300 + (i % 13) * 140 + (Math.floor(i / 13) % 2) * 70; const yy = y + Math.floor(i / 13) * 120; const p = 0.6 + 0.4 * Math.sin(t * 3 + i);
    return <g key={i}><ellipse cx={x} cy={yy} rx={60} ry={22} fill="#3A0C04" /><ellipse cx={x} cy={yy - 4} rx={48} ry={15} fill="#FF7A2A" opacity={p} /><ellipse cx={x} cy={yy - 10} rx={70} ry={50} fill="#FF5A1A" opacity={0.25 * p} filter="url(#cb16)" /></g>; })}</g>
);

const Rays: React.FC<{ cx: number; cy: number; o?: number; c?: string; t: number }> = ({ cx, cy, o = 1, c = "#FFF1C8", t }) => (
  <g opacity={o}>{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + t * 0.05; return <path key={i} d={`M${cx} ${cy} L ${cx + Math.cos(a) * 1600} ${cy + Math.sin(a) * 1600} L ${cx + Math.cos(a + 0.07) * 1600} ${cy + Math.sin(a + 0.07) * 1600} Z`} fill={c} opacity={0.07} filter="url(#cb16)" />; })}</g>
);

const worlds: World[] = [
  // 1 · 0–2.7 · CONTRAPICADO: el querubín de luz, alas abriéndose a contraluz, piedras centelleando. Se entiende en 1 segundo.
  { at: 0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[0, 540, 1150, 0.8], [2.7, 540, 1050, 0.95]]}>
      <CineSky t={t} top="#070A1E" mid="#3A3058" low="#E0A860" c1={[0.55, 0.5, 0.62]} c2={[0.95, 0.78, 0.5]} seed={4} />
      <Glow x={540} y={1050} r={900} c="#FFE2A0" o={0.9} />
      <GodRays x={540} y={1000} t={t} dir={-Math.PI / 2} spread={2.6} n={14} c="#FFF0C8" />
      <Haze t={t} y={1700} c="#F0C890" o={0.45} />
      <Cherub x={540} y={1800} s={1.15} t={t} open={io3(t, 0, 1.4) * 0.6 + 0.4} />
      <Motes t={t} c="#FFE6B0" n={60} />
    </Cam>
  </g>) },
  // 2 · 2.7–7.8 · "no se parece en nada a lo que te enseñaron": el diablo rojo de caricatura se agrieta y estalla en luz.
  { at: 2.7, draw: (lt, t) => {
    const crack = io(t, 4.4, 5.4), burst = io(t, 5.6, 6.4);
    return (<g>
      <Cam t={t} k={[[2.7, 540, 1150, 1.0], [5.6, 540, 1100, 1.25], [7.8, 540, 1050, 0.9]]}>
        <CineSky t={t} top="#0A0406" mid="#2A0C0C" low="#4A1A10" c1={[0.3, 0.08, 0.06]} c2={[0.5, 0.15, 0.1]} seed={51} />
        <Glow x={540} y={1100} r={700} c="#FF3A1A" o={0.5 * (1 - burst)} />
        <Haze t={t} y={1500} c="#5A1A10" o={0.5} />
        <Cartoon x={540} y={1450} o={1 - burst} crack={crack} />
        <circle cx={540} cy={1150} r={900 * burst} fill="url(#cLight)" opacity={burst} />
        <Cherub x={540} y={1800} s={1.0} t={t} o={io(t, 6.0, 7.0)} />
      </Cam>
      <rect width={1080} height={1920} fill="#FFF" opacity={flashAt(t, 5.7, 0.3) * 0.8} />
    </g>);
  } },
  // 3 · 7.8–13.0 · GENERAL: el Edén al amanecer, ríos de luz; el querubín protector de pie, alas extendidas sobre el huerto.
  { at: 7.8, draw: (lt, t) => (<g>
    <Cam t={t} k={[[7.8, 540, 1100, 0.6], [13.0, 540, 1000, 0.75]]}>
      <CineSky t={t} top="#1A2A4A" mid="#D8A878" low="#FFE8B8" c1={[0.95, 0.85, 0.7]} c2={[1, 0.92, 0.78]} o2={0.6} seed={12} />
      <GodRays x={540} y={900} t={t} dir={Math.PI / 2} spread={2.8} n={12} />
      <circle cx={540} cy={900} r={260} fill={WHITE} opacity={0.9} /><circle cx={540} cy={900} r={700} fill="url(#cLight)" />
      <path d="M-700 1300 Q 540 1180 1800 1300 L 1800 2600 L -700 2600 Z" fill="#1E4A1A" />
      {[-400, -150, 180, 900, 1200, 1500].map((x, i) => <g key={i}><rect x={x - 16} y={1080 + (i % 2) * 40} width={32} height={260} fill="#2A1A0C" /><ellipse cx={x} cy={1060 + (i % 2) * 40} rx={170} ry={130} fill={i % 2 ? "#2E6A22" : "#3A7A2A"} /><ellipse cx={x + 40} cy={1020 + (i % 2) * 40} rx={90} ry={60} fill="#5A9A3A" opacity={0.6} />{Array.from({ length: 5 }, (_, k) => <circle key={k} cx={x - 80 + k * 40} cy={1040 + rnd(i * 5 + k) * 80} r={10} fill="#E8402A" />)}</g>)}
      <path d="M560 1330 C 700 1450 300 1560 520 1700 C 720 1820 340 1950 460 2200" stroke="#7AB8E0" strokeWidth={90} fill="none" opacity={0.8} />
      <path d="M560 1330 C 700 1450 300 1560 520 1700 C 720 1820 340 1950 460 2200" stroke="#E8F6FF" strokeWidth={10} fill="none" opacity={0.6} strokeDasharray="40 60" strokeDashoffset={-t * 60} />
      <Haze t={t} y={1340} c="#FFF0D0" o={0.5} />
      <Cherub x={540} y={1330} s={0.42} t={t} />
      <Motes t={t} c="#FFF4C0" n={50} rise={20} />
    </Cam>
  </g>) },
  // 4 · 13.0–17.7 · PRIMER PLANO del rostro con halo: "lleno de sabiduría, perfecto en hermosura". Acercamiento lento.
  { at: 13.0, draw: (lt, t) => (<g>
    <Cam t={t} k={[[13.0, 540, 900, 1.6], [17.7, 540, 820, 2.2]]}>
      <CineSky t={t} top="#0A0A20" mid="#3A3258" low="#C89A60" c1={[0.5, 0.45, 0.62]} c2={[0.9, 0.75, 0.5]} seed={61} />
      <GodRays x={540} y={1090} t={t} dir={-Math.PI / 2} spread={3.0} n={16} />
      <Motes t={t} c="#FFE6B0" n={40} rise={15} />
      <circle cx={540} cy={800} r={500} fill="url(#cLight)" />
      <Cherub x={540} y={1600} s={1.0} t={t} />
      <circle cx={540} cy={800} r={160} fill={GOLD} opacity={0.25 * io(t, 15.8, 16.6)} filter="url(#cb16)" />
    </Cam>
  </g>) },
  // 5 · 17.7–25.1 · DETALLE: la cámara recorre el pecho; cada piedra se enciende cuando se nombra (rubí 19.7, diamante 20.3, zafiro 21.1, ónice 21.9, esmeralda 22.6) y al final todo el oro (24.5).
  { at: 17.7, draw: (lt, t) => {
    const hl = t > 24.3 ? -1 : t > 22.5 ? 4 : t > 21.8 ? 3 : t > 21.0 ? 2 : t > 20.2 ? 1 : t > 19.6 ? 0 : -1;
    const col = hl >= 0 ? GEMS[hl][0] : GOLD;
    return (<g>
      <rect width={1080} height={1920} fill="#0A0814" />
      <Cam t={t} k={[[17.7, 540, 1300, 1.5], [19.6, 478, 1288, 4.2], [20.3, 540, 1288, 4.2], [21.1, 602, 1288, 4.2], [21.9, 478, 1350, 4.2], [22.6, 540, 1350, 4.2], [24.3, 540, 1320, 2.0], [25.1, 540, 1250, 1.5]]}>
        <circle cx={540} cy={1250} r={700} fill={col} opacity={0.18} filter="url(#cb40)" />
        <Cherub x={540} y={1900} s={1.0} t={t} hl={hl} />
      </Cam>
      <rect width={1080} height={1920} fill={col} opacity={0.12 * (flashAt(t, 19.7, 0.3) + flashAt(t, 20.3, 0.3) + flashAt(t, 21.1, 0.3) + flashAt(t, 21.9, 0.3) + flashAt(t, 22.6, 0.3))} />
      <rect width={1080} height={1920} fill={GOLD} opacity={0.25 * flashAt(t, 24.5, 0.4)} />
    </g>);
  } },
  // 6 · 25.1–29.2 · GENERAL: camina en medio de piedras de fuego, en la cima del monte santo; cámara baja, contraluz dorado.
  { at: 25.1, draw: (lt, t) => (<g>
    <Cam t={t} k={[[25.1, 300, 1200, 0.75], [29.2, 760, 1150, 0.9]]}>
      <CineSky t={t} top="#12060A" mid="#5A1E16" low="#F08A3A" c1={[0.5, 0.2, 0.15]} c2={[0.9, 0.45, 0.2]} seed={21} />
      <circle cx={540} cy={900} r={600} fill="url(#cFire)" opacity={0.6} />
      <path d="M-700 1400 L 200 700 L 540 600 L 900 720 L 1800 1400 L 1800 2600 L -700 2600 Z" fill="#1A0A06" />
      <FireStones t={t} y={1380} />
      <Haze t={t} y={1300} c="#FF8A40" o={0.35} />
      <Cherub x={260 + (t - 25.1) * 90} y={1370} s={0.5} t={t} />
      <Motes t={t} c="#FFB060" n={70} rise={90} />
    </Cam>
  </g>) },
  // 7 · 29.2–34.1 · la voz de Dios: un haz de luz desde arriba; el querubín de rodillas, pequeño, bañado en luz (picado).
  { at: 29.2, draw: (lt, t) => (<g>
    <Cam t={t} k={[[29.2, 540, 900, 0.7], [34.1, 540, 1100, 0.9]]}>
      <CineSky t={t} top="#020308" mid="#0C1020" low="#14182A" c1={[0.15, 0.17, 0.25]} c2={[0.3, 0.32, 0.42]} seed={71} />
      <GodRays x={540} y={-300} t={t} dir={Math.PI / 2} spread={0.5} n={9} c="#FFFFFF" />
      <Haze t={t} y={1560} c="#D8DCE8" o={0.35} />
      <path d="M380 -400 L 700 -400 L 980 1600 L 100 1600 Z" fill={WHITE} opacity={0.18 + 0.05 * Math.sin(t * 2)} filter="url(#cb16)" />
      <circle cx={540} cy={-200} r={500} fill="url(#cLight)" />
      <ellipse cx={540} cy={1560} rx={380} ry={60} fill={WHITE} opacity={0.3} filter="url(#cb16)" />
      <Cherub x={540} y={1560} s={0.55} t={t} />
      {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={420 + rnd(i) * 240} cy={((t * 80 + rnd(i + 3) * 1600) % 1600)} r={2 + rnd(i + 1) * 3} fill={WHITE} opacity={0.6} />)}
    </Cam>
  </g>) },
  // 8 · 34.1–38.5 · "Pero…": la luz parpadea, plano holandés; una grieta roja nace en la piedra central; el oro empieza a apagarse.
  { at: 34.1, draw: (lt, t) => {
    const crack = io(t, 36.4, 37.4), dim = io(t, 36.6, 38.5) * 0.45;
    return (<g>
      <g transform={`rotate(${-8 * io(t, 34.1, 35.0)} 540 960)`}>
        <CineSky t={t} top="#06040A" mid="#2A1420" low="#5A2A18" c1={[0.3, 0.15, 0.15]} c2={[0.55, 0.25, 0.15]} seed={81} speed={20} />
        <Cam t={t} k={[[34.1, 540, 1100, 1.6], [36.4, 540, 1180, 2.6], [38.5, 540, 1180, 2.9]]}>
          <circle cx={540} cy={1100} r={600} fill={dim > 0.2 ? EMBER : GOLD} opacity={0.2} filter="url(#cb40)" />
          <Cherub x={540} y={1800} s={1.0} t={t} dark={dim} />
          <path d={`M540 ${1080 - 120 * crack} L 520 1110 L 556 1150 L 530 ${1180 + 60 * crack}`} stroke={EMBER} strokeWidth={6} fill="none" opacity={crack} />
          <circle cx={540} cy={1130} r={60} fill={EMBER} opacity={0.6 * crack} filter="url(#cb16)" />
        </Cam>
      </g>
      <rect width={1080} height={1920} fill="#000" opacity={0.5 * (Math.sin(t * 23) > 0.6 && t > 35.8 && t < 37.2 ? 1 : 0)} />
    </g>);
  } },
  // 9 · 38.5–44.3 · "no fue una guerra" (espadas que se cruzan y se borran) → "fue mirarse a sí mismo": se inclina sobre un estanque de oro; su reflejo sonríe con ojos rojos.
  { at: 38.5, draw: (lt, t) => {
    const war = t < 40.8, temp = t >= 40.8 && t < 42.5;
    return (<g>
      <CineSky t={t} top="#05050C" mid="#1A1626" low="#2A1A14" c1={[0.22, 0.2, 0.3]} c2={[0.4, 0.3, 0.25]} seed={91} />
      <Haze t={t} y={1500} c="#6A5A40" o={0.4} />
      {war ? <Cam t={t} k={[[38.5, 540, 960, 1.0], [40.8, 540, 960, 1.2]]}>
        <g opacity={1 - io(t, 40.2, 40.8)}>
          {[-1, 1].map((sd) => { const sw = io3(t, 38.6, 39.9); return <g key={sd} transform={`rotate(${sd * (40 - 30 * sw)} ${540 + sd * 360} 1500)`}>
            <path d={`M${540 + sd * 360} 1500 L ${540 + sd * 360} 700`} stroke="#E8ECF4" strokeWidth={26} strokeLinecap="round" />
            <path d={`M${540 + sd * 372} 1500 L ${540 + sd * 372} 700`} stroke="#FFFFFF" strokeWidth={4} />
            <rect x={540 + sd * 360 - 70} y={1500} width={140} height={22} rx={8} fill={GOLD} /><rect x={540 + sd * 360 - 14} y={1522} width={28} height={120} fill="#3A2210" />
          </g>; })}
          {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2, k = io(t, 39.9, 40.5); return <path key={i} d={`M540 880 l ${Math.cos(a) * 200 * k} ${Math.sin(a) * 200 * k}`} stroke="#FFE0A0" strokeWidth={4} opacity={(1 - k) * (t > 39.9 ? 1 : 0)} />; })}
          <circle cx={540} cy={880} r={160} fill={WHITE} opacity={0.6 * flashAt(t, 39.9, 0.35)} filter="url(#cb16)" />
        </g>
      </Cam> : temp ? <Cam t={t} k={[[40.8, 540, 960, 1.1], [42.5, 540, 960, 1.3]]}>
        <g opacity={1 - io(t, 41.8, 42.4)}>
          <defs><linearGradient id="snk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#4A6A2A" /><stop offset="50%" stopColor="#1A2A10" /><stop offset="100%" stopColor="#060A04" /></linearGradient></defs>
          <path d="M-200 820 C 100 760 500 840 1300 700" stroke="#140C08" strokeWidth={70} fill="none" strokeLinecap="round" />
          <path d="M-200 800 C 100 740 500 820 1300 680" stroke="#6A4A2A" strokeWidth={4} fill="none" opacity={0.6} />
          {[[380, 860], [760, 800]].map(([fx, fy], i) => <g key={i}><path d={`M${fx} ${fy - 50} L ${fx} ${fy - 10}`} stroke="#2A1A0A" strokeWidth={6} /><circle cx={fx} cy={fy + 20} r={46} fill="#9A1010" /><circle cx={fx - 14} cy={fy + 4} r={12} fill="#FFFFFF" opacity={0.55} /><circle cx={fx} cy={fy + 20} r={90} fill="#FF3A2A" opacity={0.2} filter="url(#cb16)" /></g>)}
          {[0, 1, 2].map((k) => <ellipse key={k} cx={560 + k * 30} cy={800 + k * 50} rx={150 - k * 20} ry={40} fill="none" stroke="url(#snk)" strokeWidth={46} />)}
          {[0, 1, 2].map((k) => <ellipse key={`s${k}`} cx={560 + k * 30} cy={800 + k * 50} rx={150 - k * 20} ry={40} fill="none" stroke="#9AC070" strokeWidth={3} strokeDasharray="8 14" opacity={0.6} />)}
          <path d={`M600 950 C 560 1060 640 1140 ${600 + Math.sin(t * 2) * 20} 1200 C 590 1260 640 1300 700 1290`} stroke="url(#snk)" strokeWidth={40} fill="none" strokeLinecap="round" />
          <path d="M680 1270 C 720 1250 780 1260 800 1290 C 780 1320 720 1330 680 1310 Z" fill="#1A2A10" stroke="#9AC070" strokeWidth={3} />
          <ellipse cx={760} cy={1284} rx={9} ry={6} fill="#F0D040" /><path d="M760 1284 l 0 0" stroke="#000" strokeWidth={4} />
          <path d={`M800 1295 l ${26 + Math.sin(t * 20) * 10} -6 M800 1295 l ${26 + Math.sin(t * 20) * 10} 8`} stroke="#C81A1A" strokeWidth={4} />
        </g>
      </Cam> : <Cam t={t} k={[[42.5, 540, 1100, 0.9], [44.3, 540, 1250, 1.4]]}>
        <ellipse cx={540} cy={1350} rx={480} ry={140} fill="#3A2A10" />
        <ellipse cx={540} cy={1350} rx={440} ry={120} fill={GOLD} opacity={0.55} />
        <g transform="translate(0 2700) scale(1 -1)" opacity={0.55}><Cherub x={540} y={1350} s={0.55} t={t} dark={io(t, 43.2, 44.0) * 0.6} /></g>
        <Cherub x={540} y={1340} s={0.55} t={t} />
        <circle cx={528} cy={1650} r={10} fill={EMBER} opacity={io(t, 43.3, 43.8)} /><circle cx={552} cy={1650} r={10} fill={EMBER} opacity={io(t, 43.3, 43.8)} />
      </Cam>}
    </g>);
  } },
  // 10 · 44.3–52.7 · "se enalteció tu corazón": se eleva, gigante, contrapicado (44.3–48) → "cayó": se desploma como un meteoro de fuego hacia la tierra, alas en llamas.
  { at: 44.3, draw: (lt, t) => {
    if (t < 48.0) return (<g>
      <Cam t={t} k={[[44.3, 540, 1300, 0.8], [48.0, 540, 1000, 1.05]]}>
        <CineSky t={t} top="#0A0414" mid="#3A1430" low="#C86A3A" c1={[0.35, 0.15, 0.3]} c2={[0.85, 0.45, 0.3]} seed={101} />
        <GodRays x={540} y={1150} t={t} dir={-Math.PI / 2} spread={2.8} n={14} c="#FFC890" />
        <Motes t={t} c="#FFC890" n={50} rise={60} />
        <Cherub x={540} y={1900 - io3(t, 44.3, 47.0) * 300} s={1.2} t={t} dark={io(t, 46.5, 48.0) * 0.4} />
      </Cam>
    </g>);
    const fall = io(t, 49.6, 52.7);
    return (<g>
      <Cam t={t} k={[[48.0, 540, 960, 0.9], [52.7, 540, 1100, 0.8]]}>
        <CineSky t={t} top="#040208" mid="#2A0808" low="#5A140A" c1={[0.35, 0.08, 0.06]} c2={[0.6, 0.15, 0.08]} seed={30} speed={30} />
        <path d="M-700 1700 Q 540 1600 1800 1700 L 1800 2600 L -700 2600 Z" fill="#0A0606" />
        <g transform={`translate(${180 + fall * 520} ${-100 + fall * 1650}) rotate(${150})`}>
          <path d="M0 0 L -110 -1300 L 110 -1300 Z" fill="url(#cFire)" opacity={0.9} />
          <path d="M0 0 L -30 -1000 L 30 -1000 Z" fill="#FFE0A0" opacity={0.75} />
          {Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 160} cy={-200 - ((t * 900 + rnd(i + 2) * 1200) % 1200)} r={6 + rnd(i + 4) * 10} fill="#FFB060" opacity={0.7} />)}
          <Cherub x={0} y={260} s={0.5} t={t} dark={1} />
          <circle cx={0} cy={-60} r={120} fill={EMBER} opacity={0.5} filter="url(#cb40)" />
        </g>
        <Embers t={t} n={50} c={EMBER} />
        <circle cx={700} cy={1650} r={400 * io(t, 52.3, 52.7)} fill={EMBER} opacity={io(t, 52.3, 52.7) * 0.6} filter="url(#cb40)" />
      </Cam>
      <rect width={1080} height={1920} fill="#FF8A40" opacity={flashAt(t, 52.6, 0.3) * 0.6} />
    </g>);
  } },
  // 11 · 52.7–fin · "El orgullo no hace ruido": primer plano de ti mirándote en un espejo; el reflejo tiene un brillo de oro… frío. Cierre en silencio.
  { at: 52.7, draw: (lt, t) => (<g>
    <Cam t={t} k={[[52.7, 540, 1000, 1.0], [57.9, 540, 980, 1.18]]}>
      <rect x={-600} y={-600} width={2300} height={3200} fill="#07060A" />
      <Glow x={770} y={900} r={600} c="#FFD36A" o={0.35} />
      <path d="M-200 300 L 60 300 L 260 2200 L -200 2200 Z" fill="#9EC4FF" opacity={0.06} filter="url(#cb16)" />
      <Motes t={t} c="#C8D0E8" n={30} rise={10} />
      <rect x={560} y={500} width={420} height={900} rx={20} fill="#1A1A24" stroke="#5A5A6A" strokeWidth={10} />
      <rect x={575} y={515} width={390} height={870} rx={14} fill="#2A2A3A" />
      <g opacity={0.7}><Bust x={770} y={1250} s={1.0} front rim={GOLD} side={-1} fill="#0A0A12" /></g>
      <circle cx={770} cy={940} r={130} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.5 * io(t, 54.5, 55.5)} />
      <CineBust x={320} y={1500} s={1.5} key="#FFD36A" rim="#9EC4FF" />
    </Cam>
  </g>) },
];

export const { C: ZKLucifer, total: ZK46_TOTAL } = makeFilm({
  worlds, W, voice: "zk46/voz.mp3", songVol: 0, cine: true, hits: [5.6, 36.4, 39.9, 52.4],
  keys: ["lucifer", "caer", "biblia", "nada", "ezequiel", "querubin", "eden", "dios", "sabiduria", "hermosura", "piedras", "rubi", "diamante", "zafiro", "onice", "esmeralda", "oro", "fuego", "perfecto", "maldad", "guerra", "tentacion", "mismo", "corazon", "hermoso", "cayo", "orgullo", "ruido", "necesitas"],
});
