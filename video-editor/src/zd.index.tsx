import React from "react";
import { registerRoot, Composition } from "remotion";
import { ZD5 } from "./yt/ZD5";
import { ZD6 } from "./yt/ZD6";
import { ZD7 } from "./yt/ZD7";
import { ZD8 } from "./yt/ZD8";
const L: [string, any][] = [["ZD5", ZD5], ["ZD6", ZD6], ["ZD7", ZD7], ["ZD8", ZD8]];
registerRoot(() => <>{L.map(([n, z]) => <React.Fragment key={n}><Composition id={n} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={1920} defaultProps={{ ats: z.ats }} /><Composition id={n + "L"} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={420} defaultProps={{ ats: z.ats }} /></React.Fragment>)}</>);
