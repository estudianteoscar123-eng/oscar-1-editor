import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/fonts";
import kW from "../../public/sl-anime/kamogawa.json";

// SL ensayo de anime (19 dic., referencia 13 adaptada a 9:16 completo):
// gancho con tipografía cinética serif palabra por palabra, título tipo película,
// subtítulos exactos a la referencia: frase corta blanca, sans seminegrita, sin colores, al centro-abajo,
// momentos de pausa en texto grande, grano y viñeta de cine.
loadFont({ family: "PFn", url: staticFile("fonts/playfair-display-latin-900-normal.woff2"), weight: "900" });
loadFont({ family: "PFi", url: staticFile("fonts/playfair-display-latin-700-italic.woff2"), weight: "700" });
loadFont({ family: "ISi", url: staticFile("fonts/instrument-serif-latin-400-italic.woff2"), weight: "400" });
loadFont({ family: "ITs", url: staticFile("fonts/inter-tight-latin-600-normal.woff2"), weight: "600" });
loadFont({ family: "ISn", url: staticFile("fonts/instrument-serif-latin-400-normal.woff2"), weight: "400" });
loadFont({ family: "FRs", url: staticFile("fonts/fraunces-latin-full-normal.woff2"), weight: "100 900" });
loadFont({ family: "PFi4", url: staticFile("fonts/playfair-display-latin-400-italic.woff2"), weight: "400" });
loadFont({ family: "POm", url: staticFile("fonts/poppins-latin-500-normal.woff2"), weight: "500" });
loadFont({ family: "MDf", url: staticFile("fonts/mr-dafoe-latin-400-normal.woff2"), weight: "400" });
loadFont({ family: "DSd", url: staticFile("fonts/dm-serif-display-latin-400-normal.woff2"), weight: "400" });
loadFont({ family: "POi", url: staticFile("fonts/poppins-latin-700-italic.woff2"), weight: "700" });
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
              fontFamily: k ? "PFn" : "ITs", fontSize: k ? size * 1.2 : size * 0.5, lineHeight: 1.05,
              color: "#FFFFFF", letterSpacing: k ? -3 : -1.5, textShadow: SH, opacity: p,
              transform: `translateY(${(1 - p) * 30}px)`, filter: `blur(${(1 - p) * 8}px)`, display: "inline-block",
            }}>{txt}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// subtítulos estilo V2 (las 12 referencias del usuario):
