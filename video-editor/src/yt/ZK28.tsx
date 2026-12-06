import React from "react";
import dv from "../../public/zk28/voz.json";
import { io, cl, rnd, RED, GOLD } from "./ZK17";
import { Dust3D, Rays, Shock, Sparks, Flash, shake, sp } from "./ZK24";
import { Stars, Clouds, Fig, LightOne, Big, Scroll, City } from "./ZK27";
import { makeZK, loadWords, finderExact, Shot } from "./ZKEngine";

// ZK · LA MUJER DE LOT (6 dic.). Gancho = ACCIÓN en el cuadro 0 (sin texto): ella corre con Sodoma ardiendo
// detrás, llueve fuego, gira la cabeza y la sal empieza a subirle por el cuerpo. Validado: 11,7M / 10,2M / 8,5M.

const W = loadWords(dv);
const T = finderExact(W);
const END = W[W.length - 1].e;

const D = () => (
  <defs>
    <linearGradient id="sodSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#050206" /><stop offset="55%" stopColor="#3A0A0C" /><stop offset="100%" stopColor="#E0461A" /></linearGradient>
    <linearGradient id="saltG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="50%" stopColor="#E4E8EE" /><stop offset="100%" stopColor="#A8B0BC" /></linearGradient>
    <linearGradient id="dawnL" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#140C14" /><stop offset="60%" stopColor="#6A3A2A" /><stop offset="100%" stopColor="#F0B070" /></linearGradient>
    <radialGradient id="fireB"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="30%" stopColor="#FFC040" /><stop offset="70%" stopColor="#FF4A10" /><stop offset="100%" stopColor="#FF2A00" stopOpacity={0} /></radialGradient>
  </defs>
);

