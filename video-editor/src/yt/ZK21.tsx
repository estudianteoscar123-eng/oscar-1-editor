import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import dpc from "../../public/zk21/pecado.json";
import dta from "../../public/zk21/tatuaje.json";
import { FPS } from "../kit/Kit";
import { Stage, Cap, Finish, words, io, rnd, Stars, Embers, Fig, Scroll, Ground, GOLD, RED, type Sc } from "./ZK17";
import { PDefs, Clouds, Big, Label } from "./ZK18";
import { XDefs, Demon, Beams, People, LightPerson, Hooded, Crowd, nightSky, hell } from "./ZK20";

// ZK · proceso nuevo (2 dic.): tema validado en TikTok (15M / 13M), guion de 30 s con gancho, palabras sencillas
// y pregunta final para comentarios. Escenas con la fórmula del Diablo: impacto desde el cuadro 0, una acción por frase.

const merge = (W: ReturnType<typeof words>) => W.reduce((o, w) => { const p = o[o.length - 1]; if (p && /^\./.test(w.w)) { p.w += w.w; p.e = w.e; } else o.push({ ...w }); return o; }, [] as ReturnType<typeof words>);

// ---------- piezas ----------
const Gate: React.FC<{ t: number; open: number; chains: number }> = ({ t, open, chains }) => (
  <g>
    <circle cx={540} cy={900} r={560} fill="url(#lglow)" opacity={0.25 + open * 0.6} />
    <path d="M250 1500 L 250 700 Q 540 380 830 700 L 830 1500 Z" fill="#1A1420" stroke={GOLD} strokeWidth={10} />
    <rect x={540 - 270 * open} y={760} width={540 * open} height={740} fill="#FFF4D8" opacity={0.9} />
    <g transform={`translate(${-open * 250} 0)`}><path d="M270 1500 L 270 720 Q 400 520 540 500 L 540 1500 Z" fill="#2A1E2A" stroke="#6A5A40" strokeWidth={4} /></g>
    <g transform={`translate(${open * 250} 0)`}><path d="M810 1500 L 810 720 Q 680 520 540 500 L 540 1500 Z" fill="#2A1E2A" stroke="#6A5A40" strokeWidth={4} /></g>
    <g opacity={chains}>{[-1, 1].map((sd) => <path key={sd} d={`M260 ${900 + sd * 200} L 820 ${1100 - sd * 200}`} stroke={RED} strokeWidth={22} strokeDasharray="44 14" opacity={0.95} />)}<circle cx={540} cy={1000} r={60} fill={RED} /><circle cx={540} cy={1000} r={160} fill="url(#rglow)" /></g>
  </g>
);
const Kneel: React.FC<{ x: number; y: number; s: number; c?: string; up?: number }> = ({ x, y, s, c = "#1A2244", up = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-80 0 Q -90 -100 -50 -170 Q 0 -200 50 -170 Q 90 -100 80 0 Z" fill={c} stroke="#FFE6A8" strokeWidth={3} strokeOpacity={0.7} />
    <circle cx={0} cy={-210 - up * 30} r={40} fill={c} stroke="#FFE6A8" strokeWidth={3} strokeOpacity={0.7} />
  </g>
);
const Dove: React.FC<{ x: number; y: number; s: number; t: number; o?: number }> = ({ x, y, s, t, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={260} fill="url(#lglow)" />
    {[-1, 1].map((sd) => <path key={sd} d={`M0 0 Q ${sd * 120} ${-130 - Math.sin(t * 6) * 40} ${sd * 260} ${-60 - Math.sin(t * 6) * 50} Q ${sd * 140} -10 0 20 Z`} fill="#FFFFFF" />)}
    <ellipse cx={0} cy={10} rx={70} ry={34} fill="#FFFFFF" /><circle cx={70} cy={-10} r={26} fill="#FFFFFF" /><path d="M94 -12 L 118 -4 L 94 2 Z" fill={GOLD} />
  </g>
);
const Bubble: React.FC<{ x: number; y: number; on: number; cross: number }> = ({ x, y, on, cross }) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + on * 0.4})`} opacity={on}>
    <path d="M-170 -80 Q -170 -150 -100 -150 L 100 -150 Q 170 -150 170 -80 L 170 0 Q 170 60 100 60 L -40 60 L -90 120 L -80 60 L -100 60 Q -170 60 -170 0 Z" fill="#F4EEE4" />
    <text x={0} y={-25} textAnchor="middle" fontFamily="Georgia, serif" fontWeight={700} fontSize={90} fill="#1A1A1A">#$%!</text>
    <path d={`M-150 -130 L ${-150 + 300 * cross} ${-130 + 170 * cross}`} stroke={RED} strokeWidth={20} strokeLinecap="round" />
    <path d={`M150 -130 L ${150 - 300 * cross} ${-130 + 170 * cross}`} stroke={RED} strokeWidth={20} strokeLinecap="round" />
  </g>
);
const Arm: React.FC<{ t: number; tattoo?: number; glow?: number }> = ({ t, tattoo = 1, glow = 0 }) => (
  <g>
    <path d="M-100 1500 Q 300 1180 640 1040 Q 760 990 860 1010 Q 980 1040 1000 1120 Q 960 1170 860 1170 Q 760 1170 680 1220 Q 360 1420 120 1920 L -100 1920 Z" fill="#B07850" />
    <path d="M-100 1500 Q 300 1180 640 1040 Q 760 990 860 1010" stroke="#FFC08A" strokeWidth={5} fill="none" opacity={0.6} />
    <g transform="translate(930 1085) rotate(-20)"><ellipse rx={130} ry={105} fill="#B07850" />{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-80 + k * 50} -70 Q ${-70 + k * 50} -20 ${-80 + k * 50} 40`} stroke="#7A4E34" strokeWidth={8} fill="none" />)}<path d="M-120 -40 Q -170 10 -110 60" stroke="#7A4E34" strokeWidth={10} fill="none" /><path d="M60 -95 Q 120 -100 130 -40" stroke="#FFC08A" strokeWidth={5} fill="none" opacity={0.6} /></g>
    <g opacity={tattoo} transform="translate(470 1230) rotate(-32) scale(1.3)">
      <path d="M0 -110 L 0 110 M -70 -40 L 70 -40" stroke="#1A1A24" strokeWidth={22} strokeLinecap="round" />
      <path d="M-120 80 Q -60 20 0 80 Q 60 20 120 80" stroke="#1A1A24" strokeWidth={8} fill="none" />
      {Array.from({ length: 5 }, (_, k) => <circle key={k} cx={-90 + k * 45} cy={-150} r={8} fill="#1A1A24" />)}
      <circle r={180} fill="url(#lglow)" opacity={glow * (0.5 + 0.2 * Math.sin(t * 4))} />
    </g>
  </g>
);
const Book: React.FC<{ t: number; hi: number; lines?: number }> = ({ t, hi, lines = 14 }) => (
  <g>
    <circle cx={540} cy={1000} r={520} fill="url(#lglow)" opacity={0.25} />
    <path d="M120 780 L 540 840 L 960 780 L 960 1320 L 540 1380 L 120 1320 Z" fill="url(#parch)" /><path d="M540 840 L 540 1380" stroke="#8A6A3A" strokeWidth={6} />
    {Array.from({ length: lines }, (_, k) => <rect key={k} x={k < lines / 2 ? 170 : 590} y={880 + (k % (lines / 2)) * 60} width={320} height={11} rx={5} fill={k === 9 ? RED : "#8A6A4A"} opacity={k === 9 ? 0.4 + 0.6 * hi * (0.7 + 0.3 * Math.sin(t * 6)) : 0.5} />)}
  </g>
);
const Scissors: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => {
  const a = Math.sin(t * 10) * 12;
  return (<g transform={`translate(${x} ${y})`}>{[-1, 1].map((sd) => <g key={sd} transform={`rotate(${sd * a})`}><path d={`M0 0 L 140 ${sd * 10}`} stroke="#D8D8E0" strokeWidth={12} strokeLinecap="round" /><circle cx={-40} cy={sd * 26} r={24} fill="none" stroke="#D8D8E0" strokeWidth={8} /></g>)}</g>);
};
const XMark: React.FC<{ x: number; y: number; r: number; p: number }> = ({ x, y, r, p }) => (
  <g stroke={RED} strokeWidth={24} strokeLinecap="round"><path d={`M${x - r} ${y - r} L ${x - r + 2 * r * io(p, 0, 0.5)} ${y - r + 2 * r * io(p, 0, 0.5)}`} /><path d={`M${x + r} ${y - r} L ${x + r - 2 * r * io(p, 0.5, 1)} ${y - r + 2 * r * io(p, 0.5, 1)}`} /></g>
);
const Robe2: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-110 0 Q -130 -260 -80 -520 Q 0 -560 0 -560 L 0 0 Z" fill="#6A4A8A" /><path d="M110 0 Q 130 -260 80 -520 Q 0 -560 0 -560 L 0 0 Z" fill="#C8A070" />
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M-100 ${-60 - k * 60} L -10 ${-60 - k * 60}`} stroke="#8A6AAA" strokeWidth={4} />)}
    {Array.from({ length: 8 }, (_, k) => <path key={k} d={`M${20 + (k % 2) * 20} ${-40 - k * 62} L ${60 + (k % 2) * 20} ${-80 - k * 62}`} stroke="#A88050" strokeWidth={4} />)}
    <circle cx={0} cy={-620} r={60} fill="#B07850" /><path d="M-50 -580 Q 0 -500 50 -580 Q 40 -520 0 -500 Q -40 -520 -50 -580 Z" fill="#2A1A10" />
    <g transform={`translate(0 ${Math.sin(t * 2) * 4})`} />
  </g>
);
const Tents: React.FC<{ y: number }> = ({ y }) => (
  <g>{Array.from({ length: 14 }, (_, i) => { const x = 40 + (i % 7) * 160 + (Math.floor(i / 7) % 2) * 80, yy = y + Math.floor(i / 7) * 120, s = 40 + Math.floor(i / 7) * 16; return <path key={i} d={`M${x - s} ${yy} L ${x} ${yy - s * 1.2} L ${x + s} ${yy} Z`} fill="#C8A070" stroke="#6A4A2A" strokeWidth={3} />; })}</g>
);
const Tablets: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={260} fill="url(#lglow)" opacity={0.6} />{[-1, 1].map((sd) => <g key={sd}><path d={`M${sd * 10} 120 L ${sd * 10} -60 Q ${sd * 10} -140 ${sd * 80} -140 Q ${sd * 150} -140 ${sd * 150} -60 L ${sd * 150} 120 Z`} fill="#B8B0A0" stroke="#6A6458" strokeWidth={4} />{Array.from({ length: 5 }, (_, k) => <rect key={k} x={sd > 0 ? 34 : -126} y={-80 + k * 38} width={92} height={8} fill="#6A6458" />)}</g>)}</g>
);
const Heart: React.FC<{ x: number; y: number; s: number; t: number; dark: number }> = ({ x, y, s, t, dark }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + Math.sin(t * 6) * 0.04)})`}>
    <circle r={220} fill={dark > 0.5 ? "url(#rglow)" : "url(#lglow)"} opacity={0.8} />
    <path d="M0 90 C -160 -20 -120 -150 -40 -130 C -10 -122 0 -90 0 -80 C 0 -90 10 -122 40 -130 C 120 -150 160 -20 0 90 Z" fill={dark > 0.5 ? "#8A0A12" : "#FFE6A8"} stroke="#FFFFFF" strokeWidth={4} strokeOpacity={0.6} />
    {Array.from({ length: 6 }, (_, k) => <path key={k} d={`M${-40 + k * 16} -120 q ${Math.sin(t * 2 + k) * 30} -120 ${-20 + k * 8} -260`} stroke="#1A0A0C" strokeWidth={14} fill="none" opacity={dark * 0.55} strokeLinecap="round" />)}
  </g>
);

