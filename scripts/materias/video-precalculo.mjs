/*
 * Graba Precálculo (GRI) en la página real (vite preview) a 320 y 375, con el
 * equipo y la facultad de Gobierno: portada → Precálculo → Factorización →
 * un Aprender de Noether (F1, recorrido completo de su primera pantalla) →
 * camino de Hacer → un Hacer de Gen. Mide desborde y errores de consola.
 *
 *   node scripts/materias/video-precalculo.mjs http://localhost:4173 <carpeta> [playwright]
 */
import { createRequire } from "node:module";
import { mkdirSync, readdirSync, renameSync } from "node:fs";
const require = createRequire(import.meta.url);
const [U = "http://localhost:4173", DIR = "/tmp/video-precalculo", PW = "playwright"] = process.argv.slice(2);
const { chromium } = require(PW);
mkdirSync(DIR, { recursive: true });
const nav = await chromium.launch();
const informe = [];

for (const [w, h] of [[320, 640], [375, 740]]) {
  const dir = `${DIR}/tmp-${w}`;
  const ctx = await nav.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: true, recordVideo: { dir, size: { width: w, height: h } } });
  const page = await ctx.newPage();
  const errores = [];
  page.on("pageerror", (e) => errores.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errores.push(m.text()); });
  const pausa = (ms = 800) => page.waitForTimeout(ms);
  const foto = (n) => page.screenshot({ path: `${DIR}/${w}-${n}.png` });
  const ancho = async (etq) => {
    const r = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    informe.push(`${w}px · ${etq}: ${r[0] > r[1] ? `DESBORDA ${r[0]}>${r[1]}` : "ok"}`);
  };
  const tocar = async (loc) => { await loc.scrollIntoViewIfNeeded(); await pausa(350); await loc.tap(); };
  const hay = async (sel) => page.locator(sel).count();

  await page.goto(`${U}/?equipo=1&facultad=gri`);
  await pausa(2500);
  await foto("01-portada-gri"); await ancho("portada GRI");
  const tarjeta = page.locator('button[aria-label="Card Precálculo"]');
  informe.push(`${w}px · tarjeta Precálculo en el hub de GRI: ${await tarjeta.count() ? "sí" : "NO"}`);
  if (await tarjeta.count()) { await tocar(tarjeta); } else { await page.evaluate(() => { location.hash = "#/materia/precalculo"; }); }
  await pausa(1600);
  await foto("02-indice"); await ancho("índice Precálculo");
  await tocar(page.locator('[data-tema="factorizacion"]')); await pausa(1400);
  await foto("03-tema-aprender"); await ancho("Factorización · Aprender");
  informe.push(`${w}px · Aprender en la lista: ${await hay('[data-pieza^="pc-fac-a"]')}`);
  await tocar(page.locator('[data-pieza="pc-fac-a01-que-es"]')); await pausa(1800);
  await foto("04-aprender-f1"); await ancho("Aprender F1");
  informe.push(`${w}px · F1 abre: ${await hay(".pc-aprender") ? "sí" : "NO"}`);
  await page.mouse.wheel(0, 500); await pausa(900);
  await foto("05-aprender-f1-abajo");
  await tocar(page.locator(".mp-volver").first()); await pausa(1300);
  await tocar(page.getByRole("button", { name: /^Hacer/ })); await pausa(1400);
  await foto("06-camino"); await ancho("camino Hacer");
  informe.push(`${w}px · Hacer en el camino: ${await hay('[data-camino-plantilla] [data-nodo^="pc-fac-h"]:visible')}`);
  await tocar(page.locator('[data-camino-plantilla] [data-nodo="pc-fac-h01-producto-o-suma"]:visible').first()); await pausa(2000);
  await foto("07-hacer-h01"); await ancho("Hacer h01");
  await page.mouse.wheel(0, 500); await pausa(900);
  await foto("08-hacer-h01-abajo");
  if (errores.length) informe.push(`${w}px · ERRORES: ${[...new Set(errores)].join(" | ")}`);
  await ctx.close();
  const f = readdirSync(dir).find((x) => x.endsWith(".webm"));
  renameSync(`${dir}/${f}`, `${DIR}/precalculo-${w}.webm`);
}
{
  const ctx = await nav.newContext({ viewport: { width: 375, height: 740 } });
  const page = await ctx.newPage();
  await page.goto(`${U}/?facultad=gri`); await page.waitForTimeout(2000);
  const t = await page.locator('button[aria-label="Card Precálculo"]').count();
  informe.push(`estudiante GRI sin equipo · tarjeta Precálculo: ${t ? "SÍ (mal)" : "no (oculta)"}`);
  await ctx.close();
}
await nav.close();
console.log(informe.join("\n"));
