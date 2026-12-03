/*
 * Logística: el esqueleto se sostiene y las piezas que entren cumplen el contrato.
 *
 *   1. Los tres temas del profesor (2-dic: reemplazan el esqueleto de siete
 *      módulos del 1-dic), ids de subtema únicos y con el prefijo de su materia.
 *   2. Un espacio por módulo; cada pieza con prefijo log26-, sin chocar con
 *      ningún id del sitio (ni retirado) y con subtemas que existen.
 *   3. Lo que no está en PUBLICADAS no llega a subjects.js.
 *   4. Cada módulo tiene su tono y su dibujo, y la materia su tarjeta y fondos.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { MODULOS, SUBTEMAS, MATERIA } from "../estructura.js";
import { PIEZAS, PUBLICADAS, PREFIJO_PIEZA, todasLasPiezas, materiaParaRegistro } from "../catalogo.js";
import { SUBJECTS } from "../../data/subjects.js";
import { NOMBRE_DE_RETIRADA } from "../../data/retiradas.js";
import { identidadDeTema } from "../../components/shared/TarjetaTema.jsx";
import { FONDOS_DE_MATERIA } from "../../resumen/tarjeta.js";

test("los tres temas del profesor, en el orden del curso, y el repaso al final", () => {
  assert.deepEqual(MODULOS.map((m) => m.id), ["log-planeacion", "log-pronosticos", "log-inventarios", "log-repaso"]);
  for (const m of MODULOS) {
    assert.ok(m.titulo && m.resumen, `${m.id} sin título o resumen`);
    assert.ok(m.subtemas.length > 0, `${m.id} sin subtemas`);
  }
});

test("subtemas únicos y con prefijo log-", () => {
  const ids = MODULOS.flatMap((m) => m.subtemas.map((s) => s.id));
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual([...ids].sort(), Object.keys(SUBTEMAS).sort());
  for (const id of ids) assert.match(id, /^log-[a-z]{3}-[a-z0-9-]+$/);
});

test("un espacio por módulo; las piezas cumplen el contrato", () => {
  assert.deepEqual(Object.keys(PIEZAS), MODULOS.map((m) => m.id));
  const subtemas = new Set(Object.keys(SUBTEMAS));
  const otros = new Set();
  for (const [mid, materia] of Object.entries(SUBJECTS)) {
    if (mid === MATERIA) continue;
    for (const t of materia.topics ?? []) for (const a of t.actividades ?? []) otros.add(a.id);
  }
  const vistos = new Set();
  for (const pz of todasLasPiezas()) {
    assert.ok(pz.id.startsWith(PREFIJO_PIEZA), `${pz.id} sin prefijo ${PREFIJO_PIEZA}`);
    assert.ok(!vistos.has(pz.id), `${pz.id} repetido`);
    vistos.add(pz.id);
    assert.ok(!otros.has(pz.id) && !NOMBRE_DE_RETIRADA?.[pz.id], `${pz.id} choca con un id del sitio`);
    assert.ok(["aprender", "hacer"].includes(pz.tipo), `${pz.id} sin tipo`);
    for (const s of pz.subtemas ?? []) assert.ok(subtemas.has(s), `${pz.id}: subtema ${s} no existe`);
    if (pz.tipo === "hacer") assert.equal(pz.clasificacion?.tipo, "hacer", `${pz.id} sin clasificación`);
  }
  for (const id of PUBLICADAS) assert.ok(vistos.has(id), `${id} publicada sin pieza`);
});

test("subjects.js trae solo lo publicado", () => {
  assert.deepEqual(SUBJECTS[MATERIA], materiaParaRegistro());
  const publicados = SUBJECTS[MATERIA].topics.flatMap((t) => t.actividades.map((a) => a.id));
  assert.deepEqual([...publicados].sort(), [...PUBLICADAS].sort());
});

test("identidad: cada módulo con tono y dibujo propios; la materia con fondo de tarjeta", () => {
  const tonos = MODULOS.map((m, i) => identidadDeTema(MATERIA, m, i));
  for (const [i, t] of tonos.entries()) assert.ok(t.Glifo, `${MODULOS[i].id} sin dibujo`);
  assert.equal(new Set(tonos.map((t) => t.nombreTono)).size, MODULOS.length, "dos módulos con el mismo tono");
  assert.equal(typeof FONDOS_DE_MATERIA[MATERIA], "function");
});
