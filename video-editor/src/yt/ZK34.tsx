import React from "react";
import d from "../../public/zk34/voz.json";
import { makeFilm, World, Cam, Person, POSE, walkPose, mix, Sea, Clouds, Moon, Sun, Stars, Rain, Embers, Ash, Dust, Beam, Lightning, flashAt, City, Ship, Whale, Fire, Grad, io, io3, kf, rnd } from "./ZKC";

// ZK34 · Jonás (9 dic.). Paleta: azul petróleo/noche + ámbar de antorchas. Tiempos = segundos de la voz.
const W = d as { w: string; s: number; e: number }[];
const NIGHT = (id: string) => <defs><Grad id={id} stops={[[0, "#020409"], [50, "#0B1B29"], [75, "#1C3443"], [100, "#04090D"]]} /></defs>;
const RIM = "#A8CBEF", AMB = "#FFB466";

const worlds: World[] = [
  // 1 · GANCHO 0–5.7: Jonás cae del barco en la tormenta; la cámara viaja con él, golpe al agua en "mar", se aleja y revela.
  { at: 0, draw: (lt, t) => {
    const fall = io3(lt, 0, 1.9), y = 520 + fall * 760;
    return (<g>{NIGHT("n1")}<rect width={1080} height={1920} fill="url(#n1)" />
      <Cam t={lt} k={[[0, 600, 560, 2.3, -6], [1.6, 560, 1080, 1.9, -3], [2.6, 540, 1000, 1.05, 0], [5.7, 540, 1060, 1.12, 0]]}>
        <Clouds t={t} o={0.75} speed={30} /><Moon x={860} y={360} r={90} o={0.7} />
        <Lightning x={300} on={flashAt(lt, 0.15) + flashAt(lt, 3.05, 0.45)} seed={2} />
        <City x={160} y={1205} s={0.18} t={t} lit={io(lt, 3.0, 3.4)} />
        <Ship x={760} y={1170} s={0.75} rock={9} t={t} />
        <Sea y={1220} t={t * 1.6} c1="#1A3646" c2="#02070A" rough={2.4} />
        {lt < 2.0 ? <Person x={600} y={y} s={0.85} p={POSE.fall} rot={20 + lt * 40} rim={RIM} side={-1} /> : null}
        {/* salpicadura en "mar" (1.96) */}
        {Array.from({ length: 36 }, (_, i) => { const k = io3(lt, 1.95, 2.9); const a = -Math.PI * (0.1 + 0.8 * rnd(i)); return k > 0 && k < 1 ? <circle key={i} cx={600 + Math.cos(a) * 260 * k} cy={1260 + Math.sin(a) * 360 * k + k * k * 300} r={3 + rnd(i + 2) * 9} fill="#DCEAF6" opacity={(1 - k) * 0.9} /> : null; })}
        {lt > 1.95 && lt < 4 ? <ellipse cx={600} cy={1262} rx={60 + (lt - 1.95) * 160} ry={12 + (lt - 1.95) * 20} fill="none" stroke="#DCEAF6" strokeWidth={4} opacity={Math.max(0, 1 - (lt - 1.95) / 2)} /> : null}
        <Rain t={t} n={150} />
      </Cam></g>);
  } },
  // 2 · 5.7–17.8: "Dios le dijo" → columna de luz; "levántate"; paneo a Nínive; estacas; cabezas en la muralla.
  { at: 5.7, draw: (lt, t) => {
    const T = lt + 5.7, rise = io(T, 6.7, 7.6), pan = io(T, 8.9, 10.4), stakes = io3(T, 14.4, 15.4), heads = io(T, 16.2, 16.9);
    return (<g><defs><Grad id="n2" stops={[[0, "#03040A"], [55, "#141A2E"], [80, "#3A1E1A"], [100, "#0A0505"]]} /></defs><rect width={1080} height={1920} fill="url(#n2)" />
      <Cam t={T} k={[[5.7, 420, 1200, 1.25], [8.8, 470, 1150, 1.15], [10.6, 1500, 1050, 0.95], [13.4, 1560, 1080, 1.0], [16.0, 1600, 1250, 1.45], [17.8, 1620, 1200, 1.6]]}>
        <Stars t={t} n={70} />
        <rect x={-400} y={-200} width={3000} height={1400} fill="transparent" />
        <Clouds t={t} o={0.45} /><g transform="translate(1500 0)"><Clouds t={t} o={0.4} /></g>
        <path d="M-300 1420 Q 300 1330 700 1400 Q 1100 1460 1500 1380 Q 2000 1300 2600 1400 L 2600 2400 L -300 2400 Z" fill="#06080C" />
        <Beam x={420} w={300} o={io(T, 5.8, 6.4) * (1 - io(T, 9.4, 10.4))} />
        <Person x={420} y={1430} s={0.95} p={mix(POSE.kneel, POSE.stand, rise)} rim={T < 9 ? "#FFE2A8" : RIM} side={1} />
        <City x={1600} y={1400} s={1.05} t={t} lit={1} />
        {/* soldados en la muralla: "el imperio más cruel" */}
        {Array.from({ length: 9 }, (_, i) => <g key={i} opacity={io(T, 11.3 + i * 0.05, 11.8 + i * 0.05)}><Person x={1150 + i * 110} y={1225} s={0.32} p={POSE.stand} rim="#FF8A4A" hood={false} /><path d={`M${1170 + i * 110} 1210 L ${1172 + i * 110} 1080`} stroke="#0A0606" strokeWidth={5} /></g>)}
        {/* estacas que se levantan en primer plano */}
        {Array.from({ length: 7 }, (_, i) => <path key={`s${i}`} d={`M${1140 + i * 110} 1500 L ${1150 + i * 110} ${1500 - stakes * (330 + rnd(i) * 120)}`} stroke="#140C08" strokeWidth={22} strokeLinecap="round" />)}
        {/* cabezas en las murallas (siluetas en picas) */}
        {Array.from({ length: 6 }, (_, i) => <g key={`h${i}`} opacity={heads}><path d={`M${1240 + i * 140} 1240 L ${1240 + i * 140} 1180`} stroke="#0A0606" strokeWidth={5} /><circle cx={1240 + i * 140} cy={1164} r={22} fill="#0A0606" stroke="#FF8A4A" strokeWidth={3} /></g>)}
        <Embers t={t} n={25} c={AMB} y0={1500} />
      </Cam></g>);
  } },
  // 3 · 17.8–28.8: Jonás da la espalda; puerto de Jope al amanecer: compra el pasaje (moneda) y el barco; ruta al revés.
  { at: 17.8, draw: (lt, t) => {
    const T = lt + 17.8, turn = io(T, 21.1, 21.9), coin = io3(T, 23.2, 23.9), map = io(T, 25.0, 25.8), route = io(T, 25.6, 28.4);
    return (<g><defs><Grad id="n3" stops={[[0, "#0A1220"], [55, "#3A2E3A"], [80, "#B06A40"], [100, "#2A140A"]]} /></defs>
      {map < 1 && <g opacity={1 - map}><rect width={1080} height={1920} fill="url(#n3)" />
        <Cam t={T} k={[[17.8, 540, 1150, 1.05], [21.0, 540, 1250, 1.2], [23.0, 700, 1300, 1.5], [25.0, 760, 1250, 1.9]]}>
          <Sun x={760} y={1180} r={120} />
          <Sea y={1260} t={t} c1="#5A4A50" c2="#120C0E" rough={0.5} line="#FFC890" />
          <Ship x={820} y={1255} s={0.7} rock={2} t={t} rim="#FFC890" />
          <path d="M-200 1330 L 560 1330 L 560 1380 L -200 1380 Z" fill="#0E0806" />
          <Person x={380} y={1330} s={0.9} p={turn < 0.5 ? POSE.back : walkPose(T * 5)} flip={turn > 0.5} rim="#FFC890" side={turn > 0.5 ? -1 : 1} />
          <Person x={620} y={1330} s={0.85} p={POSE.carry} flip rim="#FFC890" side={-1} hood={false} />
          {coin > 0 && coin < 1 ? <ellipse cx={460 + coin * 140} cy={1180 - Math.sin(coin * Math.PI) * 120} rx={12 * Math.abs(Math.cos(t * 14))} ry={12} fill="#F2D27A" /> : null}
          {coin >= 1 ? <circle cx={600} cy={1182} r={6} fill="#F2D27A" opacity={1 - io(T, 24.4, 24.9)} /> : null}
        </Cam></g>}
      {/* mapa oscuro: Jope → Tarsis (oeste, 3.500 km) contra Nínive (este) */}
      {map > 0 && <g opacity={map}><rect width={1080} height={1920} fill="#060A10" />
        <Cam t={T} k={[[25, 600, 960, 1.2], [28.8, 480, 960, 1.0]]}>
          <path d="M-200 700 Q 100 640 300 760 Q 420 820 560 780 Q 700 740 780 860 Q 860 960 1300 900 L 1300 1300 Q 800 1260 600 1200 Q 360 1140 120 1220 Q -60 1270 -200 1250 Z" fill="#101C26" stroke="#3A5A70" strokeWidth={3} />
          <circle cx={800} cy={940} r={14} fill={AMB} /><circle cx={800} cy={940} r={50} fill="url(#cFire)" opacity={0.5} />
          <circle cx={1240} cy={760} r={12} fill="#D04030" opacity={0.9} />
          <path d={`M800 940 Q 520 1010 ${800 - route * 900} ${960 + Math.sin(route * 3) * 30}`} stroke={AMB} strokeWidth={6} strokeDasharray="18 14" fill="none" />
          <path d="M800 940 Q 1000 820 1240 760" stroke="#D04030" strokeWidth={4} strokeDasharray="6 12" fill="none" opacity={0.6} />
          <Ship x={800 - route * 900} y={950} s={0.12} t={t} rim={AMB} />
        </Cam></g>}
    </g>);
  } },
  // 4 · 28.8–42.4: tormenta en el barco; carga al mar; marineros rezan; Jonás duerme abajo; "échenme al mar".
  { at: 28.8, draw: (lt, t) => {
    const T = lt + 28.8, below = T > 35.8 && T < 40.0, cargo = io3(T, 33.3, 34.3);
    return (<g>{NIGHT("n4")}<rect width={1080} height={1920} fill="url(#n4)" />
      {!below ? <Cam t={T} k={[[28.8, 540, 1100, 1.0, 0], [30.5, 540, 1150, 1.15, -4], [33.0, 560, 1150, 1.35, 4], [35.8, 540, 1180, 1.5, -3], [40.0, 540, 1150, 1.15, 3], [42.4, 520, 1120, 1.3, -2]]}>
        <Clouds t={t} o={0.8} speed={40} />
        <Lightning x={760} on={flashAt(T, 30.5, 0.5) + flashAt(T, 41.1, 0.4)} seed={5} />
        <g transform={`rotate(${Math.sin(t * 1.4) * 10} 540 1250)`}>
          <Ship x={540} y={1250} s={1.25} t={t} rock={0} />
          {[...Array(4)].map((_, i) => <Person key={i} x={260 + i * 150} y={1200} s={0.42} p={T > 34.4 ? POSE.kneel : POSE.carry} rim={RIM} side={-1} hood={false} />)}
          {T > 39.9 ? <Person x={720} y={1200} s={0.48} p={POSE.point} rim="#FFC890" side={1} /> : null}
          {[0, 1, 2].map((i) => <rect key={i} x={620 + i * 40 + cargo * (240 + i * 60)} y={1150 + cargo * cargo * (420 + i * 40)} width={46} height={40} fill="#1A120C" stroke={RIM} strokeWidth={2} transform={`rotate(${cargo * 90 * (i + 1)} ${640 + i * 40} 1170)`} opacity={1 - io(cargo, 0.9, 1)} />)}
        </g>
        <Sea y={1300} t={t * 2} c1="#1A3646" c2="#02070A" rough={3} />
        <Rain t={t} n={170} slant={-24} />
      </Cam> : (
        // bajo cubierta: linterna que se balancea, Jonás dormido
        <Cam t={T} k={[[35.8, 540, 1200, 1.3], [38.4, 540, 1240, 1.55], [40.0, 560, 1220, 1.4]]}>
          <rect width={1080} height={1920} fill="#0A0806" />
          {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M-100 ${980 + i * 70} L 1180 ${980 + i * 70}`} stroke="#1A120C" strokeWidth={6} />)}
          <g transform={`rotate(${Math.sin(t * 1.6) * 18} 540 860)`}><path d="M540 860 L 540 1000" stroke="#1A120C" strokeWidth={3} /><circle cx={540} cy={1010} r={16} fill="#FFC070" /><circle cx={540} cy={1010} r={260} fill="url(#cFire)" opacity={0.45} /></g>
          <Person x={430} y={1340} s={0.9} p={POSE.lie} rim="#FFC890" side={-1} rot={0} />
          {T > 38.5 ? <Person x={720} y={1340} s={0.9} p={mix(POSE.stand, POSE.angry, io(T, 38.5, 38.9))} flip rim="#FFC890" side={-1} hood={false} /> : null}
        </Cam>)}
    </g>);
  } },
  // 5 · 42.4–49.8: lo tiran; el mar se calma; el gran pez sube desde lo hondo y se lo traga; tres días en la oscuridad.
  { at: 42.4, draw: (lt, t) => {
    const T = lt + 42.4, calm = io(T, 43.5, 44.4), up = io3(T, 44.9, 45.9), close = io(T, 45.85, 46.3), dark = io(T, 46.3, 46.8);
    return (<g><defs><Grad id="n5" stops={[[0, "#03080C"], [40, "#0E2A38"], [100, "#010305"]]} /></defs><rect width={1080} height={1920} fill="url(#n5)" />
      {dark < 1 && <Cam t={T} k={[[42.4, 540, 900, 1.0], [44.6, 540, 1100, 1.0], [46.0, 540, 1250, 1.25], [46.6, 540, 1250, 1.5]]}>
        <Moon x={760} y={300} r={90} o={calm} />
        <Sea y={520} t={t} c1="#1E4050" c2="#06141C" rough={3 * (1 - calm) + 0.3} />
        {/* rayos de luna bajo el agua */}
        {[0, 1, 2].map((i) => <path key={i} d={`M${620 + i * 90} 520 L ${520 + i * 140} 1900 L ${580 + i * 140} 1900 Z`} fill="#9EC4FF" opacity={0.06 * calm} />)}
        <Person x={560} y={760 + io(T, 42.5, 46) * 360} s={0.75} p={POSE.armsUp} rot={180} rim={RIM} side={1} op={1 - close} />
        {Array.from({ length: 20 }, (_, i) => <circle key={i} cx={540 + (rnd(i) - 0.5) * 200} cy={1000 - ((t * 120 + rnd(i + 1) * 600) % 600)} r={2 + rnd(i + 2) * 6} fill="none" stroke="#BCD6F2" strokeWidth={1.5} opacity={0.5} />)}
        <Whale x={560} y={2300 - up * 900} s={1.15} rot={-80} open={1 - close} />
      </Cam>}
      {/* vientre: oscuridad roja con costillas; la luz late tres veces (tres días) */}
      {dark > 0 && <g opacity={dark}><rect width={1080} height={1920} fill="#0A0303" />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${-100 + i * 0} ${600 + i * 150} Q 540 ${480 + i * 150} 1180 ${600 + i * 150}`} stroke="#2A0E0C" strokeWidth={28} fill="none" />)}
        <Person x={540} y={1360} s={1.0} p={POSE.kneel} rim="#C84A3A" side={1} op={0.95} />
        <circle cx={540} cy={1100} r={600} fill="#B03A28" opacity={0.15 * Math.max(0, Math.sin(Math.max(0, T - 46.8) * Math.PI * 1.5))} filter="url(#cb40)" />
      </g>}
    </g>);
  } },
  // 6 · 49.8–54.8: analogía: un hombre de hoy frente a quien le destruyó la vida; el suelo se vuelve agua negra y se hunde.
  { at: 49.8, draw: (lt, t) => {
    const T = lt + 49.8, sink = io(T, 53.1, 54.6), other = io(T, 51.5, 52.2);
    return (<g><rect width={1080} height={1920} fill="#0A0E14" />
      <Cam t={T} k={[[49.8, 560, 1120, 1.5], [52.5, 580, 1150, 1.65], [54.8, 420, 1300, 1.8]]}>
        <rect x={160} y={600} width={300} height={600} fill="#0E1620" /><rect x={180} y={620} width={260} height={560} fill="#1A2E40" opacity={0.6} />
        <Beam x={310} w={260} o={0.8} c="url(#cBeam)" /><circle cx={560} cy={1150} r={520} fill="url(#cCold)" opacity={0.25} />
        <Person x={330} y={1300 + sink * 300} s={0.95} p={mix(POSE.stand, POSE.armsUp, sink)} rim="#9EC4FF" side={1} hood={false} />
        <Person x={790} y={1300} s={1.0} p={POSE.stand} flip rim="#FF6A4A" side={-1} hood={false} op={other} />
        <rect x={-200} y={1300} width={1500} height={900} fill="#020406" />
        <path d={`M-200 ${1300} ${Array.from({ length: 20 }, (_, i) => `L ${-200 + i * 80} ${1300 + Math.sin(t * 2 + i) * 6 * sink}`).join(" ")} L 1400 1300`} stroke="#6A8AA8" strokeWidth={2} opacity={0.5 * sink} fill="none" />
      </Cam></g>);
  } },
  // 7 · 54.8–68.4: escupido en la playa; camina a Nínive; predica; 40 días; la ciudad se arrodilla; el rey en ceniza.
  { at: 54.8, draw: (lt, t) => {
    const T = lt + 54.8, inCity = T > 57.6, kneel = io(T, 63.6, 64.8), king = io(T, 65.8, 66.6);
    return (<g><defs><Grad id="n7" stops={[[0, "#141C2E"], [50, "#5A3A3A"], [78, "#D08A50"], [100, "#2A1408"]]} /></defs><rect width={1080} height={1920} fill="url(#n7)" />
      {!inCity ? <Cam t={T} k={[[54.8, 540, 1250, 1.2], [57.6, 600, 1200, 1.0]]}>
        <Sun x={540} y={1150} r={130} />
        <Sea y={1240} t={t} c1="#6A5050" c2="#1A1010" rough={0.4} line="#FFC890" />
        <path d="M-200 1360 Q 540 1300 1300 1360 L 1300 2000 L -200 2000 Z" fill="#1A120C" />
        <Whale x={1050} y={1400} s={0.55} rot={-10} open={1 - io(T, 55.9, 56.3)} rim="#FFC890" />
        <Person x={500 + io(T, 55.4, 57.6) * -160} y={1370 - (1 - io3(T, 55.3, 55.9)) * 200} s={0.8} p={T < 56.4 ? POSE.lie : walkPose(T * 5)} flip rim="#FFC890" side={-1} />
      </Cam> : <Cam t={T} k={[[57.6, 540, 1150, 1.15], [60.2, 540, 1000, 1.0], [63.5, 540, 1150, 0.95], [65.6, 760, 1200, 1.35], [68.4, 760, 1180, 1.45]]}>
        <City x={540} y={1060} s={1.4} t={t} lit={0.7} />
        <path d="M-300 1060 L 1400 1060 L 1400 2000 L -300 2000 Z" fill="#120A08" />
        {/* el sol se mueve: 40 días */}
        <circle cx={540 + Math.cos(T * 2) * 700} cy={760 - Math.abs(Math.sin(T * 2)) * 400} r={30} fill="#FFE2A0" opacity={io(T, 60.3, 60.8) * (1 - io(T, 62.6, 63.1))} />
        <Person x={540} y={1230} s={0.9} p={T < 58.6 ? walkPose(T * 5) : mix(POSE.stand, POSE.raise, io(T, 58.7, 59.2))} rim="#FFC890" side={1} />
        {Array.from({ length: 26 }, (_, i) => <Person key={i} x={80 + (i % 13) * 76 + (i > 12 ? 38 : 0)} y={1350 + (i > 12 ? 80 : 0)} s={0.42} p={mix(POSE.stand, POSE.kneel, io(kneel, i * 0.02, i * 0.02 + 0.5))} rim="#FFB070" side={1} op={io(T, 62.8, 63.4)} hood={i % 3 !== 0} />)}
        <g opacity={io(T, 65.5, 65.9)}><Person x={860} y={1240} s={0.7} p={mix(POSE.stand, POSE.kneel, king)} rim="#FFD070" side={-1} hood={false} />
          <path d={`M${840} ${1000 + king * 210} l 12 -24 l 12 18 l 12 -18 l 12 24 z`} fill="#E8C060" /></g>
        {king > 0 && <Ash t={t} n={50} />}
      </Cam>}
    </g>);
  } },
  // 8 · 68.4–82.6: Jonás enojado en la colina; confiesa; luz dorada que cae sobre la ciudad; él en sombra.
  { at: 68.4, draw: (lt, t) => {
    const T = lt + 68.4, angry = io(T, 70.3, 70.8), look = io(T, 71.5, 72.2), mercy = io(T, 75.8, 77.0), darkC = io(T, 77.8, 78.5) * (1 - io(T, 80.0, 80.6)), gold = io(T, 80.4, 81.8);
    return (<g><defs><Grad id="n8" stops={[[0, "#0A0E1A"], [50, "#3A2030"], [80, "#B05A30"], [100, "#1A0A06"]]} /></defs><rect width={1080} height={1920} fill="url(#n8)" />
      <Cam t={T} k={[[68.4, 350, 1250, 1.4], [71.4, 360, 1200, 1.25], [75.5, 600, 1100, 0.95], [78.0, 760, 1150, 1.1], [82.6, 640, 1150, 0.95]]}>
        <Clouds t={t} warm o={0.35} />
        <Beam x={900} w={420} o={mercy} />
        <City x={860} y={1240} s={0.8} t={t} lit={1 - darkC * 0.8} gold={gold} />
        <path d="M-300 1450 Q 200 1240 520 1330 Q 700 1380 1400 1360 L 1400 2000 L -300 2000 Z" fill="#0A0605" />
        <path d="M120 1300 L 120 1150 M 300 1290 L 300 1140 M 90 1150 Q 210 1080 330 1140" stroke="#0A0605" strokeWidth={12} fill="none" />
        <Person x={210} y={1310} s={0.85} p={mix(mix(POSE.stand, POSE.angry, angry), POSE.raise, look * 0.6)} rim={angry > 0.5 && look < 0.5 ? "#FF5A3A" : "#FFC890"} side={1} />
        <rect x={-300} y={-200} width={1700} height={2400} fill="#000" opacity={darkC * 0.35} />
      </Cam></g>);
  } },
  // 9 · 82.6–fin: la pregunta sin respuesta: la cámara sube sobre la ciudad llena de luces; vuelve a Jonás; empalma con la tormenta.
  { at: 82.6, draw: (lt, t) => {
    const T = lt + 82.6, endStorm = io(T, 95.6, 96.4);
    return (<g><defs><Grad id="n9" stops={[[0, "#020409"], [60, "#0C1828"], [100, "#1A1008"]]} /></defs><rect width={1080} height={1920} fill="url(#n9)" />
      <Cam t={T} k={[[82.6, 540, 1200, 1.3], [86.0, 540, 1100, 1.0], [89.5, 540, 1300, 0.7], [90.4, 300, 1250, 1.2], [93.0, 320, 1230, 1.35], [96.4, 340, 1220, 1.55]]}>
        <Stars t={t} n={110} />
        <Moon x={780} y={420} r={80} o={0.8} />
        {/* ciudad enorme de luces (más de 120.000 personas) */}
        <path d="M-600 1300 L 1700 1300 L 1700 2400 L -600 2400 Z" fill="#06070A" />
        {Array.from({ length: 420 }, (_, i) => <circle key={i} cx={-500 + rnd(i) * 2100} cy={1320 + Math.pow(rnd(i + 7), 1.6) * 700} r={1.5 + rnd(i + 3) * 2.5} fill={rnd(i + 5) > 0.3 ? "#FFB466" : "#FFE2A0"} opacity={io(T, 86.0 + rnd(i) * 3, 86.6 + rnd(i) * 3) * (0.6 + 0.4 * Math.sin(t * 2 + i))} />)}
        <path d="M-200 1300 Q 200 1180 420 1250 L 520 1300 Z" fill="#05060A" />
        <Person x={300} y={1262} s={0.7} p={POSE.stand} rim={T > 92.4 ? "#FFE2A8" : RIM} side={1} op={io(T, 89.8, 90.4)} />
        <Beam x={300} w={220} o={io(T, 92.4, 93.4) * 0.8} />
      </Cam>
      {/* empalme con el inicio: tormenta */}
      {endStorm > 0 && <g opacity={endStorm}>{NIGHT("n1b")}<rect width={1080} height={1920} fill="url(#n1b)" /><Rain t={t} n={150} /></g>}
    </g>);
  } },
];

export const { C: ZKJonasCine, total: ZK34_TOTAL } = makeFilm({
  worlds, W, voice: "zk34/voz.mp3", songAt: 0, songVol: 0.26,
  keys: ["jonas", "ninive", "mar", "miedo", "cruel", "enemigos", "tarsis", "contraria", "tormenta", "duerme", "pez", "traga", "oscuridad", "perdonar", "hundirte", "arrepiente", "ceniza", "enoja", "clemente", "misericordioso", "perdonara", "compasion", "huia"],
});
