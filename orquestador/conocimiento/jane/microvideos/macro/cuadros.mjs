// node cuadros.mjs <ID> <carpeta> [paso_s]  → cuadros cada paso y hoja de contacto
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [id, dir, paso = "2", ...extra] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
const exe = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const serveUrl = await bundle({ entryPoint: path.resolve("src", process.env.ENTRADA || "index.jsx") });
const comp = await selectComposition({ serveUrl, id, browserExecutable: exe, inputProps: { sinSonido: true } });
const dur = comp.durationInFrames / 30;
console.log(id, "duración", dur.toFixed(1));
const ts = extra.length ? extra.map(Number) : Array.from({ length: Math.floor(dur / Number(paso)) + 1 }, (_, k) => k * Number(paso));
for (const t of ts) {
  await renderStill({ composition: comp, serveUrl, frame: Math.min(comp.durationInFrames - 1, Math.round(t * 30)), output: path.join(dir, `t${t.toFixed(2).padStart(6, "0")}.jpg`), imageFormat: "jpeg", scale: Number(process.env.ESC || 0.25), browserExecutable: exe, inputProps: { sinSonido: true }, logLevel: "error" });
}
process.exit(0);
