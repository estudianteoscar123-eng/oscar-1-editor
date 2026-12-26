import React from "react";
import { registerRoot, Composition } from "remotion";
import { ZD9 } from "./yt/ZD9";
import { ZD10 } from "./yt/ZD10";
import { ZD11 } from "./yt/ZD11";
import { ZD12 } from "./yt/ZD12";
const L: [string, any][] = [["ZD9", ZD9], ["ZD10", ZD10], ["ZD11", ZD11], ["ZD12", ZD12]];
registerRoot(() => <>{L.map(([n, z]) => <React.Fragment key={n}><Composition id={n} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={1920} defaultProps={{ ats: z.ats }} /><Composition id={n + "L"} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={420} defaultProps={{ ats: z.ats }} /></React.Fragment>)}</>);
