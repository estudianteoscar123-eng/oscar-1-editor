import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, Easing, getInputProps } from "remotion";
import { loadFont } from "@remotion/fonts";
import fW from "../../public/sl-anime/factura.json";
import cW from "../../public/sl-anime/capitulo.json";
import rW from "../../public/sl-anime/rocklee.json";
import bW from "../../public/sl-anime/burlas.json";
import pW from "../../public/sl-anime/pesas.json";
import sW from "../../public/sl-anime/solo.json";
import naW from "../../public/sl-anime/nadie.json";
import ceW from "../../public/sl-anime/cero.json";

loadFont({ family: "BB", url: staticFile("fonts/just-another-hand-latin-400-normal.woff2"), weight: "400" });

// SL estilo referencia (11 dic.): tu cara + anime. En tu cara: 1–3 palabras amarillas abajo, una a una.
// En el anime: tipografía cinética que se va armando palabra por palabra (conectores pequeños, palabra fuerte gigante),
// letra condensada con borde áspero tipo pincel, sombra suave y brillo de color solo en las palabras clave.
const FPS = 30;
type Wd = { w: string; s: number; e: number };
type Shot = [number, string, number]; // [inicio en el video final (s), clip (o "face"), segundo de inicio dentro del clip]
const nrm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
const clean = (w: string) => w.replace(/[.,;:¡!¿?…"]/g, "").toUpperCase();
const pop = (t: number, s: number, d = 0.14) => interpolate(t, [s - 0.03, s - 0.03 + d], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
const ROUGH = "url(#slrough)";
const Defs: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <filter id="slrough" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale={3} xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </svg>
);

// subtítulo de cara: 1–3 palabras amarillas, abajo al centro
const FaceCap: React.FC<{ t: number; W: Wd[] }> = ({ t, W }) => {
  const groups: Wd[][] = [];
  W.forEach((w) => { const g = groups[groups.length - 1]; if (!g || g.length >= 3 || /[?.,:!…]$/.test(g[g.length - 1].w) || w.s - g[g.length - 1].e > 0.3) groups.push([w]); else g.push(w); });
  const gi = groups.findIndex((x, i) => t >= x[0].s - 0.04 && t < (groups[i + 1]?.[0].s ?? x[x.length - 1].e + 0.6) - 0.04);
  if (gi < 0) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "flex-end", paddingRight: 70, paddingTop: 260 }}>
      <div style={{ display: "flex", gap: 18, filter: `${ROUGH} drop-shadow(4px 5px 0 rgba(0,0,0,.55)) drop-shadow(0 4px 12px rgba(0,0,0,.6))` }}>
        {groups[gi].map((w, i) => { const p = pop(t, w.s, 0.1); return (
          <span key={i} style={{ fontFamily: "BB", fontSize: 112, lineHeight: 1, color: "#FFFFFF", letterSpacing: 1, WebkitTextStroke: "2px #FFFFFF", opacity: p, transform: `translateY(${(1 - p) * 14}px)` }}>{clean(w.w)}</span>); })}
      </div>
    </AbsoluteFill>
  );
};

