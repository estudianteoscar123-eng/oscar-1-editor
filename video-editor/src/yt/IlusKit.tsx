import React from "react";
import { AbsoluteFill, useCurrentFrame, getInputProps } from "remotion";

// Kit ilustrado (estilo V2): personajes con cara y túnicas de color, multitudes, fondos con textura y atardecer,
// infografía integrada (números grandes, etiquetas). Prueba de estilo para ZK (21 dic.).
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const io = (t: number, a: number, b: number) => { const p = Math.min(1, Math.max(0, (t - a) / (b - a))); return p * p * (3 - 2 * p); };

export type Char = {
  x: number; y: number; s?: number; robe: string; robe2?: string; sash?: string; skin?: string; beard?: string; beardLen?: number;
  hair?: string; head?: "turban" | "crown" | "nemes" | "hood" | "none" | "veil"; headC?: string; staff?: boolean; flip?: boolean;
  armL?: number; armR?: number; mouth?: number; t?: number; rim?: string; look?: number; walk?: number; cape?: string;
};
// personaje ilustrado: túnica con pliegues y sombra, faja, mangas, manos, cara con ojos/cejas/nariz/boca, barba, tocado.
export const Person2: React.FC<Char> = ({ x, y, s = 1, robe, robe2, sash = "#E8B84A", skin = "#C68A5E", beard, beardLen = 1, hair = "#2A1A10", head = "none", headC = "#F2E6CC", staff, flip, armL = 0.1, armR = 0.1, mouth = 0, t = 0, rim = "#FFD9A0", look = 0, walk = 0, cape }) => {
  const dk = robe2 ?? shade(robe, -0.28);
  const sw = Math.sin(walk) * 10;
  const arm = (side: number, a: number) => {
    const ang = (-20 + a * 150) * side;
    return <g transform={`translate(${side * 62} -380) rotate(${ang})`}>
      <path d="M-26 0 Q -34 90 -22 170 L 22 170 Q 30 90 26 0 Z" fill={side < 0 ? dk : robe} />
      <path d="M-24 150 L 24 150 L 26 176 L -26 176 Z" fill={sash} opacity={0.85} />
      <ellipse cx={0} cy={196} rx={20} ry={24} fill={skin} />
      {staff && side > 0 && <g><path d="M0 -150 L 0 560" stroke="#6A4420" strokeWidth={12} strokeLinecap="round" transform={`rotate(${-ang})`} /></g>}
    </g>;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${(flip ? -1 : 1) * s} ${s})`}>
      <ellipse cx={0} cy={6} rx={120} ry={18} fill="#000" opacity={0.28} />
      {cape && <path d="M-80 -400 Q -170 -150 -150 0 L 150 0 Q 170 -150 80 -400 Z" fill={cape} />}
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 34 + sd * sw * 0.4} cy={-4} rx={30} ry={12} fill="#3A2414" />)}
      <path d="M-70 -420 Q -110 -200 -104 0 L 104 0 Q 110 -200 70 -420 Z" fill={robe} />
      <path d="M-70 -420 Q -110 -200 -104 0 L -40 0 Q -60 -200 -30 -420 Z" fill={dk} opacity={0.55} />
      {[-50, -10, 34, 70].map((fx, i) => <path key={i} d={`M${fx * 0.6} -300 Q ${fx + sw * 0.5} -150 ${fx * 1.25 + sw} -6`} stroke={dk} strokeWidth={5} fill="none" opacity={0.5} />)}
      <path d="M70 -420 Q 110 -200 104 0" stroke={rim} strokeWidth={6} fill="none" opacity={0.7} />
      <path d="M-74 -250 Q 0 -232 74 -250 L 76 -222 Q 0 -206 -76 -222 Z" fill={sash} />
      <path d="M-20 -230 L -34 -140 L -10 -140 Z" fill={sash} opacity={0.9} />
      {arm(-1, armL)}{arm(1, armR)}
      <path d="M-70 -420 Q 0 -450 70 -420 L 60 -390 Q 0 -410 -60 -390 Z" fill={dk} />
      <rect x={-18} y={-470} width={36} height={50} fill={shade(skin, -0.15)} />
      <g transform={`translate(${look * 6} -540)`}>
        {head === "hood" || head === "veil" ? <path d="M-80 30 Q -90 -110 0 -118 Q 90 -110 80 30 L 92 110 L -92 110 Z" fill={headC} /> : null}
        <ellipse cx={0} cy={0} rx={56} ry={66} fill={skin} />
        <ellipse cx={-20} cy={-14} rx={30} ry={36} fill="#fff" opacity={0.08} />
        <path d="M56 -10 Q 60 30 40 50" stroke={rim} strokeWidth={4} fill="none" opacity={0.6} />
        {hair && head !== "hood" && head !== "veil" && <path d="M-58 -6 Q -62 -70 0 -74 Q 62 -70 58 -6 Q 40 -50 0 -48 Q -40 -50 -58 -6 Z" fill={hair} />}
        {[-1, 1].map((sd) => <g key={sd}>
          <ellipse cx={sd * 21 + look * 3} cy={-4} rx={9} ry={10} fill="#fff" />
          <circle cx={sd * 21 + look * 5} cy={-3} r={6} fill="#24160C" />
          <circle cx={sd * 21 + look * 5 + 2} cy={-6} r={2} fill="#fff" />
          <path d={`M${sd * 34} -22 Q ${sd * 22} -30 ${sd * 8} -22`} stroke={beard ?? hair} strokeWidth={6} fill="none" strokeLinecap="round" />
        </g>)}
        <path d="M0 0 Q 6 18 -2 22" stroke={shade(skin, -0.3)} strokeWidth={4} fill="none" strokeLinecap="round" />
        {beard ? <path d={`M-54 6 Q -50 ${70 + beardLen * 60} 0 ${80 + beardLen * 90} Q 50 ${70 + beardLen * 60} 54 6 Q 40 40 0 42 Q -40 40 -54 6 Z`} fill={beard} /> : null}
        <path d={`M-14 ${beard ? 40 : 36} Q 0 ${(beard ? 44 : 40) + mouth * 14} 14 ${beard ? 40 : 36}`} stroke="#5A2A1A" strokeWidth={5} fill={mouth > 0.3 ? "#3A140A" : "none"} strokeLinecap="round" />
        {head === "turban" && <g><path d="M-62 -20 Q -70 -96 0 -100 Q 70 -96 62 -20 Q 30 -44 0 -42 Q -30 -44 -62 -20 Z" fill={headC} /><path d="M-60 -40 Q 0 -70 60 -40" stroke={shade(headC, -0.2)} strokeWidth={6} fill="none" /></g>}
        {head === "crown" && <path d="M-50 -50 L -50 -110 L -26 -80 L 0 -120 L 26 -80 L 50 -110 L 50 -50 Z" fill="#F2C24A" stroke="#B8862A" strokeWidth={4} />}
        {head === "nemes" && <g><path d="M-60 -40 Q -70 -96 0 -104 Q 70 -96 60 -40 L 92 80 L 58 80 L 52 10 L -52 10 L -58 80 L -92 80 Z" fill="#2A4A9A" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-66 - i * 5} ${-30 + i * 22} L -54 ${-30 + i * 22} M${66 + i * 5} ${-30 + i * 22} L 54 ${-30 + i * 22}`} stroke="#F2C24A" strokeWidth={9} />)}<path d="M-56 -70 Q 0 -100 56 -70" stroke="#F2C24A" strokeWidth={10} fill="none" /></g>}
      </g>
    </g>
  );
};
export function shade(hex: string, k: number) {
  const n = parseInt(hex.slice(1), 16); let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  const f = (c: number) => Math.round(Math.min(255, Math.max(0, k < 0 ? c * (1 + k) : c + (255 - c) * k)));
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
const ROBES = ["#C8402A", "#2A6AB8", "#3A8A4A", "#8A3AA8", "#D8962A", "#2A8A8A", "#B83A6A", "#5A5AC8", "#A8682A"];
export const Crowd: React.FC<{ y: number; n: number; s: number; t: number; seed: number; spread?: number; x0?: number; arms?: number }> = ({ y, n, s, t, seed, spread = 1300, x0 = -110, arms = 0 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const k = rnd(i + seed); return <Person2 key={i} x={x0 + (i / n) * spread + (k - 0.5) * 40} y={y + (i % 3) * 18 * s} s={s * (0.9 + rnd(i * 3 + seed) * 0.2)} robe={ROBES[Math.floor(k * 9)]} skin={["#C68A5E", "#A86A44", "#D8A07A", "#8A5434"][i % 4]} beard={i % 2 ? "#2A1A10" : undefined} head={i % 3 === 0 ? "turban" : "none"} headC={["#F2E6CC", "#E8D0A0", "#D8C8B0"][i % 3]} armL={arms * rnd(i + 9)} armR={arms * rnd(i + 19)} flip={rnd(i + 7) > 0.5} t={t} />; })}</g>
);
// cielo de atardecer con sol que brilla, montañas en capas moradas, suelo de desierto con textura.
export const Sunset: React.FC<{ t: number; sunX?: number; sunY?: number; night?: number }> = ({ t, sunX = 700, sunY = 900, night = 0 }) => (
  <g>
    <defs>
      <linearGradient id="ssky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={night ? "#0A0E2A" : "#2A1E5A"} /><stop offset="0.45" stopColor={night ? "#2A2050" : "#7A3A7A"} /><stop offset="0.75" stopColor={night ? "#5A3A5A" : "#E8724A"} /><stop offset="1" stopColor={night ? "#8A5A4A" : "#FFC27A"} /></linearGradient>
      <radialGradient id="ssun"><stop offset="0" stopColor="#FFF6D8" /><stop offset="0.25" stopColor="#FFD27A" stopOpacity={0.9} /><stop offset="1" stopColor="#FF8A4A" stopOpacity={0} /></radialGradient>
      <linearGradient id="sground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B86A4A" /><stop offset="1" stopColor="#5A2A2A" /></linearGradient>
    </defs>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#ssky)" />
    {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 3) * 700} r={1 + rnd(i + 5) * 2} fill="#fff" opacity={(0.2 + 0.5 * rnd(i + 8)) * (0.6 + 0.4 * Math.sin(t * 2 + i))} />)}
    <circle cx={sunX} cy={sunY} r={420} fill="url(#ssun)" />
    <circle cx={sunX} cy={sunY} r={120} fill="#FFE8B0" />
    {Array.from({ length: 5 }, (_, i) => <ellipse key={i} cx={(rnd(i + 30) * 1400 - 160 + t * 8 * (i + 1)) % 1500 - 200} cy={300 + i * 110} rx={220 + rnd(i) * 160} ry={26} fill="#FFB89A" opacity={0.25} />)}
    <path d="M-300 1180 L -60 980 L 180 1120 L 420 940 L 700 1130 L 960 1000 L 1380 1180 L 1380 1400 L -300 1400 Z" fill="#6A3A6A" opacity={0.85} />
    <path d="M-300 1260 L 0 1120 L 300 1230 L 640 1100 L 1000 1240 L 1380 1150 L 1380 1500 L -300 1500 Z" fill="#8A4A5A" />
    <path d="M-300 1320 L 1380 1320 L 1380 2400 L -300 2400 Z" fill="url(#sground)" />
    {Array.from({ length: 160 }, (_, i) => <ellipse key={i} cx={rnd(i + 50) * 1300 - 100} cy={1340 + rnd(i + 60) ** 1.6 * 700} rx={3 + rnd(i) * 8} ry={1.5 + rnd(i) * 3} fill="#3A1A1A" opacity={0.35} />)}
    <rect x={-400} y={-400} width={1880} height={2720} fill="#0A0A2A" opacity={night * 0.4} />
  </g>
);
export const Tag: React.FC<{ x: number; y: number; text: string; o?: number }> = ({ x, y, text, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o}>
    <rect x={-text.length * 11 - 22} y={-26} width={text.length * 22 + 44} height={52} rx={26} fill="#0E0A1A" opacity={0.75} stroke="#F2C24A" strokeWidth={3} />
    <text x={0} y={11} textAnchor="middle" fontFamily="Poppins, Arial" fontWeight={700} fontSize={32} fill="#FFF4DA">{text}</text>
  </g>
);
export const BigNum: React.FC<{ x: number; y: number; text: string; sub?: string; p?: number }> = ({ x, y, text, sub, p = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`} opacity={p}>
    <defs><linearGradient id="gnum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFF4C8" /><stop offset="0.55" stopColor="#F2B24A" /><stop offset="1" stopColor="#C8782A" /></linearGradient></defs>
    <text x={0} y={0} textAnchor="middle" fontFamily="Poppins, Arial" fontWeight={900} fontSize={260} fill="#3A1A08" opacity={0.5} transform="translate(8 10)">{text}</text>
    <text x={0} y={0} textAnchor="middle" fontFamily="Poppins, Arial" fontWeight={900} fontSize={260} fill="url(#gnum)" stroke="#FFF4C8" strokeWidth={3}>{text}</text>
    {sub && <text x={0} y={80} textAnchor="middle" fontFamily="Poppins, Arial" fontWeight={700} fontSize={56} fill="#FFF4DA">{sub}</text>}
  </g>
);
// palacio egipcio: columnas con jeroglíficos, antorchas, cortinas, piso brillante.
const Palace: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs><linearGradient id="pal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A1408" /><stop offset="1" stopColor="#6A3A1A" /></linearGradient></defs>
    <rect x={-400} y={-400} width={1880} height={2720} fill="url(#pal)" />
    {[-1, 1].map((sd) => [0, 1, 2].map((i) => { const cx = 540 + sd * (330 + i * 190); return <g key={`${sd}${i}`}>
      <rect x={cx - 60} y={200 - i * 40} width={120} height={1200 + i * 40} fill={shade("#C8904A", -0.2 - i * 0.12)} />
      {Array.from({ length: 9 }, (_, k) => <rect key={k} x={cx - 40} y={260 + k * 120} width={80} height={14} rx={6} fill="#7A4A1A" opacity={0.6} />)}
      <rect x={cx - 80} y={180 - i * 40} width={160} height={40} fill="#E8B84A" />
    </g>; }))}
    <path d="M300 200 Q 540 330 780 200 L 780 900 Q 540 980 300 900 Z" fill="#8A1A2A" opacity={0.85} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${330 + i * 120} 220 Q ${340 + i * 120} 560 ${330 + i * 120} 900`} stroke="#5A0A14" strokeWidth={10} fill="none" opacity={0.5} />)}
    {[150, 930].map((fx, i) => <g key={i}><rect x={fx - 10} y={700} width={20} height={160} fill="#3A2010" /><ellipse cx={fx} cy={680 + Math.sin(t * 9 + i) * 4} rx={26} ry={50} fill="#FFB04A" /><ellipse cx={fx} cy={690} rx={12} ry={26} fill="#FFF0B0" /><circle cx={fx} cy={680} r={160} fill="#FF9A3A" opacity={0.18} /></g>)}
    <path d="M-300 1400 L 1380 1400 L 1380 2400 L -300 2400 Z" fill="#3A2010" />
    <path d="M-300 1400 L 1380 1400 L 1380 1440 L -300 1440 Z" fill="#E8B84A" opacity={0.5} />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${-300 + i * 240} 1440 L ${-600 + i * 380} 2400`} stroke="#5A3418" strokeWidth={4} />)}
  </g>
);

const Subs: React.FC<{ words: string[]; hi: number }> = ({ words, hi }) => (
  <div style={{ position: "absolute", top: 330, width: "100%", textAlign: "center", fontFamily: "Poppins, Arial", fontWeight: 700, fontSize: 52, color: "#fff", textShadow: "0 3px 14px rgba(0,0,0,.6)" }}>
    {words.map((w, i) => <span key={i} style={{ margin: "0 8px", padding: i === hi ? "2px 12px" : 0, background: i === hi ? "#C8121E" : "transparent", borderRadius: 6 }}>{w}</span>)}
  </div>
);

export const IlusTest: React.FC = () => {
  const f = useCurrentFrame(), t = f / 30, shot = (getInputProps() as { shot?: number }).shot ?? 1;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {shot === 1 && <g>
          <Palace t={t} />
          <Crowd y={1420} n={14} s={0.36} t={t} seed={3} spread={1260} arms={0.2} />
          <Person2 x={760} y={1500} s={1.0} robe="#F2E6CC" robe2="#C8B898" sash="#F2C24A" skin="#9A6040" head="nemes" armL={0.15} armR={0.55} t={t} look={-1} mouth={0.1} cape="#1A3A8A" />
          <Person2 x={300} y={1540} s={1.05} robe="#8A3A2A" robe2="#5A2418" sash="#D8A44A" skin="#B87A50" beard="#E8E0D0" beardLen={1.3} hair="#E8E0D0" head="hood" headC="#6A4A30" staff armR={0.6} armL={0.1} t={t} look={1} mouth={0.6} />
          <Tag x={300} y={1640} text="Moisés" /><Tag x={760} y={1640} text="Faraón" />
        </g>}
        {shot === 2 && <g>
          <Sunset t={t} sunX={540} sunY={860} night={0.6} />
          <Crowd y={1560} n={22} s={0.34} t={t} seed={11} spread={1300} arms={0.3} />
          {Array.from({ length: 9 }, (_, i) => { const a = -Math.PI * 0.95 + i * (Math.PI * 0.9 / 8); return <g key={i} transform={`translate(${540 + Math.cos(a) * 380} ${880 + Math.sin(a) * 380})`}><circle r={54} fill="#1A0E2A" stroke="#F2C24A" strokeWidth={4} /><text y={18} textAnchor="middle" fontFamily="Poppins" fontWeight={900} fontSize={50} fill="#F2C24A">{i + 1}</text></g>; })}
          <BigNum x={540} y={960} text="9" sub="plagas" p={1} />
        </g>}
        {shot === 3 && <g>
          <defs><linearGradient id="city" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0A0E2A" /><stop offset="1" stopColor="#3A2A5A" /></linearGradient></defs>
          <rect x={-400} y={-400} width={1880} height={2720} fill="url(#city)" />
          {Array.from({ length: 14 }, (_, i) => { const bx = -60 + i * 85, bh = 380 + rnd(i) * 520; return <g key={i}><rect x={bx} y={1400 - bh} width={80} height={bh} fill={["#1A1A3A", "#22224A", "#141430"][i % 3]} />{Array.from({ length: Math.floor(bh / 46) }, (_, k) => [0, 1, 2].map((c) => <rect key={`${k}${c}`} x={bx + 10 + c * 22} y={1420 - bh + k * 46} width={14} height={22} fill="#FFD27A" opacity={rnd(i * 40 + k * 3 + c) > 0.45 ? 0.85 : 0.1} />))}</g>; })}
          <path d="M-300 1400 L 1380 1400 L 1380 2400 L -300 2400 Z" fill="#14142A" />
          {Array.from({ length: 6 }, (_, i) => <rect key={i} x={i * 200 - 40} y={1600} width={110} height={12} fill="#F2E6A0" opacity={0.6} />)}
          <Person2 x={330} y={1580} s={0.95} robe="#2A8A8A" robe2="#1A5A5A" sash="#1A5A5A" skin="#C68A5E" hair="#1A100A" head="none" armR={0.55} t={t} look={1} />
          <rect x={410} y={1150} width={48} height={84} rx={8} fill="#111" stroke="#888" strokeWidth={3} /><rect x={415} y={1156} width={38} height={70} rx={4} fill="#9AD8FF" />
          <circle cx={434} cy={1190} r={140} fill="#9AD8FF" opacity={0.15} />
          <Person2 x={760} y={1560} s={0.9} robe="#C8402A" robe2="#8A2418" sash="#E8B84A" skin="#A86A44" beard="#2A1A10" head="turban" headC="#F2E6CC" t={t} look={-1} mouth={0.4} />
          <Tag x={540} y={700} text="año 2026" />
        </g>}
      </svg>
      {shot === 1 && <Subs words={["Moisés", "dio", "un", "aviso"]} hi={0} />}
      {shot === 2 && <Subs words={["Dios", "ya", "había", "mandado", "nueve", "plagas"]} hi={5} />}
      {shot === 3 && <Subs words={["Y", "si", "pasara", "hoy…"]} hi={3} />}
    </AbsoluteFill>
  );
};
