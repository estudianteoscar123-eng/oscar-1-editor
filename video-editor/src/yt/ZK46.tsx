import React from "react";
import d from "../../public/zk46/voz.json";
import { makeFilm, World, Cam, Bust, Clouds, Embers, io, io3, rnd, flashAt } from "./ZKC";
import { Sky } from "./ZKC2";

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

// Querubín: cuatro alas, manto cubierto de piedras engastadas en oro. dark 0→1 = la caída (oro se apaga, piedras a brasa, alas a negro).
const Cherub: React.FC<{ x: number; y: number; s?: number; t: number; dark?: number; open?: number; hl?: number; o?: number }> = ({ x, y, s = 1, t, dark = 0, open = 1, hl = -1, o = 1 }) => {
  const wc = dark > 0.5 ? "#140606" : "#FFF1C8", wr = dark > 0.5 ? EMBER : "#FFFFFF";
  const flap = Math.sin(t * 1.6) * 4;
  const wing = (side: number, up: number, len: number, k: number) => (
    <g key={`${side}${k}`} transform={`scale(${side} 1) rotate(${(up + flap) * open - 60 * (1 - open)} 60 -640)`}>
      <path d={`M60 -640 C ${200 * len} -${900 * len} ${520 * len} -${980 * len} ${700 * len} -${900 * len} C ${560 * len} -${780 * len} ${420 * len} -${700 * len} 70 -560 Z`} fill={wc} opacity={0.92 - dark * 0.2} />
      {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${90 + i * 10} ${-600 - i * 6} C ${220 * len + i * 40} ${-820 * len + i * 20} ${420 * len + i * 30} ${-880 * len + i * 14} ${600 * len - i * 30} ${-880 * len + i * 26}`} stroke={dark > 0.5 ? "#3A0A06" : "#D8B870"} strokeWidth={3} fill="none" opacity={0.55} />)}
      <path d={`M60 -640 C ${200 * len} -${900 * len} ${520 * len} -${980 * len} ${700 * len} -${900 * len}`} stroke={wr} strokeWidth={5} fill="none" opacity={0.9} />
    </g>
  );
  const gemsOn = 1 - dark * 0.7;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      <ellipse cx={0} cy={-700} rx={620} ry={760} fill={dark > 0.5 ? EMBER : GOLD} opacity={0.22 * (1 - dark * 0.4)} filter="url(#cb40)" />
      {wing(1, 18, 1, 0)}{wing(-1, 18, 1, 0)}{wing(1, -38, 0.78, 1)}{wing(-1, -38, 0.78, 1)}
      {/* manto */}
      <path d="M-150 -700 C -170 -500 -230 -200 -270 0 L 270 0 C 230 -200 170 -500 150 -700 Z" fill={dark > 0.5 ? "#0C0404" : "#1A1830"} />
      <path d="M-150 -700 C -170 -500 -230 -200 -270 0" stroke={dark > 0.5 ? EMBER : GOLD} strokeWidth={6} fill="none" />
      <path d="M150 -700 C 170 -500 230 -200 270 0" stroke={dark > 0.5 ? EMBER : WHITE} strokeWidth={6} fill="none" opacity={0.9} />
      {/* piedras engastadas en oro */}
      {Array.from({ length: 30 }, (_, i) => {
        const r = Math.floor(i / 5), c = i % 5; const gx = (c - 2) * (52 + r * 10), gy = -620 + r * 100; const gi = (i + r) % 5;
        const on = hl < 0 || hl === gi ? 1 : 0.35; const tw = 0.7 + 0.3 * Math.sin(t * 5 + i * 1.7);
        return (<g key={i} transform={`translate(${gx} ${gy}) rotate(45)`} opacity={on}>
          <rect x={-17} y={-17} width={34} height={34} fill={dark > 0.5 ? "#2A0A06" : GOLD} />
          <rect x={-11} y={-11} width={22} height={22} fill={dark > 0.5 ? (gi === 0 ? EMBER : "#1A0A08") : GEMS[gi][0]} />
          <rect x={-8} y={-8} width={7} height={7} fill="#FFFFFF" opacity={0.8 * tw * gemsOn} />
        </g>);
      })}
      {/* cabeza con halo */}
      <circle cx={0} cy={-800} r={140} fill="none" stroke={dark > 0.5 ? "#5A1408" : GOLD} strokeWidth={8} opacity={0.8 * (1 - dark)} />
      <ellipse cx={0} cy={-800} rx={66} ry={82} fill={dark > 0.5 ? "#0A0404" : "#2A2236"} />
      <path d="M60 -830 C 66 -790 60 -760 40 -730" stroke={dark > 0.5 ? EMBER : WHITE} strokeWidth={5} fill="none" />
      <ellipse cx={-22} cy={-806} rx={10} ry={5} fill={dark > 0.5 ? EMBER : "#FFF4C8"} /><ellipse cx={22} cy={-806} rx={10} ry={5} fill={dark > 0.5 ? EMBER : "#FFF4C8"} />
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
    <Sky id="a1" stops={[[0, "#0A0E24"], [45, "#3A3A6A"], [75, "#D8A860"], [100, "#2A1C14"]]} />
    <Rays cx={540} cy={1050} t={t} />
    <Clouds t={t} o={0.45} />
    <Cam t={t} k={[[0, 540, 1150, 0.8], [2.7, 540, 1050, 0.95]]}>
      <circle cx={540} cy={1000} r={420} fill="url(#cLight)" opacity={0.9} />
      <Cherub x={540} y={1800} s={1.15} t={t} open={io3(t, 0, 1.4) * 0.6 + 0.4} />
      <Embers t={t} n={30} c={GOLD} />
    </Cam>
  </g>) },
  // 2 · 2.7–7.8 · "no se parece en nada a lo que te enseñaron": el diablo rojo de caricatura se agrieta y estalla en luz.
  { at: 2.7, draw: (lt, t) => {
    const crack = io(t, 4.4, 5.4), burst = io(t, 5.6, 6.4);
    return (<g>
      <rect width={1080} height={1920} fill="#100808" />
      <Cam t={t} k={[[2.7, 540, 1150, 1.0], [5.6, 540, 1100, 1.25], [7.8, 540, 1050, 0.9]]}>
        <Cartoon x={540} y={1450} o={1 - burst} crack={crack} />
        <circle cx={540} cy={1150} r={900 * burst} fill="url(#cLight)" opacity={burst} />
        <Cherub x={540} y={1800} s={1.0} t={t} o={io(t, 6.0, 7.0)} />
      </Cam>
      <rect width={1080} height={1920} fill="#FFF" opacity={flashAt(t, 5.7, 0.3) * 0.8} />
    </g>);
  } },
  // 3 · 7.8–13.0 · GENERAL: el Edén al amanecer, ríos de luz; el querubín protector de pie, alas extendidas sobre el huerto.
  { at: 7.8, draw: (lt, t) => (<g>
    <Sky id="a3" stops={[[0, "#1A2A4A"], [50, "#E8B878"], [70, "#FFE8B8"], [100, "#1E3A18"]]} />
    <Cam t={t} k={[[7.8, 540, 1100, 0.6], [13.0, 540, 1000, 0.75]]}>
      <circle cx={540} cy={900} r={260} fill={WHITE} opacity={0.9} /><circle cx={540} cy={900} r={700} fill="url(#cLight)" />
      <path d="M-700 1300 Q 540 1180 1800 1300 L 1800 2600 L -700 2600 Z" fill="#1E4A1A" />
      {[-400, -150, 180, 900, 1200, 1500].map((x, i) => <g key={i}><rect x={x - 16} y={1080 + (i % 2) * 40} width={32} height={260} fill="#2A1A0C" /><ellipse cx={x} cy={1060 + (i % 2) * 40} rx={170} ry={130} fill={i % 2 ? "#2E6A22" : "#3A7A2A"} /><ellipse cx={x + 40} cy={1020 + (i % 2) * 40} rx={90} ry={60} fill="#5A9A3A" opacity={0.6} />{Array.from({ length: 5 }, (_, k) => <circle key={k} cx={x - 80 + k * 40} cy={1040 + rnd(i * 5 + k) * 80} r={10} fill="#E8402A" />)}</g>)}
      <path d={`M540 1320 Q 420 1600 300 2000 M540 1320 Q 680 1600 900 2000`} stroke="#9AD8FF" strokeWidth={34} fill="none" opacity={0.7} />
      <path d={`M540 1320 Q 420 1600 300 2000`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.5 + 0.3 * Math.sin(t * 3)} />
      <Cherub x={540} y={1330} s={0.42} t={t} />
      <Embers t={t} n={20} c="#FFF4C0" />
    </Cam>
  </g>) },
  // 4 · 13.0–17.7 · PRIMER PLANO del rostro con halo: "lleno de sabiduría, perfecto en hermosura". Acercamiento lento.
  { at: 13.0, draw: (lt, t) => (<g>
    <Sky id="a4" stops={[[0, "#14122A"], [60, "#5A4A6A"], [100, "#1A1418"]]} />
    <Rays cx={540} cy={760} t={t} o={0.9} />
    <Cam t={t} k={[[13.0, 540, 900, 1.6], [17.7, 540, 820, 2.2]]}>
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
      <Cam t={t} k={[[17.7, 540, 1300, 1.6], [19.6, 420, 1230, 3.4], [21.0, 660, 1230, 3.4], [22.6, 520, 1330, 3.4], [24.3, 540, 1300, 2.0], [25.1, 540, 1250, 1.6]]}>
        <circle cx={540} cy={1250} r={700} fill={col} opacity={0.18} filter="url(#cb40)" />
        <Cherub x={540} y={1900} s={1.0} t={t} hl={hl} />
      </Cam>
      <rect width={1080} height={1920} fill={col} opacity={0.12 * (flashAt(t, 19.7, 0.3) + flashAt(t, 20.3, 0.3) + flashAt(t, 21.1, 0.3) + flashAt(t, 21.9, 0.3) + flashAt(t, 22.6, 0.3))} />
      <rect width={1080} height={1920} fill={GOLD} opacity={0.25 * flashAt(t, 24.5, 0.4)} />
    </g>);
  } },
  // 6 · 25.1–29.2 · GENERAL: camina en medio de piedras de fuego, en la cima del monte santo; cámara baja, contraluz dorado.
  { at: 25.1, draw: (lt, t) => (<g>
    <Sky id="a6" stops={[[0, "#1A0A10"], [50, "#6A2A1A"], [80, "#E8883A"], [100, "#1A0804"]]} />
    <Cam t={t} k={[[25.1, 300, 1200, 0.75], [29.2, 760, 1150, 0.9]]}>
      <circle cx={540} cy={900} r={600} fill="url(#cFire)" opacity={0.6} />
      <path d="M-700 1400 L 200 700 L 540 600 L 900 720 L 1800 1400 L 1800 2600 L -700 2600 Z" fill="#1A0A06" />
      <FireStones t={t} y={1380} />
      <Cherub x={260 + (t - 25.1) * 90} y={1370} s={0.5} t={t} />
      <Embers t={t} n={40} c="#FFB060" />
    </Cam>
  </g>) },
  // 7 · 29.2–34.1 · la voz de Dios: un haz de luz desde arriba; el querubín de rodillas, pequeño, bañado en luz (picado).
  { at: 29.2, draw: (lt, t) => (<g>
    <rect width={1080} height={1920} fill="#05060C" />
    <Cam t={t} k={[[29.2, 540, 900, 0.7], [34.1, 540, 1100, 0.9]]}>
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
      <rect width={1080} height={1920} fill="#08060A" />
      <g transform={`rotate(${-8 * io(t, 34.1, 35.0)} 540 960)`}>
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
      <Sky id="a9" stops={[[0, "#0A0A14"], [60, "#2A2030"], [100, "#0A0608"]]} />
      {war ? <Cam t={t} k={[[38.5, 540, 960, 1.0], [40.8, 540, 960, 1.2]]}>
        {[-1, 1].map((s) => <path key={s} d={`M${540 - s * 400} 1400 L ${540 + s * 300} 500`} stroke="#C8D0E0" strokeWidth={22} strokeLinecap="round" opacity={0.9 * (1 - io(t, 39.8, 40.6))} />)}
        <circle cx={540} cy={960} r={120} fill={WHITE} opacity={0.5 * flashAt(t, 39.9, 0.3)} filter="url(#cb16)" />
      </Cam> : temp ? <Cam t={t} k={[[40.8, 540, 960, 1.1], [42.5, 540, 960, 1.3]]}>
        <path d="M200 960 C 300 800 500 1100 620 920 C 720 780 820 1000 900 900" stroke="#3A5A2A" strokeWidth={40} fill="none" strokeLinecap="round" opacity={0.9 * (1 - io(t, 41.6, 42.3))} />
        <circle cx={900} cy={900} r={14} fill="#E8D040" opacity={1 - io(t, 41.6, 42.3)} />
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
      <Sky id="a10" stops={[[0, "#14081A"], [60, "#4A1A2A"], [100, "#0A0408"]]} />
      <Rays cx={540} cy={900} t={t} c="#FFC890" />
      <Cam t={t} k={[[44.3, 540, 1300, 0.8], [48.0, 540, 1000, 1.05]]}>
        <Cherub x={540} y={1900 - io3(t, 44.3, 47.0) * 300} s={1.2} t={t} dark={io(t, 46.5, 48.0) * 0.4} />
      </Cam>
    </g>);
    const fall = io(t, 49.6, 52.7);
    return (<g>
      <Sky id="a10b" stops={[[0, "#05030A"], [55, "#3A0A0A"], [100, "#140404"]]} />
      <Cam t={t} k={[[48.0, 540, 960, 0.9], [52.7, 540, 1100, 0.8]]}>
        <path d="M-700 1700 Q 540 1600 1800 1700 L 1800 2600 L -700 2600 Z" fill="#0A0606" />
        <g transform={`translate(${180 + fall * 520} ${-100 + fall * 1650}) rotate(${150})`}>
          <path d="M0 0 L -40 -900 L 40 -900 Z" fill="url(#cFire)" opacity={0.9} />
          <path d="M0 0 L -14 -700 L 14 -700 Z" fill="#FFE0A0" opacity={0.7} />
          <Cherub x={0} y={120} s={0.22} t={t} dark={1} />
        </g>
        <Embers t={t} n={50} c={EMBER} />
        <circle cx={700} cy={1650} r={400 * io(t, 52.3, 52.7)} fill={EMBER} opacity={io(t, 52.3, 52.7) * 0.6} filter="url(#cb40)" />
      </Cam>
      <rect width={1080} height={1920} fill="#FF8A40" opacity={flashAt(t, 52.6, 0.3) * 0.6} />
    </g>);
  } },
  // 11 · 52.7–fin · "El orgullo no hace ruido": primer plano de ti mirándote en un espejo; el reflejo tiene un brillo de oro… frío. Cierre en silencio.
  { at: 52.7, draw: (lt, t) => (<g>
    <rect width={1080} height={1920} fill="#07060A" />
    <Cam t={t} k={[[52.7, 540, 1000, 1.0], [57.9, 540, 980, 1.18]]}>
      <rect x={560} y={500} width={420} height={900} rx={20} fill="#1A1A24" stroke="#5A5A6A" strokeWidth={10} />
      <rect x={575} y={515} width={390} height={870} rx={14} fill="#2A2A3A" />
      <g opacity={0.7}><Bust x={770} y={1250} s={1.0} front rim={GOLD} side={-1} fill="#0A0A12" /></g>
      <circle cx={770} cy={940} r={130} fill="none" stroke={GOLD} strokeWidth={6} opacity={0.5 * io(t, 54.5, 55.5)} />
      <Bust x={320} y={1500} s={1.5} rim="#9EC4FF" side={1} fill="#05060A" />
    </Cam>
  </g>) },
];

export const { C: ZKLucifer, total: ZK46_TOTAL } = makeFilm({
  worlds, W, voice: "zk46/voz.mp3", songVol: 0,
  keys: ["lucifer", "caer", "biblia", "nada", "ezequiel", "querubin", "eden", "dios", "sabiduria", "hermosura", "piedras", "rubi", "diamante", "zafiro", "onice", "esmeralda", "oro", "fuego", "perfecto", "maldad", "guerra", "tentacion", "mismo", "corazon", "hermoso", "cayo", "orgullo", "ruido", "necesitas"],
});
