import React from "react";
import { AbsoluteFill } from "remotion";
import { Mats, Soft, Stars, Rays, rnd } from "./ZD";
import { Casas } from "./ZDk";
import { Persona } from "./ZDo";
import { Nubes } from "./ZDr";
import { AngelO } from "./ZDs";
// Portada de YouTube 2560×1440. En el celular solo se ve el centro: x 507–2053, y 508–932.
const T = 1.3;
export const ZKBanner: React.FC<{ guia?: boolean }> = ({ guia }) => <AbsoluteFill style={{ background: "#050B18" }}>
  <svg width={2560} height={1440} style={{ position: "absolute", filter: "contrast(1.08) saturate(1.12)" }}>
    <defs><Mats /></defs>
    <defs><linearGradient id="bnF" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#040A1C" /><stop offset="55%" stopColor="#12294E" /><stop offset="100%" stopColor="#2E4A78" /></linearGradient>
      <linearGradient id="bnS" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#040A18" stopOpacity={0.9} /><stop offset="50%" stopColor="#040A18" stopOpacity={0.66} /><stop offset="62%" stopColor="#040A18" stopOpacity={0} /></linearGradient></defs>
    <rect width={2560} height={1440} fill="url(#bnF)" />
    <g transform="translate(300 0) scale(1.6 1)"><Stars t={T} n={170} h={1100} /></g>
    <Soft cx={1770} cy={700} rx={1500} ry={1200} c="#FFB848" o={0.75} />
    <Rays x={1770} y={690} t={T} c="#FFE0A0" n={40} o={0.6} len={2600} />
    <g transform="translate(700 180) scale(1.5)"><Nubes t={T} y={760} n={12} sd={4} c="#3A4A7A" l="#FFCF8A" h={260} o={0.55} /></g>
    <AngelO x={1770} y={2044} s={0.98} t={T} open={1} bow={-2} look={[-0.6, 0.35]} ojo={0.95} i={[[-190, -1120], [-380, -900], [-520, -640]]} d={[[190, -1120], [380, -900], [520, -640]]} />
    <Casas y={1330} c="#0A1428" l="#FFC870" n={17} seed={6} s={1.3} edge="#5A78B8" x0={-60} x1={2620} />
    <rect x={0} y={1322} width={2560} height={130} fill="#070F20" />
    <rect width={2560} height={1440} fill="url(#bnS)" />
    <Soft cx={420} cy={1180} rx={360} ry={330} c="#FFB848" o={0.28} />
    <Persona x={400} y={1462} s={1.0} t={T} base="#2E6A78" tint="#9AD8E0" belt="#C8A060" hair="#3A2414" rim="#FFE2A8" back p={{ bow: -18, f: [20, 14] }} />
    {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={900 + rnd(i) * 1660} cy={rnd(i + 90) * 1440} r={2 + 5 * rnd(i + 7)} fill="#FFE9B0" opacity={0.25 + 0.5 * rnd(i + 3)} />)}
    <g fontFamily="InterZK" fontWeight={900} letterSpacing={-4}>
      <text x={546} y={692} fontSize={128} fill="#FFFFFF">La Biblia que</text>
      <text x={546} y={820} fontSize={128} fill="#FFFFFF"><tspan fill="#FF2E2E">nadie</tspan> te contó</text>
      <text x={552} y={888} fontSize={44} fontWeight={800} letterSpacing={0} fill="#FFE2A8">4 historias nuevas cada día</text>
    </g>
    {guia && <g fill="none" stroke="#0F0" strokeWidth={4}><rect x={507} y={508} width={1546} height={423} /><rect x={0} y={508} width={2560} height={423} strokeDasharray="20 20" /></g>}
  </svg>
</AbsoluteFill>;
