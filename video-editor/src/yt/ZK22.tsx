import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import dpe from "../../public/zk22/perro.json";
import dmo from "../../public/zk22/morir.json";
import { FPS, KFONT } from "../kit/Kit";
import { Stage, Cap, Finish, words, io, cl, rnd, Stars, Fig, Scroll, GOLD, RED, type Sc } from "./ZK17";
import { PDefs, Clouds, Big } from "./ZK18";
import { XDefs, LightPerson, Hooded, nightSky } from "./ZK20";

// ZK · curva plana (3 dic.): 20–25 s, respuesta en los últimos 2 s, final que empalma con el inicio, sin CTA hablado
// (pregunta para comentarios en pantalla a mitad). Estética: primer plano en portada, capas con parallax, luz de cine.

const merge = (W: ReturnType<typeof words>) => W.reduce((o, w) => { const p = o[o.length - 1]; if (p && /^\./.test(w.w)) { p.w += w.w; p.e = w.e; } else o.push({ ...w }); return o; }, [] as ReturnType<typeof words>);

// ---------- capas de estética ----------
const GDefs = () => (
  <defs>
    <linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#05030A" /><stop offset="50%" stopColor="#240810" /><stop offset="80%" stopColor="#7A1418" /><stop offset="100%" stopColor="#D8902E" /></linearGradient>
    <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A0A0C" /><stop offset="100%" stopColor="#050203" /></linearGradient>
    <radialGradient id="fur" cx="45%" cy="35%"><stop offset="0%" stopColor="#E8A858" /><stop offset="70%" stopColor="#B8702E" /><stop offset="100%" stopColor="#6A3A14" /></radialGradient>
    <radialGradient id="iris" cx="50%" cy="50%"><stop offset="0%" stopColor="#2A1A0A" /><stop offset="35%" stopColor="#6A4A24" /><stop offset="80%" stopColor="#3A2A14" /><stop offset="100%" stopColor="#1A1008" /></radialGradient>
    <radialGradient id="iris2" cx="50%" cy="50%"><stop offset="0%" stopColor="#0A1A2A" /><stop offset="40%" stopColor="#2A6A8A" /><stop offset="85%" stopColor="#1A3A5A" /><stop offset="100%" stopColor="#0A1420" /></radialGradient>
    <linearGradient id="ray" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFF4D8" stopOpacity={0.55} /><stop offset="100%" stopColor="#FFF4D8" stopOpacity={0} /></linearGradient>
  </defs>
);
// rayos de luz volumétricos desde arriba a la izquierda
const Rays: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => (
  <g opacity={o} style={{ mixBlendMode: "screen" }}>{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-200 + i * 140} -100 L ${-60 + i * 140 + Math.sin(t * 0.6 + i) * 20} -100 L ${700 + i * 160} 2000 L ${380 + i * 160} 2000 Z`} fill="url(#ray)" opacity={0.18 + 0.1 * Math.sin(t * 1.3 + i * 2)} />)}</g>
);
// polvo de luz en primer plano (se mueve más rápido = profundidad)
const Dust: React.FC<{ t: number; n?: number; c?: string }> = ({ t, n = 40, c = "#FFE8B0" }) => (
  <g>{Array.from({ length: n }, (_, i) => { const sp = 20 + rnd(i) * 60, x = (rnd(i + 1) * 1200 + t * sp * (rnd(i + 4) > 0.5 ? 1 : -1)) % 1200 - 60, y = (rnd(i + 2) * 1920 - t * sp * 0.6 + 1920) % 1920, r = 1.5 + rnd(i + 3) * (i % 7 === 0 ? 9 : 4); return <circle key={i} cx={x} cy={y} r={r} fill={c} opacity={(i % 7 === 0 ? 0.25 : 0.6) * (0.6 + 0.4 * Math.sin(t * 2 + i))} style={i % 7 === 0 ? { filter: "blur(3px)" } : undefined} />; })}</g>
);
// tarjeta de comentario en pantalla (sustituye al CTA hablado)
const Pill: React.FC<{ txt: string; on: number }> = ({ txt, on }) => (
  <g transform={`translate(540 1640) scale(${0.85 + 0.15 * io(on, 0, 0.4)})`} opacity={on > 0 ? Math.min(1, on * 3) * (on < 0.85 ? 1 : (1 - on) / 0.15) : 0}>
    <rect x={-400} y={-62} width={800} height={124} rx={62} fill="#FFFFFF" opacity={0.95} style={{ filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.5))" }} />
    <text x={0} y={16} textAnchor="middle" fontFamily={KFONT} fontWeight={800} fontSize={46} fill="#1A1A1A">{txt}</text>
  </g>
);

// ---------- personajes / objetos ----------
const DogFace: React.FC<{ t: number; s?: number; look?: number }> = ({ t, s = 1, look = 1 }) => {
  const blink = (t % 4.3) > 4.15 ? 0.15 : 1, tilt = Math.sin(t * 0.9) * 4;
  return (
    <g transform={`translate(540 1180) rotate(${tilt}) scale(${s})`}>
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 250} -330 Q ${sd * 470} -300 ${sd * 450} 40 Q ${sd * 430} 200 ${sd * 330} 160 Q ${sd * 300} -60 ${sd * 200} -240 Z`} fill="#8A4A1C" stroke="#FFD08A" strokeWidth={4} strokeOpacity={0.5} />)}
      <ellipse cx={0} cy={-60} rx={360} ry={420} fill="url(#fur)" />
      <path d="M-340 -260 Q 0 -520 340 -260" stroke="#FFE0A0" strokeWidth={10} fill="none" opacity={0.7} />
      <ellipse cx={0} cy={230} rx={230} ry={190} fill="#F0C890" />
      <path d="M-70 120 Q 0 60 70 120 Q 70 190 0 200 Q -70 190 -70 120 Z" fill="#1A1010" /><ellipse cx={-22} cy={118} rx={20} ry={10} fill="#FFFFFF" opacity={0.6} />
      <path d="M0 200 L 0 260 M -90 270 Q 0 330 90 270" stroke="#4A2A14" strokeWidth={8} fill="none" strokeLinecap="round" />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * 150} -90) scale(1 ${blink})`}>
          <ellipse rx={92} ry={98} fill="#1A0E06" />
          <circle cx={0} cy={-10 * look} r={78} fill="url(#iris)" />
          <circle cx={0} cy={-10 * look} r={36} fill="#050302" />
          <circle cx={-26} cy={-44 * look} r={22} fill="#FFFFFF" /><circle cx={24} cy={10} r={9} fill="#FFFFFF" opacity={0.8} />
          <path d="M-60 -40 Q 0 -70 60 -40" stroke="#FFE0A0" strokeWidth={4} fill="none" opacity={0.4} />
        </g>
      ))}
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 90} -210 Q ${sd * 150} -240 ${sd * 220} -205`} stroke="#6A3A14" strokeWidth={14} fill="none" strokeLinecap="round" />)}
    </g>
  );
};
const DogSit: React.FC<{ x: number; y: number; s: number; t: number; c?: string; rim?: string }> = ({ x, y, s, t, c = "#2A1A10", rim = "#FFD08A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={rim} strokeWidth={4} strokeOpacity={0.8}>
    <path d={`M60 -40 Q ${150 + Math.sin(t * 8) * 30} -90 ${170 + Math.sin(t * 8) * 40} -170`} fill="none" stroke={c} strokeWidth={24} strokeLinecap="round" />
    <path d="M-110 0 Q -130 -180 -60 -260 Q 0 -290 60 -260 Q 130 -180 110 0 Z" fill={c} />
    <circle cx={0} cy={-320} r={90} fill={c} />
    <path d="M-70 -370 Q -120 -330 -110 -250 Q -80 -280 -60 -330 Z M 70 -370 Q 120 -330 110 -250 Q 80 -280 60 -330 Z" fill={c} />
  </g>
);
const DogRun: React.FC<{ x: number; y: number; s: number; t: number; c?: string }> = ({ x, y, s, t, c = "#B8702E" }) => {
  const g = Math.sin(t * 14) * 26;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-150} rx={170} ry={70} fill={c} />
      <path d="M130 -180 Q 190 -260 240 -270 Q 300 -260 300 -220 Q 280 -190 230 -190 Q 200 -150 160 -130 Z" fill={c} /><path d="M220 -262 Q 200 -220 190 -200" stroke="#8A4A1C" strokeWidth={22} strokeLinecap="round" /><circle cx={292} cy={-232} r={10} fill="#1A1010" />
      {[[-110, g], [-70, -g], [90, -g], [130, g]].map(([lx, d], i) => <path key={i} d={`M${lx} -110 L ${lx + d} -10`} stroke={c} strokeWidth={26} strokeLinecap="round" />)}
      <path d={`M-160 -170 Q -240 ${-230 + g} -260 -260`} stroke={c} strokeWidth={20} fill="none" strokeLinecap="round" />
    </g>
  );
};
const Animal: React.FC<{ k: "wolf" | "lamb" | "lion" | "ox"; x: number; y: number; s: number; t: number; face?: 1 | -1 }> = ({ k, x, y, s, t, face = 1 }) => {
  const b = Math.sin(t * 2 + x) * 3;
  const col = k === "lamb" ? "#F4EEE4" : k === "wolf" ? "#6A6A74" : k === "lion" ? "#C8903E" : "#5A3A24";
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s * face} ${s})`} stroke="#FFE0A0" strokeWidth={4} strokeOpacity={0.7}>
      {k === "lamb" ? <g>{Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-100 + i * 34} cy={-150 + (i % 2) * 20} r={60} fill={col} />)}<ellipse cx={150} cy={-170} rx={50} ry={40} fill="#3A3030" /></g>
        : <g><ellipse cx={0} cy={-150} rx={k === "ox" ? 200 : 170} ry={k === "ox" ? 100 : 70} fill={col} />
          {k === "lion" ? <circle cx={170} cy={-210} r={90} fill="#8A4A1C" /> : null}
          <ellipse cx={180} cy={-200} rx={k === "ox" ? 70 : 60} ry={50} fill={col} />
          {k === "wolf" ? <path d="M160 -240 L 170 -290 L 195 -245 Z M 200 -240 L 215 -290 L 230 -240 Z" fill={col} /> : null}
          {k === "ox" ? <path d="M140 -240 Q 110 -300 150 -310 M 220 -240 Q 250 -300 210 -310" stroke="#E8E0D0" strokeWidth={14} fill="none" /> : null}
          <path d="M235 -200 L 260 -190" stroke="#1A1A1A" strokeWidth={8} /></g>}
      {[-110, -60, 80, 130].map((lx, i) => <path key={i} d={`M${lx} -100 L ${lx} -10`} stroke={k === "lamb" ? "#3A3030" : col} strokeWidth={22} strokeLinecap="round" />)}
    </g>
  );
};
const Eye: React.FC<{ open: number; t: number; door?: number }> = ({ open, t, door = 1 }) => {
  const o = 0.05 + 0.95 * open;
  return (
    <g transform="translate(540 1050) scale(1.15)">
      <rect x={-900} y={-1300} width={1800} height={2600} fill="#3A1410" />
      <rect x={-900} y={-1300} width={1800} height={2600} fill="url(#rglow)" opacity={0.6} />
      <path d={`M-430 0 Q 0 ${-300 * o} 430 0 Q 0 ${300 * o} -430 0 Z`} fill="#F4EEE8" />
      <g style={{ clipPath: "none" }}>
        <clipPath id="eyeclip"><path d={`M-430 0 Q 0 ${-300 * o} 430 0 Q 0 ${300 * o} -430 0 Z`} /></clipPath>
        <g clipPath="url(#eyeclip)">
          <circle r={190} fill="url(#iris2)" />
          <circle r={86 - open * 20} fill="#050505" />
          <g opacity={door}><path d="M-34 60 L -34 -20 Q 0 -60 34 -20 L 34 60 Z" fill="#FFF4D8" /><circle cx={0} cy={10} r={90} fill="url(#lglow)" opacity={0.7} /></g>
          <circle cx={-70} cy={-70} r={34} fill="#FFFFFF" opacity={0.9} />
        </g>
      </g>
      <path d={`M-430 0 Q 0 ${-300 * o} 430 0`} stroke="#3A1A10" strokeWidth={14} fill="none" />
      {Array.from({ length: 11 }, (_, i) => { const u = -1 + i / 5; const px = u * 400, py = -300 * o * (1 - u * u) * 0.98; return <path key={i} d={`M${px} ${py} l ${u * 30} -60`} stroke="#1A0A08" strokeWidth={8} strokeLinecap="round" />; })}
      <path d={`M-460 -40 Q 0 ${-420 * o - 40} 460 -40`} stroke="#8A5040" strokeWidth={10} fill="none" opacity={0.6} />
    </g>
  );
};
const Crosses: React.FC<{ t: number; glow?: number }> = ({ t, glow = 0 }) => (
  <g>
    <path d="M-100 1500 Q 540 1150 1180 1500 L 1180 1920 L -100 1920 Z" fill="#0A0408" />
    {[[540, 1180, 1.25], [250, 1300, 0.95], [830, 1300, 0.95]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><rect x={-16} y={-480} width={32} height={500} fill="#0A0408" /><rect x={-150} y={-400} width={300} height={28} fill="#0A0408" />{i === 0 ? <circle cx={0} cy={-380} r={220} fill="url(#lglow)" opacity={0.25 + glow * 0.5} /> : null}</g>)}
    {glow > 0 ? <path d={`M540 0 L 830 1000`} stroke="#FFF4D8" strokeWidth={90 * glow} opacity={0.25} style={{ filter: "blur(14px)" }} /> : null}
  </g>
);
const Hourglass: React.FC<{ t: number; x: number; y: number; s: number }> = ({ t, x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-180} y={-330} width={360} height={30} rx={10} fill={GOLD} /><rect x={-180} y={300} width={360} height={30} rx={10} fill={GOLD} />
    <path d="M-150 -300 L 150 -300 L 20 0 L 150 300 L -150 300 L -20 0 Z" fill="rgba(200,220,255,0.15)" stroke="#E8E0D0" strokeWidth={6} />
    <path d={`M${-110 + (t % 3) * 20} -260 L ${110 - (t % 3) * 20} -260 L 10 -20 L -10 -20 Z`} fill="#E8C080" /><path d={`M-130 290 L 130 290 L 0 ${200 - (t % 3) * 30} Z`} fill="#E8C080" /><rect x={-3} y={-10} width={6} height={250} fill="#E8C080" opacity={0.8} />
  </g>
);
const Chairs: React.FC<{ o: number }> = ({ o }) => (
  <g opacity={o}>{Array.from({ length: 8 }, (_, i) => { const x = 140 + (i % 4) * 230, y = 1250 + Math.floor(i / 4) * 260; return <g key={i}><rect x={x - 60} y={y - 120} width={120} height={20} fill="#3A3A44" /><rect x={x - 60} y={y - 260} width={20} height={160} fill="#3A3A44" /><rect x={x - 60} y={y - 100} width={14} height={110} fill="#3A3A44" /><rect x={x + 46} y={y - 100} width={14} height={110} fill="#3A3A44" /></g>; })}</g>
);
const meadow = (t: number, cityO = 0) => (
  <g>
    <rect width={1080} height={1920} fill="url(#meadow)" />
    <circle cx={540} cy={1060} r={200} fill="#FFE0A0" opacity={0.75} /><circle cx={540} cy={1060} r={560} fill="url(#lglow)" opacity={0.55} />
    <g opacity={cityO}><Clouds y={900} t={t} c="#5A1A1E" o={0.6} /></g>
    <path d={`M-100 1220 Q ${300 + Math.sin(t * 0.3) * 20} 1150 600 1210 Q 900 1260 1180 1190 L 1180 1920 L -100 1920 Z`} fill="#3A0E10" opacity={0.9} />
    <path d="M-100 1330 Q 400 1260 1180 1340 L 1180 1920 L -100 1920 Z" fill="url(#grass)" />
    <Rays t={t} o={0.8} />
  </g>
);

// ======================== 1 · ¿TU PERRO VA A IR AL CIELO? ========================
const WP = merge(words(dpe, {}));
export const ZKPERRO_TOTAL = Math.round((WP[WP.length - 1].e + 0.45) * FPS);
const TP: number[] = [0, 1.28, 2.9, 5.38, 6.78, 9.94, 11.84, 13.52, 15.26, 17.6, 20.16];
const night2 = (t: number) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><Stars t={t} n={70} /></g>);
const SPr: Sc[] = [
  // 0 · ¿tu perro va a ir al cielo?: su cara en primer plano, mirando hacia la luz (portada)
  { at: 0, cam: [1.0, 1.08, 0, -30], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0406" /><circle cx={540} cy={1900} r={900} fill="url(#rglow)" opacity={0.7} /><circle cx={540} cy={200} r={650} fill="url(#lglow)" opacity={0.45 + 0.1 * Math.sin(t * 2)} /><Rays t={t} /><DogFace t={t} s={1.05} /><Dust t={t} /></g>) },
  // 1 · la respuesta te va a sorprender: de espaldas, sentado frente a una puerta de luz
  { at: 0, cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g>{night2(t)}<rect x={360} y={560} width={360} height={900} rx={24} fill="#FFF4D8" opacity={0.92} /><circle cx={540} cy={1000} r={560} fill="url(#lglow)" opacity={0.6} /><rect x={-100} y={1460} width={1300} height={500} fill="#0E0A14" /><DogSit x={540} y={1560} s={1.3} t={t} /><Dust t={t} /></g>) },
  // 2 · la Biblia no lo dice con esas palabras: páginas que pasan
  { at: 0, cam: [1.2, 1.05, 0, 0], draw: (lt, t) => (<g>{night2(t)}<circle cx={540} cy={1000} r={520} fill="url(#lglow)" opacity={0.3} /><path d="M120 780 L 540 840 L 960 780 L 960 1320 L 540 1380 L 120 1320 Z" fill="url(#parch)" />{[0, 1, 2].map((k) => { const p = cl((lt * 2.2 - k * 0.35) % 1.2); return <path key={k} d={`M540 840 Q ${540 + 420 * Math.cos(p * Math.PI)} ${800 - 60 * Math.sin(p * Math.PI)} ${540 + 420 * Math.cos(p * Math.PI)} 780 L ${540 + 420 * Math.cos(p * Math.PI)} 1320 Q ${540 + 420 * Math.cos(p * Math.PI)} ${1340} 540 1380 Z`} fill="#F0E0B8" stroke="#C8A870" strokeWidth={2} />; })}<path d="M540 840 L 540 1380" stroke="#8A6A3A" strokeWidth={6} /><Dust t={t} n={25} /></g>) },
  // 3 · pero Isaías vio algo
  { at: 0, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g>{night2(t)}<circle cx={540} cy={960} r={560} fill="url(#lglow)" opacity={0.35} /><Scroll txt={["«El lobo morará", "con el cordero»"]} ref_="ISAÍAS 11:6" on={io(lt, 0, 0.3)} /><Dust t={t} n={25} /></g>) },
  // 4 · el lobo vivirá con el cordero
  { at: 0, cam: [1.0, 1.12, 0, 60], draw: (lt, t) => (<g>{meadow(t)}<Animal k="wolf" x={300} y={1520} s={1.2} t={t} /><Animal k="lamb" x={780} y={1540} s={1.2} t={t} face={-1} /><Dust t={t} /></g>) },
  // 5 · el león comerá paja como el buey
  { at: 0, cam: [1.12, 1.0, 0, 0], draw: (lt, t) => (<g>{meadow(t)}<Animal k="lion" x={280} y={1540} s={1.15} t={t} /><Animal k="ox" x={790} y={1560} s={1.1} t={t} face={-1} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${470 + i * 14} 1560 l ${Math.sin(i) * 20} -70`} stroke="#E8C870" strokeWidth={5} />)}<Dust t={t} /></g>) },
  // 6 · animales, en el cielo: pradera de luz con muchos animales y aves (capas)
  { at: 0, cam: [1.15, 1.0, 0, -40], draw: (lt, t) => (<g>{meadow(t, 1)}{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${(i * 190 + t * 60) % 1200 - 60} ${520 + (i % 3) * 70} q 20 -20 40 0 q 20 -20 40 0`} stroke="#3A2A2A" strokeWidth={6} fill="none" />)}<Animal k="ox" x={150} y={1420} s={0.5} t={t} /><Animal k="lamb" x={400} y={1440} s={0.55} t={t} /><Animal k="lion" x={660} y={1430} s={0.5} t={t} face={-1} /><Animal k="wolf" x={900} y={1450} s={0.5} t={t} face={-1} /><DogRun x={300 + lt * 120} y={1720} s={0.8} t={t} /><Dust t={t} /></g>) },
  // 7 · Romanos: toda la creación espera ser libre (+ pregunta en pantalla)
  { at: 0, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g>{night2(t)}<circle cx={540} cy={960} r={560} fill="url(#lglow)" opacity={0.35} /><Scroll txt={["«La creación misma", "será libertada»"]} ref_="ROMANOS 8:21" on={io(lt, 0, 0.3)} /><Dust t={t} n={25} /></g>) },
  // 8 · toda: la Tierra con todas sus criaturas bañada de luz
  { at: 0, cam: [1.0, 1.2, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#05060E" /><Stars t={t} n={140} h={1920} /><circle cx={540} cy={1050} r={420} fill="url(#lglow)" opacity={0.8} /><circle cx={540} cy={1050} r={300} fill="#2A5A9A" /><path d="M420 900 q 80 -60 160 10 q 60 90 -30 130 q -110 30 -130 -140 Z M 600 1120 q 110 -10 120 80 q -60 110 -150 40 Z" fill="#3A8A4A" /><circle cx={540} cy={1050} r={300} fill="none" stroke="#FFF4D8" strokeWidth={10} opacity={0.7} /><Big txt="TODA" y={600} on={io(lt, 0, 0.3)} size={170} /><Dust t={t} n={30} /></g>) },
  // 9 · así que la Biblia no le cierra la puerta: la puerta de luz se abre
  { at: 0, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => { const op = io(lt, 0, 1.2); return (<g>{night2(t)}<circle cx={540} cy={1000} r={700} fill="url(#lglow)" opacity={0.3 + op * 0.6} /><rect x={540 - 180 - op * 40} y={540} width={360 + op * 80} height={940} fill="#FFF4D8" opacity={0.5 + op * 0.5} /><g transform={`translate(${-op * 200} 0)`}><rect x={360} y={540} width={180} height={940} fill="#3A2A1A" stroke={GOLD} strokeWidth={6} /></g><g transform={`translate(${op * 200} 0)`}><rect x={540} y={540} width={180} height={940} fill="#3A2A1A" stroke={GOLD} strokeWidth={6} /></g><Rays t={t} o={op} /><rect x={-100} y={1480} width={1300} height={500} fill="#0E0A14" /><Dust t={t} /></g>); } },
  // 10 · al que más te esperaba en casa: corre hacia la luz → empalma con su cara (cuadro 0)
  { at: 0, cam: [1.0, 1.25, 0, -60], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0406" /><circle cx={540} cy={1900} r={900} fill="url(#rglow)" opacity={0.7} /><circle cx={540} cy={900} r={700} fill="url(#lglow)" opacity={0.75} /><Rays t={t} /><DogRun x={-200 + io(lt, 0, 1.6) * 760} y={1500} s={1.3} t={t} /><Dust t={t} /></g>) },
];
const SPrS = () => SPr.map((s, i) => ({ ...s, at: TP[i] ?? s.at })).sort((a, b) => a.at - b.at);
const PP: [number, number] = [0, 0];
export const ZKPerro: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKPERRO_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><PDefs /><XDefs /><GDefs /></svg>
      <Stage scenes={SPrS()} t={t} />
      <Finish f={f} />
      <Cap t={Math.max(t, WP[0].s)} W={WP} keys={new Set(["perro", "cielo", "sorprender", "biblia", "isaias", "lobo", "cordero", "leon", "buey", "animales", "toda", "libre", "puerta", "casa"])} />
      <Audio src={staticFile("zk22/perro.wav")} />
      <Audio src={staticFile("zk/songs/short2_ah.mp3")} trimBefore={80 * FPS} volume={(fr) => 0.32 * (1 - io(fr / FPS, T - 0.4, T))} />
    </AbsoluteFill>
  );
};

// ======================== 2 · ¿QUÉ VES EN EL PRIMER SEGUNDO DESPUÉS DE MORIR? ========================
const WM = merge(words(dmo, {}));
export const ZKMORIR_TOTAL = Math.round((WM[WM.length - 1].e + 0.45) * FPS);
const TM: number[] = [0, 2.52, 5.04, 6.56, 8.8, 10.38, 12.82, 14.14, 15.3, 17.16, 17.9, 18.98, 21.68];
const SMo: Sc[] = [
  // 0 · ¿qué ves en el primer segundo después de morir?: un ojo que se abre y refleja una puerta de luz (portada)
  { at: 0, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><Eye open={0.35 + 0.65 * io(lt, 0.15, 1.2)} t={t} /><Dust t={t} n={30} /></g>) },
  // 1 · casi nadie conoce lo que dijo Jesús
  { at: 0, cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<Rays t={t} o={0.6} /><LightPerson x={540} y={1550} s={1.5} t={t} arms={0.25} /><Dust t={t} /></g>) },
  // 2 · un ladrón, clavado junto a él: las tres cruces bajo un cielo rojo
  { at: 0, cam: [1.0, 1.12, 0, 40], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Stars t={t} n={40} /><Crosses t={t} /><Dust t={t} c="#FFB080" /></g>) },
  // 3 · le pidió: acuérdate de mí (Lucas 23:42)
  { at: 0, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Crosses t={t} /><rect width={1080} height={1920} fill="#000" opacity={0.45} /><Scroll txt={["«Jesús, acuérdate de mí", "cuando vengas", "en tu reino»"]} ref_="LUCAS 23:42" on={io(lt, 0, 0.3)} /></g>) },
  // 4 · y Jesús no le dijo "algún día": reloj de arena tachado
  { at: 0, cam: [1.0, 1.12, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<Hourglass t={t} x={540} y={1050} s={1.2} /><g stroke={RED} strokeWidth={26} strokeLinecap="round"><path d={`M300 760 L ${300 + 480 * io(lt, 0.3, 0.7)} ${760 + 580 * io(lt, 0.3, 0.7)}`} /><path d={`M780 760 L ${780 - 480 * io(lt, 0.6, 1.0)} ${760 + 580 * io(lt, 0.6, 1.0)}`} /></g></g>) },
  // 5 · le dijo una palabra que lo cambia todo: una palabra oculta, brillando
  { at: 0, cam: [1.0, 1.2, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={1000} r={420} fill="url(#lglow)" opacity={0.5 + 0.15 * Math.sin(t * 5)} /><rect x={240} y={880} width={600} height={220} rx={30} fill="#FFF4D8" opacity={0.95} style={{ filter: "blur(12px)" }} /><Big txt="? ? ?" y={1040} on={1} size={140} c="#3A2A10" /><Dust t={t} /></g>) },
  // 6 · Pablo lo explicó así (2 Corintios 5:8) + pregunta en pantalla
  { at: 0, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<circle cx={540} cy={960} r={560} fill="url(#lglow)" opacity={0.3} /><Scroll txt={["«Ausentes del cuerpo,", "y presentes", "al Señor»"]} ref_="2 CORINTIOS 5:8" on={io(lt, 0, 0.3)} /><Dust t={t} n={25} /></g>) },
  // 7 · estar ausente del cuerpo: el alma de luz sale del cuerpo y sube
  { at: 0, cam: [1.0, 1.15, 0, -80], draw: (lt, t) => (<g>{nightSky(t)}<rect x={200} y={1500} width={680} height={60} rx={20} fill="#2A2A3A" /><g transform="translate(250 1480) rotate(-90)"><Fig x={0} y={0} s={0.8} t={0} fill="#3A4A8A" rim="#C8DCFF" /></g><g transform={`translate(0 ${-io(lt, 0.1, 1.4) * 520})`} opacity={io(lt, 0, 0.4)}><circle cx={540} cy={1380} r={200} fill="url(#lglow)" /><Fig x={540} y={1500} s={0.75} t={t} fill="#FFF4D8" rim="#FFFFFF" /></g><Rays t={t} o={0.5} /></g>) },
  // 8 · es estar presente con el Señor: llega ante Jesús, que abre los brazos
  { at: 0, cam: [1.12, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><rect width={1080} height={1920} fill="url(#hellsky)" opacity={0.5} /><circle cx={540} cy={900} r={700} fill="url(#lglow)" opacity={0.75} /><Rays t={t} /><LightPerson x={620} y={1500} s={1.2} t={t} arms={io(lt, 0, 0.6)} /><Fig x={300} y={1560} s={0.8} t={t} fill="#FFF4D8" rim="#FFFFFF" arms={io(lt, 0.4, 0.9) * 0.5} /><Dust t={t} /></g>) },
  // 9 · sin espera: el reloj se detiene
  { at: 0, cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<circle cx={540} cy={1000} r={320} fill="#E8E0D0" stroke={GOLD} strokeWidth={14} />{Array.from({ length: 12 }, (_, k) => <rect key={k} x={536} y={700} width={8} height={30} fill="#3A2A2A" transform={`rotate(${k * 30} 540 1000)`} />)}<path d={`M540 1000 L ${540 + Math.cos(-1.57 + Math.min(lt, 0.3) * 20) * 230} ${1000 + Math.sin(-1.57 + Math.min(lt, 0.3) * 20) * 230}`} stroke="#1A1A1A" strokeWidth={12} strokeLinecap="round" /><circle cx={540} cy={1000} r={18} fill={RED} /></g>) },
  // 10 · sin sala vacía: sala de espera vacía que se disuelve en luz
  { at: 0, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#14141C" /><Chairs o={1 - io(lt, 0.3, 1.2)} /><rect width={1080} height={1920} fill="url(#lglow)" opacity={io(lt, 0.3, 1.2)} /></g>) },
  // 11 · por eso, la palabra que Jesús le dijo a ese ladrón fue: la luz cae sobre el ladrón
  { at: 0, cam: [1.0, 1.2, 60, 60], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hellsky)" /><Crosses t={t} glow={io(lt, 0, 1.0)} /><Dust t={t} c="#FFE0A0" /></g>) },
  // 12 · hoy: la palabra en oro, destello → empalma con el ojo (cuadro 0)
  { at: 0, cam: [1.25, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={1000} r={300 + io(lt, 0, 0.6) * 500} fill="url(#lglow)" /><Big txt="HOY" y={1080} on={io(lt, 0, 0.2)} size={300} c="#FFF4D8" /><rect width={1080} height={1920} fill="#FFF4D8" opacity={0.5 * (1 - io(lt, 0, 0.35))} /><Dust t={t} /></g>) },
];
const SMoS = () => SMo.map((s, i) => ({ ...s, at: TM[i] ?? s.at })).sort((a, b) => a.at - b.at);
const PM: [number, number] = [0, 0];
export const ZKMorir: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKMORIR_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><PDefs /><XDefs /><GDefs /></svg>
      <Stage scenes={SMoS()} t={t} />
      <Finish f={f} />
      <Cap t={Math.max(t, WM[0].s)} W={WM} keys={new Set(["segundo", "morir", "jesus", "ladron", "acuerdate", "dia", "palabra", "cambia", "pablo", "ausente", "presente", "senor", "espera", "vacia", "hoy"])} />
      <Audio src={staticFile("zk22/morir.wav")} />
      <Audio src={staticFile("zk/songs/zk1_ah.mp3")} volume={(fr) => 0.32 * (1 - io(fr / FPS, T - 0.4, T))} />
    </AbsoluteFill>
  );
};
