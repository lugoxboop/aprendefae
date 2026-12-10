import { test } from "node:test";
import assert from "node:assert/strict";
import { ordenesEnTrabajo, pendientesDe, empezar, marcarPieza, terminar, bloquear, ordenActiva, resumenTurno, tablero, claves, comprobarDueno } from "./linea.js";

const orden = (extra = {}) => ({ id: "0001-precalculo-fae", n: 1, nombre: "Precálculo", facultad: "fae", estado: "en-curso",
  temas: [{ id: "a", nombre: "A" }, { id: "b", nombre: "B" }, { id: "c", nombre: "C" }], ...extra });
const H = { estado: "hecha" };
const siguiente = (ag, o, et) => pendientesDe(ag, o, et).map((x) => x.clave);

test("sin alta, solo Erwin tiene trabajo", () => {
  const o = orden({ temas: [], estado: "nueva" });
  assert.deepEqual(siguiente("erwin", o, {}), ["_materia.alta"]);
  for (const a of ["noether", "jane", "gen"]) assert.deepEqual(siguiente(a, o, {}), []);
});

test("cadena: Noether arma el plan del tema siguiente antes de sus Aprender", () => {
  const o = orden();
  const et = { "_materia.alta": H };
  assert.deepEqual(siguiente("noether", o, et), ["a.plan"]);
  et["a.plan"] = H;
  assert.deepEqual(siguiente("noether", o, et), ["b.plan"]);
  assert.deepEqual(siguiente("jane", o, et), ["a.videos"]);
  assert.deepEqual(siguiente("gen", o, et), ["a.actividades"]);
  et["b.plan"] = H;
  assert.deepEqual(siguiente("noether", o, et), ["a.aprender", "c.plan"]);
  et["c.plan"] = H;
  assert.deepEqual(siguiente("noether", o, et).slice(0, 1), ["a.aprender"]);
});

test("Gen no espera los Aprender, pero la alineación sí", () => {
  const o = orden();
  const et = { "_materia.alta": H, "a.plan": H, "a.actividades": H };
  assert.ok(!siguiente("gen", o, et).includes("a.alinear"));
  et["b.plan"] = H; et["a.aprender"] = H;
  assert.equal(siguiente("gen", o, et)[0], "a.alinear");
});

test("Erwin integra cuando el tema tiene todo, y cierra al final", () => {
  const o = orden({ temas: [{ id: "a", nombre: "A" }] });
  const et = { "_materia.alta": H, "a.plan": H, "a.aprender": H, "a.videos": H, "a.actividades": H };
  assert.deepEqual(siguiente("erwin", o, et), []);
  et["a.alinear"] = H;
  assert.deepEqual(siguiente("erwin", o, et), ["a.integrar"]);
  et["a.integrar"] = H;
  assert.deepEqual(siguiente("erwin", o, et), ["_materia.cierre"]);
  et["_materia.cierre"] = H;
  assert.deepEqual(siguiente("erwin", o, et), ["_materia.aviso"]);
});

test("lo empezado va primero y retoma en la primera casilla sin marcar", () => {
  const o = orden();
  let e = empezar("noether", "b.plan", undefined, [{ id: "p1" }, { id: "p2" }, { id: "p3" }]);
  e = marcarPieza("noether", "b.plan", e, "p1");
  const et = { "_materia.alta": H, "a.plan": H, "b.plan": e };
  const r = resumenTurno("noether", [{ orden: o, etapas: et }]);
  assert.ok(r.hay);
  assert.match(r.lineas[1], /b\.plan .*retoma en «p2» \(1\/3\)/);
  assert.throws(() => terminar("noether", "b.plan", e), /faltan 2/);
});

test("bloqueada no se ofrece; dueño equivocado no puede marcar", () => {
  const o = orden();
  const et = { "_materia.alta": H, "a.plan": H, "a.videos": bloquear("jane", "a.videos", undefined, "falta el audio") };
  assert.deepEqual(siguiente("jane", o, et), []);
  assert.throws(() => comprobarDueno("gen", "a.videos"), /es de jane/);
});

