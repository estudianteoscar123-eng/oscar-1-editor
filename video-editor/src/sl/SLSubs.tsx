import React from "react";
import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { IPPO_EDIT, Scene, Grain } from "./SLEdit";

// Subtítulos SL v3 (4 dic.): réplica del estilo azul "hola como / estás" (ref. facundo.bruset).
// Línea chica: sans negrita blanca, palabra por palabra (aparece desenfocada en su sitio, la línea se re-centra).
// Línea grande: serif cursiva, degradado azul claro→azul con brillo azul fuerte, cada palabra entra
// deslizando desde la izquierda y desenfocada. La grande pisa un poco la chica. Sale todo desenfocado.

loadFont({ family: "SB", url: staticFile("fonts/inter-latin-800-normal.woff2"), weight: "800" });
loadFont({ family: "SI", url: staticFile("fonts/dm-serif-display-latin-400-italic.woff2"), weight: "400", style: "italic" });

const FPS = 30;
export type W = { t: number; w: string };
export type Group = { at: number; end: number; small: W[]; big: W[] };

const ease = Easing.bezier(0.16, 1, 0.3, 1);
const prog = (f: number, t: number, n = 8) => interpolate(f - t * FPS, [0, n], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

export const BlueSubs: React.FC<{ groups: Group[]; y?: number }> = ({ groups, y = 1150 }) => {
  const f = useCurrentFrame(), t = f / FPS;
  const g = groups.find((x) => t >= x.at - 0.02 && t < x.end);
  if (!g) return null;
  const q = interpolate(t, [g.end - 0.14, g.end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const smallShown = g.small.filter((w) => t >= w.t - 0.01);
  const bigLen = g.big.map((w) => w.w).join(" ").length;
  const bigSize = bigLen > 11 ? 168 : bigLen > 8 ? 190 : 215;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: y, left: 0, right: 0, transform: "translateY(-50%)", display: "flex", flexDirection: "column", alignItems: "center", opacity: q, filter: `blur(${(1 - q) * 12}px)` }}>
        <div style={{ fontFamily: "SB", fontSize: 78, letterSpacing: -2.5, color: "#FFFFFF", whiteSpace: "nowrap", position: "relative", zIndex: 1, textShadow: "0 2px 10px rgba(0,0,0,0.45)", minHeight: 84 }}>
          {smallShown.map((w, i) => { const p = prog(f, w.t, 6); return <span key={i} style={{ display: "inline-block", margin: "0 0.12em", opacity: p, filter: `blur(${(1 - p) * 10}px)`, transform: `scale(${1.1 - 0.1 * p})` }}>{w.w}</span>; })}
        </div>
        <div style={{ fontFamily: "SI", fontSize: bigSize, lineHeight: 1, letterSpacing: -2, whiteSpace: "nowrap", marginTop: -bigSize * 0.3, position: "relative" }}>
          {g.big.map((w, i) => {
            const p = prog(f, w.t, 9);
            const vis: React.CSSProperties = { display: "inline-block", margin: "0 0.06em", opacity: p, filter: `blur(${(1 - p) * 16}px)`, transform: `translateX(${(1 - p) * -70}px)`, position: "relative" };
            return (
              <span key={i} style={vis}>
                <span style={{ position: "absolute", inset: 0, color: "#2E6BFF", filter: "blur(18px)", opacity: 0.95 }}>{w.w}</span>
                <span style={{ position: "absolute", inset: 0, color: "#5C93FF", filter: "blur(6px)", opacity: 0.8 }}>{w.w}</span>
                <span style={{ position: "relative", backgroundImage: "linear-gradient(180deg, #F2F7FF 0%, #A9CBFF 30%, #4F8EFF 62%, #2C67F2 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", padding: "0 0.08em" }}>{w.w}</span>
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ======================== TEST 5 s · IPPO ========================
const IPPO_SUBS: Group[] = [
  { at: 0.5, end: 1.36, small: [{ t: 0.56, w: "no" }, { t: 0.72, w: "gana" }, { t: 0.86, w: "el" }], big: [{ t: 0.94, w: "más" }, { t: 1.06, w: "fuerte" }] },
  { at: 1.36, end: 2.56, small: [{ t: 1.4, w: "gana" }, { t: 1.74, w: "el" }, { t: 1.8, w: "que" }, { t: 1.88, w: "se" }], big: [{ t: 2.0, w: "levanta" }] },
  { at: 2.56, end: 4.02, small: [{ t: 2.62, w: "una" }, { t: 2.86, w: "vez," }, { t: 3.1, w: "y" }, { t: 3.16, w: "otra," }], big: [{ t: 3.4, w: "y" }, { t: 3.5, w: "otra" }, { t: 3.7, w: "más" }] },
  { at: 4.02, end: 5.4, small: [{ t: 4.04, w: "cuando" }], big: [{ t: 4.84, w: "duele" }] },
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
