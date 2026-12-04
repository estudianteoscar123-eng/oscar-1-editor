import React from "react";
import { loadFont } from "@remotion/fonts";
import { AbsoluteFill, Img, staticFile } from "remotion";

// Opciones de TIPOGRAFÍA (misma estructura chica + grande, blanco limpio, sin cajas ni neón).
const fonts: [string, string, string, string?][] = [
  ["F_MO3", "montserrat-latin-300-normal", "300"], ["F_MO9", "montserrat-latin-900-normal", "900"], ["F_MO8i", "montserrat-latin-800-italic", "800", "italic"],
  ["F_PO3", "poppins-latin-300-normal", "300"], ["F_PO8i", "poppins-latin-800-italic", "800", "italic"],
  ["F_FR7i", "fraunces-latin-700-italic", "700", "italic"], ["F_BO7i", "bodoni-moda-latin-700-italic", "700", "italic"],
  ["F_SY8", "syne-latin-800-normal", "800"], ["F_SY4", "syne-latin-400-normal", "400"],
  ["F_BR8", "bricolage-grotesque-latin-800-normal", "800"], ["F_BR3", "bricolage-grotesque-latin-300-normal", "300"],
  ["F_BE", "bebas-neue-latin-400-normal", "400"], ["F_AN", "anton-latin-400-normal", "400"], ["F_IT3", "inter-tight-latin-300-normal", "300"],
  ["F_IN7", "inter-latin-700-normal", "700"],
];
fonts.forEach(([family, file, weight, style]) => loadFont({ family, url: staticFile(`fonts/${file}.woff2`), weight, style: style ?? "normal" }));

type O = { name: string; small: [string, number, number]; big: [string, number, number]; upper?: boolean; ov: number };
// [familia, tamaño, tracking]
const OPTS: O[] = [
  { name: "1 · Montserrat Light + Montserrat Black", small: ["F_MO3", 74, -2], big: ["F_MO9", 200, -10], ov: 0.16 },
  { name: "2 · Montserrat Light + Montserrat ExtraBold Italic", small: ["F_MO3", 74, -2], big: ["F_MO8i", 200, -9], ov: 0.16 },
  { name: "3 · Poppins Light + Poppins ExtraBold Italic", small: ["F_PO3", 74, -2], big: ["F_PO8i", 205, -9], ov: 0.18 },
  { name: "4 · Montserrat Light + BEBAS NEUE", small: ["F_MO3", 74, -1], big: ["F_BE", 330, 0], upper: true, ov: 0.04 },
  { name: "5 · Inter Light + ANTON", small: ["F_IT3", 78, -2], big: ["F_AN", 270, 0], upper: true, ov: 0.03 },
  { name: "6 · Montserrat Light + Fraunces Italic", small: ["F_MO3", 74, -2], big: ["F_FR7i", 250, -8], ov: 0.18 },
  { name: "7 · Montserrat Light + Bodoni Moda Italic", small: ["F_MO3", 74, -2], big: ["F_BO7i", 250, -6], ov: 0.18 },
  { name: "8 · Syne Regular + Syne ExtraBold", small: ["F_SY4", 72, -2], big: ["F_SY8", 150, -6], ov: 0.14 },
  { name: "9 · Bricolage Light + Bricolage ExtraBold", small: ["F_BR3", 76, -2], big: ["F_BR8", 225, -11], ov: 0.16 },
];
const sh = "0 8px 28px rgba(0,0,0,0.5), 0 2px 5px rgba(0,0,0,0.35)";
export const SLFontOpt: React.FC<{ v: number }> = ({ v }) => {
  const o = OPTS[v - 1];
  const big = o.upper ? "LEVANTA" : "levanta";
  return (
    <AbsoluteFill>
      <Img src={staticFile("slx/bg_opt.jpg")} style={{ width: 1080, height: 1920 }} />
      <div style={{ position: "absolute", top: 0.46 * 1920, left: 0, right: 0, transform: "translateY(-50%)", display: "flex", justifyContent: "center" }}>
        <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", color: "#FFF", textShadow: sh, whiteSpace: "nowrap", lineHeight: 1 }}>
          <div style={{ fontFamily: o.small[0], fontSize: o.small[1], letterSpacing: o.small[2] }}>gana el que se</div>
          <div style={{ fontFamily: o.big[0], fontSize: o.big[1], letterSpacing: o.big[2], marginTop: -o.big[1] * o.ov, padding: "0 0.06em" }}>{big}</div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 640, left: 0, right: 0, textAlign: "center", fontFamily: "F_IN7", fontSize: 44, color: "#fff", background: "rgba(0,0,0,0.6)", padding: "14px 0" }}>{o.name}</div>
    </AbsoluteFill>
  );
};