// tarjeta cinética sobre el anime: se arma palabra por palabra durante el plano
const Card: React.FC<{ t: number; words: Wd[]; keys: Set<string>; glow: Set<string>; color: string }> = ({ t, words, keys, glow, color }) => {
  if (!words.length) return null;
  // páginas de máximo 8 palabras
  const pages: Wd[][] = []; words.forEach((w) => { const p = pages[pages.length - 1]; if (!p || p.length >= 8) pages.push([w]); else p.push(w); });
  const pi = Math.max(0, pages.findIndex((p, i) => t < (pages[i + 1]?.[0].s ?? 1e9) - 0.03));
  const page = pages[pi];
  const hasKey = page.some((w) => keys.has(nrm(w.w)));
  const longest = page.reduce((a, b) => (clean(b.w).length > clean(a.w).length ? b : a), page[0]);
  const isBig = (w: Wd) => (hasKey ? keys.has(nrm(w.w)) : w === longest && clean(w.w).length >= 4);
  const lines: { big: boolean; ws: Wd[] }[] = [];
  page.forEach((w) => { if (isBig(w)) lines.push({ big: true, ws: [w] }); else { const l = lines[lines.length - 1]; if (l && !l.big && l.ws.length < 3) l.ws.push(w); else lines.push({ big: false, ws: [w] }); } });
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: 160 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", filter: `${ROUGH} drop-shadow(6px 7px 0 rgba(0,0,0,.5)) drop-shadow(0 6px 16px rgba(0,0,0,.55))` }}>
        {lines.map((l, li) => (
          <div key={li} style={{ display: "flex", gap: 16, marginTop: l.big ? 2 : 0, marginBottom: l.big ? -10 : 0 }}>
            {l.ws.map((w, i) => {
              const txt = clean(w.w), p = pop(t, w.s, l.big ? 0.16 : 0.11), g = glow.has(nrm(w.w));
              const fs = l.big ? Math.min(330, 860 / Math.max(3, txt.length * 0.36)) : 104;
              return (
                <span key={i} style={{ fontFamily: "BB", fontSize: fs, lineHeight: 0.86, letterSpacing: l.big ? 3 : 2, color: g ? "#FFF6E8" : "#F1EFE2", WebkitTextStroke: `${l.big ? 4 : 2}px ${g ? "#FFF6E8" : "#F1EFE2"}`, opacity: p,
                  transform: l.big ? `scale(${1.22 - 0.22 * p})` : `translateY(${(1 - p) * 16}px)`,
                  textShadow: g ? `0 0 24px ${color}, 0 0 60px ${color}` : undefined }}>{txt}</span>
              );
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

type Behind = { s: number; e: number; text: string };
const make = (base: string, W: Wd[], shots: Shot[], keys: string[], color: string, glowW: string[] = [], cuts: number[] = [], pro = false, behind: Behind[] = [], grade = true) => {
  const total = Math.round((W[W.length - 1].e + 1.0) * FPS);
  const ks = new Set(keys.map(nrm)); const gs = new Set(glowW.map(nrm));
  const C: React.FC = () => {
    const f = useCurrentFrame();
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        {(() => {
          const t = f / FPS;
          const kw = pro ? W.filter((w) => ks.has(nrm(w.w)) && t >= w.s && t < w.s + 0.45).length : 0;
          const lastK = pro ? W.filter((w) => ks.has(nrm(w.w)) && t >= w.s).slice(-1)[0] : undefined;
          const punch = lastK ? 0.07 * Math.max(0, 1 - (t - lastK.s) / 0.45) * (kw ? 1 : 0) : 0;
          const base0 = cuts.length ? (cuts.filter((c) => t >= c).length % 2 ? 1.1 : 1.0) : 1.02 + 0.04 * ((f % 120) / 120);
          const tf = `scale(${base0 + punch})`, gr = pro && grade ? "contrast(1.12) saturate(1.06) brightness(0.98) hue-rotate(-4deg)" : undefined;
          const bi = pro ? behind.findIndex((x) => t >= x.s && t < x.e) : -1; const b = bi >= 0 ? behind[bi] : undefined;
          return (<>
            <OffthreadVideo src={staticFile(`sl-anime/${base}.mp4`)} style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 38%", transform: tf, filter: gr }} />
            {b ? (<AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 230 }}>
              <div style={{ fontFamily: "BB", fontSize: Math.min(430, 1040 / (b.text.length * 0.36)), lineHeight: 0.9, color: "#F1EFE2", WebkitTextStroke: "6px #F1EFE2", letterSpacing: 4,
                opacity: interpolate(t, [b.s, b.s + 0.15], [0, 1], { extrapolateRight: "clamp" }), transform: `scale(${interpolate(t, [b.s, b.s + 0.25], [1.15, 1], { extrapolateRight: "clamp" })})`,
                textShadow: `0 0 40px ${color}`, filter: ROUGH }}>{b.text}</div></AbsoluteFill>) : null}
            {b ? (<Sequence from={Math.round(b.s * FPS)} durationInFrames={Math.round((b.e - b.s) * FPS)} layout="none">
              <OffthreadVideo src={staticFile(`sl-anime/${base}_fg${bi}.webm`)} transparent muted style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 38%", transform: tf, filter: gr }} />
            </Sequence>) : null}
          </>);
        })()}
        {shots.map(([at, clip, from], i) => {
          const end = shots[i + 1]?.[0] ?? total / FPS; if (clip === "face") return null;
          const d = Math.round((end - at) * FPS);
          return (
            <Sequence key={i} from={Math.round(at * FPS)} durationInFrames={d}>
              <AbsoluteFill>
                <OffthreadVideo src={staticFile(`sl-anime/${clip}.mp4`)} startFrom={Math.round(from * FPS)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 30%",
                  transform: (() => { const k = f - Math.round(at * FPS); const t = f / FPS; const hit = pro ? W.find((w) => ks.has(nrm(w.w)) && t >= w.s && t < w.s + 0.18 && w.s >= at && w.s < end) : undefined;
                    const sh = hit ? 14 * (1 - (t - hit.s) / 0.18) : 0; const wp = pro ? Math.pow(1 - Math.min(1, k / 5), 2) : 0;
                    return `translate(${wp * 140 + (sh ? Math.sin(f * 7.3) * sh : 0)}px, ${sh ? Math.cos(f * 5.1) * sh : 0}px) scale(${1.14 + 0.14 * Math.pow(1 - Math.min(1, k / 10), 3)})`; })(),
                  filter: pro ? `${grade ? "contrast(1.12) saturate(1.3) " : ""}blur(${Math.max(0, 10 - (f - Math.round(at * FPS)) * 2.5)}px)` : undefined }} />
                <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)" }} />
              </AbsoluteFill>
            </Sequence>
          );
        })}
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.45) 100%)" }} />
        {pro ? <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay" }}><svg width={1080} height={1920}><filter id="slgrain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={f % 30} /></filter><rect width={1080} height={1920} filter="url(#slgrain)" /></svg></AbsoluteFill> : null}
        {/* sin destello blanco en los cortes (regla 12 dic.) */}
        <Defs />
        {getInputProps().thumb ? (
          <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300, background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.65) 100%)" }}>
            <div style={{ filter: `${ROUGH} drop-shadow(8px 9px 0 rgba(0,0,0,.6)) drop-shadow(0 8px 24px rgba(0,0,0,.7))`, textAlign: "center" }}>
              {String(getInputProps().thumb).split("|").map((l, i) => (
                <div key={i} style={{ fontFamily: "BB", fontSize: i === 0 ? 140 : Math.min(300, 940 / (l.length * 0.36)), lineHeight: 0.88, letterSpacing: 4, color: i === 0 ? "#F1EFE2" : "#FFF6E8", WebkitTextStroke: `${i === 0 ? 3 : 6}px ${i === 0 ? "#F1EFE2" : "#FFF6E8"}`,
                  textShadow: i === 0 ? undefined : `0 0 30px ${color}, 0 0 80px ${color}` }}>{l}</div>))}
            </div>
          </AbsoluteFill>
        ) : null}
        {getInputProps().noCap ? null : (() => {
          const t = f / FPS; let si = 0; while (si < shots.length - 1 && t >= shots[si + 1][0]) si++;
          const [at, clip] = shots[si]; const end = shots[si + 1]?.[0] ?? 1e9;
          if (clip === "face") return pro && behind.some((b) => t >= b.s && t < b.e) ? null : <FaceCap t={t} W={W.filter((w) => w.s >= at - 0.05 && w.s < end - 0.05)} />;
          return <Card t={t} words={W.filter((w) => w.s >= at - 0.05 && w.s < end - 0.05)} keys={ks} glow={gs} color={color} />;
        })()}
      </AbsoluteFill>
    );
  };
  return { C, total };
};

