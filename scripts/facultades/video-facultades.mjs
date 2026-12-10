/*
 * Graba la separación por facultad en la página real (vite preview) a 320 y 375.
 * El equipo prueba como un estudiante de cada facultad con ?equipo=1&facultad=…
 *
 *  Gobierno: hub con Cálculo 1 y Fundamentos → índice de Cálculo 1 → una ficha
 *  de Fundamentos → «¿Te perdiste?» → bases → la base que falta → su Aprender
 *  completo (Fundamentos se abre desde Gobierno) → intenta Macro y Precálculo
 *  por dirección y vuelve a su hub.
 *  FAE: ve Fundamentos y Precálculo, no Cálculo 1; por dirección vuelve al inicio.
 *
 *   node scripts/facultades/video-facultades.mjs http://localhost:4173 <carpeta> [playwright]
 */
import { createRequire } from "node:module";
import { mkdirSync, readdirSync, renameSync } from "node:fs";
const require = createRequire(import.meta.url);
const [U = "http://localhost:4173", DIR = "/tmp/video-facultades", PW = "playwright"] = process.argv.slice(2);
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
  const ir = async (hash) => { await page.evaluate((x) => { location.hash = x; }, hash); await pausa(1500); };
  const enHub = () => page.locator('[data-hub-facultad="gri"]').count();

  // ── Gobierno ──────────────────────────────────────────────────────────────
  await page.goto(`${U}/?equipo=1&facultad=gri#/`);
  await pausa(2200);
  await foto("01-hub-gri"); await ancho("hub de Gobierno");
  const cards = await page.locator("[data-hub-facultad] [data-materia]").evaluateAll((xs) => xs.map((x) => x.dataset.materia));
  informe.push(`${w}px · Gobierno ve: ${cards.join(", ")}`);
  await tocar(page.locator('[data-materia="calculo-1"]')); await pausa(1500);
  await foto("02-calculo-1"); await ancho("índice Cálculo 1");
  informe.push(`${w}px · Cálculo 1 abre: ${await page.locator('[data-materia-plantilla="calculo-1"]').count() ? "sí" : "NO"}`);
  await ir("#/"); await pausa(400);
  await tocar(page.locator('[data-materia="fundamentos"]')); await pausa(1400);
  await tocar(page.locator('[data-tema="bases"]')); await pausa(1300);
  await tocar(page.locator('[data-pieza="fun-bas-a02-operaciones"]')); await pausa(1300);
  await foto("03-ficha-operaciones"); await ancho("ficha operaciones (desde Gobierno)");
  await tocar(page.locator("[data-te-perdiste]")); await pausa(1200);
  await foto("04-panel"); await ancho("panel «¿Te perdiste?»");
  await tocar(page.getByRole("button", { name: /Ir a las bases/ })); await pausa(1200);
  await foto("05-bases"); await ancho("cadena de bases");
  await tocar(page.locator(".fae-pp-cta")); await pausa(1200);
  await foto("06-base-igualdad"); await ancho("la base que falta");
  const href = await page.locator(".fae-pp-enlace").getAttribute("href").catch(() => null);
  informe.push(`${w}px · enlace al Aprender completo de la base: ${href ?? "NO HAY"}`);
  if (href) {
    await page.goto(`${U}/${href}`); await pausa(1800);
    await foto("07-aprender-base"); await ancho("Aprender de la base, desde Gobierno");
    informe.push(`${w}px · Gobierno abre la base de Fundamentos: ${await page.locator('[data-pieza-plantilla="fun-bas-a01-igualdad"]').count() ? "sí" : "NO"}`);
  }
  await ir("#/macroeconomia");
  informe.push(`${w}px · Gobierno pide Macro → ${await enHub() ? "vuelve a su hub" : "ENTRA (mal)"}`);
  await foto("08-macro-rebota");
  await ir("#/materia/precalculo");
  informe.push(`${w}px · Gobierno pide Precálculo (FAE) → ${await enHub() ? "vuelve a su hub" : "ENTRA (mal)"}`);

  // ── FAE ───────────────────────────────────────────────────────────────────
  await page.goto(`${U}/?equipo=1&facultad=fae#/`); await pausa(2200);
  await page.evaluate(() => document.querySelector('button[aria-label="Card Fundamentos"]')?.scrollIntoView({ behavior: "smooth", block: "center" }));
  await pausa(1200);
  await foto("09-inicio-fae"); await ancho("inicio FAE");
  const fae = await page.evaluate(() => ["Fundamentos", "Precálculo", "Cálculo 1"].filter((n) => document.querySelector(`button[aria-label="Card ${n}"]`)));
  informe.push(`${w}px · FAE ve: ${fae.join(", ")}`);
  await ir("#/materia/calculo-1");
  informe.push(`${w}px · FAE pide Cálculo 1 (Gobierno) → ${await page.locator('[data-materia-plantilla="calculo-1"]').count() ? "ENTRA (mal)" : "no entra"}`);
  await foto("10-fae-calculo-rebota");

  if (errores.length) informe.push(`${w}px · ERRORES: ${errores.join(" | ")}`);
  await ctx.close();
  const f = readdirSync(dir).find((x) => x.endsWith(".webm"));
  renameSync(`${dir}/${f}`, `${DIR}/facultades-${w}.webm`);
}

/* Un estudiante sin ?equipo=1 no puede ponerse otra facultad con la dirección. */
{
  const ctx = await nav.newContext({ viewport: { width: 375, height: 740 } });
  const page = await ctx.newPage();
  await page.goto(`${U}/?facultad=gri#/`); await page.waitForTimeout(2000);
  informe.push(`estudiante con ?facultad=gri sin equipo → ${await page.locator("[data-hub-facultad]").count() ? "CAMBIA (mal)" : "sigue en su facultad"}`);
  await ctx.close();
}
await nav.close();
console.log(informe.join("\n"));
