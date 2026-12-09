import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CONCEPTOS, MATERIAS_BASE } from "../mapa.js";
import { validarMapa, cadena, basePendiente, profundidad, indexar, concepto } from "../grafo.js";
import { PUBLICADO, basesVisibles } from "../interruptor.js";
import { estaRepasada, marcarRepasada, sumarFallo, fallosDe, reiniciarFallos, registrarAyuda } from "../registro.js";

function almacen() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
}

test("★★★ el mapa de bases está sano: ids, materias, bases existentes, sin ciclos, ideas ≤ 40 palabras", () => {
  assert.deepEqual(validarMapa(), []);
});

test("★★★ Fundamentos trae las siete bases que pidió Mateo", () => {
  const ids = CONCEPTOS.filter((c) => c.materia === "fundamentos").map((c) => c.id).sort();
  assert.deepEqual(ids, [
    "fundamentos/ecuacion", "fundamentos/fracciones", "fundamentos/igualdad", "fundamentos/leer-grafica",
    "fundamentos/operaciones", "fundamentos/porcentajes", "fundamentos/potencias",
  ]);
  assert.equal(MATERIAS_BASE.fundamentos.transversal, true);
});

test("★★★ toda técnica de factorización baja por su cadena hasta «qué es una igualdad»", () => {
  for (const c of CONCEPTOS.filter((x) => x.tema === "factorizacion")) {
    const cad = cadena(c.id);
    assert.equal(cad[0], "fundamentos/igualdad", `${c.id} empieza en ${cad[0]}`);
    assert.ok(!cad.includes(c.id), `${c.id} no debe salir en su propia cadena`);
  }
});

test("la cadena va de la más profunda a la más cercana: cada base sale después de sus propias bases", () => {
  for (const c of CONCEPTOS) {
    const cad = cadena(c.id);
    cad.forEach((id, i) => {
      for (const b of concepto(id).bases) assert.ok(cad.indexOf(b) < i, `${c.id}: ${b} debe ir antes que ${id}`);
    });
    assert.equal(new Set(cad).size, cad.length, `${c.id}: cadena con repetidos`);
  }
});

test("basePendiente devuelve la primera que falta y null si están todas", () => {
  const repasadas = new Set(["fundamentos/igualdad", "fundamentos/operaciones"]);
  const falta = basePendiente("precalculo/factor-comun", (id) => repasadas.has(id));
  assert.equal(falta, "precalculo/expresiones-equivalentes");
  const todas = new Set(cadena("precalculo/factor-comun"));
  assert.equal(basePendiente("precalculo/factor-comun", (id) => todas.has(id)), null);
  assert.equal(basePendiente("fundamentos/igualdad", () => false), null, "la igualdad no tiene bases");
});

test("validarMapa detecta ciclos, bases inexistentes, ids mal formados e ideas largas", () => {
  const ficha = { idea: "corta", ejemplos: [], minutos: 2 };
  const malo = [
    { id: "fundamentos/a", nombre: "A", materia: "fundamentos", bases: ["fundamentos/b"], ficha, estado: "provisional" },
    { id: "fundamentos/b", nombre: "B", materia: "fundamentos", bases: ["fundamentos/a"], ficha, estado: "provisional" },
    { id: "fundamentos/c", nombre: "C", materia: "fundamentos", bases: ["fundamentos/zzz"], ficha, estado: "provisional" },
    { id: "Mal Id", nombre: "D", materia: "fundamentos", bases: [], ficha, estado: "provisional" },
    { id: "fundamentos/e", nombre: "E", materia: "fundamentos", bases: [], ficha: { idea: "x ".repeat(41) }, estado: "provisional" },
  ];
  const errores = validarMapa(malo).join("\n");
  assert.match(errores, /ciclo/);
  assert.match(errores, /base inexistente «fundamentos\/zzz»/);
  assert.match(errores, /forma inválida/);
  assert.match(errores, /41 palabras/);
  /* Y la cadena no se cuelga con un ciclo. */
  assert.ok(Array.isArray(cadena("fundamentos/a", indexar(malo))));
});

test("profundidad: la igualdad es el piso", () => {
  assert.equal(profundidad("fundamentos/igualdad"), 0);
  assert.ok(profundidad("precalculo/trinomio-x2-bx-c") >= 4);
});

test("★★★ el interruptor está APAGADO para estudiantes (nada visible sin el visto bueno de Mateo)", () => {
  assert.equal(PUBLICADO, false);
  assert.equal(basesVisibles({ ubicacion: { search: "" } }), false);
  assert.equal(basesVisibles({ ubicacion: { search: "?x=1" } }), false);
});

test("lo repasado y los fallos se guardan en el aparato", () => {
  const a = almacen();
  assert.equal(estaRepasada("fundamentos/igualdad", a), false);
  marcarRepasada("fundamentos/igualdad", a);
  assert.equal(estaRepasada("fundamentos/igualdad", a), true);
  assert.equal(sumarFallo("precalculo/factor-comun", a), 1);
  assert.equal(sumarFallo("precalculo/factor-comun", a), 2);
  assert.equal(fallosDe("precalculo/factor-comun", a), 2);
  reiniciarFallos("precalculo/factor-comun", a);
  assert.equal(fallosDe("precalculo/factor-comun", a), 0);
  /* Un almacén roto no rompe la pieza. */
  const roto = { getItem: () => "{no es json", setItem: () => { throw new Error("lleno"); } };
  assert.equal(estaRepasada("x/y", roto), false);
  marcarRepasada("x/y", roto);
});

test("registrarAyuda: sin sesión no manda nada; con sesión llama a ayuda_registrar; nunca lanza", async () => {
  const llamadas = [];
  const sin = { auth: { getSession: async () => ({ data: { session: null } }) }, rpc: async (...a) => { llamadas.push(a); return {}; } };
  assert.equal(await registrarAyuda({ concepto: "fundamentos/igualdad", accion: "abrir" }, sin), false);
  assert.equal(llamadas.length, 0);

  const con = { auth: { getSession: async () => ({ data: { session: { user: {} } } }) }, rpc: async (...a) => { llamadas.push(a); return { error: null }; } };
  assert.equal(await registrarAyuda({ concepto: "fundamentos/igualdad", accion: "bases", pieza: "p1", materia: "precalculo" }, con), true);
  assert.equal(llamadas[0][0], "ayuda_registrar");
  assert.equal(llamadas[0][1].p_concepto, "fundamentos/igualdad");

  assert.equal(await registrarAyuda({ concepto: "fundamentos/igualdad", accion: "inventada" }, con), false, "acción fuera de la lista");
  const roto = { auth: { getSession: async () => { throw new Error("red"); } }, rpc: async () => ({}) };
  assert.equal(await registrarAyuda({ concepto: "fundamentos/igualdad", accion: "abrir" }, roto), false);
});

test("las acciones del cliente son las mismas que acepta la migración 0181", async () => {
  const { ACCIONES } = await import("../registro.js");
  const sql = readFileSync(new URL("../../../supabase/migrations/0181_ayuda_bases.sql", import.meta.url), "utf8");
  const lista = sql.match(/accion in \(([^)]*)\)/)[1].match(/'([^']+)'/g).map((s) => s.slice(1, -1));
  assert.deepEqual([...lista].sort(), [...ACCIONES].sort());
});

test("usar el botón NO toca FP: nada en src/bases llama al motor de FP", () => {
  for (const f of ["TePerdiste.jsx", "PanelTePerdiste.jsx", "registro.js"]) {
    const txt = readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
    assert.doesNotMatch(txt, /registrar_fp|otorgarFP|fp_history/, f);
  }
});
