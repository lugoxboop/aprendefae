import { test } from "node:test";
import assert from "node:assert/strict";
import { MATERIAS_SALAS, temasDeSala, armarPreguntasSala, itemsDeMateria, TODA } from "../banco-salas.js";

/*
 * Las salas preguntan los casos de las actividades (pedido de Mateo, 2-dic):
 * todas las materias de la portada, cada pregunta con su caso, su papel y su
 * tema, y en la forma que acepta la base (0172, sin migración nueva).
 */

test("las tres materias de la portada tienen casos para jugar", () => {
  assert.deepEqual(MATERIAS_SALAS.map((m) => m.id), ["gestion-proyectos", "logistica", "macroeconomia"]);
  for (const m of MATERIAS_SALAS) {
    const temas = temasDeSala(m.id);
    assert.ok(temas.length >= 3, `${m.id}: ${temas.length} temas`);
    assert.equal(temas[0].id, TODA, `${m.id}: «Toda la materia» va primero`);
    for (const t of temas) assert.ok(t.disponibles >= 8, `${m.id}/${t.id}: solo ${t.disponibles} casos`);
  }
});

test("cada pregunta trae caso, papel, tema y una correcta que está entre sus opciones", () => {
  for (const m of MATERIAS_SALAS) {
    for (const t of temasDeSala(m.id)) {
      const ps = armarPreguntasSala(m.id, t.id, 10, mulberry(7));
      assert.equal(ps.length, Math.min(10, t.disponibles));
      assert.equal(new Set(ps.map((p) => p.clave)).size, ps.length, "sin repetidas");
      for (const p of ps) {
        assert.ok(p.detalle?.texto?.length > 10, `${p.clave}: sin caso`);
        assert.ok(p.detalle?.rotulo?.length > 5, `${p.clave}: sin papel`);
        assert.ok(p.subtema, `${p.clave}: sin tema`);
        assert.ok(p.rotulo, `${p.clave}: sin actividad`);
        assert.ok(p.opciones.length >= 2 && p.opciones.length <= 6, `${p.clave}: ${p.opciones.length} opciones`);
        assert.ok(p.opciones.some((o) => o.id === p.correcta), `${p.clave}: la correcta no está`);
        assert.equal(new Set(p.opciones.map((o) => o.id)).size, p.opciones.length, `${p.clave}: opciones repetidas`);
      }
    }
  }
});

test("una partida recorre actividades distintas mientras alcancen", () => {
  const ps = armarPreguntasSala("gestion-proyectos", TODA, 10, mulberry(3));
  const actividades = new Set(ps.map((p) => p.rotulo));
  assert.equal(actividades.size, 10);
});

/* En Proyectos y Logística la tarjeta corta («La vía.») solo se entiende sobre el mapa de su actividad.
   En Macro la pregunta ya nombra la cosa («¿Qué rama usa este instrumento?» → «Impuestos»). */
test("en Proyectos y Logística ninguna tarjeta es de una o dos palabras", () => {
  for (const m of ["gestion-proyectos", "logistica"]) for (const x of itemsDeMateria(m)) {
    assert.ok(x.enunciado.split(" ").length >= 3, `${x.clave}: «${x.enunciado}»`);
  }
});

function mulberry(a) {
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
