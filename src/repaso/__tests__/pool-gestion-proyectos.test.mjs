import { test } from "node:test";
import assert from "node:assert/strict";

import { ACTIVIDADES_TRANSVERSALES, ubicacionDeActividad } from "../../data/subjects.js";
import { MINIMO_POOL } from "../repaso.js";
import { REPASOS, repasoDe, poolDel } from "../repasos.js";
import { estadoRepaso, vistaPreviaDelDia, unidadesDe } from "../seleccion.js";
import { ID_REPASO_GP, POOL_GP, TEMAS_DEL_POOL_GP } from "../../gestion-proyectos/repaso/pool.js";
import { ITEMS_GP } from "../../gestion-proyectos/etiquetas.js";
import { hacerVisibles } from "../../gestion-proyectos/Hacer.jsx";
import { REGLAS } from "../../docente/etiquetasItem.js";

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * EL REPASO DIARIO DE GESTIÓN DE PROYECTOS (orden de Mateo, 29-nov-2026).
 *
 * La regla que manda: SOLO pregunta lo que el estudiante ya hizo. No basta con
 * haber completado la Hacer —las Hacer sortean del banco—: el ítem tiene que
 * estar en su historial (repasos.js · soloVistos).
 * ═══════════════════════════════════════════════════════════════════════════
 */

const GP = REPASOS[ID_REPASO_GP];
const vio = (claves, ok = true) => new Map(claves.map((c) => [c, { ultimoEn: "2026-11-20T15:00:00Z", ultimoOk: ok, veces: 1 }]));

test("★ está dado de alta: transversal bajo el índice de GP, con su pool y la regla soloVistos", () => {
  assert.equal(repasoDe(ID_REPASO_GP), GP);
  assert.equal(GP.materiaId, "gestion-proyectos");
  assert.equal(GP.soloVistos, true);
  assert.ok(!GP.poolCompleto, "el pool entero preguntaría lo que no se ha jugado");
  const t = ACTIVIDADES_TRANSVERSALES.find((a) => a.id === ID_REPASO_GP);
  assert.equal(t.indice, "gestion-proyectos");
  assert.equal(t.clasificacion.renovableDiario, true);
  assert.equal(t.publicado, undefined, "Mateo: todo publicado");
});

test("★ el pool sale de las Hacer publicadas, sin copiar contenido: cada ítem es uno que la Hacer manda en su detalle", () => {
  assert.ok(POOL_GP.length >= 1000, `pool demasiado corto: ${POOL_GP.length}`);
  const claves = new Set();
  const visibles = new Set(TEMAS_DEL_POOL_GP.flatMap((m) => hacerVisibles(m).map((p) => p.id)));
  for (const x of POOL_GP) {
    assert.ok(!claves.has(x.clave), `clave repetida: ${x.clave}`);
    claves.add(x.clave);
    assert.equal(x.clave, `${x.actividad}:${x.itemId}`);
    assert.ok(visibles.has(x.actividad), `${x.actividad} no está publicada`);
    assert.equal(ubicacionDeActividad(x.actividad).temaId, x.materia);
    /* El mismo id que la Hacer registra: un solo historial entre actividad y repaso. */
    assert.ok(x.itemId in ITEMS_GP[x.actividad], `${x.clave} no es un ítem que la Hacer registre`);
    assert.ok(x.opciones.length >= 2 && x.opciones.some((o) => o.id === x.correcta), x.clave);
    assert.ok(x.enunciado && typeof x.devolucion === "function", x.clave);
  }
  /* Casi todas las Hacer aportan; las que no, son de otra mecánica (ordenar, casillas, memorando…). */
  assert.ok(new Set(POOL_GP.map((x) => x.actividad)).size >= 120);
  /* Los seis temas aportan. */
  assert.deepEqual([...new Set(POOL_GP.map((x) => x.materia))].sort(), [...TEMAS_DEL_POOL_GP].sort());
});

