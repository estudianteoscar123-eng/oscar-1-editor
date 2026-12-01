import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import da from "../../public/zk18/angel.json";
import dp from "../../public/zk18/perla.json";
import { FPS, KFONT } from "../kit/Kit";
import {
  Stars, Embers, Flames, Fig, Walls, Scroll, Ground, Stage, Cap, Finish, words, finder, io, cl, rnd,
  RED, GOLD, RIM, FIRE3, Lightning, Morning, type Sc,
} from "./ZK17";

// ZK · estilo 2 Dark, v2 (30 nov.): frame 0 con imagen-pregunta de alto contraste, razón nueva cada 8–10 s,
// música ahogada, sin CTA y final que empalma con el inicio.

// ---------- piezas nuevas ----------
const PDefs = () => (
  <defs>
    <radialGradient id="pearl" cx="38%" cy="32%"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="45%" stopColor="#F1E6E2" /><stop offset="80%" stopColor="#C9B8C8" /><stop offset="100%" stopColor="#8E7E92" /></radialGradient>
    <linearGradient id="irid" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFD6E8" stopOpacity={0.5} /><stop offset="50%" stopColor="#CFE8FF" stopOpacity={0.15} /><stop offset="100%" stopColor="#FFF1C8" stopOpacity={0.5} /></linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFE9A8" /><stop offset="100%" stopColor="#B8862E" /></linearGradient>
    <linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A0E06" /><stop offset="60%" stopColor="#5A3A12" /><stop offset="100%" stopColor="#E8B860" /></linearGradient>
    <linearGradient id="clay" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#5A3A20" /><stop offset="50%" stopColor="#B08050" /><stop offset="100%" stopColor="#3A2410" /></linearGradient>
  </defs>
);
const PearlGate: React.FC<{ x: number; y: number; r: number; t: number; open?: number }> = ({ x, y, r, t, open = 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 1.7} fill="url(#lglow)" opacity={0.55 + 0.1 * Math.sin(t * 2)} />
    <circle r={r} fill="url(#pearl)" />
    <circle r={r} fill="url(#irid)" transform={`rotate(${t * 20})`} />
    <path d={`M${-r * 0.36} ${r * 0.98} L ${-r * 0.36} ${-r * 0.1} Q 0 ${-r * 0.62} ${r * 0.36} ${-r * 0.1} L ${r * 0.36} ${r * 0.98} Z`} fill="#FFF4D8" opacity={0.35 + 0.65 * open} />
    <path d={`M${-r * 0.36} ${r * 0.98} L ${-r * 0.36} ${-r * 0.1} Q 0 ${-r * 0.62} ${r * 0.36} ${-r * 0.1} L ${r * 0.36} ${r * 0.98}`} stroke="#8E7E92" strokeWidth={r * 0.04} fill="none" />
    <ellipse cx={-r * 0.38} cy={-r * 0.45} rx={r * 0.22} ry={r * 0.12} fill="#fff" opacity={0.8} transform={`rotate(-35 ${-r * 0.38} ${-r * 0.45})`} />
  </g>
);
const Clouds: React.FC<{ y: number; t: number; c?: string; o?: number }> = ({ y, t, c = "#F6E3B8", o = 0.9 }) => (
  <g opacity={o}>{Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={(i * 150 + t * (12 + i * 3)) % 1400 - 160} cy={y + (i % 3) * 40} rx={220 + (i % 4) * 40} ry={70} fill={c} opacity={0.55} />)}</g>
);
const City: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={520} fill="url(#lglow)" opacity={0.6} />
    <path d="M0 -300 L 300 -150 L 0 0 L -300 -150 Z" fill="#FFF1C0" />
    <path d="M-300 -150 L 0 0 L 0 330 L -300 180 Z" fill="url(#gold)" />
    <path d="M300 -150 L 0 0 L 0 330 L 300 180 Z" fill="#C8962E" />
    {[0, 1, 2].map((k) => <g key={k}><path d={`M${-250 + k * 100} ${-60 + k * 50} l 0 110 q 25 -30 50 0 l 0 -110`} fill="#FFFFFF" opacity={0.9 + 0.1 * Math.sin(t * 3 + k)} /><path d={`M${50 + k * 100} ${50 - k * 50 - 60 + 60} l 0 110 q 25 -30 50 0 l 0 -110`} fill="#FFFFFF" opacity={0.85} /></g>)}
    <path d="M0 0 L 0 330" stroke="#FFF4D8" strokeWidth={4} />
  </g>
);
const Wings: React.FC<{ x: number; y: number; s: number; t: number; o?: number }> = ({ x, y, s, t, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={560} fill="url(#lglow)" />
    {[-1, 1].map((sd) => <g key={sd} transform={`scale(${sd} 1) rotate(${Math.sin(t * 2.2) * 4} 0 -80)`}>{Array.from({ length: 7 }, (_, k) => <ellipse key={k} cx={170 + k * 14} cy={-170 + k * 40} rx={250 - k * 20} ry={30} fill={k % 2 ? "#FFF4D8" : "#FFFFFF"} opacity={0.95 - k * 0.06} transform={`rotate(${-30 + k * 9} 40 -80)`} />)}</g>)}
    <path d="M-48 260 Q -62 40 -40 -100 Q 0 -130 40 -100 Q 62 40 48 260 Z" fill="#FFFFFF" />
    <circle cx={0} cy={-158} r={44} fill="#FFFFFF" />
    <circle cx={0} cy={-158} r={90} fill="url(#lglow)" opacity={0.8} />
  </g>
);
const Camp: React.FC<{ y: number; t: number; fires?: number; rows?: number }> = ({ y, t, fires = 1, rows = 5 }) => (
  <g>
    {Array.from({ length: rows }, (_, r) => Array.from({ length: 12 + r * 3 }, (_, i) => {
      const n = 12 + r * 3, w = 1300 / n, x = -110 + i * w + (r % 2) * w / 2, yy = y + r * 70, sz = 22 + r * 9;
      return (<g key={`${r}-${i}`}><path d={`M${x - sz} ${yy} L ${x} ${yy - sz * 1.2} L ${x + sz} ${yy} Z`} fill={r % 2 ? "#1A0C0A" : "#140808"} stroke={RIM} strokeWidth={1.5} strokeOpacity={0.4} />{(i + r) % 3 === 0 ? <circle cx={x + sz * 1.3} cy={yy - 4} r={(4 + r) * (0.8 + 0.3 * Math.sin(t * 9 + i))} fill={FIRE3} opacity={fires} /> : null}</g>);
    }))}
    <rect x={-100} y={y + rows * 70 - 30} width={1300} height={900} fill="#0A0406" /><ellipse cx={540} cy={y + 150} rx={800} ry={260} fill="url(#fglow)" opacity={0.35 * fires} />
  </g>
);
const Soldiers: React.FC<{ y: number; t: number; n?: number; s?: number; march?: number }> = ({ y, t, n = 14, s = 0.32, march = 0 }) => (
  <g>{Array.from({ length: 3 }, (_, r) => Array.from({ length: n }, (_, i) => { const x = ((i * (1300 / n) + r * 30 + march * t * 60) % 1300) - 110, yy = y + r * 80, sc = s * (1 + r * 0.25); return (<g key={`${r}${i}`}><Fig x={x} y={yy} s={sc} t={t + i} walk={march} /><path d={`M${x + 30 * sc} ${yy - 400 * sc} L ${x + 30 * sc} ${yy - 40 * sc}`} stroke="#3A2A22" strokeWidth={5} /><path d={`M${x + 30 * sc} ${yy - 440 * sc} l -8 30 l 16 0 Z`} fill={RIM} /></g>); }))}</g>
);
const Temple: React.FC<{ y: number }> = ({ y }) => (
  <g>
    <path d={`M200 ${y - 520} L 540 ${y - 680} L 880 ${y - 520} Z`} fill="#2A1A14" stroke={GOLD} strokeWidth={4} />
    <rect x={220} y={y - 520} width={640} height={30} fill="#2A1A14" />
    {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={250 + k * 140} y={y - 490} width={50} height={430} fill="#24160F" stroke={GOLD} strokeWidth={2} strokeOpacity={0.5} />)}
    {[0, 1, 2].map((k) => <rect key={k} x={180 - k * 30} y={y - 60 + k * 20} width={720 + k * 60} height={20} fill="#1A100C" />)}
  </g>
);
const Prism: React.FC<{ x: number; y: number; s: number; t: number; on: number }> = ({ x, y, s, t, on }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={420} fill="url(#lglow)" opacity={0.35 * on} />
    <path d="M-110 -330 L 110 -330 L 160 -280 L 160 280 L 110 330 L -110 330 L -160 280 L -160 -280 Z" fill="url(#clay)" />
    {Array.from({ length: 20 }, (_, r) => Array.from({ length: 8 }, (_, c) => <path key={`${r}${c}`} d={`M${-130 + c * 34 + (r % 2) * 8} ${-300 + r * 30} l 12 4 l -12 4 Z`} fill="#2A1808" opacity={0.6 * io(on, (r * 8 + c) / 200, (r * 8 + c) / 200 + 0.1)} />))}
    <path d="M110 -330 L 160 -280 L 160 280 L 110 330" stroke="#E8C080" strokeWidth={4} fill="none" opacity={0.7} />
  </g>
);
const Cage: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-200 200 L -200 -100 Q 0 -320 200 -100 L 200 200 Z" fill="rgba(0,0,0,0.25)" />
    {Array.from({ length: 9 }, (_, i) => { const xx = -200 + i * 50; return <path key={i} d={`M${xx} 200 L ${xx} ${-100 - Math.sin((i / 8) * Math.PI) * 180}`} stroke={GOLD} strokeWidth={8} />; })}
    <path d="M-200 -100 Q 0 -320 200 -100" stroke={GOLD} strokeWidth={10} fill="none" /><rect x={-215} y={195} width={430} height={20} fill={GOLD} />
    <path d={`M-40 ${60 + Math.sin(t * 6) * 6} q 40 -50 80 0 q -40 20 -80 0 Z`} fill="#0A0406" /><path d={`M30 ${50 + Math.sin(t * 6) * 6} l 30 -8 l -26 18 Z`} fill="#0A0406" />
  </g>
);
const Oyster: React.FC<{ x: number; y: number; s: number; open: number }> = ({ x, y, s, open }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-300 0 Q 0 140 300 0 Q 0 60 -300 0 Z" fill="#5A4A50" />
    <path d="M-300 0 Q -200 120 0 130 Q 200 120 300 0" stroke="#C9B8C8" strokeWidth={6} fill="none" />
    <g transform={`rotate(${-open * 40} -300 0)`}><path d="M-300 0 Q 0 -140 300 0 Q 0 -60 -300 0 Z" fill="#6A5A62" /><path d="M-300 0 Q 0 -60 300 0" stroke="#E8D8E0" strokeWidth={5} fill="none" /></g>
  </g>
);
const Big: React.FC<{ txt: string; y?: number; on: number; size?: number; c?: string }> = ({ txt, y = 1000, on, size = 170, c = "#FFF4D8" }) => (
  <text x={540} y={y} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={size * (0.9 + 0.1 * on)} fill={c} opacity={on} style={{ filter: "drop-shadow(0 0 22px rgba(226,184,90,0.8))" }}>{txt}</text>
);
const Label: React.FC<{ txt: string; y: number; on: number }> = ({ txt, y, on }) => <text x={540} y={y} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={42} fill={GOLD} opacity={on}>{txt}</text>;
const sky = (t: number, n = 120) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} n={n} /></g>);

