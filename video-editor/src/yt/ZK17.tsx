import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame, getInputProps } from "remotion";
import dg from "../../public/zk17/gehena.json";
import dl from "../../public/zk17/lucifer.json";
import { FPS, KFONT } from "../kit/Kit";
import { rnd } from "./Kit";

// ZK · estilo 2 (curiosidades épicas + Dark). Una escena nueva por frase, algo moviéndose cada segundo,
// subtítulo arriba con recuadro rojo, sin CTA (el final empalma con el inicio), portada = cuadro 0 sin texto.
const RED = "#D30F17", GOLD = "#E2B85A", FIRE1 = "#B80A12", FIRE2 = "#FF3A1A", FIRE3 = "#FFB060", SIL = "#050203", RIM = "#FF3A30";
const cl = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const io = (v: number, a: number, b: number) => { const p = cl((v - a) / (b - a)); return p * p * (3 - 2 * p); };
type Wd = { w: string; s: number; e: number };
const words = (d: unknown, fix: Record<string, string> = {}): Wd[] =>
  (d as { chunks: { text: string; timestamp: [number, number] }[] }).chunks.map((c) => { const w = c.text.trim(); const k = w.replace(/[^\wáéíóúñÁÉÍÓÚÑ]/g, ""); return { w: fix[k] ? w.replace(k, fix[k]) : w, s: c.timestamp[0], e: c.timestamp[1] }; });
const nrm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const finder = (W: Wd[]) => (k: string, nth = 0, d = 0) => W.filter((w) => nrm(w.w).startsWith(nrm(k)))[nth]?.s ?? d;

