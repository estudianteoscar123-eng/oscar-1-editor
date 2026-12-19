import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/fonts";
import kW from "../../public/sl-anime/kamogawa.json";

// SL ensayo de anime (19 dic., referencia 13 adaptada a 9:16 completo):
// gancho con tipografía cinética serif palabra por palabra, título tipo película,
// subtítulos de dos niveles (sans blanco pequeño + palabra clave en serif cursiva dorada),
// momentos de pausa en texto grande, grano y viñeta de cine.
loadFont({ family: "PFn", url: staticFile("fonts/playfair-display-latin-900-normal.woff2"), weight: "900" });
loadFont({ family: "PFi", url: staticFile("fonts/playfair-display-latin-700-italic.woff2"), weight: "700" });
loadFont({ family: "ISi", url: staticFile("fonts/instrument-serif-latin-400-italic.woff2"), weight: "400" });
loadFont({ family: "ITs", url: staticFile("fonts/inter-tight-latin-600-normal.woff2"), weight: "600" });
loadFont({ family: "ITl", url: staticFile("fonts/inter-tight-latin-400-normal.woff2"), weight: "400" });

const FPS = 30;
type Wd = { w: string; s: number; e: number };
const nrm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const ease = (t: number, a: number, d: number) => interpolate(t, [a, a + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
const GOLD = "#F3C969";
const SH = "0 2px 3px rgba(0,0,0,.65), 0 6px 28px rgba(0,0,0,.55)";

export type EnsayoCfg = {
  video: string; words: Wd[]; total: number;
  keys: string[];
  hook: { until: number; big: string[] }; // gancho cinético
  title: { at: number; dur: number; name: string; sub: string };
  holds: { s: number; e: number; serif?: string[] }[]; // frases grandes a pantalla
  face: [number, number][]; // tramos de cara (subtítulo más abajo)
};

// gancho: la frase se arma palabra por palabra en líneas grandes, mezclando serif y cursiva
const Kinetic: React.FC<{ t: number; ws: Wd[]; big: Set<string>; size?: number }> = ({ t, ws, big, size = 150 }) => {
  // páginas: se corta en cada coma/punto
  const pages: Wd[][] = [];
  ws.forEach((w, i) => { const p = pages[pages.length - 1]; if (!p || /[,.…]$/.test(ws[i - 1]?.w ?? "")) pages.push([w]); else p.push(w); });
  const pi = pages.findIndex((p, i) => t < (pages[i + 1]?.[0].s ?? 1e9) - 0.02);
  const page = pages[Math.max(0, pi)];
  const out = ease(t, (pages[pi + 1]?.[0].s ?? 1e9) - 0.14, 0.12);
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", padding: "0 70px" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline", columnGap: 26, rowGap: 0, opacity: 1 - out, transform: `scale(${1 + out * 0.04})` }}>
        {page.map((w, i) => {
          const k = big.has(nrm(w.w)); const p = ease(t, w.s - 0.04, 0.22);
          const txt = w.w.replace(/[,.]$/, "");
          return (
            <span key={i} style={{
              fontFamily: k ? "ISi" : "PFn", fontSize: k ? size * 1.35 : size * (txt.length <= 3 ? 0.5 : 0.62), lineHeight: 1.02,
              color: k ? GOLD : "#F5F1E8", letterSpacing: k ? 0 : -2, textShadow: SH, opacity: p,
              transform: `translateY(${(1 - p) * 30}px)`, filter: `blur(${(1 - p) * 8}px)`, display: "inline-block",
            }}>{txt}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// subtítulos de dos niveles: grupo de ≤4 palabras en sans blanco; la palabra clave del grupo sale en serif cursiva dorada
const Subs: React.FC<{ t: number; W: Wd[]; keys: Set<string>; low: boolean }> = ({ t, W, keys, low }) => {
  const groups: Wd[][] = [];
  W.forEach((w) => { const g = groups[groups.length - 1]; if (!g || g.length >= 4 || /[?.,:!…]$/.test(g[g.length - 1].w) || w.s - g[g.length - 1].e > 0.35) groups.push([w]); else g.push(w); });
  const gi = groups.findIndex((x, i) => t >= x[0].s - 0.05 && t < Math.min(groups[i + 1]?.[0].s ?? 1e9, x[x.length - 1].e + 0.7) - 0.05);
  if (gi < 0) return null;
  const g = groups[gi];
  const kIdx = g.findIndex((w) => keys.has(nrm(w.w)));
  const a = ease(t, g[0].s - 0.05, 0.12);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: low ? 300 : 420 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", alignItems: "baseline", columnGap: 16, maxWidth: 940, opacity: a, transform: `translateY(${(1 - a) * 10}px)` }}>
        {g.map((w, i) => {
          const k = i === kIdx; const on = t >= w.s - 0.05; const p = ease(t, w.s - 0.05, 0.16);
          return k ? (
            <span key={i} style={{ fontFamily: "ISi", fontSize: 112, lineHeight: 1, color: GOLD, textShadow: SH, opacity: 0.25 + 0.75 * p, display: "inline-block", transform: `scale(${0.92 + 0.08 * p})` }}>{w.w.replace(/[,.;:]$/, "")}</span>
          ) : (
            <span key={i} style={{ fontFamily: "ITs", fontSize: 60, lineHeight: 1.1, color: "#FFFFFF", textShadow: SH, letterSpacing: -0.5, opacity: on ? 1 : 0.35 }}>{w.w.replace(/[,]$/, "")}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// título tipo película
const Title: React.FC<{ t: number; at: number; dur: number; name: string; sub: string }> = ({ t, at, dur, name, sub }) => {
  const lt = t - at; if (lt < 0 || lt > dur) return null;
  const inn = ease(lt, 0, 0.8), out = ease(lt, dur - 0.5, 0.5);
  const line = ease(lt, 0.4, 1.0);
  const [a, ...b] = name.split(" ");
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: 1 - out }}>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,.7) 0%, rgba(0,0,0,.45) 60%, rgba(0,0,0,.2) 100%)" }} />
      <div style={{ textAlign: "center", transform: `scale(${1.06 - 0.06 * ease(lt, 0, dur)})` }}>
        <div style={{ fontFamily: "ISi", fontSize: 92, color: GOLD, textShadow: SH, opacity: inn, letterSpacing: 1 }}>{a}</div>
        <div style={{ fontFamily: "PFn", fontSize: 128, color: "#F5F1E8", lineHeight: 0.95, letterSpacing: -3, textShadow: SH, opacity: inn, filter: `blur(${(1 - inn) * 10}px)` }}>{b.join(" ")}</div>
        <div style={{ height: 2, width: 520 * line, background: GOLD, margin: "34px auto 26px", opacity: 0.9 }} />
        <div style={{ fontFamily: "ITl", fontSize: 34, color: "#EDE6D6", letterSpacing: 14, textTransform: "uppercase", textShadow: SH, opacity: ease(lt, 0.7, 0.6) }}>{sub}</div>
        <div style={{ fontFamily: "PFi", fontSize: 40, color: "#EDE6D6", marginTop: 18, textShadow: SH, opacity: ease(lt, 1.0, 0.6) }}>SL</div>
      </div>
    </AbsoluteFill>
  );
};

// frase grande en pausa (texto a pantalla, palabra por palabra)
const Hold: React.FC<{ t: number; ws: Wd[]; serif: Set<string> }> = ({ t, ws, serif }) => (
  <AbsoluteFill style={{ background: "rgba(0,0,0,.42)" }}>
    <Kinetic t={t} ws={ws.map((w, i) => (i < ws.length - 1 ? { ...w, w: w.w.replace(/[,.]$/, "") } : w))} big={serif} size={140} />
  </AbsoluteFill>
);

export const Ensayo: React.FC<{ c: EnsayoCfg }> = ({ c }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const keys = new Set(c.keys.map(nrm));
  const inHook = t < c.hook.until;
  const hold = c.holds.find((h) => t >= h.s && t < h.e);
  const inTitle = t >= c.title.at && t < c.title.at + c.title.dur;
  const low = c.face.some(([a, b]) => t >= a && t < b);
  const subW = c.words.filter((w) => w.s >= c.hook.until && !c.holds.some((h) => w.s >= h.s - 0.01 && w.s < h.e));
  const grain = (f * 7919) % 97;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <OffthreadVideo src={staticFile(c.video)} muted style={{ width: 1080, height: 1920, transform: `scale(${1.0 + 0.012 * Math.sin(t * 0.5)})` }} />
      {/* viñeta + degradado inferior para los subtítulos */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,.5) 100%)" }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 62%, rgba(0,0,0,.45) 100%)" }} />
      {inHook && <AbsoluteFill style={{ background: "rgba(0,0,0,.35)" }} />}
      {inHook && <Kinetic t={t} ws={c.words.filter((w) => w.s < c.hook.until)} big={new Set(c.hook.big.map(nrm))} />}
      {hold && <Hold t={t} ws={c.words.filter((w) => w.s >= hold.s - 0.01 && w.s < hold.e)} serif={new Set((hold.serif ?? []).map(nrm))} />}
      <Title t={t} {...c.title} />
      {!inHook && !hold && !inTitle && <Subs t={t} W={subW} keys={keys} low={low} />}
      {/* grano fino */}
      <AbsoluteFill style={{ opacity: 0.06, mixBlendMode: "overlay", backgroundImage: "url(data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${grain}'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>`).replace(/%2523/g, "%23") + ")" }} />
      {/* firma */}
      <div style={{ position: "absolute", top: 120, right: 70, fontFamily: "PFi", fontSize: 34, color: "rgba(245,241,232,.75)", textShadow: SH }}>SL</div>
    </AbsoluteFill>
  );
};

const KAMO: EnsayoCfg = {
  video: "sl-anime/kamogawa_broll.mp4", words: kW as Wd[], total: 110.6,
  keys: ["golpe", "cero", "castillo", "héroes", "gimnasio", "sudor", "carteles", "río", "familia", "desastre", "arrogante", "pelearse", "gruñón", "contrario", "Takamura", "suelo", "Ippo", "Tímido", "Solo", "madre", "padre", "levanta", "diez", "fácil", "noche", "amanecer", "boxeo", "respeto", "sangrando", "orgullo", "guardia", "capaz", "insultándose", "ring", "largo", "Kamogawa", "entrenador", "levantarse", "mano", "vida"],
  hook: { until: 5.6, big: ["golpe", "derriba", "levanta"] },
  title: { at: 14.9, dur: 3.3, name: "El Gimnasio Kamogawa", sub: "Hajime no Ippo" },
  holds: [
    { s: 58.85, e: 61.0, serif: ["nadie", "nota"] },
    { s: 101.7, e: 104.0, serif: ["esfuerzo", "traiciona"] },
  ],
  face: [[5.6, 14.9], [104.0, 106.4]],
};
export const SLKamogawa: React.FC = () => <Ensayo c={KAMO} />;
export const SLKAMO_TOTAL = Math.round(KAMO.total * FPS);
