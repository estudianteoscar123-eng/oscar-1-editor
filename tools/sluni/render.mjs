import { createRequire } from "module"; const r = createRequire("/home/user/oscar-1-editor/video-editor/package.json");
const { bundle } = r("@remotion/bundler"); const { selectComposition, renderMedia } = r("@remotion/renderer");
const [C, v, U, O, B, a, b] = process.argv.slice(2); const S = "/tmp/claude-0/s/180036947712/scratchpad/sl23/";
const url = await bundle({ entryPoint: "/home/user/oscar-1-editor/video-editor/src/uni.index.tsx", publicDir: U, outDir: `${S}bun_r_${v}_${a}`, enableCaching: false });
const inputProps = { v, fijo: false }; const composition = await selectComposition({ serveUrl: url, id: C, inputProps, browserExecutable: B });
let p = 0; await renderMedia({ composition, serveUrl: url, codec: "h264", crf: 12, x264Preset: "medium", imageFormat: "jpeg", jpegQuality: 97, colorSpace: "bt709", muted: true, frameRange: [+a, +b], concurrency: 4, outputLocation: O, inputProps, browserExecutable: B, onProgress: ({ renderedFrames }) => { if (renderedFrames - p > 150) { p = renderedFrames; console.log(new Date().toISOString().slice(11, 19), renderedFrames); } } });
console.log("LISTO", O); process.exit(0);