const FACT: Shot[] = [
  [0, "face", 0], [1.7, "br10", 0.3], [2.45, "br27", 0.0], [4.4, "br26", 2.0], [6.4, "br09", 2.6], [7.8, "br10", 1.5],
  [9.0, "br17", 0.5], [10.6, "br23", 9.0], [12.6, "br16", 8.0], [14.2, "br14", 6.2], [16.2, "br04", 0.0], [17.8, "br25", 0.0],
  [19.9, "br26", 4.0], [21.7, "face", 0], [24.8, "br11", 3.0], [27.2, "face", 0], [29.1, "br27", 8.0], [31.0, "br09", 0.0],
  [32.4, "br26", 5.0], [34.5, "br06", 7.0], [36.0, "face", 0], [38.8, "br28", 5.0], [41.1, "br24", 1.0], [41.8, "br22", 3.0],
  [45.0, "br19", 0.3], [47.4, "br11", 6.0],
];
const CAP: Shot[] = [
  [0, "face", 0], [2.9, "br21", 0.0], [5.9, "br12", 1.0], [7.9, "br29", 0.0], [11.5, "br27", 1.0], [13.0, "br14", 1.0], [15.0, "br17", 4.0],
  [17.1, "face", 0], [19.4, "br18", 4.0], [21.8, "br03", 1.2], [23.5, "br17", 6.0], [25.3, "br17", 5.0], [28.6, "br02", 10.5],
  [30.8, "br26", 4.6], [32.6, "br14", 6.0], [34.6, "face", 0], [37.6, "br16", 8.6], [41.0, "br24", 0.0], [42.8, "br20", 8.0], [45.0, "face", 0],
];
export const { C: SLFactura, total: SLFACT_TOTAL } = make("factura", fW as Wd[], FACT,
  ["derrota", "factura", "facil", "descansar", "exigirte", "empujar", "incomodarte", "rompiendo", "lugar", "gimnasio", "peso", "cuerpo", "sirve", "levantar", "domina", "asusta", "fondo", "agradecele", "comodidad", "cargar"], "#FF7A1A", ["derrota", "factura", "comodidad", "asusta", "cargar"]);
