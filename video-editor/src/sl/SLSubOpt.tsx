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

loadFont({ family: "O_IT3", url: staticFile("fonts/inter-tight-latin-300-normal.woff2"), weight: "300" });
loadFont({ family: "O_IT8", url: staticFile("fonts/inter-tight-latin-800-normal.woff2"), weight: "800" });
type V = { small: React.CSSProperties; big: React.CSSProperties; overlap: number; bloom?: boolean };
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
  // 7 · método real de los tutoriales: fina vs gruesa, minúsculas, tracking apretado, brillo blanco suave (HDR)
  7: { small: { fontFamily: "O_IT3", fontSize: 76, letterSpacing: -3, color: "#FFF" }, big: { fontFamily: "O_IT8", fontSize: 250, color: "#FFFFFF", letterSpacing: -15 }, overlap: 0.26, bloom: true },
  // 8 · igual pero la grande en serif cursiva (estructura del video azul, sin neón)
  8: { small: { fontFamily: "O_IT3", fontSize: 76, letterSpacing: -3, color: "#FFF" }, big: { fontFamily: "O_DMi", fontSize: 260, color: "#FFFFFF", letterSpacing: -6 }, overlap: 0.24, bloom: true },
  6: { small: S6, big: { fontFamily: "O_CGi", fontSize: 300, color: "#FFFFFF", letterSpacing: -5, textShadow: sh }, overlap: 0.18 },
};
export const SLSubOpt: React.FC<{ v: number }> = ({ v }) => {
  const s = VARS[v];
  return (
    <AbsoluteFill>
      <Img src={staticFile("slx/bg_opt.jpg")} style={{ width: 1080, height: 1920 }} />
      <div style={{ position: "absolute", top: 0.46 * 1920, left: 0, right: 0, transform: "translateY(-50%)", display: "flex", justifyContent: "center" }}>
        <div style={{ display: "inline-flex", flexDirection: "column" }}>
          {(["gana el que se", "levanta"] as const).map((txt, i) => {
            const st = i === 0 ? s.small : s.big;
            const base: React.CSSProperties = { ...st, lineHeight: 1, whiteSpace: "nowrap", padding: i === 0 ? "0 0 0 0.3em" : "0 0.06em", marginTop: i === 1 ? -(s.big.fontSize as number) * s.overlap : 0, position: "relative" };
            if (!s.bloom) return <div key={i} style={base}>{txt}</div>;
            return (
              <div key={i} style={base}>
                <span style={{ position: "absolute", inset: 0, padding: base.padding, color: "#FFFFFF", filter: `blur(${i ? 26 : 14}px)`, opacity: 0.55 }}>{txt}</span>
                <span style={{ position: "absolute", inset: 0, padding: base.padding, color: "rgba(0,0,0,0.5)", filter: "blur(18px)", transform: "translateY(10px)" }}>{txt}</span>
                <span style={{ position: "relative", textShadow: "0 0 6px rgba(255,255,255,0.45)" }}>{txt}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ position: "absolute", top: 60, left: 60, width: 120, height: 120, borderRadius: 60, background: "#E0262E", color: "#fff", fontFamily: "O_IN7", fontSize: 80, display: "flex", alignItems: "center", justifyContent: "center" }}>{v}</div>
    </AbsoluteFill>
  );
};
