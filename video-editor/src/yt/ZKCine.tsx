import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FPS } from "../kit/Kit";
import { rnd } from "./ZK17";

// Demo "después" (9 dic.): la misma escena del ladrón, 100 % código, aplicando la composición de la cinema skill:
// encuadre contrapicado con primer plano / plano medio / fondo, fondo iluminado (nunca negro), rayos volumétricos,
// bruma en capas, profundidad de campo (fondo desenfocado), textura en madera/roca/nubes, contraluz con borde de luz
// (sin cara dibujada: silueta con volumen), partículas en dos profundidades, sombra de contacto, viñeta y grano mínimo.

const Defs = () => (
  <defs>
    <linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0B0614" /><stop offset="35%" stopColor="#3A0E1C" /><stop offset="62%" stopColor="#B4381E" /><stop offset="80%" stopColor="#F2A050" /><stop offset="100%" stopColor="#5A1E14" /></linearGradient>
    <radialGradient id="cSun" cx="50%" cy="50%"><stop offset="0%" stopColor="#FFF4D6" /><stop offset="25%" stopColor="#FFC870" stopOpacity={0.9} /><stop offset="60%" stopColor="#FF7A30" stopOpacity={0.35} /><stop offset="100%" stopColor="#FF5A20" stopOpacity={0} /></radialGradient>
    <linearGradient id="cWood" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#1A0E08" /><stop offset="55%" stopColor="#4A2A16" /><stop offset="85%" stopColor="#A0602A" /><stop offset="100%" stopColor="#2A160A" /></linearGradient>
    <linearGradient id="cBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#120A08" /><stop offset="70%" stopColor="#2A1610" /><stop offset="100%" stopColor="#6A3A20" /></linearGradient>
    <linearGradient id="cRock" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A1E16" /><stop offset="100%" stopColor="#0A0505" /></linearGradient>
    <linearGradient id="cRay" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFE8B8" stopOpacity={0.55} /><stop offset="100%" stopColor="#FFE8B8" stopOpacity={0} /></linearGradient>
    <filter id="cTex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9 0.05" numOctaves={3} seed={4} /><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" /><feComposite in2="SourceGraphic" operator="in" /><feBlend in="SourceGraphic" mode="multiply" /></filter>
    <filter id="cCloud"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.012" numOctaves={5} seed={9} /><feColorMatrix type="matrix" values="0 0 0 0 0.08  0 0 0 0 0.02  0 0 0 0 0.04  0 0 0 1.6 -0.55" /></filter>
    <filter id="cRockTex"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves={4} seed={2} /><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.5 0" /><feComposite in2="SourceGraphic" operator="in" /></filter>
    <filter id="cB2"><feGaussianBlur stdDeviation={2.5} /></filter>
    <filter id="cB8"><feGaussianBlur stdDeviation={8} /></filter>
    <filter id="cB20"><feGaussianBlur stdDeviation={20} /></filter>
    <filter id="cB45"><feGaussianBlur stdDeviation={45} /></filter>
  </defs>
);

