#!/usr/bin/env node
/*
 * EL SCRIPT BARATO DE TURNO (línea de producción de materias).
 *
 *   node scripts/cola/turno.mjs <erwin|noether|jane|gen>
 *
 * Mira si hay algo en LA etapa de ese agente en la orden activa de la cola.
 *   - Imprime «NADA …» y sale con código 0  → el turno termina ahí, sin leer nada más.
 *   - Imprime «TRABAJO …» y sale con código 10 → la lista de etapas y en qué pieza retomar.
 *   - Código 1 → error (sin red, rama inexistente): el turno termina y lo reintenta el siguiente.
 * Para Erwin añade siempre la línea «BUZON …»: además de la cola, debe mirar el
 * buzón de Drive (una sola consulta) por si llegó una materia nueva.
 */
import { AGENTES, resumenTurno } from "../../src/cola/linea.js";
import { leer } from "./almacen.mjs";

const agente = (process.argv[2] ?? "").toLowerCase();
if (!AGENTES.includes(agente)) {
  console.error(`uso: node scripts/cola/turno.mjs <${AGENTES.join("|")}>`);
  process.exit(2);
}
try {
  const datos = leer();
  const r = resumenTurno(agente, datos);
  for (const l of r.lineas) console.log(l);
  if (agente === "erwin") {
    const conocidas = datos.map((d) => d.orden.origen?.carpeta).filter(Boolean);
    console.log(`BUZON revisar hijos de 1GrBtkQsM5atBXp60UL65okxdBVOaYGFz; carpetas ya en la cola: ${conocidas.join(", ") || "(ninguna)"}`);
  }
  process.exit(r.hay ? 10 : 0);
} catch (e) {
  console.log(`ERROR ${agente}: ${e.message}`);
  process.exit(1);
}
