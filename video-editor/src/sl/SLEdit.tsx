import React from "react";
import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import { AbsoluteFill, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";

// SL · edit de anime estilo "Be the person who still tries" (3 dic.): 9:16 completo, escenas de máx. 2 s literales
// a cada frase, subtítulos serif (palabra chica + palabra grande, blanco y rojo), tarjeta blanca a mitad,
// cierre en mayúsculas. Voz del usuario + canción ahogada.

loadFont({ family: "PF", url: staticFile("fonts/playfair-display-latin-900-normal.woff2"), weight: "900" });
loadFont({ family: "PFm", url: staticFile("fonts/playfair-display-latin-500-normal.woff2"), weight: "500" });
loadFont({ family: "PFi", url: staticFile("fonts/playfair-display-latin-700-italic.woff2"), weight: "700", style: "italic" });

const FPS = 30;
const RED = "#E0262E";
type Clip = { at: number; src: string; from?: number; zoom?: [number, number] };
type Line = { at: number; end: number; small?: string; big: string; red?: boolean; pos?: "top" | "mid" | "low"; kind?: "card" | "end"; big2?: string };
type Edit = { clips: Clip[]; lines: Line[]; voice: string; song: string; dur: number; songVol: number };

export const Scene: React.FC<{ c: Clip; dur: number }> = ({ c, dur }) => {
  const f = useCurrentFrame();
  const [z0, z1] = c.zoom ?? [1.0, 1.08];
  const z = interpolate(f, [0, dur * FPS], [z0, z1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <OffthreadVideo src={staticFile(c.src)} startFrom={Math.round((c.from ?? 1) * FPS)} muted style={{ width: "100%", height: "100%", objectFit: "cover", filter: "contrast(1.08) saturate(1.12) brightness(0.95)" }} />
    </AbsoluteFill>
  );
};
const CaptionLine: React.FC<{ l: Line; t: number; f: number }> = ({ l, t, f }) => {
  const k = spring({ frame: f - Math.round(l.at * FPS), fps: FPS, config: { damping: 14, stiffness: 160 } });
  const kb = spring({ frame: f - Math.round((l.at + 0.18) * FPS), fps: FPS, config: { damping: 13, stiffness: 160 } });
  const y = l.pos === "top" ? 520 : l.pos === "low" ? 1300 : 900;
  const shadow = "0 4px 14px rgba(0,0,0,0.75), 0 2px 3px rgba(0,0,0,0.6)";
  if (l.kind === "card") {
    return (
      <AbsoluteFill style={{ background: "#F7F4EE", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <div style={{ fontFamily: "PF", fontSize: 120, color: "#121212", letterSpacing: -2, transform: `scale(${0.85 + 0.15 * k})`, opacity: k }}>{l.big}</div>
        {l.big2 ? <div style={{ fontFamily: "PFi", fontSize: 150, color: RED, marginTop: -20, transform: `translateY(${(1 - kb) * 30}px)`, opacity: kb }}>{l.big2}</div> : null}
      </AbsoluteFill>
    );
  }
  if (l.kind === "end") {
    return (
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", background: `rgba(0,0,0,${0.45 * k})` }}>
        <div style={{ fontFamily: "PF", fontSize: 92, color: "#FFFFFF", letterSpacing: 4, textAlign: "center", lineHeight: 1.05, textShadow: shadow, transform: `scale(${0.9 + 0.1 * k})`, opacity: k, padding: "0 60px" }}>{l.big}</div>
        {l.big2 ? <div style={{ fontFamily: "PF", fontSize: 200, color: RED, letterSpacing: 6, textShadow: shadow, transform: `scale(${1.4 - 0.4 * kb})`, opacity: kb }}>{l.big2}</div> : null}
      </AbsoluteFill>
    );
  }
  return (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, textShadow: shadow }}>
      {l.small ? <div style={{ fontFamily: "PFm", fontSize: 64, color: "#FFFFFF", transform: `translateY(${(1 - k) * 18}px)`, opacity: k }}>{l.small}</div> : null}
      <div style={{ fontFamily: "PF", fontSize: l.big.length > 14 ? 104 : 136, lineHeight: 0.95, color: l.red ? RED : "#FFFFFF", textAlign: "right", letterSpacing: -2, transform: `translateY(${(1 - kb) * 26}px) scale(${0.92 + 0.08 * kb})`, transformOrigin: "right center", opacity: kb, WebkitTextStroke: l.red ? "2px rgba(0,0,0,0.25)" : undefined }}>{l.big}</div>
    </div>
  );
};
export const Grain: React.FC<{ f: number }> = ({ f }) => (
  <>
    <svg width={1080} height={1920} style={{ position: "absolute", mixBlendMode: "overlay", opacity: 0.16 }}><filter id="g"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={f % 7} /><feColorMatrix type="saturate" values="0" /></filter><rect width={1080} height={1920} filter="url(#g)" /></svg>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.6) 100%)" }} />
  </>
);
const EditComp: React.FC<{ e: Edit }> = ({ e }) => {
  const f = useCurrentFrame(), t = f / FPS;
  const C = [...e.clips].sort((a, b) => a.at - b.at);
  const line = [...e.lines].reverse().find((l) => t >= l.at && t < l.end);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {C.map((c, i) => { const end = C[i + 1]?.at ?? e.dur; const d = end - c.at; return <Sequence key={i} from={Math.round(c.at * FPS)} durationInFrames={Math.max(1, Math.round(d * FPS))}><Scene c={c} dur={d} /></Sequence>; })}
      <Grain f={f} />
      {line ? <CaptionLine l={line} t={t} f={f} /> : null}
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: C.some((c) => t >= c.at && t < c.at + 0.07 && c.at > 0) ? 0.18 : 0 }} />
      <Audio src={staticFile(e.voice)} />
      <Audio src={staticFile(e.song)} volume={(fr) => e.songVol * interpolate(fr / FPS, [0, 0.3, e.dur - 0.6, e.dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    </AbsoluteFill>
  );
};

// ======================== 1 · IPPO — EL QUE SE LEVANTA ========================
const I = "sl-ippo2/";
export const IPPO_EDIT: Edit = {
  voice: "slx/voz1_hi.wav", song: "slx/songA_ah.wav", dur: 13.9, songVol: 0.11,
  clips: [
    { at: 0, src: I + "s13.mp4", from: 1.03, zoom: [1.12, 1.0] },
    { at: 1.36, src: I + "s16.mp4", from: 1.68 },
    { at: 2.56, src: I + "s01.mp4", from: 1.53, zoom: [1.0, 1.15] },
    { at: 3.1, src: I + "s04.mp4", from: 1.43, zoom: [1.1, 1.0] },
    { at: 3.5, src: I + "s14.mp4", from: 0.93 },
    { at: 4.02, src: I + "s00.mp4", from: 3.87, zoom: [1.0, 1.18] },
    { at: 5.4, src: I + "s02.mp4", from: 1.38 },
    { at: 6.98, src: I + "s19.mp4", from: 0.95, zoom: [1.0, 1.2] },
    { at: 8.82, src: I + "s15.mp4", from: 1.33 },
    { at: 9.76, src: I + "s22.mp4", from: 1.53, zoom: [1.15, 1.0] },
    { at: 11.24, src: I + "s03.mp4", from: 6.45, zoom: [1.0, 1.12] },
    { at: 12.3, src: I + "s20.mp4", from: 1.70, zoom: [1.0, 1.1] },
  ],
  lines: [
    { at: 0.0, end: 1.36, small: "No gana", big: "el más fuerte.", pos: "top" },
    { at: 1.36, end: 2.56, small: "Gana el que", big: "se levanta.", red: true, pos: "mid" },
    { at: 2.56, end: 3.1, big: "Una vez.", pos: "mid" },
    { at: 3.1, end: 3.5, big: "Y otra.", pos: "mid" },
    { at: 3.5, end: 4.02, big: "Y otra más.", red: true, pos: "mid" },
    { at: 4.02, end: 5.4, small: "Cuando", big: "duele.", red: true, pos: "low" },
    { at: 5.4, end: 6.98, small: "Cuando nadie", big: "cree en ti.", pos: "top" },
    { at: 6.98, end: 8.82, small: "Cuando hasta tú", big: "dudas.", red: true, pos: "mid" },
    { at: 8.82, end: 9.76, big: "LEVÁNTATE", big2: "igual.", kind: "card" },
    { at: 9.76, end: 11.24, small: "Porque caer", big: "no te define.", pos: "low" },
    { at: 11.24, end: 13.9, big: "QUEDARTE EN EL SUELO,", big2: "SÍ.", kind: "end" },
  ],
};
// ======================== 2 · ROCK LEE — DISCIPLINA ========================
const L = "sl-lee/", L2 = "sl-lee2/";
export const LEE_EDIT: Edit = {
  voice: "slx/voz2_hi.wav", song: "slx/songB_ah.wav", dur: 13.8, songVol: 0.19,
  clips: [
    { at: 0, src: L + "s13.mp4", from: 1.20, zoom: [1.12, 1.0] },
    { at: 1.96, src: L2 + "s28.mp4", from: 1.28 },
    { at: 2.9, src: L + "s08.mp4", from: 1.40, zoom: [1.0, 1.15] },
    { at: 3.8, src: L2 + "s03.mp4", from: 1.55 },
    { at: 4.7, src: L2 + "s15.mp4", from: 0.85, zoom: [1.1, 1.0] },
    { at: 5.58, src: L + "s10.mp4", from: 2.32 },
    { at: 6.22, src: L + "s11.mp4", from: 0.93 },
    { at: 7.12, src: L + "s19.mp4", from: 1.23, zoom: [1.0, 1.15] },
    { at: 8.5, src: L2 + "s20.mp4", from: 1.28, zoom: [1.0, 1.2] },
    { at: 9.46, src: L2 + "s04.mp4", from: 1.50 },
    { at: 10.16, src: L + "s26.mp4", from: 0.68, zoom: [1.2, 1.0] },
    { at: 11.2, src: L + "s25.mp4", from: 0.80, zoom: [1.0, 1.15] },
    { at: 12.5, src: L2 + "s30.mp4", from: 0.90, zoom: [1.0, 1.1] },
  ],
  lines: [
    { at: 0.0, end: 1.96, small: "Las ganas", big: "te hacen empezar.", pos: "top" },
    { at: 1.96, end: 3.8, small: "La disciplina", big: "te hace terminar.", red: true, pos: "mid" },
    { at: 3.8, end: 5.58, small: "Entrena cuando", big: "estés cansado.", pos: "low" },
    { at: 5.58, end: 6.22, small: "Cuando", big: "llueva.", pos: "mid" },
    { at: 6.22, end: 7.12, big: "CUANDO NADIE", big2: "te mire.", kind: "card" },
    { at: 7.12, end: 8.5, small: "Porque los", big: "resultados", pos: "top" },
    { at: 8.5, end: 10.16, small: "no llegan el día", big: "que tú quieres.", pos: "mid" },
    { at: 10.16, end: 12.5, small: "Llegan el día", big: "que no te rendiste.", red: true, pos: "mid" },
    { at: 12.5, end: 13.8, big: "", big2: "SIGUE.", kind: "end" },
  ],
};
export const SLEditIppo: React.FC = () => <EditComp e={IPPO_EDIT} />;
export const SLEditLee: React.FC = () => <EditComp e={LEE_EDIT} />;
