import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import di from "../../public/zk16/inf.json";
import { FPS, KFONT } from "../kit/Kit";
import { rnd } from "./Kit";
import { io } from "./RefNoe";

// Estilo "curiosidades épicas" (referencia viral) en dos versiones:
// A = fiel a la referencia (noche azul + oro, luz protagonista) · B = Dark ZK (negro + rojo + oro, grano y viñeta).
type Pal = { skyT: string; skyB: string; horizon: string; fire1: string; fire2: string; fire3: string; sil: string; rim: string; gold: string; ray: string; grain: number; vig: number; hl: string };
const A: Pal = { skyT: "#0B1430", skyB: "#3A2A4A", horizon: "#FF8A3A", fire1: "#FF6A1A", fire2: "#FFB040", fire3: "#FFE8A0", sil: "#1A2240", rim: "#FFB86A", gold: "#E8C060", ray: "rgba(255,230,180,0.18)", grain: 0.08, vig: 0.35, hl: "#2F5BD8" };
const B: Pal = { skyT: "#020103", skyB: "#1A0306", horizon: "#D30F17", fire1: "#B80A12", fire2: "#FF3A1A", fire3: "#FFB060", sil: "#050203", rim: "#FF3A30", gold: "#C9A04A", ray: "rgba(255,60,40,0.12)", grain: 0.2, vig: 0.65, hl: "#D30F17" };

type Wd = { w: string; s: number; e: number };
const W: Wd[] = (di as unknown as { chunks: { text: string; timestamp: [number, number] }[] }).chunks.map((c) => ({ w: c.text.trim(), s: c.timestamp[0], e: c.timestamp[1] }));
export const ZK16_TOTAL = 150;
const nrm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");
const KEYS = new Set(["infierno", "biblia", "jesus"]);

// subtítulo de la referencia: arriba, 2–4 palabras, la clave resaltada con recuadro
const Cap: React.FC<{ t: number; p: Pal }> = ({ t, p }) => {
  const groups: Wd[][] = [];
  W.forEach((w) => { const g = groups[groups.length - 1]; if (!g || g.length >= 4 || /[?.,]$/.test(g[g.length - 1].w)) groups.push([w]); else g.push(w); });
  const g = groups.find((x, i) => t >= x[0].s - 0.05 && t < (groups[i + 1]?.[0].s ?? 99) - 0.05);
  if (!g) return null;
  return (
    <div style={{ position: "absolute", top: 330, left: 70, right: 70, textAlign: "center", fontFamily: KFONT, fontWeight: 600, fontSize: 62, color: "#fff", textShadow: "0 4px 16px rgba(0,0,0,0.85)" }}>
      {g.map((w, i) => {
        const on = t >= w.s - 0.05, k = on && KEYS.has(nrm(w.w));
        return <React.Fragment key={i}>{i ? " " : ""}<span style={{ opacity: on ? 1 : 0.35, fontWeight: k ? 800 : 600, background: k ? p.hl : undefined, padding: k ? "0 12px" : undefined, borderRadius: 6 }}>{w.w}</span></React.Fragment>;
      })}
    </div>
  );
};

