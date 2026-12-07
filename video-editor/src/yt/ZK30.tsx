import React from "react";
import dv from "../../public/zk30/voz.json";
import { io, rnd, RED, GOLD } from "./ZK17";
import { Dust3D, Rays, Shock, Sparks, Flash, shake, sp } from "./ZK24";
import { Fig, LightOne, Big, Scroll } from "./ZK27";
import { makeZK, loadWords, finderExact, Shot } from "./ZKEngine";

// ZK · EL LADRÓN DE LA CRUZ (7 dic.) — reglas §25: DISRUPCIÓN en el seg. 0 (martillo + clavo + chispas, rojo
// brillante), PROMESA en 1–4 s ("lo que Jesús le contestó cambia lo que crees sobre llegar tarde"), CURIOSIDAD
// encadenada (¿por qué se calló? ¿qué vio? ¿qué frase? ¿qué le respondió?), respuesta al final, > 1 min.
// Validado: 12,1M (Farid Dieck, 93 s).

const W = loadWords(dv);
const T = finderExact(W);
const END = W[W.length - 1].e;

const D = () => (
  <defs>
    <linearGradient id="golg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1A0406" /><stop offset="50%" stopColor="#7A1210" /><stop offset="100%" stopColor="#F07A2A" /></linearGradient>
    <linearGradient id="darkNoon" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#050206" /><stop offset="70%" stopColor="#2A0A10" /><stop offset="100%" stopColor="#6A1A14" /></linearGradient>
    <linearGradient id="woodC" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stopColor="#3A1E0C" /><stop offset="50%" stopColor="#8A5426" /><stop offset="100%" stopColor="#3A1E0C" /></linearGradient>
    <linearGradient id="paradise" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#FFF4D0" /><stop offset="55%" stopColor="#F0C060" /><stop offset="100%" stopColor="#6A8A3A" /></linearGradient>
    <linearGradient id="steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#F4F4F8" /><stop offset="60%" stopColor="#9A9AA8" /><stop offset="100%" stopColor="#4A4A58" /></linearGradient>
  </defs>
);
const Hill: React.FC<{ y?: number }> = ({ y = 1560 }) => <path d={`M-100 ${y} Q 540 ${y - 260} 1180 ${y} L 1180 1920 L -100 1920 Z`} fill="#140606" />;
const sky = (t: number, dark = 0) => (<g><rect width={1080} height={1920} fill="url(#golg)" /><rect width={1080} height={1920} fill="url(#darkNoon)" opacity={dark} /><circle cx={540} cy={1250} r={700} fill="#FF8A3A" opacity={0.18 * (1 - dark)} filter="url(#blur14)" />{Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={((i * 220 + t * 18) % 1500) - 200} cy={260 + (i % 3) * 110} rx={320} ry={90} fill="#2A0608" opacity={0.6} />)}</g>);
// Crucificado: brazos abiertos sobre la cruz. jesus = halo + corona; head = inclinación; look = mira a la izq/der
const Crucified: React.FC<{ x: number; y: number; s: number; t: number; jesus?: boolean; head?: number; glow?: number; c?: string; rim?: string }> = ({ x, y, s, t, jesus, head = 0, glow = 0, c = "#0E0608", rim = "#FF8A5A" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 ? <circle cx={0} cy={-760} r={520} fill="url(#lglowK)" opacity={glow} /> : null}
    <rect x={-34} y={-1050} width={68} height={1060} fill="url(#woodC)" filter="url(#tex)" />
    <rect x={-380} y={-900} width={760} height={58} fill="url(#woodC)" filter="url(#tex)" />
    {jesus ? <rect x={-70} y={-1060} width={140} height={60} fill="#E8DCC0" /> : null}
    <path d="M-60 -830 Q -70 -620 -50 -430 L -20 -230 L 20 -230 L 50 -430 Q 70 -620 60 -830 Z" fill={jesus ? "#F2D8B8" : c} stroke={rim} strokeWidth={5} />
    {[-1, 1].map((sd) => <path key={sd} d={`M${sd * 50} -820 L ${sd * 330} -880`} stroke={jesus ? "#F2D8B8" : c} strokeWidth={34} strokeLinecap="round" />)}
    <path d="M-62 -520 L 62 -520 L 70 -440 L -70 -440 Z" fill="#E8E0D0" />
    <g transform={`translate(${head * 20} ${-900 + Math.abs(head) * 16}) rotate(${head * 22})`}>
      <circle r={58} fill={jesus ? "#F2D8B8" : c} stroke={rim} strokeWidth={5} />
      {jesus ? <><ellipse cx={0} cy={-34} rx={66} ry={18} fill="none" stroke="#6A4A20" strokeWidth={10} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-60 + i * 13} -34 l ${(i % 2 ? 6 : -6)} -16`} stroke="#6A4A20" strokeWidth={4} />)}<circle cx={0} cy={-10} r={110} fill="none" stroke="#FFE08A" strokeWidth={6} opacity={0.6 + 0.4 * glow} /></> : null}
    </g>
    {[-1, 1].map((sd) => <circle key={sd} cx={sd * 320} cy={-880} r={10} fill="#3A3A40" />)}
  </g>
);
const Hammer: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const sw = io(t, at - 0.35, at), back = io(t, at, at + 0.4);
  const ang = -70 + sw * 70 - back * 40;
  return (
    <g>
      <rect x={-100} y={880} width={1300} height={180} fill="url(#woodC)" filter="url(#tex)" transform="rotate(-8 540 960)" />
      <g transform="translate(540 930) rotate(-8)"><rect x={-16} y={-180} width={32} height={180} fill="url(#steel)" /><rect x={-40} y={-200} width={80} height={24} rx={6} fill="url(#steel)" /></g>
      <g transform={`translate(860 1250) rotate(${ang})`}><rect x={-22} y={-560} width={44} height={560} rx={12} fill="#5A3416" /><rect x={-120} y={-640} width={240} height={110} rx={16} fill="url(#steel)" /></g>
    </g>
  );
};
const Soldier: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-200 200 Q -220 -60 -150 -160 Q 0 -260 150 -160 Q 220 -60 200 200 Z" fill="#14080A" stroke="#FFB070" strokeWidth={6} />
    <path d="M-170 -150 Q 0 -330 170 -150 L 150 -20 L 60 -20 L 50 80 L -50 80 L -60 -20 L -150 -20 Z" fill="url(#steel)" stroke="#2A2A30" strokeWidth={6} />
    <path d="M-60 -290 Q 0 -460 60 -290 Q 120 -240 140 -150 Q 0 -260 -140 -150 Q -120 -240 -60 -290 Z" fill={RED} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-120 + i * 30} -250 l 0 -60`} stroke="#8A0A10" strokeWidth={6} />)}
  </g>
);
const Icon: React.FC<{ x: number; y: number; k: number; p: number; x2?: number }> = ({ x, y, k, p, x2 = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`} opacity={p}>
    <circle r={150} fill="#1A0A0A" stroke={GOLD} strokeWidth={6} />
    {k === 0 ? <path d="M-20 90 L 0 -100 L 20 90 Z M -50 60 L 50 60" stroke="#E8E8F0" strokeWidth={14} fill="#E8E8F0" /> : null}
    {k === 1 ? <g stroke="#E8E8F0" strokeWidth={16}><path d="M-70 70 L 70 -70" /><path d="M-70 -70 L 70 70" /></g> : null}
    {k === 2 ? <g fill="none" stroke="#E8E8F0" strokeWidth={14}><ellipse cx={-40} cy={0} rx={40} ry={26} /><ellipse cx={40} cy={0} rx={40} ry={26} /><path d="M-10 -40 L 10 40" stroke={RED} strokeWidth={10} /></g> : null}
    {k === 3 ? <path d="M0 -80 Q 60 -20 0 90 Q -60 -20 0 -80 Z" fill="#9AC8FF" /> : null}
    {k === 4 ? <path d="M-90 80 L -90 -20 L 0 -90 L 90 -20 L 90 80 Z" fill="#E8DCC0" /> : null}
    {k === 5 ? <g><circle r={60} fill="#F0C050" /><circle cx={30} cy={30} r={50} fill="#C89A30" /></g> : null}
    {x2 > 0 ? <g stroke={RED} strokeWidth={22} strokeLinecap="round"><path d={`M-110 -110 L ${-110 + 220 * x2} ${-110 + 220 * x2}`} /></g> : null}
  </g>
);
const Train: React.FC<{ t: number; close: number; hold: number }> = ({ t, close, hold }) => {
  const gap = 170 * (1 - close * (1 - hold * 0.6));
  return (
    <g>
      <rect width={1080} height={1920} fill="#07080E" />
      <rect x={-50} y={600} width={1180} height={900} rx={60} fill="#1A2234" stroke="#4A5A78" strokeWidth={8} />
      {[160, 920].map((wx) => <rect key={wx} x={wx - 110} y={700} width={220} height={260} rx={20} fill="#FFE8B0" opacity={0.7} />)}
      <rect x={540 - 170} y={680} width={340} height={820} fill="#FFF4D8" opacity={0.85} />
      <rect x={540 - 170 - 10} y={680} width={170 - gap / 2 + 10} height={820} fill="#2A3448" stroke="#6A7A98" strokeWidth={6} />
      <rect x={540 + gap / 2} y={680} width={170 - gap / 2 + 10} height={820} fill="#2A3448" stroke="#6A7A98" strokeWidth={6} />
      <rect x={-50} y={1500} width={1180} height={40} fill="#E8C040" />
      {hold > 0 ? <g opacity={hold}><path d={`M${540} 2000 L 540 ${1180}`} stroke="#FFF2D0" strokeWidth={90} strokeLinecap="round" /><circle cx={540} cy={1180} r={160} fill="url(#lglowK)" /></g> : null}
    </g>
  );
};
const Clock: React.FC<{ t: number; lt: number }> = ({ t, lt }) => (
  <g transform="translate(540 980)">
    <circle r={360} fill="#140A06" stroke={GOLD} strokeWidth={14} /><circle r={340} fill="none" stroke="#3A2A10" strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 -320 L 0 -280`} stroke={GOLD} strokeWidth={10} transform={`rotate(${i * 30})`} />)}
    <path d="M0 0 L 0 -200" stroke="#E8DCC0" strokeWidth={18} strokeLinecap="round" transform={`rotate(${-30 + lt * 15})`} />
    <path d="M0 0 L 0 -290" stroke={RED} strokeWidth={8} strokeLinecap="round" transform={`rotate(${300 + lt * 120})`} />
  </g>
);
const Paradise: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => (
  <g opacity={o}><rect width={1080} height={1920} fill="url(#paradise)" /><Rays t={t} /><circle cx={540} cy={700} r={500} fill="url(#lglowK)" />{Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${60 + i * 120} ${1500 + (i % 2) * 60})`}><rect x={-10} y={-200} width={20} height={200} fill="#4A3A1A" /><circle cy={-240} r={90} fill="#5A8A3A" /><circle cx={-30} cy={-270} r={40} fill="#8AC05A" opacity={0.7} /></g>)}</g>
);
const Hand: React.FC<{ x: number; y: number; s: number; open: number; nail?: boolean; c?: string }> = ({ x, y, s, open, nail, c = "#E8B898" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-120 300 L -110 40 Q -100 -40 0 -50 Q 100 -40 110 40 L 120 300 Z" fill={c} stroke="#6A3A20" strokeWidth={5} />
    {[-75, -25, 25, 75].map((fx, i) => <rect key={i} x={fx - 22} y={-50 - (180 + i % 2 * 30) * open} width={44} height={60 + (180 + i % 2 * 30) * open} rx={22} fill={c} stroke="#6A3A20" strokeWidth={4} />)}
    <rect x={-170 - open * 30} y={10} width={44} height={140} rx={22} fill={c} stroke="#6A3A20" strokeWidth={4} transform={`rotate(${-30 - open * 20} -150 80)`} />
    {nail ? <g><circle cx={0} cy={80} r={34} fill="url(#steel)" stroke="#2A2A30" strokeWidth={4} /><circle cx={0} cy={80} r={70} fill={RED} opacity={0.35} filter="url(#blur4)" /></g> : null}
  </g>
);
const Crowd: React.FC<{ t: number; y: number }> = ({ t, y }) => <g>{Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${60 + i * 120} ${y + (i % 2) * 40})`}><Fig x={0} y={0} s={0.42} t={t + i} arms={0.3 + 0.4 * Math.abs(Math.sin(t * 6 + i))} c="#14060A" rim="#FF6A3A" /></g>)}</g>;

