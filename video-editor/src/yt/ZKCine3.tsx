import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { rnd } from "./ZK17";

// "Después" (9 dic.): mismos temas que los inicios simples, ahora con leyes de cine.
// 1) Abraham — contrapicado (poder/amenaza), luna fría a contraluz + fuego cálido desde abajo (teal & orange),
//    cuchillo en el tercio superior con destello, manos atadas de Isaac en primer plano desenfocadas.
// 2) Judas — plano detalle de la mano con las 30 monedas, vela como luz motivada, rostro de Judas desenfocado
//    al fondo mirando las monedas, antorchas de los soldados en la puerta (lo que viene).

const Grain: React.FC<{ id: string; o?: number }> = ({ id, o = 0.08 }) => {
  const f = useCurrentFrame();
  return (
    <>
      <filter id={id}><feTurbulence type="fractalNoise" baseFrequency={0.9} numOctaves={2} seed={f % 7} /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width={1080} height={1920} filter={`url(#${id})`} opacity={o} style={{ mixBlendMode: "overlay" }} />
    </>
  );
};

export const CineAbraham: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30;
  const flick = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3);
  return (
    <AbsoluteFill style={{ background: "#03060C" }}>
      <svg width={1080} height={1920}>
        <defs>
          <linearGradient id="aS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#02040A" /><stop offset="55%" stopColor="#0A1628" /><stop offset="85%" stopColor="#16283C" /><stop offset="100%" stopColor="#2A2420" /></linearGradient>
          <radialGradient id="aM"><stop offset="0%" stopColor="#F4F8FF" /><stop offset="70%" stopColor="#C8D8F0" /><stop offset="100%" stopColor="#8AA4CC" /></radialGradient>
          <radialGradient id="aMh"><stop offset="0%" stopColor="#9AB8E8" stopOpacity={0.5} /><stop offset="100%" stopColor="#9AB8E8" stopOpacity={0} /></radialGradient>
          <radialGradient id="aF" cx="50%" cy="100%" r="70%"><stop offset="0%" stopColor="#FFB060" stopOpacity={0.9} /><stop offset="40%" stopColor="#E0601A" stopOpacity={0.45} /><stop offset="100%" stopColor="#601A08" stopOpacity={0} /></radialGradient>
          <linearGradient id="aRobe" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#0C1018" /><stop offset="60%" stopColor="#06080C" /><stop offset="100%" stopColor="#120A08" /></linearGradient>
          <linearGradient id="aUnder" x1="0" y1="1" x2="0" y2="0"><stop offset="0%" stopColor="#FF8A3A" stopOpacity={0.55} /><stop offset="35%" stopColor="#FF8A3A" stopOpacity={0} /></linearGradient>
          <linearGradient id="aBlade" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="50%" stopColor="#B8C8E0" /><stop offset="100%" stopColor="#5A6A80" /></linearGradient>
          <filter id="aCl"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves={4} seed={3} /><feColorMatrix type="matrix" values="0 0 0 0 0.55  0 0 0 0 0.65  0 0 0 0 0.8  0 0 0 1.4 -0.55" /></filter>
          <filter id="b4"><feGaussianBlur stdDeviation={4} /></filter>
          <filter id="b14"><feGaussianBlur stdDeviation={14} /></filter>
          <filter id="b40"><feGaussianBlur stdDeviation={40} /></filter>
          <radialGradient id="aV" cx="55%" cy="45%" r="75%"><stop offset="50%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.8} /></radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#aS)" />
        {/* nubes con textura que pasan delante de la luna */}
        <g transform={`translate(${-60 + t * 12} 0)`}><rect x={-200} y={-200} width={1500} height={1400} filter="url(#aCl)" opacity={0.6} /></g>
        <circle cx={330} cy={560} r={420} fill="url(#aMh)" />
        <circle cx={330} cy={560} r={140} fill="url(#aM)" />
        <g transform={`translate(${-60 + t * 20} 40)`} opacity={0.55}><ellipse cx={330} cy={600} rx={260} ry={22} fill="#0A1626" filter="url(#b4)" /></g>
        {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 1) * 1100} r={0.8 + rnd(i + 2) * 1.6} fill="#DDE8FF" opacity={0.3 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />)}
        {/* monte lejano, bajo (cámara en contrapicado) */}
        <path d="M0 1560 Q 260 1480 520 1530 Q 760 1570 1080 1470 L 1080 1920 L 0 1920 Z" fill="#0C141C" />
        <path d="M0 1560 Q 260 1480 520 1530 Q 760 1570 1080 1470" stroke="#5A78A0" strokeWidth={2} fill="none" opacity={0.5} />
        {/* Abraham en contrapicado: torso enorme, brazo alzado hacia la luna con el cuchillo */}
        <g transform="translate(700 1920)">
          {/* cuerpo / manto con pliegues */}
          <path d="M-330 0 C -320 -300 -280 -620 -190 -860 C -150 -960 -80 -1010 0 -1020 C 90 -1010 160 -950 200 -850 C 280 -640 330 -320 360 0 Z" fill="url(#aRobe)" />
          <path d="M-330 0 C -320 -300 -280 -620 -190 -860 C -150 -960 -80 -1010 0 -1020 C 90 -1010 160 -950 200 -850 C 280 -640 330 -320 360 0 Z" fill="url(#aUnder)" opacity={flick} />
          {[-180, -60, 70, 190].map((x, i) => <path key={i} d={`M${x} 0 C ${x * 0.9} -300 ${x * 0.7} -600 ${x * 0.45} -880`} stroke="#000" strokeWidth={10} opacity={0.35} fill="none" />)}
          {/* borde de luz fría (luna, izquierda) y cálido (fuego, abajo) */}
          <path d="M-330 0 C -320 -300 -280 -620 -190 -860 C -150 -960 -80 -1010 0 -1020" stroke="#9EC4FF" strokeWidth={5} fill="none" opacity={0.85} />
          <path d="M360 0 C 340 -200 320 -380 290 -520" stroke="#FF9A50" strokeWidth={5} fill="none" opacity={0.7 * flick} />
          {/* cabeza de perfil mirando arriba a la izquierda: capucha, nariz, barba */}
          <path d="M150 -1050 C 170 -1150 120 -1250 20 -1270 C -60 -1280 -110 -1240 -130 -1190 L -150 -1160 L -128 -1150 L -140 -1120 L -120 -1110 C -130 -1080 -140 -1040 -160 -1000 C -150 -960 -100 -930 -40 -940 L 60 -950 C 110 -960 140 -1000 150 -1050 Z" fill="#05070B" />
          <path d="M20 -1270 C -60 -1280 -110 -1240 -130 -1190 L -150 -1160 L -128 -1150 L -140 -1120 L -120 -1110 C -130 -1080 -140 -1040 -160 -1000" stroke="#B4D2FF" strokeWidth={4} fill="none" />
          <path d="M150 -1050 C 175 -1160 120 -1290 0 -1300 C -80 -1300 -130 -1260 -150 -1200 C -110 -1250 -40 -1270 30 -1250 C 100 -1230 140 -1150 150 -1050 Z" fill="#080B12" />
          {/* brazo alzado */}
          <path d="M-150 -880 C -230 -1040 -300 -1180 -360 -1300" stroke="#06080C" strokeWidth={78} strokeLinecap="round" fill="none" />
          <path d="M-190 -870 C -260 -1020 -320 -1160 -380 -1280" stroke="#9EC4FF" strokeWidth={4} fill="none" opacity={0.8} />
          {/* puño y cuchillo */}
          <ellipse cx={-372} cy={-1322} rx={48} ry={40} fill="#06080C" stroke="#9EC4FF" strokeWidth={3} />
          <rect x={-386} y={-1400} width={26} height={70} rx={6} fill="#2A1A10" transform="rotate(-18 -372 -1322)" />
          <path d="M-392 -1400 L -372 -1660 L -352 -1400 Z" fill="url(#aBlade)" transform="rotate(-18 -372 -1322)" />
        </g>
        {/* destello en la hoja */}
        {(() => { const x = 700 - 372 - 60, y = 1920 - 1600; const s = 0.6 + 0.4 * Math.abs(Math.sin(t * 1.6)); return (
          <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.95}>
            <path d="M0 -90 L 6 -6 L 90 0 L 6 6 L 0 90 L -6 6 L -90 0 L -6 -6 Z" fill="#FFFFFF" />
            <circle r={30} fill="#FFFFFF" opacity={0.6} filter="url(#b14)" />
          </g>); })()}
        {/* fuego del altar fuera de cuadro, abajo */}
        <rect y={1300} width={1080} height={620} fill="url(#aF)" opacity={flick} />
        {/* humo */}
        {[0, 1, 2].map((i) => <ellipse key={i} cx={380 + i * 160 + Math.sin(t + i) * 40} cy={1500 - ((t * 60 + i * 200) % 600)} rx={140} ry={60} fill="#6A5A50" opacity={0.12} filter="url(#b40)" />)}
        {/* primer plano: manos atadas de Isaac, desenfocadas (bokeh), cálidas */}
        <g filter="url(#b14)" opacity={0.95}>
          <path d="M-40 1840 C 80 1760 200 1730 300 1740 C 360 1745 400 1770 420 1810 L 430 1920 L -40 1920 Z" fill="#1A0C06" />
          <path d="M80 1770 C 180 1740 280 1735 340 1750" stroke="#FFB070" strokeWidth={10} fill="none" />
          <path d="M150 1745 L 170 1830 M 200 1740 L 220 1830 M 250 1738 L 268 1828" stroke="#C89060" strokeWidth={12} />
        </g>
        {/* brasas en dos profundidades */}
        {Array.from({ length: 40 }, (_, i) => { const z = rnd(i + 9); const y = 1920 - ((t * (60 + z * 160) + rnd(i + 4) * 1400) % 1400); return <circle key={i} cx={rnd(i + 2) * 1080 + Math.sin(t * 2 + i) * 20} cy={y} r={1.5 + z * (z > 0.85 ? 10 : 3)} fill="#FFB060" opacity={z > 0.85 ? 0.35 : 0.8} filter={z > 0.85 ? "url(#b4)" : undefined} />; })}
        <rect width={1080} height={1920} fill="url(#aV)" />
        <Grain id="ga" />
      </svg>
    </AbsoluteFill>
  );
};