// ---------- piezas ----------
const Defs = () => (
  <defs>
    <linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#06030A" /><stop offset="55%" stopColor="#2A0812" /><stop offset="100%" stopColor="#A0141A" /></linearGradient>
    <linearGradient id="dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A2A3A" /><stop offset="70%" stopColor="#7A4A30" /><stop offset="100%" stopColor="#E8A060" /></linearGradient>
    <radialGradient id="fglow"><stop offset="0%" stopColor={FIRE2} stopOpacity={0.85} /><stop offset="100%" stopColor={FIRE1} stopOpacity={0} /></radialGradient>
    <radialGradient id="lglow"><stop offset="0%" stopColor="#FFF4D8" stopOpacity={1} /><stop offset="35%" stopColor={GOLD} stopOpacity={0.6} /><stop offset="100%" stopColor={GOLD} stopOpacity={0} /></radialGradient>
    <linearGradient id="bronze" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#3A2410" /><stop offset="45%" stopColor="#9A6A30" /><stop offset="100%" stopColor="#1A0E06" /></linearGradient>
    <linearGradient id="parch" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#E8D6AC" /><stop offset="100%" stopColor="#C8A870" /></linearGradient>
    <filter id="b6"><feGaussianBlur stdDeviation="6" /></filter>
    <filter id="b20"><feGaussianBlur stdDeviation="20" /></filter>
  </defs>
);
const Stars: React.FC<{ t: number; n?: number; h?: number }> = ({ t, n = 120, h = 1100 }) => <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 40) * h} r={0.8 + rnd(i + 7) * 2} fill="#fff" opacity={(0.25 + 0.6 * rnd(i + 2)) * (0.7 + 0.3 * Math.sin(t * 3 + i))} />)}</g>;
const Embers: React.FC<{ t: number; n?: number; c?: string }> = ({ t, n = 45, c = FIRE3 }) => <g>{Array.from({ length: n }, (_, i) => { const life = (t * (0.22 + rnd(i) * 0.3) + rnd(i + 9)) % 1; return <circle key={i} cx={rnd(i + 3) * 1080 + Math.sin(t * 2 + i) * 24} cy={1800 - life * 1500} r={2 + rnd(i + 5) * 4} fill={c} opacity={(1 - life) * 0.9} />; })}</g>;
const Flames: React.FC<{ x0: number; x1: number; y: number; h: number; t: number; n?: number }> = ({ x0, x1, y, h, t, n = 16 }) => (
  <g>
    <ellipse cx={(x0 + x1) / 2} cy={y - h * 0.3} rx={(x1 - x0) * 0.6} ry={h * 0.9} fill="url(#fglow)" />
    {Array.from({ length: n }, (_, k) => {
      const x = x0 + (k / (n - 1)) * (x1 - x0), hh = h * (0.5 + rnd(k) * 0.7), ph = t * (4 + rnd(k + 1) * 3) + k;
      return <g key={k}><path d={`M${x - 24} ${y} Q ${x - 30 + Math.sin(ph) * 10} ${y - hh * 0.55} ${x + Math.sin(ph * 1.3) * 12} ${y - hh} Q ${x + 26} ${y - hh * 0.45} ${x + 24} ${y} Z`} fill={k % 3 ? FIRE2 : FIRE3} opacity={0.85} /><path d={`M${x - 10} ${y} Q ${x - 12} ${y - hh * 0.3} ${x + Math.sin(ph * 1.7) * 6} ${y - hh * 0.5} Q ${x + 12} ${y - hh * 0.25} ${x + 10} ${y} Z`} fill="#FFE8B0" opacity={0.7} /></g>;
    })}
  </g>
);
// silueta humana con borde de luz: crown, armsUp, kneel, child
const Fig: React.FC<{ x: number; y: number; s: number; crown?: boolean; arms?: number; t: number; rim?: string; fill?: string; walk?: number; child?: boolean; face?: 1 | -1 }> = ({ x, y, s, crown, arms = 0, t, rim = RIM, fill = SIL, walk = 0, child, face = 1 }) => {
  const sw = walk ? Math.sin(t * 8) * 14 : 0, sc = child ? 0.6 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sc * face} ${s * sc})`}>
      <ellipse cx={0} cy={4} rx={70} ry={10} fill="rgba(0,0,0,0.5)" />
      <path d={`M-58 0 Q -66 -160 -52 -260 Q -40 -300 0 -306 Q 40 -300 52 -260 Q 66 -160 ${58 + sw * 0.3} 0 Z`} fill={fill} />
      <path d={`M52 -260 Q 66 -160 ${58 + sw * 0.3} 0`} stroke={rim} strokeWidth={4} fill="none" />
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 46} -270 Q ${sd * (70 + arms * 20)} ${-200 - arms * 120} ${sd * (60 + arms * 40)} ${-130 - arms * 230}`} stroke={fill} strokeWidth={26} strokeLinecap="round" fill="none" />)}
      <rect x={-14} y={-326} width={28} height={26} fill={fill} />
      <circle cx={0} cy={-352} r={34} fill={fill} />
      <path d="M26 -372 Q 36 -352 26 -330" stroke={rim} strokeWidth={4} fill="none" />
      {crown ? <path d="M-34 -380 L -38 -414 L -18 -394 L 0 -424 L 18 -394 L 38 -414 L 34 -380 Z" fill={GOLD} /> : null}
    </g>
  );
};
const Moloch: React.FC<{ x: number; y: number; s: number; t: number; heat: number }> = ({ x, y, s, t, heat }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={300} ry={40} fill="rgba(0,0,0,0.6)" />
    <rect x={-240} y={-140} width={480} height={140} fill="#1A0E0A" /><rect x={-240} y={-140} width={480} height={14} fill="#3A2418" />
    <path d="M-170 -140 L 170 -140 L 140 -700 L -140 -700 Z" fill="url(#bronze)" />
    <circle cx={0} cy={-360} r={86} fill="#1A0606" />
    <circle cx={0} cy={-360} r={80} fill="url(#fglow)" opacity={0.4 + heat * 0.6} />
    <path d={`M-40 -320 Q 0 ${-420 - Math.sin(t * 12) * 14} 40 -320 Z`} fill={FIRE3} opacity={heat} />
    <path d="M-140 -620 Q -300 -580 -330 -470 L -270 -450 Q -240 -530 -130 -560 Z M 140 -620 Q 300 -580 330 -470 L 270 -450 Q 240 -530 130 -560 Z" fill="url(#bronze)" />
    <path d="M-100 -700 L 100 -700 L 80 -880 Q 0 -930 -80 -880 Z" fill="url(#bronze)" />
    <path d="M-80 -870 Q -230 -930 -240 -1060 Q -170 -960 -70 -900 Z M 80 -870 Q 230 -930 240 -1060 Q 170 -960 70 -900 Z" fill="#2A1A0C" />
    <circle cx={-36} cy={-800} r={12} fill={RED} opacity={0.5 + 0.5 * heat} /><circle cx={36} cy={-800} r={12} fill={RED} opacity={0.5 + 0.5 * heat} />
    <path d="M140 -700 L 170 -140" stroke={RIM} strokeWidth={6} />
  </g>
);
const Walls: React.FC<{ y: number; c?: string }> = ({ y, c = "#2A161C" }) => (
  <g>
    <ellipse cx={540} cy={y - 150} rx={700} ry={260} fill="url(#fglow)" opacity={0.45} />
    <rect x={-100} y={y - 120} width={1300} height={130} fill={c} />
    {Array.from({ length: 26 }, (_, i) => <rect key={i} x={-100 + i * 52} y={y - 150} width={30} height={34} fill={c} />)}
    {[180, 520, 860].map((x, i) => <g key={i}><rect x={x - 50} y={y - 260} width={100} height={150} fill={c} />{Array.from({ length: 4 }, (_, k) => <rect key={k} x={x - 50 + k * 28} y={y - 286} width={18} height={30} fill={c} />)}<rect x={x - 12} y={y - 220} width={24} height={36} fill={FIRE3} opacity={0.6} /></g>)}
    <path d={`M540 ${y - 420} L 620 ${y - 260} L 460 ${y - 260} Z`} fill={c} /><rect x={470} y={y - 260} width={140} height={150} fill={c} />
    <path d={`M-100 ${y - 120} L 1200 ${y - 120}`} stroke={RIM} strokeWidth={3} opacity={0.6} />
  </g>
);
const Scroll: React.FC<{ txt: string[]; ref_: string; on: number }> = ({ txt, ref_, on }) => {
  const h = 70 + txt.length * 62;
  return (
    <g transform={`translate(540 960) scale(${0.85 + on * 0.15})`} opacity={cl(on * 1.5)}>
      <rect x={-380} y={-h / 2 * on} width={760} height={h * on} fill="url(#parch)" />
      <rect x={-400} y={-h / 2 * on - 26} width={800} height={34} rx={17} fill="#6A4A2A" /><rect x={-400} y={h / 2 * on - 8} width={800} height={34} rx={17} fill="#6A4A2A" />
      <g opacity={io(on, 0.6, 1)}>
        {txt.map((l, i) => <text key={i} x={0} y={-h / 2 + 70 + i * 62} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={46} fill="#3A1A0A">{l}</text>)}
        <text x={0} y={h / 2 - 22} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={34} fill="#7A0A12">{ref_}</text>
      </g>
    </g>
  );
};
const Ground: React.FC<{ y: number; c?: string }> = ({ y, c = "#0A0406" }) => <rect x={-200} y={y} width={1480} height={1200} fill={c} />;

