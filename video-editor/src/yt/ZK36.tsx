import React from "react";
import d from "../../public/zk36/voz.json";
import { makeFilm, World, Cam, Person, POSE, mix, Bust, Monitor, Clock, Cross, Clouds, Sun, Moon, Stars, Dust, Beam, Embers, Ash, Grad, io, io3, rnd } from "./ZKC";

// ZK36 · Qué le pasa a tu alma al morir (10 dic.). Sin música. Escala de planos: general (contexto), medio (acción),
// primer plano (emoción). Paleta: azul hospital/noche + oro de la luz. Primer cuadro luminoso: el monitor.
const W = d as { w: string; s: number; e: number }[];
const GOLD = "#FFD9A0", COLD = "#A8CBEF";
const Soul: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 40, o = 1 }) => (
  <g opacity={o}><circle cx={x} cy={y} r={r * 6} fill="url(#cLight)" opacity={0.7} /><circle cx={x} cy={y} r={r} fill="#FFF8E6" /></g>
);
const Room: React.FC<{ dim?: number }> = ({ dim = 0 }) => (
  <g>
    <rect x={-800} y={-400} width={2700} height={2900} fill="#0A121C" />
    <rect x={620} y={520} width={300} height={420} fill="#14243A" /><rect x={640} y={540} width={260} height={380} fill="#3A5A80" opacity={0.35} />
    <path d="M-800 1420 L 1900 1420 L 1900 2500 L -800 2500 Z" fill="#070B10" />
    {/* cama */}
    <rect x={120} y={1240} width={620} height={60} rx={20} fill="#1A2636" /><rect x={130} y={1300} width={20} height={120} fill="#0A0E14" /><rect x={720} y={1300} width={20} height={120} fill="#0A0E14" />
    <path d="M160 1240 Q 300 1190 520 1200 Q 650 1205 720 1240 Z" fill="#26364A" />
    <circle cx={200} cy={1205} r={34} fill="#0A0E14" stroke={COLD} strokeWidth={2} />
    <rect x={-800} y={-400} width={2700} height={2900} fill="#000" opacity={dim} />
  </g>
);

