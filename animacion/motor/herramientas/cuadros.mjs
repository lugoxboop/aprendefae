/* Cuadros sueltos de una composición para mirarlos: node herramientas/cuadros.mjs Patron01 0,30,90 [piel] */
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { navegador, empaqueta } from "./comun.mjs";
const [id, lista, piel = "chibi", salida = "/tmp/cuadros"] = process.argv.slice(2);
mkdirSync(salida, { recursive: true });
const serveUrl = await empaqueta();
const browserExecutable = navegador();
const inputProps = { piel };
const composition = await selectComposition({ serveUrl, id, inputProps, browserExecutable });
for (const f of lista.split(",").map(Number)) {
  const output = path.join(salida, `${id}-${piel}-${String(f).padStart(4, "0")}.png`);
  await renderStill({ composition, serveUrl, output, inputProps, frame: f, browserExecutable, scale: 0.5 });
  console.log(output);
}
