import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing } from "remotion";
import { loadFont } from "@remotion/fonts";
import kW from "../../public/sl-anime/kamogawa.json";
import tW from "../../public/sl-anime/toros.json";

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
loadFont({ family: "INi", url: staticFile("fonts/instrument-sans-latin-500-italic.woff2"), weight: "500" });
loadFont({ family: "DMb", url: staticFile("fonts/dm-sans-latin-700-normal.woff2"), weight: "700" });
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
      <div style={{ position: "absolute", top: 330, right: 80, fontFamily: "ISn", fontSize: 64, color: "#fff", textShadow: W, opacity: inn }}>{sub}</div>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ textAlign: "center", opacity: inn, transform: `translateY(${(1 - inn) * 16}px)` }}>
          <div style={{ fontFamily: "ISn", fontSize: 96, lineHeight: 1, color: "#fff", textShadow: W }}>{parts.join(" ")}</div>
          <div style={{ fontFamily: "ISn", fontSize: 150, lineHeight: 1, color: "#fff", textShadow: W, letterSpacing: -2 }}>{last}</div>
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

// ===== Criterio del creador de referencia (V2) =====
// 1) El 90 % del video: subtítulo diminuto y sobrio (1–3 palabras, sans blanca, en el pecho).
// 2) Composiciones tipográficas grandes SOLO en momentos clave (gancho, giros, cierre). Se arman línea por línea
//    mientras se dicen: línea chica sans, palabra grande serif, palabra ROJA (pincel o serif gruesa), cursiva chica.
// 3) Tarjeta clara a pantalla completa (gris claro, texto oscuro) como golpe de ritmo.
// 4) En enumeraciones, el B-roll entra en una tarjeta redondeada sobre negro.
type St = "s" | "i" | "b" | "B" | "rs" | "rb" | "t";
type Ln = { t: number; txt: string; st: St; al?: "l" | "c" | "r" };
type Moment = { s: number; e: number; kind: "stack" | "card" | "inset"; dim?: number; y?: number; comps?: { at: number; lines: Ln[] }[] };
const RED2 = "#E01B22";
const lnStyle = (st: St, dark: boolean, txt: string): React.CSSProperties => {
  const col = dark ? "#16171A" : "#FFFFFF";
  const fit = (base: number, k: number) => Math.min(base, 960 / Math.max(1, txt.length * k));
  switch (st) {
    case "s": return { fontFamily: "POm", fontSize: 48, color: col, letterSpacing: -0.3, lineHeight: 1.05 };
    case "i": return { fontFamily: "INi", fontSize: 46, color: col, lineHeight: 1.05 };
    case "b": return { ...SER(450, fit(132, 0.47)), color: col, lineHeight: 1.04 };
    case "B": return { fontFamily: "DMb", fontSize: fit(110, 0.56), color: col, letterSpacing: -3, lineHeight: 1 };
    case "t": return { fontFamily: "ISi", fontSize: fit(150, 0.42), color: col, lineHeight: 1 };
    case "rs": return { fontFamily: "MDf", fontSize: fit(230, 0.36), color: RED2, lineHeight: 0.95, padding: "0 0.1em" };
    case "rb": return { fontFamily: "DSd", fontSize: fit(190, 0.5), color: RED2, letterSpacing: -3, lineHeight: 1 };
  }
};
const Comp: React.FC<{ t: number; lines: Ln[]; dark: boolean; y: number }> = ({ t, lines, dark, y }) => {
  const sh = dark ? "none" : "0 2px 3px rgba(0,0,0,.55), 0 5px 22px rgba(0,0,0,.45)";
  const shR = "0 2px 4px rgba(0,0,0,.7), 0 0 26px rgba(0,0,0,.75), 0 0 60px rgba(0,0,0,.5)";
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div style={{ position: "absolute", top: y, transform: "translateY(-50%)", display: "inline-flex", flexDirection: "column", maxWidth: 980 }}>
        {lines.map((l, i) => {
          const p = ease(t, l.t - 0.06, 0.22); const big = l.st === "b" || l.st === "B" || l.st === "t" || l.st === "rs" || l.st === "rb";
          const red = l.st === "rs" || l.st === "rb";
          return (
            <div key={i} style={{ ...lnStyle(l.st, dark, l.txt), whiteSpace: "nowrap", textShadow: red ? shR : sh, alignSelf: l.al === "r" ? "flex-end" : l.al === "c" ? "center" : "flex-start",
              marginTop: i === 0 ? 0 : big ? -6 : red ? -20 : -2, opacity: p,
              transform: `translateY(${(1 - p) * (big ? 18 : 8)}px) scale(${red ? 1.14 - 0.14 * p : 1})`, filter: big ? `blur(${(1 - p) * 6}px)` : undefined }}>{l.txt}</div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
// subtítulo diminuto del cuerpo
const Tiny: React.FC<{ t: number; W: Wd[]; y: number }> = ({ t, W, y }) => {
  const groups: Wd[][] = [];
  W.forEach((w) => { const g = groups[groups.length - 1]; if (!g || g.length >= 3 || /[?.,:!…]$/.test(g[g.length - 1].w) || w.s - g[g.length - 1].e > 0.35) groups.push([w]); else g.push(w); });
  const gi = groups.findIndex((x, i) => t >= x[0].s - 0.04 && t < Math.min(groups[i + 1]?.[0].s ?? 1e9, x[x.length - 1].e + 0.6) - 0.04);
  if (gi < 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div style={{ position: "absolute", top: y, fontFamily: "POm", fontSize: 46, letterSpacing: -0.3, color: "#fff", whiteSpace: "nowrap",
        textShadow: "0 1px 2px rgba(0,0,0,.7), 0 2px 12px rgba(0,0,0,.45)" }}>{groups[gi].map((w) => w.w).join(" ")}</div>
    </AbsoluteFill>
  );
};

export const Ensayo: React.FC<{ c: EnsayoCfg & { moments: Moment[] } }> = ({ c }) => {
  const f = useCurrentFrame(); const t = f / FPS;
  const m = c.moments.find((x) => t >= x.s && t < x.e);
  const inTitle = t >= c.title.at && t < c.title.at + c.title.dur;
  const low = c.face.some(([a, b]) => t >= a && t < b);
  const tinyW = c.words.filter((w) => !c.moments.some((x) => w.s >= x.s - 0.02 && w.s < x.e));
  const comp = m?.comps ? [...m.comps].reverse().find((x) => t >= x.at - 0.06) : undefined;
  const inset = m?.kind === "inset" ? ease(t, m.s, 0.35) * (1 - ease(t, m.e - 0.3, 0.3)) : 0;
  const card = m?.kind === "card";
  const grain = (f * 7919) % 97;
  return (
    <AbsoluteFill style={{ background: "#050505" }}>
      <AbsoluteFill style={{ transform: `scale(${1 - 0.16 * inset})`, borderRadius: 60 * inset, overflow: "hidden" }}>
        <OffthreadVideo src={staticFile(c.video)} muted style={{ width: 1080, height: 1920, transform: `scale(${1.0 + 0.012 * Math.sin(t * 0.5)})` }} />
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 85% 70% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,.45) 100%)" }} />
      </AbsoluteFill>
      {card && <AbsoluteFill style={{ background: "#E9EAEC" }} />}
      {m?.dim ? <AbsoluteFill style={{ background: `rgba(0,0,0,${m.dim * ease(t, m.s, 0.25)})` }} /> : null}
      <Title t={t} {...c.title} />
      {comp && <Comp t={t} lines={comp.lines} dark={card} y={m!.y ?? 1000} />}
      {!m && !inTitle && <Tiny t={t} W={tinyW} y={low ? 1150 : 1040} />}
      <AbsoluteFill style={{ opacity: card ? 0.03 : 0.06, mixBlendMode: "overlay", backgroundImage: "url(data:image/svg+xml;utf8," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${grain}'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>`).replace(/%2523/g, "%23") + ")" }} />
    </AbsoluteFill>
  );
};

const L = (t: number, txt: string, st: St, al?: "l" | "c" | "r"): Ln => ({ t, txt, st, al });
const KAMO = {
  video: "sl-anime/kamogawa_broll.mp4", words: kW as Wd[], total: 110.6, keys: [] as string[],
  hook: { until: 0, big: [] as string[] }, holds: [] as { s: number; e: number }[],
  title: { at: 14.9, dur: 2.6, name: "El Gimnasio Kamogawa", sub: "Hajime no Ippo" },
  face: [[5.6, 8.9], [11.6, 14.9], [104.0, 106.4]] as [number, number][],
  moments: [
    // gancho: 3 composiciones con rojo
    { s: 0, e: 5.75, kind: "stack", y: 980, comps: [
      { at: 0, lines: [L(0, "Si hay un", "s"), L(0.58, "golpe", "rs", "c"), L(0.78, "que todos deberíamos", "i", "r"), L(1.54, "aprender a dar", "i", "r")] },
      { at: 2.54, lines: [L(2.54, "no es el que", "s"), L(2.98, "derriba", "rb", "c"), L(3.40, "a alguien.", "i", "r")] },
      { at: 4.04, lines: [L(4.04, "Es el que", "s"), L(4.84, "lo", "b"), L(4.96, "levanta", "rs", "r")] },
    ] },
    { s: 27.1, e: 30.6, kind: "stack", y: 1000, comps: [
      { at: 27.1, lines: [L(27.12, "son una", "s"), L(27.56, "familia", "b", "c"), L(28.40, "con todo lo que", "i", "r"), L(29.26, "esa palabra significa", "i", "r")] },
    ] },
    { s: 41.8, e: 43.6, kind: "stack", y: 1000, comps: [
      { at: 41.8, lines: [L(41.80, "Y aun así sucede", "s"), L(42.54, "todo lo", "b", "c"), L(42.92, "contrario", "rb", "r")] },
    ] },
    { s: 58.85, e: 61.1, kind: "stack", dim: 0.55, y: 960, comps: [
      { at: 58.85, lines: [L(58.90, "Pero aquí está", "B", "l"), L(59.84, "lo que casi", "s", "c"), L(60.30, "nadie nota", "rs", "r")] },
    ] },
    { s: 69.3, e: 72.3, kind: "stack", y: 1000, comps: [
      { at: 69.3, lines: [L(69.38, "y al amanecer", "s"), L(70.22, "volvió con diez", "b", "c"), L(71.32, "en la mano.", "i", "r")] },
    ] },
    { s: 76.3, e: 86.9, kind: "inset", y: 1000, comps: [
      { at: 76.3, lines: [L(76.36, "el respeto", "b"), L(77.00, "a alguien que se levanta", "i", "r")] },
      { at: 78.1, lines: [L(78.10, "aunque esté", "s"), L(78.54, "sangrando", "rb", "c")] },
      { at: 79.5, lines: [L(79.52, "el orgullo", "b"), L(80.30, "de ver a un compañero", "i", "r")] },
      { at: 81.2, lines: [L(81.20, "que nunca baja", "s"), L(82.12, "la guardia", "b", "r")] },
      { at: 82.6, lines: [L(82.60, "y la familia", "b"), L(83.80, "que uno siente", "i", "r")] },
      { at: 84.6, lines: [L(84.62, "cuando por fin", "s"), L(85.50, "alguien lo ve", "b", "c"), L(86.12, "capaz", "rs", "r")] },
    ] },
    { s: 101.7, e: 104.0, kind: "stack", dim: 0.5, y: 960, comps: [
      { at: 101.7, lines: [L(101.74, "El esfuerzo", "B", "l"), L(102.70, "nunca", "s", "c"), L(103.02, "traiciona", "b", "r")] },
    ] },
    { s: 106.1, e: 110.6, kind: "stack", y: 990, comps: [
      { at: 106.1, lines: [L(106.14, "es la", "s"), L(106.58, "mano", "rs", "c"), L(107.16, "que le das a alguien", "i", "r"), L(108.38, "para levantarse.", "b", "c")] },
    ] },
  ] as Moment[],
};
export const SLKamogawa: React.FC = () => <Ensayo c={KAMO as any} />;
export const SLKAMO_TOTAL = Math.round(KAMO.total * FPS);

const TOROS = {
  video: "sl-anime/toros_broll.mp4", words: tW as Wd[], total: 113.54, keys: [] as string[],
  hook: { until: 0, big: [] as string[] }, holds: [] as { s: number; e: number }[],
  title: { at: 15.0, dur: 2.6, name: "Los Toros Negros", sub: "Black Clover" },
  face: [[5.8, 9.0], [12.0, 15.0], [110.6, 113.54]] as [number, number][],
  moments: [
    { s: 0, e: 5.8, kind: "stack", y: 980, comps: [
      { at: 0, lines: [L(0, "Si hay una", "s"), L(0.6, "magia", "rs", "c"), L(1.0, "que todos debemos", "i", "r"), L(1.4, "aprender", "i", "r")] },
      { at: 2.6, lines: [L(2.6, "no es la que", "s"), L(3.1, "naces teniendo", "b", "c")] },
      { at: 4.4, lines: [L(4.4, "Es la de", "s"), L(5.2, "creer", "rs", "c"), L(5.4, "en alguien", "i", "r")] },
    ] },
    { s: 21.2, e: 24.3, kind: "stack", y: 1000, comps: [
      { at: 21.2, lines: [L(21.2, "son una", "s"), L(21.6, "familia", "b", "c"), L(22.1, "con todo lo que", "i", "r"), L(23.2, "esa palabra significa", "i", "r")] },
    ] },
    { s: 40.5, e: 42.75, kind: "stack", y: 1000, comps: [
      { at: 40.5, lines: [L(40.5, "Y aun así sucede", "s"), L(42.0, "todo lo", "b", "c"), L(42.3, "contrario", "rb", "r")] },
    ] },
    { s: 59.7, e: 61.9, kind: "stack", dim: 0.55, y: 960, comps: [
      { at: 59.7, lines: [L(59.7, "Pero aquí hay algo", "B", "l"), L(60.8, "que casi", "s", "c"), L(61.2, "nadie nota", "rs", "r")] },
    ] },
    { s: 70.7, e: 73.4, kind: "stack", y: 1000, comps: [
      { at: 70.7, lines: [L(70.7, "y el único que creyó en él", "s"), L(72.0, "fue Julius", "b", "c"), L(72.9, "el Rey Mago", "i", "r")] },
    ] },
    { s: 77.5, e: 90.1, kind: "inset", y: 1000, comps: [
      { at: 77.5, lines: [L(77.5, "La lealtad", "b"), L(78.6, "a un compañero", "i", "r")] },
      { at: 79.6, lines: [L(79.6, "aunque todos lo den", "s"), L(80.8, "por perdido", "rb", "c")] },
      { at: 81.5, lines: [L(81.5, "El orgullo", "b"), L(82.4, "de ver a un amigo", "i", "r")] },
      { at: 83.4, lines: [L(83.4, "que se levanta", "s"), L(84.3, "una vez más", "b", "r")] },
      { at: 84.8, lines: [L(84.8, "y la familia", "b"), L(85.8, "que uno siente", "i", "r")] },
      { at: 86.4, lines: [L(86.4, "cuando por fin alguien", "s"), L(88.1, "lo acepta", "rs", "c"), L(88.8, "tal como es", "i", "r")] },
    ] },
    { s: 100.9, e: 106.9, kind: "stack", y: 1000, comps: [
      { at: 100.9, lines: [L(100.9, "Los Toros Negros nos enseñan", "s"), L(102.7, "que la magia", "b", "c"), L(103.6, "más poderosa", "i", "r")] },
      { at: 104.5, lines: [L(104.5, "no es la que", "s"), L(105.2, "se hereda", "b", "c"), L(105.8, "se pasa", "rs", "r")] },
    ] },
    { s: 110.4, e: 113.54, kind: "stack", y: 1260, comps: [
      { at: 110.4, lines: [L(110.4, "y ahora alguien", "s"), L(111.4, "está esperando", "b", "c"), L(112.1, "que tú", "i", "r"), L(112.7, "creas en él", "rs", "c")] },
    ] },
  ] as Moment[],
};
export const SLToros: React.FC = () => <Ensayo c={TOROS as any} />;
export const SLTOROS_TOTAL = Math.round(TOROS.total * FPS);
