import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
import { rnd } from "./ZK17";

loadFont({ family: "AntonT", url: staticFile("fonts/anton-latin-400-normal.woff2"), weight: "400" });

// Miniatura Jonás v2 (9 dic.). Regla del 1 segundo: una ballena enorme saliendo del mar con la boca abierta (diagonal
// abajo-derecha → arriba-izquierda) y un hombre cayendo dentro, a contraluz de la luna. 3 focos: hombre + boca + cielo.
// Texto: "3.500 KM" (la distancia que huyó; dato que no está en el título).
const Man: React.FC = () => (
  // hombre cayendo de espaldas, brazos arriba, manto volando hacia arriba
  <g>
    <path d="M-36 120 C -70 170 -60 230 -30 260 C 0 220 10 170 30 130 Z" fill="#06090C" stroke="#BCD6F2" strokeWidth={2} />
    <path d="M-38 -30 C -46 30 -40 90 -20 140 L 30 140 C 50 90 54 30 40 -30 Z" fill="#06090C" />
    <path d="M40 -30 C 54 30 50 90 30 140" stroke="#CFE2FA" strokeWidth={4} fill="none" />
    <circle cx={4} cy={-62} r={30} fill="#06090C" stroke="#CFE2FA" strokeWidth={3} />
    <path d="M-30 -20 C -80 -60 -110 -110 -120 -170" stroke="#06090C" strokeWidth={22} strokeLinecap="round" fill="none" />
    <path d="M36 -20 C 90 -50 120 -100 136 -160" stroke="#06090C" strokeWidth={22} strokeLinecap="round" fill="none" />
    <path d="M48 -26 C 98 -56 126 -104 142 -158" stroke="#CFE2FA" strokeWidth={3} fill="none" />
    <path d="M-14 136 C -30 200 -60 240 -90 270" stroke="#06090C" strokeWidth={24} strokeLinecap="round" fill="none" />
    <path d="M20 136 C 40 190 40 240 60 290" stroke="#06090C" strokeWidth={24} strokeLinecap="round" fill="none" />
  </g>
);

