/*
 * LAS FILAS DEL SERVIDOR DE UN PAQUETE (Erwin, integrador, 9-dic-2026).
 *
 *   node --import ./scripts/cargador-jsx.mjs scripts/temas/migracion.mjs
 *
 * Para cada Hacer de los paquetes integrados (src/materias/paquetes.generado.js)
 * que aún no tenga fila en public.actividad_catalogo, escribe UNA migración
 * nueva en el rango de la plantilla (0300-0499, ver nocturno.md) con
 * `insert … on conflict do nothing`. Aditiva: nunca toca filas que existen.
 * Sin Hacer nuevas no escribe nada.
 *
 * src/fp/__tests__/catalogo.test.mjs exige que cliente y servidor digan lo
 * mismo (dificultad, FP, etapas), así que esto se corre en el MISMO cambio
 * que integra el paquete.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { todasLasPiezasPlantilla, temaServidor } from "../../src/materias/registro.js";

const RAIZ = fileURLToPath(new URL("../../", import.meta.url));
const DIR = join(RAIZ, "supabase/migrations");
const DESDE = 300, HASTA = 499;

const archivos = readdirSync(DIR);
const conFila = new Set();
for (const f of archivos) {
  const sql = readFileSync(join(DIR, f), "utf8");
  for (const m of sql.matchAll(/^\s*\(\s*'([a-z0-9-]+)'\s*,\s*'[a-z0-9-]+'/gim)) conFila.add(m[1]);
}
const nuevas = todasLasPiezasPlantilla().filter((pz) => pz.tipo === "hacer" && !conFila.has(pz.id));
if (nuevas.length === 0) { console.log("Sin Hacer nuevas: no hace falta migración."); process.exit(0); }

const usados = archivos.map((f) => Number(f.slice(0, 4))).filter((n) => n >= DESDE && n <= HASTA);
const numero = usados.length ? Math.max(...usados) + 1 : DESDE;
if (numero > HASTA) { console.error("El rango de la plantilla (0300-0499) se agotó: ampliarlo en guardian-migraciones.mjs y nocturno.md."); process.exit(1); }
const materias = [...new Set(nuevas.map((pz) => pz.materiaId))];
const nombre = `${String(numero).padStart(4, "0")}_plantilla_${materias.join("_")}.sql`;
const sqlTxt = (s) => `'${String(s).replace(/'/g, "''")}'`;
const filas = nuevas.map((pz) => `  (${sqlTxt(pz.id)}, ${sqlTxt(pz.materiaId)}, ${sqlTxt(temaServidor(pz.materiaId, pz.temaId))}, 'evaluativa', ${sqlTxt(pz.dificultad)}, ${pz.fp}, ${pz.etapas ?? 1})`);
const tabla = nuevas.map((pz) => `--   ${pz.id.padEnd(36)} ${pz.nombre.slice(0, 34).padEnd(36)} ${pz.dificultad.padEnd(8)}· ${pz.fp}${(pz.etapas ?? 1) > 1 ? ` × ${pz.etapas}` : ""}`).join("\n");
const fecha = new Date().toISOString().slice(0, 10);

writeFileSync(join(DIR, nombre), `-- ---------------------------------------------------------------------------
-- ${String(numero).padStart(4, "0")} — PLANTILLA DE MATERIAS: filas del catálogo (${materias.join(", ")}, ${fecha})
--
-- GENERADA por scripts/temas/migracion.mjs al integrar los paquetes de
-- temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
${tabla}
--
-- ADITIVA Y REPETIBLE: un insert con \`on conflict do nothing\`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
${filas.join(",\n")}
on conflict (activity_id) do nothing;
`);
console.log(`Escrita supabase/migrations/${nombre} con ${nuevas.length} Hacer.`);
