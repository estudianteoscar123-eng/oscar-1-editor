import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { rnd } from "./ZK17";

// Ejemplo antes/después (14 dic.): el cuarto jinete (Apocalipsis 6:8).
// cine=false → como lo hacíamos (plano, de frente, colores lisos). cine=true → contrapicado, contraluz,
// polvo, el Hades como sombra que lo sigue, paleta pálida (chlōros) contra negro.

const HORSE = "M240 -360 C 170 -430 60 -520 -20 -600 C -50 -660 -80 -740 -110 -800 C -130 -830 -170 -830 -190 -810 L -260 -748 C -278 -730 -268 -706 -246 -708 L -170 -722 C -140 -700 -120 -670 -116 -640 C -116 -600 -124 -570 -130 -550 C -110 -500 -80 -460 -40 -440 C 20 -410 90 -370 140 -320 C 170 -290 200 -260 250 -240 C 290 -260 290 -320 240 -360 Z M-170 -820 L -150 -866 L -140 -812 Z";
const LEGS = ["M230 -270 C 262 -200 270 -150 258 -120 C 246 -80 226 -40 212 0", "M170 -290 C 182 -220 196 -170 188 -136 C 176 -90 150 -40 132 0", "M-80 -472 C -120 -470 -160 -458 -184 -440 C -186 -410 -176 -384 -162 -360", "M-40 -452 C -76 -430 -110 -410 -130 -392 C -130 -362 -120 -336 -110 -312"];
const RIDER = "M100 -500 C 90 -580 70 -640 50 -680 C 40 -720 0 -742 -20 -716 C -36 -690 -30 -650 -15 -630 C -25 -580 -10 -530 10 -490 C 50 -480 80 -488 100 -500 Z";

