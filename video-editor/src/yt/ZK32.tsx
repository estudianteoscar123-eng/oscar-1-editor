import React from "react";
import dv from "../../public/zk32/voz.json";
import { io, rnd, RED } from "./ZK17";
import { Scroll } from "./ZK27";
import { makeZK, loadWords, finderExact, Shot } from "./ZKEngine";
import { WDefs, Sky, Hills, Rays, Hood, Glow, Appear, GoldWord, Embers, pop } from "./ZKW";

// ZK · ¿LOS CREMADOS PUEDEN RESUCITAR? (8 dic.) — clon del método de las referencias: 6 escenarios largos con la
// cámara siempre viajando, cosas que aparecen en cada palabra clave, personaje fijo encapuchado, fundidos (sin cortes
// bruscos ni destellos). Validado: 2,7M + 23,5K comentarios (TikTok MX, "¿los cremados resucitarán?").

const W = loadWords(dv);
const T = finderExact(W);
const END = W[W.length - 1].e;

const Urn: React.FC<{ x: number; y: number; s: number; glow?: number }> = ({ x, y, s, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 ? <circle cx={0} cy={-120} r={320} fill="url(#wglow)" opacity={glow} /> : null}
    <rect x={-150} y={-20} width={300} height={60} rx={10} fill="#3A3448" />
    <path d="M-70 -20 Q -120 -120 -80 -200 Q -60 -230 -40 -240 L 40 -240 Q 60 -230 80 -200 Q 120 -120 70 -20 Z" fill="url(#wgold)" stroke="#5A3A10" strokeWidth={4} />
    <rect x={-50} y={-270} width={100} height={30} rx={8} fill="url(#wgold)" /><ellipse cx={0} cy={-275} rx={44} ry={12} fill="#7A4E10" />
    <path d="M-60 -140 L 60 -140" stroke="#7A4E10" strokeWidth={6} />
  </g>
);
const Pyre: React.FC<{ t: number; x: number; y: number; s: number; fire: number }> = ({ t, x, y, s, fire }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 3].map((k) => <rect key={k} x={-220 + k * 10} y={-30 - k * 34} width={440 - k * 20} height={30} rx={8} fill="#4A2A14" stroke="#2A1408" strokeWidth={3} />)}
    {fire > 0 ? <g opacity={fire}>{Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={-160 + i * 40} cy={-170 - Math.abs(Math.sin(t * 6 + i)) * 40} rx={34} ry={(110 + Math.sin(t * 8 + i) * 30) * fire} fill="url(#wfire)" />)}<circle cx={0} cy={-200} r={360} fill="url(#wfire)" opacity={0.25} /></g> : null}
  </g>
);
const Soldier: React.FC<{ x: number; y: number; s: number; laugh?: number; t: number }> = ({ x, y, s, laugh = 0, t }) => (
  <g transform={`translate(${x} ${y + Math.abs(Math.sin(t * 9)) * 6 * laugh}) scale(${s})`}>
    <path d="M-100 0 Q -110 -250 -70 -440 Q 0 -470 70 -440 Q 110 -250 100 0 Z" fill="#2A0C10" stroke="#FF8A5A" strokeWidth={4} />
    <circle cx={0} cy={-520} r={60} fill="#2A0C10" stroke="#FF8A5A" strokeWidth={4} />
    <path d="M-62 -540 Q 0 -640 62 -540 Z" fill="#9A9AA8" /><path d="M-20 -600 Q 0 -700 20 -600" stroke={RED} strokeWidth={30} fill="none" />
    <path d="M120 40 L 140 -700" stroke="#8A6A3A" strokeWidth={10} /><path d="M128 -700 L 140 -760 L 152 -700 Z" fill="#C8C8D0" />
  </g>
);
const River: React.FC<{ t: number; y: number; ash: number }> = ({ t, y, ash }) => (
  <g>
    <rect x={-50} y={y} width={1180} height={1920 - y} fill="url(#wwater)" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-100 + ((i * 180 + t * 60) % 1300)} ${y + 40 + (i % 4) * 70} l 120 0`} stroke="#7A8AE0" strokeWidth={3} opacity={0.5} />)}
    {ash > 0 ? Array.from({ length: 50 }, (_, i) => { const q = (ash * 1.4 - rnd(i) * 0.4); return q > 0 ? <circle key={i} cx={300 + rnd(i + 1) * 480 + q * 120} cy={y - 400 + Math.min(1, q) * 420 + (q > 1 ? (q - 1) * 30 : 0)} r={4} fill="#B8B0A8" opacity={0.8} /> : null; }) : null}
  </g>
);
const Seed: React.FC<{ t: number; bury: number; crack: number; grow: number }> = ({ t, bury, crack, grow }) => (
  <g>
    <rect x={-50} y={1180} width={1180} height={800} fill="#3A2214" /><path d="M-50 1180 L 1130 1180" stroke="#8A5A2A" strokeWidth={8} />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={rnd(i) * 1080} cy={1220 + rnd(i + 1) * 700} r={3 + rnd(i + 2) * 6} fill="#5A3A20" />)}
    <g transform={`translate(540 ${1100 + bury * 300})`} opacity={1 - crack * 0.9}>
      <ellipse rx={50} ry={34} fill="#C89A5A" stroke="#6A4A20" strokeWidth={4} />
      {crack > 0 ? <path d={`M-30 -10 L 0 ${10 * crack} L 30 -12`} stroke="#3A2214" strokeWidth={5} fill="none" /> : null}
    </g>
    {grow > 0 ? (
      <g>
        <path d={`M540 1400 Q ${520 + Math.sin(t) * 10} ${1400 - 400 * grow} 540 ${1400 - 800 * grow}`} stroke="#4A8A3A" strokeWidth={22} fill="none" strokeLinecap="round" />
        {[0.35, 0.6, 0.85].map((k, i) => grow > k ? <g key={i} transform={`translate(540 ${1400 - 800 * k}) rotate(${i % 2 ? 35 : -35})`}><ellipse cx={i % 2 ? 90 : -90} cy={0} rx={100} ry={40} fill="#6AB04A" opacity={io(grow, k, k + 0.15)} /></g> : null)}
        {grow > 0.92 ? <g transform={`translate(540 ${1400 - 800 * grow})`} opacity={io(grow, 0.92, 1)}><circle r={260} fill="url(#wglow)" />{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx={0} cy={-55} rx={30} ry={60} fill="#F2C25A" transform={`rotate(${i * 45})`} />)}<circle r={36} fill="#FFF0B0" /></g> : null}
      </g>
    ) : null}
  </g>
);
const Sea: React.FC<{ t: number; y?: number }> = ({ t, y = 1350 }) => (
  <g>
    <rect x={-50} y={y} width={1180} height={1920 - y} fill="url(#wwater)" />
    {[0, 1, 2, 3].map((k) => { const d = Array.from({ length: 13 }, (_, i) => `${i * 100 - 100},${y + k * 90 + Math.sin(t * (1.4 + k * 0.3) + i * 0.9 + k) * 20}`).join(" L "); return <path key={k} d={`M${d}`} stroke="#8A9AE8" strokeWidth={3} fill="none" opacity={0.55 - k * 0.1} />; })}
    <path d={`M0 ${y} L 1080 ${y}`} stroke="#C8D4FF" strokeWidth={2} opacity={0.5} />
  </g>
);
const Hourglass: React.FC<{ x: number; y: number; s: number; t: number; speed: number; label: string }> = ({ x, y, s, t, speed, label }) => {
  const q = (t * speed) % 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-130} y={-260} width={260} height={24} rx={8} fill="url(#wgold)" /><rect x={-130} y={236} width={260} height={24} rx={8} fill="url(#wgold)" />
      <path d="M-110 -236 L 110 -236 L 14 0 L 110 236 L -110 236 L -14 0 Z" fill="#9AB8FF" opacity={0.18} stroke="#C8D8FF" strokeWidth={4} />
      <path d={`M${-90 * (1 - q)} ${-230 + 200 * q} L ${90 * (1 - q)} ${-230 + 200 * q} L 6 -6 L -6 -6 Z`} fill="#E8C890" />
      <path d={`M-90 230 L 90 230 L ${90 * (1 - q * 0.8)} ${230 - 180 * q} L ${-90 * (1 - q * 0.8)} ${230 - 180 * q} Z`} fill="#E8C890" />
      <path d="M0 -6 L 0 230" stroke="#E8C890" strokeWidth={3} />
      <text x={0} y={340} textAnchor="middle" fontFamily="Georgia, serif" fontSize={64} fill="#FFE8B0">{label}</text>
    </g>
  );
};

const SH: Shot[] = [
  // 1 · INICIO: la cámara baja desde las nubes hasta la pira en la colina; se enciende en "cremaron", las brasas suben en "resucitar"
  { at: 0, z: [1.35, 1.0], pan: [0, 0, 380, 0], draw: (lt, t, f) => {
    const fire = io(t, T("cremaron") - 0.2, T("cremaron") + 0.6) * (1 - io(t, T("nada") - 0.6, T("levantar")));
    return (<g><Sky t={t} /><Rays x={540} o={0.4 + 0.5 * pop(t, T("resucitar"), 0.6) - 0.5 * pop(t, T("muchos"), 0.8)} /><Hills y={1560} /><Pyre t={t} x={540} y={1470} s={0.9} fire={fire} /><Embers t={t} x={540} y={1300} n={50} o={pop(t, T("resucitar"), 0.6) * (1 - pop(t, T("nada"), 0.8))} /><Appear t={t} at={T("cuerpo") - 0.3} x={540} y={1400}><Urn x={540} y={1460} s={0.7} /></Appear><Hood x={300} y={1600} s={0.95} t={t} kneel={1} look={0.3 + 0.6 * pop(t, T("resucitar"), 0.6)} /></g>);
  } },
  // 2 · Lyon, año 177: mártires quemados y cenizas al Ródano; los soldados se burlan
  { at: T("pero") - 0.3, z: [1.0, 1.12], pan: [0, -40, 0, 0], draw: (lt, t, f) => {
    const fire = pop(t, T("quemaron") - 0.2, 0.8) * (1 - pop(t, T("tiraron"), 1.0));
    return (<g><Sky t={t} v="r" clouds={0.7} /><GoldWord txt="LYON · AÑO 177" y={560} p={pop(t, T("177") - 0.1, 0.5) * (1 - pop(t, T("decian") - 0.2, 0.4))} size={92} /><Hills y={1300} />
      {[260, 420, 580, 740].map((x, i) => <g key={i}><rect x={x - 6} y={1000} width={12} height={300} fill="#3A2214" /><Hood x={x} y={1300} s={0.42} t={t + i} c="#3A2A50" rim="#FFB070" /></g>)}
      <g opacity={fire}>{Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={220 + i * 52} cy={1250 - Math.abs(Math.sin(t * 7 + i)) * 50} rx={36} ry={130} fill="url(#wfire)" />)}</g>
      <River t={t} y={1420} ash={io(t, T("tiraron"), T("rodano") + 0.8)} />
      <Appear t={t} at={T("burlarse") - 0.3} x={540} y={1500}><Soldier x={150} y={1700} s={0.55} t={t} laugh={1} /><Soldier x={930} y={1700} s={0.55} t={t + 1} laugh={1} /></Appear>
      <g opacity={pop(t, T("decian") - 0.1, 0.5)}><Scroll lines={["«A ver si ahora", "resucitan y su Dios", "los salva»"]} ref_="EUSEBIO · HIST. ECL. 5,1" p={pop(t, T("decian") - 0.1, 0.6)} /></g>
    </g>);
  } },
  // 3 · millones de cuerpos ya no existen: mar, guerras, incendios, Abraham
  { at: T("algo") - 0.5, z: [1.12, 1.0], pan: [30, -30, 0, 0], draw: (lt, t, f) => (<g><Sky t={t} clouds={0.6} />
    <Appear t={t} at={T("millones") - 0.4} x={540} y={1400}><Sea t={t} y={1300} /></Appear><Appear t={t} at={T("mar") - 0.3} x={700} y={1300}><g transform={`translate(700 ${1300 + pop(t, T("mar"), 2) * 160}) rotate(${12 + pop(t, T("mar"), 2) * 10})`}><path d="M-160 0 L 160 0 L 120 70 L -120 70 Z" fill="#4A2A14" /><rect x={-6} y={-240} width={12} height={240} fill="#2A1408" /><path d="M6 -230 Q 130 -140 6 -40 Z" fill="#C8B898" /></g></Appear>
    <Appear t={t} at={T("guerras") - 0.2} x={260} y={1200}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${180 + i * 90} 1240) rotate(${-20 + i * 20})`}><rect x={-6} y={-240} width={12} height={240} fill="#B8B8C8" /><rect x={-40} y={-60} width={80} height={14} fill="#8A6A3A" /></g>)}</Appear>
    <Appear t={t} at={T("incendios") - 0.2} x={860} y={1100}>{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={780 + i * 34} cy={1150 - Math.abs(Math.sin(t * 7 + i)) * 40} rx={30} ry={110} fill="url(#wfire)" />)}</Appear>
    <GoldWord txt="ABRAHAM" y={760} p={pop(t, T("abraham") - 0.1, 0.5)} size={120} />
    <GoldWord txt="MILLONES" y={760} p={pop(t, T("millones") - 0.1, 0.4) * (1 - pop(t, T("abraham") - 0.4, 0.3))} size={130} /><g opacity={pop(t, T("polvo") - 0.4, 0.6)}>{Array.from({ length: 60 }, (_, i) => { const q = (t * 0.4 + rnd(i)) % 1; return <circle key={i} cx={300 + rnd(i + 1) * 300 + q * 500} cy={900 + rnd(i + 2) * 200 - q * 100} r={3} fill="#E8D0A8" opacity={1 - q} />; })}</g>
  </g>) },
  // 4 · "polvo eres": todos terminamos igual; la cremación hace en horas lo que la tierra en años
  { at: T("biblia") - 0.3, z: [1.0, 1.1], pan: [0, 0, 0, -40], draw: (lt, t, f) => {
    const dust = io(t, T("todos"), T("igual") + 0.6);
    return (<g><Sky t={t} clouds={0.5} /><Hills y={1600} />
      <g opacity={1 - pop(t, T("tarde") - 0.2, 0.4)}><Scroll lines={["Polvo eres,", "y al polvo volverás"]} ref_="GÉNESIS 3:19" p={pop(t, T("biblia"), 0.6)} /></g>
      <g opacity={pop(t, T("tarde") - 0.2, 0.4) * (1 - pop(t, T("cremacion") - 0.2, 0.4))}>{[200, 380, 540, 700, 880].map((x, i) => <g key={i} opacity={1 - dust}><Hood x={x} y={1640} s={0.55} t={t + i} /></g>)}{dust > 0 ? Array.from({ length: 80 }, (_, i) => <circle key={i} cx={160 + rnd(i) * 760 + dust * 200} cy={1300 + rnd(i + 1) * 340 - dust * 300} r={3} fill="#C8D0F0" opacity={1 - dust} />) : null}</g>
      <g opacity={pop(t, T("cremacion") - 0.2, 0.5)}><Hourglass x={330} y={1000} s={1} t={t} speed={1.4} label="horas" /><Hourglass x={750} y={1000} s={1} t={t} speed={0.08} label="años" /></g>
    </g>);
  } },
  // 5 · Pablo: la semilla que se deshace y brota
  { at: T("pablo") - 0.4, z: [1.0, 1.12], pan: [0, 0, 0, -60], draw: (lt, t, f) => (<g><Sky t={t} v="g" /><Rays x={540} o={0.5} />
    <GoldWord txt="1 CORINTIOS 15" y={520} p={pop(t, T("pablo"), 0.5) * (1 - pop(t, T("semilla") - 0.3, 0.4))} size={96} />
    <Seed t={t} bury={io(t, T("entierras") - 0.2, T("entierras") + 0.5)} crack={io(t, T("deshace"), T("completo") + 0.3)} grow={io(t, T("brota") - 0.1, T("semilla", 1) + 0.6)} />
  </g>) },
  // 6 · el mar entrega a sus muertos → nadie falta → de tus cenizas (empalma con la urna del inicio)
  { at: T("apocalipsis") - 0.5, z: [1.0, 1.1], draw: (lt, t, f) => {
    const rise = io(t, T("entrega") - 0.2, T("muertos") + 1.2);
    return (<g><Sky t={t} /><Sea t={t} y={1400} /><GoldWord txt="APOCALIPSIS 20:13" y={560} p={pop(t, T("apocalipsis"), 0.5) * (1 - pop(t, T("nadie") - 0.2, 0.4))} size={84} />
      {Array.from({ length: 9 }, (_, i) => <Glow key={i} x={120 + i * 105} y={1430 - rise * (120 + (i % 3) * 40)} s={0.18} t={t + i} o={rise} />)}
      <g opacity={pop(t, T("asi") - 0.2, 0.5)}><rect width={1080} height={1920} fill="#060A22" opacity={0.6} /><Rays x={540} o={0.8} /><Hills y={1560} /><Urn x={540} y={1460} s={0.8} glow={pop(t, T("fuego"), 0.6)} /></g>
    </g>);
  } },
  { at: T("hizo") - 0.4, z: [1.0, 1.15], draw: (lt, t, f) => {
    const form = io(t, T("polvo", 3) - 0.2, T("cenizas", 1) + 0.5);
    return (<g><Sky t={t} /><Rays x={540} o={0.9} /><Hills y={1560} /><Urn x={540} y={1460} s={0.8} glow={1} />
      {Array.from({ length: 90 }, (_, i) => { const a = rnd(i) * Math.PI * 2, r0 = 200 + rnd(i + 1) * 300; const k = form; return <circle key={i} cx={540 + Math.cos(a) * r0 * (1 - k)} cy={1100 + Math.sin(a) * r0 * (1 - k) - 100 * k} r={3} fill="#FFE8B0" opacity={0.9 * (1 - k * 0.6)} />; })}
      <Glow x={540} y={1340} s={0.75} t={t} o={form} arms={form} />
    </g>);
  } },
  { at: END + 0.2, z: [1.12, 1.0], draw: (lt, t, f) => (<g><Sky t={t} /><Rays x={540} o={0.4} /><Hills y={1560} /><Pyre t={t} x={540} y={1470} s={0.9} fire={0} /><Hood x={300} y={1600} s={0.95} t={t} kneel={1} look={0.3} /></g>) },
];
const V = makeZK({ SH, W, voice: "zk32/voz.wav", keys: ["cremaron", "resucitar", "cuerpo", "177", "lyon", "martires", "cenizas", "rodano", "burlarse", "resucita", "mar", "guerras", "incendios", "abraham", "polvo", "igual", "horas", "anos", "pablo", "semilla", "brota", "apocalipsis", "muertos", "nadie", "fuego", "dios", "adan"], songAt: 30, defs: <WDefs />, calm: true, songVol: 0.36 });
export const ZKCremados = V.C;
export const ZK32_TOTAL = V.total;
void rnd;
