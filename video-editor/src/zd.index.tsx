import React from "react";
import { registerRoot, Composition } from "remotion";
import { ZD25 } from "./yt/ZD25";
import { ZD26 } from "./yt/ZD26";
import { ZD27 } from "./yt/ZD27";
import { ZD28 } from "./yt/ZD28";
const L: [string, any][] = [["ZD25", ZD25], ["ZD26", ZD26], ["ZD27", ZD27], ["ZD28", ZD28]];
registerRoot(() => <>{L.map(([n, z]) => <React.Fragment key={n}><Composition id={n} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={1920} defaultProps={{ ats: z.ats }} /><Composition id={n + "L"} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={420} defaultProps={{ ats: z.ats }} /></React.Fragment>)}</>);
