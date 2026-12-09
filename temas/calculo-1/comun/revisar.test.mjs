// node --test temas/calculo-1/comun/revisar.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { leerNumero, leerConjunto, mismoConjunto, mismaRecta, evaluar, mismaExpresion } from "./revisar.js";

const igual = (a, b) => mismoConjunto(leerConjunto(a)?.partes, leerConjunto(b)?.partes);

test("números como se escriben en un celular", () => {
  assert.equal(leerNumero("2,5"), 2.5);
  assert.equal(leerNumero("−1/2"), -0.5);
  assert.ok(Number.isNaN(leerNumero("abc")));
});

test("intervalos y desigualdades dicen lo mismo", () => {
  assert.ok(igual("(-inf,3]", "x<=3"));
  assert.ok(igual("x ≥ −2", "[-2, ∞)"));
  assert.ok(igual("(−∞,−2] ∪ [3,∞)", "x≤-2 o x≥3"));
  assert.ok(igual("-2<x≤1", "(-2,1]"));
  assert.ok(igual("1>x>=-2", "[-2,1)"));
  assert.ok(igual("m<20", "(-∞,20)"));
  assert.ok(!igual("(-inf,3)", "x<=3"));
  assert.equal(leerConjunto("(5,2)"), null);
  assert.equal(leerConjunto("[3,∞]").aviso, "infinito-cerrado");
});

test("rectas en cualquier forma equivalente", () => {
  assert.ok(mismaRecta("y-3=2(x-1)", { m: 2, b: 1 }).ok);
  assert.ok(mismaRecta("2x - y + 1 = 0", { m: 2, b: 1 }).ok);
  assert.ok(mismaRecta("y = −x/2 + 4", { m: -0.5, b: 4 }).ok);
  assert.ok(mismaRecta("x=2", { vertical: 2 }).ok);
  assert.ok(!mismaRecta("y-3=2(x+1)", { m: 2, b: 1 }).ok);
  assert.equal(mismaRecta("y=x^2", { m: 0, b: 0 }).lineal, false);
});

test("evaluador sin eval", () => {
  assert.equal(evaluar("2(x-1)+3", { x: 4 }), 9);
  assert.ok(Number.isNaN(evaluar("alert(1)", {})));
});

test("expresiones equivalentes", () => {
  assert.ok(mismaExpresion("(a+h)^2", "a^2+2ah+h^2"));
  assert.ok(mismaExpresion("2(a+h)+5", "2a+2h+5"));
  assert.ok(!mismaExpresion("(x+1)^2", "x^2+1"));
  assert.ok(!mismaExpresion("x+", "x"));
});

test("funciones y constantes: e, ln, sen, cos, √", async () => {
  const { mismaExpresion } = await import("./revisar.js");
  const assert = (await import("node:assert")).default;
  assert.ok(mismaExpresion("e^x", "exp(x)"));
  assert.ok(mismaExpresion("3e^(3x)", "3exp(3x)"));
  assert.ok(mismaExpresion("1/x", "(ln(x))^0/x"));
  assert.ok(mismaExpresion("cos(x)", "cos x"));
  assert.ok(!mismaExpresion("cos(x)", "-sen(x)"));
  assert.ok(mismaExpresion("2x·e^(x^2)", "2x e^(x^2)"));
  assert.ok(mismaExpresion("√(x)", "x^(1/2)"));
  assert.ok(mismaExpresion("12(3x+1)^3", "4(3x+1)^3*3"));
});
