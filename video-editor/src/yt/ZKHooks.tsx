import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { rnd } from "./ZK17";

// 3 inicios de ejemplo (9 dic.) con la lógica de las referencias: acción ya en marcha en el cuadro 0 con el
// objeto del título, el objeto ACTÚA en su palabra, luz de cine (sol/luna a contraluz, bruma, borde de luz).
const ease = Easing.bezier(0.33, 0, 0.2, 1);
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const k = (f: number, a: number, b: number, v0 = 0, v1 = 1) => interpolate(f, [a, b], [v0, v1], { ...cl, easing: ease });

const Sub: React.FC<{ words: [string, number][] }> = ({ words }) => {
  const f = useCurrentFrame();
  const cur = words.filter(([, t]) => f >= t).length - 1;
  const start = Math.max(0, cur - 3);
  return (
    <div style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: 46, color: "#fff", textShadow: "0 2px 12px #000" }}>
      {words.slice(start, cur + 1).map(([w], i) => (
        <span key={i} style={{ padding: "2px 10px", margin: "0 3px", borderRadius: 8, background: start + i === cur ? "#D7262E" : "transparent", opacity: start + i === cur ? 1 : 0.75 }}>{w}</span>
      ))}
    </div>
  );
};
const Haze: React.FC<{ c: string; o?: number }> = ({ c, o = 0.25 }) => <rect y={900} width={1080} height={700} fill={c} opacity={o} filter="url(#hb40)" />;
const Common = () => (
  <>
    <filter id="hb40"><feGaussianBlur stdDeviation={40} /></filter>
    <filter id="hb8"><feGaussianBlur stdDeviation={8} /></filter>
    <filter id="hb3"><feGaussianBlur stdDeviation={3} /></filter>
    <radialGradient id="hvig" cx="50%" cy="50%" r="75%"><stop offset="55%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#000" stopOpacity={0.7} /></radialGradient>
  </>
);

