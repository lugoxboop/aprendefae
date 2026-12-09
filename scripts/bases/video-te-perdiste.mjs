/*
 * Graba «¿Te perdiste?» en la página real (vite preview) a 320 y 375 px.
 * Entra DESDE una portada bajada (regla del 1-dic), avanza la pieza de prueba,
 * abre el panel, recorre bases → ficha → Aprender, cierra y comprueba que la
 * pieza sigue en el mismo paso con la misma respuesta. Mide desborde lateral
 * en cada estado y guarda cuadros sueltos.
 *
 *   node scripts/bases/video-te-perdiste.mjs http://localhost:4173 <carpeta> [playwright]
 */
import { createRequire } from "node:module";
import { mkdirSync, readdirSync, renameSync } from "node:fs";
const require = createRequire(import.meta.url);
const [U = "http://localhost:4173", DIR = "/tmp/video-bases", PW = "playwright"] = process.argv.slice(2);
const { chromium } = require(PW);
mkdirSync(DIR, { recursive: true });

const nav = await chromium.launch({ ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}) });
const informe = [];
for (const [w, h] of [[320, 640], [375, 740]]) {
  const dir = `${DIR}/tmp-${w}`;
  const ctx = await nav.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: h } }, hasTouch: true });
  const page = await ctx.newPage();
  const errores = [];
  page.on("pageerror", (e) => errores.push(e.message));
  const pausa = (ms = 700) => page.waitForTimeout(ms);
  const desborde = async (etq) => {
    const r = await page.evaluate(() => {
      const d = document.querySelector("dialog[open]");
      const dr = d?.getBoundingClientRect();
      return { sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
        dialogo: d ? { izq: dr.left, der: dr.right, arriba: dr.top, abajo: dr.bottom, swInt: d.querySelector(".fae-pp-cuerpo")?.scrollWidth, cwInt: d.querySelector(".fae-pp-cuerpo")?.clientWidth } : null };
    });
    const mal = r.sw > r.cw || (r.dialogo && (r.dialogo.izq < 0 || r.dialogo.der > w + 0.5 || r.dialogo.abajo > h + 0.5 || r.dialogo.swInt > r.dialogo.cwInt));
    informe.push(`${w}px · ${etq}: ${mal ? "DESBORDA" : "ok"} ${JSON.stringify(r)}`);
  };
  const foto = (n) => page.screenshot({ path: `${DIR}/${w}-${n}.png` });

  await page.goto(`${U}/`);
  await pausa(1800);
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: "smooth" })); await pausa(900);
  await page.evaluate(() => { location.hash = "#/fundamentos"; });
  await pausa(1800);
  await page.locator("[data-pieza-prueba]").scrollIntoViewIfNeeded(); await pausa(500);
  await page.getByRole("button", { name: "2 y 3" }).tap(); await pausa(700);
  await page.getByRole("button", { name: "Siguiente" }).tap(); await pausa(700);
  await page.getByRole("button", { name: "(x + 1)(x + 6)" }).tap(); await pausa(900);
  await foto("01-pieza-paso2"); await desborde("pieza en paso 2");
  /* ¿El botón tapa algo? Debe estar en el flujo: nada de la pieza debajo de él. */
  const tapaAlgo = await page.evaluate(() => {
    const b = document.querySelector("[data-te-perdiste]")?.getBoundingClientRect();
    if (!b) return "no está";
    const pos = getComputedStyle(document.querySelector("[data-te-perdiste]")).position;
    const choques = [...document.querySelectorAll("[data-pieza-prueba] p, [data-pieza-prueba] .fae-fun-expr, [data-pieza-prueba] .fae-fun-op")]
      .filter((e) => { const r = e.getBoundingClientRect(); return r.left < b.right && r.right > b.left && r.top < b.bottom && r.bottom > b.top && !e.contains(document.querySelector("[data-te-perdiste]")); })
      .map((e) => e.textContent.slice(0, 30));
    return `posición ${pos}; se cruza con: ${choques.length ? choques.join(" | ") : "nada"}`;
  });
  informe.push(`${w}px · botón: ${tapaAlgo}`);
  await page.locator("[data-te-perdiste]").scrollIntoViewIfNeeded(); await pausa(500);
  await page.locator("[data-te-perdiste]").tap(); await pausa(1100);
  await foto("02-panel"); await desborde("panel abierto");
  await page.getByRole("button", { name: /Ir a las bases/ }).tap(); await pausa(1000);
  await foto("03-bases"); await desborde("bases");
  await page.locator(".fae-pp-cuerpo").evaluate((c) => c.scrollTo({ top: c.scrollHeight, behavior: "smooth" })); await pausa(900);
  await foto("03b-bases-final");
  await page.locator(".fae-pp-cuerpo").evaluate((c) => c.scrollTo({ top: 0, behavior: "smooth" })); await pausa(800);
  await page.getByRole("button", { name: /Repasar lo que falta/ }).tap(); await pausa(1000);
  await foto("04-ficha-base"); await desborde("ficha de la base");
  await page.getByRole("button", { name: /Listo, ya lo repasé/ }).tap(); await pausa(1000);
  await foto("05-bases-con-check"); await desborde("bases tras repasar");
  await page.getByRole("button", { name: "Atrás" }).tap(); await pausa(800);
  await page.getByRole("button", { name: /Ver el Aprender/ }).tap(); await pausa(1000);
  await foto("06-aprender"); await desborde("aprender del concepto");
  await page.getByRole("button", { name: "Atrás" }).tap(); await pausa(700);
  await page.getByRole("button", { name: /Cerrar y volver/ }).tap(); await pausa(1100);
  await foto("07-de-vuelta"); await desborde("de vuelta en la pieza");
  const sigue = await page.evaluate(() => ({
    paso: document.querySelector(".fae-fun-cuenta")?.textContent,
    marcada: document.querySelector('.fae-fun-op[data-estado="mal"]')?.textContent,
  }));
  informe.push(`${w}px · progreso tras cerrar: ${JSON.stringify(sigue)} → ${sigue.paso === "Paso 2 de 3" && sigue.marcada === "(x + 1)(x + 6)" ? "CONSERVADO" : "PERDIDO"}`);
  await page.locator("[data-te-perdiste]").tap(); await pausa(1000);
  await page.locator("dialog[open] .fae-pp-op--suave").tap(); await pausa(1400);
  const texto = await page.evaluate(() => document.querySelector("[data-bruno] textarea, [data-bruno] input")?.value ?? null);
  informe.push(`${w}px · Bruno abre con la pregunta escrita: ${texto ? "sí" : "NO"} (${texto})`);
  await foto("08-bruno");
  if (errores.length) informe.push(`${w}px · ERRORES: ${errores.join(" | ")}`);
  await ctx.close();
  const f = readdirSync(dir).find((x) => x.endsWith(".webm"));
  renameSync(`${dir}/${f}`, `${DIR}/te-perdiste-${w}.webm`);
}
await nav.close();
console.log(informe.join("\n"));
