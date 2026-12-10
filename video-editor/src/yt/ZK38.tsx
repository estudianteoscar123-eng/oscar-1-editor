import React from "react";
import d from "../../public/zk38/voz.json";
import { makeFilm, World, Cam, Person, POSE, mix, walkPose, Bust, Clouds, Sun, Moon, Stars, Dust, Beam, Embers, Rain, Sea, io, io3, rnd, flashAt, Lightning } from "./ZKC";
import { Hand, Foot, Warrior, Shock, Ruler, Sky } from "./ZKC2";

// ZK38 · Los gigantes (11 dic.). Sin música. Paleta: bronce de atardecer + sombras verde azulado; oro solo para Dios.
// Primer cuadro luminoso: la mano de seis dedos contra el cielo. Escala de planos en cada mundo.
const W = d as { w: string; s: number; e: number }[];
const BR = "#FFB868", TEAL = "#7FD0D0", GOLD = "#FFE2A0";
const Ground: React.FC<{ y?: number; c?: string }> = ({ y = 1500, c = "#0B0A08" }) => <path d={`M-1200 ${y} Q 540 ${y - 60} 2300 ${y} L 2300 3200 L -1200 3200 Z`} fill={c} />;
const Village: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 9 }, (_, i) => { const xx = -400 + i * 100, h = 60 + rnd(i) * 50; return <g key={i}><rect x={xx} y={-h} width={80} height={h} fill="#0A0806" /><path d={`M${xx - 6} ${-h} L ${xx + 40} ${-h - 34} L ${xx + 86} ${-h}`} fill="#0A0806" /><rect x={xx + 30} y={-h + 20} width={14} height={16} fill="#FFB060" opacity={0.6 + 0.3 * Math.sin(t * 4 + i)} /></g>; })}
  </g>
);

