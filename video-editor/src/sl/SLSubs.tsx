import React from "react";
import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { IPPO_EDIT, Scene, Grain } from "./SLEdit";

// Subtítulos SL v4 (4 dic.): réplica 1:1 del método de facundo.bruset (tutorial CapCut "subtítulos animados"):
// · Dos líneas: chica = sans negrita blanca (2–3 palabras); grande = serif cursiva fina que ocupa casi TODO
//   el ancho, pisando la mitad inferior de la chica.
// · Cada palabra es un clip cortado al instante en que se dice: aparece en su posición final (no re-centra).
// · Efecto "Reproductor 3" (vel. 33, brillo 0, textura 0): entrada con desenfoque corto, degradado
//   blanco→azul claro→azul, brillo azul, aberración cromática leve, cuerpo algo translúcido y reflejo
//   difuso debajo. Salida: todo se desenfoca y se apaga junto.
// · Bloque centrado a ~46 % del alto (como en el original).

loadFont({ family: "SB", url: staticFile("fonts/inter-latin-700-normal.woff2"), weight: "700" });
loadFont({ family: "SI", url: staticFile("fonts/playfair-display-latin-600-italic.woff2"), weight: "600", style: "italic" });

const FPS = 30;
export type W = { t: number; w: string };
// Posición (Paso 3 de los tutoriales): los textos chicos se acomodan alrededor de la palabra grande, SIEMPRE
// alineados a sus bordes. top/bot = filas arriba/abajo; cada fila es una lista de bloques: 1 bloque se alinea
// según al (l/c/r); 2+ bloques se reparten de borde a borde (justificado).
export type Group = { at: number; end: number; top?: W[][]; bot?: W[][]; al?: "l" | "c" | "r"; balign?: "l" | "c" | "r"; big: W[] };

const ease = Easing.bezier(0.2, 0.8, 0.3, 1);
const prog = (f: number, t: number, n: number) => interpolate(f - t * FPS, [0, n], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

const BigWord: React.FC<{ w: string; p: number }> = ({ w, p }) => {
  const layer = (st: React.CSSProperties) => <span style={{ position: "absolute", left: 0, top: 0, padding: "0 0.08em", whiteSpace: "nowrap", ...st }}>{w}</span>;
  return (
    <span style={{ display: "inline-block", position: "relative", margin: "0 0.05em", opacity: p, filter: `blur(${(1 - p) * 9}px)`, transform: `scale(${1.06 - 0.06 * p})` }}>
      {layer({ color: "#1E5BFF", filter: "blur(28px)", opacity: 0.9 })}
      {layer({ color: "#3D7BFF", filter: "blur(9px)", opacity: 0.85 })}
      {layer({ color: "rgba(255,60,90,0.35)", transform: "translate(-3px, 2px)" })}
      {layer({ color: "rgba(60,220,255,0.45)", transform: "translate(3px, -2px)" })}
      <span style={{ position: "relative", padding: "0 0.08em", whiteSpace: "nowrap", backgroundImage: "linear-gradient(180deg, #F4F8FF 0%, #B5D2FF 22%, #6FA3FF 50%, #3E7BF7 78%, #2A5FE0 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", opacity: 1 }}>{w}</span>
    </span>
  );
};

const SmallRow: React.FC<{ chunks: W[][]; al: "l" | "c" | "r"; f: number; t: number; reflect?: boolean }> = ({ chunks, al, f, t, reflect }) => (
  <div style={{ display: "flex", justifyContent: chunks.length > 1 ? "space-between" : al === "l" ? "flex-start" : al === "r" ? "flex-end" : "center", padding: "0 0.25em", fontFamily: "SB", fontSize: 72, letterSpacing: -2.6, color: "#FFFFFF", whiteSpace: "nowrap", lineHeight: 1, textShadow: reflect ? undefined : "0 0 18px rgba(255,255,255,0.35), 0 2px 8px rgba(0,0,0,0.35)" }}>
    {chunks.map((c, j) => <span key={j}>{c.map((w, i) => { const p = prog(f, w.t, 4); return <span key={i} style={{ display: "inline-block", margin: "0 0.11em", opacity: t >= w.t ? p : 0, filter: `blur(${(1 - p) * 6}px)` }}>{w.w}</span>; })}</span>)}
  </div>
);
const Block: React.FC<{ g: Group; f: number; t: number; reflect?: boolean; bigSize: number }> = ({ g, f, t, reflect, bigSize }) => (
  <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "stretch" }}>
    {g.top ? <SmallRow chunks={g.top} al={g.al ?? "c"} f={f} t={t} reflect={reflect} /> : null}
    <div style={{ fontFamily: "SI", fontSize: bigSize, lineHeight: 1, letterSpacing: -3, whiteSpace: "nowrap", marginTop: g.top ? -bigSize * 0.27 : 0, marginBottom: g.bot ? -bigSize * 0.2 : 0, textAlign: "center" }}>
      {g.big.map((w, i) => <BigWord key={i} w={w.w} p={t >= w.t ? prog(f, w.t, 5) : 0} />)}
    </div>
    {g.bot ? <SmallRow chunks={g.bot} al={g.balign ?? "c"} f={f} t={t} reflect={reflect} /> : null}
  </div>
);

