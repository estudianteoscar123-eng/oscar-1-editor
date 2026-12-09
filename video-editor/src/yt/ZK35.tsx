import React from "react";
import d from "../../public/zk35/voz.json";
import { makeFilm, World, Cam, Person, POSE, walkPose, mix, Clouds, Sun, Moon, Stars, Embers, Dust, Beam, Fire, Smoke, Altar, Sheep, Grad, io, io3, rnd } from "./ZKC";

// ZK35 · Caín y Abel (9 dic.). Paleta: ocre/ámbar de atardecer + carmesí; noche azul para el aviso de Dios.
const W = d as { w: string; s: number; e: number }[];
const DUSK = (id: string) => <defs><Grad id={id} stops={[[0, "#0E0A14"], [45, "#3A1E22"], [72, "#A0542C"], [88, "#E09A50"], [100, "#2A1408"]]} /></defs>;
const WARM = "#FFC27A", CRIM = "#FF5A3A";
const ground = (y: number, c = "#0E0806") => <path d={`M-600 ${y} Q 200 ${y - 70} 540 ${y - 30} Q 900 ${y + 10} 1700 ${y - 60} L 1700 2600 L -600 2600 Z`} fill={c} />;
const Fruit: React.FC<{ x: number; y: number; r?: number; bad?: boolean }> = ({ x, y, r = 22, bad }) => <g><circle cx={x} cy={y} r={r} fill={bad ? "#4A3A20" : "#C8402A"} /><circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.3} fill="#FFF" opacity={bad ? 0.05 : 0.25} /></g>;

