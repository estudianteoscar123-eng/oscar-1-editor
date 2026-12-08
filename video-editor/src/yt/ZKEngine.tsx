import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { FPS } from "../kit/Kit";
import { Cap, Finish, words, io } from "./ZK17";
import { HDefs, sp } from "./ZK24";
import { AD27 } from "./ZK27";

// Motor ZK reutilizable (6 dic.): planos ≤ 2 s (se parten solos), golpe de zoom por corte, fundido 0,18 s,
// destello sutil, subtítulos arriba con palabra clave en rojo, voz + Stargazing ahogada.
export type Shot = { at: number; draw: (lt: number, t: number, f: number) => React.ReactNode; z?: [number, number]; pan?: [number, number, number?, number?] };
export const nrm = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
export const loadWords = (d: unknown) => words(d, {});
export const finderExact = (W: ReturnType<typeof words>) => (k: string, nth = 0, d = 0) => W.filter((w) => nrm(w.w) === k)[nth]?.s ?? d;

// calm = estilo referencias (8 dic.): escenarios largos, sin cortes forzados, fundido 0,6 s, sin destello ni golpe de zoom.
export const makeZK = (o: { SH: Shot[]; W: ReturnType<typeof words>; voice: string; keys: string[]; songAt: number; defs?: React.ReactNode; calm?: boolean; songVol?: number }) => {
  const END = o.W[o.W.length - 1].e;
  const base = [...o.SH].sort((a, b) => a.at - b.at);
  const SHS: Shot[] = [];
  base.forEach((s, i) => {
    SHS.push(s);
    const nx = base[i + 1]?.at ?? END + 0.8;
    const n = o.calm ? 1 : Math.ceil((nx - s.at) / 2.0);
    for (let k = 1; k < n; k++) { const z0 = s.z ?? [1, 1.08]; SHS.push({ ...s, at: s.at + ((nx - s.at) * k) / n, z: k % 2 ? [z0[1] * 1.22, z0[1] * 1.36] : [z0[1], z0[0]] }); }
  });
  const total = Math.round((END + 0.8) * FPS);
  const keys = new Set(o.keys);
  const C: React.FC = () => {
    const f = useCurrentFrame(), t = f / FPS;
    let i = 0; while (i < SHS.length - 1 && t >= SHS[i + 1].at) i++;
    const cur = SHS[i], prev = SHS[i - 1], nxt = SHS[i + 1];
    const lt = t - cur.at, dur = (nxt?.at ?? cur.at + 2) - cur.at;
    const [z0, z1] = cur.z ?? [1, 1.08];
    const punch = o.calm ? 1 : 1 + 0.06 * (1 - sp(f, cur.at, 13));
    const z = (z0 + (z1 - z0) * io(lt, 0, Math.max(0.6, dur))) * punch;
    const fade = i > 0 ? 1 - io(lt, 0, o.calm ? 0.6 : 0.18) : 0;
    const [px0, px1, py0, py1] = cur.pan ?? [0, 0, 0, 0];
    const px = px0 + (px1 - px0) * io(lt, 0, Math.max(0.6, dur)), py = (py0 ?? 0) + ((py1 ?? 0) - (py0 ?? 0)) * io(lt, 0, Math.max(0.6, dur));
    return (
      <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <HDefs /><AD27 />{o.defs}
          <g transform={`translate(${540 + px} ${960 + py}) scale(${z}) translate(-540 -960)`}>{cur.draw(lt, t, f)}</g>
          {prev && fade > 0 ? <g opacity={fade}>{prev.draw(t - prev.at, t, f)}</g> : null}
          {i > 0 && !o.calm ? <rect width={1080} height={1920} fill="#FFE8C8" opacity={(1 - io(lt, 0, 0.15)) * 0.2} /> : null}
        </svg>
        <Finish f={f} />
        <Cap t={t} W={o.W} keys={keys} />
        <Audio src={staticFile(o.voice)} />
        <Audio src={staticFile("zk/songs/stargazing_ah.mp3")} trimBefore={o.songAt * FPS} volume={(fr) => (o.songVol ?? 0.42) * io(fr / FPS, 0, 0.4) * (1 - io(fr / FPS, total / FPS - 0.6, total / FPS))} />
      </AbsoluteFill>
    );
  };
  return { C, total };
};
