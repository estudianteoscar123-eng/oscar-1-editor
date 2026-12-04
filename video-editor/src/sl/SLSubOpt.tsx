import React from "react";
import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, Img, staticFile } from "remotion";

// Opciones de estilo limpio (sin neón) para elegir — capturas.
loadFont({ family: "O_IN6", url: staticFile("fonts/inter-latin-600-normal.woff2"), weight: "600" });
loadFont({ family: "O_IN7", url: staticFile("fonts/inter-latin-700-normal.woff2"), weight: "700" });
loadFont({ family: "O_IT9", url: staticFile("fonts/inter-tight-latin-900-normal.woff2"), weight: "900" });
loadFont({ family: "O_PFi", url: staticFile("fonts/playfair-display-latin-600-italic.woff2"), weight: "600", style: "italic" });
loadFont({ family: "O_DMi", url: staticFile("fonts/dm-serif-display-latin-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "O_ISi", url: staticFile("fonts/instrument-serif-latin-400-italic.woff2"), weight: "400", style: "italic" });
loadFont({ family: "O_CGi", url: staticFile("fonts/cormorant-garamond-latin-500-italic.woff2"), weight: "500", style: "italic" });

type V = { small: React.CSSProperties; big: React.CSSProperties; overlap: number };
const sh = "0 6px 24px rgba(0,0,0,0.45), 0 2px 4px rgba(0,0,0,0.35)";
const S6: React.CSSProperties = { fontFamily: "O_IN6", fontSize: 70, letterSpacing: -2, color: "#FFF", textShadow: sh };
const VARS: Record<number, V> = {
  // 1 · serif cursiva blanca limpia (DM Serif)
  1: { small: S6, big: { fontFamily: "O_DMi", fontSize: 250, color: "#FFFFFF", letterSpacing: -4, textShadow: sh }, overlap: 0.22 },
  // 2 · serif cursiva fina elegante (Instrument Serif)
  2: { small: S6, big: { fontFamily: "O_ISi", fontSize: 290, color: "#FFFFFF", letterSpacing: -5, textShadow: sh }, overlap: 0.2 },
  // 3 · sans gruesa blanca (estilo "subtítulos" del tutorial de 5 pasos)
  3: { small: { ...S6, fontFamily: "O_IN6" }, big: { fontFamily: "O_IT9", fontSize: 230, color: "#FFFFFF", letterSpacing: -11, textShadow: "0 10px 30px rgba(0,0,0,0.4)" }, overlap: 0.24 },
  // 4 · serif cursiva azul plano (sin brillo)
  4: { small: S6, big: { fontFamily: "O_DMi", fontSize: 250, color: "#7DB4FF", letterSpacing: -4, textShadow: sh }, overlap: 0.22 },
  // 5 · serif cursiva con degradado sutil blanco→azul hielo, sin brillo
  5: { small: S6, big: { fontFamily: "O_PFi", fontSize: 235, letterSpacing: -4, backgroundImage: "linear-gradient(180deg,#FFFFFF 30%,#BFD8FF 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.45))" }, overlap: 0.24 },
  // 6 · Cormorant cursiva (editorial, muy fina)
  6: { small: S6, big: { fontFamily: "O_CGi", fontSize: 300, color: "#FFFFFF", letterSpacing: -5, textShadow: sh }, overlap: 0.18 },
};
export const SLSubOpt: React.FC<{ v: number }> = ({ v }) => {
  const s = VARS[v];
  return (
    <AbsoluteFill>
      <Img src={staticFile("slx/bg_opt.jpg")} style={{ width: 1080, height: 1920 }} />
      <div style={{ position: "absolute", top: 0.46 * 1920, left: 0, right: 0, transform: "translateY(-50%)", display: "flex", justifyContent: "center" }}>
        <div style={{ display: "inline-flex", flexDirection: "column" }}>
          <div style={{ ...s.small, lineHeight: 1, whiteSpace: "nowrap", paddingLeft: "0.3em" }}>gana el que se</div>
          <div style={{ ...s.big, lineHeight: 1, whiteSpace: "nowrap", marginTop: -(s.big.fontSize as number) * s.overlap, padding: "0 0.06em" }}>levanta</div>
        </div>
      </div>
      <div style={{ position: "absolute", top: 60, left: 60, width: 120, height: 120, borderRadius: 60, background: "#E0262E", color: "#fff", fontFamily: "O_IN7", fontSize: 80, display: "flex", alignItems: "center", justifyContent: "center" }}>{v}</div>
    </AbsoluteFill>
  );
};
