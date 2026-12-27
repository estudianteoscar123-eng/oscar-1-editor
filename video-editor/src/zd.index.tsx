import React from "react";
import { registerRoot, Composition } from "remotion";
import { ZD13 } from "./yt/ZD13";
import { ZD14 } from "./yt/ZD14";
import { ZD15 } from "./yt/ZD15";
import { ZD16 } from "./yt/ZD16";
const L: [string, any][] = [["ZD13", ZD13], ["ZD14", ZD14], ["ZD15", ZD15], ["ZD16", ZD16]];
registerRoot(() => <>{L.map(([n, z]) => <React.Fragment key={n}><Composition id={n} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={1920} defaultProps={{ ats: z.ats }} /><Composition id={n + "L"} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={420} defaultProps={{ ats: z.ats }} /></React.Fragment>)}</>);
