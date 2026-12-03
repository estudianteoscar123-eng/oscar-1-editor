import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame, spring } from "remotion";
import dco from "../../public/zk23/corona.json";
import { FPS, KFONT } from "../kit/Kit";
import { Cap, Finish, words, finder, io, cl, rnd, RED, GOLD } from "./ZK17";

// ZK · KIT DE ALTA CALIDAD (3 dic.): volumen (degradados de luz/sombra), textura orgánica, perspectiva 3D,
// sombra de contacto y reflejo, efectos de dopamina (onda expansiva, chispas, destello, temblor) y física elástica.
// Prueba de nivel: los primeros ~10 s de la Corona.

const merge = (W: ReturnType<typeof words>) => W.reduce((o, w) => { const p = o[o.length - 1]; if (p && /^\./.test(w.w)) { p.w += w.w; p.e = w.e; } else o.push({ ...w }); return o; }, [] as ReturnType<typeof words>);
const sp = (f: number, at: number, damping = 11, mass = 0.8) => spring({ frame: f - Math.round(at * FPS), fps: FPS, config: { damping, mass, stiffness: 120 } });

const HDefs = () => (
  <defs>
    {/* textura orgánica: ruido multiplicado sobre el objeto */}
    <filter id="tex" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves={3} seed={4} result="n" />
      <feColorMatrix in="n" type="saturate" values="0" result="g" />
      <feComponentTransfer in="g" result="g2"><feFuncR type="linear" slope="0.7" intercept="0.5" /><feFuncG type="linear" slope="0.7" intercept="0.5" /><feFuncB type="linear" slope="0.7" intercept="0.5" /></feComponentTransfer>
      <feBlend in="SourceGraphic" in2="g2" mode="multiply" result="b" />
      <feComposite in="b" in2="SourceGraphic" operator="in" />
    </filter>
    <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    <filter id="blur4"><feGaussianBlur stdDeviation="4" /></filter>
    <filter id="blur14"><feGaussianBlur stdDeviation="14" /></filter>
    <linearGradient id="branchF" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#B88A58" /><stop offset="45%" stopColor="#6A4424" /><stop offset="100%" stopColor="#2A1608" /></linearGradient>
    <linearGradient id="branchB" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A3E24" /><stop offset="100%" stopColor="#1A0E06" /></linearGradient>
    <linearGradient id="thornG" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#3A2210" /><stop offset="60%" stopColor="#C8A070" /><stop offset="100%" stopColor="#F4E0B8" /></linearGradient>
    <radialGradient id="warm"><stop offset="0%" stopColor="#FFD9A0" stopOpacity={0.9} /><stop offset="40%" stopColor="#E8803A" stopOpacity={0.35} /><stop offset="100%" stopColor="#E8803A" stopOpacity={0} /></radialGradient>
    <radialGradient id="redbg" cx="50%" cy="45%"><stop offset="0%" stopColor="#5A1410" /><stop offset="55%" stopColor="#240608" /><stop offset="100%" stopColor="#060203" /></radialGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1E0E0A" /><stop offset="100%" stopColor="#050203" /></linearGradient>
    <linearGradient id="ray2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFE8C0" stopOpacity={0.55} /><stop offset="100%" stopColor="#FFE8C0" stopOpacity={0} /></linearGradient>
    <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4E6C4" /><stop offset="100%" stopColor="#C8A870" /></linearGradient>
    <linearGradient id="cover" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7A1418" /><stop offset="100%" stopColor="#3A0608" /></linearGradient>
  </defs>
);

