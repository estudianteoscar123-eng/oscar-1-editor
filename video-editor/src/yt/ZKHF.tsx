import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Img, interpolate, Easing, staticFile, useCurrentFrame } from "remotion";
import dv from "../../public/zk30/voz.json";
import { FPS } from "../kit/Kit";
import { Cap, Finish, words, rnd } from "./ZK17";

// Prueba 5 s (9 dic.): imagen de Higgsfield (Soul V2, $0,006) + animación en código según la cinema skill:
// cámara lenta que empuja con leve paralaje, brasas en dos profundidades, rayo de luz que respira, bruma, viñeta,
// subtítulos y voz del Ladrón.
const DUR = 5.3;
export const ZKHF_TOTAL = Math.round(DUR * FPS);
const W = words(dv, {}).filter((w) => w.s < DUR - 0.1);
const ease = Easing.bezier(0.33, 0, 0.2, 1);

const Embers: React.FC<{ t: number; n: number; near?: boolean }> = ({ t, n, near }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <defs><filter id="eb"><feGaussianBlur stdDeviation={near ? 3 : 0.6} /></filter></defs>
    {Array.from({ length: n }, (_, i) => {
      const sp = near ? 220 : 90, q = ((t * sp) / 1920 + rnd(i + (near ? 50 : 0))) % 1;
      const x = rnd(i + 7) * 1080 + Math.sin(t * 1.3 + i) * (near ? 40 : 15), y = 1950 - q * 2000;
      const r = near ? 5 + rnd(i + 3) * 6 : 1.5 + rnd(i + 3) * 2.5;
      return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? "#FFB060" : "#FFE6B0"} opacity={(near ? 0.55 : 0.8) * Math.sin(q * Math.PI)} filter="url(#eb)" />;
    })}
  </svg>
);

export const ZKHFTest: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  const p = interpolate(t, [0, DUR], [0, 1], { extrapolateRight: "clamp", easing: ease });
  const scale = 1.18 - 0.1 * p, ty = -60 + 90 * p, tx = 18 - 30 * p;
  const ray = 0.35 + 0.15 * Math.sin(t * 1.6);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${tx}px, ${ty}px) scale(${scale})` }}>
        <Img src={staticFile("hf/ladron1.png")} style={{ width: 1080, height: 1920, objectFit: "cover" }} />
      </AbsoluteFill>
      <Embers t={t} n={70} />
      <AbsoluteFill style={{ background: `linear-gradient(200deg, rgba(255,230,170,${ray}) 0%, rgba(255,200,120,0) 38%)`, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 70%, rgba(120,40,20,0) 40%, rgba(40,8,8,0.35) 100%)" }} />
      <Embers t={t + 3} n={14} near />
      <AbsoluteFill style={{ background: "#000", opacity: interpolate(t, [0, 0.25], [0.6, 0], { extrapolateRight: "clamp" }) }} />
      <Finish f={f} />
      <Cap t={t} W={W} keys={new Set(["robo", "paraiso", "ejecutaron"])} />
      <Audio src={staticFile("zk30/voz.wav")} volume={(fr) => interpolate(fr / FPS, [DUR - 0.25, DUR], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      <Audio src={staticFile("zk/songs/stargazing_ah.mp3")} trimBefore={60 * FPS} volume={(fr) => 0.36 * interpolate(fr / FPS, [0, 0.4, DUR - 0.4, DUR], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
    </AbsoluteFill>
  );
};
