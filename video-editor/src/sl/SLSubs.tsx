import React from "react";
import { loadFont } from "@remotion/fonts";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { IPPO_EDIT, LEE_EDIT, Scene, Grain } from "./SLEdit";

// Subtítulos SL v6 (4 dic.) — elegido por el usuario: opción 9 (Bricolage Grotesque Light + ExtraBold).
// · Chica: Bricolage Light blanca. Grande: Bricolage ExtraBold blanca, tracking apretado. Palabra clave en el
//   color del video (Ippo rojo, Lee morado). Sombra difusa, SIN neón, SIN cajas.
// · Palabra por palabra al tiempo exacto de la voz (entrada con desenfoque corto), cada palabra aparece en su
//   posición final. Salida: todo se desenfoca junto.
// · Posición (Paso 3): textos chicos alrededor de la grande, alineados a sus bordes; varía en cada frase.

loadFont({ family: "BRl", url: staticFile("fonts/bricolage-grotesque-latin-300-normal.woff2"), weight: "300" });
loadFont({ family: "BRb", url: staticFile("fonts/bricolage-grotesque-latin-800-normal.woff2"), weight: "800" });

const FPS = 30;
export type W = { t: number; w: string; acc?: boolean };
export type Group = { at: number; end: number; top?: W[][]; bot?: W[][]; al?: "l" | "c" | "r"; balign?: "l" | "c" | "r"; big: W[] };