test("★ REGLA DE MATEO: nunca pregunta un ítem que el estudiante no ha respondido", () => {
  const [a, b, c] = [...new Set(POOL_GP.map((x) => x.actividad))];
  const hechas = new Set([a, b, c]);
  const deHechas = POOL_GP.filter((x) => hechas.has(x.actividad));
  /* Solo hizo las tres actividades, pero el historial no tiene ningún ítem: no hay nada que preguntar. */
  assert.deepEqual(poolDel(GP, hechas, new Map()), []);
  assert.deepEqual(poolDel(GP, hechas), []);
  /* Vio 12 ítems (los de su partida): el pool son esos 12, ni uno más. */
  const vistos = deHechas.filter((_, i) => i % 2 === 0).slice(0, 12).map((x) => x.clave);
  assert.equal(vistos.length, 12);
  const historial = vio(vistos);
  assert.deepEqual(poolDel(GP, hechas, historial).map((x) => x.clave).sort(), [...vistos].sort());
  /* Un ítem visto de una actividad que (aún) no cuenta como hecha tampoco entra. */
  const ajeno = POOL_GP.find((x) => !hechas.has(x.actividad)).clave;
  assert.ok(!poolDel(GP, hechas, vio([...vistos, ajeno])).some((x) => x.clave === ajeno));
  /* La tirada del día sale solo de lo visto, días después y con fallos incluidos. */
  for (const dia of ["2026-11-29T15:00:00Z", "2026-12-03T15:00:00Z", "2026-12-20T15:00:00Z"]) {
    const { items } = vistaPreviaDelDia({ hechas, historial: vio(vistos, false), ahora: new Date(dia), usuarioId: "u1", repaso: GP });
    assert.equal(items.length, 10);
    for (const x of items) assert.ok(vistos.includes(x.clave), `preguntó ${x.clave}, que no había respondido`);
  }
});

test("★ el estado: con lo visto por debajo del mínimo dice «pool corto», no arma una partida", () => {
  const acts = [...new Set(POOL_GP.map((x) => x.actividad))].slice(0, 3);
  const hechas = new Set(acts);
  const pocos = POOL_GP.filter((x) => hechas.has(x.actividad)).slice(0, MINIMO_POOL - 1).map((x) => x.clave);
  assert.equal(estadoRepaso({ hechas, hechoHoy: false, historial: vio(pocos) }, GP), "pool-corto");
  const bastan = POOL_GP.filter((x) => hechas.has(x.actividad)).slice(0, MINIMO_POOL).map((x) => x.clave);
  assert.equal(unidadesDe(poolDel(GP, hechas, vio(bastan))).length, MINIMO_POOL);
  assert.equal(estadoRepaso({ hechas, hechoHoy: false, historial: vio(bastan) }, GP), "listo");
  assert.equal(estadoRepaso({ hechas: new Set(acts.slice(0, 2)), hechoHoy: false, historial: vio(bastan) }, GP), "pocas-actividades");
});

test("la retro de cada pregunta es la del ítem de la Hacer", () => {
  const x = POOL_GP.find((i) => i.actividad === "gp26-pla-c05-h01-teatro" && i.itemId === "c5h01-01");
  assert.ok(x);
  assert.equal(x.correcta, "producto");
  assert.deepEqual(x.devolucion("proyecto"), [{ tipo: "retro", texto: "Es una función de la app: alcance del producto." }]);
});

test("el panel docente nombra los ítems del repaso con la regla de su Hacer", () => {
  const x = POOL_GP[0];
  assert.equal(REGLAS[ID_REPASO_GP](x.clave), ITEMS_GP[x.actividad][x.itemId]);
});

test("el pool no viaja a los índices de otras materias: repasos.js solo importa el alta", async () => {
  const { readFile } = await import("node:fs/promises");
  const fuente = await readFile(new URL("../repasos.js", import.meta.url), "utf8");
  assert.ok(!/(from|import)\s*\(?\s*["'][^"']*gestion-proyectos\/repaso\/pool/.test(fuente), "repasos.js cargaría los textos de las 141 Hacer en cada índice");
  /* Y quien sí lo importa lo deja registrado: el mismo arreglo. */
  assert.equal(repasoDe(ID_REPASO_GP).pool, POOL_GP);
});
