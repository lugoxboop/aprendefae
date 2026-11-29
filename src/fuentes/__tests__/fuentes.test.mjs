/*
 * Cada microvideo publicado dice de dónde sale (pedido de Mateo, 29-nov-2026),
 * o está marcado como «sin fuente rastreable». Ninguno queda en el limbo.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { OBRAS, lineaCorta, esPlural } from "../obras.js";
import { MICROVIDEOS as GP } from "../../gestion-proyectos/microvideos.js";
import { FUENTES as FUENTES_GP } from "../../gestion-proyectos/fuentes.js";
import { MICROVIDEOS as MACRO } from "../../macro2026/comun/microvideos.js";
import { FUENTES as FUENTES_MACRO, SIN_FUENTE } from "../../macro2026/comun/fuentes.js";

const LOCALIZADOR = /^\d+(–\d+)?((, | y )\d+(–\d+)?)*$/;

function revisa(nombre, cita) {
  assert.ok(OBRAS[cita.obra], `${nombre}: la obra «${cita.obra}» no está en src/fuentes/obras.js`);
  assert.match(cita.paginas, LOCALIZADOR, `${nombre}: localizador raro «${cita.paginas}»`);
  for (const r of cita.paginas.split(/, | y /)) {
    const [a, b = a] = r.split("–").map(Number);
    assert.ok(a <= b, `${nombre}: rango al revés «${r}»`);
  }
}

test("los 68 microvideos de Gestión de Proyectos tienen fuente", () => {
  const ids = Object.keys(GP);
  assert.equal(ids.length, 68);
  for (const id of ids) {
    assert.ok(FUENTES_GP[id], `${id} no tiene fuente`);
    assert.equal(FUENTES_GP[id].obra, "pmbok6");
    revisa(id, FUENTES_GP[id]);
  }
  for (const id of Object.keys(FUENTES_GP)) assert.ok(GP[id], `fuente de un video que no existe: ${id}`);
});

test("cada microvideo de Macro tiene fuente o está marcado sin fuente", () => {
  for (const id of Object.keys(MACRO)) {
    if (SIN_FUENTE[id]) continue;
    assert.ok(FUENTES_MACRO[id], `${id}: ni fuente ni marca de «sin fuente»`);
    revisa(id, FUENTES_MACRO[id]);
  }
  for (const id of Object.keys(FUENTES_MACRO)) assert.ok(MACRO[id], `fuente de un video que no existe: ${id}`);
});

test("la línea corta se lee bien en singular y plural", () => {
  assert.equal(lineaCorta({ obra: "pmbok6", paginas: "5" }), "Guía del PMBOK® 6.ª ed., pág. 5");
  assert.equal(lineaCorta({ obra: "pmbok6", paginas: "4–5 y 16" }), "Guía del PMBOK® 6.ª ed., págs. 4–5 y 16");
  assert.equal(lineaCorta({ obra: "pyem-demanda-agregada", paginas: "11–12" }), "Presentación «Demanda agregada», diap. 11–12");
  assert.equal(lineaCorta({ obra: "no-existe", paginas: "1" }), null);
  assert.equal(esPlural("81"), false);
});
