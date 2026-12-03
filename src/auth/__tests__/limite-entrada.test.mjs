import { test } from "node:test";
import assert from "node:assert/strict";
import {
  MAX_FALLOS, VENTANA_MS, registrarFallo, pausaRestante, procesarIntento,
  mensajeSiEnPausa, esLimiteDelServidor, MENSAJE_FALLO, MENSAJE_RED_OCUPADA, leerFallos,
} from "../limiteEntrada.js";

function almacen() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
}
const T0 = 1_800_000_000_000;
const MIN = 60_000;

test("nueve fallos no frenan: el límite es generoso", () => {
  const a = almacen();
  for (let i = 0; i < MAX_FALLOS - 1; i++) assert.equal(procesarIntento({ message: "x" }, T0 + i * MIN, a), MENSAJE_FALLO);
  assert.equal(mensajeSiEnPausa(T0 + 9 * MIN, a), null);
});

test("el décimo fallo en 15 min pausa, con minutos que bajan, y se libera solo", () => {
  const a = almacen();
  for (let i = 0; i < MAX_FALLOS; i++) registrarFallo(T0 + i * MIN, a);
  // el más viejo (T0) sale de la ventana a los 15 min
  assert.equal(pausaRestante(T0 + 9 * MIN, a), 6 * MIN);
  assert.match(mensajeSiEnPausa(T0 + 9 * MIN, a), /espera 6 minutos/);
  assert.match(mensajeSiEnPausa(T0 + 14.5 * MIN, a), /espera 1 minuto /);
  assert.equal(mensajeSiEnPausa(T0 + VENTANA_MS, a), null);
});

test("fallos espaciados más de 15 min nunca se juntan", () => {
  const a = almacen();
  for (let i = 0; i < 30; i++) registrarFallo(T0 + i * 2 * MIN, a);
  assert.ok(leerFallos(T0 + 60 * MIN, a).length <= 8);
  assert.equal(pausaRestante(T0 + 60 * MIN, a), 0);
});

test("entrar bien borra la cuenta", () => {
  const a = almacen();
  for (let i = 0; i < MAX_FALLOS - 1; i++) registrarFallo(T0 + i, a);
  assert.equal(procesarIntento(null, T0 + 100, a), null);
  assert.equal(leerFallos(T0 + 200, a).length, 0);
});

test("el freno de Supabase (429) no se cobra al estudiante", () => {
  const a = almacen();
  assert.ok(esLimiteDelServidor({ status: 429 }));
  assert.ok(esLimiteDelServidor({ message: "Request rate limit reached" }));
  for (let i = 0; i < 20; i++) assert.equal(procesarIntento({ status: 429 }, T0 + i, a), MENSAJE_RED_OCUPADA);
  assert.equal(leerFallos(T0 + 50, a).length, 0);
});

test("sin almacenamiento o con datos dañados no se rompe", () => {
  assert.equal(procesarIntento({ message: "x" }, T0, null), MENSAJE_FALLO);
  const a = almacen(); a.setItem("fae:entrada:fallos", "{basura");
  assert.equal(pausaRestante(T0, a), 0);
  const roto = { getItem() { throw new Error("bloqueado"); }, setItem() { throw new Error("bloqueado"); }, removeItem() { throw new Error("b"); } };
  assert.equal(procesarIntento({ message: "x" }, T0, roto), MENSAJE_FALLO);
});
