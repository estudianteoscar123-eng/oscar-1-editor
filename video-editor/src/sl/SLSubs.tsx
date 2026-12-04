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

// v5 limpio (4 dic.): chica = Inter Tight Light finísima; grande = DM Serif cursiva blanca; halo blanco suave
// (no neón) + sombra difusa; palabra clave con degradado blanco→hielo; caja de vidrio 1 vez por video.
loadFont({ family: "SB", url: staticFile("fonts/inter-tight-latin-300-normal.woff2"), weight: "300" });
loadFont({ family: "SI", url: staticFile("fonts/dm-serif-display-latin-400-italic.woff2"), weight: "400", style: "italic" });

const FPS = 30;
export type W = { t: number; w: string; acc?: boolean };
// Posición (Paso 3 de los tutoriales): los textos chicos se acomodan alrededor de la palabra grande, SIEMPRE
// alineados a sus bordes. top/bot = filas arriba/abajo; cada fila es una lista de bloques: 1 bloque se alinea
// según al (l/c/r); 2+ bloques se reparten de borde a borde (justificado).
export type Group = { at: number; end: number; top?: W[][]; bot?: W[][]; al?: "l" | "c" | "r"; balign?: "l" | "c" | "r"; big: W[]; box?: boolean };

const ease = Easing.bezier(0.2, 0.8, 0.3, 1);
const prog = (f: number, t: number, n: number) => interpolate(f - t * FPS, [0, n], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

const BigWord: React.FC<{ w: W; p: number }> = ({ w, p }) => {
  const layer = (st: React.CSSProperties) => <span style={{ position: "absolute", left: 0, top: 0, padding: "0 0.08em", whiteSpace: "nowrap", ...st }}>{w.w}</span>;
  return (
    <span style={{ display: "inline-block", position: "relative", margin: "0 0.04em", opacity: p, filter: `blur(${(1 - p) * 10}px)`, transform: `translateY(${(1 - p) * 14}px) scale(${1.05 - 0.05 * p})` }}>
      {layer({ color: "rgba(0,0,0,0.55)", filter: "blur(20px)", transform: "translateY(12px)" })}
      {layer({ color: "#FFFFFF", filter: "blur(26px)", opacity: 0.5 })}
      <span style={{ position: "relative", padding: "0 0.08em", whiteSpace: "nowrap", textShadow: "0 0 6px rgba(255,255,255,0.4)", ...(w.acc ? { backgroundImage: "linear-gradient(180deg,#FFFFFF 25%,#C9DDFF 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", textShadow: "none" } : { color: "#FFFFFF" }) }}>{w.w}</span>
    </span>
  );
};

const SmallRow: React.FC<{ chunks: W[][]; al: "l" | "c" | "r"; f: number; t: number; reflect?: boolean }> = ({ chunks, al, f, t, reflect }) => (
  <div style={{ display: "flex", justifyContent: chunks.length > 1 ? "space-between" : al === "l" ? "flex-start" : al === "r" ? "flex-end" : "center", padding: "0 0.25em", fontFamily: "SB", fontSize: 78, letterSpacing: -3, color: "#FFFFFF", whiteSpace: "nowrap", lineHeight: 1, textShadow: "0 0 14px rgba(255,255,255,0.35), 0 4px 16px rgba(0,0,0,0.55)" }}>
    {chunks.map((c, j) => <span key={j}>{c.map((w, i) => { const p = prog(f, w.t, 4); return <span key={i} style={{ display: "inline-block", margin: "0 0.11em", opacity: t >= w.t ? p : 0, filter: `blur(${(1 - p) * 6}px)` }}>{w.w}</span>; })}</span>)}
  </div>
);
const Block: React.FC<{ g: Group; f: number; t: number; reflect?: boolean; bigSize: number }> = ({ g, f, t, reflect, bigSize }) => (
  <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "stretch" }}>
    {g.top ? <SmallRow chunks={g.top} al={g.al ?? "c"} f={f} t={t} reflect={reflect} /> : null}
    <div style={{ fontFamily: "SI", fontSize: bigSize, lineHeight: 1, letterSpacing: -5, whiteSpace: "nowrap", marginTop: g.top ? -bigSize * (g.box ? 0.02 : 0.19) : 0, marginBottom: g.bot ? -bigSize * 0.1 : 0, textAlign: "center", ...(g.box ? { padding: "0.02em 0.22em 0.12em", borderRadius: 40, border: "3px solid rgba(255,255,255,0.95)", background: "rgba(255,255,255,0.08)", backdropFilter: "blur(10px)", boxShadow: "0 0 30px rgba(255,255,255,0.55), inset 0 0 26px rgba(255,255,255,0.22)", opacity: t >= g.big[0].t - 0.1 ? prog(f, g.big[0].t - 0.1, 6) : 0, transform: `scale(${t >= g.big[0].t - 0.1 ? 0.85 + 0.15 * prog(f, g.big[0].t - 0.1, 8) : 0.85})` } : {}) }}>
      {g.big.map((w, i) => <BigWord key={i} w={w} p={t >= w.t ? prog(f, w.t, 6) : 0} />)}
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
  const bigSize = Math.min(250, (g.box ? 820 : 980) / (len * 0.47));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: y, left: -200, right: -200, transform: "translateY(-50%)", display: "flex", flexDirection: "column", alignItems: "center", opacity: q, filter: `blur(${(1 - q) * 10}px)` }}>
        <Block g={g} f={f} t={t} bigSize={bigSize} />
      </div>
    </AbsoluteFill>
  );
};

// ======================== TEST 5 s · IPPO ========================
const IPPO_SUBS: Group[] = [
  // texto1 texto2 texto3 repartidos de borde a borde sobre la grande
  { at: 0.5, end: 1.36, top: [[{ t: 0.56, w: "no" }], [{ t: 0.72, w: "gana" }], [{ t: 0.86, w: "el" }]], big: [{ t: 0.94, w: "más" }, { t: 1.06, w: "fuerte" }] },
  // un bloque alineado al borde izquierdo
  { at: 1.36, end: 2.56, top: [[{ t: 1.4, w: "gana" }, { t: 1.74, w: "el" }, { t: 1.8, w: "que" }, { t: 1.88, w: "se" }]], al: "l", big: [{ t: 2.0, w: "levanta", acc: true }] },
  // arriba a la izquierda + abajo a la derecha
  { at: 2.56, end: 4.02, top: [[{ t: 2.62, w: "una" }, { t: 2.86, w: "vez," }]], al: "l", big: [{ t: 3.1, w: "y" }, { t: 3.16, w: "otra," }], bot: [[{ t: 3.4, w: "y" }, { t: 3.5, w: "otra" }, { t: 3.7, w: "más" }]], balign: "r" },
  // un bloque alineado al borde derecho
  { at: 4.02, end: 5.4, top: [[{ t: 4.04, w: "cuando" }]], al: "c", big: [{ t: 4.84, w: "duele" }], box: true },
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
