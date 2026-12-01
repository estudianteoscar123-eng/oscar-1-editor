import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import dpe from "../../public/zk19/pedro.json";
import dju from "../../public/zk19/judas.json";
import { FPS, KFONT } from "../kit/Kit";
import { Toon, type TLook } from "./Toon";
import { Stage, Cap, Finish, words, finder, io, cl, rnd, Stars, Embers, Flames, GOLD, RED, type Sc } from "./ZK17";

// ZK · pruebas de 5 s (1 dic.): personajes CON CARA. A = cómico (Pedro y la oreja), B = dramático (Judas).

const PEDRO: TLook = { robe: "#5A3A24", robeSh: "#2C1C12", skin: "#A87050", skinSh: "#74482E", hair: "#3A2A1A", hairStyle: "curly", beard: "short" };
const MALCO: TLook = { robe: "#7A2020", robeSh: "#3A0E0E", trim: "#8A8A90", skin: "#B07850", skinSh: "#7A4E34", hair: "#1A1210", hairStyle: "short" };
const JESUS: TLook = { robe: "#E8E2D6", robeSh: "#A8A094", mantle: "#8A1A1A", skin: "#A87050", skinSh: "#74482E", hair: "#3A2414", hairStyle: "long", beard: "short" };
const JUDAS: TLook = { robe: "#3A3A44", robeSh: "#1A1A22", skin: "#A87050", skinSh: "#74482E", hair: "#1A1210", hairStyle: "curly", beard: "short" };
const PRIEST: TLook = { robe: "#D8C8A0", robeSh: "#9A8A64", trim: "#C9A04A", mantle: "#2A3A6A", skin: "#B07850", skinSh: "#7A4E34", hair: "#E8E4DC", hairStyle: "white", beard: "white" };

