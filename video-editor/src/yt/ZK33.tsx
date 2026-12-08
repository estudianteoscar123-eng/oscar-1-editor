import React from "react";
import dv from "../../public/zk33/voz.json";
import { io, rnd } from "./ZK17";
import { Scroll } from "./ZK27";
import { makeZK, loadWords, finderExact, Shot } from "./ZKEngine";
import { WDefs, Sky, Hills, Rays, Hood, Glow, Appear, GoldWord, Cloud, pop } from "./ZKW";

// ZK · ¿RECONOCERÁS A TU FAMILIA EN EL CIELO? (8 dic.) — método de las referencias: 5 escenarios largos, cámara
// viajando, objetos que aparecen en cada palabra, personaje fijo encapuchado (el "tú"), fundidos.
// Validado: 3,8M ("¿nos olvidaremos de todo en el cielo?") + 5M / 7,5M (muertos y familia) en TikTok MX.

const W = loadWords(dv);
const T = finderExact(W);
const END = W[W.length - 1].e;

const Gate: React.FC<{ t: number; open: number; y?: number }> = ({ t, open, y = 1250 }) => (
  <g>
    <circle cx={540} cy={y - 380} r={560} fill="url(#wglow)" opacity={0.6 + 0.3 * open} />
    <path d={`M250 ${y} L 250 ${y - 600} Q 540 ${y - 900} 830 ${y - 600} L 830 ${y} Z`} fill="none" stroke="url(#wgold)" strokeWidth={34} />
    <path d={`M290 ${y} L 290 ${y - 590} Q 540 ${y - 850} 790 ${y - 590} L 790 ${y} Z`} fill="#FFF6E0" opacity={0.35 + 0.55 * open} />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(540 0) scale(${sd} 1) translate(${-250 * open} 0)`}>{Array.from({ length: 5 }, (_, i) => <rect key={i} x={10 + i * 50} y={y - 560 + Math.abs(i - 2) * 10} width={10} height={560} fill="url(#wgold)" opacity={1 - open * 0.7} />)}</g>)}
    <path d={`M150 ${y} L 930 ${y}`} stroke="#F2C27A" strokeWidth={10} />
  </g>
);
const Frames: React.FC<{ t: number; o: number; fade: number }> = ({ t, o, fade }) => (
  <g opacity={o}>{Array.from({ length: 6 }, (_, i) => { const x = 160 + (i % 3) * 380 + Math.sin(t * 0.8 + i) * 20, y = 520 + Math.floor(i / 3) * 420 + Math.cos(t * 0.7 + i) * 20; return <g key={i} transform={`translate(${x} ${y}) rotate(${-8 + rnd(i) * 16})`} opacity={1 - fade * (0.4 + rnd(i) * 0.6)}><rect x={-120} y={-150} width={240} height={300} fill="#F4ECDC" /><rect x={-100} y={-130} width={200} height={210} fill="#7A8AC0" /><circle cx={-30} cy={-40} r={34} fill="#2A3270" /><circle cx={40} cy={-30} r={26} fill="#2A3270" /><path d="M-90 80 Q -30 20 0 60 Q 40 10 90 80 Z" fill="#2A3270" /></g>; })}</g>
);
const Mount: React.FC<{ t: number }> = () => (
  <g><path d="M-100 1700 L 540 820 L 1180 1700 L 1180 1920 L -100 1920 Z" fill="url(#whill)" /><path d="M540 820 L 1180 1700" stroke="#9AB0FF" strokeWidth={5} opacity={0.6} /></g>
);
const Cradle: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-160 -120 Q 0 60 160 -120 L 140 -60 Q 0 90 -140 -60 Z" fill="#6A4A2A" stroke="#C8905A" strokeWidth={5} /><path d="M-130 30 L -170 90 M 130 30 L 170 90" stroke="#6A4A2A" strokeWidth={14} /><path d="M-150 -110 Q 0 0 150 -110" fill="#E8E0F0" opacity={0.6} /></g>
);
const Tomb: React.FC<{ t: number; open: number }> = ({ t, open }) => (
  <g>
    <path d="M200 1650 L 200 1050 Q 540 780 880 1050 L 880 1650 Z" fill="#2A2638" filter="url(#tex)" />
    <path d="M360 1650 L 360 1220 Q 540 1100 720 1220 L 720 1650 Z" fill="#FFF4D8" opacity={0.2 + 0.8 * open} />
    <circle cx={540} cy={1400} r={420} fill="url(#wglow)" opacity={open} />
    <circle cx={540 + open * 360} cy={1460} r={200} fill="#4A4458" stroke="#6A6478" strokeWidth={6} />
  </g>
);
const Bread: React.FC<{ t: number; brk: number }> = ({ t, brk }) => (
  <g transform="translate(540 1180)">
    <circle r={360} fill="url(#wglow)" opacity={0.3 + 0.5 * brk} />
    {[-1, 1].map((sd) => <g key={sd} transform={`translate(${sd * brk * 90} 0) rotate(${sd * brk * 12})`}><path d={`M0 -90 Q ${sd * 200} -100 ${sd * 210} 0 Q ${sd * 200} 90 0 90 Z`} fill="#C88A3A" stroke="#7A4E10" strokeWidth={5} /></g>)}
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 260} 260 Q ${sd * 200} 140 ${sd * (140 + brk * 60)} 40`} stroke="#E8B898" strokeWidth={44} strokeLinecap="round" fill="none" />)}
  </g>
);
const Waves: React.FC<{ t: number; o: number }> = ({ t, o }) => (
  <g opacity={o}>{Array.from({ length: 4 }, (_, k) => { const q = ((t * 0.6 + k / 4) % 1); return <path key={k} d={`M${540 - 80 - q * 260} ${900 - q * 60} Q 540 ${860 - q * 120} ${540 + 80 + q * 260} ${900 - q * 60}`} stroke="#FFE8B0" strokeWidth={8 * (1 - q)} fill="none" opacity={1 - q} />; })}</g>
);

