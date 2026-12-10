import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, Easing, getInputProps } from "remotion";
import { loadFont } from "@remotion/fonts";
import fW from "../../public/sl-anime/factura.json";
import cW from "../../public/sl-anime/capitulo.json";

loadFont({ family: "BRb", url: staticFile("fonts/bricolage-grotesque-latin-800-normal.woff2"), weight: "800" });

// SL con anime (10 dic.): tu cara a cámara + B-roll de anime a pantalla completa, un cambio por frase,
// palabras grandes al centro (1–3 a la vez) con la palabra clave en color. El audio (voz limpia + canción) viene del video base.
const FPS = 30;
type Wd = { w: string; s: number; e: number };
type Shot = [number, string, number]; // [inicio en el video final (s), clip (o "face"), segundo de inicio dentro del clip]
const nrm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

const Caps: React.FC<{ W: Wd[]; keys: Set<string>; color: string }> = ({ W, keys, color }) => {
  const f = useCurrentFrame(), t = f / FPS;
  const groups: Wd[][] = [];
  W.forEach((w) => { const g = groups[groups.length - 1]; if (!g || g.length >= 3 || /[?.,:!…]$/.test(g[g.length - 1].w) || w.s - g[g.length - 1].e > 0.25) groups.push([w]); else g.push(w); });
  const gi = groups.findIndex((x, i) => t >= x[0].s - 0.04 && t < (groups[i + 1]?.[0].s ?? 999) - 0.04);
  if (gi < 0 || t > W[W.length - 1].e + 0.5) return null;
  const g = groups[gi];
  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", top: 260 }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0 22px", width: 940, textAlign: "center" }}>
        {g.map((w, i) => {
          const on = t >= w.s - 0.04; const k = keys.has(nrm(w.w));
          const p = interpolate(t, [w.s - 0.04, w.s + 0.12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.back(1.8)) });
          return (
            <span key={i} style={{ fontFamily: "BRb", fontWeight: 800, fontSize: k ? 128 : 96, lineHeight: 1.05, textTransform: "uppercase", letterSpacing: -2,
              color: k ? color : "#FFFFFF", opacity: on ? 1 : 0, transform: `scale(${0.7 + 0.3 * p}) translateY(${(1 - p) * 20}px)`,
              WebkitTextStroke: "6px #000", paintOrder: "stroke fill", textShadow: "0 10px 30px rgba(0,0,0,0.85)" }}>{w.w.replace(/[.,]$/, "")}</span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const make = (base: string, W: Wd[], shots: Shot[], keys: string[], color: string) => {
  const total = Math.round((W[W.length - 1].e + 1.0) * FPS);
  const ks = new Set(keys.map(nrm));
  const C: React.FC = () => {
    const f = useCurrentFrame();
    return (
      <AbsoluteFill style={{ background: "#000" }}>
        <OffthreadVideo src={staticFile(`sl-anime/${base}.mp4`)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.02 + 0.04 * ((f % 120) / 120)})` }} />
        {shots.map(([at, clip, from], i) => {
          const end = shots[i + 1]?.[0] ?? total / FPS; if (clip === "face") return null;
          const d = Math.round((end - at) * FPS);
          return (
            <Sequence key={i} from={Math.round(at * FPS)} durationInFrames={d}>
              <AbsoluteFill>
                <OffthreadVideo src={staticFile(`sl-anime/${clip}.mp4`)} startFrom={Math.round(from * FPS)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transform: "scale(1.08)" }} />
                <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.55) 100%)" }} />
              </AbsoluteFill>
            </Sequence>
          );
        })}
        <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.35) 70%, rgba(0,0,0,0) 90%)" }} />
        {getInputProps().noCap ? null : <Caps W={W} keys={ks} color={color} />}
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
  [45.0, "br19", 0.3], [47.4, "br15", 6.2],
];
const CAP: Shot[] = [
  [0, "face", 0], [2.9, "br21", 0.0], [5.9, "br12", 1.0], [7.9, "br29", 0.0], [11.5, "br27", 1.0], [13.0, "br14", 1.0], [15.0, "br17", 4.0],
  [17.1, "face", 0], [19.4, "br18", 4.0], [21.8, "br03", 1.2], [23.5, "br17", 6.0], [25.3, "br17", 5.0], [28.6, "br02", 10.5],
  [30.8, "br26", 4.6], [32.6, "br14", 6.0], [34.6, "face", 0], [37.6, "br16", 8.6], [41.0, "br24", 0.0], [42.8, "br20", 8.0], [45.0, "face", 0],
];
export const { C: SLFactura, total: SLFACT_TOTAL } = make("factura", fW as Wd[], FACT,
  ["derrota", "factura", "facil", "descansar", "exigirte", "empujar", "incomodarte", "rompiendo", "lugar", "gimnasio", "peso", "cuerpo", "sirve", "tu", "levantar", "domina", "asusta", "fondo", "agradecele", "comodidad", "cargar"], "#FF2A2A");
export const { C: SLCapitulo, total: SLCAP_TOTAL } = make("capitulo", cW as Wd[], CAP,
  ["juzgar", "capitulo", "atravesar", "tarde", "mama", "callado", "romperte", "explicarte", "pequeno", "entienden", "solo", "llamo", "suelo", "mano", "salvarte", "pie", "cualquiera", "sigue"], "#5AA8FF");
