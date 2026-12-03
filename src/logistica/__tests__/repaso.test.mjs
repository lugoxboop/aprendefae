/*
 * Logística · el Repaso Diario (3-dic-2026): dado de alta, con pool propio,
 * solo de lo que el estudiante ya respondió, y con claves que coinciden con
 * las de las Hacer (`<hacer>:<ítem>`).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { POOL_LOG, ID_REPASO_LOG } from "../repaso/pool.js";
import { repasoDe, poolDel } from "../../repaso/repasos.js";
import { ACTIVIDADES_TRANSVERSALES } from "../../data/subjects.js";
import { TEXTOS_LOG } from "../textos.js";
import { MINIMO_POOL } from "../../repaso/repaso.js";
import { etiquetaDeItem } from "../../docente/etiquetasItem.js";

test("el repaso está dado de alta y su banner sale en el índice de Logística", () => {
  const r = repasoDe(ID_REPASO_LOG);
  assert.equal(r.materiaId, "logistica");
  assert.equal(r.soloVistos, true);
  assert.equal(r.pool, POOL_LOG);
  const a = ACTIVIDADES_TRANSVERSALES.find((x) => x.id === ID_REPASO_LOG);
  assert.equal(a.indice, "logistica");
  assert.equal(a.clasificacion.renovableDiario, true);
});

test("el pool: de los tres temas y el repaso, sin claves repetidas, con su clave entre las opciones", () => {
  assert.ok(POOL_LOG.length >= 60, `solo ${POOL_LOG.length} ítems`);
  assert.equal(new Set(POOL_LOG.map((x) => x.clave)).size, POOL_LOG.length);
  for (const t of ["log-planeacion", "log-pronosticos", "log-inventarios", "log-repaso"]) {
    assert.ok(POOL_LOG.some((x) => x.materia === t), `sin ítems de ${t}`);
  }
  for (const x of POOL_LOG) {
    assert.ok(TEXTOS_LOG[x.actividad], x.clave);
    assert.ok(x.opciones.some((o) => o.id === x.correcta), x.clave);
    assert.ok(x.enunciado, x.clave);
  }
});

test("solo pregunta lo visto: sin historial no hay nada; con lo respondido, solo eso", () => {
  const r = repasoDe(ID_REPASO_LOG);
  const hechas = new Set(POOL_LOG.map((x) => x.actividad));
  assert.equal(poolDel(r, hechas, new Set()).length, 0);
  const vistos = new Set(POOL_LOG.slice(0, MINIMO_POOL).map((x) => x.clave));
  assert.deepEqual(poolDel(r, hechas, vistos).map((x) => x.clave), [...vistos]);
});

test("el panel docente etiqueta cada ítem del repaso con el de su Hacer", () => {
  for (const x of POOL_LOG.slice(0, 20)) {
    assert.ok(etiquetaDeItem(ID_REPASO_LOG, x.clave), `sin etiqueta: ${x.clave}`);
  }
});