const LDefs = () => (
  <defs>
    <radialGradient id="tglow"><stop offset="0%" stopColor="#FFB060" stopOpacity={0.8} /><stop offset="100%" stopColor="#FF6A2A" stopOpacity={0} /></radialGradient>
    <radialGradient id="coin" cx="35%" cy="35%"><stop offset="0%" stopColor="#FFF4C0" /><stop offset="60%" stopColor="#E2B85A" /><stop offset="100%" stopColor="#8A6420" /></radialGradient>
    <linearGradient id="gnight" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#05060E" /><stop offset="70%" stopColor="#1A0E1E" /><stop offset="100%" stopColor="#3A0A12" /></linearGradient>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A0406" /><stop offset="60%" stopColor="#5A0A10" /><stop offset="100%" stopColor="#C8401A" /></linearGradient>
  </defs>
);
const Torch: React.FC<{ x: number; y: number; t: number; k?: number; s?: number }> = ({ x, y, t, k = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-40} r={260} fill="url(#tglow)" opacity={0.85 + 0.15 * Math.sin(t * 9 + k)} />
    <rect x={-9} y={0} width={18} height={130} fill="#2A1A10" />
    <path d={`M-28 0 Q -32 -56 ${Math.sin(t * 11 + k) * 7} -104 Q 28 -56 28 0 Z`} fill="#FF7A2A" />
    <path d={`M-13 0 Q -15 -32 ${Math.sin(t * 13 + k) * 5} -64 Q 13 -32 13 0 Z`} fill="#FFD06A" />
  </g>
);
const Olive: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#0A0A10">
    <path d="M-20 0 Q -40 -200 -10 -360 L 20 -360 Q 0 -200 30 0 Z" />
    {[[-120, -420, 150], [60, -470, 170], [-20, -560, 130], [150, -380, 110]].map(([cx, cy, r], i) => <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.7} />)}
  </g>
);
const Helmet: React.FC = () => (<g><path d="M-104 -40 Q -100 -150 0 -158 Q 100 -150 104 -40 Z" fill="#8A8A90" stroke="#3A3A40" strokeWidth={6} /><path d="M-20 -158 Q 0 -230 20 -158" fill={RED} /></g>);
const Ear: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><ellipse rx={30} ry={44} fill="#B07850" stroke="#7A4E34" strokeWidth={5} /><path d="M6 -24 Q 22 0 4 24" stroke="#7A4E34" strokeWidth={6} fill="none" /></g>
);
const Sword: React.FC<{ r: number }> = ({ r }) => (
  <g transform={`rotate(${r})`}><rect x={-7} y={-300} width={14} height={300} fill="#D8D8E0" /><rect x={-36} y={-6} width={72} height={14} fill={GOLD} /><rect x={-7} y={8} width={14} height={60} fill="#3A2410" /></g>
);
const Coin: React.FC<{ x: number; y: number; r?: number; sq?: number }> = ({ x, y, r = 22, sq = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${sq} 1)`}><circle r={r} fill="url(#coin)" stroke="#6A4A14" strokeWidth={3} /><circle r={r * 0.62} fill="none" stroke="#8A6420" strokeWidth={2} /></g>
);
const Pop: React.FC<{ x: number; y: number; on: number }> = ({ x, y, on }) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + on * 0.6})`} opacity={on > 0 && on < 1 ? 1 - on * 0.6 : 0}>{Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${Math.cos(k * 0.785) * 40} ${Math.sin(k * 0.785) * 40} L ${Math.cos(k * 0.785) * 90} ${Math.sin(k * 0.785) * 90}`} stroke="#FFF4C0" strokeWidth={10} strokeLinecap="round" />)}</g>
);

// ======================== A · CÓMICO: PEDRO Y LA OREJA ========================
const WA = words(dpe, {});
const FA = finder(WA);
export const ZKPEDRO_TOTAL = Math.round(Math.max(5, WA[WA.length - 1].e + 0.5) * FPS);
const garden = (t: number) => (<g><rect width={1080} height={1920} fill="url(#gnight)" /><Stars t={t} n={70} h={700} /><Olive x={80} y={1300} s={1.2} /><Olive x={1000} y={1250} s={1.0} /><Torch x={160} y={1150} t={t} s={0.8} /><Torch x={930} y={1120} t={t} k={2} s={0.8} /><rect x={-100} y={1560} width={1300} height={500} fill="#0E080C" /></g>);
const tOre = FA("oreja", 0, 0.9), tY = FA("y", 0, 2.2), tVol = FA("volvio", 0, 3.0), tPeg = FA("pegar", 0, 3.5);
const SAp: Sc[] = [
  // 1 · Pedro furioso levanta la espada; Malco tranquilo → ¡zas! la oreja sale volando
  { at: 0, cam: [1.05, 1.18, 0, 60], draw: (lt, t) => { const sw = io(t, tOre - 0.25, tOre); const fly = cl((t - tOre) / 1.2); return (<g>{garden(t)}
    <Toon x={300} y={1720} s={0.95} l={PEDRO} e="angry" pose="up" t={t} shake={sw > 0 && sw < 1 ? 4 : 0} hold={<Sword r={-30 + sw * 150} />} />
    <g><Toon x={790} y={1720} s={0.95} l={MALCO} e={t < tOre ? "smug" : "shock"} pose={t < tOre ? "hips" : "face"} t={t} flip lx={-1} shake={t > tOre && t < tOre + 0.4 ? 6 : 0} /><g transform="translate(790 855) scale(0.95)"><Helmet /></g></g>
    {t < tOre ? <Ear x={705} y={830} /> : <Ear x={705 + fly * 340} y={830 - Math.sin(fly * Math.PI) * 520 + fly * 200} r={fly * 900} />}
    <Pop x={705} y={830} on={cl((t - tOre) / 0.35)} />
    <rect width={1080} height={1920} fill="#FFFFFF" opacity={0.35 * (1 - cl((t - tOre) / 0.15)) * (t >= tOre ? 1 : 0)} />
  </g>); } },
  // 2 · Llega Jesús, recoge la oreja con toda la calma; los dos lo miran en shock
  { at: tY, cam: [1.12, 1.0, 0, 0], draw: (lt, t) => (<g>{garden(t)}
    <Toon x={190} y={1740} s={0.8} l={PEDRO} e="shock" pose="down" t={t} lx={1} hold={<Sword r={20} />} />
    <Toon x={540} y={1760} s={0.95} l={JESUS} e="happy" pose="hold" t={t} hold={<Ear x={0} y={0} />} />
    <g><Toon x={890} y={1740} s={0.8} l={MALCO} e="shock" pose="face" t={t} flip lx={-1} /><g transform="translate(890 1020) scale(0.8)"><Helmet /></g></g>
  </g>) },
  // 3 · ¡Plop! se la vuelve a pegar: brillo, Malco se toca la oreja y Pedro deja caer la espada
  { at: tVol, cam: [1.0, 1.25, 120, 200], draw: (lt, t) => { const k = io(t, tPeg - 0.1, tPeg + 0.25); return (<g>{garden(t)}
    <Toon x={380} y={1760} s={1.0} l={JESUS} e="happy" pose="point" t={t} lx={1} />
    <g><Toon x={760} y={1760} s={1.0} l={MALCO} e={k < 1 ? "shock" : "think"} pose="face" t={t} flip lx={-1} /><g transform="translate(760 1012) scale(1)"><Helmet /></g></g>
    <Ear x={668 + (1 - k) * -120} y={850 + (1 - k) * 60} />
    <Pop x={668} y={850} on={cl((t - tPeg - 0.2) / 0.4)} />
    <circle cx={668} cy={850} r={160} fill="url(#lglow)" opacity={io(t, tPeg, tPeg + 0.3) * (1 - io(t, tPeg + 0.4, tPeg + 1))} />
    <g transform={`translate(${-80 + io(lt, 0, 0.5) * 40} 0)`}><Toon x={120} y={1800} s={0.7} l={PEDRO} e="shock" pose="face" t={t} lx={1} /></g>
    <g transform={`translate(260 ${1300 + io(t, tPeg, tPeg + 0.5) * 420}) rotate(${io(t, tPeg, tPeg + 0.5) * 80})`}><Sword r={0} /></g>
  </g>); } },
];
export const ZKPedro: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><LDefs /></svg>
      <Stage scenes={SAp} t={t} />
      <Finish f={f} />
      <Cap t={Math.max(t, WA[0].s)} W={WA} keys={new Set(["oreja", "soldado", "jesus", "pegar"])} />
      <Audio src={staticFile("zk19/pedro.wav")} />
      <Audio src={staticFile("zk/songs/zk2_ah.mp3")} volume={0.26} />
    </AbsoluteFill>
  );
};

// ======================== B · DRAMÁTICO: JUDAS Y LAS 30 MONEDAS ========================
const WB = words(dju, {});
const FB = finder(WB);
export const ZKJUDAS_TOTAL = Math.round(Math.max(5, WB[WB.length - 1].e + 0.5) * FPS);
const tDev = FB("devolvio", 0, 0.5), tMon = FB("monedas", 0, 1.6), tCon = FB("y", 0, 2.3), tCem = FB("cementerio", 0, 3.4);
const temple = (t: number) => (<g><rect width={1080} height={1920} fill="#0C0608" />{[120, 960].map((x, k) => <g key={k}><rect x={x - 50} y={300} width={100} height={1400} fill="#1A1014" /><Torch x={x + (k ? -150 : 150)} y={900} t={t} k={k} s={0.9} /></g>)}<rect x={-100} y={1600} width={1300} height={400} fill="#140A0C" /></g>);
const SB: Sc[] = [
  // 1 · primer plano de Judas, roto, con la bolsa de monedas (portada)
  { at: 0, cam: [1.0, 1.1, 0, 40], draw: (lt, t) => (<g>{temple(t)}
    <Toon x={540} y={2350} s={1.75} l={JUDAS} e="sad" pose="hold" t={t} tilt={-4} lx={0} ly={1} hold={<g><path d="M-50 0 Q -70 -90 0 -100 Q 70 -90 50 0 Q 0 30 -50 0 Z" fill="#6A4A2A" /><Coin x={0} y={-60} r={18} /></g>} />
  </g>) },
  // 2 · arroja las monedas: llueven en cámara lenta delante de los sacerdotes
  { at: tMon - 0.25, cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g>{temple(t)}
    <Toon x={300} y={1680} s={0.75} l={PRIEST} e="smug" pose="hips" t={t} lx={1} /><Toon x={800} y={1680} s={0.75} l={PRIEST} e="cold" pose="down" t={t} flip lx={-1} />
    {Array.from({ length: 30 }, (_, i) => { const d = cl((lt - rnd(i) * 0.4) / 1.1); const x = 540 + (rnd(i + 5) - 0.5) * 900 * d; const y = 300 + d * 1340 - Math.sin(d * Math.PI) * 300 * rnd(i + 9); return <Coin key={i} x={x} y={Math.min(y, 1640)} sq={Math.abs(Math.cos(t * 9 + i))} r={20} />; })}
    <Label txt="30 MONEDAS DE PLATA" on={io(lt, 0.2, 0.6)} />
  </g>) },
  // 3 · los sacerdotes las recogen: "no se puede meter al tesoro… es precio de sangre"
  { at: tCon, cam: [1.0, 1.2, 0, 160], draw: (lt, t) => (<g>{temple(t)}
    <Toon x={540} y={1900} s={1.1} l={PRIEST} e="evil" pose="hold" t={t} hold={<g>{[0, 1, 2].map((k) => <Coin key={k} x={k * 18 - 18} y={-k * 10} r={18} />)}</g>} />
    {Array.from({ length: 12 }, (_, i) => <Coin key={i} x={120 + i * 75} y={1640 + (i % 2) * 20} r={18} sq={0.4} />)}
  </g>) },
  // 4 · compraron un cementerio: campo de sangre, una moneda cae sobre la tierra
  { at: tCem - 0.15, cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#dusk)" /><circle cx={540} cy={1050} r={180} fill="#FFB060" opacity={0.5} />
    <path d="M-100 1250 Q 540 1150 1180 1250 L 1180 1920 L -100 1920 Z" fill="#1A0A08" />
    {Array.from({ length: 14 }, (_, i) => { const x = 60 + (i % 7) * 160 + (Math.floor(i / 7) % 2) * 70, y = 1330 + Math.floor(i / 7) * 180; return <g key={i}><path d={`M${x - 40} ${y} Q ${x} ${y - 60} ${x + 40} ${y} Z`} fill="#2A140E" /><rect x={x - 18} y={y - 110} width={36} height={80} rx={14} fill="#3A2A24" /></g>; })}
    <Coin x={540} y={Math.min(1700, 300 + lt * 1400)} r={26} sq={Math.abs(Math.cos(t * 10))} />
    <Label txt="CAMPO DE SANGRE · MATEO 27" on={io(lt, 0.3, 0.7)} y={1840} />
    <Embers t={t} n={30} />
  </g>) },
];
const Label: React.FC<{ txt: string; on: number; y?: number }> = ({ txt, on, y = 560 }) => <text x={540} y={y} textAnchor="middle" fontFamily={KFONT} fontWeight={800} fontSize={46} fill={GOLD} opacity={on}>{txt}</text>;
export const ZKJudas: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><LDefs /></svg>
      <Stage scenes={SB} t={t} />
      <Finish f={f} />
      {f > 1 ? <Cap t={t} W={WB} keys={new Set(["judas", "treinta", "monedas", "cementerio"])} /> : null}
      <Audio src={staticFile("zk19/judas.wav")} />
      <Audio src={staticFile("zk/songs/short3_ah.mp3")} volume={0.26} />
    </AbsoluteFill>
  );
};
void Flames; void tDev;