// ── 1. Abraham: "¿Por qué Dios le pidió a Abraham matar a su propio hijo?" ──
export const HookAbraham: React.FC = () => {
  const f = useCurrentFrame();
  const raise = k(f, 0, 30, 0, 1);            // el cuchillo sube desde el cuadro 0
  const grab = k(f, 52, 60);                  // en "hijo" baja la mano de luz y le agarra la muñeca
  const cam = k(f, 0, 90, 1.0, 1.12);
  const ang = -165 + raise * 60 - grab * 6;
  return (
    <AbsoluteFill style={{ background: "#1A0A08" }}>
      <svg width={1080} height={1920}>
        <defs>
          <Common />
          <linearGradient id="aSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2A0E1E" /><stop offset="45%" stopColor="#B8402A" /><stop offset="70%" stopColor="#F2A050" /><stop offset="100%" stopColor="#4A1A10" /></linearGradient>
          <radialGradient id="aSun"><stop offset="0%" stopColor="#FFF4D0" /><stop offset="60%" stopColor="#FFD080" /><stop offset="100%" stopColor="#FF9040" stopOpacity={0} /></radialGradient>
          <radialGradient id="aHand"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="50%" stopColor="#FFE7A0" stopOpacity={0.8} /><stop offset="100%" stopColor="#FFC060" stopOpacity={0} /></radialGradient>
        </defs>
        <g transform={`translate(540 1100) scale(${cam}) translate(-540 -1100)`}>
          <rect width={1080} height={1920} fill="url(#aSky)" />
          <circle cx={560} cy={1060} r={330} fill="url(#aSun)" />
          <path d="M0 1300 Q 300 1180 560 1240 Q 820 1300 1080 1200 L 1080 1920 L 0 1920 Z" fill="#3A1410" opacity={0.7} filter="url(#hb3)" />
          {/* altar de piedras */}
          <path d="M150 1560 L 770 1560 L 740 1440 L 180 1440 Z" fill="#1C0C08" />
          <path d="M180 1440 L 740 1440" stroke="#FFB070" strokeWidth={5} />
          {/* Isaac atado sobre el altar */}
          <path d="M250 1440 Q 280 1380 390 1385 L 560 1395 Q 620 1400 640 1440 Z" fill="#120806" />
          <path d="M390 1385 L 560 1395 Q 620 1400 640 1440" stroke="#FFC890" strokeWidth={4} fill="none" />
          <circle cx={250} cy={1410} r={34} fill="#120806" />
          {/* Abraham de pie, cuchillo en alto */}
          <g transform="translate(900 1560)">
            <path d="M-90 0 Q -110 -220 -60 -380 Q 0 -430 60 -380 Q 100 -220 80 0 Z" fill="#100604" />
            <path d="M-60 -380 Q -110 -220 -90 0" stroke="#FFC890" strokeWidth={6} fill="none" />
            <circle cx={0} cy={-440} r={52} fill="#100604" />
            <path d="M-40 -480 Q -64 -450 -52 -410" stroke="#FFD49A" strokeWidth={5} fill="none" />
            <g transform={`translate(-40 -360) rotate(${ang})`}>
              <path d="M0 0 L 200 0" stroke="#100604" strokeWidth={30} strokeLinecap="round" />
              <path d="M190 -10 L 330 -6 L 200 14 Z" fill="#E8E0D0" />
              <path d="M200 -10 L 330 -6" stroke="#FFFFFF" strokeWidth={3} opacity={0.6 + 0.4 * Math.sin(f / 4)} />
            </g>
          </g>
          {/* mano de luz que detiene el cuchillo */}
          <g opacity={grab} transform={`translate(${900 - 40 + 180 * Math.cos(((ang) * Math.PI) / 180)} ${1560 - 360 + 180 * Math.sin((ang * Math.PI) / 180) - (1 - grab) * 300})`}>
            <circle r={140} fill="url(#aHand)" />
            <ellipse rx={40} ry={26} fill="#FFFDF0" />
            <path d="M0 -20 L 0 -700" stroke="#FFF2C0" strokeWidth={30} opacity={0.35} filter="url(#hb8)" />
          </g>
          {Array.from({ length: 26 }, (_, i) => { const z = rnd(i + 3); return <circle key={i} cx={rnd(i) * 1080} cy={1500 - ((f * (1 + z * 2) + rnd(i + 1) * 900) % 900)} r={2 + z * 4} fill="#FFB060" opacity={0.3 + z * 0.5} filter={z > 0.8 ? "url(#hb3)" : undefined} />; })}
          <Haze c="#FF9050" o={0.18} />
        </g>
        <rect width={1080} height={1920} fill="url(#hvig)" />
      </svg>
      <Sub words={[["¿Por", 0], ["qué", 6], ["Dios", 12], ["le", 20], ["pidió", 24], ["a", 32], ["Abraham", 35], ["matar", 44], ["a", 49], ["su", 51], ["hijo?", 54]]} />
    </AbsoluteFill>
  );
};

