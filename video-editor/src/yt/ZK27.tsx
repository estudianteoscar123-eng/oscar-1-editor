import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import dv from "../../public/zk27/voz.json";
import { FPS, KFONT } from "../kit/Kit";
import { Cap, Finish, words, io, cl, rnd, RED, GOLD } from "./ZK17";
import { HDefs, Dust3D, Rays, Shock, Sparks, Flash, shake, sp } from "./ZK24";

// ZK · ¿TUS MUERTOS TE PUEDEN VER DESDE EL CIELO? (5 dic.) — reglas §24:
// tema con riesgo personal (validado: 7,5M / 5M / 3,8M en TikTok MX), ~32 s, portada = pregunta GRANDE centrada
// + sujeto en primer plano moviéndose desde el cuadro 0, planos ≤ 2 s con golpe visual, final que empalma con el
// inicio (tumba + vela), estilo Dark (negro / rojo / oro), Stargazing ahogada.

const nrm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const WA = words(dv, {});
const T = (k: string, nth = 0, d = 0) => WA.filter((w) => nrm(w.w) === k)[nth]?.s ?? d;
export const ZK27_TOTAL = Math.round((WA[WA.length - 1].e + 0.8) * FPS);
type Shot = { at: number; draw: (lt: number, t: number, f: number) => React.ReactNode; z?: [number, number] };

const AD = () => (
  <defs>
    <linearGradient id="nightK" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#030308" /><stop offset="60%" stopColor="#0E0A18" /><stop offset="100%" stopColor="#2A0E14" /></linearGradient>
    <linearGradient id="heavenK" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0A0604" /><stop offset="50%" stopColor="#3A2410" /><stop offset="100%" stopColor="#E8B868" /></linearGradient>
    <linearGradient id="stoneK" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#5A5660" /><stop offset="100%" stopColor="#16141A" /></linearGradient>
    <linearGradient id="goldK" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF4C8" /><stop offset="45%" stopColor="#F0C050" /><stop offset="100%" stopColor="#8A5A10" /></linearGradient>
    <linearGradient id="parchK" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F6E8C8" /><stop offset="100%" stopColor="#C8A06A" /></linearGradient>
    <linearGradient id="mountK" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#3A2A24" /><stop offset="100%" stopColor="#0A0606" /></linearGradient>
    <radialGradient id="lglowK"><stop offset="0%" stopColor="#FFF8E0" stopOpacity={1} /><stop offset="35%" stopColor={GOLD} stopOpacity={0.6} /><stop offset="100%" stopColor={GOLD} stopOpacity={0} /></radialGradient>
    <radialGradient id="flameK" cx="50%" cy="70%"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="40%" stopColor="#FFD060" /><stop offset="100%" stopColor="#FF5A10" stopOpacity={0} /></radialGradient>
    <radialGradient id="tearK" cx="40%" cy="35%"><stop offset="0%" stopColor="#FFFFFF" /><stop offset="60%" stopColor="#9AC8FF" /><stop offset="100%" stopColor="#3A6AB0" /></radialGradient>
  </defs>
);

// ---------- piezas ----------
const Stars: React.FC<{ t: number; n?: number }> = ({ t, n = 90 }) => <g>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 1) * 1300} r={0.8 + rnd(i + 2) * 2.2} fill="#FFF" opacity={0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2 + i))} />)}</g>;
const Clouds: React.FC<{ y: number; t: number; c?: string; o?: number; hi?: string; s?: number }> = ({ y, t, c = "#14101C", o = 1, hi = "#5A4A60", s = 12 }) => (
  <g opacity={o}>{Array.from({ length: 10 }, (_, i) => { const cx = ((i * 150 + t * s * (1 + (i % 3) * 0.3)) % 1500) - 200, cy = y + (i % 4) * 46 + Math.sin(t * 0.4 + i) * 8, rx = 230 + (i % 3) * 70, ry = 92 + (i % 2) * 30; return <g key={i}><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={c} /><ellipse cx={cx - rx * 0.15} cy={cy - ry * 0.45} rx={rx * 0.7} ry={ry * 0.4} fill={hi} opacity={0.35} /></g>; })}</g>
);
const night = (t: number) => (<g><rect width={1080} height={1920} fill="url(#nightK)" /><Stars t={t} /><circle cx={820} cy={320} r={70} fill="#F4ECD8" opacity={0.9} /><circle cx={820} cy={320} r={260} fill="url(#lglowK)" opacity={0.25} /><Clouds y={520} t={t} o={0.8} /></g>);
const heaven = (t: number) => (<g><rect width={1080} height={1920} fill="url(#heavenK)" /><Rays t={t} /><Clouds y={1400} t={t} c="#C89A60" hi="#FFF0C8" o={0.55} s={6} /></g>);

