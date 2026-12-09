import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS } from "../kit/Kit";
import { rnd } from "./ZK17";

// Demo 2 "después" (9 dic.): Lázaro a la puerta del rico, 100 % código. Composición de cine: contraste cálido/frío
// (luz cálida del banquete que sale por la puerta vs. noche azul con lluvia), luz motivada (la puerta es la fuente),
// suelo mojado con reflejos, 3 capas (Lázaro y perros adelante, puerta en medio, banquete desenfocado al fondo),
// siluetas con borde de luz, lluvia en dos profundidades, bruma, viñeta.

const Defs = () => (
  <defs>
    <linearGradient id="dNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#03050C" /><stop offset="60%" stopColor="#0C1626" /><stop offset="100%" stopColor="#0A0F1A" /></linearGradient>
    <linearGradient id="dWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#0E141E" /><stop offset="50%" stopColor="#1C2430" /><stop offset="100%" stopColor="#0A0E16" /></linearGradient>
    <radialGradient id="dWarm" cx="50%" cy="50%"><stop offset="0%" stopColor="#FFE8B0" /><stop offset="35%" stopColor="#F0A040" stopOpacity={0.85} /><stop offset="100%" stopColor="#C05A10" stopOpacity={0} /></radialGradient>
    <linearGradient id="dInside" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7A3A10" /><stop offset="55%" stopColor="#F2A040" /><stop offset="100%" stopColor="#FFD890" /></linearGradient>
    <linearGradient id="dGold" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#4A2A08" /><stop offset="50%" stopColor="#E8B04A" /><stop offset="100%" stopColor="#5A3A10" /></linearGradient>
    <linearGradient id="dSpill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFC870" stopOpacity={0.7} /><stop offset="100%" stopColor="#FFC870" stopOpacity={0} /></linearGradient>
    <linearGradient id="dRag" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#0C0A0A" /><stop offset="75%" stopColor="#2A2018" /><stop offset="100%" stopColor="#6A4A28" /></linearGradient>
    <filter id="dTex"><feTurbulence type="fractalNoise" baseFrequency="0.035 0.02" numOctaves={4} seed={7} /><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    <filter id="dB3"><feGaussianBlur stdDeviation={3} /></filter>
    <filter id="dB10"><feGaussianBlur stdDeviation={10} /></filter>
    <filter id="dB30"><feGaussianBlur stdDeviation={30} /></filter>
  </defs>
);
const Diner: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0 Q -70 -160 -40 -260 Q 0 -280 40 -260 Q 70 -160 60 0 Z" fill="#4A1A2A" /><circle cx={0} cy={-310} r={44} fill="#3A1420" /><path d="M40 -260 Q 70 -160 60 0" stroke="#FFE0A0" strokeWidth={6} fill="none" /></g>
);
const Dog: React.FC<{ x: number; y: number; s: number; face?: 1 | -1 }> = ({ x, y, s, face = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
    <path d="M-140 -60 Q -150 -120 -80 -130 L 70 -128 Q 110 -140 130 -180 L 175 -200 Q 200 -190 205 -165 L 190 -140 Q 160 -120 150 -90 L 140 -60 Z" fill="#07090D" />
    {[-120, -80, 90, 130].map((lx, i) => <path key={i} d={`M${lx} -70 L ${lx + (i % 2 ? 6 : -6)} 0`} stroke="#07090D" strokeWidth={16} strokeLinecap="round" />)}
    <path d="M70 -128 Q 110 -140 130 -180 L 175 -200" stroke="#FFC070" strokeWidth={4} fill="none" opacity={0.85} />
    <path d="M-140 -60 Q -190 -100 -200 -150" stroke="#07090D" strokeWidth={12} fill="none" strokeLinecap="round" />
  </g>
);
const Lazarus: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={20} cy={8} rx={230} ry={26} fill="#000" opacity={0.6} filter="url(#dB10)" />
    {/* sentado, encorvado, envuelto en un manto roto */}
    <path d="M-150 0 Q -170 -120 -120 -230 Q -70 -330 10 -340 Q 90 -335 120 -270 Q 150 -190 170 -80 Q 180 -30 200 0 Z" fill="url(#dRag)" />
    <path d="M120 -270 Q 150 -190 170 -80 Q 180 -30 200 0" stroke="#FFC37A" strokeWidth={7} fill="none" opacity={0.95} />
    <path d="M-60 -200 L -40 -60 M 20 -250 L 50 -90 M 90 -200 L 110 -110" stroke="#000" strokeWidth={4} opacity={0.4} />
    {/* capucha / cabeza inclinada hacia la puerta */}
    <path d="M-30 -330 Q -60 -430 30 -460 Q 120 -470 140 -390 Q 150 -340 110 -300 Q 40 -290 -30 -330 Z" fill="#100C0A" />
    <path d="M110 -455 Q 150 -410 138 -350" stroke="#FFD49A" strokeWidth={7} fill="none" />
    {/* mano extendida pidiendo */}
    <path d="M120 -200 Q 210 -230 270 -210" stroke="#1A120C" strokeWidth={28} strokeLinecap="round" fill="none" />
    <path d="M140 -220 Q 210 -244 272 -222" stroke="#FFC890" strokeWidth={4} fill="none" opacity={0.9} />
    <ellipse cx={282} cy={-212} rx={26} ry={16} fill="#1A120C" stroke="#FFC890" strokeWidth={3} />
  </g>
);