// ---------- efectos ----------
const Dust3D: React.FC<{ t: number; n?: number }> = ({ t, n = 60 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const z = rnd(i + 11), r = 1.5 + z * z * 10, spd = 10 + z * 50; const x = (rnd(i) * 1300 + t * spd * (i % 2 ? 1 : -0.6)) % 1300 - 110, y = (rnd(i + 3) * 2100 - t * spd * 0.7 + 2100) % 2100 - 90; return <circle key={i} cx={x} cy={y} r={r} fill={i % 5 ? "#FFD9A0" : "#FF8A4A"} opacity={(0.25 + 0.5 * (1 - z)) * (0.6 + 0.4 * Math.sin(t * 3 + i))} filter={z > 0.7 ? "url(#blur4)" : undefined} />; })}</g>
);
const Rays: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => (
  <g opacity={o} style={{ mixBlendMode: "screen" }}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${420 + i * 50 + Math.sin(t * 0.7 + i) * 30} -50 L ${470 + i * 50} -50 L ${600 + i * 160 - 380} 1500 L ${380 + i * 80 - 380} 1500 Z`} fill="url(#ray2)" opacity={0.14 + 0.08 * Math.sin(t * 1.1 + i * 1.7)} filter="url(#blur14)" />)}</g>
);
const Shock: React.FC<{ x: number; y: number; t: number; at: number; c?: string; R?: number }> = ({ x, y, t, at, c = "#FFE0B0", R = 520 }) => { const p = cl((t - at) / 0.7); if (p <= 0 || p >= 1) return null; return <g><circle cx={x} cy={y} r={40 + p * R} fill="none" stroke={c} strokeWidth={10 * (1 - p) + 1} opacity={1 - p} /><circle cx={x} cy={y} r={20 + p * R * 0.7} fill="none" stroke={c} strokeWidth={3} opacity={(1 - p) * 0.6} /></g>; };
const Sparks: React.FC<{ x: number; y: number; t: number; at: number; n?: number; c?: string }> = ({ x, y, t, at, n = 26, c = "#FFD08A" }) => { const p = (t - at) / 0.9; if (p <= 0 || p >= 1) return null; return <g>{Array.from({ length: n }, (_, i) => { const a = rnd(i + at * 10) * Math.PI * 2, v = 250 + rnd(i + 3) * 450; const px = x + Math.cos(a) * v * p, py = y + Math.sin(a) * v * p + 400 * p * p; return <path key={i} d={`M${px} ${py} l ${-Math.cos(a) * 26} ${-Math.sin(a) * 26}`} stroke={c} strokeWidth={4} strokeLinecap="round" opacity={1 - p} />; })}</g>; };
const Flash: React.FC<{ t: number; at: number; c?: string; o?: number }> = ({ t, at, c = "#FFF0D8", o = 0.6 }) => { const p = (t - at) / 0.35; return p > 0 && p < 1 ? <rect width={1080} height={1920} fill={c} opacity={o * (1 - p)} /> : null; };
const shake = (t: number, at: number, a = 14) => { const p = (t - at) / 0.4; return p > 0 && p < 1 ? Math.sin(t * 90) * a * (1 - p) : 0; };

// ---------- corona 3D ----------
// cada rama: puntos sobre una elipse con ondulación; se dibujan primero las partes de atrás (más oscuras) y luego las de delante
const crownPts = (k: number, rot: number, rx: number, ry: number) => Array.from({ length: 120 }, (_, i) => { const a = (i / 119) * Math.PI * 2 + rot; const wob = Math.sin(a * 4 + k * 2.1) * 16; return { x: Math.cos(a) * rx + Math.cos(a * 7 + k) * 6, y: Math.sin(a) * ry + wob, z: Math.sin(a), a }; });
const Branch: React.FC<{ P: { x: number; y: number; z: number; a: number }[]; front: boolean; k: number }> = ({ P, front, k }) => {
  const segs: string[] = []; let cur = "";
  P.forEach((p, i) => { const vis = front ? p.z >= -0.05 : p.z <= 0.05; if (vis) cur += `${cur ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)} `; else if (cur) { segs.push(cur); cur = ""; } if (i === P.length - 1 && cur) segs.push(cur); });
  return (
    <g>
      {segs.map((d, i) => <g key={i}>
        <path d={d} stroke="#000" strokeWidth={front ? 30 : 22} fill="none" opacity={0.45} transform="translate(0 10)" filter="url(#blur4)" />
        <path d={d} stroke={front ? "url(#branchF)" : "url(#branchB)"} strokeWidth={front ? 26 : 20} fill="none" strokeLinecap="round" filter="url(#tex)" />
        <path d={d} stroke={front ? "#F0D0A0" : "#8A6A4A"} strokeWidth={3} fill="none" opacity={front ? 0.75 : 0.3} transform="translate(0 -8)" />
      </g>)}
      {P.map((p, i) => { if (i % 6 !== (k * 2) % 6) return null; const vis = front ? p.z >= 0 : p.z < 0; if (!vis) return null; const ang = -Math.PI / 2 + (rnd(i + k * 31) - 0.5) * 2.6; const L = 40 + rnd(i + k) * 46; const nx = Math.cos(ang), ny = Math.sin(ang); return <path key={i} d={`M${p.x - ny * 7} ${p.y + nx * 7} L ${p.x + nx * L} ${p.y + ny * L} L ${p.x + ny * 7} ${p.y - nx * 7} Z`} fill={front ? "url(#thornG)" : "#3A2614"} stroke={front ? "#FFF0D0" : "none"} strokeWidth={1} strokeOpacity={0.5} />; })}
    </g>
  );
};
const Crown3D: React.FC<{ x: number; y: number; s: number; t: number; rot: number; tilt?: number }> = ({ x, y, s, t, rot, tilt = 0 }) => {
  const rx = 330, ry = 120;
  const B = [0, 1, 2].map((k) => crownPts(k, rot + k * 0.7, rx, ry));
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
      <ellipse cx={0} cy={60} rx={rx * 1.4} ry={ry * 2.4} fill="url(#warm)" opacity={0.55} />
      {B.map((P, k) => <Branch key={`b${k}`} P={P} front={false} k={k} />)}
      {B.map((P, k) => <Branch key={`f${k}`} P={P} front k={k} />)}
      {Array.from({ length: 3 }, (_, i) => { const q = ((t * 0.45 + i / 3) % 1); return <g key={i} opacity={q < 0.9 ? 1 : (1 - q) * 10}><ellipse cx={-120 + i * 130} cy={ry + 10 + q * 380} rx={9} ry={13 + q * 6} fill="#B80A12" /><ellipse cx={-122 + i * 130} cy={ry + 4 + q * 380} rx={3} ry={4} fill="#FF8A8A" /></g>; })}
    </g>
  );
};
// libro 3D con tapa, grosor de páginas y hojas que pasan con curvatura
const Book3D: React.FC<{ t: number; open: number; flip: number }> = ({ t, open, flip }) => (
  <g transform="translate(540 1180)">
    <ellipse cx={0} cy={250} rx={470} ry={50} fill="#000" opacity={0.6} filter="url(#blur14)" />
    <path d="M-470 200 L 0 240 L 470 200 L 470 230 L 0 272 L -470 230 Z" fill="url(#cover)" />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${-450 + k * 3} ${190 - k * 6} L 0 ${232 - k * 6} L ${450 - k * 3} ${190 - k * 6}`} stroke="#D8C49A" strokeWidth={4} fill="none" />)}
    <path d={`M-440 ${-260 * open + 160} Q -220 ${-300 * open + 150} 0 ${-250 * open + 200} L 0 200 Q -220 170 -440 170 Z`} fill="url(#paper)" filter="url(#tex)" />
    <path d={`M440 ${-260 * open + 160} Q 220 ${-300 * open + 150} 0 ${-250 * open + 200} L 0 200 Q 220 170 440 170 Z`} fill="url(#paper)" filter="url(#tex)" />
    {open > 0.6 ? Array.from({ length: 10 }, (_, k) => <path key={k} d={`M${-400 + (k % 5) * 0} ${-60 + (k % 5) * 44} q 160 -8 340 6`} stroke="#6A4A2A" strokeWidth={5} fill="none" opacity={0.5} transform={k >= 5 ? "translate(440 0)" : ""} />) : null}
    {[0, 1, 2, 3].map((k) => { const q = cl(flip * 4 - k); if (q <= 0 || q >= 1) return null; const x = 440 * Math.cos(q * Math.PI); return <path key={k} d={`M0 ${-50} Q ${x * 0.6} ${-130 - 90 * Math.sin(q * Math.PI)} ${x} ${-80} L ${x} 180 Q ${x * 0.6} ${150 - 60 * Math.sin(q * Math.PI)} 0 200 Z`} fill="#F8ECD0" stroke="#C8A870" strokeWidth={2} opacity={0.97} />; })}
    <path d="M0 -60 L 0 200" stroke="#8A6A3A" strokeWidth={5} />
    <circle cx={0} cy={0} r={380} fill="url(#warm)" opacity={0.35 + 0.1 * Math.sin(t * 3)} style={{ mixBlendMode: "screen" }} />
  </g>
);
const RomanSil: React.FC<{ x: number; y: number; s: number; t: number; face: 1 | -1; laugh: number }> = ({ x, y, s, t, face, laugh }) => {
  const b = Math.sin(t * 16) * 6 * laugh;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s * face} ${s})`}>
      <ellipse cx={0} cy={-420} rx={260} ry={420} fill="url(#warm)" opacity={0.9} />
      <path d="M-120 0 Q -140 -300 -90 -520 Q 0 -560 90 -520 Q 140 -300 120 0 Z" fill="#120607" stroke="#FF8A5A" strokeWidth={5} strokeOpacity={0.9} />
      <path d="M90 -520 Q 140 -300 120 0" stroke="#FF7A4A" strokeWidth={6} fill="none" opacity={0.8} />
      <path d="M-90 -500 Q -200 -300 -150 -20 L -100 -20 Q -120 -300 -60 -480 Z" fill="#7A0A10" />
      <circle cx={0} cy={-610} r={70} fill="#0A0405" /><path d="M-72 -620 Q 0 -720 72 -620 Z" fill="#3A3A40" /><path d="M-10 -700 Q 10 -800 90 -740 Q 40 -720 20 -690 Z" fill="#B80A12" />
      <path d="M58 -640 Q 76 -610 60 -585" stroke="#FF7A4A" strokeWidth={5} fill="none" />
      <path d={`M90 -460 Q ${180 + laugh * 30} ${-560 - laugh * 60} ${150} ${-660 - laugh * 40}`} stroke="#0A0405" strokeWidth={34} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ======================== PRUEBA · CORONA (0–10 s) ========================
const WC = merge(words(dco, {}));
const C = finder(WC);
export const ZKCORONA_HQ_TOTAL = Math.round(10.2 * FPS);
export const ZKCoronaHQ: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const tBurla = C("burla", 0, 4.3), tPero = C("pero", 0, 5.5), tTer = C("tercera", 0, 7.8), tBib = C("biblia", 0, 8.7);
  const intro = sp(f, 0.0, 14);
  const sol = sp(f, tBurla - 0.2, 10);
  const toBook = io(t, tPero - 0.1, tPero + 0.5);
  const camZ = 1.0 + t * 0.03 + (1 - intro) * 0.35;
  const sh = shake(t, tBurla, 12);
  const open = sp(f, tPero + 0.3, 14), flip = io(t, tTer - 0.3, tBib + 0.2);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <HDefs /><defs><radialGradient id="lglow"><stop offset="0%" stopColor="#FFF4D8" stopOpacity={1} /><stop offset="35%" stopColor={GOLD} stopOpacity={0.6} /><stop offset="100%" stopColor={GOLD} stopOpacity={0} /></radialGradient></defs>
        {/* PLANO 1: la corona girando sobre un piso que la refleja; los soldados entran riéndose */}
        <g opacity={1 - toBook} transform={`translate(${540 + sh} 960) scale(${camZ}) translate(-540 -960)`}>
          <rect width={1080} height={1920} fill="url(#redbg)" />
          <Rays t={t} />
          <path d="M-200 1350 L 1280 1350 L 1280 2100 L -200 2100 Z" fill="url(#floor)" />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-200 + i * 190} 2100 L ${540 + (i - 4) * 60} 1350`} stroke="#3A1810" strokeWidth={2} opacity={0.5} />)}
          <ellipse cx={540} cy={1400} rx={380} ry={60} fill="#000" opacity={0.7} filter="url(#blur14)" />
          <g transform="translate(0 2780) scale(1 -1)" opacity={0.18}><Crown3D x={540} y={1380} s={1} t={t} rot={t * 0.6} /></g>
          <g transform={`translate(0 ${-sol * 0})`} opacity={sol}><RomanSil x={190 - (1 - sol) * 300} y={1820} s={0.72} t={t} face={1} laugh={1} /><RomanSil x={890 + (1 - sol) * 300} y={1820} s={0.72} t={t + 1} face={-1} laugh={1} /></g>
          <Crown3D x={540} y={1000 + Math.sin(t * 1.4) * 14} s={0.9 + intro * 0.25} t={t} rot={t * 0.6} tilt={Math.sin(t * 0.8) * 4} />
          <Shock x={540} y={1000} t={t} at={0.15} c="#FFB070" />
          <Sparks x={540} y={1000} t={t} at={0.15} />
          <Shock x={540} y={1000} t={t} at={tBurla} c="#FF5A3A" R={700} />
          <Dust3D t={t} />
        </g>
        <Flash t={t} at={tPero - 0.05} c="#FFE8C0" o={0.5} />
        {/* PLANO 2: el libro se abre y las hojas pasan hasta la página 3 */}
        <g opacity={toBook} transform={`translate(540 960) scale(${1.25 - toBook * 0.2 + (t - tPero) * 0.02}) translate(-540 -960)`}>
          <rect width={1080} height={1920} fill="#0A0604" />
          <circle cx={540} cy={1000} r={700} fill="url(#warm)" opacity={0.5} />
          <Rays t={t} o={0.7} />
          <Book3D t={t} open={open} flip={flip} />
          {flip >= 1 ? <g><text x={780} y={1320} textAnchor="middle" fontFamily="Georgia, serif" fontSize={60} fill="#5A3A1A" opacity={sp(f, tBib + 0.2, 12)}>3</text><Shock x={540} y={1100} t={t} at={tBib + 0.2} c="#FFE0A0" R={420} /><Sparks x={540} y={1100} t={t} at={tBib + 0.2} c="#FFE8B0" /></g> : null}
          <Dust3D t={t} n={40} />
        </g>
      </svg>
      <Finish f={f} />
      <Cap t={Math.max(t, WC[0].s)} W={WC} keys={new Set(["corona", "espinas", "burla", "soldados", "biblia", "tercera"])} />
      <Audio src={staticFile("zk23/corona.wav")} />
      <Audio src={staticFile("zk/songs/stargazing_ah.mp3")} trimBefore={75 * FPS} volume={(fr) => 0.16 * io(fr / FPS, 0, 0.6) * (1 - io(fr / FPS, 9.6, 10.2))} />
    </AbsoluteFill>
  );
};
void KFONT; void RED;

export { HDefs, Dust3D, Rays, Shock, Sparks, Flash, shake, Crown3D, Book3D, RomanSil, sp, crownPts };
