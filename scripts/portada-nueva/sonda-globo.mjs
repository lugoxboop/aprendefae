/*
 * Sonda del globo de la mascota: pinta TODAS las frases posibles (frases.json, de
 * camino.js) y mide que el globo tenga una sola altura por ancho (si cambia,
 * lo de abajo salta). Esperado: alturasDistintas de un solo valor a 320, 375 y 1280.
 */
import { readFileSync } from "node:fs";
import { chromium, abrir, DATOS } from "./montaje.mjs";
const frases = JSON.parse(readFileSync(new URL("./frases.json", import.meta.url)));
const nav = await chromium.launch();
for (const w of [320, 375, 1280]) { const { ctx, page } = await abrir(nav, "http://localhost:8100", w, 700, { ruta: "?portada=nueva", extra: DATOS });
  const r = await page.evaluate((fs) => { const g = document.querySelector(".pn-globo"); const lh = parseFloat(getComputedStyle(g).lineHeight); const alturas = new Set(); let max = 0, peor = "";
    for (const f of fs) { g.textContent = f; const range = document.createRange(); range.selectNodeContents(g); const h = range.getBoundingClientRect().height; const l = Math.round(h / lh); if (l > max) { max = l; peor = f; } alturas.add(g.getBoundingClientRect().height); }
    return { max, peor, alturasDistintas: [...alturas] }; }, frases);
  console.log(w, JSON.stringify(r)); await ctx.close(); }
await nav.close();
