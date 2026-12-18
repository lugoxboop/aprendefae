import { test } from "node:test";
import assert from "node:assert/strict";
import { PREGUNTAS, palabras } from "../preguntas.js";

/* Las reglas medibles de orquestador/conocimiento/preguntas-claras.md. */
const todas = Object.entries(PREGUNTAS);

test("cada pregunta es del tema y tiene su subtema", () => {
  for (const [id, q] of todas) {
    assert.match(q.pieza, /^(pc26-fac|fu26-b|pc-nre-|pc-ea-a|pc-po-a|pc-fr-a|pc-ec-a|pc-pr-a|pc-de-a)/, id);
    assert.match(q.subtema, /^(pc-fac-|fu-|precalculo\/)/, id);
    /* «antes» solo en las del piloto, que se reescribieron; las de T1 nacen nuevas */
    if (/^(pc26|fu26)/.test(q.pieza)) assert.ok(q.antes, `${id}: falta el texto de antes`);
  }
});

test("contexto ≤ 30 palabras (salvo justificación) y pregunta ≤ 12", () => {
  for (const [id, q] of todas) {
    const ctx = palabras(`${q.rol} ${q.situacion}`);
    if (!q.largo) assert.ok(ctx <= 30, `${id}: contexto de ${ctx} palabras`);
    assert.ok(palabras(q.pregunta) <= 12, `${id}: pregunta de ${palabras(q.pregunta)} palabras`);
  }
});

test("una sola pregunta, al final, sin negaciones que confundan", () => {
  for (const [id, q] of todas) {
    assert.equal((q.pregunta.match(/\?/g) || []).length, 1, id);
    assert.ok(q.pregunta.startsWith("¿") && q.pregunta.endsWith("?"), id);
    assert.ok(!/\?/.test(`${q.rol} ${q.situacion}`), `${id}: el contexto no pregunta`);
    assert.ok(!/\bno\b/i.test(q.pregunta), `${id}: negación en la pregunta`);
  }
});

test("opciones: una correcta, largos parejos y la correcta cambia de lugar", () => {
  const lugares = [];
  for (const [id, q] of todas.filter(([, q]) => q.opciones)) {
    const bien = q.opciones.filter((o) => o.bien);
    assert.equal(bien.length, 1, id);
    const largos = q.opciones.map((o) => o.texto.length);
    const lb = bien[0].texto.length;
    const otros = q.opciones.filter((o) => !o.bien).map((o) => o.texto.length);
    /* la correcta no delata por larga ni por corta: dentro de ±40 % de la más parecida */
    assert.ok(lb <= Math.max(...otros) * 1.4, `${id}: la correcta es mucho más larga (${largos})`);
    assert.ok(lb >= Math.min(...otros) * 0.6, `${id}: la correcta es mucho más corta (${largos})`);
    for (const o of q.opciones) assert.ok(o.devolucion, `${id}: opción sin devolución`);
    lugares.push(q.opciones.indexOf(bien[0]));
  }
  const cuenta = lugares.reduce((m, i) => ((m[i] = (m[i] || 0) + 1), m), {});
  for (const n of Object.values(cuenta)) assert.ok(n / lugares.length <= 0.6, `la correcta casi siempre en el mismo lugar: ${JSON.stringify(cuenta)}`);
});