// normal = 1–3 palabras en serif suave blanca, al centro del pecho; la palabra aún no dicha, tenue.
// clave = bloque apilado: línea pequeña sans arriba-izq., palabra en serif cursiva dorada grande, línea sans abajo-der.
const GOLDV = "#D9A33A";
const TSH = "0 1px 2px rgba(0,0,0,.65), 0 3px 16px rgba(0,0,0,.55)";
const SER = (w: number, sz: number): React.CSSProperties => ({ fontFamily: "FRs", fontWeight: w, fontVariationSettings: `'SOFT' 50, 'WONK' 1, 'opsz' ${sz > 90 ? 144 : 72}`, fontSize: sz, letterSpacing: -sz * 0.025, color: "#fff", whiteSpace: "nowrap" });
const BSH = "0 2px 3px rgba(0,0,0,.55), 0 4px 18px rgba(0,0,0,.5), 0 0 40px rgba(0,0,0,.25)";
// bloque clave (referencias V2): línea pequeña arriba alineada a la izquierda + frase fuerte grande abajo, todo blanco
const Stack: React.FC<{ t: number; g: Wd[]; k: number; scale?: number }> = ({ t, g, k, scale = 1 }) => {
  const pre = g.slice(0, k), big = g.slice(k);
  const bigTxt = big.map((w) => w.w).join(" ").replace(/[,;:.]$/, "");
  const bsz = Math.min(124 * scale, 940 / Math.max(1, bigTxt.length * 0.47));
  const a = ease(t, g[0].s - 0.06, 0.2);
  return (
    <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "flex-start", opacity: a, transform: `translateY(${(1 - a) * 10}px)`, textShadow: BSH }}>
      {pre.length > 0 && <div style={{ ...SER(430, Math.max(54, bsz * 0.52)), lineHeight: 1, marginLeft: bsz * 0.06, marginBottom: -bsz * 0.08 }}>{pre.map((w) => w.w.replace(/[,]$/, "")).join(" ")}</div>}
      <div style={{ ...SER(460, bsz), lineHeight: 1.08 }}>{bigTxt}</div>
    </div>
  );
};
const makeGroups = (W: Wd[], stack: Set<string>, preMax = 3, postChars = 15, postMax = 2, gap = 0.35) => {
  const groups: Wd[][] = [];
  const endsPhrase = (w: Wd) => /[?.,:!…]$/.test(w.w);
  let i = 0;
  while (i < W.length) {
    // ¿hay palabra clave dentro de las próximas 3 palabras de la misma frase?
    let k = -1;
    for (let j = i; j < Math.min(W.length, i + preMax); j++) { if (stack.has(nrm(W[j].w))) { k = j; break; } if (endsPhrase(W[j]) || (j + 1 < W.length && W[j + 1].s - W[j].e > gap)) break; }
    if (k >= 0) {
      const g = W.slice(i, k + 1); let j = k + 1;
      // línea de abajo: hasta 3 palabras si la frase sigue y no son solo una palabrita
      if (!endsPhrase(W[k])) { const post: Wd[] = []; while (j < W.length && post.length < postMax && (W[k].w + post.map((x) => x.w).join('') + W[j].w).length <= postChars && W[j].s - (post[post.length - 1] ?? W[k]).e < gap && !stack.has(nrm(W[j].w))) { post.push(W[j]); j++; if (endsPhrase(W[j - 1])) break; }
        const FN = new Set(["de", "tu", "a", "el", "la", "un", "una", "que", "y", "en", "su", "lo", "con", "por", "al", "del", "los", "las", "se", "le", "mas"]);
        while (post.length && FN.has(nrm(post[post.length - 1].w)) && !/[.,]$/.test(post[post.length - 1].w)) { j--; post.pop(); }
        g.push(...post); }
      groups.push(g); i = j; continue;
    }
    const g: Wd[] = [W[i]]; i++;
    while (i < W.length && g.length < 3 && !endsPhrase(g[g.length - 1]) && W[i].s - g[g.length - 1].e < gap && !stack.has(nrm(W[i].w))) { g.push(W[i]); i++; }
    groups.push(g);
  }
  return groups;
};
// gancho (referencia V2 "¿Sabes cuál / es el ERROR / más grande"): línea sans pequeña arriba, palabra clave ROJA grande
// (alterna cursiva de pincel y serif gruesa), línea pequeña en cursiva abajo a la derecha.
const RED = "#E3161C";
const HookSubs: React.FC<{ t: number; W: Wd[]; keys: Set<string> }> = ({ t, W, keys }) => {
  const groups = makeGroups(W, keys, 5, 24, 3, 0.7);
  const gi = groups.findIndex((x, i) => t >= x[0].s - 0.05 && t < Math.min(groups[i + 1]?.[0].s ?? 1e9, x[x.length - 1].e + 0.7) - 0.05);
  if (gi < 0) return null;
  const g = groups[gi]; const k = g.findIndex((w) => keys.has(nrm(w.w)));
  const sh = "0 2px 3px rgba(0,0,0,.6), 0 4px 18px rgba(0,0,0,.45)";
  const sm: React.CSSProperties = { fontFamily: "POm", fontSize: 50, color: "#fff", textShadow: sh, whiteSpace: "nowrap", lineHeight: 1 };
  if (k < 0) return (
    <AbsoluteFill style={{ alignItems: "center" }}><div style={{ position: "absolute", top: 1000, ...sm, fontSize: 56 }}>{g.map((w) => w.w).join(" ").replace(/[,.]$/, "")}</div></AbsoluteFill>
  );
  const kis = [...keys]; const script = kis.indexOf(nrm(g[k].w)) % 2 === 0;
  const pre = g.slice(0, k), post = g.slice(k + 1); const K = g[k].w.replace(/[,.]$/, "");
  const ka = ease(t, g[k].s - 0.06, 0.16);
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div style={{ position: "absolute", top: 880, display: "inline-flex", flexDirection: "column", alignItems: "center", opacity: ease(t, g[0].s - 0.06, 0.15) }}>
        {pre.length > 0 && <div style={{ ...sm, alignSelf: "flex-start", marginBottom: script ? -30 : -6 }}>{pre.map((w) => w.w).join(" ")}</div>}
        <div style={{ fontFamily: script ? "MDf" : "DSd", fontSize: script ? 230 : 190, lineHeight: 1, color: RED, letterSpacing: script ? 0 : -3,
          textShadow: "0 3px 6px rgba(0,0,0,.45), 0 6px 26px rgba(0,0,0,.35)", whiteSpace: "nowrap", padding: "0 0.12em",
          opacity: ka, transform: `scale(${1.12 - 0.12 * ka})` }}>{K}</div>
        {post.length > 0 && <div style={{ fontFamily: "POi", fontSize: 46, color: "#fff", textShadow: sh, alignSelf: "flex-end", marginTop: script ? -12 : -4, whiteSpace: "nowrap",
          opacity: t >= post[0].s - 0.06 ? 1 : 0 }}>{post.map((w) => w.w).join(" ").replace(/[,.]$/, "")}</div>}
      </div>
    </AbsoluteFill>
  );
};

