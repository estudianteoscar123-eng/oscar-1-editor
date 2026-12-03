import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import dar from "../../public/zk23/arco.json";
import dco from "../../public/zk23/corona.json";
import { FPS, KFONT } from "../kit/Kit";
import { Stage, Cap, Finish, words, finder, io, cl, rnd, Stars, Fig, Scroll, GOLD, RED, type Sc } from "./ZK17";
import { PDefs } from "./ZK18";
import { XDefs, LightPerson } from "./ZK20";

// ZK · método de los 10 virales (3 dic.): un objeto-héroe que evoluciona, un mundo continuo con pocos cortes,
// la cámara viaja y cada palabra dispara una acción dentro del plano. 60–70 s. Sin CTA.

const merge = (W: ReturnType<typeof words>) => W.reduce((o, w) => { const p = o[o.length - 1]; if (p && /^\./.test(w.w)) { p.w += w.w; p.e = w.e; } else o.push({ ...w }); return o; }, [] as ReturnType<typeof words>);
const ease = (t: number, a: number, d = 0.6) => io(t, a, a + d);

const CDefs = () => (
  <defs>
    <linearGradient id="storm" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#06080F" /><stop offset="55%" stopColor="#1A2232" /><stop offset="100%" stopColor="#3A4658" /></linearGradient>
    <linearGradient id="dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#141A30" /><stop offset="45%" stopColor="#5A4A6A" /><stop offset="75%" stopColor="#E89A5A" /><stop offset="100%" stopColor="#FFE0A8" /></linearGradient>
    <linearGradient id="wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#3A2210" /><stop offset="50%" stopColor="#9A6630" /><stop offset="100%" stopColor="#3A2210" /></linearGradient>
    <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A0406" /><stop offset="55%" stopColor="#3A0E10" /><stop offset="100%" stopColor="#B8501E" /></linearGradient>
    <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2A2420" /><stop offset="100%" stopColor="#120E0C" /></linearGradient>
    <linearGradient id="vine" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#5A4024" /><stop offset="100%" stopColor="#241608" /></linearGradient>
    <radialGradient id="bokeh"><stop offset="0%" stopColor="#FFE8B8" stopOpacity={0.5} /><stop offset="100%" stopColor="#FFE8B8" stopOpacity={0} /></radialGradient>
    <filter id="soft"><feGaussianBlur stdDeviation="8" /></filter>
  </defs>
);
// bokeh de profundidad en primer plano
const Bokeh: React.FC<{ t: number; n?: number; c?: string }> = ({ t, n = 14, c }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = (rnd(i) * 1300 + t * (10 + rnd(i + 1) * 25)) % 1300 - 110, y = rnd(i + 2) * 1920 + Math.sin(t * 0.5 + i) * 30, r = 30 + rnd(i + 3) * 70; return <circle key={i} cx={x} cy={y} r={r} fill={c ?? "url(#bokeh)"} opacity={0.35 + 0.25 * Math.sin(t + i)} />; })}</g>
);
const Rain: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: 90 }, (_, i) => { const x = rnd(i) * 1200 - 60, y = (rnd(i + 5) * 2000 + t * (1400 + rnd(i + 2) * 500)) % 2100 - 100; return <path key={i} d={`M${x} ${y} l -14 60`} stroke="#9AB0D0" strokeWidth={2 + (i % 3)} opacity={0.35} />; })}</g>
);
const CloudBank: React.FC<{ y: number; t: number; c?: string; o?: number; sp?: number }> = ({ y, t, c = "#1E2636", o = 1, sp = 14 }) => (
  <g opacity={o}>{Array.from({ length: 11 }, (_, i) => <ellipse key={i} cx={((i * 140 + t * sp * (1 + (i % 3) * 0.3)) % 1500) - 200} cy={y + (i % 4) * 46 + Math.sin(t * 0.4 + i) * 8} rx={240 + (i % 3) * 70} ry={95 + (i % 2) * 30} fill={c} />)}</g>
);
const Bolt: React.FC<{ t: number; k: number }> = ({ t, k }) => {
  const on = ((t * 0.7 + k) % 3.4) < 0.12;
  if (!on) return null;
  const x0 = 200 + rnd(Math.floor(t * 0.7 + k)) * 700;
  const pts = Array.from({ length: 8 }, (_, i) => `${x0 + (rnd(i + Math.floor(t)) - 0.5) * 120},${i * 110}`).join(" L ");
  return <g><rect width={1080} height={1920} fill="#C8D8FF" opacity={0.18} /><path d={`M${pts}`} stroke="#F0F4FF" strokeWidth={6} fill="none" /><path d={`M${pts}`} stroke="#9AB8FF" strokeWidth={22} fill="none" opacity={0.35} filter="url(#soft)" /></g>;
};
const RB = ["#E8343A", "#F28A2A", "#F6D23A", "#4CBF5A", "#3A8AE0", "#4A4AB8", "#8A4AC8"];
const Rainbow: React.FC<{ cx: number; cy: number; r: number; p?: number; o?: number; w?: number }> = ({ cx, cy, r, p = 1, o = 1, w = 26 }) => {
  const L = Math.PI * r;
  return (
    <g opacity={o}>
      {RB.map((c, i) => { const rr = r - i * w; return <path key={i} d={`M${cx - rr} ${cy} A ${rr} ${rr} 0 0 1 ${cx + rr} ${cy}`} stroke={c} strokeWidth={w + 2} fill="none" strokeDasharray={L} strokeDashoffset={L * (1 - p)} opacity={0.82} />; })}
      <path d={`M${cx - r + 3 * w} ${cy} A ${r - 3 * w} ${r - 3 * w} 0 0 1 ${cx + r - 3 * w} ${cy}`} stroke="#FFFFFF" strokeWidth={w * 7} fill="none" opacity={0.12 * p} filter="url(#soft)" />
    </g>
  );
};
// arco de guerra con la misma forma que el arcoíris
const Bow: React.FC<{ cx: number; cy: number; r: number; o?: number; pull?: number; arrow?: number; up?: boolean }> = ({ cx, cy, r, o = 1, pull = 0, arrow = 0, up = true }) => (
  <g opacity={o}>
    <path d={`M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} stroke="url(#wood)" strokeWidth={46} fill="none" strokeLinecap="round" />
    <path d={`M${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} stroke="#E8B870" strokeWidth={6} fill="none" opacity={0.6} transform="translate(0 -14)" />
    {[-1, 1].map((sd) => <path key={sd} d={`M${cx + sd * r} ${cy} q ${sd * 24} 20 ${sd * 10} 46`} stroke="#3A2210" strokeWidth={30} fill="none" strokeLinecap="round" />)}
    <path d={`M${cx - r} ${cy} L ${cx} ${cy + pull} L ${cx + r} ${cy}`} stroke="#F0E8D8" strokeWidth={6} fill="none" />
    {arrow > 0 ? <g opacity={arrow}><path d={`M${cx} ${cy + pull} L ${cx} ${up ? cy - r - 160 : cy + r}`} stroke="#C8A070" strokeWidth={12} /><path d={`M${cx - 26} ${cy - r - 140} L ${cx} ${cy - r - 210} L ${cx + 26} ${cy - r - 140} Z`} fill="#D8D8E0" />{[-1, 1].map((sd) => <path key={sd} d={`M${cx} ${cy + pull} l ${sd * 26} 50`} stroke={RED} strokeWidth={10} />)}</g> : null}
  </g>
);
const Archer: React.FC<{ x: number; y: number; s: number; t: number; draw: number }> = ({ x, y, s, t, draw }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Fig x={0} y={0} s={1} t={t} arms={0} fill="#06080C" rim="#9AB8FF" />
    <path d="M-30 -300 L 150 -330" stroke="#06080C" strokeWidth={28} strokeLinecap="round" />
    <path d={`M${40 - draw * 90} -290 L 0 -300`} stroke="#06080C" strokeWidth={26} strokeLinecap="round" />
    <path d="M150 -520 Q 260 -330 150 -140" stroke="#3A2210" strokeWidth={14} fill="none" /><path d={`M150 -520 L ${150 - draw * 110} -330 L 150 -140`} stroke="#D8D0C0" strokeWidth={3} fill="none" />
    <path d={`M${150 - draw * 110} -330 L 330 -330`} stroke="#C8A070" strokeWidth={6} /><path d="M330 -342 L 362 -330 L 330 -318 Z" fill="#D8D8E0" />
  </g>
);
const Ark: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-300 0 L 300 0 L 250 90 L -250 90 Z" fill="#4A2E16" stroke="#C8904A" strokeWidth={4} />
    <rect x={-200} y={-90} width={400} height={90} fill="#5A3A1C" stroke="#C8904A" strokeWidth={3} /><path d="M-230 -90 L 0 -170 L 230 -90 Z" fill="#3A2410" />
    <rect x={-30} y={-70} width={60} height={70} fill="#FFD89A" opacity={0.85} />
  </g>
);
const Cross: React.FC<{ x: number; y: number; s: number; glow?: number }> = ({ x, y, s, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle cx={0} cy={-360} r={320} fill="url(#lglow)" opacity={glow} /><rect x={-20} y={-560} width={40} height={580} fill="#140A08" /><rect x={-170} y={-460} width={340} height={34} fill="#140A08" /></g>
);
// enredadera de espinas a lo largo de una curva
const Thorns: React.FC<{ pts: [number, number][]; p?: number; w?: number; seed?: number; c?: string }> = ({ pts, p = 1, w = 14, seed = 0, c = "url(#vine)" }) => {
  const n = Math.max(2, Math.floor(pts.length * p));
  const P = pts.slice(0, n);
  const d = P.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <g>
      <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke="#C8904A" strokeWidth={2} fill="none" opacity={0.5} />
      {P.map(([x, y], i) => { if (i % 3 || i === 0) return null; const [px, py] = P[i - 1]; const ang = Math.atan2(y - py, x - px) + (rnd(i + seed) > 0.5 ? 1.57 : -1.57); const L = w * (1.6 + rnd(i + seed + 3) * 1.4); return <path key={i} d={`M${x - Math.cos(ang - 1.57) * w * 0.4} ${y - Math.sin(ang - 1.57) * w * 0.4} L ${x + Math.cos(ang) * L} ${y + Math.sin(ang) * L} L ${x + Math.cos(ang - 1.57) * w * 0.4} ${y + Math.sin(ang - 1.57) * w * 0.4} Z`} fill="#2A1A0A" stroke="#D8A060" strokeWidth={1.5} strokeOpacity={0.6} />; })}
    </g>
  );
};
const vinePts = (x0: number, y0: number, len: number, ang: number, wav: number, seed: number) => Array.from({ length: 40 }, (_, i) => { const u = i / 39; return [x0 + Math.cos(ang) * len * u + Math.sin(u * 9 + seed) * wav * Math.sin(ang), y0 + Math.sin(ang) * len * u - Math.sin(u * 9 + seed) * wav * Math.cos(ang)] as [number, number]; });
// corona: 3 ramas entrelazadas sobre una elipse, con profundidad
const Crown: React.FC<{ cx: number; cy: number; rx: number; ry: number; t: number; rot?: number; form?: number; gold?: number; half?: "back" | "front" | "all" }> = ({ cx, cy, rx, ry, t, rot = 0, form = 1, gold = 0, half = "all" }) => {
  const strand = (k: number) => Array.from({ length: 90 }, (_, i) => { const a = (i / 89) * Math.PI * 2 * form + rot; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry + Math.sin(a * 5 + k * 2.1) * 14] as [number, number]; });
  const keep = (P: [number, number][]) => half === "all" ? P : P.map(([x, y]) => [x, y] as [number, number]).filter(([, y]) => (half === "back" ? y < cy : y >= cy - 2));
  return (
    <g>
      {gold > 0 ? <ellipse cx={cx} cy={cy} rx={rx * 1.6} ry={ry * 3} fill="url(#lglow)" opacity={gold} /> : null}
      {[0, 1, 2].map((k) => <Thorns key={k} pts={keep(strand(k))} w={half === "back" ? 16 : 22} seed={k * 7} c={gold > 0.5 ? "#C8962E" : "url(#vine)"} />)}
      {gold > 0 ? Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <path key={i} d={`M${cx + Math.cos(a) * rx} ${cy + Math.sin(a) * ry} l ${Math.cos(a) * 60} ${-80 - Math.abs(Math.sin(a)) * 40}`} stroke="#FFE8A8" strokeWidth={6} opacity={gold} strokeLinecap="round" />; }) : null}
    </g>
  );
};
const Soldier: React.FC<{ x: number; y: number; s: number; t: number; face?: 1 | -1; laugh?: number }> = ({ x, y, s, t, face = 1, laugh = 0 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 14) * 4 * laugh}) scale(${s})`}>
    <Fig x={0} y={0} s={1} t={t} face={face} arms={0.2 + laugh * 0.3} fill="#0A0606" rim="#FF8A5A" />
    <path d="M-40 -380 Q 0 -440 40 -380 L 40 -360 L -40 -360 Z" fill="#6A6A70" /><path d="M-8 -440 Q 0 -500 30 -470 Q 10 -450 8 -430 Z" fill={RED} />
    <path d={`M${face * 40} -300 Q ${face * 120} -200 ${face * 60} -40`} stroke="#8A0A12" strokeWidth={30} fill="none" opacity={0.8} />
  </g>
);
const Page: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <path d="M100 760 L 540 830 L 980 760 L 980 1360 L 540 1430 L 100 1360 Z" fill="url(#parch)" /><path d="M540 830 L 540 1430" stroke="#8A6A3A" strokeWidth={6} />
    {[0, 1, 2].map((k) => { const q = cl(p * 3 - k); const x = 540 + 440 * Math.cos(q * Math.PI); return q > 0 && q < 1 ? <path key={k} d={`M540 830 Q ${x} ${790 - 50 * Math.sin(q * Math.PI)} ${x} 770 L ${x} 1370 Q ${x} 1390 540 1430 Z`} fill="#F0E0B8" stroke="#C8A870" strokeWidth={2} /> : null; })}
    {Array.from({ length: 16 }, (_, k) => <rect key={k} x={k < 8 ? 150 : 590} y={880 + (k % 8) * 58} width={340} height={10} rx={5} fill="#8A6A4A" opacity={0.45} />)}
    <text x={760} y={1340} textAnchor="middle" fontFamily="Georgia, serif" fontSize={44} fill="#5A3A1A" opacity={io(p, 0.9, 1)}>3</text>
  </g>
);

// ======================== 1 · EL ARCOÍRIS ES UN ARMA ========================
const WA = merge(words(dar, { "arcoiris": "arcoíris" }));
const A = finder(WA);
export const ZKARCO_TOTAL = Math.round((WA[WA.length - 1].e + 0.5) * FPS);
const SA: Sc[] = [
  // 0 · tormenta: lluvia, relámpagos y un arcoíris que aparece (portada con acción desde el cuadro 0)
  { at: 0, cam: [1.0, 1.16, 0, -60], draw: (lt, t) => { const rb = 0.55 + 0.45 * ease(t, A("arcoiris", 0, 1.2) - 0.2, 1.2); return (<g><rect width={1080} height={1920} fill="url(#storm)" /><Bolt t={t} k={0} /><CloudBank y={180} t={t} c="#0E141E" /><Rainbow cx={540} cy={1500} r={640} p={rb} o={0.95} /><CloudBank y={420} t={t + 7} c="#1A2232" o={0.85} sp={22} /><Rain t={t} /><path d="M-100 1480 Q 300 1420 600 1470 Q 900 1520 1180 1460 L 1180 1920 L -100 1920 Z" fill="#0A0E16" /><Bokeh t={t} n={8} c="#9AB0D0" /></g>); } },
  // 1 · significa arco, el arco de guerra: los colores se apagan y queda un arco de madera; un arquero lo tensa
  { at: A("significa", 1, 9), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => { const m = ease(t, A("significa", 1, 9), 0.9); const arch = ease(t, A("soldados", 0, 12), 0.5); const shot = io(t, A("matar", 0, 13.5), A("matar", 0, 13.5) + 0.5); return (<g><rect width={1080} height={1920} fill="url(#storm)" /><CloudBank y={200} t={t} c="#0E141E" /><Rainbow cx={540} cy={1300} r={560} o={1 - m} /><Bow cx={540} cy={1300} r={560} o={m * (1 - arch)} /><g opacity={arch}><Archer x={300} y={1600} s={1.6} t={t} draw={1 - shot} /></g>{shot > 0 && shot < 1 ? <path d={`M${830 + shot * 400} 1070 l -260 0`} stroke="#FFF4D8" strokeWidth={8} opacity={1 - shot} /> : null}<Rain t={t} o={0.6} /><path d="M-100 1600 L 1180 1600 L 1180 1920 L -100 1920 Z" fill="#06080C" /></g>); } },
  // 2 · Génesis 9: el arca en lo alto, Noé sale a un mundo vacío; el arcoíris se dibuja sobre ellos
  { at: A("genesis", 0, 14), cam: [1.0, 1.15, 0, 40], draw: (lt, t) => { const rb = ease(t, A("arco", 4, 20), 1.6); return (<g><rect width={1080} height={1920} fill="url(#dawn)" /><circle cx={540} cy={1180} r={160} fill="#FFE8B0" opacity={0.8} /><circle cx={540} cy={1180} r={520} fill="url(#lglow)" opacity={0.5} /><Rainbow cx={540} cy={1260} r={600} p={rb} o={0.9} /><CloudBank y={300} t={t} c="#3A3A5A" o={0.6} sp={8} /><path d="M-100 1300 L 300 1050 L 520 1180 L 760 1000 L 1180 1300 L 1180 1920 L -100 1920 Z" fill="#1E1A22" /><Ark x={760} y={990} s={0.55} /><g transform={`translate(${ease(t, A("noe", 0, 16), 2) * -180} 0)`}><Fig x={680} y={1080} s={0.3} t={t} walk={1} fill="#0A0A10" rim="#FFE0A0" /></g>{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={100 + i * 190} cy={1520 + (i % 2) * 120} rx={120} ry={16} fill="#E89A5A" opacity={0.35} />)}<text x={540} y={1780} textAnchor="middle" fontFamily={KFONT} fontWeight={800} fontSize={40} fill={GOLD} opacity={ease(t, A("genesis", 0, 14) + 0.3, 0.5)}>GÉNESIS 9:13</text><Bokeh t={t} n={10} /></g>); } },
  // 3 · fíjate hacia dónde apunta: la cuerda abajo, la flecha nunca a la tierra, siempre hacia el cielo
  { at: A("ahora", 0, 22), cam: [1.12, 1.0, 0, 0], draw: (lt, t) => { const down = ease(t, A("nunca", 0, 24), 0.4), x = ease(t, A("nunca", 0, 24) + 0.5, 0.4), up = ease(t, A("arriba", 0, 26), 0.6); return (<g><rect width={1080} height={1920} fill="url(#dawn)" /><Rainbow cx={540} cy={1250} r={620} /><path d="M-100 1560 Q 540 1480 1180 1560 L 1180 1920 L -100 1920 Z" fill="#1E1A22" /><path d={`M${-80} 1250 L 1160 1250`} stroke="#FFFFFF" strokeWidth={4} strokeDasharray="20 14" opacity={0.6} /><g opacity={down * (1 - up)}><path d="M540 1250 L 540 1640" stroke="#E8E0D0" strokeWidth={16} /><path d="M500 1610 L 540 1700 L 580 1610 Z" fill="#E8E0D0" /><path d={`M420 1440 L ${420 + 240 * x} ${1440 + 240 * x}`} stroke={RED} strokeWidth={22} strokeLinecap="round" /><path d={`M660 1440 L ${660 - 240 * x} ${1440 + 240 * x}`} stroke={RED} strokeWidth={22} strokeLinecap="round" /></g><g opacity={up}><path d={`M540 1250 L 540 ${1250 - 700 * up}`} stroke="#FFF4D8" strokeWidth={14} /><path d={`M508 ${1270 - 700 * up} L 540 ${1190 - 700 * up} L 572 ${1270 - 700 * up} Z`} fill="#FFF4D8" /><circle cx={540} cy={1230 - 700 * up} r={120} fill="url(#lglow)" /></g></g>); } },
  // 4 · como un guerrero que cuelga su arma en la pared, apuntando hacia sí mismo
  { at: A("es", 1, 27), cam: [1.0, 1.12, 0, 60], draw: (lt, t) => { const h = ease(t, A("cuelga", 0, 28), 1.0), me = ease(t, A("si", 2, 31), 0.6); return (<g><rect width={1080} height={1920} fill="url(#stone)" />{Array.from({ length: 30 }, (_, i) => <rect key={i} x={(i % 5) * 230 - 40 + (Math.floor(i / 5) % 2) * 115} y={Math.floor(i / 5) * 160 + 300} width={220} height={150} fill="none" stroke="#3A322C" strokeWidth={4} />)}<circle cx={880} cy={700} r={300} fill="url(#lglow)" opacity={0.35 + 0.05 * Math.sin(t * 9)} /><circle cx={540} cy={640} r={14} fill="#8A7A60" /><g transform={`translate(0 ${(1 - h) * 380})`}><Bow cx={540} cy={760} r={260} arrow={me} up={false} /></g><Fig x={540} y={1760} s={1.4} t={t} arms={h < 1 ? 0.9 : 0.1} fill="#0A0806" rim="#FFB070" /><path d="M450 1250 Q 540 1180 630 1250" stroke="#4A4A50" strokeWidth={40} fill="none" opacity={0.0} /><circle cx={540} cy={1260} r={160} fill={RED} opacity={me * 0.25} filter="url(#soft)" /></g>); } },
  // 5 · que sea yo… siglos después esa flecha cayó sobre su Hijo, en una cruz
  { at: A("dios", 2, 33), cam: [1.0, 1.15, 0, 0], draw: (lt, t) => { const fall = ease(t, A("cayo", 0, 38), 1.2), hit = ease(t, A("cruz", 0, 41), 0.3); return (<g><rect width={1080} height={1920} fill="url(#storm)" /><Stars t={t} n={50} /><Rainbow cx={540} cy={1000} r={480} o={0.45 * (1 - fall)} /><Bow cx={540} cy={1000} r={480} o={0.7 * (1 - fall)} arrow={1 - fall} /><path d="M-100 1650 Q 540 1420 1180 1650 L 1180 1920 L -100 1920 Z" fill="#06080C" /><Cross x={540} y={1500} s={1.1} glow={hit} />{fall > 0 && fall < 1 ? <g><path d={`M540 ${200 + fall * 900} l 0 -320`} stroke="#FFF4D8" strokeWidth={14} /><circle cx={540} cy={200 + fall * 900} r={90} fill="url(#lglow)" /></g> : null}<rect width={1080} height={1920} fill="#FFF4D8" opacity={0.5 * (hit - ease(t, A("cruz", 0, 41) + 0.3, 0.6))} /><Rain t={t} o={0.4} /></g>); } },
  // 6 · por eso, después de la tormenta: amanecer, alguien (tú) mira el arcoíris → empalma con el cuadro 0
  { at: A("por", 1, 43), cam: [1.15, 1.0, 0, -40], draw: (lt, t) => { const g = ease(t, A("arma", 1, 50), 1); return (<g><rect width={1080} height={1920} fill="url(#dawn)" /><circle cx={540} cy={1250} r={200} fill="#FFE8B0" opacity={0.85} /><circle cx={540} cy={1250} r={600} fill="url(#lglow)" opacity={0.5 + g * 0.4} /><Rainbow cx={540} cy={1330} r={640} o={0.85 + g * 0.15} /><CloudBank y={260} t={t} c="#4A4A6A" o={0.5} sp={6} /><rect x={-100} y={1330} width={1300} height={600} fill="#2A2A3E" />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-100 ${1360 + i * 50} L 1180 ${1360 + i * 50}`} stroke="#FFD0A0" strokeWidth={2} opacity={0.2} />)}<Fig x={540} y={1720} s={1.0} t={t} arms={g * 0.4} fill="#0A0A12" rim="#FFE0A8" /><Bokeh t={t} /></g>); } },
];
const SAS = () => [...SA].sort((a, b) => a.at - b.at);
export const ZKArco: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKARCO_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><PDefs /><XDefs /><CDefs /></svg>
      <Stage scenes={SAS()} t={t} />
      <Finish f={f} />
      <Cap t={Math.max(t, WA[0].s)} W={WA} keys={new Set(["arcoiris", "diluvio", "adorno", "hebreo", "arco", "guerra", "matar", "noe", "nubes", "tierra", "arriba", "cielo", "guerrero", "flecha", "yo", "cayo", "hijo", "cruz", "tormenta", "arma", "ti"])} />
      <Audio src={staticFile("zk23/arco.wav")} />
      <Audio src={staticFile("zk/songs/stargazing_ah.mp3")} trimBefore={5 * FPS} volume={(fr) => 0.16 * io(fr / FPS, 0, 0.6) * (1 - io(fr / FPS, T - 0.6, T))} />
    </AbsoluteFill>
  );
};

