import React from "react";
import dv from "../../public/zk29/voz.json";
import { io, rnd, RED, GOLD } from "./ZK17";
import { Dust3D, Shock, Sparks, Flash, shake, sp } from "./ZK24";
import { Fig, LightOne, Big, Scroll } from "./ZK27";
import { makeZK, loadWords, finderExact, Shot } from "./ZKEngine";

// ZK · PEDRO SOBRE EL AGUA (6 dic.). Gancho = ACCIÓN en el cuadro 0 (sin texto): tormenta, Pedro baja de la
// barca, cae un rayo, una ola revienta y empieza a hundirse. Validado: 6,3M en TikTok MX.

const W = loadWords(dv);
const T = finderExact(W);
const END = W[W.length - 1].e;

const D = () => (
  <defs>
    <linearGradient id="stormP" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#020308" /><stop offset="60%" stopColor="#0E1424" /><stop offset="100%" stopColor="#1C2A40" /></linearGradient>
    <linearGradient id="seaP" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1E3450" /><stop offset="100%" stopColor="#03060C" /></linearGradient>
    <linearGradient id="woodP" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8A5A2A" /><stop offset="100%" stopColor="#2A1408" /></linearGradient>
  </defs>
);
const Rain: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => <g opacity={o}>{Array.from({ length: 130 }, (_, i) => { const z = rnd(i + 9); const x = rnd(i) * 1300 - 100, y = (rnd(i + 5) * 2100 + t * (1300 + z * 900)) % 2200 - 140; return <path key={i} d={`M${x} ${y} l -26 ${50 + z * 50}`} stroke="#AAC0E0" strokeWidth={1.5 + z * 2.5} opacity={0.2 + z * 0.3} />; })}</g>;
const Bolt: React.FC<{ t: number; at: number; x?: number }> = ({ t, at, x = 700 }) => { const p = (t - at) / 0.35; if (p < 0 || p > 1) return null; const pts = Array.from({ length: 9 }, (_, i) => `${x + (rnd(i + Math.round(at * 10)) - 0.5) * 220},${i * 120}`).join(" L "); return <g opacity={1 - p}><rect width={1080} height={1920} fill="#C8D8FF" opacity={0.3} /><path d={`M${pts}`} stroke="#FFFFFF" strokeWidth={8} fill="none" /><path d={`M${pts}`} stroke="#9AB8FF" strokeWidth={34} fill="none" opacity={0.45} filter="url(#blur14)" /></g>; };
const Waves: React.FC<{ y: number; t: number; amp?: number; o?: number; c?: string }> = ({ y, t, amp = 60, o = 1, c = "url(#seaP)" }) => (
  <g opacity={o}>{[0, 1, 2].map((k) => { const yy = y + k * 120, a = amp * (1 - k * 0.2); const d = Array.from({ length: 13 }, (_, i) => `${i * 100 - 100},${yy + Math.sin(t * (2.2 + k * 0.4) + i * 0.9 + k) * a}`).join(" L "); return <g key={k}><path d={`M-100 2000 L ${d} L 1200 2000 Z`} fill={c} opacity={0.75 + k * 0.1} /><path d={`M${d}`} stroke="#9AC0E8" strokeWidth={4} fill="none" opacity={0.5} /></g>; })}</g>
);
const sky = (t: number) => (<g><rect width={1080} height={1920} fill="url(#stormP)" />{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={((i * 170 + t * 30) % 1400) - 150} cy={200 + (i % 3) * 90} rx={300} ry={110} fill="#0A1020" opacity={0.9} />)}</g>);
const Boat: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.4) * 14}) rotate(${Math.sin(t * 1.8) * 5}) scale(${s})`}>
    <path d="M-360 0 L 360 0 L 290 120 L -290 120 Z" fill="url(#woodP)" filter="url(#tex)" /><path d="M-360 0 L 360 0" stroke="#D8A060" strokeWidth={5} />
    <rect x={-8} y={-520} width={16} height={520} fill="#2A1408" /><path d="M8 -500 Q 220 -300 8 -60 Z" fill="#C8B898" opacity={0.85} />
    {[-220, -110, 120, 230].map((bx, i) => <g key={i} transform={`translate(${bx} 0) scale(0.32)`}><path d="M-90 0 Q -110 -260 -70 -470 Q 0 -510 70 -470 Q 110 -260 90 0 Z" fill="#05060A" /><circle cx={0} cy={-550} r={62} fill="#05060A" /></g>)}
  </g>
);
// Pedro: sink 0..1 = cuánto se ha hundido (el agua lo tapa)
const Peter: React.FC<{ x: number; y: number; s: number; t: number; sink?: number; arms?: number; head?: number; walk?: number }> = ({ x, y, s, t, sink = 0, arms = 0.4, head = 0, walk = 0 }) => (
  <g>
    <g transform={`translate(0 ${sink * 520 * s})`}><Fig x={x} y={y} s={s} t={t} arms={arms} head={head} rim="#9AC0E8" run={walk} /></g>
    <ellipse cx={x} cy={y + 6} rx={150 * s + sink * 60} ry={22 * s + sink * 10} fill="none" stroke="#CFE4FF" strokeWidth={4} opacity={0.7} />
    {sink > 0 ? <path d={`M${x - 260 * s} ${y + 10} Q ${x} ${y - 30 + Math.sin(t * 6) * 10} ${x + 260 * s} ${y + 10} L ${x + 260 * s} ${y + 600} L ${x - 260 * s} ${y + 600} Z`} fill="url(#seaP)" opacity={0.95} /> : null}
  </g>
);
const Bike: React.FC<{ t: number; fall: number }> = ({ t, fall }) => (
  <g transform={`translate(540 1500) rotate(${fall * 38})`}>
    {[-200, 200].map((bx) => <g key={bx}><circle cx={bx} cy={0} r={130} fill="none" stroke="#E8E0D0" strokeWidth={14} />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${bx} 0 l ${Math.cos(t * 8 + i) * 120} ${Math.sin(t * 8 + i) * 120}`} stroke="#8A8A98" strokeWidth={3} />)}</g>)}
    <path d="M-200 0 L -40 -180 L 160 -180 L 200 0 M -40 -180 L 0 0 L -200 0 M 160 -180 L 140 -260" stroke={RED} strokeWidth={16} fill="none" strokeLinejoin="round" />
    <g transform="translate(-20 -200)"><path d="M0 0 Q 20 -200 60 -320" stroke="#05060A" strokeWidth={60} strokeLinecap="round" /><circle cx={90} cy={-300} r={48} fill="#05060A" /><path d="M110 -290 l 30 40" stroke="#FFD890" strokeWidth={6} /></g>
  </g>
);
const Hands: React.FC<{ t: number; g: number }> = ({ t, g }) => (
  <g>
    <circle cx={540} cy={820} r={600} fill="url(#lglowK)" opacity={0.6} />
    <path d={`M540 -100 L 540 ${720 + g * 60}`} stroke="#FFF2D0" strokeWidth={110} strokeLinecap="round" opacity={0.95} />
    <path d={`M540 2100 L 540 ${1000 - g * 60}`} stroke="#0A0C14" strokeWidth={110} strokeLinecap="round" />
    <circle cx={540} cy={860} r={90 + 20 * g} fill="#FFFFFF" opacity={0.25 * g} filter="url(#blur14)" />
  </g>
);
const Eye: React.FC<{ x: number; y: number; s: number; look: number; lit: boolean }> = ({ x, y, s, look, lit }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-220 0 Q 0 -150 220 0 Q 0 150 -220 0 Z" fill={lit ? "#FFF8E8" : "#2A2E3A"} stroke={lit ? GOLD : "#4A5060"} strokeWidth={8} />
    <circle cx={0} cy={look * 50} r={70} fill={lit ? "#5A3A1A" : "#0A0C14"} /><circle cx={-20} cy={look * 50 - 20} r={16} fill="#FFFFFF" opacity={0.8} />
    {lit ? <circle r={300} fill="url(#lglowK)" opacity={0.4} /> : null}
  </g>
);

