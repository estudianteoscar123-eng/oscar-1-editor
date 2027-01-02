import React from "react";
import { registerRoot, Still } from "remotion";
import { ZKBanner } from "./yt/ZKBanner";
registerRoot(() => <Still id="Banner" component={ZKBanner} width={2560} height={1440} defaultProps={{ guia: false }} />);
