/*
 * Láminas del elenco: por cada variante, 12 poses, 8 expresiones y 6 bocas, en las dos pieles.
 *   node herramientas/elenco.mjs [variante ...] [--piel chibi|cuaderno]
 * Salen a animacion/elenco/<variante>-<tipo>[-cuaderno].png
 */
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { RAIZ, navegador, empaqueta } from "./comun.mjs";

const args = process.argv.slice(2);
const piel = args.includes("--piel") ? args[args.indexOf("--piel") + 1] : "chibi";
const elegidas = args.filter((a, i) => !a.startsWith("--") && args[i - 1] !== "--piel");
const VARIANTES = elegidas.length ? elegidas : ["hamster-gorra", "zorro-corbata", "conejo-casco", "gato-gafas", "huron-corbata", "panda-traje", "perro-corbatin"];
const TIPOS = (process.env.TIPOS || "poses,caras,bocas").split(",");
const SALIDA = path.join(RAIZ, "../elenco");
mkdirSync(SALIDA, { recursive: true });

const serveUrl = await empaqueta();
const browserExecutable = navegador();
for (const variante of VARIANTES) {
  for (const tipo of TIPOS) {
    const inputProps = { variante, tipo, piel, instante: 0.6 };
    const composition = await selectComposition({ serveUrl, id: "Lamina", inputProps, browserExecutable });
    const output = path.join(SALIDA, `${variante}-${tipo}${piel === "chibi" ? "" : "-" + piel}.png`);
    await renderStill({ composition, serveUrl, output, inputProps, frame: 0, browserExecutable, scale: tipo === "poses" ? 1 : 0.75 });
    console.log("✓", path.relative(RAIZ, output));
  }
}
