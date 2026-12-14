import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";

// Ejemplo antes/después SL (14 dic.): primer cuadro "después" — tú a cámara, cerca, con la frase espejo
// gigante DETRÁS de ti y una línea chica que abre la historia. Nada que parezca "otro edit de anime".
loadFont({ family: "BB", url: staticFile("fonts/just-another-hand-latin-400-normal.woff2"), weight: "400" });

const T0 = 3.9, BS = 3.3;
const ROUGH = "url(#rough)";

export const SLHookDemo: React.FC = () => {
  const gr = "contrast(1.16) saturate(1.04) brightness(0.92) hue-rotate(-4deg)";
  const tf = "scale(1.12)";
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}><filter id="rough"><feTurbulence baseFrequency={0.04} numOctaves={2} seed={3} /><feDisplacementMap in="SourceGraphic" scale={4} /></filter></svg>
      <OffthreadVideo src={staticFile("sl-anime/solo.mp4")} startFrom={Math.round(T0 * 30)} muted style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 38%", transform: tf, filter: gr }} />
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 35%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.6) 100%)" }} />
      <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "center", paddingTop: 215 }}>
        <div style={{ fontFamily: "BB", fontSize: 290, lineHeight: 0.85, whiteSpace: "nowrap", color: "#F1EFE2", WebkitTextStroke: "6px #F1EFE2", letterSpacing: 4, textAlign: "center", textShadow: "0 0 40px #FF3B30", filter: ROUGH }}>SE RIERON</div>
      </AbsoluteFill>
      <OffthreadVideo src={staticFile("sl-anime/solo_fg0.webm")} startFrom={Math.round((T0 - BS) * 30)} transparent muted style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 38%", transform: tf, filter: gr }} />
      <div style={{ position: "absolute", top: 70, width: "100%", textAlign: "center", fontFamily: "BB", fontSize: 86, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,0.9)", filter: ROUGH }}>
        dije en la mesa que iba a cambiar…
      </div>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)" }} />
    </AbsoluteFill>
  );
};

// Variante anime-first (14 dic.): el anime es el protagonista. Primer cuadro = la acción del dolor
// (alguien riéndose en primer plano), contada en 1 segundo por dos niveles de texto.
export const SLHookAnime: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <svg width={0} height={0} style={{ position: "absolute" }}><filter id="rough"><feTurbulence baseFrequency={0.04} numOctaves={2} seed={3} /><feDisplacementMap in="SourceGraphic" scale={4} /></filter></svg>
    <OffthreadVideo src={staticFile("sl-anime/br26.mp4")} startFrom={30} muted style={{ width: "100%", height: "100%", objectFit: "cover", transformOrigin: "50% 40%", transform: "scale(1.22) translateX(-2%)", filter: "contrast(1.14) saturate(1.3) brightness(0.95)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 62%, rgba(0,0,0,0.75) 100%)" }} />
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "flex-start", padding: "0 70px 470px" }}>
      <div style={{ fontFamily: "BB", fontSize: 96, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,0.9)", filter: ROUGH, marginBottom: -30 }}>dije que iba a cambiar…</div>
      <div style={{ fontFamily: "BB", fontSize: 330, lineHeight: 0.9, color: "#FFF4EE", WebkitTextStroke: "5px #FFF4EE", letterSpacing: 3, textShadow: "0 0 30px #FF2A2A, 0 0 70px #C80000", filter: ROUGH }}>SE RIERON</div>
    </AbsoluteFill>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.6) 100%)" }} />
  </AbsoluteFill>
);