// ======================== 2 · LA CORONA DE ESPINAS ========================
const WC = merge(words(dco, {}));
const C = finder(WC);
export const ZKCORONA_TOTAL = Math.round((WC[WC.length - 1].e + 0.5) * FPS);
const field = (t: number, grow: number, red = 0) => (
  <g>
    <rect width={1080} height={1920} fill="url(#dusk)" />
    <circle cx={760} cy={1150} r={150} fill="#FFB060" opacity={0.7} /><circle cx={760} cy={1150} r={480} fill="url(#fglow)" opacity={0.5} />
    <path d="M-100 1250 Q 540 1180 1180 1260 L 1180 1920 L -100 1920 Z" fill="#160A08" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${60 + i * 130} ${1300 + (i % 3) * 70} l ${-20 + (i % 2) * 40} 120`} stroke={RED} strokeWidth={5} opacity={red * 0.8} />)}
    {Array.from({ length: 9 }, (_, i) => <Thorns key={i} pts={vinePts(40 + i * 120, 1340 + (i % 3) * 120, 380 + (i % 4) * 60, -1.2 - (i % 3) * 0.25, 26, i)} p={grow} w={10 + (i % 3) * 3} seed={i * 5} />)}
  </g>
);
const SC: Sc[] = [
  // 0 · primer plano de la corona girando, gotas de luz; detrás, soldados que se burlan (portada)
  { at: 0, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => { const sol = ease(t, C("burla", 0, 3), 0.8); return (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={1000} r={600} fill="url(#rglow)" opacity={0.45} /><g opacity={sol * 0.8}><Soldier x={170} y={1800} s={1.1} t={t} laugh={1} /><Soldier x={910} y={1800} s={1.1} t={t + 1} face={-1} laugh={1} /></g><Crown cx={540} cy={1000} rx={360} ry={130} t={t} rot={t * 0.5} />{Array.from({ length: 3 }, (_, i) => <circle key={i} cx={360 + i * 180} cy={1110 + ((t * 120 + i * 200) % 500)} r={9} fill="#C8141C" opacity={0.85} />)}<Bokeh t={t} n={8} /></g>); } },
  // 1 · las espinas aparecen mucho antes, en la tercera página de la Biblia
  { at: C("pero", 0, 5), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => { const p = ease(t, C("tercera", 0, 8), 1.0); return (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={1080} r={600} fill="url(#lglow)" opacity={0.3} /><Page t={t} p={p} /><g opacity={io(p, 0.9, 1)}><Thorns pts={vinePts(620, 1250, 300, -0.5, 18, 2)} w={9} /></g><Bokeh t={t} n={8} /></g>); } },
  // 2 · Génesis 3: Adán come del árbol; la tierra se agrieta y brotan espinos y cardos
  { at: C("genesis", 0, 10), cam: [1.0, 1.15, 0, 60], draw: (lt, t) => { const eat = ease(t, C("come", 0, 11), 0.6), crack = ease(t, C("maldita", 0, 13), 0.8), grow = ease(t, C("espinos", 0, 16), 2.2); return (<g>{field(t, grow, crack)}<g opacity={1 - grow * 0.6}><path d="M820 1250 Q 800 1000 830 860 L 870 860 Q 890 1000 880 1250 Z" fill="#1A0E08" /><circle cx={850} cy={760} r={190} fill="#1E2A16" /><circle cx={720} cy={830} r={110} fill="#1E2A16" /><circle cx={980} cy={830} r={110} fill="#1E2A16" /><circle cx={780} cy={880} r={20} fill={RED} opacity={1 - eat} /></g><Fig x={560} y={1330} s={0.9} t={t} arms={eat * 0.5} fill="#0A0606" rim="#FFB070" /><circle cx={620 + eat * -30} cy={1010 - eat * 20} r={20} fill={RED} opacity={eat * (1 - crack)} /><text x={540} y={1820} textAnchor="middle" fontFamily={KFONT} fontWeight={800} fontSize={40} fill={GOLD} opacity={ease(t, C("genesis", 0, 10) + 0.3, 0.5)}>GÉNESIS 3:17-18</text></g>); } },
  // 3 · la primera señal de que algo se rompió… cada espina, una cicatriz del mundo (la cámara sube sobre el campo)
  { at: C("las", 1, 19), cam: [1.0, 1.25, 0, -260], draw: (lt, t) => (<g>{field(t, 1, 0.4)}<g transform="translate(540 1050)"><circle r={200} fill="url(#rglow)" opacity={0.5} /><Thorns pts={vinePts(-260, 60, 520, -0.15, 30, 9)} w={22} seed={3} /></g><Bokeh t={t} n={10} /></g>) },
  // 4 · soldados romanos se burlan; trenzan las ramas y se las clavan en la cabeza
  { at: C("miles", 0, 26), cam: [1.0, 1.12, 0, 40], draw: (lt, t) => { const form = ease(t, C("trenzan", 0, 31), 1.6), down = ease(t, C("clavan", 0, 33), 0.5); return (<g><rect width={1080} height={1920} fill="url(#stone)" />{[120, 960].map((x, k) => <rect key={k} x={x - 60} y={300} width={120} height={1400} fill="#2A2420" stroke="#4A3C30" strokeWidth={4} />)}<circle cx={540} cy={800} r={520} fill="url(#fglow)" opacity={0.35} /><Soldier x={230} y={1700} s={1.0} t={t} laugh={1} /><Soldier x={850} y={1700} s={1.0} t={t + 2} face={-1} laugh={1} /><path d="M400 1700 L 400 1300 Q 540 1240 680 1300 L 680 1700 Z" fill="#4A1040" /><Fig x={540} y={1700} s={1.0} t={t} fill="#0A0606" rim="#FFB070" /><g transform={`translate(0 ${(1 - down) * -420})`}><Crown cx={540} cy={1340 - 0} rx={110 * (0.6 + 0.4 * form)} ry={34} t={t} form={form} /></g><rect width={1080} height={1920} fill={RED} opacity={0.35 * (down - ease(t, C("clavan", 0, 33) + 0.5, 0.6))} /></g>); } },
  // 5 · sin saberlo, la maldición de Adán sobre la cabeza de Jesús: la enredadera del campo sube hasta la corona
  { at: C("ellos", 0, 35), cam: [1.0, 1.08, 0, 0], draw: (lt, t) => { const v = ease(t, C("maldicion", 0, 37), 1.6), debt = ease(t, C("como", 1, 41), 0.6); return (<g><rect width={1080} height={1920} fill="url(#dusk)" /><g opacity={1 - debt}><Thorns pts={Array.from({ length: 40 }, (_, i) => { const u = i / 39; return [80 + u * 460, 1700 - u * 560 + Math.sin(u * 10) * 40] as [number, number]; })} p={v} w={16} /><Fig x={540} y={1650} s={1.25} t={t} fill="#0A0606" rim="#FFB070" /><Crown cx={540} cy={1180} rx={100} ry={30} t={t} /></g><g opacity={debt}><Fig x={540} y={1700} s={1.3} t={t} walk={0.4} fill="#0A0606" rim="#FFB070" /><g transform="translate(540 1180) rotate(-6)"><rect x={-200} y={-120} width={400} height={110} rx={14} fill="url(#parch)" /><text x={0} y={-48} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={64} fill="#6A0A12">DEUDA</text></g>{[-1, 1].map((sd) => [0, 1, 2].map((k) => <Fig key={`${sd}${k}`} x={540 + sd * (280 + k * 120)} y={1760 + k * 30} s={0.6} t={t + k} face={sd > 0 ? -1 : 1} fill="#140A0A" rim="#8A5A40" />))}</g></g>); } },
  // 6 · Gálatas 3:13 → la corona, de cerca, se vuelve oro: coronada y vencida (empalma con el cuadro 0)
  { at: C("galatas", 0, 44), cam: [1.0, 1.15, 0, 0], draw: (lt, t) => { const sc = io(t, C("galatas", 0, 44), C("galatas", 0, 44) + 0.3) * (1 - ease(t, C("por", 3, 48), 0.4)), gold = ease(t, C("coronada", 0, 55), 1.0); return (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={1000} r={600} fill={gold > 0.3 ? "url(#lglow)" : "url(#rglow)"} opacity={0.45 + gold * 0.4} /><g opacity={1 - sc}><Crown cx={540} cy={1000} rx={360} ry={130} t={t} rot={t * 0.5} gold={gold} /></g><g opacity={sc}><Scroll txt={["«Cristo nos redimió…", "hecho por nosotros", "maldición»"]} ref_="GÁLATAS 3:13" on={sc} /></g><Bokeh t={t} n={10} /></g>); } },
];
const SCS = () => [...SC].sort((a, b) => a.at - b.at);
export const ZKCorona: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKCORONA_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><PDefs /><XDefs /><CDefs /></svg>
      <Stage scenes={SCS()} t={t} />
      <Finish f={f} />
      <Cap t={Math.max(t, WC[0].s)} W={WC} keys={new Set(["corona", "espinas", "burla", "biblia", "genesis", "adan", "maldita", "espinos", "rompio", "cicatriz", "rey", "cabeza", "maldicion", "jesus", "deuda", "dolor", "herida", "coronada", "vencida"])} />
      <Audio src={staticFile("zk23/corona.wav")} />
      <Audio src={staticFile("zk/songs/stargazing_ah.mp3")} trimBefore={75 * FPS} volume={(fr) => 0.16 * io(fr / FPS, 0, 0.6) * (1 - io(fr / FPS, T - 0.6, T))} />
    </AbsoluteFill>
  );
};
void LightPerson;
