import React from "react";
import d from "../../public/zk37/voz.json";
import { makeFilm, World, Cam, Person, POSE, walkPose, mix, Bust, Tally, Clouds, Sun, Stars, Dust, Beam, Embers, Fire, Sea, Grad, io, io3, rnd } from "./ZKC";

// ZK37 · ¿Dios te perdona si vuelves a caer? (10 dic.). Sin música. Planos: general / medio / primer plano.
// Hilo visual: las rayas de conteo (caídas) en la pared de piedra, que al final desaparecen.
const W = d as { w: string; s: number; e: number }[];
const GOLD = "#FFD9A0", BLUE = "#9EC8FF";
const Wall: React.FC<{ marks: number; fade?: number }> = ({ marks, fade = 0 }) => (
  <g>
    <rect x={-600} y={-400} width={2300} height={2900} fill="#141820" />
    {Array.from({ length: 12 }, (_, r) => Array.from({ length: 6 }, (_, c) => <rect key={`${r}${c}`} x={-400 + c * 300 + (r % 2) * 150} y={-200 + r * 170} width={290} height={160} rx={10} fill="#1C222C" stroke="#0A0C10" strokeWidth={6} />))}
    <g opacity={1 - fade}><Tally x={300} y={640} n={marks} s={1.3} c="#F4EEE2" /></g>
  </g>
);

