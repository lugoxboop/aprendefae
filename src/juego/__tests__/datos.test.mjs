import { test } from "node:test";
import assert from "node:assert/strict";
import { casoDelDia, hoyBogota, textoCompartir, faltaPara, MATERIAS_JUEGO, DECISIONES } from "../datos.js";

test("el caso del día es el mismo para la misma materia y fecha", () => {
  for (const m of MATERIAS_JUEGO) {
    const a = casoDelDia(m.id, "2026-12-03"), b = casoDelDia(m.id, "2026-12-03");
    assert.ok(a, `${m.id} tiene caso`);
    assert.deepEqual(a, b);
    assert.equal(a.preguntas.length, DECISIONES);
  }
});

test("las 3 decisiones son distintas, de una sola actividad y con su correcta entre las opciones", () => {
  for (const m of MATERIAS_JUEGO) for (let d = 1; d <= 28; d++) {
    const fecha = `2026-12-${String(d).padStart(2, "0")}`;
    const c = casoDelDia(m.id, fecha);
    assert.equal(new Set(c.preguntas.map((p) => p.clave)).size, DECISIONES, `${m.id} ${fecha}`);
    assert.equal(new Set(c.preguntas.map((p) => p.rotulo)).size, 1, `${m.id} ${fecha}: una actividad`);
    for (const p of c.preguntas) assert.ok(p.opciones.some((o) => o.id === p.correcta));
  }
});

test("cambia de un día a otro", () => {
  const vistos = new Set();
  for (let d = 1; d <= 14; d++) vistos.add(casoDelDia("logistica", `2026-12-${String(d).padStart(2, "0")}`).preguntas.map((p) => p.clave).join());
  assert.ok(vistos.size >= 10, `solo ${vistos.size} casos distintos en 14 días`);
});

test("la fecha es la de Bogotá", () => {
  assert.equal(hoyBogota(new Date("2026-12-04T03:00:00Z")), "2026-12-03");
  assert.equal(hoyBogota(new Date("2026-12-04T06:00:00Z")), "2026-12-04");
});

test("compartir no revela respuestas", () => {
  const t = textoCompartir({ materia: "logistica", fecha: "2026-12-03", respuestas: [{ acerto: true }, { acerto: false }, { acerto: true }], puntos: 260, puesto: 4 });
  assert.equal(t, "AprendeFAE · Caso del Día Logística 3/12\n🟩🟥🟩 260 pts · puesto 4");
});

test("lo que falta para el cierre", () => {
  assert.equal(faltaPara("2026-12-04T05:00:00Z", Date.parse("2026-12-03T19:30:00Z")), "9 h 30 min");
  assert.equal(faltaPara("2026-12-04T05:00:00Z", Date.parse("2026-12-04T04:50:00Z")), "10 min");
});
