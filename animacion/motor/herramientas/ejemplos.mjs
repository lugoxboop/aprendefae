/* Renderiza los ejemplos de 3 s de cada pieza del motor (mudos, 1080×1080).
   node herramientas/ejemplos.mjs [pieza ...]  → salida/ejemplos/*.mp4 y /mnt/project-files/animacion/ejemplos/ */
import { renderMedia, selectComposition } from "@remotion/renderer";
import { mkdirSync, copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import { RAIZ, PROYECTO, navegador, empaqueta } from "./comun.mjs";
import { EJEMPLOS } from "../src/ejemplos/lista.js";

const lista = process.argv.slice(2).length ? process.argv.slice(2) : EJEMPLOS;
const sal = path.join(RAIZ, "salida/ejemplos");
mkdirSync(sal, { recursive: true });
const serveUrl = await empaqueta();
const browserExecutable = navegador();
for (const pieza of lista) {
  const inputProps = { pieza };
  const composition = await selectComposition({ serveUrl, id: "Ejemplo", inputProps, browserExecutable });
  const out = path.join(sal, `${pieza}.mp4`);
  await renderMedia({ composition, serveUrl, inputProps, browserExecutable, codec: "h264", crf: 23, muted: true, outputLocation: out, concurrency: 4 });
  if (existsSync("/mnt/project-files")) { mkdirSync(path.join(PROYECTO, "ejemplos"), { recursive: true }); copyFileSync(out, path.join(PROYECTO, "ejemplos", `${pieza}.mp4`)); }
  console.log("✓", pieza);
}
