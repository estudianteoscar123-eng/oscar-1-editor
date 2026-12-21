import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, interpolate, Easing, getInputProps } from "remotion";
import { loadFont } from "@remotion/fonts";

// Preset de subtítulos SL (21 dic.) — réplica medida de las 3 referencias (ver zk/PRESET_SUBS_SL.md).
// Letra Inter 800/900 apretada; rojo #D00A0E con resplandor de 3 capas medido píxel a píxel; blanco con halo oscuro;
// serif cursiva Rowan Semibold Italic (Fontshare, gratis uso comercial; elegida por el usuario 21 dic.). Animaciones medidas cuadro a cuadro: aparición seca, crecer desde chico,
// zoom desenfocado, subida desenfocada, deslizamiento y serif que se enfoca. Cambio de bloque = corte seco.
loadFont({ family: "PI8", url: staticFile("fonts/inter-latin-800-normal.woff2"), weight: "800" });
loadFont({ family: "PI9", url: staticFile("fonts/inter-latin-900-normal.woff2"), weight: "900" });
loadFont({ family: "PPF", url: staticFile("fonts/rowan-semibold-italic.woff2"), weight: "600" });

const FPS = 30;
export type Kind = "s" | "w" | "r" | "i"; // chica blanca, grande blanca, grande roja, serif cursiva
export type Anim = "pop" | "grow" | "zoomblur" | "rise" | "slide" | "focus";
export type Item = { t: number; txt: string; k: Kind; a: Anim; x: number; y: number; size: number; anchor?: "l" | "c" | "r" };
export type Block = { s: number; e: number; items: Item[] };

// color de acento: rojo medido de la referencia por defecto; se puede cambiar con input props {acc:{c, g}}
const ACC = ((getInputProps() as { acc?: { c: string; g: string } }).acc) ?? { c: "#D00A0E", g: "220,12,18" };
const RED_GLOW = `0 0 6px rgba(${ACC.g},1), 0 0 60px rgba(${ACC.g},.35), 0 0 220px rgba(${ACC.g},.5)`;
const DARK_HALO = "0 0 42px rgba(0,0,0,.3)";
const ease = (v: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, v)), 3);

const style = (k: Kind, size: number): React.CSSProperties => {
  if (k === "r") return { fontFamily: "PI9", color: ACC.c, letterSpacing: "-0.068em", textShadow: RED_GLOW, fontSize: size };
  if (k === "i") return { fontFamily: "PPF", color: "#F4F3F6", letterSpacing: "-0.01em", textShadow: DARK_HALO, fontSize: size };
  return { fontFamily: "PI8", color: "#F4F3F6", letterSpacing: k === "w" ? "-0.062em" : "-0.058em", textShadow: DARK_HALO, fontSize: size };
};
// cada animación en cuadros a 30 fps (las referencias van a 24: 4 cuadros = 5 aquí)
const anim = (a: Anim, f: number): { tr: string; blur: number; op: number } => {
  if (a === "pop") return { tr: "", blur: 0, op: 1 };
  if (a === "grow") { const p = ease(f / 5); return { tr: `scale(${0.3 + 0.7 * p})`, blur: 0, op: 1 }; }
  if (a === "zoomblur") { const p = ease(f / 5); return { tr: `scale(${1.45 - 0.45 * p})`, blur: 16 * (1 - p), op: 0.4 + 0.6 * p }; }
  if (a === "rise") { const p = ease(f / 7); return { tr: `translateY(${150 * (1 - p)}px) scale(${1.12 - 0.12 * p})`, blur: 24 * (1 - p), op: 1 }; }
  if (a === "slide") { const p = ease(f / 4); return { tr: `translateX(${-140 * (1 - p)}px)`, blur: 9 * (1 - p), op: 0.5 + 0.5 * p }; }
  const p = ease(f / 3); return { tr: "", blur: 10 * (1 - p), op: 0.25 + 0.75 * p }; // focus
};

