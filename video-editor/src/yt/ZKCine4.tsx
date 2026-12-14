import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { rnd } from "./ZK17";

// "Después" del Leviatán (14 dic.), 100 % código: contrapicado sobre el mar en tormenta,
// escala humana (barca diminuta), relámpago como luz fría que recorta escamas mojadas,
// fuego y humo de su boca (Job 41) como luz cálida (teal & orange), espuma desenfocada en primer plano.

export const CineLeviatan: React.FC<{ cap?: boolean }> = ({ cap = true }) => {
  const f = useCurrentFrame(), t = f / 30;
  const flick = 0.8 + 0.2 * Math.sin(t * 11) * Math.sin(t * 4.7);
  const neck = "M140 1920 C 180 1600 260 1340 420 1120 C 520 980 600 860 640 720 C 670 610 700 540 760 500 L 860 470 C 900 520 880 600 840 660 C 790 760 760 880 720 1020 C 660 1240 600 1500 560 1920 Z";
  return (
    <AbsoluteFill style={{ background: "#02050A" }}>
      <svg width={1080} height={1920}>
        <defs>
          <linearGradient id="lS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#03070D" /><stop offset="45%" stopColor="#0B1A26" /><stop offset="70%" stopColor="#163040" /><stop offset="100%" stopColor="#081018" /></linearGradient>
          <filter id="lCl"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.012" numOctaves={5} seed={11} /><feColorMatrix type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.56  0 0 0 0 0.66  0 0 0 1.6 -0.62" /></filter>
          <filter id="lClD"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.018" numOctaves={4} seed={4} /><feColorMatrix type="matrix" values="0 0 0 0 0.02  0 0 0 0 0.04  0 0 0 0 0.06  0 0 0 1.8 -0.7" /></filter>
          <filter id="lSea"><feTurbulence type="fractalNoise" baseFrequency="0.003 0.03" numOctaves={4} seed={7} /><feColorMatrix type="matrix" values="0 0 0 0 0.25  0 0 0 0 0.42  0 0 0 0 0.5  0 0 0 1.5 -0.55" /></filter>
          <filter id="lScale" x="0" y="0" width="1" height="1">
            <feTurbulence type="turbulence" baseFrequency="0.045 0.07" numOctaves={2} seed={5} result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.75  0 0 0 0 0.85  0 0 0 2.2 -1.15" />
          </filter>
          <pattern id="lPat" width={46} height={34} patternUnits="userSpaceOnUse" patternTransform="rotate(-28)">
            <path d="M0 34 Q 23 -6 46 34" stroke="#7FB4C8" strokeWidth={2.2} fill="none" opacity={0.55} />
            <path d="M-23 17 Q 0 -23 23 17 M23 17 Q 46 -23 69 17" stroke="#7FB4C8" strokeWidth={1.6} fill="none" opacity={0.35} />
          </pattern>
          <linearGradient id="lBody" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#0E1C22" /><stop offset="45%" stopColor="#060B0E" /><stop offset="100%" stopColor="#1A0E08" /></linearGradient>
          <linearGradient id="lWarm" x1="1" y1="0" x2="0" y2="0.4"><stop offset="0%" stopColor="#FF7A28" stopOpacity={0.65} /><stop offset="14%" stopColor="#FF7A28" stopOpacity={0} /></linearGradient>
          <linearGradient id="lCyl" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#000" stopOpacity={0.1} /><stop offset="35%" stopColor="#000" stopOpacity={0.55} /><stop offset="75%" stopColor="#000" stopOpacity={0.8} /><stop offset="100%" stopColor="#000" stopOpacity={0.3} /></linearGradient>
          <radialGradient id="lFire" cx="0%" cy="50%" r="100%"><stop offset="0%" stopColor="#FFF2C0" /><stop offset="25%" stopColor="#FFB040" /><stop offset="60%" stopColor="#E04A10" stopOpacity={0.6} /><stop offset="100%" stopColor="#600A00" stopOpacity={0} /></radialGradient>
          <radialGradient id="lGlow"><stop offset="0%" stopColor="#FF8A30" stopOpacity={0.55} /><stop offset="100%" stopColor="#FF8A30" stopOpacity={0} /></radialGradient>
          <radialGradient id="lBolt"><stop offset="0%" stopColor="#CFE6FF" stopOpacity={0.55} /><stop offset="100%" stopColor="#CFE6FF" stopOpacity={0} /></radialGradient>
          <clipPath id="lNeck"><path d={neck} /></clipPath>
          <filter id="lb3"><feGaussianBlur stdDeviation={3} /></filter>
          <filter id="lb10"><feGaussianBlur stdDeviation={10} /></filter>
          <filter id="lb30"><feGaussianBlur stdDeviation={30} /></filter>
          <radialGradient id="lV" cx="55%" cy="42%" r="78%"><stop offset="48%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.85} /></radialGradient>
          <filter id="lGr"><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={f % 7} /><feColorMatrix type="saturate" values="0" /></filter>
        </defs>

        {/* cielo y nubes en capas */}
        <rect width={1080} height={1920} fill="url(#lS)" />
        <circle cx={260} cy={360} r={520} fill="url(#lBolt)" />
        <g transform={`translate(${-80 + t * 8} 0)`}><rect x={-200} y={-100} width={1500} height={1300} filter="url(#lCl)" opacity={0.75} /></g>
        <g transform={`translate(${-40 - t * 14} 60)`}><rect x={-200} y={-100} width={1500} height={1100} filter="url(#lClD)" opacity={0.9} /></g>
        {/* rayo lejano */}
        <path d="M300 0 L 268 180 L 300 190 L 236 420 L 270 428 L 200 700" stroke="#EAF4FF" strokeWidth={4} fill="none" filter="url(#lb3)" />
        <path d="M300 0 L 268 180 L 300 190 L 236 420 L 270 428 L 200 700" stroke="#FFFFFF" strokeWidth={1.5} fill="none" />
        {/* rayos de luz entre nubes */}
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M${120 + i * 70} 200 L ${-60 + i * 140} 1400 L ${40 + i * 150} 1400 Z`} fill="#BFD8F0" opacity={0.05} filter="url(#lb10)" />)}

        {/* horizonte y mar lejano */}
        <rect y={1180} width={1080} height={740} fill="#0A1820" />
        <g transform={`translate(${-t * 10} 0)`}><rect x={-200} y={1180} width={1500} height={740} filter="url(#lSea)" opacity={0.8} /></g>
        <path d="M0 1182 L 1080 1176" stroke="#8FB8D0" strokeWidth={2} opacity={0.4} />
        {/* barca diminuta: escala */}
        <g transform={`translate(905 ${1215 + Math.sin(t * 2) * 3}) rotate(${Math.sin(t * 1.7) * 5})`}>
          <path d="M-26 0 L 26 0 L 18 9 L -18 9 Z" fill="#05090C" />
          <path d="M0 0 L 0 -34" stroke="#05090C" strokeWidth={2.5} />
          <path d="M0 -32 L 16 -6 L 0 -6 Z" fill="#0B1418" />
          <circle cx={-12} cy={-6} r={2.5} fill="#FFB060" />
        </g>

        {/* LEVIATÁN — cuello saliendo del mar en contrapicado */}
        <g transform={`translate(-200 ${330 + Math.sin(t * 0.9) * 8})`}>
          <path d={neck} fill="url(#lBody)" />
          <g clipPath="url(#lNeck)">
            <rect width={1080} height={1920} fill="url(#lPat)" opacity={0.7} />
            <rect width={1080} height={1920} filter="url(#lScale)" opacity={0.35} style={{ mixBlendMode: "screen" }} />
            <rect x={0} y={0} width={1080} height={1920} fill="url(#lCyl)" transform="skewX(-14)" />
            <path d={neck} fill="url(#lWarm)" opacity={flick} />
            {/* agua que escurre */}
            {Array.from({ length: 14 }, (_, i) => { const x = 250 + rnd(i + 30) * 420; const y0 = 700 + rnd(i + 3) * 900; const dy = (t * 160 + rnd(i) * 400) % 300; return <path key={i} d={`M${x} ${y0 + dy} l ${-6} 60`} stroke="#CDE6F2" strokeWidth={2} opacity={0.45} />; })}
            {/* sombra del contrapicado */}
            <rect x={0} y={1500} width={1080} height={420} fill="#000" opacity={0.45} />
          </g>
          {/* espinas dorsales */}
          {[0, 1, 2, 3, 4, 5].map((i) => { const k = i / 5; const x = 300 + k * 420 - k * k * 60, y = 1500 - k * 900; return <path key={i} d={`M${x - 10} ${y} L ${x - 80 + k * 30} ${y - 90 + k * 20} L ${x + 30} ${y - 18} Z`} fill="#081014" stroke="#8EC6DA" strokeWidth={2.5} />; })}
          {/* borde frío del relámpago y borde cálido del fuego */}
          <path d="M140 1920 C 180 1600 260 1340 420 1120 C 520 980 600 860 640 720 C 670 610 700 540 760 500" stroke="#BFE2F4" strokeWidth={5} fill="none" opacity={0.9} />
          <path d="M140 1920 C 180 1600 260 1340 420 1120 C 520 980 600 860 640 720" stroke="#BFE2F4" strokeWidth={18} fill="none" opacity={0.12} filter="url(#lb10)" />
          <path d="M860 470 C 900 520 880 600 840 660 C 790 760 760 880 720 1020" stroke="#FF9A50" strokeWidth={4} fill="none" opacity={0.8 * flick} />
          {/* cabeza: mandíbula abierta hacia la derecha */}
          <path d="M700 520 C 720 430 800 380 900 380 C 980 382 1040 410 1080 440 L 1080 470 C 1000 470 940 480 900 500 C 960 520 1030 560 1080 600 L 1080 640 C 980 620 900 600 850 610 C 800 620 740 600 700 520 Z" fill="#070C10" />
          <path d="M700 520 C 720 430 800 380 900 380 C 980 382 1040 410 1080 440" stroke="#BFE2F4" strokeWidth={4} fill="none" />
          {/* dientes */}
          {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${915 + i * 24} ${474 + i * 1} l 7 22 l 7 -22 Z`} fill="#E8E2D0" />)}
          {Array.from({ length: 6 }, (_, i) => <path key={`b${i}`} d={`M${928 + i * 25} ${520 + i * 7} l 7 -20 l 7 20 Z`} fill="#D8D0BC" />)}
          {/* ojo */}
          <ellipse cx={840} cy={430} rx={16} ry={9} fill="#FFB020" />
          <ellipse cx={840} cy={430} rx={4} ry={8} fill="#2A0800" />
          <circle cx={840} cy={430} r={34} fill="url(#lGlow)" />
          {/* fuego y humo de la boca (Job 41:19-21) */}
          <path d={`M900 496 C 980 470 1060 460 ${1100 + Math.sin(t * 6) * 20} 470 C 1060 500 990 515 900 506 Z`} fill="url(#lFire)" opacity={flick} />
          <ellipse cx={1000} cy={490} rx={170} ry={90} fill="url(#lGlow)" opacity={flick} />
          {[0, 1, 2, 3].map((i) => { const k = (t * 0.35 + i / 4) % 1; return <ellipse key={i} cx={860 + k * 60} cy={360 - k * 340} rx={50 + k * 120} ry={30 + k * 60} fill="#3A3634" opacity={0.35 * (1 - k)} filter="url(#lb30)" />; })}
        </g>

        {/* oleaje alrededor del cuerpo */}
        {[0, 1, 2].map((i) => <ellipse key={i} cx={350 + i * 30} cy={1610 + i * 20} rx={360 - i * 40} ry={40} fill="#D8ECF4" opacity={0.12 + 0.05 * Math.sin(t * 3 + i)} filter="url(#lb10)" />)}
        {/* lluvia */}
        {Array.from({ length: 140 }, (_, i) => { const x = rnd(i + 50) * 1200 - 60; const y = ((t * 1400 + rnd(i + 7) * 1920) % 2000) - 80; return <path key={i} d={`M${x} ${y} l -10 40`} stroke="#B8D4E4" strokeWidth={1.4} opacity={0.35} />; })}
        {/* brasas cálidas que vuelan del fuego */}
        {Array.from({ length: 36 }, (_, i) => { const z = rnd(i + 20); const k = (t * (0.15 + z * 0.25) + rnd(i + 2)) % 1; return <circle key={i} cx={950 + rnd(i + 5) * 200 - k * 380} cy={480 - k * 520 + Math.sin(t * 3 + i) * 14} r={1.5 + z * (z > 0.85 ? 9 : 3)} fill="#FFB050" opacity={(z > 0.85 ? 0.35 : 0.85) * (1 - k)} filter={z > 0.85 ? "url(#lb3)" : undefined} />; })}
        {/* primer plano: espuma desenfocada (profundidad de campo) */}
        <g filter="url(#lb30)">
          <path d={`M-60 1920 L -60 ${1780 + Math.sin(t * 2) * 12} C 160 1700 360 1760 520 1800 C 700 1840 880 1760 1140 1740 L 1140 1920 Z`} fill="#0E2430" />
          <path d={`M-60 ${1780 + Math.sin(t * 2) * 12} C 160 1700 360 1760 520 1800 C 700 1840 880 1760 1140 1740`} stroke="#E2F2F8" strokeWidth={26} fill="none" opacity={0.35} />
        </g>
        <rect width={1080} height={1920} fill="url(#lV)" />
        <rect width={1080} height={1920} filter="url(#lGr)" opacity={0.09} style={{ mixBlendMode: "overlay" }} />
      </svg>
      {cap && (
        <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 54, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,0.8)" }}>
          ¿Qué criatura de la Biblia <span style={{ background: "#C8141A", padding: "0 10px", borderRadius: 8 }}>nadie</span>
        </div>
      )}
    </AbsoluteFill>
  );
};
