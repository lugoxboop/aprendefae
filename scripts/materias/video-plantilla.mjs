/*
 * Graba la plantilla de materias en la página real (vite preview) a 320 y 375:
 * portada con ?equipo=1 → tarjeta Fundamentos → tema → dos fichas (Aprender)
 * → camino → «La balanza» (Hacer por preguntas) → cierre; luego Precálculo.
 * Y comprueba que SIN ?equipo=1 un estudiante no ve ninguna de las dos.
 *
 *   node scripts/materias/video-plantilla.mjs http://localhost:4173 <carpeta> [playwright]
 */
import { createRequire } from "node:module";
import { mkdirSync, readdirSync, renameSync } from "node:fs";
const require = createRequire(import.meta.url);
const [U = "http://localhost:4173", DIR = "/tmp/video-plantilla", PW = "playwright"] = process.argv.slice(2);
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
  const pausa = (ms = 800) => page.waitForTimeout(ms);
  const foto = (n) => page.screenshot({ path: `${DIR}/${w}-${n}.png` });
  const ancho = async (etq) => {
    const r = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    informe.push(`${w}px · ${etq}: ${r[0] > r[1] ? `DESBORDA ${r[0]}>${r[1]}` : "ok"}`);
  };
  const tocar = async (loc) => { await loc.scrollIntoViewIfNeeded(); await pausa(350); await loc.tap(); };

  await page.goto(`${U}/?equipo=1`);
  await pausa(2200);
  const tarjeta = page.locator('button[aria-label="Card Fundamentos"]');
  await page.evaluate(() => document.querySelector('button[aria-label="Card Fundamentos"]')?.scrollIntoView({ behavior: "smooth", block: "center" }));
  await pausa(1100);
  await foto("01-portada-equipo"); await ancho("portada con equipo");
  await tocar(tarjeta); await pausa(1500);
  await foto("02-indice"); await ancho("índice Fundamentos");
  await tocar(page.locator('[data-tema="bases"]')); await pausa(1300);
  await foto("03-tema-aprender"); await ancho("tema · Aprender");
  await tocar(page.locator('[data-pieza="fun-bas-a01-igualdad"]')); await pausa(1300);
  await foto("04-ficha"); await ancho("ficha igualdad");
  const boton = await page.locator("[data-te-perdiste]").count();
  informe.push(`${w}px · «¿Te perdiste?» en la cabecera de la pieza: ${boton ? "sí" : "NO"}`);
  await tocar(page.getByRole("button", { name: /Listo, ya lo entendí/ })); await pausa(1300);
  await foto("05-siguiente-ficha");
  informe.push(`${w}px · tras «Listo» abre la siguiente: ${await page.locator('[data-pieza-plantilla="fun-bas-a02-operaciones"]').count() ? "sí" : "NO"}`);
  await tocar(page.locator(".mp-volver")); await pausa(1200);
  await tocar(page.getByRole("button", { name: /^Hacer/ })); await pausa(1300);
  await foto("06-camino"); await ancho("camino Hacer");
  await tocar(page.locator('[data-camino-plantilla] [data-nodo="fun-bas-h01-balanza"]:visible').first()); await pausa(1400);
  await foto("07-hacer"); await ancho("Hacer · pregunta 1");
  const elecciones = [0, 1, 0, 0];
  for (let k = 0; k < 4; k++) {
    await tocar(page.locator(".mp-hp-op").nth(elecciones[k])); await pausa(900);
    if (k === 1) await foto("08-hacer-error");
    await tocar(page.getByRole("button", { name: k < 3 ? "Siguiente" : "Terminar" })); await pausa(1000);
  }
  await pausa(1800);
  await foto("09-cierre"); await ancho("cierre");
  informe.push(`${w}px · cierre visible: ${await page.locator("[data-cierre-plantilla]").count() ? "sí" : "NO"}`);
  await page.evaluate(() => { location.hash = "#/materia/precalculo"; }); await pausa(1600);
  await foto("10-precalculo"); await ancho("índice Precálculo");
  if (errores.length) informe.push(`${w}px · ERRORES: ${errores.join(" | ")}`);
  await ctx.close();
  const f = readdirSync(dir).find((x) => x.endsWith(".webm"));
  renameSync(`${dir}/${f}`, `${DIR}/plantilla-${w}.webm`);
}

/* Un estudiante (sin ?equipo=1): no ve las tarjetas y la dirección directa lo devuelve a la portada. */
{
  const ctx = await nav.newContext({ viewport: { width: 375, height: 740 } });
  const page = await ctx.newPage();
  await page.goto(`${U}/`); await page.waitForTimeout(2000);
  const tarjetas = await page.locator('button[aria-label="Card Fundamentos"], button[aria-label="Card Precálculo"]').count();
  await page.goto(`${U}/#/materia/fundamentos`); await page.waitForTimeout(2000);
  const dentro = await page.locator("[data-vista-materia]").count();
  informe.push(`estudiante · tarjetas visibles: ${tarjetas} · entra por dirección: ${dentro ? "SÍ (mal)" : "no (vuelve a la portada)"}`);
  await ctx.close();
}
await nav.close();
console.log(informe.join("\n"));