// ======================== VIDEO 1 · UN SOLO ÁNGEL (185.000) ========================
const merge = (W: ReturnType<typeof words>) => W.reduce((o, w) => { const p = o[o.length - 1]; if (p && /^\./.test(w.w)) { p.w += w.w; p.e = w.e; } else o.push({ ...w }); return o; }, [] as ReturnType<typeof words>);
const WA = merge(words(da, { "años": "Año", Sennacherib: "Senaquerib", a: "a" }));
const FA = finder(WA);
export const ZKANG185_TOTAL = Math.round((WA[WA.length - 1].e + 0.3) * FPS);
const angelCamp = (lt: number, t: number, wing = 1) => (
  <g>
    {sky(t)}
    <Walls y={1080} />
    <Camp y={1230} t={t} />
    <rect x={540 - 70} y={800} width={140} height={500} fill="url(#lglow)" opacity={0.35 * wing} />
    <Wings x={540} y={820 + Math.sin(t * 1.5) * 12} s={0.8} t={t} o={wing} />
  </g>
);
const SA: Sc[] = [
  // 0 · Un solo ángel: figura alada de luz sobre un campamento infinito (portada)
  { at: 0, cam: [1.0, 1.12, 0, 60], draw: (lt, t) => angelCamp(lt, t) },
  // 1 · Una sola noche: luna roja y miles de fogatas
  { at: 1.0, cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g>{sky(t, 160)}<circle cx={760} cy={720} r={130} fill="#E8C8A0" /><circle cx={760} cy={720} r={130} fill={RED} opacity={0.35} /><circle cx={760} cy={720} r={300} fill="url(#lglow)" opacity={0.3} /><Camp y={1100} t={t} rows={7} /></g>) },
  // 2 · 185.000 soldados: filas marchando
  { at: 2.1, cam: [1.0, 1.15, 0, 40], draw: (lt, t) => (<g>{sky(t, 60)}<Ground y={1500} c="#0C0608" /><Soldiers y={1380} t={t} n={16} march={1} /><Big txt="185.000" y={900} on={io(lt, 0, 0.3)} size={200} /></g>) },
  // 3 · Año 701 a.C.: sol de desierto
  { at: 4.4, cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hsky)" /><circle cx={540} cy={1250} r={260} fill="#FFE0A0" opacity={0.9} /><circle cx={540} cy={1250} r={520} fill="url(#lglow)" opacity={0.5} /><path d="M-100 1350 Q 300 1260 600 1340 Q 900 1420 1180 1330 L 1180 1920 L -100 1920 Z" fill="#2A1608" /><Big txt="701 a.C." y={800} on={io(lt, 0, 0.3)} size={150} /></g>) },
  // 4 · el ejército de Asiria, el más temido: muro de lanzas y estandartes
  { at: 6.8, cam: [1.0, 1.2, 0, 100], draw: (lt, t) => (<g>{sky(t)}<Ground y={1600} c="#0C0608" /><Soldiers y={1450} t={t} n={12} s={0.55} />{[200, 540, 880].map((x, k) => <g key={k}><path d={`M${x} 1300 L ${x} 760`} stroke="#3A2A22" strokeWidth={8} /><path d={`M${x} 760 l 120 30 l -120 50 Z`} fill={RED} transform={`skewY(${Math.sin(t * 4 + k) * 4})`} /></g>)}<Embers t={t} /></g>) },
  // 5 · rodea Jerusalén: anillo de fogatas alrededor de la ciudad
  { at: 9.9, cam: [1.25, 1.0, 0, 0], draw: (lt, t) => (<g>{sky(t)}<Walls y={1100} /><Camp y={1250} t={t} rows={6} /><Label txt="JERUSALÉN" y={760} on={io(lt, 0.2, 0.6)} /></g>) },
  // 6 · Senaquerib manda una carta: rey en su trono y mensajero corriendo
  { at: 11.2, cam: [1.0, 1.15, -60, 0], draw: (lt, t) => (<g>{sky(t, 60)}<Ground y={1550} /><path d="M120 1550 L 120 1050 Q 300 960 480 1050 L 480 1550 Z" fill={GOLD} opacity={0.85} /><path d="M150 1550 L 150 1080 Q 300 1000 450 1080 L 450 1550 Z" fill="#2A0A10" /><Fig x={300} y={1550} s={1.0} crown t={t} arms={0.5} rim={GOLD} /><g transform={`translate(${io(lt, 0, 2.2) * 400} 0)`}><Fig x={600} y={1550} s={0.75} t={t} walk={1} rim={GOLD} /><rect x={640} y={1300} width={60} height={30} fill="url(#parch)" /></g><Label txt="SENAQUERIB, REY DE ASIRIA" y={1680} on={io(lt, 0.3, 0.7)} /></g>) },
  // 7 · la amenaza escrita
  { at: 15.0, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={960} r={520} fill="url(#fglow)" opacity={0.35} /><Scroll txt={["«Ningún dios", "ha podido librar", "a su pueblo de mi mano»"]} ref_="2 REYES 19" on={io(lt, 0, 0.35)} /><Embers t={t} n={30} /></g>) },
  // 8 · Ezequías no prepara armas: espadas en el suelo
  { at: 18.1, cam: [1.0, 1.2, 0, 80], draw: (lt, t) => (<g>{sky(t, 60)}<Ground y={1550} />{[0, 1, 2].map((k) => <g key={k} transform={`rotate(${-70 + k * 20 + io(lt, 0, 0.6) * 10} ${380 + k * 160} 1540)`}><rect x={370 + k * 160} y={1200} width={18} height={340} fill="#B8B0A8" /><rect x={340 + k * 160} y={1500} width={78} height={14} fill={GOLD} /></g>)}<Fig x={820} y={1550} s={1.1} crown t={t} arms={0.1} rim={GOLD} face={-1} /></g>) },
  // 9 · sube al templo, extiende la carta delante de Dios, y ora
  { at: 20.2, cam: [1.0, 1.18, 0, 60], draw: (lt, t) => (<g>{sky(t, 80)}<rect x={440} y={0} width={200} height={1500} fill="url(#lglow)" opacity={0.3 + 0.3 * io(lt, 1, 2.5)} /><Temple y={1500} /><Ground y={1500} /><Fig x={540} y={1440} s={0.8} crown t={t} arms={io(lt, 0.8, 1.6)} rim="#FFF4D8" /><rect x={500} y={1100 - io(lt, 0.8, 1.6) * 60} width={80} height={50} fill="url(#parch)" opacity={io(lt, 0.8, 1.2)} /></g>) },
  // 10 · esa misma noche el ángel sale al campamento: columna de luz cae
  { at: 25.3, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => { const d = io(lt, 0, 1.2); return (<g>{sky(t)}<Camp y={1200} t={t} rows={7} /><rect x={540 - 120 * d} y={0} width={240 * d} height={1500 * d} fill="url(#lglow)" opacity={0.8} /><Wings x={540} y={-100 + d * 900} s={0.6} t={t} /></g>); } },
  // 11 · al amanecer, 185.000 cuerpos: campamento apagado y humo
  { at: 27.8, cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#dsky)" /><Camp y={1150} t={t} rows={7} fires={0} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${60 + i * 90} 1300 q ${Math.sin(t + i) * 30} -150 0 -${300 + (i % 3) * 80}`} stroke="#8A7A70" strokeWidth={10} fill="none" opacity={0.3} />)}<Big txt="185.000" y={760} on={io(lt, 0.6, 1)} size={190} c="#F4E6D0" /></g>) },
  // 12 · lo que casi nadie sabe: grabado en piedra
  { at: 33.3, cam: [1.3, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><Prism x={540} y={1050} s={1.1} t={t} on={io(lt, 0.2, 2.5)} /><Embers t={t} n={30} c={GOLD} /></g>) },
  // 13 · como un pájaro en una jaula
  { at: 38.5, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g>{sky(t)}<Walls y={1300} /><Cage x={540} y={900} s={1.4} t={t} /><Label txt="PRISMA DE SENAQUERIB · 691 a.C." y={1560} on={io(lt, 0.3, 0.7)} /></g>) },
  // 14 · nunca dice que tomó Jerusalén
  { at: 41.9, cam: [1.0, 1.15, 0, -40], draw: (lt, t) => (<g>{sky(t)}<circle cx={540} cy={900} r={600} fill="url(#lglow)" opacity={0.35} /><Walls y={1300} c="#3A2A20" /><Ground y={1300} /><path d={`M300 600 L ${300 + 480 * io(lt, 0.3, 0.8)} ${600 + 480 * io(lt, 0.3, 0.8)}`} stroke={RED} strokeWidth={22} strokeLinecap="round" /><path d={`M780 600 L ${780 - 480 * io(lt, 0.6, 1.1)} ${600 + 480 * io(lt, 0.6, 1.1)}`} stroke={RED} strokeWidth={22} strokeLinecap="round" /><Label txt="NUNCA LA TOMÓ" y={1500} on={io(lt, 0.8, 1.2)} /></g>) },
  // 15 · volvió a su tierra: el rey camina solo por el desierto
  { at: 44.2, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hsky)" /><circle cx={300} cy={1250} r={200} fill="#FFE0A0" opacity={0.8} /><path d="M-100 1350 Q 300 1260 600 1340 Q 900 1420 1180 1330 L 1180 1920 L -100 1920 Z" fill="#1A0E06" /><Fig x={200 + lt * 160} y={1400} s={0.9} crown t={t} walk={1} rim={GOLD} /></g>) },
  // 16 · mientras adoraba a su dios: ídolo y antorchas
  { at: 45.2, cam: [1.0, 1.2, 0, 60], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0204" /><Flames x0={120} x1={220} y={1300} h={140} t={t} n={4} /><Flames x0={860} x1={960} y={1300} h={140} t={t + 2} n={4} /><path d="M380 1500 L 380 900 Q 540 700 700 900 L 700 1500 Z" fill="url(#bronze)" /><path d="M420 880 L 360 760 M 660 880 L 720 760" stroke="#7A5A30" strokeWidth={30} strokeLinecap="round" /><Ground y={1500} /><g transform="rotate(-25 540 1500)"><Fig x={540} y={1560} s={0.8} crown t={t} arms={0.8} rim={GOLD} /></g></g>) },
  // 17 · sus propios hijos lo mataron: dos sombras con dagas, golpe rojo
  { at: 47.3, cam: [1.0, 1.25, 0, 40], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0204" /><circle cx={540} cy={1200} r={600} fill="url(#fglow)" opacity={0.7} /><Flames x0={60} x1={160} y={1500} h={160} t={t} n={4} /><Flames x0={920} x1={1020} y={1500} h={160} t={t + 1} n={4} /><Ground y={1500} /><Fig x={540} y={1500} s={0.9} crown t={t} rim={GOLD} /><g transform={`translate(${-60 + io(lt, 0.2, 0.7) * 60} 0)`}><Fig x={240} y={1500} s={1.1} t={t} arms={0.9} rim={RED} /></g><g transform={`translate(${60 - io(lt, 0.2, 0.7) * 60} 0)`}><Fig x={840} y={1500} s={1.1} t={t} arms={0.9} rim={RED} face={-1} /></g><rect width={1080} height={1920} fill={RED} opacity={0.5 * (io(lt, 0.7, 0.8) - io(lt, 0.8, 1.3))} /></g>) },
  // 18 · no tomó una espada: espada cae y se apaga
  { at: 49.4, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><g transform={`translate(0 ${io(lt, 0.3, 1.2) * 500}) rotate(${io(lt, 0.3, 1.2) * 30} 540 900)`} opacity={1 - io(lt, 1, 1.6)}><rect x={530} y={500} width={22} height={700} fill="#C8C0B8" /><rect x={480} y={1150} width={122} height={20} fill={GOLD} /><rect x={530} y={1170} width={22} height={120} fill="#3A2410" /></g><Fig x={540} y={1700} s={1.2} crown t={t} rim={GOLD} /></g>) },
  // 19 · tomó una carta y la puso delante de Dios: la carta brilla en el altar
  { at: 52.2, cam: [1.0, 1.2, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><rect x={420} y={0} width={240} height={1200} fill="url(#lglow)" opacity={0.3 + 0.5 * io(lt, 0.5, 2)} /><rect x={300} y={1200} width={480} height={300} fill="#24160F" stroke={GOLD} strokeWidth={4} /><rect x={420} y={1130} width={240} height={80} fill="url(#parch)" /><circle cx={540} cy={1170} r={200} fill="url(#lglow)" opacity={io(lt, 0.3, 1.5)} /></g>) },
  // 20 · y esa noche bajó: la luz desciende → empalma con el cuadro 0
  { at: 54.6, cam: [1.0, 1.12, 0, 60], draw: (lt, t) => angelCamp(lt, t, io(lt, 0, 0.8)) },
  // N · al rey Ezequías: el rey de Jerusalén recibe la carta
  { at: 13.9, cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g>{sky(t, 60)}<Walls y={1250} c="#3A2A20" /><Ground y={1250} /><Fig x={540} y={1650} s={1.3} crown t={t} arms={0.4} rim="#FFF4D8" /><rect x={600} y={1250} width={110} height={70} fill="url(#parch)" /><Label txt="EZEQUÍAS, REY DE JUDÁ" y={1780} on={io(lt, 0.2, 0.6)} /></g>) },
  // N · extiende la carta: la carta abierta bajo la luz
  { at: 21.4, cam: [1.3, 1.05, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><rect x={340} y={0} width={400} height={1920} fill="url(#lglow)" opacity={0.45} /><rect x={240} y={800 + (1 - io(lt, 0, 0.6)) * 80} width={600} height={420 * io(lt, 0, 0.6) + 20} fill="url(#parch)" />{Array.from({ length: 6 }, (_, k) => <rect key={k} x={300} y={860 + k * 55} width={480 - (k % 3) * 60} height={10} rx={5} fill="#6A4A2A" opacity={io(lt, 0.4, 0.8)} />)}<Embers t={t} n={25} c={GOLD} /></g>) },
  // N · esa misma noche: luna sobre el campamento dormido
  { at: 24.2, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g>{sky(t, 160)}<circle cx={300} cy={720} r={110} fill="#E8D8C0" /><circle cx={300} cy={720} r={260} fill="url(#lglow)" opacity={0.25} /><Camp y={1150} t={t} rows={7} /></g>) },
  // N · lo que casi nadie sabe: oscuridad y una tablilla que asoma
  { at: 31.3, cam: [1.0, 1.35, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#020103" /><circle cx={540} cy={960} r={200 + lt * 60} fill="url(#lglow)" opacity={0.3} /><Big txt="?" y={1050} on={io(lt, 0, 0.3)} size={260} c={RED} /><Embers t={t} n={30} c={GOLD} /></g>) },
  // N · Senaquerib presume: rey arrogante junto a su prisma
  { at: 35.8, cam: [1.0, 1.15, 60, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} /><Ground y={1600} /><Prism x={760} y={1250} s={0.95} t={t} on={1} /><Fig x={330} y={1600} s={1.2} crown t={t} arms={0.7 + 0.2 * Math.sin(t * 3)} rim={GOLD} /><Label txt="SENAQUERIB" y={1720} on={io(lt, 0.2, 0.6)} /></g>) },
];
const SAS = [...SA].sort((x, y) => x.at - y.at);
export const ZKAngel185: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKANG185_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><PDefs /></svg>
      <Stage scenes={SAS} t={t} />
      <Finish f={f} />
      <Cap t={Math.max(t, WA[0].s)} W={WA} keys={new Set(["angel", "noche", "185000", "ciento", "asiria", "jerusalen", "carta", "armas", "ora", "cuerpos", "piedra", "jaula", "nunca", "hijos", "espada", "bajo"])} />
      <Audio src={staticFile("zk18/angel.wav")} />
      <Audio src={staticFile("zk/songs/short2_ah.mp3")} trimBefore={150 * FPS} volume={(fr) => 0.26 * (1 - io(fr / FPS, T - 0.4, T))} />
    </AbsoluteFill>
  );
};