export const BlueSubs: React.FC<{ groups: Group[]; y?: number }> = ({ groups, y = 0.46 * 1920 }) => {
  const f = useCurrentFrame(), t = f / FPS;
  const g = groups.find((x) => t >= x.at - 0.02 && t < x.end);
  if (!g) return null;
  const q = interpolate(t, [g.end - 0.15, g.end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const len = g.big.map((w) => w.w).join(" ").length;
  const bigSize = Math.min(240, 1000 / (len * 0.5));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: y, left: -200, right: -200, transform: "translateY(-50%)", display: "flex", flexDirection: "column", alignItems: "center", opacity: q, filter: `blur(${(1 - q) * 10}px)` }}>
        <Block g={g} f={f} t={t} bigSize={bigSize} />
        <div style={{ transform: "scaleY(-0.55)", transformOrigin: "top", marginTop: -bigSize * 0.12, opacity: 0.16, filter: "blur(5px)", WebkitMaskImage: "linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 90%)", maskImage: "linear-gradient(0deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 90%)", height: 0, overflow: "visible" }}>
          <Block g={g} f={f} t={t} reflect bigSize={bigSize} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ======================== TEST 5 s · IPPO ========================
const IPPO_SUBS: Group[] = [
  // texto1 texto2 texto3 repartidos de borde a borde sobre la grande
  { at: 0.5, end: 1.36, top: [[{ t: 0.56, w: "no" }], [{ t: 0.72, w: "gana" }], [{ t: 0.86, w: "el" }]], big: [{ t: 0.94, w: "más" }, { t: 1.06, w: "fuerte" }] },
  // un bloque alineado al borde izquierdo
  { at: 1.36, end: 2.56, top: [[{ t: 1.4, w: "gana" }, { t: 1.74, w: "el" }, { t: 1.8, w: "que" }, { t: 1.88, w: "se" }]], al: "l", big: [{ t: 2.0, w: "levanta" }] },
  // arriba a la izquierda + abajo a la derecha
  { at: 2.56, end: 4.02, top: [[{ t: 2.62, w: "una" }, { t: 2.86, w: "vez," }]], al: "l", big: [{ t: 3.1, w: "y" }, { t: 3.16, w: "otra," }], bot: [[{ t: 3.4, w: "y" }, { t: 3.5, w: "otra" }, { t: 3.7, w: "más" }]], balign: "r" },
  // un bloque alineado al borde derecho
  { at: 4.02, end: 5.4, top: [[{ t: 4.04, w: "cuando" }]], al: "r", big: [{ t: 4.84, w: "duele" }] },
];
const DUR = 5.4;
export const SLSubTest: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const C = IPPO_EDIT.clips.filter((c) => c.at < DUR);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {C.map((c, i) => { const end = Math.min(C[i + 1]?.at ?? DUR, DUR); const d = end - c.at; return <Sequence key={i} from={Math.round(c.at * FPS)} durationInFrames={Math.max(1, Math.round(d * FPS))}><Scene c={c} dur={d} /></Sequence>; })}
      <Grain f={f} />
      <BlueSubs groups={IPPO_SUBS} />
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: C.some((c) => t >= c.at && t < c.at + 0.07 && c.at > 0) ? 0.18 : 0 }} />
      <Audio src={staticFile(IPPO_EDIT.voice)} />
      <Audio src={staticFile(IPPO_EDIT.song)} volume={(fr) => IPPO_EDIT.songVol * interpolate(fr / FPS, [0, 0.3, DUR - 0.4, DUR], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    </AbsoluteFill>
  );
};
