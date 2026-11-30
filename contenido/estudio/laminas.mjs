// node laminas.mjs <id> <carpeta>  → las láminas del carrusel src/carruseles/<id>.json como JPG 1080×1350 (01.jpg, 02.jpg…)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
import fs from "node:fs";
import { exe } from "./navegador.mjs";
const [id, dir] = process.argv.slice(2);
fs.mkdirSync(dir, { recursive: true });
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.jsx") });
const comp = await selectComposition({ serveUrl, id: "car-" + id, browserExecutable: exe });
const esc = Number(process.env.ESC || 1);
for (let k = 0; k < comp.durationInFrames; k++) {
  const out = path.join(dir, String(k + 1).padStart(2, "0") + ".jpg");
  await renderStill({ composition: comp, serveUrl, frame: k, output: out, imageFormat: "jpeg", jpegQuality: 92, scale: esc, browserExecutable: exe, logLevel: "error" });
  console.log("lámina", out);
}
process.exit(0);
