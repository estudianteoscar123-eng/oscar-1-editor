import React from "react";
import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { IPPO_EDIT, Scene, Grain } from "./SLEdit";

// Subtítulos SL v2 (4 dic.): estilo "hola como / estás" — sans fina chica + serif cursiva gigante con degradado y
// brillo, palabra por palabra al ritmo de la voz con entrada desenfocada, 3 niveles alineados y centrados,
// composición distinta en cada grupo (apilado, con texto 3, caja de vidrio).

loadFont({ family: "ITs", url: staticFile("fonts/inter-tight-latin-500-normal.woff2"), weight: "500" });
loadFont({ family: "ITl", url: staticFile("fonts/inter-tight-latin-400-normal.woff2"), weight: "400" });
loadFont({ family: "ISi", url: staticFile("fonts/instrument-serif-latin-400-italic.woff2"), weight: "400", style: "italic" });

const FPS = 30;
export type W = { t: number; w: string; acc?: boolean };
export type Row = { tier: 1 | 2 | 3; words: W[]; box?: boolean };
export type Group = { at: number; end: number; rows: Row[] };
export type Palette = { acc: [string, string, string]; accGlow: string };

const ease = Easing.bezier(0.2, 0.9, 0.25, 1);
const Word: React.FC<{ w: W; tier: 1 | 2 | 3; f: number; pal: Palette }> = ({ w, tier, f, pal }) => {
  const p = interpolate(f - w.t * FPS, [0, 7], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const base: React.CSSProperties = {
    display: "inline-block", opacity: p, filter: `blur(${(1 - p) * 14}px)`,
    transform: `translateY(${(1 - p) * (tier === 2 ? 34 : 18)}px) scale(${1.14 - 0.14 * p})`,
    margin: tier === 2 ? "0 0.02em" : "0 0.13em", position: "relative",
  };
  if (tier !== 2) return <span style={base}>{w.w}</span>;
  const [c0, c1, c2] = w.acc ? pal.acc : ["#FFFFFF", "#F2F2F2", "#BDBDBD"];
  const fill: React.CSSProperties = {
    backgroundImage: `linear-gradient(180deg, ${c0} 8%, ${c1} 52%, ${c2} 96%)`,
    WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", padding: "0 0.1em",
  };
  return (
    <span style={base}>
      <span style={{ position: "absolute", inset: 0, padding: "0 0.1em", color: w.acc ? pal.accGlow : "#FFFFFF", filter: "blur(22px)", opacity: (w.acc ? 0.85 : 0.35) * p }}>{w.w}</span>
      <span style={{ position: "relative", ...fill }}>{w.w}</span>
    </span>
  );
};
const RowView: React.FC<{ r: Row; f: number; pal: Palette }> = ({ r, f, pal }) => {
  const st: React.CSSProperties =
    r.tier === 1 ? { fontFamily: "ITs", fontSize: 66, color: "#FFFFFF", letterSpacing: -1, lineHeight: 1.1 }
    : r.tier === 2 ? { fontFamily: "ISi", fontSize: 220, lineHeight: 0.92, letterSpacing: -3 }
    : { fontFamily: "ITl", fontSize: 46, color: "rgba(255,255,255,0.9)", letterSpacing: -0.5, lineHeight: 1.2 };
  const row = <div style={{ ...st, whiteSpace: "nowrap", textShadow: r.tier === 2 ? undefined : "0 3px 14px rgba(0,0,0,0.7)" }}>{r.words.map((w, i) => <Word key={i} w={w} tier={r.tier} f={f} pal={pal} />)}</div>;
  if (!r.box) return row;
  const k = spring({ frame: f - Math.round((r.words[0].t - 0.05) * FPS), fps: FPS, config: { damping: 12, stiffness: 170 } });
  return (
    <div style={{ padding: "6px 44px 22px", borderRadius: 34, border: "3px solid rgba(255,255,255,0.92)", background: "rgba(255,255,255,0.10)", backdropFilter: "blur(8px)", boxShadow: `0 0 34px rgba(255,255,255,0.55), 0 0 80px ${pal.accGlow}88, inset 0 0 24px rgba(255,255,255,0.25)`, transform: `scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 1.4), marginTop: 8 }}>{row}</div>
  );
};
export const Subs: React.FC<{ groups: Group[]; pal: Palette; y?: number }> = ({ groups, pal, y = 1170 }) => {
  const f = useCurrentFrame(), t = f / FPS;
  const g = groups.find((x) => t >= x.at - 0.02 && t < x.end);
  if (!g) return null;
  const q = interpolate(t, [g.end - 0.13, g.end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const breathe = interpolate(t, [g.at, g.end], [1, 1.04]);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start" }}>
      <div style={{ position: "absolute", top: y, left: 0, right: 0, transform: `translateY(-50%) scale(${breathe})`, display: "flex", flexDirection: "column", alignItems: "center", opacity: q, filter: `blur(${(1 - q) * 10}px)` }}>
        {g.rows.map((r, i) => <RowView key={i} r={r} f={f} pal={pal} />)}
      </div>
    </AbsoluteFill>
  );
};

// ======================== TEST 5 s · IPPO ========================
const RED: Palette = { acc: ["#FFE1E1", "#FF4A50", "#B0000E"], accGlow: "#FF1E28" };
const IPPO_SUBS: Group[] = [
  { at: 0.5, end: 1.36, rows: [
    { tier: 1, words: [{ t: 0.56, w: "No" }, { t: 0.72, w: "gana" }, { t: 0.86, w: "el" }] },
    { tier: 2, words: [{ t: 0.94, w: "más" }, { t: 1.06, w: "fuerte." }] },
  ] },
  { at: 1.36, end: 2.56, rows: [
    { tier: 1, words: [{ t: 1.4, w: "Gana" }, { t: 1.74, w: "el" }, { t: 1.8, w: "que" }, { t: 1.88, w: "se" }] },
    { tier: 2, words: [{ t: 2.0, w: "levanta.", acc: true }] },
  ] },
  { at: 2.56, end: 4.02, rows: [
    { tier: 1, words: [{ t: 2.62, w: "Una" }, { t: 2.86, w: "vez," }] },
    { tier: 2, words: [{ t: 3.1, w: "y" }, { t: 3.16, w: "otra." }] },
    { tier: 3, words: [{ t: 3.4, w: "y" }, { t: 3.5, w: "otra" }, { t: 3.7, w: "más." }] },
  ] },
  { at: 4.02, end: 5.4, rows: [
    { tier: 1, words: [{ t: 4.04, w: "Cuando" }] },
    { tier: 2, box: true, words: [{ t: 4.84, w: "duele.", acc: true }] },
  ] },
];
const DUR = 5.4;
export const SLSubTest: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const C = IPPO_EDIT.clips.filter((c) => c.at < DUR);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {C.map((c, i) => { const end = Math.min(C[i + 1]?.at ?? DUR, DUR); const d = end - c.at; return <Sequence key={i} from={Math.round(c.at * FPS)} durationInFrames={Math.max(1, Math.round(d * FPS))}><Scene c={c} dur={d} /></Sequence>; })}
      <Grain f={f} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 22% at 50% 61%, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 100%)" }} />
      <Subs groups={IPPO_SUBS} pal={RED} />
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: C.some((c) => t >= c.at && t < c.at + 0.07 && c.at > 0) ? 0.18 : 0 }} />
      <Audio src={staticFile(IPPO_EDIT.voice)} />
      <Audio src={staticFile(IPPO_EDIT.song)} volume={(fr) => IPPO_EDIT.songVol * interpolate(fr / FPS, [0, 0.3, DUR - 0.4, DUR], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    </AbsoluteFill>
  );
};