export const SubsPreset: React.FC<{ blocks: Block[]; t: number }> = ({ blocks, t }) => {
  const b = blocks.find((x) => t >= x.s && t < x.e);
  if (!b) return null;
  return (
    <AbsoluteFill>
      {b.items.filter((it) => t >= it.t).map((it, i) => {
        const f = (t - it.t) * FPS; const m = anim(it.a, f);
        const tx = it.anchor === "r" ? "translateX(-100%)" : it.anchor === "c" ? "translateX(-50%)" : "";
        return (
          <div key={i} style={{ position: "absolute", left: it.x, top: it.y, transform: tx, whiteSpace: "nowrap", lineHeight: 1 }}>
            <div style={{ ...style(it.k, it.size), transform: m.tr, transformOrigin: "50% 60%", filter: m.blur > 0.05 ? `blur(${m.blur}px)` : undefined, opacity: m.op }}>{it.txt}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---- Clip de prueba: 9,4 s del usuario a cámara ("Porque si alguna vez me dieran a elegir…") ----
const I = (t: number, txt: string, k: Kind, a: Anim, x: number, y: number, size: number, anchor?: "l" | "c" | "r"): Item => ({ t, txt, k, a, x, y, size, anchor });
// Posición (21 dic.): zona segura común TikTok/Reels/Shorts/Facebook = x 60–960, y 220–1500.
// En primer plano la cara ocupa ~y 430–1180; los subtítulos van en la franja entre barbilla+40 y 1500,
// máximo 2 filas, centrados sobre el eje de la cara (x ≈ 510, centro de la zona segura).
const BLOCKS: Block[] = [
  { s: 0.2, e: 2.0, items: [I(0.25, "Porque", "s", "pop", 510, 1230, 76, "c"), I(0.53, "si alguna", "s", "pop", 510, 1306, 76, "c")] },
  { s: 2.0, e: 3.1, items: [I(2.03, "vez", "s", "pop", 250, 1196, 74), I(2.33, "me dieran", "s", "pop", 382, 1196, 74), I(2.67, "a", "s", "pop", 196, 1322, 74), I(2.81, "elegir", "w", "zoomblur", 250, 1250, 180)] },
  { s: 3.1, e: 4.66, items: [I(3.13, "un lugar", "s", "pop", 170, 1196, 72), I(3.71, "dentro de un", "s", "slide", 470, 1196, 72), I(4.45, "anime", "r", "grow", 510, 1262, 200, "c")] },
  { s: 4.66, e: 6.1, items: [I(4.69, "para", "s", "slide", 200, 1196, 74), I(4.91, "empezar", "w", "zoomblur", 196, 1250, 170), I(5.21, "de", "s", "pop", 560, 1408, 74), I(5.43, "cero", "i", "focus", 650, 1352, 140)] },
  { s: 6.1, e: 7.36, items: [I(6.13, "no elegiría", "s", "pop", 510, 1196, 76, "c"), I(6.75, "un", "s", "pop", 170, 1322, 76), I(6.89, "castillo", "w", "rise", 260, 1256, 172)] },
  { s: 7.36, e: 9.4, items: [I(7.39, "ni una", "s", "pop", 150, 1196, 70), I(7.71, "academia", "w", "zoomblur", 150, 1230, 150), I(8.17, "de", "s", "pop", 300, 1414, 66), I(8.85, "héroes", "r", "grow", 610, 1368, 150, "c")] },
];
// cortes de zoom suaves y desde arriba, para que la barbilla nunca baje a la franja del texto
const ZOOMS: [number, number][] = [[0, 1.0], [2.81, 1.05], [4.45, 1.08], [6.13, 1.0], [7.71, 1.05], [8.85, 1.08]];

export const SLPresetTest: React.FC = () => {
  const f = useCurrentFrame(); const t = f / FPS;
  const z = [...ZOOMS].reverse().find(([a]) => t >= a)![1];
  const drift = interpolate(t, [0, 9.4], [0, 0.03], { easing: Easing.inOut(Easing.sin) });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ transform: `scale(${z + drift})`, transformOrigin: "50% 12%" }}>
        <OffthreadVideo src={staticFile("sltest/face.mp4")} style={{ width: 1080, height: 1920 }} />
      </AbsoluteFill>
      <SubsPreset blocks={BLOCKS} t={t} />
    </AbsoluteFill>
  );
};
export const SLPRESET_TOTAL = Math.round(9.4 * FPS);
