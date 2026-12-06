import React from "react";
import dv from "../../public/zk31/voz.json";
import { io, rnd, RED, GOLD } from "./ZK17";
import { Dust3D, Rays, Shock, Sparks, Flash, shake, sp } from "./ZK24";
import { Fig, LightOne, Big, Scroll } from "./ZK27";
import { makeZK, loadWords, finderExact, Shot } from "./ZKEngine";

// ZK · EL RICO Y LÁZARO (7 dic.) — reglas §25: DISRUPCIÓN en el seg. 0 (llamas que estallan y unos ojos que se
// abren en el fuego), PROMESA en 1–4 s ("la respuesta que recibió es de las más duras de la Biblia"), CURIOSIDAD
// encadenada (¿qué pidió? ¿por qué sabía su nombre? ¿qué pidió después? ¿qué le respondieron?), > 1 min.
// Validado: 2,1M (¿pueden los del infierno ver a su familia?) + 5M / 7,5M (muertos y familia).

const W = loadWords(dv);
const T = finderExact(W);
const END = W[W.length - 1].e;

const D = () => (
  <defs>
    <linearGradient id="hades" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A0204" /><stop offset="55%" stopColor="#5A0A0A" /><stop offset="100%" stopColor="#FF5A10" /></linearGradient>
    <linearGradient id="palace" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A0A20" /><stop offset="60%" stopColor="#4A1A4A" /><stop offset="100%" stopColor="#C88A3A" /></linearGradient>
    <linearGradient id="purple" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9A3AB8" /><stop offset="100%" stopColor="#3A0A4A" /></linearGradient>
    <linearGradient id="goldT" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF0B0" /><stop offset="50%" stopColor="#E8B040" /><stop offset="100%" stopColor="#7A4E10" /></linearGradient>
    <linearGradient id="bosom" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF8E0" /><stop offset="100%" stopColor="#E0A850" /></linearGradient>
    <radialGradient id="fireR"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="30%" stopColor="#FFC040" /><stop offset="70%" stopColor="#FF4A10" /><stop offset="100%" stopColor="#FF2A00" stopOpacity={0} /></radialGradient>
  </defs>
);
const Flames: React.FC<{ t: number; y: number; n?: number; h?: number; o?: number }> = ({ t, y, n = 16, h = 1, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => <ellipse key={i} cx={(i / (n - 1)) * 1180 - 50} cy={y - Math.abs(Math.sin(t * 5 + i * 1.7)) * 60 * h} rx={60 + (i % 3) * 20} ry={(170 + Math.sin(t * 7 + i) * 50) * h} fill="url(#fireR)" opacity={0.9} />)}</g>
);
const hell = (t: number) => (<g><rect width={1080} height={1920} fill="url(#hades)" /><circle cx={540} cy={1500} r={800} fill="url(#fireR)" opacity={0.3} />{Array.from({ length: 40 }, (_, i) => { const q = (t * 0.3 + rnd(i)) % 1; return <circle key={i} cx={rnd(i + 1) * 1080} cy={1900 - q * 1900} r={2 + rnd(i + 2) * 4} fill="#FFB060" opacity={1 - q} />; })}<Flames t={t} y={1900} /></g>);
const Rich: React.FC<{ x: number; y: number; s: number; t: number; arms?: number; head?: number; fire?: boolean }> = ({ x, y, s, t, arms = 0.2, head = 0, fire }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={170} ry={22} fill="#000" opacity={0.5} filter="url(#blur4)" />
    <path d="M-150 0 Q -190 -260 -95 -470 Q 0 -515 95 -470 Q 190 -260 150 0 Z" fill={fire ? "#1A0606" : "url(#purple)"} stroke={fire ? "#FF8A3A" : "#E8B0FF"} strokeWidth={5} />
    <path d="M-80 -460 Q 0 -380 80 -460" stroke="url(#goldT)" strokeWidth={14} fill="none" /><circle cx={0} cy={-395} r={18} fill="url(#goldT)" />
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 85} -440 Q ${sd * (140 + arms * 40)} ${-360 - arms * 140} ${sd * (120 + arms * 70)} ${-250 - arms * 300}`} stroke={fire ? "#1A0606" : "#6A1A80"} strokeWidth={42} fill="none" strokeLinecap="round" />)}
    <g transform={`translate(${head * 24} ${-555})`}><circle r={66} fill={fire ? "#1A0606" : "#D8A880"} stroke={fire ? "#FF8A3A" : "#6A3A20"} strokeWidth={5} />{!fire ? <path d="M-60 -30 Q 0 -90 60 -30 L 50 -50 L 30 -40 L 0 -70 L -30 -40 L -50 -50 Z" fill="url(#goldT)" /> : null}</g>
  </g>
);
const Beggar: React.FC<{ x: number; y: number; s: number; t: number; lie?: number }> = ({ x, y, s, t, lie = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-lie * 80})`}>
    <ellipse cx={0} cy={6} rx={140} ry={18} fill="#000" opacity={0.5} filter="url(#blur4)" />
    <path d="M-110 0 Q -120 -160 -60 -300 Q 0 -330 60 -300 Q 100 -160 120 0 Z" fill="#5A4030" stroke="#C8A070" strokeWidth={4} />
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-60 + rnd(i) * 120} cy={-40 - rnd(i + 3) * 220} r={8 + rnd(i + 5) * 6} fill={RED} opacity={0.9} />)}
    <path d="M-50 -280 Q -90 -200 -70 -110" stroke="#5A4030" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M60 -280 Q 130 -230 160 -170" stroke="#5A4030" strokeWidth={26} fill="none" strokeLinecap="round" />
    <g transform="translate(10 -380)"><circle r={56} fill="#C8A080" stroke="#6A4A30" strokeWidth={4} /><path d="M-56 -10 Q 0 -80 56 -10" fill="#3A2A1A" /></g>
  </g>
);
const Dog: React.FC<{ x: number; y: number; s: number; t: number; face?: 1 | -1 }> = ({ x, y, s, t, face = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
    <ellipse cx={0} cy={-90} rx={130} ry={55} fill="#1A1210" /><path d="M110 -120 L 190 -170 L 210 -130 L 170 -90 Z" fill="#1A1210" /><path d="M175 -168 L 185 -210 L 200 -165" fill="#1A1210" />
    {[-90, -50, 60, 100].map((lx, i) => <rect key={i} x={lx} y={-60} width={20} height={60 + Math.sin(t * 8 + i) * 4} fill="#1A1210" />)}
    <path d="M-130 -100 Q -180 -150 -170 -190" stroke="#1A1210" strokeWidth={14} fill="none" transform={`rotate(${Math.sin(t * 10) * 15} -130 -100)`} />
  </g>
);
const Table: React.FC<{ t: number; y: number }> = ({ t, y }) => (
  <g>
    <rect x={-50} y={y} width={1180} height={60} fill="url(#goldT)" /><rect x={-50} y={y + 60} width={1180} height={400} fill="#3A0A3A" />
    {Array.from({ length: 6 }, (_, i) => <g key={i} transform={`translate(${90 + i * 180} ${y})`}><ellipse cx={0} cy={-6} rx={70} ry={18} fill="url(#goldT)" />{i % 2 ? <g>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={-20 + (k % 3) * 20} cy={-30 - Math.floor(k / 3) * 22} r={14} fill="#6A2A8A" />)}</g> : <ellipse cx={0} cy={-34} rx={46} ry={28} fill="#C86A2A" />}<g transform="translate(55 -10)"><path d="M-14 0 L 14 0 L 8 -50 L -8 -50 Z" fill="url(#goldT)" /></g></g>)}
    {[180, 540, 900].map((cx, i) => <g key={i}><rect x={cx - 10} y={y - 160} width={20} height={150} fill="#EDE4D0" /><ellipse cx={cx} cy={y - 186 - Math.sin(t * 9 + i) * 4} rx={14} ry={32} fill="url(#fireR)" /><circle cx={cx} cy={y - 180} r={120} fill="url(#lglowK)" opacity={0.4} /></g>)}
  </g>
);
const Eyes: React.FC<{ t: number; open: number }> = ({ t, open }) => (
  <g transform="translate(540 980)">
    <ellipse cx={0} cy={120} rx={440} ry={560} fill="#140404" stroke="#FF8A3A" strokeWidth={8} />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * 170} 0)`}><ellipse rx={110} ry={Math.max(4, 70 * open)} fill="#FFF4E0" /><circle r={Math.min(46, 70 * open)} fill="#2A1008" /><circle r={Math.min(20, 40 * open)} fill="#000" /><circle cx={-16} cy={-14} r={10 * open} fill="#FFFFFF" /></g>)}
    <path d="M-120 330 Q 0 380 120 330" stroke="#FF8A3A" strokeWidth={8} fill="none" opacity={open} />
  </g>
);
const Chasm: React.FC<{ t: number; w: number }> = ({ t, w }) => (
  <g>
    <rect x={0} y={0} width={540 - w / 2} height={1920} fill="url(#hades)" /><rect x={540 + w / 2} y={0} width={540 - w / 2} height={1920} fill="url(#bosom)" />
    <path d={`M${540 - w / 2} 0 ${Array.from({ length: 12 }, (_, i) => `L ${540 - w / 2 + (i % 2 ? -30 : 20)} ${i * 170}`).join(" ")} L ${540 - w / 2} 1920`} stroke="#000" strokeWidth={30} fill="none" />
    <rect x={540 - w / 2} y={0} width={w} height={1920} fill="#000" />
    <path d={`M${540 + w / 2} 0 ${Array.from({ length: 12 }, (_, i) => `L ${540 + w / 2 + (i % 2 ? 30 : -20)} ${i * 170}`).join(" ")} L ${540 + w / 2} 1920`} stroke="#000" strokeWidth={30} fill="none" />
    <Flames t={t} y={1950} n={6} h={1} o={0.9} />
  </g>
);
const House: React.FC<{ t: number; lit: number }> = ({ t, lit }) => (
  <g>
    <rect width={1080} height={1920} fill="url(#palace)" />
    <path d="M120 900 L 540 560 L 960 900 Z" fill="#2A0A1A" /><rect x={160} y={900} width={760} height={700} fill="#1A0812" />
    {[0, 1, 2, 3, 4].map((i) => { const on = io(lit, i * 0.15, i * 0.15 + 0.2); const x = 220 + (i % 3) * 230 + (i > 2 ? 115 : 0), y = i > 2 ? 1280 : 980; return <g key={i}><rect x={x} y={y} width={180} height={220} fill="#FFD890" opacity={0.2 + on * 0.75} /><g opacity={on}><Fig x={x + 90} y={y + 220} s={0.3} t={t + i} c="#1A0812" rim="#FFD890" /></g></g>; })}
  </g>
);
const Cliff: React.FC<{ t: number; lt: number }> = ({ t, lt }) => (
  <g>
    <rect width={1080} height={1920} fill="url(#palace)" />
    <path d="M-100 1400 L 820 1400 L 860 1460 L 880 1920 L -100 1920 Z" fill="#1A0A12" /><rect x={880} y={1400} width={300} height={600} fill="#000" />
    {[0, 1, 2, 3, 4].map((i) => <Fig key={i} x={100 + i * 120 + lt * 70} y={1400} s={0.42} t={t + i} run={1} c="#1A0812" rim="#FFD890" />)}
    <g transform="translate(0 -40)"><Fig x={200} y={900} s={0.55} t={t} arms={1.2} c="#1A0606" rim="#FF8A3A" /></g>
    <rect x={40} y={500} width={420} height={560} fill="#9AC0E8" opacity={0.12} stroke="#CFE4FF" strokeWidth={4} />
  </g>
);

const SH: Shot[] = [
  // 0 · DISRUPCIÓN: estallan las llamas y unos ojos se abren de golpe en el fuego
  { at: 0, z: [1.2, 1.0], draw: (lt, t, f) => { const s2 = shake(t, 0.25, 22); return (<g transform={`translate(${s2} 0)`}>{hell(t)}<Eyes t={t} open={io(t, 0.35, 0.6)} /><Flames t={t} y={1950} h={1.3} /><Shock x={540} y={980} t={t} at={0.25} c="#FFB060" R={800} /><Flash t={t} at={0.25} c="#FF9A4A" o={0.55} /><Sparks x={540} y={1300} t={t} at={0.25} c="#FFD060" n={50} /></g>); } },
  { at: T("lo") - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => (<g>{hell(t)}<Rich x={540} y={1800} s={1.4} t={t} fire arms={1.1} head={0.5} /><Shock x={540} y={1100} t={t} at={T("familia")} c="#FFB060" R={600} /></g>) },
  { at: T("jesus") - 0.1, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><Rays t={t} /><LightOne x={540} y={1650} s={1.0} t={t} arms={0.4} /><Flash t={t} at={T("jesus")} c="#FFF4D8" o={0.3} /></g>) },
  { at: T("respuesta") - 0.3, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0404" /><circle cx={540} cy={980} r={600} fill={RED} opacity={0.2} filter="url(#blur14)" /><Big txt="LA RESPUESTA" y={1000} p={sp(f, T("respuesta"), 12)} size={120} /><Shock x={540} y={980} t={t} at={T("duras")} c="#FF4A3A" R={600} /></g>) },
  // el banquete
  { at: T("habia") - 0.1, z: [1.15, 1.0], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#palace)" /><circle cx={540} cy={1100} r={700} fill="url(#lglowK)" opacity={0.4} /><Rich x={540} y={1500} s={1.25} t={t} arms={0.6} /><Table t={t} y={1460} /><Sparks x={540} y={900} t={t} at={T("purpura")} c="#E8B0FF" /></g>) },
  { at: T("banquete") - 0.3, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#palace)" /><Table t={t} y={1180} /><Shock x={540} y={1100} t={t} at={T("banquete")} c="#FFD890" R={600} /><Dust3D t={t} /></g>) },
  { at: T("puerta") - 0.3, z: [1.0, 1.12], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0606" /><rect x={300} y={400} width={480} height={1200} fill="#2A1A10" stroke="url(#goldT)" strokeWidth={14} /><rect x={330} y={430} width={420} height={1140} fill="#FFD890" opacity={0.3} /><Beggar x={540} y={1700} s={1.15} t={t} /><Shock x={540} y={1400} t={t} at={T("mendigo")} c="#C8A070" R={500} /></g>) },
  { at: T("lazaro") - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0606" /><circle cx={540} cy={980} r={500} fill="url(#lglowK)" opacity={0.25} /><Big txt="LÁZARO" y={720} p={sp(f, T("lazaro"), 12)} size={160} /><Beggar x={540} y={1650} s={0.95} t={t} /><Sparks x={540} y={700} t={t} at={T("llagas")} c="#FF6A5A" /></g>) },
  { at: T("solo") - 0.1, z: [1.0, 1.12], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0606" /><path d="M-100 1700 L 1180 1700 L 1180 1920 L -100 1920 Z" fill="#140C08" /><Beggar x={540} y={1700} s={1.0} t={t} /><Dog x={180 + lt * 80} y={1710} s={0.9} t={t} /><Dog x={900 - lt * 80} y={1720} s={0.8} t={t} face={-1} /><Shock x={540} y={1500} t={t} at={T("perros")} c="#C8A070" R={400} /></g>) },
  { at: T("migajas") - 0.4, z: [1.4, 1.7], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#palace)" /><Table t={t} y={700} />{Array.from({ length: 14 }, (_, i) => { const q = (lt * 0.7 + rnd(i)) % 1; return <circle key={i} cx={300 + rnd(i + 1) * 480} cy={780 + q * 900} r={6 + rnd(i + 2) * 6} fill="#E8C890" opacity={1 - q * 0.6} />; })}<g transform="translate(0 260)"><Beggar x={540} y={1650} s={0.9} t={t} /></g></g>) },
  // los dos murieron
  { at: T("murieron") - 0.3, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#050304" /><g opacity={1 - io(lt, 0.2, 0.9)}><Rich x={330} y={1500} s={0.75} t={t} /><Beggar x={760} y={1500} s={0.75} t={t} /></g><Flash t={t} at={T("murieron")} c="#FFFFFF" o={0.3} /><Shock x={540} y={1100} t={t} at={T("murieron")} c="#FFFFFF" R={600} /></g>) },
  { at: T("angeles") - 0.4, z: [1.0, 1.2], draw: (lt, t, f) => { const up = io(lt, 0, 1.6); return (<g><rect width={1080} height={1920} fill="url(#bosom)" /><Rays t={t} /><g transform={`translate(0 ${-up * 400})`}><LightOne x={330} y={1500} s={0.7} t={t} arms={0.6} /><LightOne x={750} y={1500} s={0.7} t={t + 1} arms={0.6} /><Beggar x={540} y={1300} s={0.7} t={t} lie={1} /></g><Sparks x={540} y={900} t={t} at={T("angeles")} c="#FFFFFF" /></g>); } },
  { at: T("rico", 1) - 0.4, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0806" /><path d="M-100 1500 Q 540 1440 1180 1500 L 1180 1920 L -100 1920 Z" fill="#1A140E" /><rect x={340} y={1100} width={400} height={400} fill="url(#goldT)" filter="url(#tex)" /><path d="M300 1100 L 540 960 L 780 1100 Z" fill="#7A4E10" /><Shock x={540} y={1300} t={t} at={T("enterraron")} c="#C8A070" R={500} /><Flash t={t} at={T("enterraron")} c="#000000" o={0.4} /></g>) },
  // Hades: levantó los ojos
  { at: T("hades") - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => { const s2 = shake(t, T("hades"), 18); return (<g transform={`translate(${s2} 0)`}>{hell(t)}<Big txt="HADES" y={700} p={sp(f, T("hades"), 12)} size={170} fill={RED} /><Rich x={540} y={1800} s={1.1} t={t} fire arms={0.9} /><Flash t={t} at={T("hades")} c="#FF6A3A" o={0.45} /></g>); } },
  { at: T("levanto") - 0.3, z: [1.0, 1.2], draw: (lt, t, f) => (<g>{hell(t)}<g transform="translate(0 0)"><circle cx={760} cy={420} r={300} fill="url(#lglowK)" opacity={0.7} /><LightOne x={700} y={640} s={0.32} t={t} /><Beggar x={830} y={640} s={0.3} t={t} /></g><Rich x={380} y={1800} s={1.3} t={t} fire arms={1.2} head={0.6} /><Shock x={760} y={500} t={t} at={T("vio")} c="#FFF4D8" R={400} /></g>) },
  { at: T("abraham") - 0.3, z: [1.3, 1.6], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#bosom)" /><Rays t={t} /><LightOne x={420} y={1600} s={1.0} t={t} arms={0.4} /><Beggar x={720} y={1600} s={0.8} t={t} /><Big txt="ABRAHAM" y={520} p={sp(f, T("abraham"), 12)} size={120} /></g>) },
  // podía ver, recordar, y sabía su nombre
  { at: T("fijate") - 0.1, z: [1.0, 1.12], draw: (lt, t, f) => (<g>{hell(t)}<Eyes t={t} open={1} /><Shock x={540} y={980} t={t} at={T("ver")} c="#FFE0A0" R={500} /><Shock x={540} y={980} t={t} at={T("recordar")} c="#FFE0A0" R={500} /></g>) },
  { at: T("nombre") - 0.4, z: [1.0, 1.2], draw: (lt, t, f) => { const s2 = shake(t, T("nombre"), 16); return (<g transform={`translate(${s2} 0)`}><rect width={1080} height={1920} fill="#0A0404" /><circle cx={540} cy={980} r={600} fill={RED} opacity={0.25} filter="url(#blur14)" /><Big txt="LÁZARO" y={1060} p={sp(f, T("nombre"), 10)} size={230} /><Flash t={t} at={T("nombre")} c="#FFE0A0" o={0.4} /><Sparks x={540} y={980} t={t} at={T("nombre")} c="#FFD060" n={40} /></g>); } },
  { at: T("hombre") - 0.4, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#palace)" /><Table t={t} y={700} /><g transform="translate(0 260)"><Beggar x={540} y={1650} s={0.9} t={t} /></g><circle cx={540} cy={1100} r={20} fill="#E8C890" /><Shock x={540} y={1100} t={t} at={T("migaja")} c="#FF4A3A" R={400} /></g>) },
  // una gota de agua → el abismo
  { at: T("pidio", 1) - 0.1, z: [1.5, 1.8], draw: (lt, t, f) => { const fall = io(lt, 0.3, 1.2); return (<g>{hell(t)}<g transform={`translate(540 ${700 + fall * 600})`} opacity={1 - io(lt, 1.1, 1.4)}><path d="M0 -60 Q 40 0 30 30 Q 0 70 -30 30 Q -40 0 0 -60 Z" fill="#9AC8FF" /><circle r={70} fill="#9AC8FF" opacity={0.3} filter="url(#blur14)" /></g><Rich x={540} y={2200} s={1.6} t={t} fire arms={1.3} head={0.6} /></g>); } },
  { at: T("dieron") - 0.4, z: [1.0, 1.1], draw: (lt, t, f) => (<g>{hell(t)}<g transform="translate(540 1000)">{Array.from({ length: 20 }, (_, i) => { const a = rnd(i) * Math.PI * 2, v = io(lt, 0, 0.6) * 300; return <circle key={i} cx={Math.cos(a) * v} cy={Math.sin(a) * v - io(lt, 0, 0.6) * 200} r={8} fill="#CFE4FF" opacity={1 - io(lt, 0, 0.6)} />; })}</g><Shock x={540} y={1000} t={t} at={T("dieron")} c="#CFE4FF" R={500} /></g>) },
  { at: T("abismo") - 0.6, z: [1.0, 1.15], draw: (lt, t, f) => { const s2 = shake(t, T("abismo"), 20); return (<g transform={`translate(${s2} 0)`}><Chasm t={t} w={60 + io(lt, 0.2, 1.0) * 260} /><Flash t={t} at={T("abismo")} c="#000000" o={0.4} /></g>); } },
  // lo que pidió después
  { at: T("pero") - 0.1, z: [1.6, 1.9], draw: (lt, t, f) => (<g>{hell(t)}<Rich x={540} y={2250} s={1.7} t={t} fire arms={0.4} head={0} /><Dust3D t={t} /></g>) },
  { at: T("manda") - 0.3, z: [1.0, 1.1], draw: (lt, t, f) => (<g><House t={t} lit={io(t, T("cinco") - 0.2, T("hermanos") + 0.4)} /><Shock x={540} y={1100} t={t} at={T("padre")} c="#FFD890" R={600} /></g>) },
  { at: T("cinco") - 0.1, z: [1.2, 1.4], draw: (lt, t, f) => (<g><House t={t} lit={io(t, T("cinco") - 0.2, T("hermanos") + 0.4)} /><Big txt="5" y={540} p={sp(f, T("cinco"), 10)} size={260} /></g>) },
  { at: T("vengan") - 0.4, z: [1.0, 1.2], draw: (lt, t, f) => { const s2 = shake(t, T("lugar"), 14); return (<g transform={`translate(${s2} 0)`}>{hell(t)}<Rich x={540} y={1800} s={1.35} t={t} fire arms={1.4} head={0.4} /><Shock x={540} y={1100} t={t} at={T("lugar")} c="#FF8A3A" R={700} /></g>); } },
  // analogía: la familia camina al barranco y nadie te escucha
  { at: T("como") - 0.2, z: [1.0, 1.1], draw: (lt, t, f) => (<g><Cliff t={t} lt={lt} />{Array.from({ length: 3 }, (_, k) => { const q = ((lt * 0.9 + k / 3) % 1); return <circle key={k} cx={230} cy={600} r={40 + q * 260} fill="none" stroke="#FF8A3A" strokeWidth={6 * (1 - q)} opacity={1 - q} />; })}</g>) },
  { at: T("gritar") - 0.4, z: [1.4, 1.7], draw: (lt, t, f) => (<g><Cliff t={t} lt={lt + 1.5} /><Shock x={230} y={700} t={t} at={T("gritar")} c="#FF4A3A" R={300} /></g>) },
  // la respuesta de Abraham
  { at: T("abraham", 1) - 0.1, z: [1.0, 1.08], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={700} fill="url(#lglowK)" opacity={0.35} /><Scroll lines={["Tampoco se persuadirán", "aunque alguno se levante", "de los muertos"]} ref_="LUCAS 16:31" p={sp(f, T("abraham", 1) + 0.2, 13)} /><Shock x={540} y={980} t={t} at={T("creeran")} c="#FFD890" R={600} /></g>) },
  { at: T("levante") - 0.3, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0806" /><path d="M-100 1600 L 1180 1600 L 1180 1920 L -100 1920 Z" fill="#1A140E" /><path d="M240 1600 L 240 1000 Q 540 760 840 1000 L 840 1600 Z" fill="#2A221A" filter="url(#tex)" /><circle cx={540 + io(lt, 0, 1) * 330} cy={1350} r={230} fill="#3A3028" stroke="#5A4A3A" strokeWidth={8} /><path d="M380 1600 L 380 1150 Q 540 1040 700 1150 L 700 1600 Z" fill="#FFF4D8" opacity={io(lt, 0.2, 1)} /><circle cx={540} cy={1300} r={400} fill="url(#lglowK)" opacity={io(lt, 0.2, 1)} /></g>) },
  // y alguien se levantó…
  { at: T("alguien", 1) - 0.2, z: [1.0, 1.2], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#bosom)" /><Rays t={t} /><LightOne x={540} y={1600} s={1.15} t={t} arms={io(lt, 0, 0.8)} /><Shock x={540} y={1000} t={t} at={T("levanto", 1)} c="#FFFFFF" R={900} /><Flash t={t} at={T("levanto", 1)} c="#FFF4D8" o={0.45} /><Sparks x={540} y={1000} t={t} at={T("levanto", 1)} c="#FFF4D8" n={40} /></g>) },
  { at: T("aun") - 0.2, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0806" /><LightOne x={540} y={1300} s={0.6} t={t} o={0.85} />{Array.from({ length: 8 }, (_, i) => <Fig key={i} x={80 + i * 130} y={1800} s={0.45} t={t + i} face={-1} c="#1A1010" rim="#8A7A60" />)}<Shock x={540} y={900} t={t} at={T("creyeron")} c="#8A7A60" R={500} /></g>) },
  // aplicación a ti → empalma con los ojos en el fuego
  { at: T("asi") - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#050304" /><path d="M-100 1500 Q 540 1440 1180 1500 L 1180 1920 L -100 1920 Z" fill="#0A0608" /><rect x={420} y={1100} width={240} height={400} rx={120} fill="#3A3640" filter="url(#tex)" /><Fig x={540} y={1800} s={1.1} t={t} c="#0A0608" rim="#FF8A5A" head={0.4} /><Shock x={540} y={1200} t={t} at={T("avisarte")} c="#FF8A5A" R={500} /></g>) },
  { at: T("aviso") - 0.3, z: [1.0, 1.3], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#050204" />{Array.from({ length: 5 }, (_, k) => { const q = ((lt * 0.7 + k / 5) % 1); return <circle key={k} cx={540} cy={980} r={60 + q * 600} fill="none" stroke={GOLD} strokeWidth={8 * (1 - q)} opacity={1 - q} />; })}<circle cx={540} cy={980} r={120} fill="url(#lglowK)" /><Shock x={540} y={980} t={t} at={T("escuchar")} c="#FFFFFF" R={900} /><Flash t={t} at={T("escuchar")} c="#FFF4D8" o={0.4} /></g>) },
  { at: END + 0.15, z: [1.2, 1.1], draw: (lt, t, f) => (<g>{hell(t)}<Eyes t={t} open={0.05} /><Flames t={t} y={1950} h={1.3} /></g>) },
];
const V = makeZK({ SH, W, voice: "zk31/voz.wav", keys: ["rico", "infierno", "familia", "respuesta", "duras", "purpura", "banquete", "lazaro", "llagas", "perros", "migajas", "murieron", "angeles", "enterraron", "hades", "abraham", "nombre", "migaja", "gota", "abismo", "hermanos", "lugar", "barranco", "gritar", "muertos", "creyeron", "avisarte", "aviso"], songAt: 90, defs: <D /> });
export const ZKRico = V.C;
export const ZK31_TOTAL = V.total;