const worlds: World[] = [
  // 1 · GANCHO 0–5.1 · PLANO MEDIO: un hombre cae de rodillas bajo un haz de luz; en la pared se rayan 4 marcas y en
  // "quinta vez" la quinta las tacha. PRIMER PLANO cabeza agachada.
  { at: 0, draw: (lt, t) => {
    const kneel = io3(lt, 0.0, 0.6), marks = Math.min(4, lt * 3.2) + io(lt, 3.6, 4.0);
    return (<g>
      <Cam t={lt} k={[[0, 540, 1150, 1.25], [2.5, 540, 1050, 1.0], [3.7, 520, 900, 1.15], [5.1, 520, 1080, 1.6]]}>
        <Wall marks={marks} />
        <Beam x={540} w={330} o={0.9} />
        <path d="M-600 1500 L 1700 1500 L 1700 2500 L -600 2500 Z" fill="#07090C" />
        <ellipse cx={540} cy={1505} rx={300} ry={40} fill="#FFE8B0" opacity={0.25} filter="url(#cb16)" />
        <Person x={540} y={1500} s={1.3} p={mix(POSE.stand, { ...POSE.kneel, hd: 40 }, kneel)} rim={GOLD} side={1} />
        {Array.from({ length: 18 }, (_, i) => { const k = io3(lt, 0.45, 1.3); return k > 0 && k < 1 ? <circle key={i} cx={540 + (rnd(i) - 0.5) * 400 * k} cy={1500 - Math.sin(k * Math.PI) * 60 * rnd(i + 1)} r={3 + rnd(i + 2) * 4} fill="#C8B8A0" opacity={1 - k} /> : null; })}
        <Dust t={t} n={40} c={GOLD} cx={540} cy={1000} r={400} />
      </Cam></g>);
  } },
  // 2 · 5.1–19 · GENERAL orilla de Galilea al atardecer: Pedro y Jesús caminan; PLANO MEDIO Pedro pregunta;
  // 7 marcas de luz en el aire ("hasta siete"); bajan a 3 ("los rabinos… tres").
  { at: 5.1, draw: (lt, t) => {
    const T = lt + 5.1, mid = T > 9.0, seven = io(T, 12.1, 12.6), three = io(T, 17.6, 18.3);
    const n = seven * 7 - three * 4;
    return (<g><defs><Grad id="p2" stops={[[0, "#0E1426"], [50, "#4A3A50"], [75, "#E0905A"], [100, "#1A1010"]]} /></defs><rect width={1080} height={1920} fill="url(#p2)" />
      <Cam t={T} k={mid ? [[9.0, 420, 1150, 1.6], [12.0, 460, 1100, 1.5], [15.9, 560, 1050, 1.3], [19, 560, 1080, 1.4]] : [[5.1, 540, 1150, 0.9], [9.0, 500, 1150, 1.15]]}>
        <Clouds t={t} warm o={0.35} /><Sun x={760} y={1150} r={120} />
        <Sea y={1230} t={t} c1="#6A5060" c2="#1A1218" rough={0.5} line="#FFC890" />
        <path d="M-600 1330 Q 540 1300 1700 1340 L 1700 2500 L -600 2500 Z" fill="#140C08" />
        <Person x={mid ? 380 : 300 + (T - 5.1) * 25} y={1340} s={0.95} p={mid ? mix(POSE.stand, POSE.point, io(T, 9.7, 10.2)) : walkPose(T * 4)} rim={GOLD} side={1} hood={false} />
        <Person x={mid ? 640 : 520 + (T - 5.1) * 25} y={1340} s={1.0} p={mid ? POSE.stand : walkPose(T * 4 + 1)} flip={mid} rim="#FFF0C8" side={-1} />
        {n > 0 && <Tally x={260} y={760} n={n} s={0.9} c="#FFE7A8" />}
      </Cam></g>);
  } },
  // 3 · 19–29 · PRIMER PLANO Jesús de perfil con luz cálida en "no siete"; "setenta veces siete": las marcas se
  // multiplican hasta llenar el cielo (490) y en "deja de contar" se vuelven estrellas.
  { at: 19, draw: (lt, t) => {
    const T = lt + 19, sky = T > 21.6, many = io(T, 21.8, 23.4), stars = io(T, 27.6, 28.8);
    return (<g><defs><Grad id="p3" stops={[[0, "#05070E"], [60, "#14182A"], [100, "#2A1A14"]]} /></defs><rect width={1080} height={1920} fill="url(#p3)" />
      {!sky ? <Cam t={T} k={[[19, 560, 1080, 1.0], [21.6, 560, 1060, 1.1]]}>
        <circle cx={900} cy={700} r={600} fill="url(#cLight)" opacity={0.55} />
        <Bust x={460} y={1180} s={1.5} rim="#FFF0C8" side={1} beard hair glow="#FFE2A0" />
      </Cam> : <Cam t={T} k={[[21.6, 540, 1000, 1.4], [25, 540, 960, 0.9], [29, 540, 960, 0.85]]}>
        <Stars t={t} n={Math.round(stars * 160)} h={1900} />
        {Array.from({ length: 98 }, (_, i) => { const a = io(many, i / 98 * 0.8, i / 98 * 0.8 + 0.2); const x = (i % 7) * 160 - 20, y = Math.floor(i / 7) * 140 + 40; return a > 0 ? <g key={i} opacity={a * (1 - stars)}><Tally x={x} y={y} n={5} s={0.45} c="#FFE7A8" glow={false} /></g> : null; })}
        <path d="M-600 1700 L 1700 1700 L 1700 2500 L -600 2500 Z" fill="#05060A" />
      </Cam>}
    </g>);
  } },
  // 4 · 29–41.5 · GENERAL patio de noche con fogata y guardias; PLANO MEDIO Pedro junto al fuego; tres destellos rojos
  // ("tres veces"); el gallo en el muro al amanecer; PRIMER PLANO Pedro llora (lágrima).
  { at: 29, draw: (lt, t) => {
    const T = lt + 29, cry = T > 38.9, deny = [33.06, 34.36, 35.5].map((a) => (T > a && T < a + 0.4 ? 1 - (T - a) / 0.4 : 0)).reduce((a, b) => a + b, 0), dawn = io(T, 37.6, 38.6);
    return (<g><defs><Grad id="p4" stops={[[0, "#03040A"], [70, "#101422"], [100, "#1A0C08"]]} /></defs><rect width={1080} height={1920} fill="url(#p4)" />
      {!cry ? <Cam t={T} k={[[29, 540, 1150, 0.95], [32.0, 520, 1200, 1.2], [36.2, 540, 1220, 1.45], [38.9, 760, 900, 1.3]]}>
        <rect x={-600} y={-400} width={2300} height={2900} fill="#4A3A50" opacity={dawn * 0.5} />
        <path d="M-600 900 L 1700 900 L 1700 1400 L -600 1400 Z" fill="#0C0A10" />
        <path d="M-600 900 L 1700 900" stroke="#3A3040" strokeWidth={4} />
        <g opacity={io(T, 37.9, 38.3)}><path d="M800 900 q -20 -40 10 -70 q 30 -20 50 0 l 30 -20 l -10 30 q 20 30 -10 60 z" fill="#05050A" /><path d="M830 820 l 10 -20 l 10 18" stroke="#C83A2A" strokeWidth={6} /></g>
        <path d="M-600 1400 L 1700 1400 L 1700 2500 L -600 2500 Z" fill="#06070A" />
        <Fire x={540} y={1400} s={0.9} t={t} />
        {[140, 900, 1020].map((x, i) => <Person key={i} x={x} y={1400} s={0.85} p={POSE.stand} flip={i > 0} rim="#FF9A5A" side={i > 0 ? -1 : 1} hood={false} />)}
        <Person x={380} y={1400} s={0.9} p={mix(POSE.stand, POSE.back, io(T, 33, 33.4))} rim="#FFB070" side={1} hood={false} />
        <rect x={-600} y={-400} width={2300} height={2900} fill="#D02010" opacity={deny * 0.18} />
      </Cam> : <Cam t={T} k={[[38.9, 560, 1100, 1.0], [41.5, 560, 1100, 1.1]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#0A0C16" />
        <circle cx={260} cy={900} r={500} fill="url(#cFire)" opacity={0.4} />
        <Bust x={600} y={1200} s={1.5} rim="#FFB070" side={-1} flip tilt={18} beard tear={io(T, 39.5, 40.8)} />
      </Cam>}
    </g>);
  } },
  // 5 · 41.5–51.6 · GENERAL orilla del lago al alba: brasas, barca, Jesús de pie; PLANO MEDIO frente a frente; tres pulsos
  // de luz ("tres veces"); las tres marcas rojas de la negación se vuelven doradas ("una por cada caída").
  { at: 41.5, draw: (lt, t) => {
    const T = lt + 41.5, gold = io(T, 49.3, 50.5);
    const pulse = [45.7, 47.2, 48.2].map((a) => (T > a && T < a + 0.6 ? Math.sin(((T - a) / 0.6) * Math.PI) : 0)).reduce((a, b) => a + b, 0);
    return (<g><defs><Grad id="p5" stops={[[0, "#1A2440"], [50, "#6A6A80"], [80, "#F0B070"], [100, "#2A1A10"]]} /></defs><rect width={1080} height={1920} fill="url(#p5)" />
      <Cam t={T} k={[[41.5, 540, 1100, 0.9], [44.3, 540, 1150, 1.0], [46.0, 520, 1200, 1.45], [49.3, 540, 1050, 1.2], [51.6, 540, 1000, 1.1]]}>
        <Clouds t={t} warm o={0.3} /><Sun x={540} y={1180} r={140} />
        <Sea y={1240} t={t} c1="#8A7080" c2="#2A2028" rough={0.4} line="#FFE0B0" />
        <path d="M820 1230 L 1040 1230 L 1010 1270 L 850 1270 Z" fill="#100A08" />
        <path d="M-600 1340 Q 540 1310 1700 1350 L 1700 2500 L -600 2500 Z" fill="#1A120C" />
        <Fire x={540} y={1340} s={0.45} t={t} />
        <Person x={360} y={1345} s={1.0} p={{ ...POSE.stand, hd: 20 }} rim={GOLD} side={1} hood={false} />
        <Person x={720} y={1345} s={1.05} p={POSE.stand} flip rim="#FFF4D8" side={-1} />
        <circle cx={720} cy={1100} r={300} fill="url(#cLight)" opacity={pulse * 0.6} />
        <g opacity={io(T, 48.8, 49.3)}>{[0, 1, 2].map((i) => <path key={i} d={`M${420 + i * 40} 760 L ${424 + i * 40} 860`} stroke={gold > 0.5 ? "#FFE7A8" : "#E04030"} strokeWidth={10} strokeLinecap="round" />)}</g>
      </Cam></g>);
  } },
  // 6 · 51.6–58.8 · PLANO MEDIO sala cálida: un papá enseña a caminar a su hijo; el niño se cae y se levanta.
  { at: 51.6, draw: (lt, t) => {
    const T = lt + 51.6, fall = io(T, 55.3, 55.7) * (1 - io(T, 57.3, 57.9));
    return (<g><rect width={1080} height={1920} fill="#1A0E08" />
      <Cam t={T} k={[[51.6, 540, 1150, 1.1], [55.0, 480, 1250, 1.5], [58.8, 500, 1200, 1.35]]}>
        <rect x={680} y={600} width={300} height={420} fill="#3A2210" /><rect x={700} y={620} width={260} height={380} fill="#FFB060" opacity={0.5} />
        <circle cx={300} cy={800} r={500} fill="url(#cFire)" opacity={0.35} />
        <path d="M-600 1420 L 1700 1420 L 1700 2500 L -600 2500 Z" fill="#120A06" />
        <Person x={720} y={1420} s={1.0} p={{ ...POSE.kneel, ra: [-70, -80], la: [-60, -70], hd: 15 }} flip rim={GOLD} side={-1} hood={false} />
        <Person x={420 + io(T, 52.3, 55.2) * 80} y={1420} s={0.5} p={fall > 0.5 ? POSE.sit : walkPose(T * 6)} rim={GOLD} side={1} hood={false} rot={fall * 0} />
      </Cam></g>);
  } },
  // 7 · 58.8–67.9 · GENERAL jardín oscuro: alguien se esconde detrás de un árbol; PRIMER PLANO su rostro asoma de la
  // sombra; en "vergüenza" se da vuelta.
  { at: 58.8, draw: (lt, t) => {
    const T = lt + 58.8, close = T > 63.0, away = io(T, 66.2, 66.8);
    return (<g><defs><Grad id="p7" stops={[[0, "#02050A"], [70, "#0A1A16"], [100, "#030605"]]} /></defs><rect width={1080} height={1920} fill="url(#p7)" />
      {!close ? <Cam t={T} k={[[58.8, 540, 1150, 0.95], [63.0, 620, 1150, 1.3]]}>
        <Stars t={t} n={40} />
        {Array.from({ length: 9 }, (_, i) => <g key={i}><rect x={-100 + i * 150} y={900} width={36} height={520} fill="#050A08" /><circle cx={-82 + i * 150} cy={880} r={130 + rnd(i) * 40} fill="#07120E" /></g>)}
        <rect x={600} y={820} width={110} height={600} fill="#040806" /><circle cx={655} cy={800} r={230} fill="#06100C" />
        <path d="M-600 1420 L 1700 1420 L 1700 2500 L -600 2500 Z" fill="#030605" />
        <Person x={740} y={1420} s={0.95} p={{ ...POSE.stand, hd: 20, tr: 8 }} flip rim="#7FA8C8" side={-1} hood={false} op={0.9} />
        <Beam x={200} w={200} o={0.25} />
      </Cam> : <Cam t={T} k={[[63.0, 560, 1100, 1.0], [67.9, 560, 1100, 1.1]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#030605" />
        <rect x={-400} y={-400} width={820} height={2900} fill="#040806" />
        <Bust x={560} y={1200} s={1.5} rim="#7FA8C8" side={1} flip={away > 0.5} tilt={away > 0.5 ? -10 : 8} eye={1 - away} />
      </Cam>}
    </g>);
  } },
  // 8 · 67.9–fin · GENERAL amanecer que sube rápido dos veces ("cada mañana"); la pared de marcas del inicio se borra;
  // PLANO MEDIO el hombre se levanta y camina hacia la luz; empalma con el haz del inicio.
  { at: 67.9, draw: (lt, t) => {
    const T = lt + 67.9, wall = T > 72.9, sun1 = io(T, 68.9, 70.8), sun2 = io(T, 71.6, 72.6), erase = io(T, 74.4, 75.4), rise = io(T, 75.5, 76.6);
    return (<g>
      {!wall ? (<g><defs><Grad id="p8" stops={[[0, "#14203A"], [50, "#5A5A78"], [80, "#F4B060"], [100, "#2A1808"]]} /></defs><rect width={1080} height={1920} fill="url(#p8)" />
        <Cam t={T} k={[[67.9, 540, 1150, 1.0], [72.9, 540, 1100, 0.95]]}>
          <Clouds t={t} warm o={0.3} />
          <Sun x={540} y={1400 - (T < 71.4 ? sun1 : sun2) * 450} r={150} />
          <path d="M-600 1420 Q 540 1360 1700 1420 L 1700 2500 L -600 2500 Z" fill="#120A06" />
          <Dust t={t} n={40} c={GOLD} cx={540} cy={1000} r={600} />
        </Cam></g>)
        : <Cam t={T} k={[[72.9, 540, 1050, 1.0], [75.4, 540, 1100, 1.05], [78.1, 540, 1150, 1.25]]}>
          <Wall marks={5} fade={erase} />
          <Beam x={540} w={360} o={0.9} />
          <path d="M-600 1500 L 1700 1500 L 1700 2500 L -600 2500 Z" fill="#07090C" />
          <Person x={540} y={1500} s={1.3} p={rise > 0 ? mix({ ...POSE.kneel, hd: 40 }, POSE.armsUp, rise) : { ...POSE.kneel, hd: 40 }} rim={GOLD} side={1} />
          <Embers t={t} n={20} c={GOLD} y0={1600} />
        </Cam>}
    </g>);
  } },
];

export const { C: ZKPerdon, total: ZK37_TOTAL } = makeFilm({
  worlds, W, voice: "zk37/voz.mp3", songVol: 0,
  keys: ["dios", "perdonando", "caer", "pecado", "quinta", "pedro", "jesus", "siete", "tres", "setenta", "contar", "nego", "gallo", "amargamente", "amas", "caida", "levanta", "cae", "peligroso", "adan", "esconderse", "verguenza", "misericordias", "manana", "caidas", "vuelves"],
});
