import { test } from "node:test";
import assert from "node:assert/strict";
import { VERSION_POLITICA, marcarAceptacionPrevia, hayAceptacionPrevia, necesitaAutorizacion } from "../autorizacion.js";

const almacen = () => {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
};

test("la casilla marcada viaja con la versión vigente y se puede quitar", () => {
  const a = almacen();
  assert.equal(hayAceptacionPrevia(a), false);
  marcarAceptacionPrevia(true, a);
  assert.equal(a.getItem("fae-autorizacion-previa"), VERSION_POLITICA);
  assert.equal(hayAceptacionPrevia(a), true);
  marcarAceptacionPrevia(false, a);
  assert.equal(hayAceptacionPrevia(a), false);
});

test("una marca de una versión vieja no vale para la nueva", () => {
  const a = almacen();
  a.setItem("fae-autorizacion-previa", "2020-01-01");
  assert.equal(hayAceptacionPrevia(a), false);
});

test("sin almacenamiento (modo privado) nada revienta", () => {
  const roto = { getItem() { throw new Error("x"); }, setItem() { throw new Error("x"); }, removeItem() { throw new Error("x"); } };
  assert.doesNotThrow(() => marcarAceptacionPrevia(true, roto));
  assert.equal(hayAceptacionPrevia(roto), false);
  assert.equal(hayAceptacionPrevia(null), false);
});

test("solo se pide con un «no» seguro: si no se sabe (null), no se bloquea a nadie", () => {
  const base = { session: { user: { id: "u" } }, cargando: false, leyendoPerfil: false };
  assert.equal(necesitaAutorizacion({ ...base, autorizacion: false }), true);
  assert.equal(necesitaAutorizacion({ ...base, autorizacion: true }), false);
  assert.equal(necesitaAutorizacion({ ...base, autorizacion: null }), false);
  assert.equal(necesitaAutorizacion({ ...base, autorizacion: false, leyendoPerfil: true }), false);
  assert.equal(necesitaAutorizacion({ ...base, autorizacion: false, cargando: true }), false);
  assert.equal(necesitaAutorizacion({ ...base, session: null, autorizacion: false }), false);
});
