#!/usr/bin/env node
/* Lee el nombre de una carpeta del buzón y dice materia y facultad.
 *   node scripts/cola/carpeta.mjs "Precalculo- gobierno y relaciones"
 * Si la facultad sale null, no existe todavía: Erwin la crea (materias-y-facultades.md). */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { leerCarpeta } from "../../src/cola/linea.js";

const TEMAS = fileURLToPath(new URL("../../temas/", import.meta.url));
export function catalogo() {
  const fdir = join(TEMAS, "_facultades");
  const facultades = existsSync(fdir) ? readdirSync(fdir).filter((f) => f.endsWith(".json")).map((f) => JSON.parse(readFileSync(join(fdir, f), "utf8"))) : [];
  const materias = readdirSync(TEMAS).filter((d) => existsSync(join(TEMAS, d, "materia.json"))).map((d) => JSON.parse(readFileSync(join(TEMAS, d, "materia.json"), "utf8")));
  return { facultades, materias };
}
if (import.meta.url === `file://${process.argv[1]}`) {
  const t = process.argv[2];
  if (!t) { console.error('uso: node scripts/cola/carpeta.mjs "<nombre de la carpeta>"'); process.exit(2); }
  console.log(JSON.stringify(leerCarpeta(t, catalogo())));
}
