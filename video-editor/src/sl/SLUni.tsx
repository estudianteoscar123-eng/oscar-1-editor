import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/fonts";
import ciclope from "./uni_ciclope.json";
import allmight from "./uni_allmight.json";
import asta from "./uni_asta.json";
import guts from "./uni_guts.json";

// SL "universo" (23 dic.): preset aprobado + palabra gigante DETRAS del personaje + transicion propia de cada heroe
// (rayo rojo para Ciclope, rafaga dorada para All Might). El fondo ya llega montado y con el filtro (tools/sluni/base.py).
const lf = delayRender("letras");
Promise.all([
  loadFont({ family: "PI8", url: staticFile("fonts/inter-latin-800-normal.woff2"), weight: "800" }),
  loadFont({ family: "PI9", url: staticFile("fonts/inter-latin-900-normal.woff2"), weight: "900" }),
  loadFont({ family: "PPF", url: staticFile("fonts/rowan-semibold-italic.woff2"), weight: "600" }),
]).then(() => continueRender(lf));
const FPS = 30;
type It = { t: number; txt: string; k: string; a: string; x: number; y: number; size: any; anchor?: string };
const D: Record<string, any> = { ciclope, allmight, asta, guts };
const AC: Record<string, { c: string; g: string }> = { ciclope: { c: "#E0101A", g: "232,16,26" }, allmight: { c: "#FFC21C", g: "255,176,20" }, asta: { c: "#F0142A", g: "245,18,44" }, guts: { c: "#FF4A16", g: "255,84,20" } };
const RAYO: Record<string, number[]> = { ciclope: [4.07, 6.78, 10.7, 23.65, 35.7, 44.2, 51.5, 56.35], allmight: [2.88, 5.63, 16.3, 18.4, 26.95, 38.7, 44.7, 58.75], asta: [8.72, 13.12, 21.8, 28.3, 36.6, 39.2, 51.98], guts: [7.45, 15.1, 21.95, 30.1, 40.5, 47.6, 55.7] };
// golpes de camara en el corte (empujon + destello de 4 cuadros): el arranque va a golpes para que nadie se vaya
const GOLPE: Record<string, number[]> = { asta: [0, 1.27, 2.3, 3.3, 8.72, 13.12, 21.8, 25.05, 28.3, 29.45, 30.56, 36.6, 39.2, 41.45, 51.98], guts: [0, 1.15, 2.05, 3.2, 4.25, 7.45, 16.6, 19.5, 29.1, 30.1, 40.5, 47.6, 55.7] };
const cl = (v: number) => Math.min(1, Math.max(0, v)); const ease = (v: number) => 1 - Math.pow(1 - cl(v), 3);
const an = (a: string, f: number) => {
  if (a === "grow") { const p = ease(f / 5); return { tr: `scale(${0.3 + 0.7 * p})`, b: 0, o: 1 }; }
  if (a === "zoomblur") { const p = ease(f / 5); return { tr: `scale(${1.45 - 0.45 * p})`, b: 16 * (1 - p), o: 0.4 + 0.6 * p }; }
  if (a === "rise") { const p = ease(f / 7); return { tr: `translateY(${150 * (1 - p)}px) scale(${1.12 - 0.12 * p})`, b: 24 * (1 - p), o: 1 }; }
  if (a === "slide") { const p = ease(f / 4); return { tr: `translateX(${-140 * (1 - p)}px)`, b: 9 * (1 - p), o: 0.5 + 0.5 * p }; }
  if (a === "focus") { const p = ease(f / 3); return { tr: "", b: 10 * (1 - p), o: 0.25 + 0.75 * p }; }
  return { tr: "", b: 0, o: 1 };
};
const Gig: React.FC<{ txt: string; f: number; c: string; g: string; y: number; z: number[]; blanco?: boolean }> = ({ txt, f, c, g, y, z, blanco }) => {
  const p = ease(f / 7); const L = txt.split(" ");
  return <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", transform: `scale(${1.3 - 0.3 * p + f * 0.0006})`, opacity: cl(f / 3), filter: p < 0.98 ? `blur(${18 * (1 - p)}px)` : undefined }}>
    {L.map((w, i) => <div key={i} style={{ fontFamily: "PI9", fontSize: z[i], lineHeight: 0.84, letterSpacing: "-0.06em", whiteSpace: "nowrap", color: blanco ? "#F4F3F6" : c, textShadow: blanco ? `0 0 60px rgba(0,0,0,.35)` : `0 0 8px rgba(${g},.9), 0 0 70px rgba(${g},.45), 0 0 220px rgba(${g},.5)` }}>{w}</div>)}
  </div>;
};
export const SLUni: React.FC<{ v: string; fijo?: boolean }> = ({ v, fijo }) => {
  const f0 = useCurrentFrame(); const t = f0 / FPS; const d = D[v]; const { c, g } = AC[v];
  const id = String(f0).padStart(5, "0"); const src = (k: string) => staticFile(`uni/${v}/${k}${id}.png`);
  const b = d.blocks.find((x: any) => t >= x.s && t < x.e); const [ta, tb, tt, tz] = d.title;
  const gi = b?.items.find((i: It) => i.k === "g" && t >= i.t); const tit = t >= ta && t < tb;
  let si = 0; d.cuts.forEach((q: any, i: number) => { if (t >= q[0] - 0.001) si = i; }); const yo = d.cuts[si][1] === "yo";
  const golpe = b?.items.filter((i: It) => i.k === "r" && t >= i.t && t < i.t + 0.3)[0]; const s = golpe ? 1 - (t - golpe.t) / 0.3 : 0;
  const gc = (GOLPE[v] || []).filter((x) => t >= x - 0.001 && t < x + 0.3)[0]; const gp = gc === undefined ? 0 : Math.pow(1 - (t - gc) / 0.3, 2);
  const sh = `translate(${Math.sin(f0 * 2.9) * 10 * s}px, ${Math.cos(f0 * 3.7) * 8 * s}px) scale(${1 + 0.02 * s + 0.13 * gp}) rotate(${gp * (gc! * 10 % 2 > 1 ? 1 : -1) * 1.1}deg)`;
  const cut = RAYO[v].find((q) => Math.abs(t - q) < 0.2); const q = cut === undefined ? 0 : (t - cut + 0.2) / 0.4; const w = Math.sin(Math.PI * q);
  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: sh }}>
        {fijo ? <Img src={src("f")} style={{ width: 1080, height: 1920 }} /> : <OffthreadVideo src={staticFile(`uni/${v}/base.mp4`)} style={{ width: 1080, height: 1920 }} />}
        {(tit || gi) && <>
          {tit && <Gig txt={tt} f={(t - ta) * FPS} c={c} g={g} z={tz} y={tt.includes(" ") ? 110 : v === "asta" ? 150 : v === "guts" ? 130 : 225} />}
          {gi && <Gig txt={gi.txt} f={(t - gi.t) * FPS} c={c} g={g} z={gi.size as any} y={v === "allmight" ? 50 : 200} />}
          <Img src={src("m")} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }} />
        </>}
      </AbsoluteFill>
      {!yo && <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,0,0,.08) 0%, rgba(0,0,0,0) 20%, rgba(0,0,0,0) 50%, rgba(0,0,0,.36) 72%, rgba(0,0,0,.42) 100%)" }} />}
      {b && b.items.filter((i: It) => i.k !== "g" && t >= i.t).map((i: It, n: number) => {
        const m = an(i.a, (t - i.t) * FPS); const R = i.k === "r", I = i.k === "i";
        return <div key={n} style={{ position: "absolute", left: i.x, top: i.y, whiteSpace: "nowrap", lineHeight: 1 }}>
          <div style={{ fontFamily: R ? "PI9" : I ? "PPF" : "PI8", fontSize: i.size, color: R ? c : "#F4F3F6", letterSpacing: R ? "-0.068em" : I ? "-0.01em" : i.k === "w" ? "-0.062em" : "-0.058em",
            textShadow: R ? `${v === "guts" ? "0 2px 5px rgba(20,4,0,.95), 0 0 26px rgba(20,4,0,.85), " : ""}0 0 6px rgba(${g},1), 0 0 60px rgba(${g},.35), 0 0 220px rgba(${g},.5), 0 4px 30px rgba(0,0,0,.45)` : "0 0 42px rgba(0,0,0,.42), 0 2px 14px rgba(0,0,0,.35)",
            transform: m.tr, transformOrigin: "50% 60%", filter: m.b > 0.05 ? `blur(${m.b}px)` : undefined, opacity: m.o }}>{i.txt}</div></div>;
      })}
      {cut !== undefined && v === "ciclope" && <AbsoluteFill style={{ mixBlendMode: "screen" }}>
        <div style={{ position: "absolute", left: -1700 + 1900 * ease(q * 1.3), width: 2600, top: 760 - 330 * w, height: 60 + 660 * w, transform: "rotate(-9deg)", filter: `blur(${16 + 22 * w}px)`, opacity: w,
          background: "linear-gradient(180deg, rgba(255,0,20,0), rgba(255,10,30,.95) 26%, #fff 46%, #fff 54%, rgba(255,10,30,.95) 74%, rgba(255,0,20,0))" }} />
        <AbsoluteFill style={{ background: "rgba(255,0,24,.5)", opacity: w }} /></AbsoluteFill>}
      {cut !== undefined && v === "allmight" && <AbsoluteFill style={{ mixBlendMode: "screen", opacity: w }}>
        <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 42%, #fff 0%, rgba(255,214,90,.9) 14%, rgba(255,150,10,.45) 42%, rgba(255,120,0,.12) 75%)" }} />
        <svg width={1080} height={1920}>{Array.from({ length: 46 }, (_, k) => { const a = k * 2.399 + cut, r = 260 + ((k * 97) % 300) * (1 - 0.6 * q), h = 0.012 + ((k * 31) % 10) * 0.0016;
          const P = (z: number, e: number) => `${540 + Math.cos(a + e) * z},${806 + Math.sin(a + e) * z}`; return <polygon key={k} points={`${P(r, 0)} ${P(1700, -h)} ${P(1700, h)}`} fill={k % 3 ? "#FFD86A" : "#fff"} opacity={0.85} />; })}</svg></AbsoluteFill>}
      {gp > 0.02 && gc! > 0 && <AbsoluteFill style={{ background: "#fff", opacity: 0.3 * gp * gp, mixBlendMode: "screen" }} />}
      {cut !== undefined && v === "guts" && (() => {
        // papel de manga que se quema: mancha negra irregular que se come la toma, borde de brasa, y se abre en la siguiente
        const a = Math.pow(w, 1.25) * 1.2 - 0.42, sd = Math.round(cut * 10) % 97, M = (k: number, o: number, c: number[]) => `0 0 0 0 ${c[0]} 0 0 0 0 ${c[1]} 0 0 0 0 ${c[2]} ${k} 0 0 0 ${o}`;
        const Capa = (id: string, k: number, d: number, c: number[], blur = 0) => <><filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.0042 0.0036" numOctaves={6} seed={sd} /><feColorMatrix type="matrix" values={M(k, -k * (0.72 - 0.5 * a) + d, c)} />{blur ? <feGaussianBlur stdDeviation={blur} /> : null}</filter><rect width={1080} height={1920} filter={`url(#${id})`} /></>;
        return <><AbsoluteFill style={{ mixBlendMode: "screen" }}><svg width={1080} height={1920}>{Capa("q1", 9, 1.5, [1, 0.24, 0.02], 16)}{Capa("q2", 16, 1.35, [1, 0.56, 0.12])}</svg></AbsoluteFill><svg width={1080} height={1920} style={{ position: "absolute" }}>{Capa("q3", 30, 0.5, [0.02, 0.012, 0.01])}
          {Array.from({ length: 34 }, (_, n) => { const u = ((n * 61) % 100) / 100, z = ((n * 37) % 100) / 100; return <circle key={n} cx={1080 * u + Math.sin(f0 * 0.5 + n) * 26} cy={1700 * z + 300 - 620 * q * (0.4 + u)} r={2 + 5 * z} fill={n % 3 ? "#FF8A2A" : "#FFE0A0"} opacity={w * (0.5 + 0.5 * u)} />; })}</svg></>; })()}
      {cut !== undefined && v === "asta" && (() => {
        // tajo de la espada negra: linea de luz que cruza, hoja negra con filo rojo que se abre y tapa el corte, y se cierra
        const k = Math.round(cut * 10) % 2 ? 1 : -1, d = ease(q * 2.6), z = q < 0.5 ? ease(q * 2) : 1 - Math.pow((q - 0.5) * 2, 1.6), h = 560 * z, x1 = -1500 + 3000 * d, x0 = -1500 + 3000 * Math.pow(cl((q - 0.45) / 0.55), 2.2), m = (x0 + x1) / 2;
        const arc = (a: number, b: number) => `M ${x0},0 Q ${m + 120},${-h * a} ${x1},0 Q ${m - 60},${h * b} ${x0},0 Z`;
        return <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, filter: "drop-shadow(0 0 22px rgba(245,18,44,.9))" }}>
          <defs><linearGradient id="hoja" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a0409" /><stop offset=".35" stopColor="#080204" /><stop offset="1" stopColor="#000" /></linearGradient><filter id="mov"><feGaussianBlur stdDeviation="14 2" /></filter></defs>
          <g transform={`translate(540 880) rotate(${k * 62})`}>
            <path d={arc(1.1, 0.1)} fill="#FF1E37" opacity={0.95} filter="url(#mov)" />
            <path d={arc(0.98, -0.12)} fill="url(#hoja)" />
            <path d={`M ${x0},0 Q ${m + 120},${-h * 1.03} ${x1},0 Q ${m + 120},${-h * 0.965} ${x0},0 Z`} fill="#fff" opacity={0.9} />
            {Array.from({ length: 26 }, (_, n) => { const u = ((n * 61) % 100) / 100, x = -1000 + n * 80, y = (n % 3 ? -1 : 1) * (h * (0.3 + 0.5 * u) + 420 * q * u); return <rect key={n} x={x + 200 * q} y={y} width={50 + 90 * u} height={2 + 3 * u} fill={n % 4 ? "#FF4257" : "#fff"} opacity={w * (0.4 + 0.6 * u)} />; })}
          </g></svg>; })()}
      <AbsoluteFill style={{ boxShadow: "inset 0 0 240px rgba(0,0,0,.42)" }} />
    </AbsoluteFill>
  );
};