const worlds: World[] = [
  // 1 · GANCHO 0–5.6: plano detalle de las manos de Caín soltando la fruta en su altar; la cámara se aleja y revela
  // los dos altares: el humo de Abel sube recto, el de Caín se cae por el suelo; se acerca a Caín mirando.
  { at: 0, draw: (lt, t) => {
    const drop = io3(lt, 0.1, 0.8), fireDie = io(lt, 0.6, 1.6);
    return (<g>{DUSK("c1")}<rect width={1080} height={1920} fill="url(#c1)" />
      <Cam t={lt} k={[[0, 300, 1290, 3.0], [1.4, 300, 1270, 2.6], [2.8, 540, 1200, 1.0], [4.2, 360, 1150, 1.5], [5.6, 330, 1130, 1.7]]}>
        <Clouds t={t} warm o={0.35} />
        <Sun x={600} y={1080} r={140} />
        {ground(1380)}
        <Altar x={780} y={1380} s={0.9} />
        <Fire x={780} y={1220} s={0.8} t={t} />
        <Smoke x={780} y={1100} t={t} up={1} c="#E8D0B0" o={0.55} />
        <Beam x={780} w={160} o={0.35} />
        <Altar x={300} y={1380} s={0.9} />
        <Fire x={300} y={1220} s={0.8} t={t} dying={fireDie} />
        <Smoke x={300} y={1230} t={t} up={-1} dir={-0.6} c="#6A5A50" o={0.6} />
        {[0, 1, 2].map((i) => <Fruit key={i} x={280 + i * 22} y={1150 - 140 * (1 - drop) + i * 6} r={18} bad={i !== 1} />)}
        <Person x={130} y={1385} s={0.9} p={mix(POSE.carry, POSE.stand, io(lt, 0.9, 1.6))} rim={WARM} side={1} hood={false} />
        <Person x={960} y={1385} s={0.9} p={POSE.kneel} flip rim="#FFE2A8" side={-1} hood={false} />
        <Embers t={t} n={20} c={WARM} y0={1400} />
      </Cam></g>);
  } },
  // 2 · 5.6–14.4: el campo: Caín agricultor con su azada; paneo a Abel con sus ovejas; los dos caminan con su ofrenda.
  { at: 5.6, draw: (lt, t) => {
    const T = lt + 5.6, walk = T > 12.6;
    return (<g>{DUSK("c2")}<rect width={1080} height={1920} fill="url(#c2)" />
      <Cam t={T} k={[[5.6, 540, 1150, 0.9], [8.6, 360, 1250, 1.35], [10.6, 380, 1250, 1.35], [11.4, 1300, 1250, 1.35], [12.6, 1300, 1230, 1.3], [14.4, 840, 1150, 0.85]]}>
        <Clouds t={t} warm o={0.3} /><g transform="translate(1100 0)"><Clouds t={t} warm o={0.3} /></g>
        <Sun x={900} y={1050} r={150} />
        {ground(1380)}
        {/* surcos y trigo de Caín */}
        {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-200 + i * 30} 1400 q 6 -${60 + rnd(i) * 40} ${Math.sin(t * 2 + i) * 8} -${90 + rnd(i) * 50}`} stroke="#3A2410" strokeWidth={4} fill="none" />)}
        <Person x={walk ? 380 + (T - 12.6) * 120 : 380} y={1390} s={0.95} p={walk ? walkPose(T * 5) : mix(POSE.stand, POSE.raise, (Math.sin(T * 4) + 1) / 2)} rim={WARM} side={1} hood={false} />
        {!walk && <path d={`M${380 + 40} ${1390 - 260} L ${380 + 120} ${1390 - 120 + Math.sin(T * 4) * 60}`} stroke="#1A120A" strokeWidth={8} />}
        {/* Abel y sus ovejas */}
        {Array.from({ length: 6 }, (_, i) => <Sheep key={i} x={1150 + (i % 3) * 130 + (walk ? -(T - 12.6) * 60 : 0)} y={1400 + Math.floor(i / 3) * 40} s={0.55} flip={i % 2 === 0} rim={WARM} />)}
        <Person x={walk ? 1300 - (T - 12.6) * 120 : 1300} y={1395} s={0.95} p={walk ? walkPose(T * 5 + 1) : POSE.stand} flip rim="#FFE2A8" side={-1} hood={false} />
        <path d={`M${(walk ? 1300 - (T - 12.6) * 120 : 1300) - 70} 1395 L ${(walk ? 1300 - (T - 12.6) * 120 : 1300) - 90} 1080`} stroke="#1A120A" strokeWidth={7} />
        <Dust t={t} n={40} c={WARM} cx={800} cy={1150} r={700} />
      </Cam></g>);
  } },
  // 3 · 14.4–26.5: las dos ofrendas: Abel elige el cordero mejor (luz dorada); Caín aparta lo mejor y pone lo de abajo.
  { at: 14.4, draw: (lt, t) => {
    const T = lt + 14.4, cain = T > 19.9, aside = io(T, 23.0, 23.9), bad = io(T, 24.8, 25.6);
    return (<g>{DUSK("c3")}<rect width={1080} height={1920} fill="url(#c3)" />
      {!cain ? <Cam t={T} k={[[14.4, 560, 1250, 1.3], [17.0, 600, 1240, 1.6], [19.9, 640, 1230, 1.8]]}>
        <Sun x={700} y={1050} r={120} />
        {ground(1400)}
        <Beam x={640} w={200} o={io(T, 17.4, 18.4)} />
        <Person x={440} y={1405} s={1.0} p={POSE.carry} rim="#FFE2A8" side={1} hood={false} />
        <Sheep x={640} y={1395} s={1.0} rim="#FFE8B0" c="#F4EEE2" />
        {[0, 1, 2].map((i) => <Sheep key={i} x={880 + i * 110} y={1420} s={0.55} rim={WARM} c="#9A9088" />)}
      </Cam> : <Cam t={T} k={[[19.9, 520, 1250, 1.4], [22.8, 540, 1260, 2.0], [26.5, 520, 1260, 2.2]]}>
        <Sun x={500} y={1060} r={110} o={0.8} />
        {ground(1400, "#0C0705")}
        <Person x={340} y={1405} s={1.0} p={mix(POSE.stand, POSE.point, aside)} rim={WARM} side={1} hood={false} />
        {/* canasta */}
        <path d="M470 1400 L 610 1400 L 630 1330 L 450 1330 Z" fill="#2A1A0C" stroke={WARM} strokeWidth={2} />
        {Array.from({ length: 5 }, (_, i) => <Fruit key={i} x={480 + i * 34} y={1320 - (i % 2) * 14} r={16} bad />)}
        {/* la fruta mejor la aparta detrás de él */}
        <g transform={`translate(${-aside * 250} ${-Math.sin(aside * Math.PI) * 60})`}><Fruit x={540} y={1250} r={28} /></g>
        {bad > 0 && <Fruit x={540} y={1270 + (1 - bad) * -60} r={15} bad />}
      </Cam>}
    </g>);
  } },
  // 4 · 26.5–35.5: analogía: gasolinera de noche; bolsa de regalo comprada a la carrera; la puerta de la fiesta; la cara baja.
  { at: 26.5, draw: (lt, t) => {
    const T = lt + 26.5, party = T > 30.2, give = io(T, 31.3, 32.2), down = io(T, 33.4, 34.4);
    return (<g><defs><Grad id="c4" stops={[[0, "#05070C"], [70, "#101828"], [100, "#06080C"]]} /></defs><rect width={1080} height={1920} fill="url(#c4)" />
      {!party ? <Cam t={T} k={[[26.5, 540, 1150, 1.0], [30.2, 520, 1200, 1.35]]}>
        <rect x={160} y={820} width={760} height={50} fill="#C8D8E8" opacity={0.9} />
        <rect x={160} y={870} width={760} height={30} fill="#5A6A7A" />
        <path d="M160 900 L 920 900 L 1200 1900 L -100 1900 Z" fill="#9EC4FF" opacity={0.08} />
        {[260, 820].map((x) => <rect key={x} x={x} y={900} width={24} height={500} fill="#20262E" />)}
        <rect x={420} y={1000} width={240} height={400} fill="#1A222C" /><rect x={440} y={1020} width={200} height={300} fill="#C8E0F0" opacity={0.35} />
        <Person x={540 + io(T, 28.4, 30.0) * 300} y={1420} s={0.9} p={T > 28.4 ? walkPose(T * 6) : POSE.stand} rim="#BFE0FF" side={-1} hood={false} />
        <rect x={588 + io(T, 28.4, 30.0) * 300} y={1300} width={40} height={50} fill="#C83A3A" opacity={io(T, 28.0, 28.4)} />
        <rect x={-200} y={1420} width={1500} height={600} fill="#06080A" />
      </Cam> : <Cam t={T} k={[[30.2, 540, 1200, 1.2], [32.5, 560, 1180, 1.55], [35.5, 700, 1120, 1.9]]}>
        <rect x={560} y={800} width={360} height={620} fill="#3A2210" /><rect x={580} y={820} width={320} height={600} fill="#F2B060" opacity={0.85} />
        <circle cx={740} cy={1050} r={500} fill="url(#cFire)" opacity={0.35} />
        <Person x={440} y={1425} s={1.0} p={mix(POSE.stand, POSE.point, give)} rim="#FFC890" side={1} hood={false} />
        <rect x={510 + give * 120} y={1270} width={44} height={56} fill="#C83A3A" />
        <Person x={740} y={1425} s={1.0} p={{ ...POSE.stand, hd: down * 30 }} flip rim="#FFE2A8" side={1} hood={false} />
        <rect x={-200} y={1425} width={1500} height={600} fill="#0A0806" />
      </Cam>}
    </g>);
  } },
  // 5 · 35.5–43.4: Dios mira a Abel (luz); el fuego de Caín muere; Caín se levanta furioso (holandés); todo se oscurece.
  { at: 35.5, draw: (lt, t) => {
    const T = lt + 35.5, die = io(T, 37.5, 38.5), rage = io(T, 39.6, 40.2), dim = io(T, 41.0, 43.0);
    return (<g>{DUSK("c5")}<rect width={1080} height={1920} fill="url(#c5)" />
      <Cam t={T} k={[[35.5, 780, 1150, 1.3], [37.4, 540, 1150, 0.95], [39.6, 330, 1180, 1.4, 0], [41.0, 330, 1150, 1.7, -7], [43.4, 330, 1120, 1.9, -9]]}>
        <Clouds t={t} warm o={0.3} />
        {ground(1380)}
        <Beam x={780} w={200} o={io(T, 35.8, 36.6)} />
        <Altar x={780} y={1380} s={0.9} /><Fire x={780} y={1220} s={0.8} t={t} /><Smoke x={780} y={1100} t={t} up={1} c="#F0DCC0" o={0.55} />
        <Altar x={300} y={1380} s={0.9} rim={CRIM} /><Fire x={300} y={1220} s={0.8} t={t} dying={0.5 + die * 0.5} o={1 - die * 0.7} /><Smoke x={300} y={1230} t={t} up={-1} dir={-0.6} c="#5A4A44" o={0.6} />
        <Person x={150} y={1385} s={0.95} p={mix(POSE.stand, POSE.angry, rage)} rim={rage > 0.4 ? CRIM : WARM} side={1} hood={false} />
        <Person x={960} y={1385} s={0.9} p={POSE.kneel} flip rim="#FFE2A8" side={-1} hood={false} />
        <rect x={-600} y={-300} width={2400} height={2800} fill="#000" opacity={dim * 0.55} />
      </Cam></g>);
  } },
  // 6 · 43.4–58.9: noche: Caín solo en una roca; la luz de Dios va a buscarlo; detrás aparece una puerta de piedra con
  // una fiera agazapada (ojos rojos) que se estira hacia él; la luz la empuja atrás.
  { at: 43.4, draw: (lt, t) => {
    const T = lt + 43.4, come = io(T, 45.4, 47.0), door = io(T, 51.8, 53.0), beast = io(T, 53.8, 54.6), reach = io(T, 55.3, 56.2) * (1 - io(T, 57.4, 58.2));
    return (<g><defs><Grad id="c6" stops={[[0, "#020309"], [60, "#0C1426"], [100, "#05070C"]]} /></defs><rect width={1080} height={1920} fill="url(#c6)" />
      <Cam t={T} k={[[43.4, 540, 1200, 1.0], [47.0, 520, 1220, 1.2], [51.6, 600, 1200, 1.0], [54.5, 760, 1150, 1.35], [56.2, 560, 1200, 1.2], [58.9, 480, 1220, 1.35]]}>
        <Stars t={t} n={90} />
        <Moon x={260} y={360} r={70} o={0.6} />
        {ground(1400, "#05060A")}
        <path d="M300 1400 Q 340 1300 470 1310 Q 560 1320 580 1400 Z" fill="#0A0C12" stroke="#5A6A88" strokeWidth={2} />
        <Person x={440} y={1330} s={0.95} p={POSE.sit} rim={T > 46 ? "#FFE2A8" : "#7A90B8"} side={-1} hood={false} />
        {/* luz que llega */}
        <g transform={`translate(${-500 + come * 700} 0)`}><Beam x={340} w={220} o={come * (1 - io(T, 57.8, 58.9) * 0.3)} /></g>
        {/* puerta de piedra y la fiera */}
        <g opacity={door}>
          <path d="M760 1400 L 760 980 Q 860 900 960 980 L 960 1400" fill="#020203" stroke="#3A2E2E" strokeWidth={22} />
          <g transform={`translate(${-reach * 180} 0)`} opacity={beast}>
            <path d={`M800 1400 Q 820 ${1280 - reach * 40} 880 ${1270 - reach * 30} Q 950 1260 940 1400 Z`} fill="#000" />
            <circle cx={850} cy={1290 - reach * 30} r={6} fill="#FF2A1A" /><circle cx={878} cy={1290 - reach * 30} r={6} fill="#FF2A1A" />
            <circle cx={864} cy={1290 - reach * 30} r={50} fill="#FF2A1A" opacity={0.15} filter="url(#cb8)" />
            {reach > 0 && <path d={`M820 1380 Q ${700 - reach * 60} 1360 ${640 - reach * 40} ${1330}`} stroke="#000" strokeWidth={18} strokeLinecap="round" fill="none" />}
          </g>
        </g>
      </Cam></g>);
  } },
  // 7 · 58.9–74.8: el aviso; la puerta; Caín la cruza; el campo al atardecer; la piedra en alto; golpe a negro;
  // Abel en el suelo y el viento en la hierba; la cámara sube.
  { at: 58.9, draw: (lt, t) => {
    const T = lt + 58.9, enter = io(T, 63.2, 64.6), field = T > 64.8, raise = io(T, 66.0, 66.8), black = T > 66.9 && T < 67.9, after = T >= 67.9;
    return (<g>
      {!field ? (<g><defs><Grad id="c7a" stops={[[0, "#020309"], [100, "#06080E"]]} /></defs><rect width={1080} height={1920} fill="url(#c7a)" />
        <Cam t={T} k={[[58.9, 700, 1200, 1.1], [61.6, 800, 1180, 1.5], [64.8, 860, 1200, 2.4]]}>
          <Beam x={500} w={200} o={(Math.sin(T * 9) > 0 ? 0.7 : 0.45) * (1 - enter)} />
          <path d="M760 1400 L 760 980 Q 860 900 960 980 L 960 1400" fill="#020203" stroke="#3A2E2E" strokeWidth={22} />
          <path d="M-300 1400 L 1400 1400 L 1400 2200 L -300 2200 Z" fill="#05060A" />
          <Person x={520 + enter * 340} y={1400} s={0.95} p={T > 62.6 ? walkPose(T * 4) : POSE.stand} rim={CRIM} side={1} hood={false} op={1 - io(T, 64.2, 64.7)} />
        </Cam></g>)
        : black ? <rect width={1080} height={1920} fill="#000" />
        : (<g>{DUSK("c7b")}<rect width={1080} height={1920} fill="url(#c7b)" />
          <Cam t={T} k={after ? [[67.9, 540, 1380, 1.6], [71.0, 540, 1300, 1.1], [74.8, 540, 1000, 0.75]] : [[64.8, 540, 1200, 1.0], [66.2, 420, 1180, 1.5, -6], [66.9, 420, 1150, 1.8, -10]]}>
            <Clouds t={t} warm o={0.35} />
            <Sun x={760} y={1120} r={130} o={after ? 0.7 : 1} />
            {ground(1400)}
            {Array.from({ length: 60 }, (_, i) => <path key={i} d={`M${-200 + i * 26} 1410 q ${Math.sin(t * 2 + i) * 14} -40 ${Math.sin(t * 2 + i) * 22} -${60 + rnd(i) * 40}`} stroke="#2A1A0C" strokeWidth={4} fill="none" />)}
            {!after ? (<g>
              <Person x={360} y={1405} s={1.0} p={mix(walkPose(T * 4), POSE.raise, raise)} rim={CRIM} side={1} hood={false} />
              <ellipse cx={360 + 60} cy={1405 - 330 - raise * 60} rx={26} ry={20} fill="#1A1410" opacity={raise} />
              <Person x={600} y={1405} s={1.0} p={walkPose(T * 4 + 2)} rim="#FFE2A8" side={1} hood={false} />
            </g>) : (<g>
              <Person x={540} y={1420} s={1.0} p={POSE.lie} rim="#FFE2A8" side={1} hood={false} />
              <path d="M600 1430 Q 700 1440 820 1430" stroke="#5A0A08" strokeWidth={10} opacity={0.6} filter="url(#cb4)" />
            </g>)}
            <Dust t={t} n={30} c={WARM} cx={540} cy={1200} r={600} />
          </Cam></g>)}
    </g>);
  } },
  // 8 · 74.8–86.3: "¿dónde está tu hermano?" luz desde arriba sobre Caín solo; le da la espalda; callback de los altares.
  { at: 74.8, draw: (lt, t) => {
    const T = lt + 74.8, turn = io(T, 78.4, 79.2), alt = T > 81.9;
    return (<g><defs><Grad id="c8" stops={[[0, "#05030A"], [60, "#1E0E18"], [100, "#0A0505"]]} /></defs><rect width={1080} height={1920} fill="url(#c8)" />
      {!alt ? <Cam t={T} k={[[74.8, 540, 1150, 1.0], [77.3, 540, 1200, 1.35], [79.6, 560, 1230, 1.6], [81.9, 540, 1250, 1.7]]}>
        {ground(1400, "#07040A")}
        <Beam x={540} w={260} o={io(T, 75.9, 76.6)} />
        <Person x={540} y={1405} s={1.0} p={turn > 0.5 ? POSE.back : mix(POSE.stand, POSE.raise, io(T, 76.2, 76.9) * 0.5)} flip={turn > 0.5} rim={turn > 0.5 ? CRIM : "#FFE2A8"} side={1} hood={false} />
      </Cam> : <Cam t={T} k={[[81.9, 780, 1150, 1.5], [83.6, 780, 1150, 1.5], [84.1, 300, 1180, 1.5], [86.3, 300, 1200, 1.7]]}>
        {DUSK("c8b")}<rect x={-600} y={-300} width={2400} height={2800} fill="url(#c8b)" />
        {ground(1380)}
        <Altar x={780} y={1380} s={0.9} /><Fire x={780} y={1220} s={0.8} t={t} /><Smoke x={780} y={1100} t={t} up={1} c="#F0DCC0" o={0.6} /><Beam x={780} w={180} o={0.6} />
        <Altar x={300} y={1380} s={0.9} rim={CRIM} /><Fire x={300} y={1220} s={0.8} t={t} dying={0.7} o={0.6} /><Smoke x={300} y={1230} t={t} up={-1} dir={-0.6} c="#5A4A44" o={0.6} />
      </Cam>}
    </g>);
  } },
  // 9 · 86.3–fin: las manos de Caín (callback del gancho); el pecho con una brasa oscura; la luz que aun así llega.
  { at: 86.3, draw: (lt, t) => {
    const T = lt + 86.3, heart = io(T, 89.0, 89.9), light = io(T, 91.6, 92.8), loop = io(T, 93.6, 94.4);
    return (<g>{DUSK("c9")}<rect width={1080} height={1920} fill="url(#c9)" />
      <Cam t={T} k={[[86.3, 300, 1270, 2.6], [88.4, 280, 1240, 2.4], [89.2, 150, 1260, 2.6], [91.4, 200, 1180, 1.8], [94.4, 300, 1150, 1.5]]}>
        <Sun x={600} y={1080} r={140} o={0.8} />
        {ground(1380)}
        <Altar x={300} y={1380} s={0.9} rim={CRIM} />
        {[0, 1, 2].map((i) => <Fruit key={i} x={280 + i * 22} y={1150 + i * 6} r={18} bad={i !== 1} />)}
        <Person x={140} y={1385} s={0.9} p={POSE.stand} rim={light > 0.3 ? "#FFE2A8" : WARM} side={1} hood={false} />
        <circle cx={140} cy={1385 - 112} r={10 + heart * 6} fill={CRIM} opacity={heart * (0.6 + 0.4 * Math.sin(t * 6))} />
        <circle cx={140} cy={1385 - 112} r={60} fill={CRIM} opacity={heart * 0.25} filter="url(#cb8)" />
        <Beam x={140} w={240} o={light} />
        <Embers t={t} n={18} c={WARM} y0={1400} />
      </Cam>
      {loop > 0 && <rect width={1080} height={1920} fill="#000" opacity={loop * 0.5} />}
    </g>);
  } },
];

export const { C: ZKCainCine, total: ZK35_TOTAL } = makeFilm({
  worlds, W, voice: "zk35/voz.mp3", songAt: 20, songVol: 0.26,
  keys: ["cain", "abel", "rechazo", "ofrenda", "manos", "pista", "agricultor", "pastor", "mejor", "gordo", "tierra", "primero", "regalo", "agrado", "enfurece", "buscarlo", "enojado", "pecado", "puerta", "fiera", "dominarlo", "crimen", "abre", "mata", "envidia", "hermanos", "hermano", "guardian", "fe", "cumplir", "corazon"],
});