// ---------- motor de escenas ----------
type Sc = { at: number; draw: (lt: number, t: number) => React.ReactNode; cam?: [number, number, number, number] }; // cam: z0,z1,dx,dy
const Stage: React.FC<{ scenes: Sc[]; t: number }> = ({ scenes, t }) => {
  let i = 0;
  while (i < scenes.length - 1 && t >= scenes[i + 1].at) i++;
  const cur = scenes[i], nxt = scenes[i + 1];
  const dur = (nxt?.at ?? cur.at + 5) - cur.at, lt = t - cur.at;
  const cam = (sc: Sc, l: number, d: number) => { const [z0, z1, dx, dy] = sc.cam ?? [1.0, 1.12, 0, 0]; const u = io(l, 0, Math.max(d, 0.5)); const z = z0 + (z1 - z0) * u; return `translate(${540 + dx * u} ${960 + dy * u}) scale(${z}) translate(-540 -960)`; };
  const prev = scenes[i - 1], fade = i > 0 ? 1 - io(lt, 0, 0.35) : 0;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <Defs />
      <g transform={cam(cur, lt, dur)}>{cur.draw(lt, t)}</g>
      {prev && fade > 0 ? <g opacity={fade} transform={cam(prev, t - prev.at, cur.at - prev.at)}>{prev.draw(t - prev.at, t)}</g> : null}
      {i > 0 ? <rect width={1080} height={1920} fill="#FFD8A0" opacity={(1 - io(lt, 0, 0.18)) * 0.18} /> : null}
    </svg>
  );
};
const Cap: React.FC<{ t: number; W: Wd[]; keys: Set<string> }> = ({ t, W, keys }) => {
  const groups: Wd[][] = [];
  // Regla 16 dic.: si el video abre con pregunta, el cuadro 1 muestra la PREGUNTA COMPLETA (un solo bloque, encendida).
  const q = W[0]?.w.startsWith("¿") ? W.findIndex((w) => /\?$/.test(w.w)) : -1;
  const qOpen = !!getInputProps().qFull && q >= 0 && q < 16;
  W.forEach((w, wi) => { const g = groups[groups.length - 1]; if (qOpen && wi <= q) { if (!g) groups.push([w]); else g.push(w); return; } if (!g || (qOpen && wi === q + 1) || g.length >= 4 || /[?.,:!…]$/.test(g[g.length - 1].w) || w.s - g[g.length - 1].e > 0.3) groups.push([w]); else g.push(w); });
  const g = groups.find((x, i) => t >= x[0].s - 0.05 && t < (groups[i + 1]?.[0].s ?? 999) - 0.05);
  if (!g || t > W[W.length - 1].e + 0.6) return null;
  return (
    <div style={{ position: "absolute", top: 330, left: 70, right: 70, textAlign: "center", fontFamily: KFONT, fontWeight: 600, fontSize: 64, lineHeight: 1.25, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,0.9)" }}>
      {g.map((w, i) => { const on = t >= w.s - 0.05 || (qOpen && g === groups[0]), k = on && keys.has(nrm(w.w)); return <React.Fragment key={i}>{i ? " " : ""}<span style={{ opacity: on ? 1 : 0.35, fontWeight: k ? 800 : 600, background: k ? RED : undefined, padding: k ? "0 12px" : undefined, borderRadius: 6 }}>{w.w}</span></React.Fragment>; })}
    </div>
  );
};
const Finish: React.FC<{ f: number }> = ({ f }) => (
  <>
    <svg width={1080} height={1920} style={{ position: "absolute", mixBlendMode: "overlay", opacity: 0.2 }}>
      <filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 8} /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width={1080} height={1920} filter="url(#gr)" />
    </svg>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.62) 100%)" }} />
  </>
);

