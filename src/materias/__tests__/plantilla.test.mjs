import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { generar, SALIDA } from "../../../scripts/temas/indexar.mjs";
import { revisarMateria, revisarPaquete } from "../esquema.js";
import {
  materiasPlantilla, materiaVisible, temaVisible, piezasDeTema, aprenderDeConcepto,
  leerExtra, extraDe, materiaParaRegistro, equipoVe,
} from "../registro.js";
import { SUBJECTS } from "../../data/subjects.js";

const MATERIA_OK = {
  id: "algebra", nombre: "Álgebra", descripcion: "Una frase.", tono: "violeta", icono: "Sigma",
  profesor: "Por confirmar", prefijo: "al-", estado: "preparacion", transversal: false, facultades: ["fae"],
  temas: [{ id: "uno", nombre: "Uno", resumen: "Una frase." }],
};
const PIEZA_OK = { id: "al-uno-a01", tipo: "aprender", formato: "ficha", nombre: "A", concepto: "fundamentos/igualdad", subtema: "s", orden: 1, bases: [], casoDelDia: false, sala: false };
const PAQ_OK = { materia: "algebra", tema: "uno", estado: "preparacion", subtemas: [{ id: "s", nombre: "S" }], piezas: [PIEZA_OK] };
const ctx = (extra = {}) => ({ materia: MATERIA_OK, carpeta: "algebra/uno", archivos: new Set(["plan.md", "piezas.json"]), conceptos: new Set(["fundamentos/igualdad"]), ...extra });

test("★★★ el índice generado dice lo mismo que temas/ (si falla: node --import ./scripts/cargador-jsx.mjs scripts/temas/indexar.mjs)", () => {
  const { errores, texto } = generar();
  assert.deepEqual(errores, [], "el revisor devolvió paquetes");
  assert.equal(readFileSync(SALIDA, "utf8"), texto);
});

test("revisor de materia: acepta la buena y nombra cada campo que falta", () => {
  assert.deepEqual(revisarMateria(MATERIA_OK, { carpeta: "algebra" }), []);
  const e = revisarMateria({ ...MATERIA_OK, tono: "rojo", prefijo: "al", temas: [] }, { carpeta: "otra" }).join("\n");
  assert.match(e, /· id: debe llamarse igual que su carpeta/);
  assert.match(e, /· tono:/);
  assert.match(e, /· prefijo:/);
  assert.match(e, /· temas:/);
});

test("★★★ revisor de paquete: devuelve con la causa lo que falta", () => {
  assert.deepEqual(revisarPaquete(PAQ_OK, ctx()), []);
  const malo = {
    ...PAQ_OK,
    piezas: [
      { ...PIEZA_OK, id: "xx-otro", concepto: "fundamentos/no-existe" },
      { id: "al-uno-h01", tipo: "hacer", formato: "componente", nombre: "H", concepto: "fundamentos/igualdad", subtema: "zzz", orden: 1, bases: [], dificultad: "medio", fp: 10, casoDelDia: true, sala: false, archivo: "piezas/h.jsx" },
      { id: "al-uno-v01", tipo: "video", formato: "youtube", nombre: "V", concepto: "fundamentos/igualdad", subtema: "s", orden: 1, bases: [], casoDelDia: false, sala: false },
    ],
  };
  const e = revisarPaquete(malo, ctx({ archivos: new Set(["piezas.json", "video.mp4"]) })).join("\n");
  assert.match(e, /falta plan\.md/);
  assert.match(e, /video\.mp4: los videos y audios no van al repositorio/);
  assert.match(e, /debe empezar por el prefijo de la materia «al-»/);
  assert.match(e, /no está en el mapa de bases/);
  assert.match(e, /subtema: «zzz» no está/);
  assert.match(e, /fp: para «medio» son 25 FP/);
  assert.match(e, /no existe piezas\/h\.jsx/);
  assert.match(e, /al menos 3 preguntas/);
  assert.match(e, /youtube: falta el id/);
  assert.match(e, /orden: 1 ya lo tiene/);
});

test("revisor: un id ya usado por otra pieza de la plataforma no se reutiliza", () => {
  const e = revisarPaquete(PAQ_OK, ctx({ idsAjenos: new Set(["al-uno-a01"]) })).join("\n");
  assert.match(e, /ya lo usa otra pieza/);
});

test("★★★ «en preparación»: un estudiante no ve la materia; el equipo sí", () => {
  for (const m of materiasPlantilla().filter((x) => x.estado === "preparacion")) {
    assert.equal(materiaVisible(m, false), false, m.id);
    assert.equal(materiaVisible(m, true), true, m.id);
  }
  assert.equal(equipoVe({ ubicacion: { search: "" } }), false);
});

test("el piloto está montado: Fundamentos con sus 7 fichas y Precálculo con factorización", () => {
  const ids = materiasPlantilla().map((m) => m.id);
  assert.ok(ids.includes("fundamentos") && ids.includes("precalculo"));
  const fichas = piezasDeTema("fundamentos", "bases").filter((p) => p.formato === "ficha");
  assert.equal(fichas.length, 7);
  const fund = materiasPlantilla().find((m) => m.id === "fundamentos");
  assert.equal(temaVisible(fund, "bases", true), true);
  assert.equal(temaVisible(fund, "bases", false), false);
});

test("el botón sabe llevar a Fundamentos: cada base tiene su Aprender en la plantilla", () => {
  for (const c of ["igualdad", "operaciones", "ecuacion", "fracciones", "potencias", "porcentajes", "leer-grafica"]) {
    const r = aprenderDeConcepto(`fundamentos/${c}`);
    assert.equal(r?.vista, "materia", c);
    assert.match(r.extra, /^fundamentos\.bases\.fun-bas-a\d\d-/);
  }
});

test("rutas: materia.tema.pieza ida y vuelta", () => {
  assert.deepEqual(leerExtra(extraDe("precalculo", "factorizacion", "pc-x")), { materiaId: "precalculo", temaId: "factorizacion", piezaId: "pc-x" });
  assert.deepEqual(leerExtra("precalculo"), { materiaId: "precalculo", temaId: null, piezaId: null });
});

test("★★★ las materias de la plantilla entran a SUBJECTS (FP, ranking, panel docente) con sus Hacer", () => {
  const f = SUBJECTS.fundamentos;
  assert.ok(f?.plantilla);
  const hacer = f.topics.flatMap((t) => t.actividades).filter((a) => a.clasificacion.tipo === "hacer");
  assert.deepEqual(hacer.map((a) => a.id), ["fun-bas-h01-balanza"]);
  assert.equal(hacer[0].clasificacion.fpBase, 10);
  assert.deepEqual(materiaParaRegistro({ id: "x", nombre: "X", temas: [] }).topics, []);
});

test("las cuentas de una pregunta no se parten en dos renglones", async () => {
  const { sinCortarCuentas } = await import("../HacerPreguntas.jsx");
  assert.equal(sinCortarCuentas("al otro: x = 5 − 2 = 3."), "al otro: x = 5 − 2 = 3.");
  assert.equal(sinCortarCuentas("sin cuentas"), "sin cuentas");
});
