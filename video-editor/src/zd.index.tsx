import React from "react";
import { registerRoot, Composition } from "remotion";
import { ZD21 } from "./yt/ZD21";
import { ZD22 } from "./yt/ZD22";
import { ZD23 } from "./yt/ZD23";
import { ZD24 } from "./yt/ZD24";
const L: [string, any][] = [["ZD21", ZD21], ["ZD22", ZD22], ["ZD23", ZD23], ["ZD24", ZD24]];
registerRoot(() => <>{L.map(([n, z]) => <React.Fragment key={n}><Composition id={n} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={1920} defaultProps={{ ats: z.ats }} /><Composition id={n + "L"} component={z.C} durationInFrames={z.total} fps={30} width={1080} height={420} defaultProps={{ ats: z.ats }} /></React.Fragment>)}</>);
