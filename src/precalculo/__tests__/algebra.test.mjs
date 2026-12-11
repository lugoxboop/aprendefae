import { test } from "node:test";
import assert from "node:assert/strict";
import { leer, equivalentes, revisar, seSigueFactorizando } from "../comun/algebra.js";

test("lee lo que se escribe en un celular", () => {
  for (const s of ["2x(x+3)", "(x−2)(x+2)", "x²−9", "x^2+5x+6", "-3(x - 1)", "2·x·x", "x(x+1)^2"]) assert.ok(leer(s));
  assert.throws(() => leer("x+"));
  assert.throws(() => leer("2$"));
});

test("acepta equivalentes y rechaza lo que no lo es", () => {
  assert.ok(equivalentes("2(x+1)", "2x+2"));
  assert.ok(equivalentes("(x+2)(x+3)", "x²+5x+6"));
  assert.ok(equivalentes("(x+3)(x+2)", "(x+2)(x+3)"));
  assert.ok(!equivalentes("(x+3)^2", "x^2+9"));
  assert.ok(!equivalentes("3(x)", "3x+3"));
});

test("distingue forma factorizada, a medias y desarrollada", () => {
  const ej = { respuesta: "2(x-2)(x+2)" };
  assert.equal(revisar("2(x-2)(x+2)", ej).estado, "bien");
  assert.equal(revisar("(2x+4)(x-2)", ej).estado, "a-medias");
  assert.equal(revisar("2(x^2-4)", ej).estado, "a-medias");
  assert.equal(revisar("2x^2-8", ej).estado, "desarrollada");
  assert.equal(revisar("x^2-", ej).estado, "ilegible");
  assert.equal(revisar("(x+2)(x+3)", { respuesta: "x^2+5x+6" }).estado, "bien");
  assert.equal(revisar("3(x+1)", { respuesta: "3x+3" }).estado, "bien");
  assert.equal(revisar("-(x-2)(x+2)", { respuesta: "4-x^2" }).estado, "bien");
});

test("reconoce el error típico declarado", () => {
  const ej = { respuesta: "3(x+1)", errores: [{ codigo: "E-b", expresion: "3x", mensaje: "¿Y el +3?" }] };
  const r = revisar("3(x)", ej);
  assert.equal(r.estado, "error");
  assert.equal(r.codigo, "E-b");
});

test("sabe si un factor se puede seguir factorizando", () => {
  assert.ok(seSigueFactorizando(leer("x^2-4")));
  assert.ok(seSigueFactorizando(leer("2x+4")));
  assert.ok(!seSigueFactorizando(leer("x^2+4")));
  assert.ok(!seSigueFactorizando(leer("x+3")));
  assert.ok(seSigueFactorizando(leer("x^2+5x+6")));
  assert.ok(!seSigueFactorizando(leer("x^2+x+1")));
});

test("acepta cualquiera de varias respuestas", () => {
  const ej = { respuestas: ["2", "3"], pideFactorizada: false };
  assert.equal(revisar("3", ej).estado, "bien");
  assert.equal(revisar("2", ej).estado, "bien");
  assert.equal(revisar("8", ej).estado, "error");
});

test("revisa la descomposición en factores primos (N6)", async () => {
  const { revisarPrimos } = await import("../comun/algebra.js");
  assert.equal(revisarPrimos("2·2·3·5", 60).estado, "bien");
  assert.equal(revisarPrimos("2²·3·5", 60).estado, "bien");
  assert.equal(revisarPrimos("5*3*2^2", 60).estado, "bien");
  assert.equal(revisarPrimos("2x2x3x5", 60).estado, "bien");
  assert.equal(revisarPrimos("4·15", 60).estado, "a-medias");
  assert.equal(revisarPrimos("1·2²·3·5", 60).estado, "a-medias");
  assert.equal(revisarPrimos("60", 60).estado, "desarrollada");
  assert.equal(revisarPrimos("2·3·5", 60).estado, "error");
  assert.equal(revisarPrimos("2+58", 60).estado, "error");
  assert.equal(revisarPrimos("2·3·3·5", 90, { conPotencias: true }).estado, "a-medias");
  assert.equal(revisarPrimos("2·3²·5", 90, { conPotencias: true }).estado, "bien");
  assert.equal(revisarPrimos("2³·3²", 72, { conPotencias: true }).estado, "bien");
  assert.equal(revisarPrimos("2·3·25", 150).estado, "a-medias");
  assert.match(revisarPrimos("2·3·25", 150).mensaje, /25 = 5 · 5/);
  assert.match(revisarPrimos("2·2·2·3·3", 72, { conPotencias: true }).mensaje, /2³/);
  assert.equal(revisar("2·3²·5", { primos: 90, conPotencias: true }).estado, "bien");
});

import { decimal, decimalTex, decimalTexto } from "../comun/algebra.js";
test("decimal de una fracción: termina o se repite (N8)", () => {
  assert.deepEqual(decimal(3, 4), { entero: 0, cifras: "75", desde: -1 });
  assert.deepEqual(decimal(5, 9), { entero: 0, cifras: "5", desde: 0 });
  assert.equal(decimalTex(5, 6), "0{,}8\\overline{3}");
  assert.equal(decimalTex(1, 7), "0{,}\\overline{142857}");
  assert.equal(decimalTex(8, 4), "2");
  assert.equal(decimalTexto(5, 9), "0,5555…");
  assert.equal(decimalTexto(5, 6), "0,8333…");
  assert.equal(decimalTexto(2, 5), "0,4");
});