// ======================== VIDEO 2 · LAS PUERTAS DE PERLA ========================
const WP = words(dp, { "2000": "2.000", eso: "eso" }).map((w, i, A) => (w.w === "porque" && A[i + 1]?.w.startsWith("perlas") ? { ...w, w: "por qué" } : w.w.endsWith("...") ? { ...w, w: w.w.replace("...", "") } : w));
const FP = finder(WP);
export const ZKPER_TOTAL = Math.round((WP[WP.length - 1].e + 0.3) * FPS);
const heaven = (t: number) => (<g><rect width={1080} height={1920} fill="url(#hsky)" /><Stars t={t} n={50} h={500} /><Clouds y={1500} t={t} /></g>);
const gateHero = (lt: number, t: number) => (<g>{heaven(t)}<PearlGate x={540} y={1000} r={380} t={t} /><Clouds y={1380} t={t + 5} o={0.8} /><Fig x={540} y={1560} s={0.32} t={t} rim="#FFF4D8" /></g>);
const SP: Sc[] = [
  // 0 · Cada puerta del cielo es una sola perla (portada: perla gigante, figura diminuta)
  { at: 0, cam: [1.0, 1.1, 0, 40], draw: (lt, t) => gateHero(lt, t) },
  // 1 · No cubierta de perlas: puerta con perlitas, tachada
  { at: 2.6, cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g>{heaven(t)}<path d="M340 1500 L 340 900 Q 540 700 740 900 L 740 1500 Z" fill="#6A5040" />{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={360 + (i % 10) * 38} cy={900 + Math.floor(i / 10) * 95} r={14} fill="url(#pearl)" />)}<path d={`M260 800 L ${260 + 560 * io(lt, 0.2, 0.6)} ${800 + 760 * io(lt, 0.2, 0.6)}`} stroke={RED} strokeWidth={24} strokeLinecap="round" /></g>) },
  // 2 · Una perla entera: la perla gira y brilla
  { at: 4.0, cam: [1.0, 1.25, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><PearlGate x={540} y={960} r={300 + lt * 30} t={t * 3} open={0} /></g>) },
  // 3 · Apocalipsis 21
  { at: 5.2, cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={960} r={520} fill="url(#lglow)" opacity={0.3} /><Scroll txt={["APOCALIPSIS", "21"]} ref_="LA CIUDAD QUE BAJA DEL CIELO" on={io(lt, 0, 0.35)} /><Embers t={t} n={25} c={GOLD} /></g>) },
  // 4 · Juan ve una ciudad que baja del cielo
  { at: 6.5, cam: [1.0, 1.15, 0, -40], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} /><City x={540} y={700 + io(lt, 0, 2.5) * 250} s={0.75} t={t} /><path d="M-100 1700 L 300 1450 L 700 1700 Z" fill="#0A0406" /><Fig x={300} y={1460} s={0.55} t={t} arms={0.6} rim={GOLD} /></g>) },
  // 5 · con doce puertas: se encienden una a una
  { at: 8.4, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g>{heaven(t)}<rect x={-50} y={820} width={1180} height={600} fill="url(#gold)" />{Array.from({ length: 12 }, (_, i) => <g key={i} opacity={io(lt, i * 0.1, i * 0.1 + 0.2)}><PearlGate x={70 + (i % 6) * 188} y={950 + Math.floor(i / 6) * 300} r={78} t={t + i} /></g>)}<Label txt="12 PUERTAS · 12 PERLAS" y={1560} on={io(lt, 1.2, 1.6)} /></g>) },
  // 6 · un nombre escrito: las 12 tribus
  { at: 9.5, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => { const n = ["RUBÉN", "SIMEÓN", "LEVÍ", "JUDÁ", "DAN", "NEFTALÍ", "GAD", "ASER", "ISACAR", "ZABULÓN", "JOSÉ", "BENJAMÍN"]; return (<g>{heaven(t)}<PearlGate x={540} y={1100} r={340} t={t} />{n.map((s, i) => <text key={i} x={540 + Math.cos(-Math.PI * 1.1 + (i / 11) * Math.PI * 1.2) * 430} y={1100 + Math.sin(-Math.PI * 1.1 + (i / 11) * Math.PI * 1.2) * 430} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={32} fill="#FFF4D8" opacity={io(lt, i * 0.12, i * 0.12 + 0.3)}>{s}</text>)}</g>); } },
  // 7 · más de dos mil kilómetros por lado
  { at: 13.2, cam: [1.0, 1.2, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><Stars t={t} n={160} h={1920} /><path d="M-200 1900 Q 540 1500 1280 1900" fill="#0A1A2A" stroke="#4A8ACA" strokeWidth={6} /><City x={540} y={1250} s={0.4 + io(lt, 0, 2) * 0.5} t={t} /><Big txt="2.200 km" y={720} on={io(lt, 0.3, 0.7)} size={140} /></g>) },
  // 8 · calle de oro tan puro que parece cristal
  { at: 16.0, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hsky)" /><path d="M440 900 L 640 900 L 1180 1920 L -100 1920 Z" fill="url(#gold)" /><path d="M440 900 L 640 900 L 1180 1920 L -100 1920 Z" fill="#FFFFFF" opacity={0.15 + 0.1 * Math.sin(t * 3)} />{Array.from({ length: 6 }, (_, i) => { const p = ((lt * 0.5 + i / 6) % 1); return <path key={i} d={`M${540 - 100 - p * 640} ${900 + p * 1020} L ${540 + 100 + p * 640} ${900 + p * 1020}`} stroke="#FFF4D8" strokeWidth={2 + p * 6} opacity={0.5} />; })}<Fig x={540} y={1500} s={0.7} t={t} walk={1} rim="#FFF4D8" /><g transform="translate(0 3000) scale(1 -1) translate(0 0)" opacity={0.25}><Fig x={540} y={1500} s={0.7} t={t} walk={1} rim="#FFF4D8" /></g></g>) },
  // 9 · no tiene sol: el sol se apaga y la ciudad brilla sola
  { at: 19.4, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={800} cy={640} r={120} fill="#FFB040" opacity={1 - io(lt, 0.2, 1)} /><City x={540} y={1150} s={0.9} t={t} /><circle cx={540} cy={1100} r={300 + io(lt, 0.8, 2) * 500} fill="url(#lglow)" opacity={0.4 + io(lt, 0.8, 2) * 0.4} /></g>) },
  // 10 · lo que casi nadie sabe: ¿por qué perlas?
  { at: 22.2, cam: [1.3, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#020103" /><circle cx={540} cy={960} r={90 + Math.sin(t * 3) * 6} fill="url(#pearl)" /><circle cx={540} cy={960} r={260} fill="url(#lglow)" opacity={0.25} /><Big txt="?" y={700} on={io(lt, 0.5, 0.9)} size={160} c={RED} /></g>) },
  // 11 · la única joya que nace de una herida
  { at: 25.2, cam: [1.0, 1.2, 0, 40], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#04101A" />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={1800 - ((t * 60 + rnd(i + 3) * 1800) % 1800)} r={3 + rnd(i + 5) * 6} fill="#8AC0E8" opacity={0.3} />)}<Oyster x={540} y={1200} s={1.2} open={io(lt, 0, 1)} /><circle cx={540} cy={1170} r={46} fill="url(#pearl)" opacity={io(lt, 0.6, 1)} /><circle cx={540} cy={1170} r={180} fill="url(#lglow)" opacity={io(lt, 0.6, 1) * 0.5} /></g>) },
  // 12 · algo entra en la ostra y la lastima
  { at: 28.0, cam: [1.2, 1.4, 0, -120], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#04101A" /><Oyster x={540} y={1200} s={1.2} open={0.6 - io(lt, 0.8, 1.2) * 0.5} /><circle cx={540} cy={400 + io(lt, 0, 0.9) * 770} r={12} fill="#C8A870" /><circle cx={540} cy={1170} r={200} fill={RED} opacity={0.6 * (io(lt, 0.9, 1.1) - io(lt, 1.1, 1.8))} /></g>) },
  // 13 · capa por capa hasta volverla perla
  { at: 31.7, cam: [1.4, 1.0, 0, 0], draw: (lt, t) => { const k = Math.floor(io(lt, 0, 1.8) * 10); return (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={960} r={420} fill="url(#lglow)" opacity={0.2 + k * 0.03} />{Array.from({ length: k + 1 }, (_, i) => <circle key={i} cx={540} cy={960} r={300 - i * 28} fill={i === k ? "url(#pearl)" : "none"} stroke="#E8D8E0" strokeWidth={3} opacity={0.6} />)}<circle cx={540} cy={960} r={14} fill="#C8A870" /></g>); } },
  // 14 · esas puertas nunca se cierran
  { at: 34.4, cam: [1.0, 1.3, 0, 0], draw: (lt, t) => (<g>{heaven(t)}<PearlGate x={540} y={1000} r={420} t={t} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M540 1000 L ${540 + Math.cos(i * 0.63 + t * 0.2) * 1200} ${1000 + Math.sin(i * 0.63 + t * 0.2) * 1200}`} stroke="#FFF4D8" strokeWidth={10} opacity={0.12} />)}<Label txt="APOCALIPSIS 21:25" y={1600} on={io(lt, 0.4, 0.8)} /></g>) },
  // 15 · la entrada al cielo está hecha de una herida: grieta roja que se vuelve luz
  { at: 37.8, cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><PearlGate x={540} y={960} r={380} t={t} open={0} /><path d={`M540 ${620} L 520 760 L 560 860 L 525 980 L 555 1100 L 540 ${620 + 680 * io(lt, 0, 1)}`} stroke={io(lt, 1.2, 2) > 0.5 ? "#FFF4D8" : RED} strokeWidth={14} fill="none" /><circle cx={540} cy={960} r={500} fill="url(#lglow)" opacity={io(lt, 1.2, 2.2) * 0.7} /></g>) },
  // 16 · la herida de Jesús en la cruz
  { at: 40.3, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><Morning t={t} rise={io(lt, 0, 3)} /><path d="M-100 1700 Q 540 1420 1180 1700 L 1180 1920 L -100 1920 Z" fill="#0A0608" /><rect x={525} y={1050} width={30} height={460} fill="#0A0608" /><rect x={430} y={1140} width={220} height={26} fill="#0A0608" /><Label txt="LA HERIDA QUE ABRIÓ LA PUERTA" y={1800} on={io(lt, 0.6, 1)} /></g>) },
  // 17 · Por eso… → la perla vuelve (empalma con el cuadro 0)
  { at: 44.0, cam: [1.4, 1.0, 0, -40], draw: (lt, t) => gateHero(lt, t) },
];
export const ZKPerla: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKPER_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><PDefs /></svg>
      <Stage scenes={SP} t={t} />
      <Finish f={f} />
      {f > 1 ? <Cap t={t} W={WP} keys={new Set(["perla", "entera", "ciudad", "doce", "tribus", "oro", "cristal", "sol", "herida", "lastima", "nunca", "cierran", "cruz"])} /> : null}
      <Audio src={staticFile("zk18/perla.wav")} />
      <Audio src={staticFile("zk/songs/short1_ah.mp3")} volume={(fr) => 0.26 * (1 - io(fr / FPS, T - 0.4, T))} />
    </AbsoluteFill>
  );
};

export { PDefs, PearlGate, Clouds, City, Wings, Camp, Soldiers, Big, Label };