export const CineJinete: React.FC<{ cine?: boolean }> = ({ cine = true }) => {
  const f = useCurrentFrame(), t = f / 30;
  if (!cine) {
    return (
      <AbsoluteFill style={{ background: "linear-gradient(#3A3A44, #6A6450)" }}>
        <svg width={1080} height={1920}>
          <rect y={1250} width={1080} height={670} fill="#4A4436" />
          <g transform="translate(560 1380) scale(1.0)">
            <path d={HORSE} fill="#B8BCA0" />
            {LEGS.map((d, i) => <path key={i} d={d} stroke="#B8BCA0" strokeWidth={34} strokeLinecap="round" fill="none" />)}
            <path d={RIDER} fill="#20202A" />
            <circle cx={-232} cy={-736} r={7} fill="#000" />
          </g>
        </svg>
        <Cap />
      </AbsoluteFill>
    );
  }
  const sway = Math.sin(t * 1.4) * 6;
  return (
    <AbsoluteFill style={{ background: "#050605" }}>
      <svg width={1080} height={1920}>
        <defs>
          <linearGradient id="jS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#050706" /><stop offset="50%" stopColor="#1A2018" /><stop offset="78%" stopColor="#6E7448" /><stop offset="86%" stopColor="#C8C27A" /><stop offset="100%" stopColor="#141408" /></linearGradient>
          <radialGradient id="jSun" cx="50%" cy="50%" r="50%"><stop offset="0%" stopColor="#FFF8D8" /><stop offset="20%" stopColor="#F0E8A0" stopOpacity={0.9} /><stop offset="60%" stopColor="#B8B060" stopOpacity={0.25} /><stop offset="100%" stopColor="#B8B060" stopOpacity={0} /></radialGradient>
          <filter id="jCl"><feTurbulence type="fractalNoise" baseFrequency="0.004 0.014" numOctaves={5} seed={21} /><feColorMatrix type="matrix" values="0 0 0 0 0.08  0 0 0 0 0.1  0 0 0 0 0.07  0 0 0 1.7 -0.6" /></filter>
          <filter id="jSmoke"><feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves={4} seed={9} /><feColorMatrix type="matrix" values="0 0 0 0 0.02  0 0 0 0 0.02  0 0 0 0 0.02  0 0 0 2.4 -0.9" /></filter>
          <filter id="jDust"><feTurbulence type="fractalNoise" baseFrequency="0.01 0.02" numOctaves={4} seed={3} /><feColorMatrix type="matrix" values="0 0 0 0 0.78  0 0 0 0 0.74  0 0 0 0 0.5  0 0 0 1.6 -0.7" /></filter>
          <linearGradient id="jHorse" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stopColor="#5C6450" /><stop offset="45%" stopColor="#262A22" /><stop offset="100%" stopColor="#0C0E0A" /></linearGradient>
          <clipPath id="jHc"><path d={HORSE} /></clipPath>
          <filter id="jb3"><feGaussianBlur stdDeviation={3} /></filter>
          <filter id="jb12"><feGaussianBlur stdDeviation={12} /></filter>
          <filter id="jb40"><feGaussianBlur stdDeviation={40} /></filter>
          <radialGradient id="jMg"><stop offset="0%" stopColor="#fff" /><stop offset="60%" stopColor="#fff" stopOpacity={0.7} /><stop offset="100%" stopColor="#fff" stopOpacity={0} /></radialGradient>
          <mask id="jMs"><rect width={1080} height={1920} fill="#000" /><ellipse cx={930} cy={1000} rx={380} ry={560} fill="url(#jMg)" /></mask>
          <linearGradient id="jMd" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#fff" stopOpacity={0} /><stop offset="40%" stopColor="#fff" /><stop offset="100%" stopColor="#fff" stopOpacity={0.4} /></linearGradient>
          <mask id="jMdm"><rect x={-400} y={1380} width={1900} height={420} fill="url(#jMd)" /></mask>
          <radialGradient id="jV" cx="60%" cy="58%" r="75%"><stop offset="45%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.88} /></radialGradient>
          <filter id="jGr"><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={f % 7} /><feColorMatrix type="saturate" values="0" /></filter>
        </defs>
        <rect width={1080} height={1920} fill="url(#jS)" />
        {/* sol pálido bajo, detrás del jinete: contraluz */}
        <circle cx={760} cy={1430} r={520} fill="url(#jSun)" />
        <circle cx={760} cy={1430} r={70} fill="#FFFBE6" />
        {/* rayos crepusculares */}
        {Array.from({ length: 9 }, (_, i) => { const a = -2.6 + i * 0.32; return <path key={i} d={`M760 1430 L ${760 + Math.cos(a) * 1600} ${1430 + Math.sin(a) * 1600} L ${760 + Math.cos(a + 0.08) * 1600} ${1430 + Math.sin(a + 0.08) * 1600} Z`} fill="#EDE6A8" opacity={0.06} filter="url(#jb12)" />; })}
        <g transform={`translate(${t * 6} 0)`}><rect x={-200} y={-100} width={1500} height={1250} filter="url(#jCl)" opacity={0.95} /></g>
        {/* el Hades le seguía: una sombra enorme que se alza detrás */}
        <g mask="url(#jMs)" opacity={0.95}><g transform={`translate(${-t * 4} 0)`}><rect x={450} y={350} width={900} height={1400} filter="url(#jSmoke)" /></g></g>
        {[0, 1].map((i) => <ellipse key={i} cx={900 + i * 60} cy={980 + i * 30} rx={8} ry={4} fill="#C8D060" opacity={0.5 + 0.3 * Math.sin(t * 2 + i)} filter="url(#jb3)" />)}
        {/* horizonte bajo (contrapicado) y tierra agrietada */}
        <path d="M0 1520 L 1080 1500 L 1080 1920 L 0 1920 Z" fill="#0E0F0A" />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${rnd(i) * 1080} ${1560 + rnd(i + 1) * 340} l ${40 + rnd(i + 2) * 80} ${-10 + rnd(i + 3) * 20} l ${30} ${20}`} stroke="#3A3A26" strokeWidth={2} fill="none" />)}
        {/* JINETE en el tercio derecho, encabritado, mirando al espacio vacío de la izquierda */}
        <g transform={`translate(660 ${1590 + sway}) scale(1.22) rotate(${-2 + Math.sin(t * 1.4) * 1.5})`}>
          {/* cola y capa al viento */}
          <path d={`M270 -330 C 330 -320 360 -250 ${380 + Math.sin(t * 3) * 14} -150 C 340 -220 300 -270 262 -300 Z`} fill="#0A0C08" />
          {LEGS.map((d, i) => <path key={i} d={d} stroke="#10120C" strokeWidth={30} strokeLinecap="round" fill="none" />)}
          {LEGS.map((d, i) => <path key={`r${i}`} d={d} stroke="#E8E2A0" strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.55} transform="translate(5 -3)" />)}
          <path d={HORSE} fill="url(#jHorse)" />
          <g clipPath="url(#jHc)">
            {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-200 + i * 50} -700 C ${-150 + i * 50} -560 ${-120 + i * 50} -420 ${-100 + i * 50} -300`} stroke="#000" strokeWidth={6} opacity={0.25} fill="none" />)}
          </g>
          <path d={HORSE} fill="none" stroke="#F0EAB0" strokeWidth={4} opacity={0.85} />
          <path d={HORSE} fill="none" stroke="#F0EAB0" strokeWidth={16} opacity={0.12} filter="url(#jb12)" />
          {/* crin al viento */}
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-110 + i * 20} ${-790 + i * 40} C ${-60 + i * 20} ${-800 + i * 40} ${-20 + i * 16 + Math.sin(t * 4 + i) * 10} ${-770 + i * 40} ${10 + i * 18} ${-750 + i * 40}`} stroke="#141610" strokeWidth={9} fill="none" />)}
          {/* ojo y vaho del caballo */}
          <circle cx={-196} cy={-776} r={6} fill="#D8E070" />
          {[0, 1, 2].map((i) => { const k = (t * 0.6 + i / 3) % 1; return <ellipse key={i} cx={-276 - k * 90} cy={-712 + k * 10} rx={20 + k * 50} ry={10 + k * 20} fill="#D8D8C0" opacity={0.3 * (1 - k)} filter="url(#jb12)" />; })}
          {/* jinete encapuchado */}
          <path d={RIDER} fill="#070806" />
          <path d={`M100 -500 C 170 -520 240 -570 ${310 + Math.sin(t * 3.2) * 16} -${640 + Math.sin(t * 2.7) * 12} C 260 -610 190 -585 70 -600 Z`} fill="#0A0B08" />
          <path d="M20 -600 C -20 -615 -60 -630 -96 -650" stroke="#070806" strokeWidth={18} strokeLinecap="round" />
          <path d="M-20 -716 C 0 -742 40 -720 50 -680 C 70 -640 90 -580 100 -500" stroke="#F0EAB0" strokeWidth={3} fill="none" opacity={0.85} />
          {/* rostro: vacío dentro de la capucha */}
          <ellipse cx={-14} cy={-690} rx={12} ry={18} fill="#000" />
        </g>
        {/* polvo levantado por los cascos */}
        <g mask="url(#jMdm)"><g transform={`translate(${-t * 30} 0)`}><rect x={-300} y={1380} width={1900} height={420} filter="url(#jDust)" opacity={0.55} /></g></g>
        {Array.from({ length: 70 }, (_, i) => { const z = rnd(i + 40); const x = (rnd(i + 3) * 1300 - ((t * (40 + z * 120)) % 1300)) ; return <circle key={i} cx={x < -50 ? x + 1300 : x} cy={1300 + rnd(i + 9) * 560 + Math.sin(t + i) * 10} r={1 + z * (z > 0.88 ? 9 : 2.5)} fill="#E8E0A8" opacity={z > 0.88 ? 0.25 : 0.6} filter={z > 0.88 ? "url(#jb3)" : undefined} />; })}
        {/* cuervos */}
        {Array.from({ length: 5 }, (_, i) => { const x = 200 + i * 90 + t * 20, y = 700 + rnd(i) * 200 + Math.sin(t * 3 + i) * 10; const w = Math.sin(t * 9 + i) * 10; return <path key={i} d={`M${x - 18} ${y - w} Q ${x - 6} ${y - 4} ${x} ${y} Q ${x + 6} ${y - 4} ${x + 18} ${y - w}`} stroke="#050505" strokeWidth={4} fill="none" />; })}
        {/* primer plano: piedras desenfocadas */}
        <g filter="url(#jb40)"><path d="M-80 1920 L -80 1760 C 60 1720 200 1750 300 1800 C 360 1840 380 1880 400 1920 Z" fill="#050504" /></g>
        <rect width={1080} height={1920} fill="url(#jV)" />
        <rect width={1080} height={1920} filter="url(#jGr)" opacity={0.1} style={{ mixBlendMode: "overlay" }} />
      </svg>
      <Cap />
    </AbsoluteFill>
  );
};

const Cap: React.FC = () => (
  <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center", fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 54, color: "#fff", textShadow: "0 3px 12px rgba(0,0,0,0.8)" }}>
    Y el que lo montaba se llamaba <span style={{ background: "#C8141A", padding: "0 10px", borderRadius: 8 }}>Muerte</span>
  </div>
);