// ── 2. Judas: "¿Cuánto vale hoy lo que le pagaron a Judas por entregar a Jesús?" ──
export const HookJudas: React.FC = () => {
  const f = useCurrentFrame();
  const cam = k(f, 0, 90, 1.15, 1.0);
  const n = Math.min(30, Math.floor(f / 1.6));   // monedas cayendo desde el cuadro 0: llegan a 30 en "Judas"
  const count = Math.min(30, n);
  return (
    <AbsoluteFill style={{ background: "#05070E" }}>
      <svg width={1080} height={1920}>
        <defs>
          <Common />
          <linearGradient id="jBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#060A16" /><stop offset="55%" stopColor="#14223A" /><stop offset="100%" stopColor="#0A0C12" /></linearGradient>
          <radialGradient id="jLamp"><stop offset="0%" stopColor="#FFE2A0" /><stop offset="40%" stopColor="#F0A040" stopOpacity={0.6} /><stop offset="100%" stopColor="#F0A040" stopOpacity={0} /></radialGradient>
          <linearGradient id="jCoin" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#FFF0C0" /><stop offset="45%" stopColor="#D8D8D8" /><stop offset="100%" stopColor="#6A6A70" /></linearGradient>
        </defs>
        <g transform={`translate(540 1200) scale(${cam}) translate(-540 -1200)`}>
          <rect width={1080} height={1920} fill="url(#jBg)" />
          {/* luna fría a contraluz + lámpara cálida: contraste */}
          <circle cx={760} cy={620} r={170} fill="#C8D8F0" opacity={0.85} />
          <circle cx={760} cy={620} r={300} fill="#8AA8D8" opacity={0.15} filter="url(#hb40)" />
          <circle cx={330} cy={1180} r={420} fill="url(#jLamp)" opacity={0.8} />
          {/* mesa */}
          <path d="M-40 1460 L 1120 1460 L 1120 1920 L -40 1920 Z" fill="#140C08" />
          <path d="M-40 1460 L 1120 1460" stroke="#FFB868" strokeWidth={4} opacity={0.8} />
          {/* mano abierta de Judas recibiendo, en contraluz */}
          <g transform="translate(560 1420)">
            <path d="M-260 40 Q -200 -10 -120 -20 L 160 -30 Q 220 -30 240 0 L 230 40 Z" fill="#0E0806" />
            <path d="M-120 -20 L 160 -30 Q 220 -30 240 0" stroke="#FFC890" strokeWidth={5} fill="none" />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M${60 + i * 44} -28 Q ${80 + i * 44} -90 ${70 + i * 44} -110`} stroke="#0E0806" strokeWidth={34} strokeLinecap="round" fill="none" />)}
          </g>
          {/* montón de monedas */}
          {Array.from({ length: count }, (_, i) => <ellipse key={i} cx={560 + (rnd(i) - 0.5) * 300} cy={1395 - Math.floor(i / 6) * 14 - rnd(i + 4) * 8} rx={34} ry={12} fill="url(#jCoin)" stroke="#2A2A30" strokeWidth={2} />)}
          {/* monedas en el aire, girando */}
          {Array.from({ length: 6 }, (_, j) => { const i = n + j; if (i >= 30) return null; const t = ((f / 1.6) % 1) + j; const y = 300 + t * 180; return <ellipse key={`a${j}`} cx={560 + (rnd(i) - 0.5) * 300} cy={y} rx={34 * Math.abs(Math.cos(f / 3 + i))} ry={34} fill="url(#jCoin)" />; })}
          {/* contador "30" que se arma con las monedas */}
          <text x={540} y={860} textAnchor="middle" fontFamily="DM Serif Display, serif" fontSize={260} fill="#E8D8A8" opacity={k(f, 40, 56)} style={{ filter: "drop-shadow(0 0 30px #F0C060)" }}>{count}</text>
          <text x={540} y={940} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={700} fontSize={44} fill="#C8C0A8" letterSpacing={8} opacity={k(f, 50, 62)}>MONEDAS DE PLATA</text>
          <Haze c="#3A5A8A" o={0.15} />
        </g>
        <rect width={1080} height={1920} fill="url(#hvig)" />
      </svg>
      <Sub words={[["¿Cuánto", 0], ["vale", 8], ["hoy", 14], ["lo", 20], ["que", 23], ["le", 27], ["pagaron", 30], ["a", 40], ["Judas?", 43]]} />
    </AbsoluteFill>
  );
};

// ── 3. Sansón: "¿Por qué Sansón perdió toda su fuerza por un corte de pelo?" ──
export const HookSanson: React.FC = () => {
  const f = useCurrentFrame();
  const push = k(f, 0, 40);                     // empuja las columnas desde el cuadro 0
  const crack = k(f, 30, 60);                   // se agrietan en "fuerza"
  const shake = crack > 0 ? Math.sin(f * 2.2) * 6 * crack : 0;
  const cam = k(f, 0, 90, 1.0, 1.1);
  const Col = ({ x, dir }: { x: number; dir: 1 | -1 }) => (
    <g transform={`translate(${x + dir * push * 18 + shake} 0) rotate(${dir * crack * 3} ${x} 1600)`}>
      <rect x={-70} y={420} width={140} height={1180} fill="#3A2A22" />
      <rect x={-70} y={420} width={140} height={1180} fill="#000" opacity={0.25} />
      <rect x={dir > 0 ? 50 : -70} y={420} width={20} height={1180} fill="#FFB070" opacity={0.6} />
      <rect x={-95} y={390} width={190} height={40} fill="#2A1C16" />
      {crack > 0 && <path d={`M${-40 * dir} 700 L ${10 * dir} 820 L ${-20 * dir} 940 L ${30 * dir} 1080 L 0 1200`} stroke="#FFD49A" strokeWidth={4} fill="none" opacity={crack} strokeDasharray={600} strokeDashoffset={600 * (1 - crack)} />}
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#120806" }}>
      <svg width={1080} height={1920}>
        <defs>
          <Common />
          <linearGradient id="sBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A0A06" /><stop offset="50%" stopColor="#8A3A1A" /><stop offset="100%" stopColor="#1A0C08" /></linearGradient>
          <radialGradient id="sFire"><stop offset="0%" stopColor="#FFE0A0" /><stop offset="50%" stopColor="#FF8030" stopOpacity={0.6} /><stop offset="100%" stopColor="#FF5010" stopOpacity={0} /></radialGradient>
        </defs>
        <g transform={`translate(540 1100) scale(${cam}) translate(-540 -1100)`}>
          <rect width={1080} height={1920} fill="url(#sBg)" />
          <circle cx={540} cy={1000} r={460} fill="url(#sFire)" opacity={0.75} />
          {/* multitud filistea desenfocada al fondo */}
          <g filter="url(#hb8)" opacity={0.8}>{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${60 + i * 64} 1500 l -24 0 q 0 -110 24 -130 q 24 20 24 130 z`} fill="#2A120A" />)}</g>
          {/* techo */}
          <rect x={0} y={330} width={1080} height={70} fill="#24160F" />
          <Col x={250} dir={-1} />
          <Col x={830} dir={1} />
          {/* Sansón entre las columnas, brazos abiertos empujando, cadenas rotas */}
          <g transform={`translate(${540 + shake * 0.5} 1600)`}>
            <path d="M-80 0 Q -100 -240 -60 -420 Q 0 -460 60 -420 Q 100 -240 80 0 Z" fill="#0E0604" />
            <circle cx={0} cy={-480} r={56} fill="#0E0604" />
            <path d="M-50 -500 Q -90 -420 -70 -330 M 50 -500 Q 80 -420 66 -340" stroke="#0E0604" strokeWidth={18} fill="none" />
            <path d={`M-50 -400 L ${-220 - push * 30} -560`} stroke="#0E0604" strokeWidth={40} strokeLinecap="round" />
            <path d={`M50 -400 L ${220 + push * 30} -560`} stroke="#0E0604" strokeWidth={40} strokeLinecap="round" />
            <path d="M60 -420 Q 100 -240 80 0" stroke="#FFC890" strokeWidth={6} fill="none" />
            <path d="M-60 -420 Q -100 -240 -80 0" stroke="#FFC890" strokeWidth={6} fill="none" />
            {[-1, 1].map((s) => <g key={s}>{[0, 1, 2].map((i) => <ellipse key={i} cx={s * (90 + i * 28)} cy={-450 - i * 28} rx={14} ry={9} fill="none" stroke="#B0A090" strokeWidth={5} />)}</g>)}
          </g>
          {/* polvo que cae del techo cuando se agrieta */}
          {Array.from({ length: 30 }, (_, i) => { const y = 400 + ((f - 30) * (6 + rnd(i) * 8) + rnd(i + 2) * 200); return crack > 0 ? <circle key={i} cx={150 + rnd(i + 5) * 780} cy={y} r={3 + rnd(i) * 5} fill="#C8A080" opacity={0.6 * crack} /> : null; })}
          <Haze c="#FF7030" o={0.2} />
        </g>
        <rect width={1080} height={1920} fill="url(#hvig)" />
      </svg>
      <Sub words={[["¿Por", 0], ["qué", 5], ["Sansón", 10], ["perdió", 20], ["toda", 28], ["su", 33], ["fuerza", 36], ["por", 48], ["un", 52], ["corte", 55], ["de", 62], ["pelo?", 65]]} />
    </AbsoluteFill>
  );
};
