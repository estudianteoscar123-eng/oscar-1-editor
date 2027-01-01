import React from "react";
import { registerRoot, Composition } from "remotion";
import { ZD33 } from "./yt/ZD33";
import { ZD34 } from "./yt/ZD34";
import { ZD35 } from "./yt/ZD35";
import { ZD36 } from "./yt/ZD36";
const L: [string, any][] = [["ZD33", ZD33], ["ZD34", ZD34], ["ZD35", ZD35], ["ZD36", ZD36]];
registerRoot(() => <>{L.map(([n, z]) => <React.Fragment key={n}><Composition id={n} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={1920} defaultProps={{ ats: z.ats }} /><Composition id={n + "L"} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={420} defaultProps={{ ats: z.ats }} /></React.Fragment>)}</>);