export const { C: SLCapitulo, total: SLCAP_TOTAL } = make("capitulo", cW as Wd[], CAP,
  ["juzgar", "capitulo", "atravesar", "tarde", "mama", "callado", "romperte", "explicarte", "pequeno", "entienden", "solo", "llamo", "suelo", "mano", "salvarte", "pie", "cualquiera", "sigue"], "#4AA8FF", ["capitulo", "salvarte", "pie", "libro", "sigue"]);

// 11 dic. · Rock Lee (no tener talento) y Ippo (los que se burlan de ti). Abre en anime con la tarjeta, como la referencia.
const LEE_CUTS = [6.567, 7.4, 8.033, 8.867, 13.067, 14.767, 16.433, 20.0, 22.367, 24.033, 25.4, 27.833, 33.367, 36.3, 38.833, 41.6, 43.0, 44.833, 46.533, 50.567, 52.433, 55.3, 60.533, 62.633];
const LEE: Shot[] = [
  [0, "lee", 300], [3.0, "face", 0], [6.4, "lee", 207], [8.86, "face", 0], [10.8, "lee", 330], [13.12, "lee", 376], [14.82, "face", 0],
  [20.1, "lee", 100], [23.96, "lee", 116], [25.32, "lee", 289], [27.58, "lee", 26], [29.52, "lee", 181], [33.32, "lee", 56], [36.3, "face", 0],
  [38.8, "lee", 286], [40.64, "lee", 306], [42.6, "lee", 341], [44.8, "lee", 396], [46.58, "lee", 546], [48.5, "lee", 581], [50.6, "lee", 586],
  [52.36, "face", 0], [55.1, "lee", 556], [57.92, "face", 0], [61.4, "lee", 526], [63.5, "lee", 576],
];
const BUR_CUTS = [4.333, 9.033, 11.933, 14.833, 16.767, 18.0, 21.767, 23.233, 25.667, 27.667, 29.4, 31.467, 33.233, 38.2, 38.5, 43.233, 45.733, 46.833, 49.333, 50.7];
const BUR: Shot[] = [
  [0, "br03", 0.0], [1.65, "br28", 6.4], [4.2, "face", 0], [6.4, "br29", 3.0], [8.88, "face", 0], [12.02, "br25", 0.0], [14.62, "br28", 0.6],
  [16.56, "face", 0], [18.96, "br23", 2.0], [21.64, "br26", 0.0], [23.04, "br03", 0.3], [25.44, "br26", 1.0], [27.5, "face", 0], [29.16, "br27", 10.0],
  [31.44, "br05", 5.0], [33.1, "br14", 6.0], [33.98, "br05", 0.0], [35.56, "br11", 4.5], [38.16, "face", 0], [40.04, "br08", 6.0], [43.0, "face", 0], [46.6, "br27", 8.0],
  [47.5, "br24", 0.0], [50.4, "br11", 1.0],
];
export const { C: SLRockLee, total: SLLEE_TOTAL } = make("rocklee", rW as Wd[], LEE,
  ["talento", "rinde", "duele", "gimnasio", "genetica", "flacos", "reconoce", "ninjutsu", "genjutsu", "ninja", "entrenar", "terminaba", "examenes", "gaara", "tocar", "ventaja", "disciplina", "final", "perdiendo", "subestimen"], "#B8FF3A", ["talento", "disciplina", "subestimen", "gaara"], LEE_CUTS);