const worlds: World[] = [
  // 1 · GANCHO 0–9 · PRIMER PLANO del monitor (luminoso) → se aplana en "morir" → la cámara se aleja (PLANO MEDIO, cama)
  // → el alma sube; "nueve días" = nueve velas que dudan; "la Biblia dice algo distinto" = la luz sube recta.
  { at: 0, draw: (lt, t) => {
    const flat = io(lt, 2.7, 3.1), rise = io3(lt, 3.2, 6.0), nine = io(lt, 3.9, 4.4) * (1 - io(lt, 6.3, 6.9)), up = io(lt, 6.4, 8.4);
    return (<g>
      <Cam t={lt} k={[[0, 860, 860, 3.5], [3.0, 860, 870, 3.0], [4.2, 560, 1050, 1.0], [6.4, 520, 980, 1.05], [9, 500, 760, 1.1]]}>
        <Room />
        <Monitor x={860} y={860} s={0.42} t={lt} flat={flat} />
        {Array.from({ length: 9 }, (_, i) => <g key={i} opacity={nine}><rect x={-60 + i * 130} y={1380} width={16} height={40} fill="#E8DCC4" /><circle cx={-52 + i * 130} cy={1372} r={8 + Math.sin(t * 8 + i) * 2} fill="#FFB060" /><circle cx={-52 + i * 130} cy={1372} r={40} fill="url(#cFire)" opacity={0.5} /></g>)}
        <Soul x={200 + Math.sin(lt * 1.5) * 60 * nine} y={1180 - rise * 260 - up * 1400} r={26 + rise * 8} o={io(lt, 3.1, 3.6)} />
        <Beam x={220} w={240} o={up * 0.9} />
        <Dust t={t} n={30} c={GOLD} cx={300} cy={900} r={500} />
      </Cam></g>);
  } },
  // 2 · 9–17.7 · PRIMER PLANO pecho (corazón que se apaga) → DETALLE reloj → PLANO MEDIO médico anota → GENERAL familia
  { at: 9, draw: (lt, t) => {
    const T = lt + 9, heart = 1 - io(T, 9.4, 10.4), clock = T > 11.3 && T < 13.6, wide = T >= 13.6, dim = io(T, 15.6, 17.0);
    return (<g>
      {T < 11.3 ? <Cam t={T} k={[[9, 540, 1050, 1.0], [11.3, 540, 1080, 1.15]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#0A0F18" />
        <Bust x={540} y={1250} s={1.6} rim={COLD} side={1} tilt={-80} eye={0} hair />
        <circle cx={520} cy={1340} r={40 + heart * 10 * Math.max(0, Math.sin(T * 7))} fill="#FF4A3A" opacity={heart * 0.8} filter="url(#cb8)" />
      </Cam> : clock ? <Cam t={T} k={[[11.3, 540, 960, 1.25], [13.6, 540, 960, 1.4]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#0C1420" />
        <Clock x={540} y={900} r={300} t={T} />
        <Person x={780} y={1700} s={1.6} p={mix(POSE.stand, POSE.raise, io(T, 12.5, 12.9) * 0.4)} rim={COLD} side={-1} hood={false} />
      </Cam> : <Cam t={T} k={[[13.6, 460, 1150, 0.95], [17.7, 460, 1180, 1.05]]}>
        <Room dim={dim * 0.6} />
        {[700, 820, 940].map((x, i) => <Person key={i} x={x} y={1420} s={0.75 - i * 0.05} p={{ ...POSE.stand, hd: 25 }} flip rim={COLD} side={-1} hood={i !== 1} />)}
        <Person x={60} y={1420} s={0.8} p={{ ...POSE.stand, hd: 20 }} rim={COLD} side={1} hood={false} />
      </Cam>}
    </g>);
  } },
  // 3 · 17.7–32.7 · GENERAL atardecer: el polvo cae a la tierra, la luz sube; las 9 luces se apagan;
  // PLANO MEDIO Pablo escribe a la luz de una vela; PRIMER PLANO del rollo que brilla en "ausentes… presentes".
  { at: 17.7, draw: (lt, t) => {
    const T = lt + 17.7, dust = io(T, 19.1, 20.2), spirit = io3(T, 21.2, 23.0), off = io(T, 23.8, 26.4), paul = T > 26.9;
    return (<g><defs><Grad id="a3" stops={[[0, "#0A0E1C"], [55, "#3A2A3A"], [80, "#B0683A"], [100, "#1A0E08"]]} /></defs><rect width={1080} height={1920} fill="url(#a3)" />
      {!paul ? <Cam t={T} k={[[17.7, 540, 1150, 1.0], [21.2, 540, 1100, 1.05], [23.8, 540, 800, 0.9], [26.9, 540, 760, 0.95]]}>
        <Clouds t={t} warm o={0.35} /><Sun x={540} y={1250} r={140} />
        <path d="M-600 1400 Q 540 1330 1700 1400 L 1700 2500 L -600 2500 Z" fill="#0E0806" />
        <Person x={540} y={1400} s={1.0} p={POSE.lie} rim={GOLD} side={1} hood={false} op={1 - dust} />
        {Array.from({ length: 80 }, (_, i) => <circle key={i} cx={420 + rnd(i) * 260 + (rnd(i + 3) - 0.5) * 200 * dust} cy={1360 + dust * dust * 60 * rnd(i + 1)} r={2 + rnd(i + 2) * 4} fill="#C8A878" opacity={dust * (1 - io(T, 21, 22))} />)}
        <Soul x={540} y={1340 - spirit * 1200} r={30} o={io(T, 21.1, 21.5)} />
        <Beam x={540} w={260} o={spirit} />
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={160 + i * 95} cy={500 + Math.sin(i) * 40} r={14} fill="#FFE2A0" opacity={io(T, 23.6, 24.0) * (1 - io(off, i / 9, i / 9 + 0.12))} />)}
      </Cam> : <Cam t={T} k={T < 28.9 ? [[26.9, 480, 1150, 1.2], [28.9, 520, 1180, 1.5]] : [[28.9, 560, 1250, 2.6], [31.0, 560, 1250, 2.9], [32.7, 560, 1200, 2.2]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#120A06" />
        <circle cx={760} cy={1120} r={420} fill="url(#cFire)" opacity={0.55} />
        <rect x={740} y={1140} width={22} height={90} fill="#E8DCC4" /><circle cx={751} cy={1130} r={9 + Math.sin(t * 9) * 2} fill="#FFE0A0" />
        <rect x={160} y={1240} width={760} height={30} fill="#2A1A0C" />
        <Person x={330} y={1440} s={1.05} p={{ ...POSE.stand, hd: 28, tr: -8, ra: [-50, -95], la: [-30, -80] }} rim={GOLD} side={1} />
        <path d="M440 1236 L 700 1236 L 690 1224 L 450 1224 Z" fill="#E8D6AC" />
        <path d="M480 1230 L 660 1230" stroke="#FFE7A8" strokeWidth={3} opacity={io(T, 28.9, 29.4)} />
        <ellipse cx={570} cy={1230} rx={160} ry={40} fill="#FFE7A8" opacity={io(T, 30.9, 31.6) * 0.6} filter="url(#cb16)" />
      </Cam>}
    </g>);
  } },
  // 4 · 32.7–39.2 · PLANO MEDIO dentro del carro de noche: el niño dormido (PRIMER PLANO perfil), luces que pasan;
  // GENERAL la casa con la luz del porche encendida.
  { at: 32.7, draw: (lt, t) => {
    const T = lt + 32.7, home = T > 35.2;
    return (<g>
      {!home ? <Cam t={T} k={[[32.7, 540, 1000, 1.0], [35.2, 560, 980, 1.25]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#05070C" />
        {Array.from({ length: 4 }, (_, i) => { const p = ((T * 0.9 + i * 0.25) % 1); return <rect key={i} x={-200 + p * 1700} y={500} width={120} height={1000} fill="#FFC870" opacity={0.25 * Math.sin(p * Math.PI)} filter="url(#cb40)" transform="skewX(-20)" />; })}
        <path d="M80 520 Q 540 440 1000 520 L 1000 1000 L 80 1000 Z" fill="#0C1626" stroke="#2A3A50" strokeWidth={10} />
        <Bust x={420} y={1180} s={1.25} rim="#FFC870" side={1} tilt={18} eye={0} hair />
        <rect x={-400} y={1500} width={1900} height={900} fill="#030406" />
      </Cam> : <Cam t={T} k={[[35.2, 540, 1150, 1.3], [39.2, 540, 1120, 0.95]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#060A14" /><Stars t={t} n={70} />
        <path d="M200 1400 L 200 1000 L 540 760 L 880 1000 L 880 1400 Z" fill="#0A0A10" />
        {[[300, 1080], [700, 1080], [300, 1250]].map(([x, y], i) => <rect key={i} x={x} y={y} width={90} height={110} fill="#FFC870" opacity={io(T, 35.5 + i * 0.2, 35.9 + i * 0.2)} />)}
        <rect x={500} y={1200} width={90} height={200} fill="#FFB060" opacity={io(T, 36.2, 36.8)} />
        <circle cx={545} cy={1250} r={360} fill="url(#cFire)" opacity={io(T, 36.2, 37.0) * 0.5} />
        <Person x={545} y={1400} s={0.6} p={POSE.carry} rim="#FFC870" side={1} hood={false} op={io(T, 37.5, 38.2)} />
        <path d="M-400 1400 L 1500 1400 L 1500 2400 L -400 2400 Z" fill="#050608" />
      </Cam>}
    </g>);
  } },
  // 5 · 39.2–49.9 · GENERAL Gólgota → PLANO MEDIO el ladrón en la cruz → PRIMER PLANO su rostro cuando oye "hoy".
  { at: 39.2, draw: (lt, t) => {
    const T = lt + 39.2, close = T > 45.6, light = io(T, 46.5, 47.2), hoy = io(T, 48.9, 49.3) * (1 - io(T, 49.4, 49.9));
    return (<g><defs><Grad id="a5" stops={[[0, "#14080E"], [50, "#4A1A1A"], [80, "#C0603A"], [100, "#1A0806"]]} /></defs><rect width={1080} height={1920} fill="url(#a5)" />
      {!close ? <Cam t={T} k={[[39.2, 540, 1100, 0.85], [41.3, 540, 1100, 0.9], [43.0, 300, 1050, 1.6], [45.6, 300, 1000, 1.9]]}>
        <Clouds t={t} warm o={0.4} /><Sun x={760} y={1250} r={120} o={0.8} />
        <path d="M-600 1440 Q 540 1250 1700 1440 L 1700 2500 L -600 2500 Z" fill="#0A0505" />
        <Cross x={540} y={1330} s={1.2} /><Cross x={300} y={1380} s={1.0} /><Cross x={780} y={1380} s={1.0} />
        <Person x={300} y={1180} s={0.8} p={{ ...POSE.armsUp, la: [100, 100], ra: [-100, -100] }} rim="#FFB070" side={1} hood={false} />
        <Person x={540} y={1110} s={0.95} p={{ ...POSE.armsUp, la: [100, 100], ra: [-100, -100], hd: 20 }} rim="#FFD9A0" side={1} hood={false} />
        <Person x={780} y={1180} s={0.8} p={{ ...POSE.armsUp, la: [100, 100], ra: [-100, -100] }} rim="#FFB070" side={-1} hood={false} />
      </Cam> : <Cam t={T} k={[[45.6, 540, 1000, 1.0], [49.9, 540, 980, 1.12]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#1A0808" />
        <circle cx={900} cy={700} r={600} fill="url(#cLight)" opacity={light * 0.9} />
        <Bust x={460} y={1150} s={1.5} rim={light > 0.3 ? "#FFF0C8" : "#FF8A5A"} side={1} tilt={-12} beard glow={light > 0 ? "#FFE2A0" : undefined} />
        <rect x={-400} y={-400} width={1900} height={2900} fill="#FFF4D8" opacity={hoy * 0.5} />
      </Cam>}
    </g>);
  } },
  // 6 · 49.9–66.9 · GENERAL dos orillas: luz dorada (Lázaro) y fuego rojo (el rico), un abismo en medio;
  // PRIMER PLANO el rico reconoce a Lázaro; cinco ventanas (sus hermanos) se encienden; la cámara se abre al abismo.
  { at: 49.9, draw: (lt, t) => {
    const T = lt + 49.9, wake = io(T, 54.2, 55.0), rich = T > 55.8 && T < 60.0, abyss = io(T, 63.4, 66.0);
    return (<g><rect width={1080} height={1920} fill="#05040A" />
      {!rich ? <Cam t={T} k={[[49.9, 540, 1100, 0.9], [52.2, 540, 1100, 1.0], [55.8, 540, 1150, 1.1], [60.0, 540, 1150, 1.0], [63.4, 540, 1150, 0.95], [66.9, 540, 1400, 0.65]]}>
        <rect x={-900} y={-600} width={1400} height={3200} fill="#3A2A14" /><circle cx={60} cy={700} r={700} fill="url(#cLight)" opacity={0.6} />
        <rect x={580} y={-600} width={1400} height={3200} fill="#2A0606" /><circle cx={1060} cy={1500} r={700} fill="url(#cFire)" opacity={0.55} />
        <path d="M-900 1400 L 470 1400 L 420 2600 L -900 2600 Z" fill="#120C06" />
        <path d="M610 1400 L 1980 1400 L 1980 2600 L 660 2600 Z" fill="#0A0303" />
        <path d={`M470 1400 L ${420 - abyss * 200} 2600 L ${660 + abyss * 200} 2600 L 610 1400 Z`} fill="#000" />
        <Person x={240} y={1400} s={0.9} p={mix(POSE.lie, POSE.stand, wake)} rim={GOLD} side={1} hood={false} />
        <Person x={850} y={1400} s={0.9} p={mix(POSE.lie, POSE.stand, wake)} flip rim="#FF6A3A" side={-1} hood={false} />
        {T > 59 && T < 60.2 ? null : null}
        <Embers t={t} n={22} c="#FF7A3A" y0={1700} />
      </Cam> : <Cam t={T} k={[[55.8, 560, 1050, 1.0], [58.6, 560, 1000, 1.08], [60, 560, 980, 1.12]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#1A0404" />
        <circle cx={300} cy={600} r={500} fill="url(#cLight)" opacity={0.35} />
        <Bust x={640} y={1200} s={1.5} rim="#FF7A4A" side={-1} flip beard={false} tilt={6} />
        {Array.from({ length: 5 }, (_, i) => <rect key={i} x={140 + i * 70} y={560} width={40} height={52} fill="#FFC070" opacity={io(T, 58.8 + i * 0.12, 59.1 + i * 0.12)} />)}
      </Cam>}
    </g>);
  } },
  // 7 · 66.9–fin · PLANO MEDIO "tú" (encapuchado azul) con recuerdos flotando; DETALLE reloj de arena/monitor;
  // PRIMER PLANO de frente iluminado por la pantalla del celular en "estás leyendo esto hoy"; empalma con el monitor.
  { at: 66.9, draw: (lt, t) => {
    const T = lt + 66.9, mem = io(T, 68.8, 69.4), dec = io(T, 70.8, 71.4), sec = T > 72.2 && T < 77.5, you = T >= 77.5, loop = io(T, 79.4, 80.1);
    return (<g><defs><Grad id="a7" stops={[[0, "#03050C"], [60, "#0C1830"], [100, "#05070C"]]} /></defs><rect width={1080} height={1920} fill="url(#a7)" />
      {!sec && !you ? <Cam t={T} k={[[66.9, 540, 1150, 0.95], [72.2, 540, 1100, 1.35]]}>
        <Stars t={t} n={60} />
        <Person x={540} y={1500} s={2.1} p={POSE.stand} rim="#9EC8FF" side={1} fill="#0E1A30" /><ellipse cx={540} cy={1050} rx={420} ry={520} fill="#3A6AB0" opacity={0.22} filter="url(#cb40)" />
        {Array.from({ length: 14 }, (_, i) => <g key={i} opacity={mem * (0.5 + 0.5 * Math.sin(t * 2 + i))}><rect x={300 + Math.cos(i * 1.7 + t * 0.3) * 330} y={850 + Math.sin(i * 2.3 + t * 0.3) * 300} width={70} height={50} rx={6} fill="#FFE2A0" opacity={0.75} /></g>)}
        {dec > 0 && [0, 1].map((i) => <path key={i} d={`M540 1460 L ${300 + i * 480} 1900`} stroke="#FFE2A0" strokeWidth={6} opacity={dec * 0.6} />)}
      </Cam> : sec ? <Cam t={T} k={[[72.2, 540, 960, 1.0], [77.5, 540, 960, 1.2]]}>
        <Clock x={540} y={800} r={260} t={T * 6} speed={1} />
        <Monitor x={540} y={1350} s={0.6} t={T} flat={T > 73.3 ? 0 : 1} />
      </Cam> : <Cam t={T} k={[[77.5, 540, 1050, 1.0], [80.1, 540, 1030, 1.08]]}>
        <rect x={-400} y={-400} width={1900} height={2900} fill="#03050A" />
        <ellipse cx={540} cy={1250} rx={420} ry={300} fill="#BFE0FF" opacity={0.25} filter="url(#cb40)" />
        <Bust x={540} y={1180} s={1.6} front hood rim="#BFE0FF" side={1} fill="#070A12" />
        <rect x={430} y={1520} width={220} height={380} rx={26} fill="#0A0E14" stroke="#BFE0FF" strokeWidth={4} /><rect x={445} y={1540} width={190} height={340} rx={16} fill="#DCEBFF" opacity={0.9} />
      </Cam>}
      {loop > 0 && <rect width={1080} height={1920} fill="#000" opacity={loop * 0.6} />}
    </g>);
  } },
];

export const { C: ZKAlma, total: ZK36_TOTAL } = makeFilm({
  worlds, W, voice: "zk36/voz.mp3", songVol: 0,
  keys: ["alma", "morir", "nueve", "biblia", "distinto", "corazon", "reloj", "historia", "polvo", "espiritu", "dios", "ausentes", "presentes", "senor", "casa", "llegaste", "hoy", "paraiso", "lazaro", "nombre", "hermanos", "tormento", "abismo", "memoria", "decisiones", "segundo", "antes"],
});
