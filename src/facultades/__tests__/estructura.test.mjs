import { test } from "node:test";
import assert from "node:assert/strict";
import {
  facultadesDeMateria, materiaEnFacultad, materiasDeFacultad, vistaPermitida,
  casoPorFacultadActivo, materiasDelCaso, materiasEnComun, facultadesConMateriaAbierta,
} from "../estructura.js";
import { aprenderDeConcepto } from "../../materias/registro.js";
import { FACULTADES, facultadesDelRegistro } from "../facultades.js";
import { revisarFacultad, revisarMateria } from "../../materias/esquema.js";

test("las facultades salen de sus fichas (temas/_facultades)", () => {
  assert.deepEqual(FACULTADES.map((f) => f.id), ["fae", "gri"]);
  assert.equal(facultadesDelRegistro().length, 2);
});

test("una materia dice a qué facultades sirve; lo viejo es de la FAE", () => {
  assert.deepEqual(facultadesDeMateria("calculo-1"), ["gri"]);
  assert.deepEqual(facultadesDeMateria("precalculo"), ["gri"], "Mateo, 10-dic: Precálculo es de Gobierno");
  assert.deepEqual(facultadesDeMateria("macroeconomia"), ["fae"]);
  assert.deepEqual(facultadesDeMateria("fundamentos"), ["fae", "gri"]);
});

test("cada inicio ve lo suyo y lo transversal (con el equipo)", () => {
  assert.deepEqual(materiasDeFacultad("gri", true).map((m) => m.id).sort(), ["calculo-1", "fundamentos", "precalculo"]);
  assert.deepEqual(materiasDeFacultad("fae", true).map((m) => m.id).sort(), ["fundamentos", "prospectiva"], "Mateo, 10-dic: Prospectiva es de Administración");
  assert.deepEqual(materiasDeFacultad("gri", false).map((m) => m.id), ["calculo-1"], "Cálculo 1 publicada (Mateo, 13-dic): el estudiante de Gobierno ya la ve");
});

test("★ «¿Te perdiste?» lleva a Fundamentos desde Gobierno, aunque la facultad sea fija", () => {
  const ruta = aprenderDeConcepto("fundamentos/igualdad");
  assert.ok(ruta, "el concepto tiene su Aprender");
  assert.equal(ruta.vista, "materia");
  assert.equal(vistaPermitida(ruta.vista, ruta.extra, "gri"), true);
  assert.equal(vistaPermitida("fundamentos", null, "gri"), true);
});

test("la facultad fija sigue cerrando lo de otras facultades", () => {
  assert.equal(vistaPermitida("macroeconomia", null, "gri"), false);
  assert.equal(vistaPermitida("materia", "precalculo", "fae"), false);
  assert.equal(vistaPermitida("materia", "calculo-1", "fae"), false);
  assert.equal(vistaPermitida("materia", "calculo-1.funciones", "gri"), true);
  assert.equal(vistaPermitida("macroeconomia", null, "fae"), true);
  assert.equal(vistaPermitida("perfil", null, "gri"), true);
});

test("el caso del día por facultad se activó al abrir la 2.ª facultad (Gobierno, 13-dic)", () => {
  assert.deepEqual([...facultadesConMateriaAbierta()], ["fae", "gri"]);
  assert.equal(casoPorFacultadActivo(), true);
  const lista = [{ id: "macroeconomia" }, { id: "calculo-1" }];
  assert.deepEqual(materiasDelCaso(lista, "gri"), [{ id: "calculo-1" }], "activo: cada facultad ve solo lo suyo");
  assert.deepEqual(materiasDelCaso(lista, "fae"), [{ id: "macroeconomia" }]);
  assert.deepEqual(materiasDelCaso(lista, "gri", true), [{ id: "calculo-1" }]);
  assert.deepEqual(materiasDelCaso(lista, "fae", true), [{ id: "macroeconomia" }]);
});

test("las salas solo ofrecen materias que todos tengan", () => {
  const lista = [{ id: "macroeconomia" }, { id: "calculo-1" }, { id: "fundamentos" }];
  assert.deepEqual(materiasEnComun(lista, ["fae"]).map((m) => m.id), ["macroeconomia", "fundamentos"]);
  assert.deepEqual(materiasEnComun(lista, ["fae", "gri"]).map((m) => m.id), ["fundamentos"]);
});

test("el revisor de fichas y el campo facultades dicen la causa", () => {
  assert.deepEqual(revisarFacultad({ id: "med", sigla: "MED", nombre: "Medicina", resumen: "x", tono: "#112233", logo: null, estado: "preparacion", nueva: true }, { archivo: "med.json" }), []);
  assert.match(revisarFacultad({ id: "med", sigla: "m" }, { archivo: "med.json" }).join("\n"), /sigla/);
  const base = { id: "x", nombre: "X", descripcion: "X", tono: "lima", icono: "Sigma", profesor: "P", prefijo: "x-", estado: "preparacion", temas: [{ id: "t", nombre: "T", resumen: "R" }] };
  assert.match(revisarMateria({ ...base, transversal: false }, { carpeta: "x" }).join("\n"), /facultades: falta/);
  assert.match(revisarMateria({ ...base, transversal: false, facultades: ["med"] }, { carpeta: "x", facultades: new Set(["fae"]) }).join("\n"), /«med» no existe/);
  assert.match(revisarMateria({ ...base, transversal: true, facultades: ["fae"] }, { carpeta: "x" }).join("\n"), /transversal/);
});
