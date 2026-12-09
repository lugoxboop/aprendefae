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
import { FACULTADES_PLANTILLA } from "../../src/materias/paquetes.generado.js";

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
/* Las facultades que la base todavía no conoce (public.facultades, 0184): una facultad nueva = una fila. */
const facConFila = new Set();
for (const f of archivos) {
  const sql = readFileSync(join(DIR, f), "utf8");
  const bloque = /insert into public\.facultades[^;]*;/gi;
  for (const b of sql.match(bloque) ?? []) for (const m of b.matchAll(/\(\s*'([a-z]{2,12})'\s*,/g)) facConFila.add(m[1]);
}
const facNuevas = FACULTADES_PLANTILLA.filter((f) => !facConFila.has(f.id));
if (nuevas.length === 0 && facNuevas.length === 0) { console.log("Sin Hacer ni facultades nuevas: no hace falta migración."); process.exit(0); }

const usados = archivos.map((f) => Number(f.slice(0, 4))).filter((n) => n >= DESDE && n <= HASTA);
const numero = usados.length ? Math.max(...usados) + 1 : DESDE;
if (numero > HASTA) { console.error("El rango de la plantilla (0300-0499) se agotó: ampliarlo en guardian-migraciones.mjs y nocturno.md."); process.exit(1); }
const materias = [...new Set(nuevas.map((pz) => pz.materiaId))];
const partes = [...facNuevas.map((f) => `facultad_${f.id}`), ...materias];
const nombre = `${String(numero).padStart(4, "0")}_plantilla_${partes.join("_")}.sql`;
const sqlTxt = (s) => `'${String(s).replace(/'/g, "''")}'`;
const filas = nuevas.map((pz) => `  (${sqlTxt(pz.id)}, ${sqlTxt(pz.materiaId)}, ${sqlTxt(temaServidor(pz.materiaId, pz.temaId))}, 'evaluativa', ${sqlTxt(pz.dificultad)}, ${pz.fp}, ${pz.etapas ?? 1})`);
const tabla = nuevas.map((pz) => `--   ${pz.id.padEnd(36)} ${pz.nombre.slice(0, 34).padEnd(36)} ${pz.dificultad.padEnd(8)}· ${pz.fp}${(pz.etapas ?? 1) > 1 ? ` × ${pz.etapas}` : ""}`).join("\n");
const fecha = new Date().toISOString().slice(0, 10);

const bloqueFac = facNuevas.length ? `
-- Las facultades nuevas (temas/_facultades). Con esto la base las acepta en
-- facultad_elegir(); el registro las muestra según su estado en la ficha.
insert into public.facultades (id, sigla, nombre)
values
${facNuevas.map((f) => `  (${sqlTxt(f.id)}, ${sqlTxt(f.sigla)}, ${sqlTxt(f.nombre)})`).join(",\n")}
on conflict (id) do nothing;
` : "";
const bloqueHacer = nuevas.length ? `
insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
${filas.join(",\n")}
on conflict (activity_id) do nothing;
` : "";

writeFileSync(join(DIR, nombre), `-- ---------------------------------------------------------------------------
-- ${String(numero).padStart(4, "0")} — PLANTILLA DE MATERIAS: ${partes.join(", ")} (${fecha})
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
${tabla || "--   (sin Hacer nuevas)"}
--
-- ADITIVA Y REPETIBLE: inserts con \`on conflict do nothing\`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------
${bloqueFac}${bloqueHacer}`);
console.log(`Escrita supabase/migrations/${nombre}: ${facNuevas.length} facultad(es), ${nuevas.length} Hacer.`);