const ease = Easing.bezier(0.2, 0.8, 0.3, 1);
const prog = (f: number, t: number, n: number) => interpolate(f - t * FPS, [0, n], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
const SH = "0 8px 28px rgba(0,0,0,0.55), 0 2px 5px rgba(0,0,0,0.4)";

const SmallRow: React.FC<{ chunks: W[][]; al: "l" | "c" | "r"; f: number; t: number; acc: string }> = ({ chunks, al, f, t, acc }) => (
  <div style={{ display: "flex", justifyContent: chunks.length > 1 ? "space-between" : al === "l" ? "flex-start" : al === "r" ? "flex-end" : "center", padding: "0 0.2em", fontFamily: "BRl", fontSize: 78, letterSpacing: -2, color: "#FFFFFF", whiteSpace: "nowrap", lineHeight: 1, textShadow: SH }}>
    {chunks.map((c, j) => <span key={j}>{c.map((w, i) => { const p = prog(f, w.t, 4); return <span key={i} style={{ display: "inline-block", margin: "0 0.12em", opacity: t >= w.t ? p : 0, filter: `blur(${(1 - p) * 6}px)`, color: w.acc ? acc : undefined }}>{w.w}</span>; })}</span>)}
  </div>
);

export const CleanSubs: React.FC<{ groups: Group[]; acc: string; y?: number }> = ({ groups, acc, y = 0.46 * 1920 }) => {
  const f = useCurrentFrame(), t = f / FPS;
  const g = groups.find((x) => t >= x.at - 0.02 && t < x.end);
  if (!g) return null;
  const q = interpolate(t, [g.end - 0.14, g.end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const len = g.big.map((w) => w.w).join(" ").length;
  const bigSize = Math.min(300, 960 / (len * 0.56));
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", top: y, left: -200, right: -200, transform: "translateY(-50%)", display: "flex", justifyContent: "center", opacity: q, filter: `blur(${(1 - q) * 10}px)` }}>
        <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "stretch" }}>
          {g.top ? <SmallRow chunks={g.top} al={g.al ?? "c"} f={f} t={t} acc={acc} /> : null}
          <div style={{ fontFamily: "BRb", fontSize: bigSize, lineHeight: 1, letterSpacing: -bigSize * 0.05, whiteSpace: "nowrap", textAlign: "center", marginTop: g.top ? -bigSize * 0.1 : 0, marginBottom: g.bot ? -bigSize * 0.06 : 0, textShadow: SH, padding: "0 0.05em" }}>
            {g.big.map((w, i) => {
              const p = t >= w.t ? prog(f, w.t, 6) : 0;
              return <span key={i} style={{ display: "inline-block", margin: `0 ${bigSize * 0.06}px`, color: w.acc ? acc : "#FFFFFF", opacity: p, filter: `blur(${(1 - p) * 10}px)`, transform: `translateY(${(1 - p) * 16}px) scale(${1.06 - 0.06 * p})` }}>{w.w}</span>;
            })}
          </div>
          {g.bot ? <SmallRow chunks={g.bot} al={g.balign ?? "c"} f={f} t={t} acc={acc} /> : null}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const w = (t: number, s: string, acc?: boolean): W => ({ t, w: s, acc });

// ======================== IPPO (rojo) ========================
const IPPO_SUBS: Group[] = [
  { at: 0.5, end: 1.36, top: [[w(0.56, "no")], [w(0.72, "gana")], [w(0.86, "el")]], big: [w(0.94, "más"), w(1.06, "fuerte")] },
  { at: 1.36, end: 2.56, top: [[w(1.4, "gana"), w(1.72, "el"), w(1.78, "que"), w(1.88, "se")]], al: "l", big: [w(2.0, "levanta", true)] },
  { at: 2.56, end: 4.02, top: [[w(2.62, "una"), w(2.86, "vez,")]], al: "l", big: [w(3.1, "y"), w(3.16, "otra,")], bot: [[w(3.36, "y"), w(3.5, "otra"), w(3.72, "más")]], balign: "r" },
  { at: 4.02, end: 5.4, top: [[w(4.04, "cuando")]], al: "c", big: [w(4.82, "duele", true)] },
  { at: 5.4, end: 6.98, top: [[w(5.42, "cuando"), w(5.64, "nadie")]], al: "r", big: [w(5.94, "cree"), w(6.14, "en"), w(6.28, "ti")] },
  { at: 6.98, end: 8.8, top: [[w(7.0, "cuando")], [w(7.24, "hasta")], [w(7.58, "tú"), w(7.88, "mismo")]], big: [w(8.14, "dudas", true)] },
  { at: 8.8, end: 9.76, big: [w(8.82, "levántate", true)], bot: [[w(9.48, "igual")]], balign: "r" },
  { at: 9.76, end: 11.24, top: [[w(9.78, "porque")], [w(10.28, "caer")]], big: [w(10.64, "no"), w(10.78, "te"), w(10.92, "define")] },
  { at: 11.24, end: 13.9, top: [[w(11.26, "quedarte"), w(12.04, "en"), w(12.14, "el"), w(12.22, "suelo,")]], al: "c", big: [w(12.48, "sí.", true)] },
];
// ======================== LEE (morado) ========================
const LEE_SUBS: Group[] = [
  { at: 0.05, end: 1.96, top: [[w(0.1, "las"), w(0.44, "ganas")]], al: "l", big: [w(0.92, "te"), w(1.04, "hacen"), w(1.2, "empezar")] },
  { at: 1.96, end: 3.72, top: [[w(1.98, "la"), w(2.04, "disciplina")]], al: "r", big: [w(2.62, "te"), w(2.8, "hace"), w(2.92, "terminar", true)] },
  { at: 3.72, end: 5.58, top: [[w(3.74, "entrena")], [w(4.3, "cuando")]], big: [w(4.48, "estés"), w(4.76, "cansado")] },
  { at: 5.58, end: 6.22, top: [[w(5.6, "cuando")]], al: "c", big: [w(5.84, "llueva")] },
  { at: 6.22, end: 7.12, top: [[w(6.24, "cuando"), w(6.36, "nadie")]], al: "l", big: [w(6.66, "te"), w(6.84, "mire", true)] },
  { at: 7.12, end: 9.0, top: [[w(7.14, "porque"), w(7.54, "los")]], al: "l", big: [w(7.74, "resultados")], bot: [[w(8.2, "no"), w(8.52, "llegan")]], balign: "r" },
  { at: 9.0, end: 10.16, top: [[w(9.04, "el"), w(9.2, "día")], [w(9.3, "que"), w(9.46, "tú")]], big: [w(9.6, "quieres")] },
  { at: 10.16, end: 12.5, top: [[w(10.18, "llegan"), w(10.66, "el"), w(10.94, "día"), w(11.2, "que")]], al: "l", big: [w(11.54, "no"), w(11.66, "te"), w(11.78, "rendiste", true)] },
  { at: 12.5, end: 13.8, big: [w(12.5, "sigue.", true)] },
];

const Final: React.FC<{ e: typeof IPPO_EDIT; subs: Group[]; acc: string; songVol: number }> = ({ e, subs, acc, songVol }) => {
  const f = useCurrentFrame(), t = f / FPS;
  const C = [...e.clips].sort((a, b) => a.at - b.at);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {C.map((c, i) => { const end = C[i + 1]?.at ?? e.dur; const d = end - c.at; return <Sequence key={i} from={Math.round(c.at * FPS)} durationInFrames={Math.max(1, Math.round(d * FPS))}><Scene c={c} dur={d} /></Sequence>; })}
      <Grain f={f} />
      <CleanSubs groups={subs} acc={acc} />
      <AbsoluteFill style={{ background: "#FFFFFF", opacity: C.some((c) => t >= c.at && t < c.at + 0.07 && c.at > 0) ? 0.18 : 0 }} />
      <Audio src={staticFile(e.voice)} />
      <Audio src={staticFile(e.song)} volume={(fr) => songVol * interpolate(fr / FPS, [0, 0.3, e.dur - 0.6, e.dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    </AbsoluteFill>
  );
};
// Música ~5 dB debajo de la voz (voz aislada −14 LUFS, canción ≈ −19 LUFS): se escucha bien sin tapar la voz.
export const SLFinalIppo: React.FC = () => <Final e={IPPO_EDIT} subs={IPPO_SUBS} acc="#E8262F" songVol={0.31} />;
export const SLFinalLee: React.FC = () => <Final e={LEE_EDIT} subs={LEE_SUBS} acc="#9D5CFF" songVol={0.52} />;
export const SLSubTest: React.FC = () => <Final e={{ ...IPPO_EDIT, dur: 5.4, clips: IPPO_EDIT.clips.filter((c) => c.at < 5.4) }} subs={IPPO_SUBS} acc="#E8262F" songVol={0.31} />;
