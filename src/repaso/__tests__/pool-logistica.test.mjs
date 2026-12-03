import { test } from "node:test";
import assert from "node:assert/strict";

import { ACTIVIDADES_TRANSVERSALES, ubicacionDeActividad } from "../../data/subjects.js";
import { REPASOS, repasoDe, poolDel } from "../repasos.js";
import { estadoRepaso, vistaPreviaDelDia } from "../seleccion.js";
import { ID_REPASO_LOG, POOL_LOG, TEMAS_DEL_POOL_LOG } from "../../logistica/repaso/pool.js";
import { ITEMS_LOG } from "../../logistica/etiquetas.js";
import { hacerVisibles } from "../../logistica/Hacer.jsx";
import { REGLAS } from "../../docente/etiquetasItem.js";

/*
 * EL REPASO DIARIO DE LOGÍSTICA (pedido de Mateo, 3-dic-2026): el mismo de
 * Gestión de Proyectos, con la misma regla: SOLO pregunta lo que el estudiante
 * ya respondió en sus Hacer.
 */
const LOG = REPASOS[ID_REPASO_LOG];
const vio = (claves, ok = true) => new Map(claves.map((c) => [c, { ultimoEn: "2026-12-01T15:00:00Z", ultimoOk: ok, veces: 1 }]));

test("★ está dado de alta: transversal bajo el índice de Logística, con su pool y la regla soloVistos", () => {
  assert.equal(repasoDe(ID_REPASO_LOG), LOG);
  assert.equal(LOG.materiaId, "logistica");
  assert.equal(LOG.soloVistos, true);
  assert.ok(!LOG.poolCompleto);
  const t = ACTIVIDADES_TRANSVERSALES.find((a) => a.id === ID_REPASO_LOG);
  assert.equal(t.indice, "logistica");
  assert.equal(t.clasificacion.renovableDiario, true);
  assert.equal(t.clasificacion.fpBase, 60);
  assert.equal(t.publicado, undefined, "Mateo: todo publicado");
});

test("★ el pool sale de las Hacer publicadas de los tres temas: cada ítem es uno que la Hacer registra", () => {
  /* Logística es de cálculo: casillas y hojas (escribir cifras) no entran, como en GP. Quedan las preguntas de un toque (71 el 3-dic). */
  assert.ok(POOL_LOG.length >= 60, `pool demasiado corto: ${POOL_LOG.length}`);
  const claves = new Set();
  const visibles = new Set(TEMAS_DEL_POOL_LOG.flatMap((m) => hacerVisibles(m).map((p) => p.id)));
  for (const x of POOL_LOG) {
    assert.ok(!claves.has(x.clave), `clave repetida: ${x.clave}`);
    claves.add(x.clave);
    assert.equal(x.clave, `${x.actividad}:${x.itemId}`);
    assert.ok(visibles.has(x.actividad), `${x.actividad} no está publicada`);
    assert.equal(ubicacionDeActividad(x.actividad).temaId, x.materia);
    assert.ok(x.itemId in ITEMS_LOG[x.actividad], `${x.clave} no es un ítem que la Hacer registre`);
    assert.ok(x.opciones.length >= 2 && x.opciones.some((o) => o.id === x.correcta), x.clave);
    assert.ok(x.enunciado && typeof x.devolucion === "function", x.clave);
  }
  assert.deepEqual([...new Set(POOL_LOG.map((x) => x.materia))].sort(), [...TEMAS_DEL_POOL_LOG].sort());
  assert.ok(new Set(POOL_LOG.map((x) => x.actividad)).size >= 10);
});

test("★ REGLA DE MATEO: nunca pregunta un ítem que el estudiante no ha respondido", () => {
  const [a, b, c] = [...new Set(POOL_LOG.map((x) => x.actividad))];
  const hechas = new Set([a, b, c]);
  assert.deepEqual(poolDel(LOG, hechas, new Map()), []);
  const vistos = POOL_LOG.filter((x) => hechas.has(x.actividad)).slice(0, 12).map((x) => x.clave);
  assert.equal(vistos.length, 12);
  assert.deepEqual(poolDel(LOG, hechas, vio(vistos)).map((x) => x.clave).sort(), [...vistos].sort());
  for (const dia of ["2026-12-03T15:00:00Z", "2026-12-10T15:00:00Z"]) {
    const { items } = vistaPreviaDelDia({ hechas, historial: vio(vistos, false), ahora: new Date(dia), usuarioId: "u1", repaso: LOG });
    assert.equal(items.length, 10);
    for (const x of items) assert.ok(vistos.includes(x.clave), `preguntó ${x.clave}, que no había respondido`);
  }
  assert.equal(estadoRepaso({ hechas, hechoHoy: false, historial: vio(vistos) }, LOG), "listo");
  assert.equal(estadoRepaso({ hechas: new Set([a, b]), hechoHoy: false, historial: vio(vistos) }, LOG), "pocas-actividades");
});

test("el panel docente nombra los ítems del repaso con la regla de su Hacer", () => {
  const x = POOL_LOG[0];
  assert.equal(REGLAS[ID_REPASO_LOG](x.clave), ITEMS_LOG[x.actividad][x.itemId]);
});

test("el pool no viaja a los índices de otras materias: repasos.js solo importa el alta", async () => {
  const { readFile } = await import("node:fs/promises");
  const fuente = await readFile(new URL("../repasos.js", import.meta.url), "utf8");
  assert.ok(!/(from|import)\s*\(?\s*["'][^"']*logistica\/repaso\/pool/.test(fuente));
  assert.equal(repasoDe(ID_REPASO_LOG).pool, POOL_LOG);
});