test("una materia a la vez, por orden de llegada", () => {
  const o1 = orden({ id: "1", n: 1, estado: "esperando-visto-bueno" });
  const o2 = orden({ id: "2", n: 2, estado: "en-curso" });
  const o3 = orden({ id: "3", n: 3, estado: "nueva" });
  assert.equal(ordenActiva([o3, o1, o2]).id, "2");
  const r = resumenTurno("jane", [{ orden: o2, etapas: {} }, { orden: o3, etapas: {} }]);
  assert.match(r.lineas[0], /^NADA jane/);
});

test("el tablero muestra etapas, bloqueos y decisiones", () => {
  const o = orden();
  const et = { "_materia.alta": { ...H, decisiones: [{ texto: "sin sílabo: Stewart 7.ª" }] }, "a.plan": H,
    "a.videos": bloquear("jane", "a.videos", undefined, "sin voz") };
  const md = tablero([{ orden: o, etapas: et }], { generado: "x" });
  assert.match(md, /\| 1\. A \| ✅ \| — \| ⛔ \| ▶ \|/);
  assert.match(md, /Bloqueado:[\s\S]*sin voz/);
  assert.match(md, /Stewart/);
  assert.equal(claves(o).length, 2 + 1 + 3 * 6);
});

import { leerCarpeta } from "./linea.js";
test("las carpetas de Mateo se leen aunque vengan con guion corto y sin tildes", () => {
  const facultades = [{ id: "fae", sigla: "FAE", nombre: "Administración de Empresas" }, { id: "gri", sigla: "GRI", nombre: "Gobierno y Relaciones Internacionales" }];
  const materias = [{ id: "precalculo", nombre: "Precálculo" }, { id: "calculo-1", nombre: "Cálculo 1" }];
  const ver = (t) => leerCarpeta(t, { facultades, materias });
  assert.deepEqual([ver("Precalculo- gobierno y relaciones").materia, ver("Precalculo- gobierno y relaciones").facultad], ["precalculo", "gri"]);
  assert.equal(ver("Calculo 1- Gobierno y relaciones").materia, "calculo-1");
  const pc2 = ver("Pensamiento critico 2-Gobierno y relaciones");
  assert.deepEqual([pc2.materia, pc2.nombre, pc2.materiaExiste, pc2.facultad], ["pensamiento-critico-2", "Pensamiento critico 2", false, "gri"]);
  assert.equal(ver("Pensamiento critico 1 - Gobierno y relaciones").facultad, "gri");
  assert.equal(ver("Cálculo 2 — FAE").facultad, "fae");
  assert.equal(ver("Ética — Derecho").facultad, null);
  assert.equal(ver("Sin facultad").ok, false);
});

test("una orden paralela se trabaja a la vez que la de la línea, y sus etapas en pausa no se ofrecen", () => {
  const o1 = { id: "1", n: 1, nombre: "A", facultad: "gri", estado: "en-curso", temas: [{ id: "t" }] };
  const o2 = { id: "2", n: 2, nombre: "B", facultad: "gri", estado: "nueva", temas: [{ id: "u" }], paralela: true, pausa: ["videos"] };
  const o3 = { id: "3", n: 3, nombre: "C", facultad: "gri", estado: "nueva", temas: [] };
  assert.deepEqual(ordenesEnTrabajo([o3, o2, o1]).map((o) => o.id), ["1", "2"]);
  const h = { estado: "hecha" };
  const et2 = { "_materia.alta": h, "u.plan": h };
  assert.deepEqual(pendientesDe("jane", o2, et2), []);
  const r = resumenTurno("noether", [{ orden: o1, etapas: { "_materia.alta": h, "t.plan": h, "t.aprender": h } }, { orden: o2, etapas: et2 }]);
  assert.equal(r.hay, true);
  assert.equal(r.activa.id, "2");
  assert.ok(r.lineas[0].includes("en paralelo"));
  // integrar no espera los videos en pausa
  const et3 = { ...et2, "u.aprender": h, "u.actividades": h, "u.alinear": h };
  assert.deepEqual(pendientesDe("erwin", o2, et3).map((x) => x.clave), ["u.integrar"]);
});
