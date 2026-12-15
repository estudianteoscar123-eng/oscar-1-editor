import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
const [,, serve, comp, out, ...times] = process.argv;
const B = process.env.B;
const browser = await openBrowser("chrome", { browserExecutable: B });
const c = await selectComposition({ serveUrl: serve, id: comp, puppeteerInstance: browser });
const q = times.map(Number); let i = 0;
async function w() { while (i < q.length) { const t = q[i++]; await renderStill({ composition: c, serveUrl: serve, output: `${out}/${t.toFixed(2).padStart(6, "0")}.jpg`, frame: Math.round(t * 30), scale: 0.5, imageFormat: "jpeg", puppeteerInstance: browser }); } }
await Promise.all([w(), w(), w(), w()]); await browser.close({ silent: true });