export const ThumbJonas: React.FC = () => (
  <AbsoluteFill style={{ background: "#020509" }}>
    <svg width={1080} height={1920}>
      <defs>
        <linearGradient id="tS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#020409" /><stop offset="50%" stopColor="#0C1E2C" /><stop offset="72%" stopColor="#24404E" /><stop offset="100%" stopColor="#03080C" /></linearGradient>
        <radialGradient id="tM"><stop offset="0%" stopColor="#F2F7FF" /><stop offset="100%" stopColor="#9DBAD8" /></radialGradient>
        <radialGradient id="tMh"><stop offset="0%" stopColor="#86AED4" stopOpacity={0.55} /><stop offset="100%" stopColor="#86AED4" stopOpacity={0} /></radialGradient>
        <linearGradient id="tSea" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1E3A48" /><stop offset="100%" stopColor="#020609" /></linearGradient>
        <linearGradient id="tWh" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#2A3A44" /><stop offset="55%" stopColor="#111A20" /><stop offset="100%" stopColor="#05080B" /></linearGradient>
        <radialGradient id="tIn" cx="35%" cy="40%" r="70%"><stop offset="0%" stopColor="#000000" /><stop offset="65%" stopColor="#120808" /><stop offset="100%" stopColor="#4A1E1C" /></radialGradient>
        <filter id="tCl"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.011" numOctaves={4} seed={8} /><feColorMatrix type="matrix" values="0 0 0 0 0.38  0 0 0 0 0.48  0 0 0 0 0.6  0 0 0 1.5 -0.6" /></filter>
        <filter id="tSk"><feTurbulence type="fractalNoise" baseFrequency="0.03 0.012" numOctaves={3} seed={2} /><feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.6  0 0 0 0 0.65  0 0 0 0.5 0" /><feComposite in2="SourceGraphic" operator="in" /></filter>
        <filter id="tb3"><feGaussianBlur stdDeviation={3} /></filter>
        <filter id="tb10"><feGaussianBlur stdDeviation={10} /></filter>
        <filter id="tb40"><feGaussianBlur stdDeviation={40} /></filter>
        <radialGradient id="tV" cx="45%" cy="48%" r="72%"><stop offset="52%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.85} /></radialGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#tS)" />
      <rect x={-100} y={-100} width={1300} height={1400} filter="url(#tCl)" opacity={0.7} />
      <circle cx={360} cy={560} r={460} fill="url(#tMh)" />
      <circle cx={360} cy={560} r={150} fill="url(#tM)" />
      {/* Nínive: brillo cálido diminuto en el horizonte izquierdo */}
      <g transform="translate(150 1235)" opacity={0.95}>
        <path d="M-70 0 L -70 -22 L -55 -22 L -55 -36 L -40 -36 L -40 -22 L -10 -22 L -10 -44 L 8 -44 L 8 -22 L 40 -22 L 40 -32 L 54 -32 L 54 -22 L 70 -22 L 70 0 Z" fill="#100906" />
        <ellipse cx={0} cy={-20} rx={110} ry={34} fill="#FF9A40" opacity={0.35} filter="url(#tb10)" />
        {[-50, -25, 0, 25, 50].map((x, i) => <rect key={i} x={x} y={-16} width={5} height={7} fill="#FFB466" />)}
      </g>
      {/* mar */}
      <path d="M0 1240 L 1080 1240 L 1080 1920 L 0 1920 Z" fill="url(#tSea)" />
      <path d="M0 1240 L 1080 1240" stroke="#A8C8E0" strokeWidth={2} opacity={0.5} />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-60 + rnd(i) * 900} ${1262 + i * 54} q 70 -${18 + rnd(i + 2) * 18} 140 0 t 140 0`} stroke="#8FB4D0" strokeWidth={2 + i * 0.4} fill="none" opacity={0.22 + i * 0.02} />)}
      {/* BALLENA saliendo en diagonal, boca abierta hacia arriba-izquierda */}
      <g transform="translate(700 1500) rotate(-32)">
        {/* mandíbula inferior con surcos */}
        <path d="M-560 40 C -420 120 -100 200 300 170 C 420 160 520 120 560 60 C 620 300 300 540 -100 500 C -400 460 -540 220 -560 40 Z" fill="url(#tWh)" />
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-470 + i * 40} ${80 + i * 10} C ${-200 + i * 30} ${170 + i * 14} ${200} ${200 + i * 12} ${520} ${120 + i * 14}`} stroke="#3C4E58" strokeWidth={3} fill="none" opacity={0.6} />)}
        {/* interior de la boca */}
        <path d="M-540 30 C -400 -60 -120 -170 220 -170 C 380 -170 500 -100 540 20 C 420 120 120 150 -150 130 C -330 110 -460 80 -540 30 Z" fill="url(#tIn)" />
        <path d="M-300 60 C -140 70 60 80 260 40 C 160 100 -60 110 -300 60 Z" fill="#6A2A2A" opacity={0.6} />
        {/* mandíbula superior */}
        <path d="M-580 -10 C -420 -140 -120 -280 240 -270 C 430 -260 560 -170 600 -40 C 680 -300 320 -560 -80 -500 C -380 -450 -560 -220 -580 -10 Z" fill="url(#tWh)" />
        <path d="M-80 -500 C 320 -560 680 -300 600 -40" stroke="#5A7488" strokeWidth={4} fill="none" opacity={0.6} />
        {/* barbas colgando */}
        {Array.from({ length: 34 }, (_, i) => { const x = -520 + i * 32; const y = -20 - Math.sin((i / 33) * Math.PI) * 230 + i * 1.5; return <path key={i} d={`M${x} ${y} l 3 ${42 + Math.sin((i / 33) * Math.PI) * 40}`} stroke="#4A463C" strokeWidth={9} strokeLinecap="round" />; })}
        {/* bordes con luz de luna */}
        <path d="M-580 -10 C -420 -140 -120 -280 240 -270 C 430 -260 560 -170 600 -40" stroke="#BCD6F2" strokeWidth={6} fill="none" />
        <path d="M-560 40 C -420 120 -100 200 300 170 C 420 160 520 120 560 60" stroke="#8FB0D0" strokeWidth={4} fill="none" opacity={0.7} />
        {/* ojo */}
        <circle cx={430} cy={-140} r={14} fill="#D8E8F2" />
        {/* cortinas de agua cayendo de las mandíbulas */}
        {Array.from({ length: 22 }, (_, i) => { const x = -540 + i * 50; return <path key={i} d={`M${x} ${-30 - Math.sin((i / 21) * Math.PI) * 200} l ${-6 + rnd(i) * 12} ${120 + rnd(i + 1) * 160}`} stroke="#DDEBF6" strokeWidth={2 + rnd(i + 2) * 5} opacity={0.35 + rnd(i + 3) * 0.35} strokeLinecap="round" />; })}
      </g>
      {/* espuma donde rompe el agua */}
      {Array.from({ length: 70 }, (_, i) => <circle key={i} cx={240 + rnd(i) * 840} cy={1520 + rnd(i + 3) * 300 - rnd(i) * 200} r={3 + rnd(i + 5) * 12} fill="#E2EEF8" opacity={0.25 + rnd(i + 7) * 0.45} filter={rnd(i + 9) > 0.65 ? "url(#tb3)" : undefined} />)}
      {/* JONÁS cayendo hacia la boca, en el tercio izquierdo, recortado contra la luna */}
      <g transform="translate(420 760) rotate(205) scale(1.25)"><Man /></g>
      {/* lluvia en dos profundidades */}
      {Array.from({ length: 140 }, (_, i) => { const z = rnd(i + 40); return <path key={i} d={`M${rnd(i) * 1100} ${rnd(i + 1) * 1900} l -14 ${50 + z * 60}`} stroke="#A8C4E0" strokeWidth={1 + z * 2.5} opacity={0.1 + z * 0.28} filter={z > 0.9 ? "url(#tb3)" : undefined} />; })}
      <rect width={1080} height={1920} fill="url(#tV)" />
      <text x={540} y={290} textAnchor="middle" fontFamily="AntonT" fontSize={230} fill="#FFFFFF" letterSpacing={4} style={{ filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.9))" }}>3.500 KM</text>
    </svg>
  </AbsoluteFill>
);