const SH: Shot[] = [
  // 1 · INICIO: la cámara sube entre nubes cálidas hasta la puerta del cielo; en "mamá" una figura de luz la espera
  { at: 0, z: [1.45, 1.0], pan: [0, 0, 600, 0], draw: (lt, t, f) => {
    const fade = io(t, T("olvidar") - 0.2, T("aqui") + 0.4);
    return (<g><Sky t={t} v="g" clouds={0} /><Cloud x={-100} y={1500} s={1.3} t={t} warm /><Cloud x={700} y={1600} s={1.1} t={t} warm sp={4} /><Rays x={540} o={0.6} />
      <g opacity={1 - fade * 0.7}><Gate t={t} open={pop(t, T("mama") - 0.4, 0.8)} /><Glow x={540} y={1240} s={0.62} t={t} o={pop(t, T("mama") - 0.2, 0.6)} arms={pop(t, T("mama"), 0.8)} /></g>
      <Frames t={t} o={pop(t, T("olvidar") - 0.3, 0.5) * (1 - pop(t, T("biblia") - 0.3, 0.4))} fade={fade} />
      <GoldWord txt="3 PISTAS" y={760} p={pop(t, T("tres") - 0.1, 0.5)} size={150} />
      <Hood x={540} y={1800} s={0.85} t={t} look={0.6} face={-1} />
    </g>);
  } },
  // 2 · Pista 1: el monte; Pedro reconoce a Moisés y Elías sin que nadie se los presente
  { at: T("primera") - 0.4, z: [1.0, 1.15], pan: [0, 0, 0, -60], draw: (lt, t, f) => (<g><Sky t={t} /><Mount t={t} />
    <Glow x={540} y={1040} s={0.55} t={t} o={pop(t, T("jesus") - 0.3, 0.6)} halo />
    <Glow x={320} y={1130} s={0.42} t={t + 1} o={pop(t, T("hombres") - 0.3, 0.6)} /><Glow x={760} y={1130} s={0.42} t={t + 2} o={pop(t, T("hombres") - 0.3, 0.6)} />
    {[380, 540, 700].map((x, i) => <Hood key={i} x={x} y={1700} s={0.5} t={t + i} look={0.5} />)}
    <g opacity={pop(t, T("moises") - 0.1, 0.4)}><text x={320} y={1220} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fill="#FFE8B0">MOISÉS</text></g>
    <g opacity={pop(t, T("elias") - 0.1, 0.4)}><text x={760} y={1220} textAnchor="middle" fontFamily="Georgia, serif" fontSize={56} fill="#FFE8B0">ELÍAS</text></g>
    <GoldWord txt="SIGLOS ANTES" y={700} p={pop(t, T("siglos") - 0.1, 0.5)} size={110} />
  </g>) },
  // 3 · Pista 2: David pierde a su hijo, se levanta: «yo iré a él»
  { at: T("segunda") - 0.4, z: [1.0, 1.1], pan: [20, -20, 0, 0], draw: (lt, t, f) => {
    const up = io(t, T("levanta") - 0.2, T("come") + 0.3);
    return (<g><Sky t={t} clouds={0.5} /><rect x={-50} y={1450} width={1180} height={500} fill="#141030" /><path d="M-50 1450 L 1130 1450" stroke="#7A8AE0" strokeWidth={4} opacity={0.5} />
      <Cradle x={720} y={1420} s={1.0} />
      <g><Hood x={420} y={1600} s={0.9} t={t} kneel={1 - up} look={up * 0.4} c="#5A2A6A" rim="#E8C0FF" /><path d={`M380 ${1600 - 600 * (1 - 0.32 * (1 - up)) - 40} L 400 ${1600 - 600 * (1 - 0.32 * (1 - up)) - 90} L 420 ${1600 - 600 * (1 - 0.32 * (1 - up)) - 60} L 440 ${1600 - 600 * (1 - 0.32 * (1 - up)) - 90} L 460 ${1600 - 600 * (1 - 0.32 * (1 - up)) - 40} Z`} fill="url(#wgold)" /></g>
      <GoldWord txt="REY DAVID" y={700} p={pop(t, T("david") - 0.1, 0.5) * (1 - pop(t, T("dice") - 0.2, 0.3))} size={110} />
      <g opacity={pop(t, T("dice") - 0.1, 0.4)}><Scroll lines={["Yo voy a él,", "mas él no", "volverá a mí"]} ref_="2 SAMUEL 12:23" p={pop(t, T("dice") - 0.1, 0.6)} /></g>
      <Glow x={720} y={700} s={0.22} t={t} o={pop(t, T("verlo") - 0.3, 0.6)} />
    </g>);
  } },
  // 4 · Pista 3: Jesús resucitado seguía siendo él — heridas, voz, pan
  { at: T("tercera") - 0.4, z: [1.0, 1.12], draw: (lt, t, f) => (<g><Sky t={t} v="g" clouds={0.4} /><Tomb t={t} open={io(t, T("resucitado") - 0.3, T("desconocido"))} />
    <Glow x={540} y={1640} s={0.55} t={t} o={pop(t, T("resucitado") - 0.2, 0.6)} halo />
    <GoldWord txt="LA TERCERA" y={700} p={pop(t, T("tercera"), 0.5) * (1 - pop(t, T("resucitado"), 0.4))} size={110} />
  </g>) },
  { at: T("tomas") - 0.4, z: [1.1, 1.0], pan: [0, 0, 0, 0], draw: (lt, t, f) => {
    const hands = pop(t, T("tomas") - 0.2, 0.6) * (1 - pop(t, T("maria") - 0.3, 0.4));
    const voice = pop(t, T("maria") - 0.2, 0.5) * (1 - pop(t, T("emaus") - 0.3, 0.4));
    return (<g><Sky t={t} clouds={0.5} />
      <g opacity={hands}><circle cx={540} cy={1000} r={500} fill="url(#wglow)" opacity={0.6} />{[-1, 1].map((sd) => <g key={sd} transform={`translate(${540 + sd * 150} 1000)`}><path d="M-60 260 L -50 0 Q 0 -60 50 0 L 60 260 Z" fill="#FFE8D0" /><circle cx={0} cy={60} r={20} fill="#C8323A" /><circle cx={0} cy={60} r={50} fill="#FF6A5A" opacity={0.3} filter="url(#blur4)" /></g>)}<GoldWord txt="TOMÁS" y={700} p={hands} size={110} /></g>
      <g opacity={voice}><Glow x={700} y={1600} s={0.6} t={t} /><Hood x={340} y={1640} s={0.7} t={t} look={0.4} c="#5A3A6A" rim="#F0C8FF" /><g transform="translate(0 0)"><Waves t={t} o={1} /></g><GoldWord txt="MARÍA" y={700} p={voice} size={110} /></g>
      <g opacity={pop(t, T("emaus") - 0.2, 0.5)}><Bread t={t} brk={io(t, T("partir") - 0.3, T("pan") + 0.3)} /><GoldWord txt="EMAÚS" y={700} p={pop(t, T("emaus") - 0.2, 0.5) * (1 - pop(t, T("seguia") - 0.2, 0.3))} size={110} /><GoldWord txt="ERA ÉL" y={760} p={pop(t, T("seguia") - 0.1, 0.5)} size={170} /></g>
    </g>);
  } },
  // 5 · despertar y que la primera cara sea alguien que te esperaba → empalma con la puerta del inicio
  { at: T("como", 1) - 0.4, z: [1.0, 1.12], draw: (lt, t, f) => {
    const wake = io(t, T("despertar") - 0.2, T("largo") + 0.8);
    return (<g><Sky t={t} v="g" clouds={0.6} /><Rays x={540} o={wake} /><Gate t={t} open={1} />
      <Glow x={540} y={1250} s={0.65} t={t} o={pop(t, T("cara") - 0.3, 0.6)} arms={pop(t, T("esperando") - 0.3, 0.8)} />
      <Hood x={540} y={1800} s={0.85} t={t} look={0.6} face={-1} />
      <rect width={1080} height={1920} fill="#05030A" opacity={1 - wake} />
      <g opacity={1 - wake}><path d={`M0 ${960 - 400 * wake} Q 540 ${960 - 520 * wake} 1080 ${960 - 400 * wake}`} stroke="#FFE8B0" strokeWidth={4} fill="none" /></g>
    </g>);
  } },
  { at: T("asi", 1) - 0.3, z: [1.0, 1.18], draw: (lt, t, f) => {
    const hug = io(t, T("conocerlos") - 0.6, T("verdad") + 0.3);
    return (<g><Sky t={t} v="g" clouds={0.6} /><Rays x={540} o={0.8} /><Gate t={t} open={1} />
      <Glow x={600 - hug * 30} y={1300} s={0.62} t={t} arms={0.6 + 0.4 * hug} />
      <Hood x={420 + hug * 90} y={1680 - hug * 360} s={0.85 - hug * 0.25} t={t} look={0.5} walk={1 - hug} face={-1} />
      <GoldWord txt="DE VERDAD" y={700} p={pop(t, T("verdad") - 0.2, 0.5)} size={140} />
    </g>);
  } },
  { at: END + 0.2, z: [1.15, 1.05], draw: (lt, t, f) => (<g><Sky t={t} v="g" clouds={0} /><Cloud x={-100} y={1500} s={1.3} t={t} warm /><Cloud x={700} y={1600} s={1.1} t={t} warm sp={4} /><Rays x={540} o={0.6} /><Gate t={t} open={0} /><Hood x={540} y={1800} s={0.85} t={t} look={0.6} face={-1} /></g>) },
];
const V = makeZK({ SH, W, voice: "zk33/voz.wav", keys: ["cielo", "mama", "olvidar", "pistas", "bonita", "monte", "jesus", "hombres", "moises", "elias", "siglos", "david", "hijo", "levanta", "verlo", "tercera", "resucitado", "tomas", "heridas", "maria", "voz", "emaus", "pan", "despertar", "esperando", "amaste", "verdad"], songAt: 110, defs: <WDefs />, calm: true, songVol: 0.36 });
export const ZKReconocer = V.C;
export const ZK33_TOTAL = V.total;