// silueta crucificada con volumen y borde de luz (luz detrás, arriba a la derecha)
const Crucified: React.FC<{ x: number; y: number; s: number; head?: number; far?: boolean }> = ({ x, y, s, head = 0, far }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-38} y={-1180} width={76} height={1240} fill="url(#cWood)" filter={far ? undefined : "url(#cTex)"} />
    <rect x={-470} y={-960} width={940} height={70} fill="url(#cWood)" filter={far ? undefined : "url(#cTex)"} />
    <path d="M-470 -960 L 470 -960" stroke="#FFB070" strokeWidth={4} opacity={0.7} />
    <path d="M38 -1180 L 38 60" stroke="#FFB070" strokeWidth={5} opacity={0.6} />
    {/* brazos */}
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 60} -870 C ${sd * 160} -900 ${sd * 300} -930 ${sd * 430} -925 L ${sd * 430} -895 C ${sd * 300} -890 ${sd * 160} -840 ${sd * 70} -800 Z`} fill="url(#cBody)" />)}
    {[-1, 1].map((sd) => <path key={`r${sd}`} d={`M${sd * 60} -872 C ${sd * 160} -902 ${sd * 300} -932 ${sd * 430} -927`} stroke="#FFC890" strokeWidth={4} fill="none" opacity={0.8} />)}
    {/* torso */}
    <path d="M-78 -880 C -110 -760 -96 -620 -70 -520 L -64 -430 L 64 -430 L 70 -520 C 96 -620 110 -760 78 -880 Q 0 -905 -78 -880 Z" fill="url(#cBody)" />
    <path d="M78 -880 C 110 -760 96 -620 70 -520 L 64 -430" stroke="#FFD0A0" strokeWidth={6} fill="none" opacity={0.9} />
    <path d="M-40 -760 Q 0 -740 40 -760 M -34 -690 Q 0 -676 34 -690" stroke="#000" strokeWidth={5} fill="none" opacity={0.35} />
    {/* tela */}
    <path d="M-72 -470 Q 0 -440 72 -470 L 82 -370 Q 30 -340 0 -350 Q -40 -330 -86 -372 Z" fill="#6A5A48" />
    <path d="M72 -470 L 82 -370" stroke="#FFE0B0" strokeWidth={5} opacity={0.8} />
    {/* piernas */}
    <path d="M-56 -370 C -60 -250 -40 -140 -14 -40 L 14 -40 C 30 -140 40 -250 56 -370 Z" fill="url(#cBody)" />
    <path d="M56 -370 C 40 -250 30 -140 14 -40" stroke="#FFC890" strokeWidth={5} fill="none" opacity={0.8} />
    {/* cabeza mirando arriba, pelo con volumen; sin rasgos dibujados (silueta) */}
    <g transform={`translate(0 -950) rotate(${-18 + head * 10})`}>
      <ellipse cx={0} cy={0} rx={62} ry={74} fill="#160C08" />
      <path d="M-66 10 Q -80 -70 -20 -88 Q 40 -100 70 -40 Q 84 0 70 40 Q 90 90 60 130 Q 20 100 30 60 Q -10 70 -40 110 Q -60 80 -66 10 Z" fill="#0E0806" />
      <path d="M50 -50 Q 76 0 52 56" stroke="#FFD8A8" strokeWidth={7} fill="none" opacity={0.95} />
      <path d="M-30 50 Q 0 96 34 52" fill="#0E0806" />
    </g>
    {!far ? <path d="M-60 -960 Q 0 -880 60 -960" stroke="#3A2A1A" strokeWidth={10} fill="none" /> : null}
  </g>
);

export const ZKCineDemo: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  return (
    <AbsoluteFill style={{ background: "#0B0614" }}>
      <svg width={1080} height={1920}>
        <Defs />
        {/* 1. cielo iluminado + sol detrás de las nubes */}
        <rect width={1080} height={1920} fill="url(#cSky)" />
        <circle cx={700} cy={1060} r={700} fill="url(#cSun)" />
        <rect width={1080} height={1920} filter="url(#cCloud)" opacity={0.9} />
        {/* 2. rayos volumétricos */}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${700 + (i - 1.5) * 40} 1060 L ${-200 + i * 260} -100 L ${-80 + i * 260} -100 Z`} fill="url(#cRay)" opacity={0.35 + 0.1 * Math.sin(t + i)} filter="url(#cB20)" style={{ mixBlendMode: "screen" }} />)}
        {/* 3. fondo: colina con 3 cruces, desenfocado (profundidad de campo) */}
        <g filter="url(#cB8)" opacity={0.9}>
          <path d="M-100 1380 Q 300 1180 700 1250 T 1180 1300 L 1180 1920 L -100 1920 Z" fill="#2A0E10" />
          <g transform="translate(0 0)"><Crucified x={640} y={1290} s={0.36} far /><Crucified x={860} y={1320} s={0.3} far /></g>
          <circle cx={640} cy={940} r={160} fill="url(#cSun)" opacity={0.8} />
        </g>
        {/* 4. bruma media */}
        <rect y={1050} width={1080} height={500} fill="#F0A060" opacity={0.18} filter="url(#cB45)" />
        {/* 5. primer plano: cruz del ladrón en contrapicado, grande, con contraluz */}
        <Crucified x={400} y={2020} s={1.12} head={0.2} />
        {/* roca de primer plano con textura y sombra de contacto */}
        <path d="M-100 1760 Q 200 1690 520 1740 Q 820 1790 1180 1720 L 1180 1920 L -100 1920 Z" fill="url(#cRock)" />
        <path d="M-100 1760 Q 200 1690 520 1740 Q 820 1790 1180 1720 L 1180 1920 L -100 1920 Z" fill="#000" filter="url(#cRockTex)" />
        <path d="M-100 1760 Q 200 1690 520 1740 Q 820 1790 1180 1720" stroke="#FF9A50" strokeWidth={3} opacity={0.6} fill="none" />
        {/* 6. partículas: lejos nítidas, cerca desenfocadas */}
        {Array.from({ length: 60 }, (_, i) => { const q = (t * 0.05 + rnd(i)) % 1; return <circle key={i} cx={rnd(i + 3) * 1080} cy={1900 - q * 1900} r={1.5 + rnd(i + 4) * 2.5} fill="#FFD9A0" opacity={0.75 * Math.sin(q * Math.PI)} />; })}
        {Array.from({ length: 9 }, (_, i) => { const q = (t * 0.12 + rnd(i + 40)) % 1; return <circle key={`n${i}`} cx={rnd(i + 43) * 1080} cy={1900 - q * 1900} r={10 + rnd(i + 44) * 12} fill="#FFB060" opacity={0.45 * Math.sin(q * Math.PI)} filter="url(#cB8)" />; })}
        {/* 7. viñeta */}
        <radialGradient id="cVig" cx="55%" cy="50%" r="75%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.7} /></radialGradient>
        <rect width={1080} height={1920} fill="url(#cVig)" />
      </svg>
    </AbsoluteFill>
  );
};