export const { C: SLBurlas, total: SLBUR_TOTAL } = make("burlas", bW as Wd[], BUR,
  ["burlan", "creyeron", "intentar", "gimnasio", "ponerte", "rie", "cuerpo", "ippo", "escuela", "pegaban", "nada", "boxeo", "silencio", "gradas", "detienen", "pueden", "entrena", "ano", "todos"], "#FF5A2A", ["burlan", "silencio", "gradas", "entrena"], BUR_CUTS);

// 12 dic. · Pesas que nadie ve (Rock Lee) — versión súper producida
const PES_CUTS = [4.7, 8.9, 12.267, 14.1, 16.867, 19.767, 21.5, 25.0, 26.8, 28.667, 29.267, 30.9, 34.367, 36.5, 39.5, 41.933, 43.533, 45.467];
const PES: Shot[] = [
  [0, "lee", 305], [2.6, "lee", 541], [4.7, "face", 0], [8.9, "lee", 435], [12.3, "lee", 340], [14.2, "lee", 396], [16.9, "face", 0],
  [19.8, "lee", 26], [21.5, "lee", 142], [23.2, "lee", 376], [25.0, "face", 0], [26.8, "lee", 551], [28.7, "lee", 320], [30.9, "lee", 543],
  [33.3, "lee", 552.5], [34.3, "lee", 589], [36.5, "lee", 575], [38.0, "lee", 585], [39.5, "face", 0], [41.9, "lee", 578], [43.4, "lee", 290],
];
export const { C: SLPesas, total: SLPES_TOTAL } = make("pesas", pW as Wd[], PES,
  ["rendir", "llegues", "batallas", "duras", "mirando", "duermen", "cansado", "ganas", "aplaude", "sabe", "noche", "manos", "vendas", "pesas", "dificil", "quito", "suelo", "tierra", "nadie", "paso", "alcanzar"], "#5BFF3A",
  ["pesas", "tierra", "alcanzar", "llegues"], PES_CUTS, true,
  [{ s: 5.05, e: 6.9, text: "BATALLAS" }, { s: 16.95, e: 19.7, text: "NADIE" }, { s: 25.7, e: 26.75, text: "NADIE SABÍA" }, { s: 40.45, e: 41.85, text: "PESAS" }]);