// Silueta (persona viva): de pie o arrodillada, contraluz rojo/dorado
const Fig: React.FC<{ x: number; y: number; s: number; t: number; kneel?: number; head?: number; c?: string; rim?: string; arms?: number; run?: number }> = ({ x, y, s, t, kneel = 0, head = 0, c = "#07050A", rim = "#FF8A5A", arms = 0, run = 0 }) => {
  const h = 1 - kneel * 0.35, sw = run ? Math.sin(t * 14) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={120} ry={18} fill="#000" opacity={0.55} filter="url(#blur4)" />
      {run ? [-1, 1].map((sd) => <path key={sd} d={`M0 -230 L ${sd * sw * 70} -110 L ${sd * sw * 50} 0`} stroke={c} strokeWidth={40} strokeLinecap="round" fill="none" />) : null}
      <path d={`M-95 ${run ? -200 : 0} Q -115 ${-260 * h} -72 ${-470 * h} Q 0 ${-510 * h} 72 ${-470 * h} Q 115 ${-260 * h} 95 ${run ? -200 : 0} Z`} fill={c} />
      <path d={`M72 ${-470 * h} Q 115 ${-260 * h} 95 ${run ? -200 : 0}`} stroke={rim} strokeWidth={5} fill="none" opacity={0.9} />
      {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 60} ${-440 * h} Q ${sd * (100 + arms * 40)} ${(-360 - arms * 140) * h} ${sd * (90 + arms * 60) + (run ? sd * sw * 40 : 0)} ${(-250 - arms * 300) * h}`} stroke={c} strokeWidth={34} fill="none" strokeLinecap="round" />)}
      <g transform={`translate(${head * 26} ${-550 * h + head * 30})`}><circle r={62} fill={c} /><path d="M40 -50 Q 66 -10 44 40" stroke={rim} strokeWidth={5} fill="none" /></g>
    </g>
  );
};
// Figura de luz (el ser querido en el cielo): halo dorado, cuerpo luminoso, brazos que se abren
const LightOne: React.FC<{ x: number; y: number; s: number; t: number; o?: number; arms?: number; look?: number }> = ({ x, y, s, t, o = 1, arms = 0, look = 0 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 1.3) * 10}) scale(${s})`} opacity={o}>
    <circle cx={0} cy={-330} r={520} fill="url(#lglowK)" opacity={0.75} />
    <path d="M-120 0 Q -150 -300 -80 -500 Q 0 -540 80 -500 Q 150 -300 120 0 Q 0 40 -120 0 Z" fill="#FFF2D0" opacity={0.92} filter="url(#blur4)" />
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 66} -460 Q ${sd * (120 + arms * 80)} ${-380 - arms * 60} ${sd * (100 + arms * 170)} ${-250 - arms * 130}`} stroke="#FFF2D0" strokeWidth={36} fill="none" strokeLinecap="round" opacity={0.9} />)}
    <circle cx={look * 20} cy={-590} r={64} fill="#FFFAF0" />
    <ellipse cx={0} cy={-680} rx={92} ry={18} fill="none" stroke="#FFE08A" strokeWidth={8} opacity={0.9} />
    <circle cx={0} cy={-300} r={180} fill="#FFFFFF" opacity={0.25 + 0.1 * Math.sin(t * 3)} filter="url(#blur14)" />
  </g>
);
const Tomb: React.FC<{ x: number; y: number; s: number; t: number; flame?: number }> = ({ x, y, s, t, flame = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={300} ry={36} fill="#000" opacity={0.6} filter="url(#blur14)" />
    <path d="M-170 0 L -170 -360 Q -170 -480 0 -480 Q 170 -480 170 -360 L 170 0 Z" fill="url(#stoneK)" filter="url(#tex)" />
    <path d="M150 -360 Q 150 -460 0 -462" stroke="#C8C0D0" strokeWidth={4} fill="none" opacity={0.5} />
    <path d="M0 -400 L 0 -250 M -55 -350 L 55 -350" stroke="#2A2830" strokeWidth={16} strokeLinecap="round" />
    <g transform="translate(-230 0)">
      <rect x={-22} y={-110} width={44} height={110} rx={6} fill="#EDE4D0" />
      <ellipse cx={0} cy={-150 - Math.sin(t * 9) * 4} rx={18 * flame} ry={(42 + Math.sin(t * 13) * 6) * flame} fill="url(#flameK)" />
      <circle cx={0} cy={-140} r={160} fill="url(#lglowK)" opacity={0.45 * flame + 0.1 * Math.sin(t * 7)} />
    </g>
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${120 + i * 40} -10) rotate(${-20 + i * 20})`}><path d="M0 0 L 0 -90" stroke="#2A4A2A" strokeWidth={6} /><circle cx={0} cy={-96} r={18} fill={i === 1 ? RED : "#E8E0F0"} /></g>)}
  </g>
);
const Robed: React.FC<{ x: number; y: number; s: number; t: number; glow?: number; staff?: boolean; fire?: boolean }> = ({ x, y, s, t, glow = 1, staff, fire }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-330} r={360} fill="url(#lglowK)" opacity={0.5 * glow} />
    <path d="M-130 0 Q -140 -300 -80 -480 Q 0 -520 80 -480 Q 140 -300 130 0 Z" fill="#1A120C" stroke="#FFD890" strokeWidth={6} strokeOpacity={glow} />
    <circle cx={0} cy={-570} r={64} fill="#1A120C" stroke="#FFD890" strokeWidth={6} strokeOpacity={glow} />
    <path d="M-50 -520 Q 0 -440 50 -520 L 40 -420 Q 0 -380 -40 -420 Z" fill="#E8E0D0" opacity={0.8} />
    {staff ? <path d="M150 20 L 170 -700" stroke="#8A5A2A" strokeWidth={18} strokeLinecap="round" /> : null}
    {fire ? <g>{Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={-160 + i * 50} cy={-20 - Math.abs(Math.sin(t * 8 + i)) * 40} rx={26} ry={70 + Math.sin(t * 10 + i) * 18} fill="url(#flameK)" opacity={0.8} />)}</g> : null}
  </g>
);
const Big: React.FC<{ txt: string; y: number; p: number; size?: number; fill?: string }> = ({ txt, y, p, size = 150, fill = "url(#goldK)" }) => (
  <g transform={`translate(540 ${y}) scale(${2.2 - 1.2 * p})`} opacity={cl(p * 2)}><text x={0} y={0} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={size} fill={fill} stroke="#3A1A08" strokeWidth={3} style={{ filter: "drop-shadow(0 0 24px rgba(255,180,80,0.7))" }}>{txt}</text></g>
);
const Scroll: React.FC<{ lines: string[]; ref_: string; p: number }> = ({ lines, ref_, p }) => {
  const h = 90 + lines.length * 70;
  return (
    <g transform={`translate(540 980) scale(${0.7 + 0.3 * p})`} opacity={cl(p * 2)}>
      <ellipse cx={0} cy={h / 2 + 50} rx={420} ry={40} fill="#000" opacity={0.6} filter="url(#blur14)" />
      <rect x={-400} y={(-h / 2) * p} width={800} height={h * p} fill="url(#parchK)" filter="url(#tex)" />
      {[-1, 1].map((sd) => <g key={sd} transform={`translate(0 ${sd * (h / 2) * p})`}><rect x={-430} y={-22} width={860} height={44} rx={22} fill="#6A3A18" /><rect x={-430} y={-22} width={860} height={14} rx={7} fill="#C8905A" opacity={0.6} /></g>)}
      <g opacity={io(p, 0.6, 1)}>{lines.map((l, i) => <text key={i} x={0} y={-h / 2 + 84 + i * 70} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={52} fill="#3A1A0A">{l}</text>)}<text x={0} y={h / 2 - 26} textAnchor="middle" fontFamily={KFONT} fontWeight={800} fontSize={34} fill="#8A0A12">{ref_}</text></g>
    </g>
  );
};
const Tear: React.FC<{ x: number; y: number; s: number; o?: number }> = ({ x, y, s, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M0 -60 Q 40 0 30 30 Q 0 70 -30 30 Q -40 0 0 -60 Z" fill="url(#tearK)" /><ellipse cx={-10} cy={10} rx={8} ry={14} fill="#FFFFFF" opacity={0.8} /><circle r={70} fill="#9AC8FF" opacity={0.25} filter="url(#blur14)" /></g>
);
const City: React.FC<{ y: number; t: number; o?: number }> = ({ y, t, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: 16 }, (_, i) => { const w = 60 + rnd(i) * 70, h = 80 + rnd(i + 4) * 200, x = i * 72 - 40; return <g key={i}><rect x={x} y={y - h} width={w} height={h} fill="#0C0806" />{i % 4 === 1 ? <path d={`M${x} ${y - h} Q ${x + w / 2} ${y - h - w * 0.7} ${x + w} ${y - h}`} fill="#0C0806" /> : null}{Array.from({ length: 3 }, (_, k) => <rect key={k} x={x + 10 + k * 18} y={y - h + 20 + (k % 2) * 30} width={8} height={12} fill="#FFB060" opacity={0.5 + 0.4 * Math.sin(t * 2 + i + k)} />)}</g>; })}</g>
);
const Stadium: React.FC<{ t: number; fill: number }> = ({ t, fill }) => (
  <g>
    {Array.from({ length: 6 }, (_, row) => { const r = 300 + row * 110; return <g key={row}><ellipse cx={540} cy={1500} rx={r * 1.25} ry={r * 0.55} fill="none" stroke="#3A2A1C" strokeWidth={70} opacity={0.9} />{Array.from({ length: 26 + row * 6 }, (_, i) => { const a = Math.PI + (i / (25 + row * 6)) * Math.PI; const on = rnd(i + row * 50) < fill; return on ? <circle key={i} cx={540 + Math.cos(a) * r * 1.25} cy={1500 + Math.sin(a) * r * 0.55 - 10} r={11} fill="#FFE8A8" opacity={0.6 + 0.4 * Math.sin(t * 4 + i)} /> : null; })}</g>; })}
    <ellipse cx={540} cy={1500} rx={330} ry={140} fill="#2A1C10" stroke="#FFD890" strokeWidth={4} opacity={0.9} />
  </g>
);
const Road: React.FC<{ t: number; p: number }> = ({ t, p }) => (
  <g>
    <path d="M300 1920 Q 520 1300 540 820 Q 560 1300 780 1920 Z" fill="#1A120C" />
    <path d="M540 1920 Q 540 1300 540 820" stroke="#FFD890" strokeWidth={6} strokeDasharray="30 30" strokeDashoffset={-t * 120} opacity={0.6} />
    <rect x={480} y={640} width={120} height={190} rx={60} fill="#FFF4D8" opacity={0.6 + 0.4 * p} /><circle cx={540} cy={740} r={300 + p * 300} fill="url(#lglowK)" opacity={0.6} />
  </g>
);
const Q: React.FC<{ txt: string[]; p: number; y?: number }> = ({ txt, p, y = 900 }) => (
  <g transform={`translate(540 ${y}) scale(${1.06 - 0.06 * p})`} opacity={cl(p * 1.6)}>
    {txt.map((l, i) => <text key={i} x={0} y={i * 120} textAnchor="middle" fontFamily={KFONT} fontWeight={900} fontSize={104} letterSpacing={-3} fill={i === txt.length - 1 ? GOLD : "#FFFFFF"} stroke="#000" strokeWidth={6} paintOrder="stroke" style={{ filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.9))" }}>{l}</text>)}
  </g>
);

// ---------- guion visual ----------
const tMoises = T("moises"), tElias = T("elias"), tMonte = T("monte"), tJerus = T("jerusalen"), tSabian = T("sabian"), tAbajo = T("abajo");
const tHebreos = T("hebreos"), tNube = T("nube"), tEstadio = T("estadio"), tCarrera = T("carrera");
const tPero = T("pero"), tSufrir = T("sufrir"), tLloran = T("lloran"), tApoc = T("apocalipsis"), tSeca = T("seca"), tLagrima = T("lagrima");
const tPorque = T("porque"), tTermina = T("termina"), tAsi = T("asi"), tTristeza = T("tristeza"), tEsper = T("esperandote");
const tPista = T("biblia"), tNadie = T("nadie"), tSiglos = T("siglos"), tJesus = T("jesus");
const END = WA[WA.length - 1].e;

const SH: Shot[] = [
  // 0 · PORTADA: pregunta GRANDE centrada + doliente frente a la tumba, vela viva, figura de luz que aparece arriba
  { at: 0, z: [1.12, 1.0], draw: (lt, t, f) => (<g>{night(t)}<path d="M-100 1500 Q 540 1440 1180 1500 L 1180 1920 L -100 1920 Z" fill="#0A0608" /><LightOne x={560} y={1060} s={0.78} t={t} o={0.35 + 0.6 * io(t, 0.4, 1.2)} look={1} /><Tomb x={770} y={1800} s={1.55} t={t} /><Fig x={220} y={1900} s={1.55} t={t} kneel={1} head={0.6} /><Q txt={["¿TUS MUERTOS", "TE VEN?"]} p={0.65 + 0.35 * sp(f, 0, 9)} y={430} /><Shock x={560} y={1000} t={t} at={0.9} c="#FFE8B0" R={500} /><Dust3D t={t} n={30} /></g>) },
  { at: tPista - 0.05, z: [1.0, 1.12], draw: (lt, t, f) => (<g>{heaven(t)}<LightOne x={540} y={1300} s={0.9} t={t} look={1} /><Sparks x={540} y={760} t={t} at={tPista + 0.2} c="#FFF4D8" /><Flash t={t} at={tPista} c="#FFF4D8" o={0.3} /><Dust3D t={t} /></g>) },
  { at: tNadie - 0.05, z: [1.5, 1.8], draw: (lt, t, f) => (<g>{night(t)}<circle cx={540} cy={960} r={260 + Math.sin(t * 5) * 10} fill="none" stroke="#FFE8B0" strokeWidth={8} opacity={0.8} /><path d="M650 1070 L 780 1200" stroke="#FFE8B0" strokeWidth={26} strokeLinecap="round" /><Tomb x={540} y={1100} s={0.6} t={t} /><Shock x={540} y={960} t={t} at={tNadie + 0.1} c="#FFE8B0" R={400} /></g>) },
  // Moisés y Elías: siglos muertos
  { at: tMoises - 0.05, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><Rays t={t} o={0.6} /><Robed x={540} y={1650} s={1.25} t={t} staff glow={sp(f, tMoises, 12)} /><Big txt="MOISÉS" y={720} p={sp(f, tMoises + 0.1, 12)} size={150} /><Shock x={540} y={1100} t={t} at={tMoises + 0.1} c="#FFD890" R={600} /><Dust3D t={t} /></g>) },
  { at: tSiglos - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#050304" /><circle cx={540} cy={960} r={500} fill="url(#lglowK)" opacity={0.2} /><Big txt={`${Math.round(1400 * io(lt, 0, 0.8))} AÑOS`} y={1000} p={sp(f, tSiglos, 12)} size={170} /><text x={540} y={1130} textAnchor="middle" fontFamily={KFONT} fontWeight={700} fontSize={56} fill="#D8C8A8" opacity={io(lt, 0.4, 0.8)}>muerto</text><Sparks x={540} y={950} t={t} at={tSiglos + 0.8} /></g>) },
  { at: tElias - 0.05, z: [1.1, 1.0], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0402" /><Robed x={540} y={1650} s={1.25} t={t} fire glow={sp(f, tElias, 12)} /><Big txt="ELÍAS" y={720} p={sp(f, tElias + 0.1, 12)} size={150} /><Shock x={540} y={1100} t={t} at={tElias + 0.1} c="#FF8A3A" R={600} /><Sparks x={540} y={1500} t={t} at={tElias + 0.1} c="#FFB060" /></g>) },
  // en un monte aparecieron junto a Jesús
  { at: tMonte - 0.1, z: [1.0, 1.12], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#nightK)" /><Stars t={t} /><path d="M-100 1700 L 540 820 L 1180 1700 L 1180 1920 L -100 1920 Z" fill="url(#mountK)" /><circle cx={540} cy={820} r={120 + io(lt, 0, 0.8) * 500} fill="url(#lglowK)" /><Flash t={t} at={tMonte + 0.3} c="#FFFFFF" o={0.4} /><Shock x={540} y={820} t={t} at={tMonte + 0.3} c="#FFFFFF" R={700} /></g>) },
  { at: tJesus - 0.15, z: [1.0, 1.1], draw: (lt, t, f) => { const s2 = shake(t, tJesus, 10); return (<g transform={`translate(${s2} 0)`}><rect width={1080} height={1920} fill="#0A0604" /><Rays t={t} /><circle cx={540} cy={1000} r={700} fill="url(#lglowK)" opacity={0.8} /><Robed x={210} y={1600} s={0.8} t={t} staff /><Robed x={870} y={1600} s={0.8} t={t} fire /><LightOne x={540} y={1560} s={1.0} t={t} /><Flash t={t} at={tJesus} c="#FFFFFF" o={0.55} /><Sparks x={540} y={1000} t={t} at={tJesus + 0.1} c="#FFFFFF" n={36} /></g>); } },
  // hablando de lo que iba a pasar en Jerusalén (la cruz)
  { at: tJerus - 0.4, z: [1.0, 1.15], draw: (lt, t, f) => { const cr = io(lt, 0.3, 1.0); return (<g><rect width={1080} height={1920} fill="url(#nightK)" /><Stars t={t} /><circle cx={540} cy={1200} r={600} fill={RED} opacity={0.18} filter="url(#blur14)" /><City y={1500} t={t} /><g opacity={cr}><rect x={526} y={720} width={28} height={480} fill="#0A0606" /><rect x={430} y={820} width={220} height={26} fill="#0A0606" /><circle cx={540} cy={820} r={260} fill={RED} opacity={0.3} filter="url(#blur14)" /></g><Big txt="JERUSALÉN" y={640} p={sp(f, tJerus, 12)} size={120} /><Shock x={540} y={900} t={t} at={tJerus + 0.5} c="#FF4A3A" R={500} /></g>); } },
  // Sabían lo que pasaba aquí abajo: cámara desde el cielo hacia la tierra
  { at: tSabian - 0.05, z: [1.0, 1.25], draw: (lt, t, f) => (<g>{heaven(t)}<LightOne x={300} y={700} s={0.4} t={t} look={1} /><LightOne x={780} y={640} s={0.36} t={t + 1} look={-1} /><g transform={`translate(0 ${-io(lt, 0, 1.5) * 200})`}><circle cx={540} cy={1700} r={520} fill="#0A1A2E" /><circle cx={540} cy={1700} r={520} fill="none" stroke="#9AC8FF" strokeWidth={6} opacity={0.6} />{Array.from({ length: 30 }, (_, i) => <circle key={i} cx={540 + (rnd(i) - 0.5) * 700} cy={1500 + rnd(i + 3) * 300} r={4} fill="#FFD890" opacity={0.6 + 0.4 * Math.sin(t * 3 + i)} />)}</g><Shock x={540} y={1300} t={t} at={tAbajo} c="#9AC8FF" R={500} /></g>) },
  // Hebreos 12:1
  { at: tHebreos - 0.1, z: [1.0, 1.08], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={700} fill="url(#lglowK)" opacity={0.35} /><Scroll lines={["Tenemos en derredor", "nuestro tan grande", "nube de testigos"]} ref_="HEBREOS 12:1" p={sp(f, tHebreos, 13)} /><Shock x={540} y={980} t={t} at={tHebreos + 0.3} c="#FFD890" R={600} /><Dust3D t={t} /></g>) },
  { at: tNube - 0.1, z: [1.15, 1.0], draw: (lt, t, f) => (<g>{heaven(t)}<Clouds y={900} t={t} c="#E8C890" hi="#FFF8E0" o={0.8} s={8} />{Array.from({ length: 14 }, (_, i) => <LightOne key={i} x={80 + (i % 7) * 155} y={820 + Math.floor(i / 7) * 260} s={0.22} t={t + i} o={io(lt, i * 0.04, i * 0.04 + 0.3)} />)}<Sparks x={540} y={900} t={t} at={tNube + 0.2} c="#FFF4D8" n={40} /></g>) },
  { at: tEstadio - 0.15, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#05030A" /><circle cx={540} cy={1200} r={800} fill="url(#lglowK)" opacity={0.3} /><Stadium t={t} fill={io(lt, 0, 0.9)} />{[200, 880].map((x, i) => <path key={i} d={`M${x} 300 L ${x - 120 + i * 240} 1300`} stroke="#FFF4D8" strokeWidth={60} opacity={0.12} filter="url(#blur14)" />)}<Flash t={t} at={tEstadio + 0.1} c="#FFF4D8" o={0.3} /></g>) },
  { at: tCarrera - 0.35, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#05030A" /><Stadium t={t} fill={1} /><Fig x={540} y={1560} s={0.55} t={t} run={1} rim="#FFD890" /><Shock x={540} y={1300} t={t} at={tCarrera + 0.1} c="#FFD890" R={500} /><Dust3D t={t} /></g>) },
  // Pero… si te ven sufrir, ¿lloran?
  { at: tPero - 0.05, z: [1.0, 1.12], draw: (lt, t, f) => (<g>{night(t)}{Array.from({ length: 120 }, (_, i) => { const z2 = rnd(i + 9); const x = rnd(i) * 1200 - 60, y = (rnd(i + 5) * 2100 + t * (1200 + z2 * 900)) % 2200 - 140; return <path key={i} d={`M${x} ${y} l -14 ${50 + z2 * 50}`} stroke="#AAC0E0" strokeWidth={1.5 + z2 * 2.5} opacity={0.2 + z2 * 0.3} />; })}<Fig x={540} y={1640} s={1.15} t={t} kneel={1} head={0.8} rim="#8AA8E0" /><Shock x={540} y={1200} t={t} at={tSufrir} c="#8AA8E0" R={500} /></g>) },
  { at: tLloran - 0.2, z: [1.6, 2.0], draw: (lt, t, f) => (<g>{heaven(t)}<LightOne x={540} y={1700} s={1.6} t={t} look={0} /><Tear x={580} y={780 + io(lt, 0.2, 1.2) * 200} s={1.4} o={io(lt, 0, 0.3)} /><Shock x={580} y={800} t={t} at={tLloran + 0.1} c="#9AC8FF" R={400} /></g>) },
  // Apocalipsis 21:4
  { at: tApoc - 0.1, z: [1.0, 1.08], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={700} fill="url(#lglowK)" opacity={0.35} /><Scroll lines={["Enjugará Dios", "toda lágrima", "de los ojos de ellos"]} ref_="APOCALIPSIS 21:4" p={sp(f, tApoc, 13)} /><Shock x={540} y={980} t={t} at={tApoc + 0.3} c="#FFD890" R={600} /></g>) },
  { at: tSeca - 0.1, z: [1.0, 1.2], draw: (lt, t, f) => { const ev = io(t, tLagrima, tLagrima + 0.7); return (<g>{heaven(t)}<Tear x={540} y={960} s={3 * (1 - ev) + 0.01} o={1 - ev} />{ev > 0 ? Array.from({ length: 30 }, (_, i) => { const a = rnd(i) * Math.PI * 2, v = 500 * ev; return <circle key={i} cx={540 + Math.cos(a) * v} cy={960 + Math.sin(a) * v - 200 * ev} r={6} fill="#FFF4D8" opacity={1 - ev} />; }) : null}<Shock x={540} y={960} t={t} at={tLagrima + 0.1} c="#FFFFFF" R={600} /><Flash t={t} at={tLagrima + 0.1} c="#FFF4D8" o={0.35} /><Dust3D t={t} /></g>); } },
  // ellos ya saben cómo termina tu historia
  { at: tPorque - 0.05, z: [1.0, 1.2], draw: (lt, t, f) => (<g>{night(t)}<Road t={t} p={io(lt, 0, 1.2)} /><Fig x={540} y={1760} s={0.7} t={t} rim="#FFD890" /><LightOne x={540} y={760} s={0.3} t={t} o={io(lt, 0.3, 0.9)} arms={0.6} /></g>) },
  { at: tTermina - 0.1, z: [1.2, 1.6], draw: (lt, t, f) => (<g>{heaven(t)}<rect x={420} y={520} width={240} height={420} rx={120} fill="#FFFAF0" /><circle cx={540} cy={730} r={300 + lt * 400} fill="url(#lglowK)" /><Shock x={540} y={730} t={t} at={tTermina + 0.1} c="#FFFFFF" R={700} /><Sparks x={540} y={730} t={t} at={tTermina + 0.1} c="#FFF4D8" /></g>) },
  // no te miran con tristeza… te miran esperándote → empalma con la portada (tumba + vela)
  { at: tAsi - 0.05, z: [1.0, 1.12], draw: (lt, t, f) => (<g>{night(t)}<path d="M-100 1500 Q 540 1440 1180 1500 L 1180 1920 L -100 1920 Z" fill="#0A0608" /><Tomb x={770} y={1800} s={1.55} t={t} /><Fig x={220} y={1900} s={1.55} t={t} kneel={1 - io(t, tTristeza, tTristeza + 0.8)} head={-0.6 * io(t, tTristeza, tTristeza + 0.8)} /><LightOne x={560} y={1060} s={0.78} t={t} o={0.5 + 0.5 * io(t, tTristeza, tTristeza + 0.5)} /></g>) },
  { at: tEsper - 0.25, z: [1.0, 1.3], draw: (lt, t, f) => (<g>{heaven(t)}<LightOne x={540} y={1500} s={1.15} t={t} arms={io(lt, 0, 0.8)} /><Fig x={540} y={1900} s={0.9} t={t} rim="#FFD890" /><Shock x={540} y={1000} t={t} at={tEsper + 0.2} c="#FFF4D8" R={900} /><Sparks x={540} y={1000} t={t} at={tEsper + 0.2} c="#FFE8B0" n={40} /><Flash t={t} at={tEsper + 0.2} c="#FFF4D8" o={0.45} /><Dust3D t={t} /></g>) },
  { at: END + 0.1, z: [1.0, 1.05], draw: (lt, t, f) => (<g>{night(t)}<path d="M-100 1500 Q 540 1440 1180 1500 L 1180 1920 L -100 1920 Z" fill="#0A0608" /><LightOne x={560} y={1060} s={0.78} t={t} o={0.95} look={1} /><Tomb x={770} y={1800} s={1.55} t={t} /><Fig x={220} y={1900} s={1.55} t={t} kneel={1} head={0.6} /></g>) },
];
// Regla ≤ 2 s: si un plano dura más, se repite con otro encuadre (zoom distinto) a la mitad.
const base = [...SH].sort((a, b) => a.at - b.at);
const SHS: Shot[] = [];
base.forEach((s, i) => {
  SHS.push(s);
  const nx = base[i + 1]?.at ?? END + 0.8;
  const n = Math.ceil((nx - s.at) / 2.0);
  for (let k = 1; k < n; k++) { const z0 = s.z ?? [1, 1.08]; SHS.push({ ...s, at: s.at + ((nx - s.at) * k) / n, z: k % 2 ? [z0[1] * 1.25, z0[1] * 1.4] : [z0[1], z0[0]] }); }
});
export const ZKMuertos: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  let i = 0; while (i < SHS.length - 1 && t >= SHS[i + 1].at) i++;
  const cur = SHS[i], prev = SHS[i - 1], nxt = SHS[i + 1];
  const lt = t - cur.at, dur = (nxt?.at ?? cur.at + 2) - cur.at;
  const [z0, z1] = cur.z ?? [1, 1.08];
  const punch = 1 + 0.06 * (1 - sp(f, cur.at, 13));
  const z = (z0 + (z1 - z0) * io(lt, 0, Math.max(0.6, dur))) * punch;
  const fade = i > 0 ? 1 - io(lt, 0, 0.18) : 0;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <HDefs /><AD />
        <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>{cur.draw(lt, t, f)}</g>
        {prev && fade > 0 ? <g opacity={fade}>{prev.draw(t - prev.at, t, f)}</g> : null}
        {i > 0 ? <rect width={1080} height={1920} fill="#FFE8C8" opacity={(1 - io(lt, 0, 0.15)) * 0.22} /> : null}
      </svg>
      <Finish f={f} />
      {t > tPista - 0.1 ? <Cap t={t} W={WA} keys={new Set(["muertos", "cielo", "pista", "moises", "siglos", "elias", "jesus", "jerusalen", "abajo", "testigos", "estadio", "carrera", "sufrir", "lloran", "lagrima", "historia", "tristeza", "esperandote"])} /> : null}
      <Audio src={staticFile("zk27/voz.wav")} />
      <Audio src={staticFile("zk/songs/stargazing_ah.mp3")} trimBefore={75 * FPS} volume={(fr) => 0.42 * io(fr / FPS, 0, 0.5) * (1 - io(fr / FPS, ZK27_TOTAL / FPS - 0.6, ZK27_TOTAL / FPS))} />
    </AbsoluteFill>
  );
};
void KFONT;
export { AD as AD27, Stars, Clouds, Fig, LightOne, Big, Scroll, Tear, City, night as night27, heaven as heaven27 };
