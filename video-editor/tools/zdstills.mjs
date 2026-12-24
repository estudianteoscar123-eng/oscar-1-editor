import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
const [,, serve, comp, out, ...times] = process.argv;
import fs from "fs"; import { execSync } from "child_process";
const B = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell"; const U = Number(process.env.U ?? 0.62), SC = Number(process.env.SC ?? 0.4);
const browser = await openBrowser("chrome", { browserExecutable: B });
const c = await selectComposition({ serveUrl: serve, id: comp, puppeteerInstance: browser });
const a = c.props.ats ?? [], q = times.length ? times.map(Number) : a.map((t, i) => t + ((a[i + 1] ?? c.durationInFrames / 30) - t) * U); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true }); let i = 0;
async function w() { while (i < q.length) { const t = q[i++]; await renderStill({ composition: c, serveUrl: serve, inputProps: { mute: true }, output: `${out}/${t.toFixed(2).padStart(6, "0")}.jpg`, frame: Math.round(t * 30), scale: SC, imageFormat: "jpeg", puppeteerInstance: browser }); } }
await Promise.all([w(), w(), w(), w()]); await browser.close({ silent: true });

execSync(`ffmpeg -loglevel error -y -pattern_type glob -i "${out}/*.jpg" -vf "scale=${process.env.TW ?? 270}:-1,tile=${process.env.TC ?? 7}x${Math.ceil(q.length / Number(process.env.TC ?? 7))}:padding=4" -frames:v 1 ${out}.jpg`); console.log(q.map((x) => x.toFixed(2)).join(" "));
