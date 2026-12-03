import { test } from "node:test";
import assert from "node:assert/strict";
import { caminoDe, materiaInicial, fraseDeMascota } from "../camino.js";
import { SUBJECTS, actividadesDeTipo, HACER } from "../../data/subjects.js";
import { POR_DEFECTO } from "../bandera.js";

test("la prueba no le cambia la portada a nadie: por defecto, la actual", () => {
  assert.equal(POR_DEFECTO, "actual");
});

test("sin nada hecho, el actual es el primer tema", () => {
  const c = caminoDe("macroeconomia", new Set());
  assert.equal(c.actual, 0);
  assert.equal(c.temas[0].estado, "actual");
  assert.ok(c.temas.slice(1).every((t) => t.estado === "pendiente"));
});

test("con los retos del primer tema hechos, avanza al segundo", () => {
  const t1 = SUBJECTS.macroeconomia.topics[0];
  const hechas = new Set(actividadesDeTipo(t1, HACER).map((a) => a.id));
  const c = caminoDe("macroeconomia", hechas);
  assert.equal(c.temas[0].estado, "hecho");
  assert.equal(c.actual, 1);
  assert.equal(c.hechos, 1);
});

test("la materia de inicio: la guardada, si no la más trabajada", () => {
  assert.equal(materiaInicial({ logistica: new Set(["a", "b"]) }), "logistica");
  assert.equal(materiaInicial({ logistica: new Set(["a"]) }, "gestion-proyectos"), "gestion-proyectos");
  assert.equal(materiaInicial({}, "inventada"), "macroeconomia");
});

test("la frase nunca inventa fechas de parcial", () => {
  const c = caminoDe("logistica", new Set());
  const { frase } = fraseDeMascota(c, c.temas[c.actual], true);
  assert.match(frase, /Planeación agregada/);
  assert.doesNotMatch(frase, /parcial/i);
});
