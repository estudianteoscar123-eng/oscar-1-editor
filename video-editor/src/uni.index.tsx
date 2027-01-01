import React from "react";
import { Composition, registerRoot } from "remotion";
import { SLUni } from "./sl/SLUni";
// Entrada ligera solo para SL "universo": empaqueta en segundos y no carga las letras de los demas videos.
registerRoot(() => (
  <>
    <Composition id="UniCiclope" component={SLUni} durationInFrames={1822} fps={30} width={1080} height={1920} defaultProps={{ v: "ciclope", fijo: false }} />
    <Composition id="UniAllMight" component={SLUni} durationInFrames={1936} fps={30} width={1080} height={1920} defaultProps={{ v: "allmight", fijo: false }} />
    <Composition id="UniAsta" component={SLUni} durationInFrames={1652} fps={30} width={1080} height={1920} defaultProps={{ v: "asta", fijo: false }} />
    <Composition id="UniGuts" component={SLUni} durationInFrames={1718} fps={30} width={1080} height={1920} defaultProps={{ v: "guts", fijo: false }} />
  </>
));
