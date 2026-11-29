/*
 * «Repasar con el video» (pedido de Mateo, 29-nov-2026): cada reto de Gestión
 * de Proyectos apunta a un microvideo que existe y que comparte su tema, salvo
 * los que repaso.js marca sin video a propósito.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { PIEZAS } from "../catalogo.js";
import { MICROVIDEOS } from "../microvideos.js";
import { POR_RETO, aprenderDeRepaso, videoDeRepaso } from "../repaso.js";

const todas = Object.values(PIEZAS).flat();
const hacer = todas.filter((p) => p.tipo === "hacer");
const sinVideo = Object.entries(POR_RETO).filter(([, v]) => v === null).map(([k]) => k);

test("cada reto tiene video de repaso, salvo los marcados sin video", () => {
  const faltan = hacer.filter((h) => !videoDeRepaso(h.id) && !sinVideo.includes(h.id)).map((h) => h.id);
  assert.deepEqual(faltan, []);
  assert.ok(hacer.length - sinVideo.length >= 138, `con video: ${hacer.length - sinVideo.length}`);
});

test("los elegidos a mano son retos y microvideos que existen", () => {
  for (const [h, a] of Object.entries(POR_RETO)) {
    assert.ok(hacer.some((p) => p.id === h), `reto ${h}`);
    if (a) assert.ok(MICROVIDEOS[a], `video ${a}`);
  }
});

test("por regla, el video comparte un subtema con el reto", () => {
  for (const h of hacer) {
    if (Object.hasOwn(POR_RETO, h.id)) continue;
    const a = todas.find((p) => p.id === aprenderDeRepaso(h.id));
    assert.ok(a.subtemas.some((s) => h.subtemas.includes(s)), `${h.id} → ${a.id}`);
  }
});

test("el archivo del video y su póster están publicados", () => {
  const usados = new Set(hacer.map((h) => videoDeRepaso(h.id)).filter(Boolean));
  for (const v of usados) {
    assert.ok(existsSync(`public${v.src}`), v.src);
    assert.ok(existsSync(`public${v.poster}`), v.poster);
  }
});

test("Macro: los retos con repaso apuntan a un microvideo publicado", async () => {
  const { REPASO_MACRO, videoDeRepasoMacro } = await import("../../macro2026/comun/repasoVideo.js");
  for (const [h, a] of Object.entries(REPASO_MACRO)) {
    if (!a) continue;
    const v = videoDeRepasoMacro(h);
    assert.ok(v, h);
    assert.ok(existsSync(`public${v.src}`), v.src);
  }
});