// 12 dic. · Solo (Naruto) — versión súper producida, naranja
const SOL_CUTS = [6.7, 7.9, 10.367, 12.467, 13.967, 16.233, 18.833, 20.4, 24.0, 26.167, 30.067, 34.067, 37.467, 38.433, 41.0, 42.433, 42.667];
const SOL: Shot[] = [
  [0, "naruto", 49.3], [3.0, "face", 0], [8.0, "naruto", 57.2], [10.4, "face", 0], [14.0, "naruto", 26.2], [16.3, "face", 0],
  [18.9, "naruto", 5.2], [20.4, "naruto", 42.1], [22.5, "naruto", 8.1], [23.8, "naruto", 68.1], [26.1, "naruto", 21.1], [27.5, "naruto", 10.3],
  [28.6, "naruto", 81.4], [30.1, "naruto", 48.0], [31.0, "naruto", 55.1], [32.6, "naruto", 13.1], [34.0, "face", 0], [37.4, "naruto", 82.3], [40.2, "naruto", 84.0], [40.9, "naruto", 85.0],
];
export const { C: SLSolo, total: SLSOL_TOTAL } = make("solo", sW as Wd[], SOL,
  ["solo", "debil", "peligroso", "nadie", "impresionar", "cambiar", "viernes", "gimnasio", "invitarte", "escribirte", "naruto", "desprecio", "ninja", "entreno", "cayo", "levanto", "pueblo", "nombre", "soledad", "fuerza", "distracciones", "perfecto", "venir"], "#FF8A1E",
  ["peligroso", "nombre", "perfecto", "venir"], SOL_CUTS, true,
  [{ s: 3.3, e: 4.75, text: "NADIE" }, { s: 13.25, e: 13.95, text: "GIMNASIO" }, { s: 17.9, e: 18.8, text: "SOLO" }, { s: 34.4, e: 36.2, text: "SOLEDAD" }]);

// 16 dic. · Asta (nadie creyó en ti) y Vegeta (empezar de cero). Filtro SL ya aplicado en la cámara y en el anime (sin gradación extra).
const NA: Shot[] = [
  [0, "na00", 0], [1.9, "face", 0], [4.3, "na01", 0], [5.4, "astaamv16", 9.3], [6.62, "face", 0], [8.2, "na03", 0], [9.8, "na04", 0],
  [10.32, "na05", 0], [11.44, "na06", 0], [13.08, "face", 0], [16.42, "na07", 0], [17.56, "na08", 0], [18.72, "na09", 0], [19.36, "na10", 0], [20.88, "na11", 0], [22.0, "face", 0],
];
const NA_CUTS = [1.9, 6.62, 13.08, 22.0];
export const { C: SLNadie, total: SLNAD_TOTAL } = make("nadie", naW as Wd[], NA,
  ["nadie", "perfecto", "asta", "magia", "reian", "entrenar", "dias", "sangraban", "manos", "decepcionar", "mismo", "joven", "miedo", "rian", "sigue"], "#FF2A2A",
  ["perfecto", "entrenar", "miedo", "sigue"], NA_CUTS, true, [{ s: 13.5, e: 14.9, text: "NADIE" }], false);
const CE: Shot[] = [
  [0, "ce00", 0], [1.98, "face", 0], [3.26, "ce01", 0], [4.92, "ce02", 0], [5.7, "ce03", 0], [7.08, "ce04", 0], [7.84, "ce05", 0], [8.62, "ce06", 0],
  [9.56, "face", 0], [13.06, "ce07", 0], [15.5, "ce08", 0], [16.96, "face", 0], [20.58, "ce09", 0], [21.5, "ce10", 0],
];
const CE_CUTS = [1.98, 9.56, 16.96];
export const { C: SLCero, total: SLCER_TOTAL } = make("cero", ceW as Wd[], CE,
  ["cansado", "cero", "vegeta", "goku", "entrenar", "perdio", "humillaron", "superaron", "mataron", "nunca", "caida", "golpe", "experiencia", "parar", "nadie"], "#3A8BFF",
  ["cero", "experiencia", "parar", "mataron"], CE_CUTS, true, [{ s: 17.34, e: 18.84, text: "CERO" }], false);