export const ZKCineDemo2: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#03050C" }}>
      <svg width={1080} height={1920}>
        <Defs />
        <rect width={1080} height={1920} fill="url(#dNight)" />
        {/* muro de piedra con textura */}
        <rect x={0} y={260} width={1080} height={1240} fill="url(#dWall)" />
        <rect x={0} y={260} width={1080} height={1240} fill="#000" filter="url(#dTex)" />
        {Array.from({ length: 9 }, (_, r) => <path key={r} d={`M0 ${330 + r * 130} L 1080 ${330 + r * 130}`} stroke="#05070C" strokeWidth={4} opacity={0.6} />)}
        {/* puerta abierta: fuente de luz cálida; el banquete adentro desenfocado */}
        <g>
          <rect x={560} y={520} width={380} height={980} fill="url(#dInside)" />
          <g filter="url(#dB10)" opacity={0.9}>
            <rect x={560} y={1220} width={380} height={40} fill="#5A2A10" />
            {[620, 720, 820, 900].map((x, i) => <Diner key={i} x={x} y={1240} s={0.55 + (i % 2) * 0.08} />)}
            {[640, 760, 880].map((x, i) => <g key={`c${i}`}><rect x={x - 6} y={1090} width={12} height={130} fill="#F4E8D0" /><circle cx={x} cy={1080} r={40} fill="url(#dWarm)" /></g>)}
          </g>
          <path d="M540 1500 L 540 520 Q 750 360 960 520 L 960 1500" fill="none" stroke="url(#dGold)" strokeWidth={36} />
          <rect x={940} y={520} width={60} height={980} fill="url(#dGold)" opacity={0.9} transform="skewY(-6) translate(0 100)" />
          <circle cx={750} cy={900} r={520} fill="url(#dWarm)" opacity={0.55} filter="url(#dB30)" />
        </g>
        {/* suelo mojado: haz de luz que sale por la puerta + reflejos */}
        <path d="M-50 1500 L 1130 1500 L 1130 1920 L -50 1920 Z" fill="#070A12" />
        <path d="M560 1500 L 960 1500 L 1180 1920 L 160 1920 Z" fill="url(#dSpill)" opacity={0.75} />
        <rect x={600} y={1520} width={300} height={360} fill="url(#dInside)" opacity={0.18} filter="url(#dB10)" />
        {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={rnd(i) * 1080} cy={1560 + rnd(i + 2) * 330} rx={30 + rnd(i + 3) * 70} ry={4} fill="#FFD090" opacity={0.15 + 0.15 * Math.sin(t * 3 + i)} />)}
        {/* primer plano: Lázaro pidiendo y los perros, en contraluz */}
        <Lazarus x={280} y={1640} s={1.1} />
        <Dog x={110} y={1720} s={0.75} />
        <Dog x={470} y={1760} s={0.68} face={-1} />
        {/* lluvia en dos profundidades */}
        {Array.from({ length: 120 }, (_, i) => { const z = rnd(i + 9), x = rnd(i) * 1200 - 60, y = (rnd(i + 5) * 2100 + t * (1300 + z * 900)) % 2200 - 140; const lit = x > 520 && x < 1000; return <path key={i} d={`M${x} ${y} l -10 ${40 + z * 50}`} stroke={lit ? "#FFD9A0" : "#8AA0C8"} strokeWidth={1 + z * 2} opacity={0.15 + z * 0.35} />; })}
        {Array.from({ length: 10 }, (_, i) => { const x = rnd(i + 70) * 1080, y = (rnd(i + 75) * 2100 + t * 2600) % 2200 - 140; return <path key={`n${i}`} d={`M${x} ${y} l -16 120`} stroke="#9AB0D8" strokeWidth={7} opacity={0.18} filter="url(#dB3)" />; })}
        {/* bruma fría arriba, viñeta */}
        <rect y={0} width={1080} height={500} fill="#4A6A9A" opacity={0.12} filter="url(#dB30)" />
        <radialGradient id="dVig" cx="58%" cy="55%" r="75%"><stop offset="50%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.75} /></radialGradient>
        <rect width={1080} height={1920} fill="url(#dVig)" />
      </svg>
    </AbsoluteFill>
  );
};