export const CineJudas: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30;
  const flick = 0.88 + 0.12 * Math.sin(t * 8) * Math.sin(t * 3.7);
  const Coin = ({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${s * 0.42})`}>
      <ellipse cx={0} cy={10} rx={62} ry={62} fill="#2A2A2E" />
      <circle r={62} fill="url(#jCoin)" />
      <circle r={50} fill="none" stroke="#5A5A62" strokeWidth={3} />
      <path d="M-14 -28 Q 14 -34 18 -6 Q 20 20 -6 28 Q -20 10 -14 -28 Z" fill="#8A8A92" opacity={0.7} />
      <path d="M-50 -30 A 62 62 0 0 1 30 -55" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.8} />
    </g>
  );
  const pile: [number, number, number][] = [];
  for (let i = 0; i < 30; i++) pile.push([600 + (rnd(i) - 0.5) * (280 - i * 6), 1480 - Math.floor(i / 5) * 20 - rnd(i + 3) * 8, (rnd(i + 7) - 0.5) * 30]);
  const fy = ((t * 0.9) % 1);
  return (
    <AbsoluteFill style={{ background: "#020504" }}>
      <svg width={1080} height={1920}>
        <defs>
          <linearGradient id="jBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#020605" /><stop offset="60%" stopColor="#0A1A18" /><stop offset="100%" stopColor="#040807" /></linearGradient>
          <radialGradient id="jCan"><stop offset="0%" stopColor="#FFE8B0" /><stop offset="25%" stopColor="#F0A040" stopOpacity={0.55} /><stop offset="100%" stopColor="#A04010" stopOpacity={0} /></radialGradient>
          <linearGradient id="jCoin" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFF4DA" /><stop offset="35%" stopColor="#C8C8CC" /><stop offset="70%" stopColor="#7A7A82" /><stop offset="100%" stopColor="#3A3A40" /></linearGradient>
          <linearGradient id="jSkin" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#E8A070" /><stop offset="35%" stopColor="#8A4A2A" /><stop offset="100%" stopColor="#1A0C08" /></linearGradient>
          <linearGradient id="jFace" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#D08A5A" /><stop offset="40%" stopColor="#5A2E1A" /><stop offset="100%" stopColor="#0A0604" /></linearGradient>
          <filter id="jb6"><feGaussianBlur stdDeviation={6} /></filter>
          <filter id="jb18"><feGaussianBlur stdDeviation={18} /></filter>
          <filter id="jb50"><feGaussianBlur stdDeviation={50} /></filter>
          <filter id="jWall"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.012" numOctaves={3} seed={11} /><feColorMatrix type="matrix" values="0 0 0 0 0.05  0 0 0 0 0.12  0 0 0 0 0.11  0 0 0 0.9 0" /></filter>
          <radialGradient id="jV" cx="45%" cy="55%" r="70%"><stop offset="45%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.85} /></radialGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#jBg)" />
        <rect width={1080} height={1920} filter="url(#jWall)" opacity={0.3} />
        {/* fondo lejano: arco de la puerta con antorchas de los soldados que vienen (desenfocado) */}
        <g filter="url(#jb18)">
          <path d="M700 1100 L 700 520 Q 860 380 1020 520 L 1020 1100 Z" fill="#0E2620" />
          {[760, 830, 900, 960].map((x, i) => <g key={i}><circle cx={x + Math.sin(t * 3 + i) * 4} cy={760 + (i % 2) * 40} r={26 * flick} fill="#FF9A40" /><path d={`M${x} 790 l -10 220 l 20 0 z`} fill="#050A08" /></g>)}
        </g>
        {/* rostro de Judas: silueta encapuchada en perfil, borde cálido de la vela en nariz/labios/barbilla */}
        <g filter="url(#jb6)">
          <path d="M560 260 C 400 240 260 320 220 460 L 205 520 L 170 560 L 200 580 L 190 620 L 210 640 C 200 680 210 720 240 740 C 270 770 260 820 230 880 L 620 980 C 680 800 700 520 640 360 C 620 300 600 270 560 260 Z" fill="#070504" />
          <path d="M220 460 L 205 520 L 170 560 L 200 580 L 190 620 L 210 640 C 200 680 210 720 240 740 C 270 770 260 820 230 880" stroke="#FFB070" strokeWidth={7} fill="none" opacity={0.95 * flick} />
          <path d="M590 250 C 400 200 230 290 200 470 C 260 360 360 320 470 330 C 560 340 620 400 650 470 C 660 360 640 290 590 250 Z" fill="#0C0806" />
          <circle cx={262} cy={520} r={6} fill="#FFD8A0" />
        </g>
        {/* vela (luz motivada) a la izquierda, tercio inferior */}
        <circle cx={160} cy={1180} r={520 * flick} fill="url(#jCan)" />
        <rect x={140} y={1200} width={40} height={180} rx={6} fill="#E8DCC0" />
        <path d={`M160 ${1196} C 140 1170 150 1140 160 ${1112 - 6 * Math.sin(t * 9)} C 170 1140 180 1170 160 1196 Z`} fill="#FFF0C0" />
        {/* polvo en el haz de la vela */}
        {Array.from({ length: 50 }, (_, i) => { const x = 160 + rnd(i) * 700, y = 700 + ((rnd(i + 1) * 900 + t * (10 + rnd(i + 2) * 20)) % 900); const d = Math.hypot(x - 160, y - 1180); return <circle key={i} cx={x + Math.sin(t + i) * 10} cy={y} r={1 + rnd(i + 3) * 2.5} fill="#FFE2B0" opacity={Math.max(0, 0.7 - d / 900)} />; })}
        {/* mesa */}
        <path d="M-40 1400 L 1120 1360 L 1120 1920 L -40 1920 Z" fill="#0A0605" />
        <path d="M-40 1400 L 1120 1360" stroke="#FFB070" strokeWidth={3} opacity={0.6} />
        {/* PLANO DETALLE: mano de Judas palma arriba, en silueta con borde cálido */}
        <g>
          <path d="M1120 1560 C 1000 1530 900 1510 820 1500 C 760 1494 720 1470 690 1440 C 650 1400 560 1380 470 1400 C 380 1420 330 1470 350 1520 C 370 1570 450 1590 540 1600 C 680 1616 820 1630 960 1660 C 1040 1676 1100 1690 1120 1690 Z" fill="#120A07" />
          <path d="M350 1520 C 330 1470 380 1420 470 1400 C 560 1380 650 1400 690 1440" stroke="#FFB070" strokeWidth={5} fill="none" opacity={0.9 * flick} />
          {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M${480 + i * 62} ${1404 - i * 2} C ${450 + i * 60} 1360 ${410 + i * 60} 1340 ${380 + i * 64} ${1350 + i * 6}`} stroke="#120A07" strokeWidth={40 - i * 3} strokeLinecap="round" fill="none" /><path d={`M${470 + i * 62} ${1388 - i * 2} C ${445 + i * 60} 1350 ${410 + i * 60} 1332 ${382 + i * 64} ${1334 + i * 6}`} stroke="#FFB070" strokeWidth={3} fill="none" opacity={0.7 * flick} /></g>)}
          <path d="M540 1600 C 680 1616 820 1630 960 1660" stroke="#FFB070" strokeWidth={3} opacity={0.35} fill="none" />
        </g>
        {pile.map(([x, y, r], i) => <Coin key={i} x={x} y={y} r={r} s={0.9} />)}
        {/* la moneda 30 cayendo, con estela */}
        <g opacity={fy < 0.85 ? 1 : 0}>
          <rect x={614} y={300 + fy * 1000 - 160} width={12} height={160} fill="#E8E8F0" opacity={0.25} filter="url(#jb6)" />
          <g transform={`translate(620 ${300 + fy * 1000}) scale(${Math.abs(Math.cos(t * 6))} 1)`}><circle r={46} fill="url(#jCoin)" /><circle r={36} fill="none" stroke="#5A5A62" strokeWidth={3} /></g>
        </g>
        <rect width={1080} height={1920} fill="url(#jV)" />
        <Grain id="gj" />
      </svg>
    </AbsoluteFill>
  );
};
