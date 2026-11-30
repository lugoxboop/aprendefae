// node nueva-explica.mjs <lote.json>  → crea (o actualiza) las piezas «Explica» de un lote.
// Cada pieza del lote: { id, voz, serie, host, etiqueta?, pide?, pie, fuentes, escenas: [{ frase, tipo, ... }] }
// Escribe en src/piezas/<id>/: guion.txt, escenas.json, tiempos.js, Video.jsx, pie.txt, fuentes.md.
// Si aún no hay voz, deja unos tiempos de ensayo (tiempos-<voz>.json sin hash) para revisar
// cuadros; la acción «voz» de Actions los reemplaza por los reales.
// Al final rehace src/piezas/explica.js, la lista que registra index.jsx.
import fs from "node:fs";
import path from "node:path";

const lote = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const PIEZAS = path.resolve("src/piezas");

for (const pz of lote.piezas) {
  const dir = path.join(PIEZAS, pz.id);
  fs.mkdirSync(dir, { recursive: true });
  const frases = pz.escenas.map((e) => e.frase.trim());
  fs.writeFileSync(path.join(dir, "guion.txt"), frases.join("\n") + "\n");
  const spec = { serie: pz.serie, host: pz.host, etiqueta: pz.etiqueta, pide: pz.pide, musica: pz.musica, disfraz: pz.disfraz, disfrazColor: pz.disfrazColor, escenas: pz.escenas.map(({ frase, ...e }) => e) };
  fs.writeFileSync(path.join(dir, "escenas.json"), JSON.stringify(spec, null, 2) + "\n");
  fs.writeFileSync(path.join(dir, "tiempos.js"), `// Qué voz usa la pieza.\nimport DATOS from "./tiempos-${pz.voz}.json";\nexport const VOZ = "${pz.voz}";\nexport default DATOS;\n`);
  fs.writeFileSync(path.join(dir, "Video.jsx"), `/* ${pz.id} · Reel «Explica» (${pz.serie}). Voz: ${pz.voz}. Todo el contenido está en escenas.json y guion.txt. */\nimport DATOS from "./tiempos.js";\nimport spec from "./escenas.json";\nimport { hazExplica } from "../../comun/explica.jsx";\nexport const { Video, DURACION } = hazExplica(DATOS, spec);\n`);
  fs.writeFileSync(path.join(dir, "pie.txt"), pz.pie.trim() + "\n");
  fs.writeFileSync(path.join(dir, "fuentes.md"), `# Fuentes de ${pz.id}\n\n${pz.fuentes.trim()}\n`);
  const fT = path.join(dir, `tiempos-${pz.voz}.json`);
  if (!fs.existsSync(fT)) {
    // ensayo: ~0,36 s por palabra, 0,35 s entre frases
    let t = 0;
    const escenas = frases.map((texto) => {
      const palabras = texto.split(/\s+/).map((w) => { const d = 0.16 + 0.035 * w.length; const o = { w, ini: +t.toFixed(3), fin: +(t + d).toFixed(3) }; t += d + 0.06; return o; });
      const e = { ini: palabras[0].ini, fin: palabras.at(-1).fin, texto, palabras };
      t += 0.35;
      return e;
    });
    fs.writeFileSync(fT, JSON.stringify({ audio: `voz/${pz.id}-${pz.voz}.mp3`, duracion: +t.toFixed(3), ensayo: true, escenas }, null, 1));
  }
  console.log("pieza", pz.id, `(${frases.join(" ").length} caracteres)`);
}

/* lista de piezas Explica = carpetas con escenas.json */
const ids = fs.readdirSync(PIEZAS).filter((d) => fs.existsSync(path.join(PIEZAS, d, "escenas.json"))).sort();
const nombre = (id) => "x_" + id.replace(/[^a-z0-9]/gi, "_");
fs.writeFileSync(path.join(PIEZAS, "explica.js"),
  `// Generado por nueva-explica.mjs: las piezas «Explica» que registra index.jsx.\n` +
  ids.map((id) => `import * as ${nombre(id)} from "./${id}/Video.jsx";`).join("\n") +
  `\nexport const EXPLICA = [\n${ids.map((id) => `  ["${id}", ${nombre(id)}.Video, ${nombre(id)}.DURACION],`).join("\n")}\n];\n`);
console.log("explica.js:", ids.length, "piezas");
