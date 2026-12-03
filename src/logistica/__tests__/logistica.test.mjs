/*
 * Logística (materia nueva, 2-dic-2026): la materia se sostiene.
 *
 *   1. Ids con prefijo log26-, sin repetir, y subtemas que existen.
 *   2. Cada Hacer tiene textos, escena y tantas etapas como su clasificación;
 *      la migración 0285 la declara igual.
 *   3. La regla maestra medida: contexto ≤ 30 palabras, consigna ≤ 12, y
 *      ≤ 20 palabras por pantalla de Aprender. Máximo 1 de 5 Hacer con
 *      «decidir» como única mecánica.
 *   4. Los números de las tablas del libro salen iguales (medidos, no
 *      calculados a mano): los cuatro planes de Render 13, el DMA del taller de
 *      cafeteras (Jacobs 18), el EOQ de Sharp y el ABC de Silicon Chips.
 *   5. Los objetos de las escenas y figuras son ilustrados que existen.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { TEMAS, SUBTEMAS } from "../estructura.js";
import { PIEZAS, PREFIJO_PIEZA, todasLasPiezas } from "../catalogo.js";
import { TEXTOS_LOG } from "../textos.js";
import { LECCIONES } from "../lecciones.js";
import { ESCENAS } from "../escenas.js";
import { ITEMS_LOG } from "../etiquetas.js";
import { planJuarez, CAFETERAS, ANTES, pms, se, errores, eoq, SHARP, SILICON, CLASE_SILICON } from "../aprender/calculos.js";
import { TIPOS_FIGURA } from "../aprender/figuras.jsx";
import { fuenteObjeto } from "../../gestion-proyectos/comun/objetos.jsx";

const palabras = (t) => String(t ?? "").trim().split(/\s+/).filter(Boolean).length;
const todas = todasLasPiezas();
const hacer = todas.filter((p) => p.tipo === "hacer");
const aprender = todas.filter((p) => p.tipo === "aprender");
const subtemaIds = new Set(Object.keys(SUBTEMAS));

test("tres temas con Aprender y Hacer, y el repaso de todo el curso", () => {
  assert.deepEqual(TEMAS.map((t) => t.id), ["log-planeacion", "log-pronosticos", "log-inventarios", "log-repaso"]);
  assert.equal(PIEZAS["log-repaso"].filter((p) => p.tipo === "hacer").length, 2);
  for (const t of TEMAS.filter((x) => x.id !== "log-repaso")) {
    assert.ok(PIEZAS[t.id].some((p) => p.tipo === "aprender"), `${t.id} sin Aprender`);
    assert.ok(PIEZAS[t.id].filter((p) => p.tipo === "hacer").length >= 10, `${t.id} con pocas Hacer`);
  }
});

test("ids únicos, con prefijo y subtemas reales", () => {
  const ids = todas.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const p of todas) {
    assert.ok(p.id.startsWith(PREFIJO_PIEZA), p.id);
    for (const s of p.subtemas) assert.ok(subtemaIds.has(s), `${p.id}: subtema ${s}`);
  }
  for (const [pid, items] of Object.entries(ITEMS_LOG)) {
    assert.ok(Object.keys(items).length > 0, `${pid} sin ítems para el panel`);
  }
});

test("cada Hacer: textos, escena y etapas iguales a su clasificación y a la 0285", () => {
  const sql = ["0285_logistica_hacer.sql", "0286_logistica_repaso.sql"].map((f) => readFileSync(`supabase/migrations/${f}`, "utf8")).join("\n");
  for (const p of hacer) {
    const t = TEXTOS_LOG[p.id];
    assert.ok(t, `${p.id} sin textos`);
    assert.ok(ESCENAS[p.id], `${p.id} sin escena`);
    const etapas = p.clasificacion.etapas ?? 1;
    assert.equal(t.etapas.length, etapas, `${p.id}: etapas`);
    const fila = new RegExp(`\\('${p.id}', 'logistica', '[a-z-]+', 'evaluativa', '${p.clasificacion.dificultad}', ${p.clasificacion.fpBase}, ${etapas}\\)`);
    assert.match(sql, fila, `${p.id} en la 0285 o la 0286`);
  }
});

test("regla maestra: contexto ≤ 30, consigna ≤ 12, pantalla de Aprender ≤ 20 palabras", () => {
  for (const p of hacer) {
    const t = TEXTOS_LOG[p.id];
    assert.ok(t.rol, `${p.id} sin rol`);
    assert.ok(palabras(t.contexto) <= 30, `${p.id}: contexto de ${palabras(t.contexto)}`);
    assert.ok(palabras(t.consigna) <= 12, `${p.id}: consigna de ${palabras(t.consigna)}`);
    for (const e of t.etapas) {
      if (e.consigna) assert.ok(palabras(e.consigna) <= 12, `${p.id}: consigna de etapa`);
      for (const m of e.pasos ?? []) {
        if (m.consigna) assert.ok(palabras(m.consigna) <= 12, `${p.id}/${m.id}: «${m.consigna}»`);
        if (m.contexto) assert.ok(palabras(m.contexto) <= 30, `${p.id}/${m.id}: contexto`);
      }
    }
  }
  for (const p of aprender) {
    const l = LECCIONES[p.id];
    assert.ok(l, `${p.id} sin lección`);
    assert.ok(palabras(l.escena.contexto) <= 30, `${p.id}: contexto`);
    for (const [k, s] of l.pantallas.entries()) {
      assert.ok(palabras(s.texto) <= 20, `${p.id} pantalla ${k + 1}: ${palabras(s.texto)} palabras`);
      assert.ok(TIPOS_FIGURA.includes(s.fig.tipo), `${p.id} pantalla ${k + 1}: figura ${s.fig.tipo}`);
    }
  }
});

test("variedad: a lo sumo 1 de 5 Hacer es solo elegir una opción", () => {
  const soloDecidir = hacer.filter((p) => TEXTOS_LOG[p.id].etapas.every((e) => e.tipo === "micros" && (e.pasos ?? []).every((m) => !m.tipo)));
  assert.ok(soloDecidir.length * 5 <= hacer.length, `${soloDecidir.length} de ${hacer.length}: ${soloDecidir.map((p) => p.id).join(", ")}`);
});

test("Render 13: los cuatro planes de la fábrica de techos dan los costos del libro", () => {
  assert.equal(planJuarez(10, "inventario").total, 108450);
  assert.equal(planJuarez(7.6, "sub").total, 105152);
  assert.equal(planJuarez(0, "perseguir").total, 117800);
  assert.equal(planJuarez(8, "extra").total, 113488);
});

test("Jacobs 18: el taller de cafeteras reproduce el pronóstico y el error", () => {
  const atl = pms(CAFETERAS.Atlanta, 3);
  assert.equal(Math.round(atl[0] * 100) / 100, 41.67);
  const dal = se(CAFETERAS.Dallas, 0.2, 3);
  assert.equal(dal[0], 49);
  assert.equal(Math.round(dal[1] * 100) / 100, 44.6);
  const e = errores(CAFETERAS.Dallas.slice(ANTES), dal);
  assert.equal(Math.round(e.dma * 100) / 100, 10.24);
});

test("Render 12: EOQ de Sharp y ABC de Silicon Chips", () => {
  assert.equal(eoq(SHARP.D, SHARP.S, SHARP.H), 200);
  const vol = SILICON.map((s) => s.unidades * s.costo);
  const total = vol.reduce((s, v) => s + v, 0);
  assert.ok(Math.abs(total - 232057) <= 2, `total ${total}`);
  const pctA = vol.filter((_, k) => CLASE_SILICON[k] === "A").reduce((s, v) => s + v, 0) / total;
  assert.equal(Math.round(pctA * 100), 72);
});

test("los objetos de escenas y figuras son ilustrados que existen", () => {
  const ids = new Set();
  for (const e of Object.values(ESCENAS)) {
    [e.portada, e.objeto?.id, e.enLaMano, ...Object.values(e.destinos ?? {}).map((d) => d.objeto)].filter(Boolean).forEach((x) => ids.add(x));
  }
  for (const l of Object.values(LECCIONES)) {
    ids.add(l.escena.objeto);
    for (const s of l.pantallas) {
      const f = s.fig;
      if (f.objeto) ids.add(f.objeto);
      for (const o of f.objetos ?? []) ids.add(o.id);
      for (const it of f.items ?? []) if (it.objeto) ids.add(it.objeto);
    }
  }
  for (const id of ids) {
    const f = fuenteObjeto(id);
    assert.ok(f, `objeto sin registrar: ${id}`);
    assert.ok(existsSync(`public${f.src}`), `falta el archivo ${f.src}`);
  }
});
