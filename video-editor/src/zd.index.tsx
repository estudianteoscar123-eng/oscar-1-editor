import React from "react";
import { registerRoot, Composition } from "remotion";
import { ZD17 } from "./yt/ZD17";
import { ZD18 } from "./yt/ZD18";
import { ZD19 } from "./yt/ZD19";
import { ZD20 } from "./yt/ZD20";
const L: [string, any][] = [["ZD17", ZD17], ["ZD18", ZD18], ["ZD19", ZD19], ["ZD20", ZD20]];
registerRoot(() => <>{L.map(([n, z]) => <React.Fragment key={n}><Composition id={n} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={1920} defaultProps={{ ats: z.ats }} /><Composition id={n + "L"} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={420} defaultProps={{ ats: z.ats }} /></React.Fragment>)}</>);
