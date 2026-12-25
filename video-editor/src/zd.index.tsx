import React from "react";
import { registerRoot, Composition } from "remotion";
import { ZD1 } from "./yt/ZD1";
import { ZD2 } from "./yt/ZD2";
import { ZD3 } from "./yt/ZD3";
import { ZD4 } from "./yt/ZD4";
const L: [string, any][] = [["ZD1", ZD1], ["ZD2", ZD2], ["ZD3", ZD3], ["ZD4", ZD4]];
// ZDnL = solo la franja de las letras (y 150–570): 4,6 veces menos píxeles que el cuadro entero
registerRoot(() => <>{L.map(([n, z]) => <React.Fragment key={n}><Composition id={n} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={1920} defaultProps={{ ats: z.ats }} /><Composition id={n + "L"} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={420} defaultProps={{ ats: z.ats }} /></React.Fragment>)}</>);