const Scene: React.FC<{ p: Pal; dark: boolean }> = ({ p, dark }) => {
  const f = useCurrentFrame(), t = f / FPS, T = ZK16_TOTAL / FPS;
  const z = 1.0 + io(t, 0, T) * 0.22;
  const HZ = 1180;
  return (
    <AbsoluteFill style={{ background: p.skyT, overflow: "hidden" }}>
      <svg width={1080} height={1920} style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={p.skyT} /><stop offset="70%" stopColor={p.skyB} /><stop offset="100%" stopColor={p.horizon} /></linearGradient>
          <radialGradient id="glow"><stop offset="0%" stopColor={p.fire2} stopOpacity={0.9} /><stop offset="100%" stopColor={p.fire1} stopOpacity={0} /></radialGradient>
          <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={p.fire3} /><stop offset="12%" stopColor={p.fire2} /><stop offset="45%" stopColor={p.fire1} /><stop offset="100%" stopColor="#0A0203" /></linearGradient>
          <filter id="soft"><feGaussianBlur stdDeviation="18" /></filter>
          <filter id="g8"><feGaussianBlur stdDeviation="6" /></filter>
        </defs>
        <g transform={`translate(540 ${HZ}) scale(${z}) translate(-540 ${-HZ + io(t, 0, T) * 40})`}>
          <rect width={1080} height={HZ + 40} fill="url(#sky)" />
          {!dark ? Array.from({ length: 90 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={rnd(i + 30) * 700} r={1 + rnd(i + 7) * 2} fill="#fff" opacity={0.3 + 0.5 * rnd(i + 2)} />) : null}
          {/* nubes de humo que se mueven */}
          {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={(rnd(i + 50) * 1300 - 100 + t * (10 + i * 4)) % 1300 - 100} cy={300 + i * 70} rx={260} ry={60} fill={dark ? "#2A0A0C" : "#5A4A6A"} opacity={0.35} filter="url(#soft)" />)}
          {/* rayos de luz desde arriba */}
          {[-200, 0, 200].map((dx, i) => <path key={i} d={`M${540 + dx - 30} 0 L ${540 + dx + 30} 0 L ${540 + dx * 2.2 + 220} ${HZ} L ${540 + dx * 2.2 - 220} ${HZ} Z`} fill={p.ray} opacity={0.6 + 0.4 * Math.sin(t * 2 + i)} />)}
          {/* resplandor del horizonte */}
          <ellipse cx={540} cy={HZ} rx={900} ry={260} fill="url(#glow)" opacity={0.9} />
          {/* acantilados en silueta con borde de luz */}
          <path d={`M-100 ${HZ + 40} L -100 760 Q 60 700 140 820 Q 220 760 300 900 L 360 ${HZ + 40} Z`} fill={p.sil} />
          <path d="M-100 760 Q 60 700 140 820 Q 220 760 300 900 L 360 1120" stroke={p.rim} strokeWidth={4} fill="none" opacity={0.8} />
          <path d={`M1180 ${HZ + 40} L 1180 720 Q 1020 680 960 800 Q 860 760 800 900 L 720 ${HZ + 40} Z`} fill={p.sil} />
          <path d="M1180 720 Q 1020 680 960 800 Q 860 760 800 900 L 720 1120" stroke={p.rim} strokeWidth={4} fill="none" opacity={0.8} />
        </g>
        {/* lago de fuego (primer plano) */}
        <g transform={`translate(540 ${HZ}) scale(${z}) translate(-540 ${-HZ})`}>
          <rect x={-200} y={HZ + 30} width={1480} height={620} fill="url(#lake)" /><rect x={-200} y={HZ + 640} width={1480} height={600} fill="#0A0203" />
          {Array.from({ length: 14 }, (_, r) => {
            const y = HZ + 50 + r * r * 5.5, a = 6 + r * 2.5;
            const d = Array.from({ length: 30 }, (_, k) => { const x = -200 + k * 52; return `${k ? "L" : "M"}${x} ${y + Math.sin(k * 0.8 + t * 3 + r) * a}`; }).join(" ");
            return <path key={r} d={d} stroke={r % 2 ? p.fire3 : p.fire1} strokeWidth={3 + r * 0.5} fill="none" opacity={0.55} />;
          })}
          {/* llamas */}
          {Array.from({ length: 18 }, (_, k) => {
            const x = (k / 17) * 1200 - 60, h = 50 + rnd(k) * 110, ph = t * (4 + rnd(k + 1) * 3) + k;
            return <g key={k}><ellipse cx={x} cy={HZ + 40 - h * 0.3} rx={50} ry={h * 0.6} fill={p.fire2} opacity={0.35} filter="url(#g8)" /><path d={`M${x - 22} ${HZ + 60} Q ${x - 30 + Math.sin(ph) * 10} ${HZ + 60 - h * 0.55} ${x + Math.sin(ph * 1.3) * 12} ${HZ + 60 - h * 0.8} Q ${x + 24} ${HZ + 60 - h * 0.45} ${x + 22} ${HZ + 60} Z`} fill={k % 3 ? p.fire2 : p.fire3} opacity={0.8} /></g>;
          })}
        </g>
        {/* puerta gigante al fondo y multitud diminuta (escala épica) */}
        <g transform={`translate(540 ${1180}) scale(${z}) translate(-540 -1180)`}>
          <path d="M420 1180 L 420 860 Q 540 760 660 860 L 660 1180 Z" fill={p.sil} />
          <path d="M450 1180 L 450 880 Q 540 800 630 880 L 630 1180 Z" fill={p.fire2} opacity={0.55 + 0.2 * Math.sin(t * 5)} />
          <path d="M420 860 Q 540 760 660 860" stroke={p.rim} strokeWidth={4} fill="none" />
          {Array.from({ length: 60 }, (_, i) => <g key={i}><circle cx={300 + i * 8 + rnd(i) * 6} cy={1168 - rnd(i + 2) * 6} r={3} fill={p.sil} /><rect x={298 + i * 8 + rnd(i) * 6} y={1170 - rnd(i + 2) * 6} width={4} height={10} fill={p.sil} /></g>)}
        </g>
        {/* persona de espaldas en primer plano, sobre una roca, mirando el abismo */}
        <g transform={`translate(${300 - io(t, 0, 5) * 20} 1920) scale(0.8)`}>
          <path d="M-400 0 L -400 -330 Q -200 -400 -40 -360 Q 120 -330 180 -250 L 260 0 Z" fill="#030102" />
          <path d="M-40 -360 Q 120 -330 180 -250" stroke={p.rim} strokeWidth={5} fill="none" />
          <g transform="translate(0 -345)">
            <path d={`M-120 0 Q -130 -180 -118 -300 Q -110 -350 -60 -362 L 60 -362 Q 110 -350 118 -300 Q 130 -180 ${124 + Math.sin(t * 2) * 8} 0 Z`} fill="#050203" />
            <rect x={-26} y={-392} width={52} height={40} fill="#050203" />
            <ellipse cx={0} cy={-440} rx={50} ry={58} fill="#050203" />
            <path d="M-50 -470 Q 0 -520 50 -470 Q 30 -486 0 -490 Q -30 -486 -50 -470 Z" fill="#050203" />
            <path d={`M118 -300 Q 130 -180 ${124 + Math.sin(t * 2) * 8} 0`} stroke={p.rim} strokeWidth={5} fill="none" />
            <path d="M60 -362 Q 110 -350 118 -300 M 44 -472 Q 54 -440 42 -404" stroke={p.rim} strokeWidth={4} fill="none" />
          </g>
        </g>
        {/* silueta pequeña al borde: escala épica */}
        <g opacity={0} transform={`translate(540 ${HZ + 14 - io(t, 0, T) * 30}) scale(${0.55 + io(t, 0, T) * 0.15})`}>
          <ellipse cx={0} cy={4} rx={60} ry={8} fill="rgba(0,0,0,0.5)" />
          <path d="M-26 0 L -30 -150 Q -30 -175 0 -178 Q 30 -175 30 -150 L 26 0 Z" fill={p.sil} />
          <circle cx={0} cy={-200} r={24} fill={p.sil} />
          <path d="M30 -150 L 26 0 M 24 -210 Q 30 -195 24 -182" stroke={p.rim} strokeWidth={3} fill="none" />
        </g>
        {/* brasas que suben */}
        {Array.from({ length: 50 }, (_, i) => {
          const life = (t * (0.25 + rnd(i) * 0.3) + rnd(i + 9)) % 1;
          return <circle key={i} cx={rnd(i + 3) * 1080 + Math.sin(t * 2 + i) * 20} cy={1700 - life * 1400} r={2 + rnd(i + 5) * 4} fill={p.fire3} opacity={(1 - life) * 0.9} />;
        })}
      </svg>
      {/* grano + viñeta */}
      <svg width={1080} height={1920} style={{ position: "absolute", mixBlendMode: "overlay", opacity: p.grain }}>
        <filter id="gr"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 8} /><feColorMatrix type="saturate" values="0" /></filter>
        <rect width={1080} height={1920} filter="url(#gr)" />
      </svg>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 45%, rgba(0,0,0,${p.vig}) 100%)` }} />
      <Cap t={t} p={p} />
      <Audio src={staticFile("zk16/inf.wav")} />
      <Audio src={staticFile("zk/songs/short3.mp3")} volume={0.2} />
    </AbsoluteFill>
  );
};
export const ZK16A: React.FC = () => <Scene p={A} dark={false} />;
export const ZK16B: React.FC = () => <Scene p={B} dark />;
