// node nuevo-carrusel.mjs  → rehace src/carruseles/index.js con todos los .json de esa carpeta
// (un carrusel por archivo; composición car-<id>). Correr cada vez que se agrega un carrusel.
import fs from "node:fs";
const D = "src/carruseles";
const ids = fs.readdirSync(D).filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -5)).sort();
const nom = (id) => "c_" + id.replace(/[^a-z0-9]/gi, "_");
fs.writeFileSync(`${D}/index.js`,
  `// Generado por nuevo-carrusel.mjs: los carruseles «Salva tu final» que registra index.jsx.\n` +
  `import { hazCarrusel } from "../comun/carrusel.jsx";\n` +
  ids.map((id) => `import ${nom(id)} from "./${id}.json";`).join("\n") +
  `\nconst una = (id, spec) => { const { Carrusel, n } = hazCarrusel(spec); return ["car-" + id, Carrusel, n]; };\n` +
  `export const CARRUSELES = [\n${ids.map((id) => `  una("${id}", ${nom(id)}),`).join("\n")}\n];\n`);
console.log("carruseles:", ids.join(", "));
