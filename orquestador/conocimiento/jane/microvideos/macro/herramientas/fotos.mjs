// node herramientas/fotos.mjs <ID> <carpeta> <s1,s2,...>  → cuadros sueltos (png) para revisar a mano
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
const [id, dir, lista] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
const exe = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
const serveUrl = await bundle({ entryPoint: path.resolve("src", process.env.ENTRADA || "precalculo.jsx") });
const inputProps = { sinSonido: true };
const composition = await selectComposition({ serveUrl, id, inputProps, browserExecutable: exe });
console.log(id, "duración", (composition.durationInFrames / 30).toFixed(1), "s");
for (const s of lista.split(",").map(Number)) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(s * 30));
  await renderStill({ composition, serveUrl, inputProps, frame, output: `${dir}/${String(s).padStart(5, "0")}.png`, browserExecutable: exe, scale: 0.4 });
}
console.log("hecho");
process.exit(0);
