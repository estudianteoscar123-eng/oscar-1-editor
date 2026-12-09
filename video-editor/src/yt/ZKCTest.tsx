import React from "react";
import { AbsoluteFill } from "remotion";
import { CommonDefs, Person, POSE, walkPose } from "./ZKC";
export const ZKCTest: React.FC = () => (
  <AbsoluteFill style={{ background: "#1A2A3A" }}>
    <svg width={1080} height={1920}><CommonDefs />
      {Object.entries(POSE).map(([k, p], i) => <g key={k}><Person x={150 + (i % 4) * 260} y={400 + Math.floor(i / 4) * 520} s={0.9} p={p} /><text x={150 + (i % 4) * 260} y={520 + Math.floor(i / 4) * 520} fill="#fff" fontSize={30} textAnchor="middle">{k}</text></g>)}
      <Person x={540} y={1800} p={walkPose(1)} />
    </svg>
  </AbsoluteFill>
);
