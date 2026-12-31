import React from "react"; import { registerRoot, Composition, useCurrentFrame } from "remotion";
import { Mats, Soft, S } from "./yt/ZD"; import * as R from "./yt/ZDr";
const P: React.ReactNode[] = [];
const G: React.FC = () => { const f = useCurrentFrame(), t = 1.3; const L: [string, React.ReactNode][] = [
["#5AB0D8", <><R.Gloria2 id="a" x={540} y={820} w={300} t={t} /><R.TemploO x={540} y={1650} s={1.1} t={t} open={0.8} k={0.8} /></>],
["#2A6A8A", <><R.TemploO x={540} y={1750} s={0.7} t={t} pisos={4} /></>],
["#0A3A6A", <R.GotaM x={540} y={900} s={1.6} t={t} />],
["#8AC86A", <><R.Saltamontes x={400} y={900} s={1.5} t={t} /><R.Saltamontes x={600} y={1500} s={1.5} t={t} air={1} /></>],
["#1A1226", <><R.Buey x={240} y={1150} s={1} t={t} /><R.Buey x={880} y={1150} s={1} t={t} flip burro /><R.Pesebre x={540} y={1600} s={1.4} t={t} /></>],
["#1A1830", <R.TronoB x={540} y={1750} s={0.85} t={t} />],
["#1A1830", <><R.Libro x={540} y={500} t={t} /><R.Libro x={540} y={1050} t={t} gold lines={6} /><R.Libro x={360} y={1600} t={t} open={0} /></>],
["#2A2440", <><R.Multitud y={700} n={7} s={1} t={t} /><R.Multitud y={1200} n={7} s={1} t={t} arma /><R.Multitud y={1700} n={7} s={1} t={t} arma caen={1} /></>],
["#241C44", <R.CaballoB x={480} y={1500} s={1.35} t={t} rear={0.9} run={0.3}><g transform="translate(-20 0)"><R.Jinete t={t} /></g></R.CaballoB>],
["#241C44", <R.CaballoB x={520} y={1400} s={1.2} t={t} ><g transform="translate(-20 0)"><R.Jinete t={t} /></g></R.CaballoB>],
["#241C44", <R.CaraJ x={540} y={900} s={1.1} t={t} th={1} />],
["#241C44", <R.CaraJ x={540} y={800} s={0.9} t={t} cor={3} boca={1} sw={1} />],
["#0A1630", <R.AngelR x={540} y={1750} s={0.95} t={t} />],
["#0A1630", <R.CaraR x={540} y={900} s={1.1} t={t} />],
["#C8803A", <><R.Viajero x={300} y={1200} s={1.1} t={t} /><R.SombraA x={300} y={1200} t={t} ala={1} /><R.Viajero x={760} y={1200} s={1.1} t={t} mano={1} luz={1} /></>],
]; const [bg, n] = L[Math.min(f, L.length - 1)]; return <svg width={1080} height={1920}><defs><Mats /><filter id="cb8"><feGaussianBlur stdDeviation={8} /></filter><filter id="cb16"><feGaussianBlur stdDeviation={16} /></filter><filter id="cb40"><feGaussianBlur stdDeviation={40} /></filter></defs><rect width={1080} height={1920} fill={bg} />{n}</svg>; };
registerRoot(() => <Composition id="GAL" component={G} durationInFrames={15} fps={30} width={1080} height={1920} />);