// ======================== VIDEO 1 · GEHENA ========================
const WG = words(dg, { Hinnom: "Hinom", Moloch: "Moloc", "pícnic": "picnic" });
const FG = finder(WG);
export const ZKGEH_TOTAL = Math.round((WG[WG.length - 1].e + 0.3) * FPS);
const valleyNight = (t: number, heat = 1) => (
  <g>
    <rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} n={80} h={700} />
    <path d="M-100 1100 Q 200 860 420 1180 L 660 1180 Q 880 860 1180 1100 L 1180 1920 L -100 1920 Z" fill="#0C0608" />
    <path d="M-100 1100 Q 200 860 420 1180 M 660 1180 Q 880 860 1180 1100" stroke={RIM} strokeWidth={4} fill="none" opacity={0.6 * heat} />
    <ellipse cx={540} cy={1200} rx={520} ry={200} fill="url(#fglow)" opacity={0.9 * heat} />
    <Flames x0={240} x1={840} y={1230} h={230 * heat} t={t} n={16} />
  </g>
);
const SG: Sc[] = [
  // 0 · Jesús hablando del infierno: figura en lo alto señalando el valle en llamas
  { at: 0, cam: [1.0, 1.18, 0, 60], draw: (lt, t) => (<g>{valleyNight(t)}<Ground y={1500} c="#140608" /><path d="M-200 1500 Q 300 1440 700 1500" stroke={RIM} strokeWidth={4} fill="none" /><Fig x={300} y={1500} s={1.5} t={t} arms={0.5 + 0.1 * Math.sin(t * 3)} rim={GOLD} /><Embers t={t} /></g>) },
  // 1 · un lugar real: mapa / Jerusalén y el valle marcado
  { at: FG("existia", 0, 3), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0406" /><Walls y={980} /><path d="M120 1260 Q 540 1420 960 1260" stroke={RED} strokeWidth={10} fill="none" strokeDasharray={1000} strokeDashoffset={1000 * (1 - io(lt, 0.2, 1.4))} /><circle cx={540} cy={1340} r={40 + Math.sin(t * 6) * 6} fill="none" stroke={RED} strokeWidth={5} opacity={io(lt, 1.2, 1.6)} /><text x={540} y={1450} textAnchor="middle" fontFamily={KFONT} fontWeight={800} fontSize={58} fill="#fff" opacity={io(lt, 1.3, 1.7)}>JERUSALÉN</text><Embers t={t} n={20} /></g>) },
  // 2 · Gehena: nombre que aparece en hebreo sobre el valle
  { at: FG("gehena", 0, 5), cam: [1.0, 1.12, 0, -40], draw: (lt, t) => (<g>{valleyNight(t)}<text x={540} y={760} textAnchor="middle" fontFamily="Georgia, serif" fontSize={170} fill={GOLD} opacity={io(lt, 0.1, 0.6)} style={{ filter: "drop-shadow(0 0 20px rgba(226,184,90,0.6))" }}>גיהנום</text><Embers t={t} /></g>) },
  // 3 · valle de Hinom al lado de Jerusalén: cámara recorre el valle
  { at: FG("valle", 0, 7), cam: [1.25, 1.0, -120, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} n={60} h={600} /><Walls y={900} /><path d="M-100 1080 Q 540 1500 1180 1080 L 1180 1920 L -100 1920 Z" fill="#0C0608" /><Flames x0={300} x1={780} y={1330} h={90} t={t} n={12} /><Embers t={t} /></g>) },
  // 4 · peor que cualquier película: estatua de Moloc se enciende
  { at: FG("peor", 0, 10), cam: [1.0, 1.15, 0, 80], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Ground y={1560} /><Moloch x={540} y={1560} s={1.0} t={t} heat={io(lt, 0.2, 1.4)} /><Embers t={t} /></g>) },
  // 5 · dos reyes, Acaz y Manasés: dos siluetas coronadas avanzan hacia la estatua
  { at: FG("dos", 0, 12), cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Ground y={1560} /><Moloch x={540} y={1560} s={0.7} t={t} heat={1} /><Fig x={160 + io(lt, 0, 3) * 90} y={1620} s={1.0} crown t={t} walk={1} /><Fig x={920 - io(lt, 0, 3) * 90} y={1620} s={1.0} crown t={t} walk={1} face={-1} /><text x={250} y={1720} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={40} fill={GOLD} opacity={io(lt, 0.6, 1)}>ACAZ</text><text x={830} y={1720} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={40} fill={GOLD} opacity={io(lt, 1.2, 1.6)}>MANASÉS</text><Embers t={t} /></g>) },
  // 6 · quemaron a sus propios hijos: el niño frente al fuego (silueta, sin violencia gráfica)
  { at: FG("quemaron", 0, 15), cam: [1.0, 1.25, 0, 120], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0204" /><circle cx={540} cy={1100} r={600} fill="url(#fglow)" opacity={0.7 + 0.3 * Math.sin(t * 6)} /><Ground y={1560} /><Moloch x={540} y={1560} s={0.9} t={t} heat={1} /><Fig x={410} y={1600} s={1.0} t={t} child rim={FIRE3} /><Fig x={300} y={1600} s={1.1} crown t={t} rim={FIRE3} arms={0.3} /><Embers t={t} n={60} /></g>) },
  // 7 · ofrenda a Moloc: nombre en bronce
  { at: FG("ofrenda", 0, 18), cam: [1.2, 1.05, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0204" /><Moloch x={540} y={1720} s={1.4} t={t} heat={1} /><text x={540} y={760} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={150} fill={GOLD} opacity={io(lt, 0.2, 0.6)} style={{ filter: "drop-shadow(0 0 24px rgba(255,90,40,0.7))" }}>MOLOC</text><Embers t={t} n={60} /></g>) },
  // 8 · Jeremías: el valle de la matanza (rollo)
  { at: FG("jeremias", 0, 20), cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g>{valleyNight(t, 0.6)}<rect width={1080} height={1920} fill="rgba(0,0,0,0.4)" /><Scroll txt={["«Lo llamarán", "el valle", "de la matanza»"]} ref_="JEREMÍAS 7:32" on={io(lt, 0.1, 0.8)} /><Embers t={t} n={25} /></g>) },
  // 9 · Josías lo maldijo: rey rompe la estatua
  { at: FG("josias", 0, 24), cam: [1.1, 1.0, 0, 0], draw: (lt, t) => { const br = io(lt, 0.8, 1.6); return (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Ground y={1560} /><g transform={`translate(540 1560) rotate(${br * 18}) translate(-540 -1560)`} opacity={1 - br * 0.5}><Moloch x={540} y={1560} s={0.8} t={t} heat={1 - br} /></g>{Array.from({ length: 14 }, (_, k) => <rect key={k} x={480 + (rnd(k) - 0.5) * 500 * br} y={1300 + rnd(k + 2) * 200 + br * br * 200} width={30 + rnd(k) * 40} height={20 + rnd(k + 1) * 30} fill="url(#bronze)" opacity={br} />)}<Fig x={220} y={1640} s={1.15} crown t={t} arms={io(lt, 0, 0.8)} rim={GOLD} /><Embers t={t} n={20} /></g>); } },
  // 10 · Jesús no inventó un lugar: señaló ese valle
  { at: FG("castigo", 0, 27), cam: [1.0, 1.2, 80, 0], draw: (lt, t) => (<g>{valleyNight(t)}<Ground y={1500} /><Fig x={260} y={1500} s={1.2} t={t} arms={io(lt, 0.8, 1.4) * 0.8} rim={GOLD} /><path d={`M330 1080 L ${330 + io(lt, 1, 1.8) * 230} ${1080 + io(lt, 1, 1.8) * 120}`} stroke={GOLD} strokeWidth={6} strokeDasharray="14 10" opacity={io(lt, 1, 1.4)} /><Embers t={t} /></g>) },
  // 11 · el fuego nunca se apaga (Marcos 9:48)
  { at: FG("gusano", 0, 31), cam: [1.0, 1.3, 0, 200], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#0A0204" /><Flames x0={-60} x1={1140} y={1500} h={420 + Math.sin(t * 3) * 40} t={t} n={20} /><Embers t={t} n={80} /><text x={540} y={1700} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={40} fill={GOLD} opacity={io(lt, 0.6, 1)}>MARCOS 9:48</text></g>) },
  // 12 · once veces: contador 1→11
  { at: FG("menciono", 0, 35), cam: [1.15, 1.0, 0, 0], draw: (lt, t) => { const n = Math.min(11, Math.max(1, Math.round(11 * io(lt, 0.2, 1.8)))); return (<g><rect width={1080} height={1920} fill="#0A0204" /><circle cx={540} cy={960} r={420} fill="url(#fglow)" opacity={0.5} />{Array.from({ length: n }, (_, k) => <path key={k} d={`M${200 + (k % 6) * 136} ${1300 + Math.floor(k / 6) * 140} l -18 0 q -8 -50 18 -90 q 26 40 18 90 z`} fill={FIRE2} />)}<text x={540} y={1060} textAnchor="middle" fontFamily={KFONT} fontWeight={800} fontSize={300} fill="#fff">{n}</text><text x={540} y={1150} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={54} fill={GOLD}>VECES</text></g>); } },
  // 13 · ese valle todavía existe: transición del fuego al día
  { at: FG("todavia", 0, 40), cam: [1.0, 1.1, 0, 0], draw: (lt, t) => { const d = io(lt, 0.3, 1.8); return (<g><rect width={1080} height={1920} fill="url(#nsky)" /><rect width={1080} height={1920} fill="url(#dsky)" opacity={d} /><Walls y={900} c={d > 0.5 ? "#5A4A3A" : "#0C0608"} /><path d="M-100 1080 Q 540 1500 1180 1080 L 1180 1920 L -100 1920 Z" fill={d > 0.5 ? "#3A5A2A" : "#0C0608"} /><g opacity={1 - d}><Flames x0={300} x1={780} y={1330} h={90} t={t} n={12} /></g></g>); } },
  // 14 · hoy es un parque: familias haciendo picnic, árboles
  { at: FG("parque", 0, 43), cam: [1.0, 1.15, 0, 60], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#dsky)" /><Walls y={880} c="#6A5A48" /><path d="M-100 1040 Q 540 1440 1180 1040 L 1180 1920 L -100 1920 Z" fill="#3E6A30" />{[140, 900, 640].map((x, k) => <g key={k}><rect x={x - 12} y={1180} width={24} height={160} fill="#3A2A1A" /><circle cx={x} cy={1160} r={90 + Math.sin(t * 2 + k) * 4} fill="#2A5A24" /></g>)}<rect x={360} y={1430} width={260} height={90} rx={8} fill="#D84A4A" transform="skewX(-12)" />{[380, 470, 560].map((x, k) => <Fig key={k} x={x} y={1440} s={0.55} t={t + k} child={k === 1} arms={k === 1 ? 0.6 + 0.4 * Math.sin(t * 5) : 0} fill="#2A2228" rim="#FFE0A0" />)}<circle cx={760 + Math.sin(t * 3) * 120} cy={1380 - Math.abs(Math.sin(t * 6)) * 80} r={18} fill="#fff" /></g>) },
  // 15 · el mismo lugar que Jesús escogió → vuelve al cuadro 0 (bucle)
  { at: FG("mismo", 0, 47), cam: [1.15, 1.0, 0, 60], draw: (lt, t) => { const n = io(lt, 0.4, 2.4); return (<g><rect width={1080} height={1920} fill="url(#dsky)" /><rect width={1080} height={1920} fill="url(#nsky)" opacity={n} /><Stars t={t} n={80} h={700} /><path d="M-100 1100 Q 200 860 420 1180 L 660 1180 Q 880 860 1180 1100 L 1180 1920 L -100 1920 Z" fill={n > 0.5 ? "#0C0608" : "#3E6A30"} /><g opacity={n}><Flames x0={380} x1={700} y={1210} h={120} t={t} n={10} /></g><Ground y={1500} c="#140608" /><Fig x={300} y={1500} s={1.5} t={t} arms={0.5} rim={GOLD} /><Embers t={t} n={Math.round(45 * n)} /></g>); } },
];
export const ZKGehena: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKGEH_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Stage scenes={SG} t={t} />
      <Finish f={f} />
      {f > 1 ? <Cap t={t} W={WG} keys={new Set(["infierno", "gehena", "jerusalen", "hijos", "moloc", "matanza", "maldijo", "fuego", "once", "existe", "parque", "picnic"])} /> : null}
      <Audio src={staticFile("zk17/gehena.wav")} />
      <Audio src={staticFile("zk/songs/short2_ah.mp3")} trimBefore={80 * FPS} volume={(fr) => 0.26 * (1 - io(fr / FPS, T - 0.4, T))} />
    </AbsoluteFill>
  );
};

// ======================== VIDEO 2 · LUCIFER ========================
const WL = words(dl, { Helel: "Helel" });
const FL = finder(WL);
export const ZKLUC_TOTAL = Math.round((WL[WL.length - 1].e + 0.3) * FPS);
const Ziggurat: React.FC<{ y: number }> = ({ y }) => (
  <g>{[0, 1, 2, 3, 4].map((k) => <rect key={k} x={540 - (420 - k * 80)} y={y - (k + 1) * 110} width={(420 - k * 80) * 2} height={112} fill={k % 2 ? "#120A0A" : "#1A0E0C"} />)}<path d={`M540 ${y - 560} L 540 ${y}`} stroke={RIM} strokeWidth={2} opacity={0.3} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${540 + (420 - k * 80)} ${y - (k + 1) * 110} L ${540 + (420 - k * 80)} ${y - k * 110}`} stroke={RIM} strokeWidth={4} />)}</g>
);
const FallingStar: React.FC<{ p: number; x0?: number; y0?: number; x1?: number; y1?: number }> = ({ p, x0 = 900, y0 = 100, x1 = 300, y1 = 1300 }) => {
  const x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p;
  return (<g><path d={`M${x} ${y} L ${x - (x1 - x0) * 0.35} ${y - (y1 - y0) * 0.35}`} stroke="url(#lglow)" strokeWidth={30} strokeLinecap="round" opacity={0.7} /><path d={`M${x} ${y} L ${x - (x1 - x0) * 0.25} ${y - (y1 - y0) * 0.25}`} stroke="#FFF4D8" strokeWidth={6} opacity={0.9} /><circle cx={x} cy={y} r={60} fill="url(#lglow)" /><circle cx={x} cy={y} r={14} fill="#fff" /></g>);
};
const Lightning: React.FC<{ on: number; t: number }> = ({ on, t }) => {
  const pts = Array.from({ length: 9 }, (_, k) => `${540 + (rnd(k + Math.floor(t * 8)) - 0.5) * 160},${k * 180}`).join(" L ");
  return <g opacity={on}><path d={`M${pts}`} stroke="#FFF4D8" strokeWidth={10} fill="none" /><path d={`M${pts}`} stroke={GOLD} strokeWidth={30} fill="none" opacity={0.4} filter="url(#b6)" /></g>;
};
const Morning: React.FC<{ t: number; rise: number }> = ({ t, rise }) => (
  <g>
    <rect width={1080} height={1920} fill="#020103" />
    <rect width={1080} height={1920} fill="url(#dsky)" opacity={rise * 0.8} />
    <Stars t={t} n={80} h={900} />
    <circle cx={540} cy={900 - rise * 200} r={260 + Math.sin(t * 2) * 10} fill="url(#lglow)" />
    <circle cx={540} cy={900 - rise * 200} r={22} fill="#fff" />
    {Array.from({ length: 12 }, (_, k) => <path key={k} d={`M540 ${900 - rise * 200} L ${540 + Math.cos(k * 0.52 + t * 0.2) * 900} ${900 - rise * 200 + Math.sin(k * 0.52 + t * 0.2) * 900}`} stroke="#FFF4D8" strokeWidth={4} opacity={0.15} />)}
  </g>
);
const SL: Sc[] = [
  // 0 · Lucifer: una luz cae del cielo como un rayo
  { at: 0, cam: [1.0, 1.15, 0, 40], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} /><Ziggurat y={1600} /><Ground y={1600} /><FallingStar p={cl((lt % 3) / 2.4)} /><Embers t={t} n={20} c={GOLD} /></g>) },
  // 1 · un solo versículo: la Biblia abierta y un versículo que brilla
  { at: 1.3, cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={1000} r={500} fill="url(#lglow)" opacity={0.25} /><path d="M140 800 L 540 860 L 940 800 L 940 1300 L 540 1360 L 140 1300 Z" fill="url(#parch)" /><path d="M540 860 L 540 1360" stroke="#8A6A3A" strokeWidth={6} />{Array.from({ length: 14 }, (_, k) => <rect key={k} x={k < 7 ? 190 : 590} y={900 + (k % 7) * 54} width={300} height={10} rx={5} fill={k === 9 ? RED : "#8A6A4A"} opacity={k === 9 ? 0.5 + 0.5 * Math.sin(t * 6) : 0.5} />)}<circle cx={740} cy={1013} r={70} fill="none" stroke={RED} strokeWidth={5} opacity={io(lt, 0.4, 0.8)} /></g>) },
  // 2 · no habla de un ángel: ángel tachado → corona
  { at: 3.8, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} n={60} /><g opacity={1 - io(lt, 0.8, 1.2)}><Fig x={540} y={1400} s={1.4} t={t} arms={1} rim={GOLD} fill="#1A1420" /><path d="M300 900 Q 540 700 780 900" stroke={GOLD} strokeWidth={6} fill="none" /><path d="M300 800 L 780 1300" stroke={RED} strokeWidth={18} strokeLinecap="round" strokeDasharray={700} strokeDashoffset={700 * (1 - io(lt, 0.2, 0.7))} /></g><g opacity={io(lt, 1.0, 1.4)}><Fig x={540} y={1400} s={1.5} crown t={t} rim={RIM} /></g></g>) },
  // 3 · Isaías 14: el rey de Babilonia en lo alto de su zigurat, brazos arriba
  { at: 9.1, cam: [1.0, 1.2, 0, -60], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} /><Ziggurat y={1700} /><Ground y={1700} /><Fig x={540} y={1150} s={0.9} crown t={t} arms={0.6 + 0.4 * Math.sin(t * 2)} rim={GOLD} />{Array.from({ length: 30 }, (_, k) => <Fig key={k} x={60 + k * 33} y={1760} s={0.25} t={t + k} arms={0.8} />)}<text x={540} y={1850} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={38} fill={GOLD} opacity={io(lt, 0.5, 0.9)}>BABILONIA</text></g>) },
  // 4 · se creía dios: sombra gigante del rey proyectada en el cielo
  { at: 10.1, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><g opacity={0.35 * io(lt, 0, 0.8)}><Fig x={540} y={1800} s={4.2} crown t={t} fill="#2A0A10" rim={RED} /></g><Ziggurat y={1700} /><Ground y={1700} /><Fig x={540} y={1150} s={0.9} crown t={t} arms={1} rim={GOLD} /></g>) },
  // 5 · cómo caíste del cielo, lucero: estrella cae
  { at: 11.8, cam: [1.0, 1.1, 0, 80], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} /><FallingStar p={io(lt, 0, 1.6)} x0={540} y0={-100} x1={540} y1={1500} /><Ground y={1600} /><circle cx={540} cy={1600} r={300 * io(lt, 1.5, 2)} fill="url(#lglow)" opacity={1 - io(lt, 1.9, 2.6)} /></g>) },
  // 6 · subiré al cielo, pondré mi trono sobre las estrellas: trono sube entre estrellas
  { at: 16.4, cam: [1.0, 1.15, 0, -100], draw: (lt, t) => { const up = io(lt, 0, 2.5); return (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} n={160} h={1920} /><g transform={`translate(0 ${-up * 600})`}><path d="M420 1500 L 420 1200 Q 540 1110 660 1200 L 660 1500 Z" fill={GOLD} /><path d="M450 1500 L 450 1230 Q 540 1160 630 1230 L 630 1500 Z" fill="#2A0A10" /><Fig x={540} y={1490} s={0.6} crown t={t} rim={GOLD} /></g></g>); } },
  // 7 · en hebreo Helel: letras hebreas brillando
  { at: 20.0, cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={960} r={460} fill="url(#lglow)" opacity={0.35 + 0.1 * Math.sin(t * 3)} /><text x={540} y={1010} textAnchor="middle" fontFamily="Georgia, serif" fontSize={240} fill="#FFF4D8" opacity={io(lt, 0.1, 0.6)}>הֵילֵל</text><text x={540} y={1180} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={60} fill={GOLD} opacity={io(lt, 0.8, 1.2)}>«EL QUE BRILLA»</text></g>) },
  // 8 · al latín: LUCIFER se forma con luz
  { at: 24.2, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" />{"LUCIFER".split("").map((c, k) => <text key={k} x={150 + k * 130} y={1000} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={170} fill="#FFF4D8" opacity={io(lt, 0.15 * k, 0.15 * k + 0.4)} style={{ filter: "drop-shadow(0 0 18px rgba(226,184,90,0.8))" }}>{c}</text>)}<text x={540} y={1140} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={56} fill={GOLD} opacity={io(lt, 1.3, 1.7)}>LUX + FERRE = «EL QUE TRAE LA LUZ»</text><Embers t={t} n={20} c={GOLD} /></g>) },
  // 9 · vieron detrás de ese rey al diablo: la sombra del rey se transforma (alas y cuernos)
  { at: 28.5, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => { const m = io(lt, 0.4, 1.6); return (<g><rect width={1080} height={1920} fill="url(#nsky)" /><g opacity={m}><path d={`M540 900 Q ${300 - m * 200} 700 ${120 - m * 60} 1000 Q 340 980 540 1100 Q 740 980 ${960 + m * 60} 1000 Q ${780 + m * 200} 700 540 900 Z`} fill="#2A0408" /><path d="M500 820 Q 470 760 490 720 M 580 820 Q 610 760 590 720" stroke="#2A0408" strokeWidth={24} strokeLinecap="round" /></g><Ziggurat y={1700} /><Ground y={1700} /><Fig x={540} y={1150} s={0.9} crown t={t} rim={RED} /><circle cx={528} cy={790} r={7} fill={RED} opacity={m} /><circle cx={552} cy={790} r={7} fill={RED} opacity={m} /></g>); } },
  // 10 · Jesús: vi a Satanás caer como un rayo
  { at: 30.6, cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#020103" /><Lightning on={io(lt, 0.6, 0.8) * (0.6 + 0.4 * Math.sin(t * 30))} t={t} /><Ground y={1700} /><Fig x={540} y={1700} s={1.3} t={t} arms={0.3} rim="#FFF4D8" /></g>) },
  // 11 · último capítulo de la Biblia: el libro se cierra en la última página
  { at: 36.0, cam: [1.15, 1.0, 0, 0], draw: (lt, t) => { const c = io(lt, 0.2, 1.4); return (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={1000} r={500} fill="url(#lglow)" opacity={0.2} /><path d={`M540 860 L ${540 - 400 * (1 - c * 0.2)} 800 L ${540 - 400 * (1 - c * 0.2)} 1300 L 540 1360 Z`} fill="url(#parch)" /><path d={`M540 860 L ${540 + 400 * (1 - c)} 800 L ${540 + 400 * (1 - c)} 1300 L 540 1360 Z`} fill="url(#parch)" /><text x={330} y={1100} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={60} fill="#3A1A0A" opacity={io(lt, 0.4, 0.8)}>Apocalipsis 22</text></g>); } },
  // 12 · yo soy la estrella resplandeciente de la mañana: amanecer con la estrella
  { at: 43.2, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g><Morning t={t} rise={io(lt, 0, 3)} /><Ground y={1650} c="#0A0608" /><Fig x={540} y={1650} s={1.2} t={t} arms={0.4} rim="#FFF4D8" fill="#120A0E" /><text x={540} y={1800} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={40} fill={GOLD} opacity={io(lt, 0.8, 1.2)}>APOCALIPSIS 22:16</text></g>) },
  // 13 · el título del que cayó lo tiene el que nunca cayó: una estrella cae y otra sube
  { at: 45.5, cam: [1.0, 1.08, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#020103" /><Stars t={t} n={140} h={1920} /><g opacity={0.7}><FallingStar p={io(lt, 0, 2.5)} x0={300} y0={300} x1={300} y1={1700} /></g><g transform={`translate(0 ${-io(lt, 0, 2.5) * 900})`}><circle cx={780} cy={1600} r={180} fill="url(#lglow)" /><circle cx={780} cy={1600} r={18} fill="#fff" /></g></g>) },
  // N1 · Isaías 14: el rollo se abre de golpe
  { at: 6.4, cam: [1.25, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={960} r={520} fill="url(#lglow)" opacity={0.3 + 0.1 * Math.sin(t * 4)} /><Scroll txt={["ISAÍAS", "14"]} ref_="ISAÍAS 14:12" on={io(lt, 0, 0.35)} /><Embers t={t} n={25} c={GOLD} /></g>) },
  // N2 · el profeta se burla: profeta señala al rey a lo lejos
  { at: 7.6, cam: [1.0, 1.18, -80, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} /><g transform="translate(560 0) scale(0.45) translate(0 1900)"><Ziggurat y={1700} /><Fig x={540} y={1150} s={0.9} crown t={t} arms={1} rim={GOLD} /></g><Ground y={1650} c="#0C0608" /><Fig x={260} y={1650} s={1.6} t={t} arms={0.5 + 0.5 * io(lt, 0.1, 0.5)} rim={GOLD} /><Embers t={t} n={20} /></g>) },
  // N3 · Lucero, hijo de la mañana: la estrella más brillante sobre el horizonte
  { at: 13.6, cam: [1.3, 1.05, 0, 0], draw: (lt, t) => (<g><Morning t={t} rise={0.3 + io(lt, 0, 1.6) * 0.5} /><Ground y={1700} c="#0A0608" /></g>) },
  // N4 · tú que decías: el rey de cerca, brazos al cielo
  { at: 15.3, cam: [1.0, 1.25, 0, 120], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} n={80} /><Fig x={540} y={2000} s={2.6} crown t={t} arms={io(lt, 0, 0.6)} rim={RED} /><Embers t={t} n={30} c={GOLD} /></g>) },
  // N5 · sobre las estrellas: trono flotando sobre un mar de estrellas, cámara desde abajo
  { at: 18.8, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#020103" /><g transform={`translate(0 ${lt * 60})`}><Stars t={t} n={200} h={1920} /></g><circle cx={540} cy={700} r={260} fill="url(#lglow)" opacity={0.45} /><path d="M420 900 L 420 600 Q 540 510 660 600 L 660 900 Z" fill={GOLD} /><path d="M450 900 L 450 630 Q 540 560 630 630 L 630 900 Z" fill="#2A0A10" /><Fig x={540} y={890} s={0.6} crown t={t} rim={GOLD} /></g>) },
  // N6 · siglos después: el cielo gira, los años corren
  { at: 22.4, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => { const y = Math.round(-700 + io(lt, 0, 1.6) * 1100); return (<g><rect width={1080} height={1920} fill="#050203" /><g transform={`rotate(${lt * 40} 540 960)`}><Stars t={t} n={220} h={1920} /></g><circle cx={540} cy={960} r={340} fill="none" stroke={GOLD} strokeWidth={3} opacity={0.5} /><path d={`M540 960 L ${540 + Math.cos(lt * 6) * 300} ${960 + Math.sin(lt * 6) * 300}`} stroke={GOLD} strokeWidth={6} /><text x={540} y={1420} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={80} fill="#FFF4D8">{y < 0 ? `${-y} a.C.` : `${Math.max(y, 1)} d.C.`}</text></g>); } },
  // N7 · los cristianos vieron: multitud mirando hacia arriba
  { at: 27.1, cam: [1.0, 1.15, 0, -60], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} /><circle cx={540} cy={500} r={300} fill="url(#lglow)" opacity={0.3} /><Ground y={1600} />{Array.from({ length: 9 }, (_, k) => <Fig key={k} x={80 + k * 115} y={1600 + (k % 2) * 60} s={0.8} t={t + k} arms={0.2} rim={GOLD} />)}</g>) },
  // N8 · yo veía a Satanás caer como un rayo
  { at: 32.0, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#020103" /><Lightning on={0.4 + 0.3 * Math.sin(t * 25)} t={t} /><Scroll txt={["«Yo veía a Satanás", "caer del cielo", "como un rayo»"]} ref_="LUCAS 10:18" on={io(lt, 0, 0.35)} /></g>) },
  // N9 · lo que casi nadie sabe: una grieta de luz se abre en la oscuridad
  { at: 34.3, cam: [1.0, 1.3, 0, 0], draw: (lt, t) => { const o = io(lt, 0.1, 1.5); return (<g><rect width={1080} height={1920} fill="#010001" /><rect x={540 - o * 260} y={0} width={o * 520} height={1920} fill="url(#lglow)" opacity={0.6} /><rect x={540 - 3 - o * 30} y={0} width={6 + o * 60} height={1920} fill="#FFF4D8" opacity={0.9} /><Embers t={t} n={30} c={GOLD} /></g>); } },
  // N10 · alguien más usa ese mismo título: silueta a contraluz
  { at: 37.9, cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={1000} r={520 + Math.sin(t * 2) * 20} fill="url(#lglow)" opacity={0.25 + io(lt, 0, 1.5) * 0.5} /><Ground y={1650} c="#050203" /><Fig x={540} y={1650} s={1.6} t={t} arms={0.3} rim="#FFF4D8" fill="#0A0608" /></g>) },
  // N11 · Apocalipsis 22
  { at: 40.5, cam: [1.25, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={960} r={520} fill="url(#lglow)" opacity={0.3} /><Scroll txt={["APOCALIPSIS", "22"]} ref_="ÚLTIMO CAPÍTULO" on={io(lt, 0, 0.35)} /><Embers t={t} n={25} c={GOLD} /></g>) },
  // N12 · lo tiene el que nunca cayó: la estrella sube y lo llena todo de luz → conecta con el cuadro 0
  { at: 47.0, cam: [1.0, 1.35, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#nsky)" /><Stars t={t} n={160} h={1920} /><circle cx={540} cy={900 - lt * 150} r={200 + io(lt, 0, 1.4) * 700} fill="url(#lglow)" /><circle cx={540} cy={900 - lt * 150} r={20 + lt * 10} fill="#fff" /><Embers t={t} n={40} c={GOLD} /></g>) },
];
const SLS = [...SL].sort((a, b) => a.at - b.at);
export const ZKLucifer: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKLUC_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <Stage scenes={SLS} t={t} />
      <Finish f={f} />
      {f > 1 ? <Cap t={t} W={WL} keys={new Set(["lucifer", "rey", "babilonia", "dios", "lucero", "trono", "helel", "brilla", "luz", "diablo", "satanas", "rayo", "estrella", "nunca"])} /> : null}
      <Audio src={staticFile("zk17/lucifer.wav")} />
      <Audio src={staticFile("zk/songs/short1_ah.mp3")} trimBefore={45 * FPS} volume={(fr) => 0.26 * (1 - io(fr / FPS, T - 0.4, T))} />
    </AbsoluteFill>
  );
};

// piezas compartidas con ZK18+
export { Defs, Stars, Embers, Flames, Fig, Walls, Scroll, Ground, Stage, Cap, Finish, words, finder, io, cl, rnd, RED, GOLD, RIM, FIRE1, FIRE2, FIRE3, SIL, Lightning, Morning, FallingStar };
export type { Sc, Wd };