const Subs: React.FC<{ t: number; W: Wd[]; keys: Set<string>; low: boolean }> = ({ t, W, keys, low }) => {
  const groups = makeGroups(W, keys);
  const gi = groups.findIndex((x, i) => t >= x[0].s - 0.05 && t < Math.min(groups[i + 1]?.[0].s ?? 1e9, x[x.length - 1].e + 0.7) - 0.05);
  if (gi < 0) return null;
  const g = groups[gi];
  const k = g.findIndex((w) => keys.has(nrm(w.w)));
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div style={{ position: "absolute", top: low ? 1120 : 1000, width: 1000, display: "flex", justifyContent: "center" }}>
        {k >= 0 ? <Stack t={t} g={g} k={k} /> : (
          <div style={{ ...SER(440, 76), lineHeight: 1.1, textShadow: BSH, textAlign: "center" }}>
            {g.map((w) => w.w).join(" ").replace(/[,.]$/, "")}
          </div>
        )}
      </div>
    </AbsoluteFill>
  );
};

// título tipo película (referencia 13): serif fina, nombre del anime arriba a la derecha, firma abajo
const Title: React.FC<{ t: number; at: number; dur: number; name: string; sub: string }> = ({ t, at, dur, name, sub }) => {
  const lt = t - at; if (lt < 0 || lt > dur) return null;
  const inn = ease(lt, 0, 0.7), out = ease(lt, dur - 0.45, 0.45);
  const parts = name.split(" "); const last = parts.pop();
  const W = "0 2px 14px rgba(0,0,0,.6)";
  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      <AbsoluteFill style={{ background: "rgba(0,0,0,.45)" }} />
      <div style={{ position: "absolute", top: 330, left: 80, fontFamily: "ISn", fontSize: 64, color: "#fff", textShadow: W, opacity: inn }}>SL</div>
      <div style={{ position: "absolute", top: 330, right: 80, fontFamily: "ISn", fontSize: 64, color: "#fff", textShadow: W, opacity: inn }}>{sub}</div>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ textAlign: "center", opacity: inn, transform: `translateY(${(1 - inn) * 16}px)` }}>
          <div style={{ fontFamily: "ISn", fontSize: 96, lineHeight: 1, color: "#fff", textShadow: W }}>{parts.join(" ")}</div>
          <div style={{ fontFamily: "ISn", fontSize: 150, lineHeight: 1, color: "#fff", textShadow: W, letterSpacing: -2 }}>{last}</div>
          <div style={{ fontFamily: "ISn", fontSize: 50, color: "rgba(255,255,255,.9)", marginTop: 26, textShadow: W, opacity: ease(lt, 0.5, 0.6) }}>Sin Límites</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// pausa: tarjeta a pantalla (azul noche translúcido) con la frase en grupos de 1–3 palabras, más grande
const Hold: React.FC<{ t: number; ws: Wd[]; serif: Set<string> }> = ({ t, ws, serif }) => {
  const groups = makeGroups(ws, serif);
  const gi = Math.max(0, groups.findIndex((x, i) => t < (groups[i + 1]?.[0].s ?? 1e9) - 0.05));
  const g = groups[gi]; const k = g.findIndex((w) => serif.has(nrm(w.w)));
  return (
    <AbsoluteFill style={{ background: "rgba(8,14,28,.72)", justifyContent: "center", alignItems: "center" }}>
      {k >= 0 ? <Stack t={t} g={g} k={k} scale={1.45} /> : (
        <div style={{ ...SER(440, 104), textShadow: BSH }}>
          {g.map((w) => w.w.replace(/[,.]$/, "")).join(" ")}
        </div>
      )}
    </AbsoluteFill>
  );
};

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
      {inHook && <HookSubs t={t} W={c.words.filter((w) => w.s < c.hook.until)} keys={new Set(c.hook.big.map(nrm))} />}
      {hold && <Hold t={t} ws={c.words.filter((w) => w.s >= hold.s - 0.01 && w.s < hold.e)} serif={new Set((hold.serif ?? []).map(nrm))} />}
      <Title t={t} {...c.title} />
      {!inHook && !hold && !inTitle && <Subs t={t} W={subW} keys={keys} low={low} />}
      {/* grano fino */}
      <AbsoluteFill style={{ opacity: 0.06, mixBlendMode: "overlay", backgroundImage: "url(data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${grain}'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>`).replace(/%2523/g, "%23") + ")" }} />
      {/* firma */}
      
    </AbsoluteFill>
  );
};

const KAMO: EnsayoCfg = {
  video: "sl-anime/kamogawa_broll.mp4", words: kW as Wd[], total: 110.6,
  keys: ["golpe", "derriba", "levanta", "cero", "familia", "desastre", "contrario", "suelo", "fácil", "amanecer", "respeto", "orgullo", "capaz", "fuerte", "levantarse"],
  hook: { until: 5.6, big: ["golpe", "derriba", "levanta"] },
  title: { at: 14.9, dur: 3.3, name: "El Gimnasio Kamogawa", sub: "Hajime no Ippo" },
  holds: [
    { s: 58.85, e: 61.0, serif: ["nota"] },
    { s: 101.7, e: 104.0, serif: ["traiciona"] },
  ],
  face: [[5.6, 14.9], [104.0, 106.4]],
};
export const SLKamogawa: React.FC = () => <Ensayo c={KAMO} />;
export const SLKAMO_TOTAL = Math.round(KAMO.total * FPS);