// Mujer con velo y túnica; run = corre, turn = gira la cabeza hacia atrás, salt = 0..1 se vuelve sal desde los pies
const Woman: React.FC<{ x: number; y: number; s: number; t: number; run?: number; turn?: number; salt?: number; face?: 1 | -1 }> = ({ x, y, s, t, run = 0, turn = 0, salt = 0, face = 1 }) => {
  const sw = run ? Math.sin(t * 12) : 0, bob = run ? Math.abs(Math.sin(t * 12)) * 14 : 0;
  const lvl = 40 - salt * 760; // altura de la sal (desde los pies hacia arriba)
  const id = `wcl${Math.round(x)}${Math.round(y)}`;
  const body = (fill: string, stroke?: string) => (
    <g>
      {run ? [-1, 1].map((sd) => <path key={sd} d={`M${sd * 20} -150 L ${sd * sw * 60} -60 L ${sd * sw * 46} 0`} stroke={fill} strokeWidth={34} strokeLinecap="round" fill="none" />) : null}
      <path d={`M-120 -40 Q -110 -300 -70 -470 Q 0 -505 70 -470 Q 110 -300 ${130 + sw * 20} -40 Q 0 -10 -120 -40 Z`} fill={fill} stroke={stroke} strokeWidth={stroke ? 5 : 0} />
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 58} -440 Q ${sd * 110} -360 ${sd * 96 + (run ? -sd * sw * 50 : 0)} -250`} stroke={fill} strokeWidth={32} fill="none" strokeLinecap="round" />)}
      <g transform={`translate(${turn * 18} -530) scale(0.82)`}><path d={`M-80 20 Q -90 -90 0 -96 Q 90 -90 80 20 Q 70 90 ${-turn * 40} 70 Q -70 90 -80 20 Z`} fill={fill} stroke={stroke} strokeWidth={stroke ? 5 : 0} /><path d={`M${-40 + turn * 80} -20 Q ${-10 + turn * 90} 10 ${-30 + turn * 80} 40`} stroke={stroke ?? "#FF8A5A"} strokeWidth={4} fill="none" opacity={0.8} /></g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${s * face} ${s})`}>
      <ellipse cx={0} cy={bob + 4} rx={130} ry={20} fill="#000" opacity={0.55} filter="url(#blur4)" />
      {body("#0A0508", "#FF6A3A")}
      {salt > 0 ? (
        <g>
          <clipPath id={id}><rect x={-300} y={lvl} width={600} height={900} /></clipPath>
          <g clipPath={`url(#${id})`}>{body("url(#saltG)")}{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${(rnd(i) - 0.5) * 180} ${-60 - rnd(i + 1) * 520} l ${(rnd(i + 2) - 0.5) * 60} ${30 + rnd(i + 3) * 60}`} stroke="#8A929E" strokeWidth={3} />)}</g>
          {salt < 1 ? <rect x={-150} y={lvl - 6} width={300} height={12} fill="#FFFFFF" opacity={0.85} filter="url(#blur4)" /> : null}
        </g>
      ) : null}
    </g>
  );
};
const Meteors: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 9, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const p = ((t * 0.7 + rnd(i) ) % 1); const x0 = 200 + rnd(i + 2) * 1100, y = -200 + p * 1700, x = x0 - p * 700; return <g key={i}><path d={`M${x} ${y} l 260 -380`} stroke="#FF8A2A" strokeWidth={22} opacity={0.35} filter="url(#blur14)" /><path d={`M${x} ${y} l 180 -260`} stroke="#FFD060" strokeWidth={6} /><circle cx={x} cy={y} r={20} fill="url(#fireB)" /></g>; })}</g>
);
const Sodom: React.FC<{ t: number; y?: number }> = ({ t, y = 1360 }) => (
  <g>
    <rect width={1080} height={1920} fill="url(#sodSky)" />
    <circle cx={540} cy={y - 100} r={700} fill="url(#fireB)" opacity={0.35} />
    <City y={y} t={t} />
    {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={i * 80 + 20} cy={y - 120 - rnd(i) * 160 - Math.abs(Math.sin(t * 6 + i)) * 40} rx={34} ry={90 + Math.sin(t * 8 + i) * 24} fill="url(#fireB)" opacity={0.85} />)}
    <Meteors t={t} />
    <path d={`M-100 ${y} L 1180 ${y} L 1180 1920 L -100 1920 Z`} fill="#140606" />
  </g>
);
const Phone: React.FC<{ t: number; lt: number; crack?: number }> = ({ t, lt, crack = 0 }) => (
  <g transform="translate(540 1020)">
    <circle r={600} fill={RED} opacity={0.12} filter="url(#blur14)" />
    <rect x={-250} y={-480} width={500} height={960} rx={56} fill="#0A0A10" stroke="#3A3A48" strokeWidth={10} />
    <rect x={-220} y={-440} width={440} height={880} rx={34} fill="#141420" />
    <g transform={`translate(0 ${-((lt * 260) % 260)})`}>{Array.from({ length: 5 }, (_, i) => <g key={i} transform={`translate(0 ${-260 + i * 260})`}><circle cx={-130} cy={0} r={60} fill="#3A2A30" stroke={RED} strokeWidth={6} /><rect x={-50} y={-30} width={230} height={22} rx={11} fill="#4A4A5A" /><rect x={-50} y={10} width={150} height={18} rx={9} fill="#3A3A48" /></g>)}</g>
    <path d="M-40 -20 Q -70 -70 -20 -80 Q 0 -80 0 -55 Q 0 -80 20 -80 Q 70 -70 40 -20 L 0 30 Z" fill={RED} opacity={0.8 + 0.2 * Math.sin(t * 6)} />
    <path d="M0 -60 L -10 -30 L 12 -10 L -6 20" stroke="#0A0A10" strokeWidth={6} fill="none" />
    {crack > 0 ? <g stroke="#FFFFFF" strokeWidth={3} opacity={crack}>{Array.from({ length: 8 }, (_, i) => { const a = rnd(i) * Math.PI * 2; return <path key={i} d={`M60 200 l ${Math.cos(a) * 300} ${Math.sin(a) * 300}`} />; })}</g> : null}
    <ellipse cx={180 - (lt * 300) % 120} cy={360} rx={70} ry={100} fill="#E8B898" opacity={0.95} />
  </g>
);
const Heart: React.FC<{ x: number; y: number; s: number; t: number; pull?: number }> = ({ x, y, s, t, pull = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.06 * Math.sin(t * 8))})`}>
    <circle r={220} fill={RED} opacity={0.35} filter="url(#blur14)" />
    <path d="M0 80 L -150 -60 Q -200 -150 -110 -190 Q -30 -210 0 -120 Q 30 -210 110 -190 Q 200 -150 150 -60 Z" fill={RED} stroke="#FF8A7A" strokeWidth={6} />
    <path d={`M0 80 Q ${-200 - pull * 200} ${300} ${-700} ${500}`} stroke="#C8A070" strokeWidth={10} strokeDasharray="22 12" fill="none" />
  </g>
);
const Hill = ({ y = 1500, c = "#1A0E10" }: { y?: number; c?: string }) => <path d={`M-100 ${y} Q 540 ${y - 160} 1180 ${y} L 1180 1920 L -100 1920 Z`} fill={c} />;

const SH: Shot[] = [
  // 0 · GANCHO: corre hacia cámara, llueve fuego, explosión, gira la cabeza y la sal empieza a subir
  { at: 0, z: [1.18, 1.0], draw: (lt, t, f) => { const s2 = shake(t, 0.35, 16); return (<g transform={`translate(${s2} 0)`}><Sodom t={t} /><Woman x={540} y={1880} s={1.75} t={t} run={1 - io(t, 1.2, 1.5)} turn={io(t, 1.0, 1.4)} salt={io(t, 1.5, 2.6) * 0.45} /><Shock x={760} y={1150} t={t} at={0.35} c="#FFB060" R={700} /><Flash t={t} at={0.35} c="#FF9A4A" o={0.45} /><Sparks x={760} y={1150} t={t} at={0.35} c="#FFD060" n={36} /><Dust3D t={t} n={40} /></g>); } },
  { at: T("estaba") - 0.05, z: [1.0, 1.12], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#dawnL)" /><Rays t={t} /><Hill y={1560} c="#140A0A" /><circle cx={540} cy={1200} r={400} fill="url(#lglowK)" opacity={0.7} /><Woman x={540 + lt * 30} y={1640} s={1.1} t={t} run={1} /><path d={`M${540 + 150} 1640 L ${540 + 150} 1500`} stroke="#FFE8B0" strokeWidth={6} strokeDasharray="12 10" opacity={0.8} /><Sparks x={700} y={1500} t={t} at={T("paso")} c="#FFF4D8" /></g>) },
  { at: T("angeles") - 0.1, z: [1.0, 1.1], draw: (lt, t, f) => (<g><Sodom t={t} /><LightOne x={330} y={1640} s={0.75} t={t} arms={0.4} /><LightOne x={750} y={1640} s={0.75} t={t + 1} arms={0.4} /><Woman x={460} y={1720} s={0.8} t={t} run={1} /><Fig x={620} y={1720} s={0.8} t={t} run={1} /><Shock x={540} y={1200} t={t} at={T("sacaron")} c="#FFF4D8" R={600} /></g>) },
  { at: T("fuego") - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => { const s2 = shake(t, T("fuego"), 22); return (<g transform={`translate(${s2} 0)`}><Sodom t={t} y={1250} /><circle cx={540} cy={1100} r={100 + io(lt, 0, 0.6) * 700} fill="url(#fireB)" opacity={1 - io(lt, 0.4, 1.2)} /><Flash t={t} at={T("fuego")} c="#FFB060" o={0.6} /><Sparks x={540} y={1100} t={t} at={T("fuego")} c="#FFB060" n={44} /></g>); } },
  { at: T("orden") - 0.1, z: [1.0, 1.08], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0404" /><circle cx={540} cy={960} r={600} fill={RED} opacity={0.2} filter="url(#blur14)" /><Big txt="NO MIRES" y={900} p={sp(f, T("orden") + 0.1, 12)} size={150} /><Big txt="ATRÁS" y={1080} p={sp(f, T("mires"), 12)} size={170} fill={RED} /><Shock x={540} y={980} t={t} at={T("atras", 1)} c="#FF4A3A" R={600} /></g>) },
  { at: T("corrian") - 0.1, z: [1.0, 1.1], draw: (lt, t, f) => (<g><Sodom t={t} y={1300} /><g transform={`translate(${-120 + lt * 200} 0)`}><Fig x={260} y={1840} s={1.15} t={t} run={1} rim="#FF8A5A" /><Woman x={560} y={1860} s={1.2} t={t} run={1} /><Fig x={830} y={1840} s={0.95} t={t + 0.3} run={1} rim="#FF8A5A" /></g><Shock x={300} y={1200} t={t} at={T("ardiendo")} c="#FF8A3A" R={500} /></g>) },
  { at: T("ella") - 0.1, z: [1.4, 1.7], draw: (lt, t, f) => (<g><Sodom t={t} /><Woman x={540} y={1900} s={1.8} t={t} turn={io(lt, 0.1, 0.6)} /><Flash t={t} at={T("volteo") - 0.05} c="#FF4A3A" o={0.3} /></g>) },
  { at: T("volteo") + 0.05, z: [1.0, 1.15], draw: (lt, t, f) => { const s2 = shake(t, T("volteo") + 0.3, 20); return (<g transform={`translate(${s2} 0)`}><Sodom t={t} /><Woman x={540} y={1880} s={1.6} t={t} turn={1} salt={io(lt, 0, 0.9)} /><Flash t={t} at={T("volteo") + 0.9} c="#FFFFFF" o={0.55} /><Sparks x={540} y={1000} t={t} at={T("volteo") + 0.9} c="#FFFFFF" n={44} /><Shock x={540} y={1100} t={t} at={T("volteo") + 0.9} c="#FFFFFF" R={700} /></g>); } },
  { at: T("como") - 0.1, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#07060C" /><Phone t={t} lt={lt} /><Shock x={540} y={960} t={t} at={T("relacion")} c="#FF4A5A" R={500} /></g>) },
  { at: T("revisando") - 0.1, z: [1.3, 1.5], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#07060C" /><Phone t={t} lt={lt + 2} crack={io(t, T("perfil"), T("perfil") + 0.3)} /><Flash t={t} at={T("perfil")} c="#FFFFFF" o={0.3} /></g>) },
  { at: T("pero") - 0.1, z: [1.0, 1.12], draw: (lt, t, f) => (<g><Sodom t={t} y={1450} /><Woman x={540} y={1900} s={1.5} t={t} face={-1} /><Heart x={540} y={1120} s={0.35} t={t} pull={io(lt, 0, 1)} /><Shock x={540} y={1120} t={t} at={T("curiosidad")} c="#FF4A3A" R={400} /></g>) },
  { at: T("corazon") - 0.1, z: [1.0, 1.2], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0304" /><Heart x={640} y={900} s={1.2} t={t} pull={io(lt, 0, 1)} /><g transform="translate(0 260) scale(1 0.7)" opacity={0.7}><City y={1700} t={t} /></g><Shock x={640} y={900} t={t} at={T("sodoma", 1)} c="#FF4A3A" R={600} /><Sparks x={640} y={900} t={t} at={T("sodoma", 1)} c="#FF8A7A" /></g>) },
  { at: T("jesus") - 0.1, z: [1.0, 1.08], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={700} fill="url(#lglowK)" opacity={0.35} /><Scroll lines={["Acordaos de", "la mujer de Lot."]} ref_="LUCAS 17:32" p={sp(f, T("jesus"), 13)} /><Shock x={540} y={980} t={t} at={T("acordaos")} c="#FFD890" R={600} /><Dust3D t={t} /></g>) },
  { at: T("acordaos") + 0.2, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#dawnL)" /><Stars t={t} n={40} /><Hill y={1500} /><Woman x={540} y={1520} s={1.05} t={t} turn={1} salt={1} /><circle cx={540} cy={1200} r={300} fill="#FFFFFF" opacity={0.12} filter="url(#blur14)" />{Array.from({ length: 30 }, (_, i) => { const q = (t * 0.5 + rnd(i)) % 1; return <circle key={i} cx={540 + (rnd(i + 1) - 0.5) * 200 + q * 300} cy={1100 + rnd(i + 2) * 400 - q * 200} r={3} fill="#FFFFFF" opacity={1 - q} />; })}<Sparks x={540} y={1100} t={t} at={T("lot", 1)} c="#FFFFFF" /></g>) },
  { at: T("porque", 1) - 0.1, z: [1.0, 1.2], draw: (lt, t, f) => (<g><Sodom t={t} y={1500} /><Woman x={540} y={1900} s={1.7} t={t} turn={1} salt={1} /><Shock x={540} y={1100} t={t} at={T("pasado")} c="#FFFFFF" R={600} /></g>) },
  { at: T("estatua") - 0.2, z: [1.0, 1.25], draw: (lt, t, f) => { const s2 = shake(t, T("estatua"), 14); return (<g transform={`translate(${s2} 0)`}><Sodom t={t} /><Woman x={540} y={1880} s={1.75} t={t} turn={1} salt={1} /><Flash t={t} at={T("estatua")} c="#FFFFFF" o={0.5} /><Sparks x={540} y={1000} t={t} at={T("estatua")} c="#FFFFFF" n={40} /></g>); } },
  // empalme con el inicio
  { at: END + 0.15, z: [1.18, 1.1], draw: (lt, t, f) => (<g><Sodom t={t} /><Woman x={540} y={1880} s={1.75} t={t} run={1} /></g>) },
];
const V = makeZK({ SH, W, voice: "zk28/voz.wav", keys: ["mirada", "atras", "sal", "salvarse", "angeles", "sodoma", "fuego", "noche", "ardiendo", "volteo", "relacion", "perfil", "curiosidad", "corazon", "acordaos", "lot", "pasado", "estatua"], songAt: 20, defs: <D /> });
export const ZKLot = V.C;
export const ZK28_TOTAL = V.total;
void GOLD; void cl;