// ======================== 1 · EL PECADO QUE DIOS NO PERDONA ========================
const WP = merge(words(dpc, { "Mateo": "Mateo" }));
export const ZKPECADO_TOTAL = Math.round((WP[WP.length - 1].e + 0.5) * FPS);
const T1: number[] = [0, 1.92, 4.92, 5.9, 7.7, 10.56, 11.48, 13.66, 14.86, 16.68, 17.68, 20.6, 23.28];
const SP: Sc[] = [
  // 0 · hay un pecado que Dios no perdona: alguien de rodillas ante una puerta de luz encadenada (portada)
  { at: 0, cam: [1.0, 1.12, 0, 60], draw: (lt, t) => (<g>{nightSky(t)}<Gate t={t} open={0} chains={1} /><Ground y={1500} c="#0A0A14" /><Kneel x={540} y={1700} s={1.2} /></g>) },
  // 1 · Jesús lo dijo con sus propias palabras: de luz, sobre un monte, ante la gente
  { at: 0, cam: [1.12, 1.0, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<path d="M-100 1500 Q 540 1150 1180 1500 L 1180 1920 L -100 1920 Z" fill="#10142A" /><LightPerson x={540} y={1300} s={0.95} t={t} arms={0.35 + 0.15 * Math.sin(t * 3)} /><People y={1760} n={11} s={0.5} t={t} /></g>) },
  // 2 · Mateo 12: el rollo
  { at: 0, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<Scroll txt={["«Todo pecado será perdonado…", "menos la blasfemia", "contra el Espíritu»"]} ref_="MATEO 12:31" on={io(lt, 0, 0.3)} /></g>) },
  // 3 · todo pecado será perdonado: las cadenas de la gente se rompen en luz
  { at: 0, cam: [1.0, 1.12, 0, 60], draw: (lt, t) => { const b = io(lt, 0.2, 0.9); return (<g>{nightSky(t)}<Beams t={t} n={5} o={b} /><Crowd y={1700} /><g opacity={1 - b}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${20 + i * 120} 1500 l 80 0`} stroke={RED} strokeWidth={14} strokeDasharray="20 8" />)}</g>{Array.from({ length: 18 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={1480 - b * 600 * rnd(i + 3)} r={6} fill="#FFF4D8" opacity={b * (1 - io(lt, 1.2, 1.8))} />)}</g>); } },
  // 4 · menos la blasfemia contra el Espíritu Santo: la paloma de luz, y alguien le da la espalda
  { at: 0, cam: [1.12, 1.0, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<Dove x={540} y={700} s={1.2} t={t} /><Ground y={1550} c="#0A0A14" /><g transform={`translate(${io(lt, 0.4, 1.6) * 160} 0)`}><Fig x={640} y={1550} s={1.1} t={t} face={1} fill="#0A0A10" rim={RED} walk={io(lt, 0.4, 0.6)} /></g></g>) },
  // 5 · ¿y qué es eso?
  { at: 0, cam: [1.0, 1.25, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#050203" /><circle cx={540} cy={1000} r={300} fill="url(#rglow)" opacity={0.6} /><Big txt="?" y={1150} on={io(lt, 0, 0.25)} size={420} c={RED} /></g>) },
  // 6 · no es una grosería que se te escapó: alguien se tapa la boca, el globo #$%! se tacha
  { at: 0, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<Ground y={1600} c="#0A0A14" /><Fig x={380} y={1600} s={1.3} t={t} arms={0.55} fill="#2C3E70" rim="#A8C8FF" /><Bubble x={700} y={780} on={io(lt, 0, 0.3)} cross={io(lt, 0.7, 1.2)} /></g>) },
  // 7 · es ver a Dios obrando: Jesús sana a un hombre de rodillas, la gente mira
  { at: 0, cam: [1.0, 1.12, 0, 40], draw: (lt, t) => (<g>{nightSky(t)}<Ground y={1550} c="#10142A" /><LightPerson x={380} y={1550} s={0.9} t={t} arms={0.5} /><path d="M470 1150 L 650 1270" stroke="#FFF4D8" strokeWidth={70 * io(lt, 0.2, 0.6)} opacity={0.3} strokeLinecap="round" style={{ filter: "blur(10px)" }} /><circle cx={700} cy={1300} r={200} fill="url(#lglow)" opacity={io(lt, 0.4, 1)} /><Kneel x={700} y={1550} s={1.0} up={io(lt, 0.6, 1.2)} /><People y={1820} n={9} s={0.45} t={t} /></g>) },
  // 8 · y decir que es obra del diablo: un hombre señala y detrás de la luz aparece la sombra del diablo
  { at: 0, cam: [1.0, 1.12, 0, 0], draw: (lt, t) => (<g>{hell(t)}<g opacity={io(lt, 0.3, 1.0) * 0.8}><Demon x={420} y={1500} s={1.5} t={t} wing={io(lt, 0.3, 1.0)} /></g><LightPerson x={420} y={1550} s={0.8} t={t} arms={0.5} /><Ground y={1550} c="#140406" /><Fig x={860} y={1560} s={1.1} t={t} arms={0.4} face={-1} fill="#1A0A0C" rim={RED} /><path d={`M800 1180 L ${800 - io(lt, 0, 0.4) * 150} 1120`} stroke="#1A0A0C" strokeWidth={26} strokeLinecap="round" /></g>) },
  // 9 · hasta el final: se va a la oscuridad y la puerta se cierra
  { at: 0, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<rect width={1080} height={1920} fill="#000" opacity={io(lt, 0.3, 1.5) * 0.6} /><Gate t={t} open={1 - io(lt, 0.2, 1.4)} chains={io(lt, 1.2, 1.6)} /><Ground y={1500} c="#0A0A14" /><Fig x={540 + io(lt, 0, 1.6) * 420} y={1700} s={0.9} t={t} walk={1} fill="#1A0A0C" rim={RED} /></g>) },
  // 10 · si tienes miedo de haberlo cometido: alguien solo, sentado, cabeza baja
  { at: 0, cam: [1.15, 1.0, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="#05060E" /><Stars t={t} n={50} /><circle cx={540} cy={1500} r={300} fill="url(#lglow)" opacity={0.1} /><Ground y={1600} c="#0A0A14" /><Kneel x={540} y={1610} s={1.4} c="#1A2244" /></g>) },
  // 11 · ese miedo es la prueba de que no lo hiciste: la luz cae sobre él, alza la cabeza, se rompen las cadenas
  { at: 0, cam: [1.0, 1.15, 0, -60], draw: (lt, t) => { const l = io(lt, 0, 0.8); return (<g><rect width={1080} height={1920} fill="#05060E" /><Stars t={t} n={50} /><rect x={540 - 160 * l} y={0} width={320 * l} height={1600} fill="url(#beam)" /><circle cx={540} cy={1400} r={500 * l} fill="url(#lglow)" opacity={0.8} /><Ground y={1600} c="#0A0A14" /><Kneel x={540} y={1610} s={1.4} c="#2C3E70" up={io(lt, 0.4, 1.0)} /></g>); } },
  // 12 · ¿tú sabías esto? te leo en los comentarios: la puerta se abre, entra en la luz → empalma con el cuadro 0
  { at: 0, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<Gate t={t} open={io(lt, 0, 1.2)} chains={1 - io(lt, 0, 0.4)} /><Ground y={1500} c="#0A0A14" /><Fig x={540} y={1720 - io(lt, 0.5, 2.5) * 160} s={1.0 - io(lt, 0.5, 2.5) * 0.3} t={t} walk={1} fill="#2C3E70" rim="#FFF4D8" /></g>) },
];
const SPS = () => [...SP].map((s, i) => ({ ...s, at: T1[i] ?? s.at })).sort((a, b) => a.at - b.at);
export const ZKPecado: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKPECADO_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><PDefs /><XDefs /></svg>
      <Stage scenes={SPS()} t={t} />
      <Finish f={f} />
      <Cap t={Math.max(t, WP[0].s)} W={WP} keys={new Set(["pecado", "perdona", "jesus", "perdonado", "blasfemia", "espiritu", "groseria", "dios", "diablo", "final", "miedo", "prueba", "comentarios"])} />
      <Audio src={staticFile("zk21/pecado.wav")} />
      <Audio src={staticFile("zk/songs/short2_ah.mp3")} trimBefore={250 * FPS} volume={(fr) => 0.32 * (1 - io(fr / FPS, T - 0.4, T))} />
    </AbsoluteFill>
  );
};

// ======================== 2 · ¿TATUARTE ES PECADO? ========================
const WT = merge(words(dta, {}));
export const ZKTATUAJE_TOTAL = Math.round((WT[WT.length - 1].e + 0.5) * FPS);
const T2: number[] = [0, 1.14, 3.98, 8.02, 10.76, 12.38, 14.74, 15.92, 18.28, 19.34, 21.68, 6.94, 23.56];
const dark = (t: number) => (<g><rect width={1080} height={1920} fill="url(#navy)" /><Stars t={t} n={60} /></g>);
const ST: Sc[] = [
  // 0 · ¿tatuarte es pecado?: brazo tatuado en primer plano y un signo rojo (portada)
  { at: 0, cam: [1.0, 1.1, -40, 0], draw: (lt, t) => (<g>{dark(t)}<Arm t={t} glow={0.4} /><Big txt="?" y={700} on={1} size={300} c={RED} /></g>) },
  // 1 · la Biblia sí tiene un versículo: se ilumina una línea en rojo
  { at: 0, cam: [1.2, 1.0, 0, 0], draw: (lt, t) => (<g>{dark(t)}<Book t={t} hi={io(lt, 0.3, 0.8)} /></g>) },
  // 2 · Levítico 19: el rollo
  { at: 0, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g>{dark(t)}<Scroll txt={["«No imprimirán", "en ustedes", "señal alguna»"]} ref_="LEVÍTICO 19:28" on={io(lt, 0, 0.3)} /></g>) },
  // 3 · casi nadie lee el resto: la cámara se aleja y aparece todo el capítulo
  { at: 0, cam: [1.6, 0.9, 0, 0], draw: (lt, t) => (<g>{dark(t)}<Book t={t} hi={1} lines={20} /><circle cx={720} cy={1000} r={120} fill="none" stroke={GOLD} strokeWidth={14} /><path d="M805 1085 L 900 1180" stroke={GOLD} strokeWidth={22} strokeLinecap="round" /></g>) },
  // 4 · no te cortes la punta de la barba: tijeras junto a la barba, tachado
  { at: 0, cam: [1.0, 1.12, 0, 0], draw: (lt, t) => (<g>{dark(t)}<circle cx={540} cy={820} r={260} fill="#B07850" /><path d="M300 860 Q 540 1400 780 860 Q 700 1000 540 1010 Q 380 1000 300 860 Z" fill="#3A2414" /><circle cx={450} cy={760} r={18} fill="#1A1A1A" /><circle cx={630} cy={760} r={18} fill="#1A1A1A" /><Scissors x={700} y={1180} t={t} /><XMark x={540} y={1050} r={260} p={io(lt, 0.6, 1.2)} /><Label txt="LEVÍTICO 19:27" y={1600} on={io(lt, 0.3, 0.6)} /></g>) },
  // 5 · ni uses ropa de dos telas: túnica de dos telas, tachada
  { at: 0, cam: [1.12, 1.0, 0, 0], draw: (lt, t) => (<g>{dark(t)}<Robe2 x={540} y={1550} s={1.4} t={t} /><XMark x={540} y={1150} r={280} p={io(lt, 0.4, 1.0)} /><Label txt="LEVÍTICO 19:19" y={1700} on={io(lt, 0.2, 0.5)} /></g>) },
  // 6 · eran leyes para Israel: campamento en el desierto y las tablas
  { at: 0, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g><rect width={1080} height={1920} fill="url(#hsky)" /><circle cx={540} cy={1200} r={300} fill="#FFE0A0" opacity={0.7} /><path d="M-100 1300 Q 540 1220 1180 1300 L 1180 1920 L -100 1920 Z" fill="#8A6A3A" /><Tents y={1450} /><Tablets x={540} y={800} s={1.1} /></g>) },
  // 7 · ligadas a ritos por los muertos: luto alrededor de una tumba, de noche, junto a un ídolo
  { at: 0, cam: [1.0, 1.15, 0, 0], draw: (lt, t) => (<g>{hell(t)}<path d="M380 1500 L 380 1000 Q 540 860 700 1000 L 700 1500 Z" fill="#2A1A14" /><path d="M430 960 L 380 860 M 650 960 L 700 860" stroke="#4A3A2A" strokeWidth={26} /><Ground y={1500} c="#140406" /><rect x={420} y={1520} width={240} height={70} fill="#3A2A2A" />{[-1, 1].map((sd) => [0, 1].map((k) => <Fig key={`${sd}${k}`} x={540 + sd * (240 + k * 160)} y={1640 + k * 40} s={0.8} t={t + k} arms={0.6 + 0.3 * Math.sin(t * 4 + k)} fill="#1A0A0C" rim={RED} face={sd > 0 ? -1 : 1} />))}<Embers t={t} n={40} /></g>) },
  // 8 · y Jesús dijo
  { at: 0, cam: [1.12, 1.0, 0, 0], draw: (lt, t) => (<g>{nightSky(t)}<path d="M-100 1500 Q 540 1150 1180 1500 L 1180 1920 L -100 1920 Z" fill="#10142A" /><LightPerson x={540} y={1300} s={0.95} t={t} arms={0.3} /><People y={1760} n={11} s={0.5} t={t} /></g>) },
  // 9 · lo que te contamina no es lo de afuera: una silueta con marcas por fuera, neutras
  { at: 0, cam: [1.0, 1.1, 0, 0], draw: (lt, t) => (<g>{dark(t)}<Ground y={1650} c="#0A0A14" /><Hooded x={540} y={1650} s={2.4} c="#2C3E70" />{Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${420 + (i % 3) * 90} ${1100 + Math.floor(i / 3) * 180} l 30 -30 m -30 0 l 30 30`} stroke="#1A1A24" strokeWidth={10} opacity={io(lt, i * 0.1, i * 0.1 + 0.3)} />)}<Label txt="MARCOS 7:15" y={1780} on={io(lt, 0.3, 0.6)} /></g>) },
  // 10 · sino lo que sale del corazón: el corazón, del que sale humo oscuro
  { at: 0, cam: [1.0, 1.2, 0, 0], draw: (lt, t) => (<g>{dark(t)}<Hooded x={540} y={1900} s={3.4} c="#1A2244" /><Heart x={540} y={1150} s={1.3} t={t} dark={io(lt, 0.5, 1.0)} /></g>) },
  // 12 (va en 6,94 s) · «señal alguna»: el tatuaje se marca en rojo sobre el brazo
  { at: 0, cam: [1.25, 1.4, 120, 60], draw: (lt, t) => (<g>{dark(t)}<Arm t={t} glow={0} /><circle cx={470} cy={1230} r={220} fill="url(#rglow)" opacity={io(lt, 0, 0.4)} /><circle cx={470} cy={1230} r={200} fill="none" stroke={RED} strokeWidth={10} opacity={io(lt, 0.1, 0.4)} /></g>) },
  // 11 · ¿tú te harías un tatuaje? te leo en los comentarios: vuelve el brazo → empalma con el cuadro 0
  { at: 0, cam: [1.1, 1.0, 0, 0], draw: (lt, t) => (<g>{dark(t)}<Arm t={t} glow={1} /><Big txt="?" y={700} on={io(lt, 0.3, 0.7)} size={300} c={RED} /></g>) },
];
const STS = () => [...ST].map((s, i) => ({ ...s, at: T2[i] ?? s.at })).sort((a, b) => a.at - b.at);
export const ZKTatuaje: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, T = ZKTATUAJE_TOTAL / FPS;
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><PDefs /><XDefs /></svg>
      <Stage scenes={STS()} t={t} />
      <Finish f={f} />
      <Cap t={Math.max(t, WT[0].s)} W={WT} keys={new Set(["tatuarte", "pecado", "biblia", "versiculo", "levitico", "resto", "barba", "telas", "israel", "muertos", "jesus", "afuera", "corazon", "tatuaje", "comentarios"])} />
      <Audio src={staticFile("zk21/tatuaje.wav")} />
      <Audio src={staticFile("zk/songs/zk1_ah.mp3")} volume={(fr) => 0.32 * (1 - io(fr / FPS, T - 0.4, T))} />
    </AbsoluteFill>
  );
};
void Clouds; void Embers;