const worlds: World[] = [
  // 1 · 0–8.3 · PRIMER PLANO: mano de seis dedos sube contra el cielo; cada dedo se enciende en "seis".
  // "pie" → un pie gigante aplasta el suelo (onda). "no era lo más aterrador" → la cámara se aleja: gigante sobre la aldea
  // y, en el horizonte, sombras aún más altas.
  { at: 0, draw: (lt, t) => {
    const open = io3(t, 0, 1.0), cnt = io(t, 0.9, 2.2) * 6, stomp = io(t, 3.45, 3.95), wide = t > 4.9;
    return (<g>
      <Sky id="g1" stops={[[0, "#1A2A3A"], [45, "#C0704A"], [70, "#FFC890"], [100, "#2A1408"]]} />
      {!wide && t < 3.2 ? <Cam t={t} k={[[0, 540, 1080, 1.15], [3.2, 540, 1000, 1.3]]}>
        <Sun x={540} y={760} r={190} />
        <Clouds t={t} warm o={0.3} />
        <Hand x={540} y={1500 - open * 260} s={1.55} n={6} curl={1 - open} rim={BR} />
        {Array.from({ length: 6 }, (_, i) => { const u = i / 5, a = (-38 + u * 76) * Math.PI / 180; const fx = 540 + (-120 + u * 240 + Math.sin(a) * 180) * 1.55, fy = 1500 - open * 260 + (-120 - Math.cos(a) * 180) * 1.55; return <circle key={i} cx={fx} cy={fy} r={34} fill="#FFF0D0" opacity={io(cnt, i, i + 0.6) * (1 - io(t, 2.8, 3.2)) * 0.9} filter="url(#cb8)" />; })}
        <Dust t={t} n={40} c="#FFE2B0" cx={540} cy={900} r={600} />
      </Cam> : !wide ? <Cam t={t} k={[[3.2, 540, 1300, 1.1], [3.95, 540, 1330, 1.16, -2], [4.2, 540, 1300, 1.12, 1], [4.9, 540, 1250, 1.05]]}>
        <Ground y={1560} />
        <Foot x={600} y={1560 - (1 - stomp) * 900} s={1.4} n={6} rim={BR} />
        <Shock x={560} y={1560} p={io(t, 3.95, 4.9)} />
        <Person x={180} y={1560} s={0.45} p={mix(POSE.stand, POSE.fall, io(t, 3.95, 4.3))} rim={BR} side={1} hood={false} />
      </Cam> : <Cam t={t} k={[[4.9, 540, 1250, 1.2], [6.2, 540, 1050, 0.75], [8.3, 540, 980, 0.62]]}>
        <Stars t={t} n={40} h={500} />
        {[[-500, 0.55], [1580, 0.6], [1150, 0.42]].map(([x, s], i) => <Person key={i} x={x} y={1500} s={(s as number) * 3.2} p={walkPose(t * 0.6 + i)} rim={TEAL} side={i ? -1 : 1} fill="#04070A" hood={false} op={io(t, 5.6 + i * 0.4, 6.6 + i * 0.4) * 0.85} />)}
        <Ground y={1500} c="#080706" />
        <Village x={540} y={1500} s={0.9} t={t} />
        <Person x={760} y={1500} s={3.4} p={walkPose(t * 0.8)} rim={BR} side={-1} hood={false} />
      </Cam>}
    </g>);
  } },
  // 2 · 8.3–15.1 · GENERAL: gigantes cruzan la llanura; "diluvio" → lluvia y el agua sube hasta cubrirlos;
  // "volvieron" → el agua baja y de ella se levantan otra vez, con ojos encendidos.
  { at: 8.3, draw: (lt, t) => {
    const rain = io(t, 9.7, 10.3), flood = io(t, 10.2, 12.3) * (1 - io(t, 12.7, 13.6)), back = io(t, 13.0, 14.4);
    return (<g>
      <Sky id="g2" stops={[[0, "#05080C"], [55, "#1A2A34"], [100, "#0A0C0E"]]} />
      <Cam t={t} k={[[8.3, 540, 1100, 0.95], [12.2, 540, 1150, 1.0], [15.1, 540, 1080, 1.12]]}>
        <Clouds t={t} o={0.55} />
        <Lightning x={300} on={flashAt(t, 10.0, 0.4)} seed={3} />
        <Lightning x={820} on={flashAt(t, 11.4, 0.35)} seed={7} />
        {[[180, 2.6], [520, 3.1], [880, 2.4]].map(([x, s], i) => <g key={i}>
          <Person x={x + (t - 8.3) * 18 * (i - 1)} y={1500} s={s * (0.92 + 0.08 * back)} p={t < 12.7 ? walkPose(t * 0.7 + i) : mix(POSE.kneel, POSE.stand, back)} rim={t > 12.7 ? "#FF7A4A" : TEAL} side={1} hood={false} fill="#04070A" />
          {t > 13.2 && <circle cx={x + (t - 8.3) * 18 * (i - 1) + 6} cy={1500 - 300 * s * 0.96} r={6} fill="#FF5A3A" opacity={back} />}
        </g>)}
        <Ground y={1500} c="#07080A" />
        <Sea y={1500 - flood * 1150} t={t} c1="#1A3440" c2="#04080C" rough={1.6} line="#7FB0C0" />
        <Rain t={t} n={150} o={rain * (1 - io(t, 12.9, 13.6))} />
      </Cam>
    </g>);
  } },
  // 3 · 15.1–24.5 · PLANO MEDIO: dos espías arrastrándose en la colina de noche; "temblando"; "vimos gigantes" → la cámara
  // sube por una pierna enorme junto a ellos; "langostas" → PICADO desde arriba: los espías diminutos junto al pie.
  { at: 15.1, draw: (lt, t) => {
    const shake = t > 17.8 && t < 19.0 ? Math.sin(t * 60) * 3 : 0, up = t > 19.0 && t < 22.4, top = t >= 22.4;
    return (<g>
      <Sky id="g3" stops={[[0, "#03060C"], [60, "#0E1A28"], [100, "#05070A"]]} />
      {!up && !top ? <Cam t={t} k={[[15.1, 540, 1250, 1.0], [19.0, 560, 1300, 1.25]]}>
        <Moon x={760} y={520} r={90} /><Stars t={t} n={70} h={900} />
        <path d="M-600 1350 Q 300 1180 1700 1420 L 1700 2600 L -600 2600 Z" fill="#06080A" />
        <path d="M-600 1350 Q 300 1180 1700 1420" stroke={TEAL} strokeWidth={4} fill="none" opacity={0.6} />
        {[0, 1].map((i) => <g key={i} transform={`translate(${shake * (i ? -1 : 1)} 0)`}><Person x={420 + i * 170} y={1300 + i * 14} s={0.85} p={POSE.lie} rim={TEAL} side={1} hood /></g>)}
        <g opacity={io(t, 16.6, 17.2)}>{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={760 + i * 60} cy={1400 + Math.sin(i) * 20} r={5} fill="#FFB060" opacity={0.8} />)}</g>
      </Cam> : up ? <Cam t={t} k={[[19.0, 760, 1500, 1.4], [22.4, 760, 300, 0.75]]}>
        <Moon x={1000} y={-200} r={120} /><Stars t={t} n={60} />
        <path d="M-600 1450 L 1700 1450 L 1700 2600 L -600 2600 Z" fill="#06080A" />
        <Person x={760} y={1500} s={5.2} p={POSE.stand} rim={TEAL} side={-1} hood={false} fill="#04060A" />
        <circle cx={790} cy={-370} r={9} fill="#FF5A3A" opacity={io(t, 21.4, 21.9)} />
        {[0, 1].map((i) => <Person key={i} x={260 + i * 110} y={1450} s={0.5} p={POSE.lie} rim={TEAL} side={1} />)}
      </Cam> : <Cam t={t} k={[[22.4, 300, 1350, 1.8], [24.5, 450, 1150, 1.0]]}>
        <rect x={-600} y={-600} width={2300} height={3200} fill="#081014" />
        <Moon x={900} y={300} r={70} />
        <path d="M-600 1500 L 1700 1500 L 1700 2600 L -600 2600 Z" fill="#05070A" />
        <Foot x={640} y={1500} s={1.6} n={6} rim={TEAL} />
        {[0, 1].map((i) => <Person key={i} x={130 + i * 80} y={1500} s={0.22} p={mix(POSE.stand, POSE.kneel, io(t, 22.6, 23.2))} rim={GOLD} side={1} />)}
      </Cam>}
    </g>);
  } },
  // 4 · 24.5–33.8 · GENERAL: el rey Og en su trono (contrapicado) → DETALLE: la cama de hierro con un hombre normal
  // acostado al lado; la regla se enciende de 1 a 9 en "nueve codos"; "cuatro metros de hierro" → el hierro brilla.
  { at: 24.5, draw: (lt, t) => {
    const bed = t > 28.0, lit = io(t, 29.6, 30.6) * 9, iron = io(t, 32.4, 33.0);
    return (<g>
      <Sky id="g4" stops={[[0, "#08060A"], [70, "#24140E"], [100, "#0A0605"]]} />
      {!bed ? <Cam t={t} k={[[24.5, 540, 700, 0.62], [28.0, 540, 900, 0.85]]}>
        <circle cx={540} cy={200} r={900} fill="url(#cFire)" opacity={0.35} />
        {[-200, 1280].map((x, i) => <g key={i}><rect x={x - 70} y={-600} width={140} height={2200} fill="#0C0806" /><circle cx={x} cy={500} r={16 + Math.sin(t * 9 + i) * 3} fill="#FFB060" /><circle cx={x} cy={500} r={150} fill="url(#cFire)" opacity={0.6} /></g>)}
        <path d="M220 1500 L 220 300 L 860 300 L 860 1500 Z" fill="#0A0605" />
        <Person x={540} y={1450} s={3.4} p={POSE.sit} rim={BR} side={1} hood={false} />
        <path d="M-400 1500 L 1500 1500 L 1500 2600 L -400 2600 Z" fill="#050304" />
        <Person x={540} y={1700} s={0.6} p={POSE.kneel} rim={BR} side={1} />
      </Cam> : <Cam t={t} k={[[28.0, 540, 1050, 0.9], [31.0, 540, 1050, 0.95], [33.8, 560, 1000, 1.1]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#0E0806" />
        <circle cx={300} cy={700} r={700} fill="url(#cFire)" opacity={0.35} />
        <g transform="rotate(-90 540 1000)">
          <rect x={-120} y={880} width={1320} height={120} rx={10} fill="#141414" stroke={iron > 0 ? "#FFB070" : "#3A3A3A"} strokeWidth={6 + iron * 6} />
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-110 + i * 140} y={1000} width={24} height={180} fill="#101010" />)}
        </g>
        <ellipse cx={540} cy={1000} rx={150} ry={700} fill="#FF8A3A" opacity={iron * 0.25} filter="url(#cb40)" />
        <Person x={300} y={1700} s={1.05} p={POSE.stand} rim={BR} side={1} hood={false} />
        <Ruler x={820} y={1660} h={1320} n={9} lit={lit} c={GOLD} />
        <Embers t={t} n={18} c="#FF9A50" />
      </Cam>}
    </g>);
  } },
  // 5 · 33.8–44.2 · CONTRAPICADO: Goliat contra el cielo encendido; "armadura" → destello; "punta de su lanza" → DETALLE:
  // la cámara sube por el asta hasta la punta, que brilla en "siete".
  { at: 33.8, draw: (lt, t) => {
    const tip = t > 41.4;
    return (<g>
      <Sky id="g5" stops={[[0, "#1A0A08"], [50, "#7A3018"], [80, "#E08A40"], [100, "#1A0A06"]]} />
      <Cam t={t} k={tip ? [[41.4, 820, 200, 1.4], [43.2, 820, -130, 2.4], [44.2, 820, -150, 2.6]] : [[33.8, 540, 1600, 1.3], [36.4, 540, 1000, 0.75], [38.4, 500, 1050, 0.9], [41.4, 540, 900, 0.8]]}>
        <Sun x={540} y={1100} r={160} o={0.9} />
        <Clouds t={t} warm o={0.35} />
        <path d="M-1200 1500 L 2300 1500 L 2300 3200 L -1200 3200 Z" fill="#070404" />
        <Warrior x={540} y={1500} s={1.35} rim={BR} glint={io(t, 38.6, 39.0) * (1 - io(t, 40.2, 40.9))} armUp={0} />
        {tip && <g><circle cx={810} cy={-200} r={220} fill="#FFE2B0" opacity={io(t, 43.0, 43.4) * 0.6} filter="url(#cb16)" /><path d="M770 -190 L 810 -400 L 850 -190" stroke="#FFF4E0" strokeWidth={4} fill="none" opacity={io(t, 43.0, 43.3)} /></g>}
        <Dust t={t} n={40} c="#FFD9A0" cx={540} cy={900} r={700} />
      </Cam>
    </g>);
  } },
  // 6 · 44.2–54.1 · GENERAL: el valle; dos ejércitos en las colinas, Goliat en medio grita (ondas); el sol y la luna pasan
  // rápido: los cuarenta días. "Nadie se movió" → silencio: la cámara se acerca a la fila quieta.
  { at: 44.2, draw: (lt, t) => {
    const ph = io(t, 44.3, 51.6) * 40, shout = [46.1, 47.1, 48.4, 49.5].some((a) => t > a && t < a + 0.8), freeze = t > 52.3;
    const day = 0.5 + 0.5 * Math.sin(ph * Math.PI * 2);
    return (<g>
      <Sky id="g6" stops={[[0, day > 0.5 ? "#2A3A50" : "#03050A"], [70, day > 0.5 ? "#C08050" : "#0E1420"], [100, "#0A0806"]]} />
      <Cam t={t} k={freeze ? [[52.3, 270, 1150, 1.6], [54.1, 250, 1160, 1.9]] : [[44.2, 540, 1100, 0.9], [51.6, 540, 1120, 0.95]]}>
        <g transform={`rotate(${ph * 360} 540 1600)`}><Sun x={540} y={500} r={90} /><Moon x={540} y={2700} r={70} /></g>
        <rect x={-1200} y={-1200} width={3480} height={4400} fill="#000" opacity={(1 - day) * 0.45} />
        <path d="M-400 1300 Q 150 1150 400 1330 L 400 2600 L -400 2600 Z" fill="#090706" />
        <path d="M680 1330 Q 930 1150 1480 1300 L 1480 2600 L 680 2600 Z" fill="#090706" />
        <path d="M-400 1500 L 1480 1500 L 1480 2600 L -400 2600 Z" fill="#060504" />
        {Array.from({ length: 9 }, (_, i) => <Person key={i} x={40 + i * 40} y={1240 + i * 6} s={0.32} p={POSE.stand} rim={TEAL} side={1} />)}
        {Array.from({ length: 9 }, (_, i) => <Person key={`b${i}`} x={720 + i * 40} y={1290 - i * 6} s={0.32} p={POSE.stand} rim={BR} side={-1} hood={false} />)}
        <Warrior x={540} y={1520} s={0.55} rim={BR} armUp={shout ? 0.6 : 0} />
        {shout && [0, 1, 2].map((k) => <circle key={k} cx={540} cy={1080} r={60 + ((t * 3 + k / 3) % 1) * 280} stroke="#FFD0A0" strokeWidth={4} fill="none" opacity={1 - ((t * 3 + k / 3) % 1)} />)}
      </Cam>
    </g>);
  } },
  // 7 · 54.1–61.4 · PLANO MEDIO: el muchacho camina con el pan y las ovejas a la luz de la mañana; "lo que pasó después"
  // → se detiene y levanta la vista: la sombra del gigante le cubre la cara.
  { at: 54.1, draw: (lt, t) => {
    const stop = io(t, 57.8, 58.4), shadow = io(t, 58.4, 60.2);
    return (<g>
      <Sky id="g7" stops={[[0, "#3A5A70"], [55, "#E0B080"], [100, "#2A1A10"]]} />
      <Cam t={t} k={[[54.1, 300, 1150, 1.0], [57.8, 620, 1100, 1.15], [61.4, 640, 1050, 1.45]]}>
        <Sun x={200} y={800} r={140} />
        <Clouds t={t} warm o={0.25} />
        <path d="M-600 1450 Q 540 1380 1800 1450 L 1800 2600 L -600 2600 Z" fill="#120C08" />
        <Person x={200 + io(t, 54.1, 57.9) * 420} y={1450} s={1.0} p={stop > 0.5 ? mix(POSE.carry, { ...POSE.stand, hd: -30 }, stop) : walkPose(t * 4)} rim={GOLD} side={-1} hood={false} />
        <rect x={180 + io(t, 54.1, 57.9) * 420 + 60} y={1250} width={60} height={40} rx={10} fill="#C89A60" />
        <rect x={-600} y={-600} width={2400} height={3200} fill="#000" opacity={shadow * 0.55} />
        <path d={`M${1800 - shadow * 1100} -600 L 1800 -600 L 1800 2600 L ${1700 - shadow * 1200} 2600 Z`} fill="#000" opacity={shadow * 0.6} filter="url(#cb40)" />
      </Cam>
    </g>);
  } },
  // 8 · 61.4–71.3 · la pelea: "corrió hacia él" → TRAVELLING con David que corre; la honda gira; "una piedra" → la cámara
  // VIAJA CON LA PIEDRA hasta la frente (impacto); se aleja: el gigante cae de cara (onda de polvo).
  { at: 61.4, draw: (lt, t) => {
    const run = t > 64.4 && t < 66.4, stone = t >= 66.4 && t < 68.0, fall = io3(t, 68.6, 70.3);
    const sp = io(t, 66.4, 67.8);
    return (<g>
      <Sky id="g8" stops={[[0, "#1A2030"], [60, "#B06A40"], [100, "#140A06"]]} />
      {t < 64.4 ? <Cam t={t} k={[[61.4, 540, 1050, 0.75], [64.4, 540, 1050, 0.85]]}>
        <Sun x={540} y={1150} r={130} o={0.9} />
        <path d="M-1200 1500 L 2300 1500 L 2300 3200 L -1200 3200 Z" fill="#090605" />
        <Warrior x={820} y={1500} s={0.95} rim={BR} />
        <Person x={160} y={1500} s={0.55} p={mix(POSE.stand, POSE.point, io(t, 62.0, 62.6))} rim={GOLD} side={1} hood={false} />
      </Cam> : run ? <Cam t={t} k={[[64.4, 300, 1350, 1.5], [66.4, 640, 1300, 1.3]]}>
        <path d="M-1200 1500 L 2300 1500 L 2300 3200 L -1200 3200 Z" fill="#090605" />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={((i * 220 - t * 900) % 2600) - 400} y={1520 + (i % 3) * 30} width={80} height={6} fill="#3A2A1A" />)}
        <Person x={200 + io(t, 64.4, 66.4) * 420} y={1500} s={1.0} p={walkPose(t * 9)} rim={GOLD} side={1} hood={false} />
        <g transform={`translate(${200 + io(t, 64.4, 66.4) * 420} 1220)`}><path d={`M0 0 L ${Math.cos(t * 18) * 120} ${Math.sin(t * 18) * 120}`} stroke="#C8A878" strokeWidth={4} /><circle cx={Math.cos(t * 18) * 120} cy={Math.sin(t * 18) * 120} r={12} fill="#BFB6AA" /></g>
        <Warrior x={1500} y={1500} s={1.6} rim={BR} />
      </Cam> : stone ? <Cam t={t} k={[[66.4, 300 + sp * 900, 1200 - sp * 600, 2.2], [68.0, 1230, 560, 2.4]]}>
        <rect x={-600} y={-600} width={2400} height={3000} fill="#3A1E10" />
        <Sun x={1500} y={700} r={160} o={0.6} />
        <Warrior x={1300} y={1900} s={1.8} rim={BR} />
        <circle cx={300 + sp * 900} cy={1200 - sp * 600} r={16} fill="#D8CEC0" />
        {Array.from({ length: 6 }, (_, k) => <circle key={k} cx={300 + (sp - k * 0.02) * 900} cy={1200 - (sp - k * 0.02) * 600} r={14 - k * 2} fill="#D8CEC0" opacity={0.4 - k * 0.06} />)}
        <circle cx={1230} cy={560} r={400 * io(t, 67.7, 68.0)} fill="#FFF4E0" opacity={io(t, 67.7, 67.85) * (1 - io(t, 67.85, 68.0))} />
      </Cam> : <Cam t={t} k={[[68.0, 760, 1150, 0.85], [70.4, 760, 1300, 0.95, 1.5], [71.3, 760, 1300, 0.98]]}>
        <Sun x={540} y={1100} r={130} o={0.8} />
        <path d="M-1200 1500 L 2300 1500 L 2300 3200 L -1200 3200 Z" fill="#090605" />
        <g transform={`rotate(${fall * 88} 760 1500)`}><Warrior x={760} y={1500} s={0.95} rim={BR} spear={fall < 0.3} /></g>
        <Shock x={1500} y={1500} p={io(t, 70.1, 71.3)} r={1100} />
        <Person x={160} y={1500} s={0.55} p={POSE.stand} rim={GOLD} side={1} hood={false} />
      </Cam>}
      <Lightning x={540} on={0} />
    </g>);
  } },
  // 9 · 71.3–81.9 · "el detalle": PLANO MEDIO en un pergamino de luz: junto a Goliat la regla se enciende en "altura",
  // brillan la armadura y la lanza; junto a David la regla queda vacía y se deshace en luz en "cuánto medía David".
  { at: 71.3, draw: (lt, t) => {
    const lit = io(t, 74.9, 75.8) * 6, arm = io(t, 76.7, 77.2), sp = io(t, 78.2, 78.7), gone = io(t, 80.0, 81.2);
    return (<g>
      <Sky id="g9" stops={[[0, "#0A0806"], [60, "#24180E"], [100, "#0A0605"]]} />
      <Cam t={t} k={[[71.3, 540, 1000, 1.4], [73.6, 540, 1050, 0.95], [78.8, 400, 1000, 1.0], [81.9, 760, 1150, 1.25]]}>
        <rect x={60} y={260} width={960} height={1460} rx={30} fill="#D8C49A" opacity={0.12} />
        <Warrior x={330} y={1500} s={1.0} rim={BR} glint={arm} spear />
        {sp > 0 && <circle cx={530} cy={260} r={80} fill="#FFE2B0" opacity={sp * 0.6} filter="url(#cb8)" />}
        <Ruler x={90} y={1500} h={920} n={6} lit={lit} c={BR} />
        <Person x={800} y={1500} s={0.55} p={POSE.stand} rim={GOLD} side={-1} hood={false} />
        <Ruler x={960} y={1500} h={920} n={6} lit={0} c={GOLD} o={1 - gone} />
        {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={960 + (rnd(i) - 0.5) * 120 * gone} cy={1500 - rnd(i + 3) * 920 - gone * 300 * rnd(i + 1)} r={3 + rnd(i + 2) * 5} fill={GOLD} opacity={gone * (1 - io(t, 81.2, 81.9))} />)}
        <path d="M-400 1500 L 1500 1500" stroke="#3A2A1A" strokeWidth={4} />
      </Cam>
    </g>);
  } },
  // 10 · 81.9–89.6 · PLANO MEDIO: el profeta con el cuerno de aceite frente a los hermanos altos; "no mires lo alto" → los
  // altos se apagan; "yo no miro lo que mira el hombre" → PRIMER PLANO: luz sobre el pecho del más pequeño.
  { at: 81.9, draw: (lt, t) => {
    const dim = io(t, 85.2, 86.4), heart = io(t, 87.4, 88.4), close = t > 87.2;
    return (<g>
      <Sky id="g10" stops={[[0, "#10080A"], [60, "#3A2014"], [100, "#0A0605"]]} />
      {!close ? <Cam t={t} k={[[81.9, 540, 1150, 0.95], [87.2, 600, 1120, 1.1]]}>
        <circle cx={540} cy={500} r={700} fill="url(#cLight)" opacity={0.35} />
        <path d="M-400 1500 L 1500 1500 L 1500 2600 L -400 2600 Z" fill="#080504" />
        <Person x={160} y={1500} s={1.05} p={mix(POSE.stand, POSE.raise, io(t, 83.4, 84.2))} rim={GOLD} side={1} />
        {[420, 560, 700].map((x, i) => <Person key={i} x={x} y={1500} s={1.25 - i * 0.04} p={POSE.stand} rim={BR} side={-1} hood={false} op={1 - dim * 0.75} />)}
        <Person x={880} y={1500} s={0.8} p={POSE.stand} rim={GOLD} side={-1} hood={false} />
      </Cam> : <Cam t={t} k={[[87.2, 540, 1050, 1.0], [89.6, 540, 1080, 1.12]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#0A0605" />
        <Beam x={540} w={300} o={heart} c="url(#cBeam)" />
        <Bust x={540} y={1150} s={1.5} rim={GOLD} side={1} tilt={-6} glow={heart > 0 ? "#FFE2A0" : undefined} />
        <circle cx={520} cy={1430} r={60 + heart * 40} fill="#FFE8B0" opacity={heart * 0.8} filter="url(#cb16)" />
      </Cam>}
    </g>);
  } },
  // 11 · 89.6–fin · GENERAL: "tú" frente a tu gigante; la regla le mide en "medida". "Tu Dios… no" → la cámara sube al cielo
  // abierto, la luz no tiene borde y el gigante se vuelve diminuto. Empalma con el cielo del inicio.
  { at: 89.6, draw: (lt, t) => {
    const meas = io(t, 90.5, 91.3) * 6, sky = io(t, 91.8, 93.4);
    return (<g>
      <Sky id="g11" stops={[[0, "#1A2A3A"], [45, "#C0704A"], [70, "#FFC890"], [100, "#2A1408"]]} />
      <Cam t={t} k={[[89.6, 540, 1150, 1.0], [91.6, 540, 1150, 0.95], [93.4, 540, 300, 0.45], [94.4, 540, 200, 0.42]]}>
        <Sun x={540} y={-500} r={260} o={sky} />
        <Beam x={540} w={600} o={sky} y1={1600} />
        <Clouds t={t} warm o={0.3} y={-1400} />
        <path d="M-1200 1500 L 2300 1500 L 2300 3200 L -1200 3200 Z" fill="#070505" />
        <Person x={760} y={1500} s={2.6} p={POSE.stand} rim={BR} side={-1} hood={false} fill="#05060A" />
        <Ruler x={1000} y={1500} h={760} n={6} lit={meas} c="#FFFFFF" />
        <Person x={260} y={1500} s={0.75} p={{ ...POSE.stand, hd: -25 }} rim={GOLD} side={1} hood />
        <Dust t={t} n={40} c={GOLD} cx={540} cy={400} r={800} />
      </Cam>
    </g>);
  } },
];

export const { C: ZKGigantes, total: ZK38_TOTAL } = makeFilm({
  worlds, W, voice: "zk38/voz.mp3", songVol: 0,
  keys: ["seis", "pie", "aterrador", "diluvio", "gigantes", "volvieron", "temblando", "langostas", "og", "cama", "nueve", "metros", "hierro", "goliat", "57", "kilos", "lanza", "siete", "cuarenta", "nadie", "muchacho", "corrio", "piedra", "frente", "cayo", "detalle", "nunca", "david", "corazon", "estatura", "hombre", "medida", "dios", "no"],
});