const SH: Shot[] = [
  // 0 · DISRUPCIÓN: el martillo golpea el clavo en el seg. 0,2 (chispas, destello, temblor), luego la cruz se levanta
  { at: 0, z: [1.25, 1.05], draw: (lt, t, f) => { const s2 = shake(t, 0.2, 24); return (<g transform={`translate(${s2} 0)`}><rect width={1080} height={1920} fill="url(#golg)" /><circle cx={540} cy={930} r={600} fill={RED} opacity={0.25} filter="url(#blur14)" /><g transform="translate(540 760) scale(1.6) translate(-540 -760)"><Hammer t={t} at={0.2} /></g><Sparks x={540} y={760} t={t} at={0.2} c="#FFD060" n={50} /><Shock x={540} y={760} t={t} at={0.2} c="#FFE0A0" R={700} /><Flash t={t} at={0.2} c="#FFF0C0" o={0.4} /><Sparks x={540} y={760} t={t} at={1.0} c="#FFB040" n={30} /><Shock x={540} y={760} t={t} at={1.0} c="#FFB040" R={500} /></g>); } },
  { at: T("paraiso") - 0.35, z: [1.0, 1.15], draw: (lt, t, f) => (<g><Paradise t={t} o={io(lt, 0, 0.4)} /><g opacity={1 - io(lt, 0, 0.4)}>{sky(t)}</g><rect x={420} y={420} width={240} height={420} rx={120} fill="#FFFFFF" opacity={io(lt, 0.1, 0.5)} /><Shock x={540} y={630} t={t} at={T("paraiso")} c="#FFFFFF" R={800} /><Sparks x={540} y={630} t={t} at={T("paraiso")} c="#FFF4D8" n={40} /></g>) },
  { at: T("ejecutaron") - 0.2, z: [1.1, 1.0], draw: (lt, t, f) => (<g>{sky(t)}<Hill /><Crucified x={250} y={1500} s={0.55} t={t} head={0.6} /><Crucified x={540} y={1420} s={0.68} t={t} jesus glow={0.6} head={0.4} /><Crucified x={830} y={1500} s={0.55} t={t} head={-0.6} /><Flash t={t} at={T("ejecutaron")} c="#FFE0B0" o={0.35} /></g>) },
  { at: T("nada") - 0.15, z: [1.0, 1.12], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0404" /><circle cx={540} cy={1000} r={500} fill={RED} opacity={0.15} filter="url(#blur14)" /><Hand x={540} y={1150} s={1.5} open={1} />{Array.from({ length: 10 }, (_, i) => { const fall = io(lt, i * 0.05, i * 0.05 + 0.7); return <ellipse key={i} cx={420 + rnd(i) * 240} cy={900 + fall * 900} rx={34} ry={12} fill="#F0C050" opacity={1 - fall * 0.7} />; })}<Shock x={540} y={1000} t={t} at={T("ganarselo")} c="#F0C050" R={500} /></g>) },
  { at: T("contesto") - 0.5, z: [1.0, 1.25], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#darkNoon)" /><Crucified x={540} y={1880} s={1.08} t={t} jesus glow={0.6 + 0.4 * io(lt, 0, 0.8)} head={0.6 - io(lt, 0, 0.8)} /><Dust3D t={t} /></g>) },
  { at: T("tarde") - 0.6, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#05030A" /><circle cx={540} cy={980} r={600} fill={RED} opacity={0.15} filter="url(#blur14)" /><Clock t={t} lt={lt * 6} /><Shock x={540} y={980} t={t} at={T("tarde")} c="#FF4A3A" R={600} /></g>) },
  // Gólgota, 9 a. m.
  { at: T("golgota") - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => (<g>{sky(t)}<Hill y={1500} /><Big txt="GÓLGOTA" y={760} p={sp(f, T("golgota"), 12)} size={150} /><g opacity={0.9}><Crucified x={540} y={1380} s={0.5} t={t} jesus glow={0.4} /></g><Dust3D t={t} /></g>) },
  { at: T("nueve") - 0.1, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={600} fill="url(#lglowK)" opacity={0.3} /><Big txt="9:00 A. M." y={1040} p={sp(f, T("nueve"), 12)} size={160} /><Shock x={540} y={980} t={t} at={T("nueve") + 0.05} c="#FFD890" R={600} /></g>) },
  { at: T("tres") - 0.1, z: [1.3, 1.0], draw: (lt, t, f) => (<g>{sky(t)}<Hill y={1600} /><Crucified x={200} y={1640} s={0.62} t={t} head={0.5} /><Crucified x={540} y={1560} s={0.78} t={t} jesus glow={0.7} /><Crucified x={880} y={1640} s={0.62} t={t} head={-0.5} /><Shock x={540} y={900} t={t} at={T("cruces")} c="#FFD890" R={600} /></g>) },
  { at: T("jesus", 1) - 0.1, z: [1.0, 1.2], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#darkNoon)" /><Rays t={t} /><Crucified x={540} y={1950} s={1.25} t={t} jesus glow={1} head={0.3} /><Flash t={t} at={T("jesus", 1)} c="#FFF4D8" o={0.35} /><Sparks x={540} y={800} t={t} at={T("jesus", 1) + 0.1} c="#FFF4D8" /></g>) },
  { at: T("ladrones") - 0.25, z: [1.0, 1.12], draw: (lt, t, f) => (<g>{sky(t)}<Crucified x={230} y={1900} s={1.0} t={t} head={0.7} /><Crucified x={850} y={1900} s={1.0} t={t} head={-0.7} /><Shock x={230} y={1100} t={t} at={T("ladrones")} c="#FF8A5A" R={400} /><Shock x={850} y={1100} t={t} at={T("ladrones") + 0.15} c="#FF8A5A" R={400} /></g>) },
  { at: T("roma") - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => { const s2 = shake(t, T("roma") + 0.05, 14); return (<g transform={`translate(${s2} 0)`}><rect width={1080} height={1920} fill="url(#golg)" /><Soldier x={540} y={1180} s={1.9 + lt * 0.1} /><Flash t={t} at={T("roma")} c="#FF6A3A" o={0.3} /></g>); } },
  { at: T("asesinos") - 0.1, z: [1.0, 1.08], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0404" /><Icon x={540} y={560} k={0} p={sp(f, T("asesinos"), 10)} /><Icon x={540} y={980} k={1} p={sp(f, T("rebeldes"), 10)} /><Icon x={540} y={1400} k={2} p={sp(f, T("esclavos"), 10)} /><Shock x={540} y={1400} t={t} at={T("fugitivos")} c="#FF4A3A" R={400} /></g>) },
  // se burlaban → Mateo → uno se calló
  { at: T("principio") - 0.3, z: [1.0, 1.12], draw: (lt, t, f) => (<g>{sky(t)}<Crucified x={540} y={1500} s={0.6} t={t} jesus glow={0.5} /><Crowd t={t} y={1820} /><Shock x={540} y={1300} t={t} at={T("burlaban")} c="#FF4A3A" R={500} /></g>) },
  { at: T("mateo") - 0.1, z: [1.0, 1.08], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={700} fill="url(#lglowK)" opacity={0.3} /><Scroll lines={["Lo mismo le", "injuriaban también", "los ladrones"]} ref_="MATEO 27:44" p={sp(f, T("mateo"), 13)} /></g>) },
  { at: T("pero") - 0.1, z: [1.0, 1.3], draw: (lt, t, f) => { const q = io(lt, 0.4, 1.0); return (<g><rect width={1080} height={1920} fill="url(#darkNoon)" /><Crucified x={540} y={1880} s={1.08} t={t} head={0.7 - q * 0.4} rim="#FFD890" /><path d={`M200 600 ${Array.from({ length: 16 }, (_, i) => `L ${200 + i * 45} ${600 + (i % 2 ? -1 : 1) * 80 * (1 - q)}`).join(" ")}`} stroke="#FFD890" strokeWidth={6} fill="none" /><Shock x={540} y={1000} t={t} at={T("callo")} c="#FFD890" R={500} /></g>); } },
  { at: T("algo") - 0.1, z: [1.0, 1.2], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#050204" /><g transform="translate(540 980) scale(1.8)"><path d="M-220 0 Q 0 -150 220 0 Q 0 150 -220 0 Z" fill="#F8F0E0" /><circle r={80} fill="#3A2210" /><circle r={36} fill="#050204" /><circle cx={-24} cy={-24} r={16} fill="#FFFFFF" /><circle r={40} fill="#FFD890" opacity={0.6 * io(lt, 0.2, 0.8)} /></g><circle cx={540} cy={980} r={600} fill="url(#lglowK)" opacity={0.35 * io(lt, 0.2, 0.8)} /></g>) },
  { at: T("maldecia") - 0.45, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#darkNoon)" /><Rays t={t} /><Crucified x={540} y={2000} s={1.3} t={t} jesus glow={0.9} head={0.5} /><Dust3D t={t} /></g>) },
  { at: T("perdon") - 0.2, z: [1.0, 1.08], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={980} r={700} fill="url(#lglowK)" opacity={0.45} /><Scroll lines={["Padre, perdónalos,", "porque no saben", "lo que hacen"]} ref_="LUCAS 23:34" p={sp(f, T("perdon") - 0.15, 13)} /><Shock x={540} y={980} t={t} at={T("clavaban")} c="#FFD890" R={600} /></g>) },
  // el grito
  { at: T("entonces") - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => { const s2 = shake(t, T("grito"), 16); return (<g transform={`translate(${s2} 0)`}>{sky(t)}<Crucified x={300} y={1950} s={1.05} t={t} head={0.9} rim="#FFD890" /><Crucified x={860} y={1950} s={0.85} t={t} head={-0.3} /><Shock x={330} y={1000} t={t} at={T("grito")} c="#FFD890" R={700} /></g>); } },
  { at: T("merecemos") - 0.4, z: [1.0, 1.2], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#darkNoon)" /><Crucified x={540} y={1880} s={1.08} t={t} head={1} rim="#FFD890" /><Shock x={540} y={900} t={t} at={T("merecemos")} c="#FF8A5A" R={500} /></g>) },
  { at: T("malo") - 0.5, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#darkNoon)" /><Rays t={t} /><Crucified x={540} y={1900} s={1.15} t={t} jesus glow={0.6 + 0.4 * io(lt, 0, 0.6)} /><Flash t={t} at={T("malo")} c="#FFF4D8" o={0.35} /></g>) },
  { at: T("frase") - 0.3, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#050204" /><circle cx={540} cy={980} r={600} fill="url(#lglowK)" opacity={0.25 + io(lt, 0, 1) * 0.3} /><Big txt="UNA FRASE" y={1040} p={sp(f, T("frase"), 12)} size={118} /><Sparks x={540} y={980} t={t} at={T("valiente")} c="#FFF4D8" /></g>) },
  { at: T("acuerdate") - 0.35, z: [1.0, 1.25], draw: (lt, t, f) => (<g>{sky(t, 0.7)}<Crucified x={260} y={1950} s={1.0} t={t} head={-0.9} rim="#FFD890" /><Crucified x={800} y={1900} s={1.05} t={t} jesus glow={1} head={-0.4} /><path d={`M300 1060 L ${300 + 460 * io(lt, 0, 0.8)} ${1060 - 60 * io(lt, 0, 0.8)}`} stroke="#FFE8B0" strokeWidth={14} opacity={0.9} style={{ filter: "drop-shadow(0 0 16px #FFD060)" }} /><Shock x={760} y={1000} t={t} at={T("reino")} c="#FFE8B0" R={700} /><Sparks x={760} y={1000} t={t} at={T("reino")} c="#FFF4D8" n={40} /></g>) },
  // no tenía tiempo de nada
  { at: T("tenia") - 0.1, z: [1.0, 1.08], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0404" /><Icon x={540} y={560} k={3} p={sp(f, T("bautizarse") - 0.2, 10)} x2={io(t, T("bautizarse") + 0.2, T("bautizarse") + 0.5)} /><Icon x={540} y={980} k={4} p={sp(f, T("templo") - 0.2, 10)} x2={io(t, T("templo") + 0.1, T("templo") + 0.4)} /><Icon x={540} y={1400} k={5} p={sp(f, T("devolver") - 0.2, 10)} x2={io(t, T("robado"), T("robado") + 0.3)} /></g>) },
  { at: T("estacion") - 0.6, z: [1.0, 1.1], draw: (lt, t, f) => (<g><Train t={t} close={io(t, T("cierra") - 0.2, T("puertas") + 0.4)} hold={io(t, T("detenga") - 0.3, T("detenga") + 0.1)} /><Shock x={540} y={1180} t={t} at={T("detenga")} c="#FFF4D8" R={600} /><Sparks x={540} y={1180} t={t} at={T("detenga")} c="#FFF4D8" /></g>) },
  // la respuesta
  { at: T("respondio") - 0.4, z: [1.0, 1.25], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#darkNoon)" /><Rays t={t} /><Crucified x={540} y={1880} s={1.08} t={t} jesus glow={1} head={-0.8 * io(lt, 0, 0.6)} /></g>) },
  { at: T("hoy") - 0.1, z: [1.0, 1.15], draw: (lt, t, f) => { const s2 = shake(t, T("hoy"), 18); return (<g transform={`translate(${s2} 0)`}><Paradise t={t} o={0.6} /><rect width={1080} height={1920} fill="#0A0604" opacity={0.4} /><Big txt="HOY" y={1080} p={sp(f, T("hoy"), 10)} size={340} /><Shock x={540} y={980} t={t} at={T("hoy")} c="#FFFFFF" R={900} /><Flash t={t} at={T("hoy")} c="#FFF4D8" o={0.5} /></g>); } },
  { at: T("paraiso", 1) - 0.3, z: [1.0, 1.2], draw: (lt, t, f) => (<g><Paradise t={t} /><LightOne x={420} y={1620} s={0.7} t={t} arms={0.5} /><Fig x={660} y={1640} s={0.75} t={t} rim="#FFF4D8" c="#3A2A20" /><Sparks x={540} y={900} t={t} at={T("paraiso", 1)} c="#FFFFFF" /><Dust3D t={t} /></g>) },
  { at: T("manana", 1) - 0.1, z: [1.0, 1.1], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><Big txt="NO MAÑANA" y={900} p={sp(f, T("manana", 1) - 0.1, 12)} size={110} fill="#BBBBBB" /><Big txt="HOY" y={1160} p={sp(f, T("hoy", 1), 10)} size={260} /><Shock x={540} y={1100} t={t} at={T("hoy", 1)} c="#FFFFFF" R={700} /></g>) },
  { at: T("dicen") - 0.3, z: [1.0, 1.15], draw: (lt, t, f) => (<g><Paradise t={t} o={0.8} /><Fig x={540} y={1650} s={1.0} t={t} arms={0.9} c="#3A2A20" rim="#FFF4D8" /><circle cx={540} cy={700} r={260 + lt * 200} fill="url(#lglowK)" /><Shock x={540} y={800} t={t} at={T("cielo")} c="#FFFFFF" R={700} /><Sparks x={540} y={800} t={t} at={T("cielo")} c="#FFF4D8" n={40} /></g>) },
  // aplicación a ti → empalma con el clavo
  { at: T("clavadas") - 0.6, z: [1.0, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#golg)" /><Hand x={540} y={1050} s={1.6} open={1} nail /><Shock x={540} y={1130} t={t} at={T("clavadas")} c="#FF4A3A" R={500} /></g>) },
  { at: T("todavia") - 0.3, z: [1.0, 1.2], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="#0A0604" /><circle cx={540} cy={900} r={300 + io(lt, 0, 1.2) * 500} fill="url(#lglowK)" /><Hand x={540} y={1100} s={1.6} open={io(lt, 0.2, 1.0)} /><Sparks x={540} y={900} t={t} at={T("moverlas")} c="#FFF4D8" /></g>) },
  { at: T("llegaste") - 0.3, z: [1.0, 1.3], draw: (lt, t, f) => (<g><Paradise t={t} /><Fig x={540} y={1700} s={1.1} t={t} arms={0.8} c="#3A2A20" rim="#FFF4D8" /><Shock x={540} y={1000} t={t} at={T("tarde", 1)} c="#FFFFFF" R={900} /><Flash t={t} at={T("tarde", 1)} c="#FFF4D8" o={0.45} /><Dust3D t={t} /></g>) },
  { at: END + 0.15, z: [1.25, 1.15], draw: (lt, t, f) => (<g><rect width={1080} height={1920} fill="url(#golg)" /><g transform="translate(540 760) scale(1.6) translate(-540 -760)"><Hammer t={t} at={99} /></g></g>) },
];
const V = makeZK({ SH, W, voice: "zk30/voz.wav", keys: ["robo", "paraiso", "ejecutaron", "contesto", "tarde", "golgota", "cruces", "jesus", "ladrones", "roma", "burlaban", "callo", "vio", "perdon", "temes", "merecemos", "frase", "acuerdate", "reino", "tren", "hoy", "cielo", "clavadas", "moverlas"], songAt: 60, defs: <D /> });
export const ZKLadron = V.C;
export const ZK30_TOTAL = V.total;