const SH: Shot[] = [
  // 0 · GANCHO: Pedro en primer plano sobre el agua en la tormenta, rayo, ola revienta, empieza a hundirse
  { at: 0, z: [1.16, 1.0], draw: (lt, t, f) => { const s2 = shake(t, 0.25, 16); return (<g transform={`translate(${s2} 0)`}>{sky(t)}<LightOne x={820} y={1180} s={0.35} t={t} o={0.85} /><Boat x={250} y={1260} s={0.55} t={t} /><Waves y={1300} t={t} amp={80} /><Peter x={540} y={1640} s={1.35} t={t} sink={io(t, 1.0, 2.2) * 0.45} arms={0.4 + io(t, 1.0, 1.6) * 0.6} head={0.4} /><Bolt t={t} at={0.25} x={760} /><Shock x={540} y={1500} t={t} at={1.05} c="#CFE4FF" R={600} /><Rain t={t} /></g>); } },
  { at: T("lo") - 0.05, z: [1.0, 1.12], draw: (lt, t, f) => (<g>{sky(t)}<LightOne x={540} y={1150} s={0.5} t={t} /><Waves y={1320} t={t} amp={50} /><Peter x={540} y={1700} s={1.15} t={t} arms={0.8} /><Sparks x={540} y={1100} t={t} at={T("logrado")} c="#FFF4D8" /><Rain t={t} o={0.6} /></g>) },
  { at: T("madrugada") - 0.15, z: [1.0, 1.1], draw: (lt, t, f) => (<g>{sky(t)}<Bolt t={t} at={T("tormenta") - 0.05} x={420} /><Waves y={1250} t={t} amp={110} /><Boat x={540} y={1240} s={0.95} t={t} /><Waves y={1420} t={t + 1} amp={90} o={0.9} /><Rain t={t} /></g>) },
  { at: T("jesus") - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => (<g>{sky(t)}<Waves y={1350} t={t} amp={70} /><LightOne x={540} y={1380} s={0.65 + lt * 0.1} t={t} /><ellipse cx={540} cy={1400} rx={220} ry={30} fill="#FFF2D0" opacity={0.45} filter="url(#blur14)" /><Shock x={540} y={1100} t={t} at={T("caminando", 1)} c="#FFF4D8" R={500} /><Rain t={t} o={0.6} /></g>) },
  { at: T("pedro", 1) - 0.1, z: [1.3, 1.5], draw: (lt, t, f) => (<g>{sky(t)}<Waves y={1350} t={t} amp={80} /><Boat x={540} y={1400} s={1.3} t={t} /><Peter x={540} y={1300} s={0.7} t={t} arms={1} /><Rain t={t} /></g>) },
  { at: T("ven") - 0.1, z: [1.0, 1.12], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#05060C" /><circle cx={540} cy={960} r={700} fill="url(#lglowK)" opacity={0.45} /><Big txt="VEN" y={1040} p={sp(f, T("ven"), 10)} size={300} /><Shock x={540} y={960} t={t} at={T("ven") + 0.05} c="#FFF4D8" R={700} /><Flash t={t} at={T("ven") + 0.05} c="#FFF4D8" o={0.4} /></g>) },
  { at: T("bajo") - 0.1, z: [1.5, 1.8], draw: (lt, t, f) => (<g>{sky(t)}<Waves y={1300} t={t} amp={40} />{[0, 1, 2].map((k) => { const p = ((lt * 0.8 + k / 3) % 1); return <ellipse key={k} cx={540} cy={1500} rx={60 + p * 400} ry={12 + p * 70} fill="none" stroke="#CFE4FF" strokeWidth={5 * (1 - p)} opacity={1 - p} />; })}<path d="M470 1200 L 500 1490 L 600 1500" stroke="#0A0C14" strokeWidth={70} strokeLinecap="round" fill="none" /><Shock x={540} y={1500} t={t} at={T("paso")} c="#CFE4FF" R={400} /></g>) },
  { at: T("otro") - 0.1, z: [1.0, 1.1], draw: (lt, t, f) => (<g>{sky(t)}<LightOne x={540} y={1150} s={0.45} t={t} /><Waves y={1320} t={t} amp={45} /><Peter x={540 - 100 + lt * 120} y={1680} s={1.0} t={t} walk={1} arms={0.5} /><Rain t={t} o={0.5} /></g>) },
  { at: T("viento") - 0.15, z: [1.0, 1.15], draw: (lt, t, f) => { const wv = io(lt, 0, 0.9); return (<g>{sky(t)}{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${((i * 97 + t * 1400) % 1400) - 200} ${300 + i * 60} l -260 30`} stroke="#CFE4FF" strokeWidth={3} opacity={0.4} />)}<path d={`M-100 1920 L -100 ${1500 - wv * 700} Q 300 ${1100 - wv * 700} 700 ${1500 - wv * 500} Q 900 ${1700 - wv * 300} 1180 ${1500} L 1180 1920 Z`} fill="url(#seaP)" opacity={0.9} /><Peter x={600} y={1700} s={1.1} t={t} head={-0.7} arms={0.9} /><Bolt t={t} at={T("viento") + 0.1} x={300} /><Rain t={t} /></g>); } },
  { at: T("hundio", 1) - 0.15, z: [1.0, 1.2], draw: (lt, t, f) => { const s2 = shake(t, T("hundio", 1), 20); return (<g transform={`translate(${s2} 0)`}>{sky(t)}<Waves y={1300} t={t} amp={90} /><Peter x={540} y={1560} s={1.3} t={t} sink={0.3 + io(lt, 0, 1) * 0.55} arms={1.2} head={0.6} /><Sparks x={540} y={1550} t={t} at={T("hundio", 1)} c="#CFE4FF" n={40} /><Shock x={540} y={1560} t={t} at={T("hundio", 1)} c="#CFE4FF" R={600} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={480 + rnd(i) * 120} cy={1700 - ((lt * 400 + rnd(i + 1) * 300) % 300)} r={6 + rnd(i + 2) * 10} fill="none" stroke="#CFE4FF" strokeWidth={3} opacity={0.7} />)}<Rain t={t} /></g>); } },
  { at: T("bici") - 0.3, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0A10" /><circle cx={540} cy={1200} r={600} fill={RED} opacity={0.1} filter="url(#blur14)" /><path d="M-100 1640 L 1180 1640" stroke="#3A3A48" strokeWidth={8} /><Bike t={t} fall={0} /></g>) },
  { at: T("piso") - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => { const fl = io(lt, 0.15, 0.6); const s2 = shake(t, T("caes"), 18); return (<g transform={`translate(${s2} 0)`}><rect width={1080} height={1920} fill="#0A0A10" /><path d="M-100 1640 L 1180 1640" stroke="#3A3A48" strokeWidth={8} /><Bike t={t} fall={fl} /><Flash t={t} at={T("caes")} c="#FF4A4A" o={0.3} /><Shock x={640} y={1600} t={t} at={T("caes")} c="#FF4A4A" R={500} /></g>); } },
  { at: T("jesus", 2) - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#05060C" /><Hands t={t} g={io(t, T("mano") - 0.2, T("mano") + 0.2)} /><Shock x={540} y={860} t={t} at={T("mano")} c="#FFF4D8" R={700} /><Sparks x={540} y={860} t={t} at={T("mano")} c="#FFFFFF" n={40} /><Flash t={t} at={T("mano")} c="#FFF4D8" o={0.45} /></g>) },
  { at: T("dudaste") - 0.5, z: [1.0, 1.08], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={700} fill="url(#lglowK)" opacity={0.35} /><Scroll lines={["¿Por qué", "dudaste?"]} ref_="MATEO 14:31" p={sp(f, T("dudaste") - 0.45, 13)} /><Shock x={540} y={980} t={t} at={T("dudaste")} c="#FFD890" R={600} /></g>) },
  { at: T("agua", 1) - 0.25, z: [1.0, 1.1], draw: (lt, t, f) => (<g>{sky(t)}<Waves y={1320} t={t} amp={90} /><Peter x={540} y={1680} s={1.1} t={t} arms={0.5} /><Rain t={t} /></g>) },
  { at: T("cambio", 1) - 0.05, z: [1.0, 1.15], draw: (lt, t, f) => { const up = io(lt, 0.3, 0.9); return (<g><rect width={1080} height={1920} fill="#05060C" /><Eye x={540} y={1000} s={1.6} look={1 - 2 * up} lit={up > 0.5} /><Shock x={540} y={1000} t={t} at={T("miraba")} c="#FFF4D8" R={600} /></g>); } },
  { at: T("hunde") - 0.25, z: [1.0, 1.15], draw: (lt, t, f) => (<g>{sky(t)}<Bolt t={t} at={T("tormenta", 1)} x={300} /><Waves y={1300} t={t} amp={100} /><Peter x={540} y={1650} s={1.25} t={t} sink={0.55} arms={1.2} head={0.6} /><Rain t={t} /></g>) },
  { at: T("mirarlo") - 0.35, z: [1.0, 1.3], draw: (lt, t, f) => (<g>{sky(t)}<LightOne x={540} y={1280} s={0.9} t={t} arms={io(lt, 0, 0.8)} /><Waves y={1360} t={t} amp={30 - io(lt, 0, 1) * 20} /><Peter x={540} y={1760} s={1.2} t={t} arms={0.6} /><Shock x={540} y={1000} t={t} at={T("mirarlo") + 0.2} c="#FFF4D8" R={900} /><Sparks x={540} y={1000} t={t} at={T("mirarlo") + 0.2} c="#FFE8B0" n={40} /><Dust3D t={t} /></g>) },
  // empalme con el inicio (tormenta, Pedro sobre el agua)
  { at: END + 0.15, z: [1.16, 1.1], draw: (lt, t, f) => (<g>{sky(t)}<LightOne x={820} y={1180} s={0.35} t={t} o={0.85} /><Boat x={250} y={1260} s={0.55} t={t} /><Waves y={1300} t={t} amp={80} /><Peter x={540} y={1640} s={1.35} t={t} arms={0.4} head={0.4} /><Rain t={t} /></g>) },
];
const V = makeZK({ SH, W, voice: "zk29/voz.wav", keys: ["pedro", "hundio", "agua", "logrado", "madrugada", "tormenta", "jesus", "ven", "paso", "viento", "bici", "piso", "caes", "mano", "dudaste", "cambio", "miraba", "hunde"], songAt: 40, defs: <D /> });
export const ZKPedroAgua = V.C;
export const ZK29_TOTAL = V.total;
