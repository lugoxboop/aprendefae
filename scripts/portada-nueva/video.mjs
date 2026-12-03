/*
 * Video de la portada nueva a 320 y 375 (regla de evidencia visual): entrada,
 * «Otro tema», cambio de materia (el camino se rehace), bajar a «La prueba» y
 * tocarla (baja a la gráfica), subir, «Seguir» al tema y volver, y al final
 * «Volver a la portada actual» (el interruptor).
 *   node scripts/portada-nueva/video.mjs http://localhost:8100 <carpeta>
 * Mide: desborde a lo ancho en cada paso y errores de página.
 */
import { mkdirSync, readdirSync, renameSync } from "node:fs";
import { chromium, abrir, DATOS } from "./montaje.mjs";
const [, , base, out] = process.argv;
mkdirSync(out, { recursive: true });
const nav = await chromium.launch();
for (const [w, h] of [[320, 640], [375, 740]]) {
  const dir = `${out}/v-${w}`; mkdirSync(dir, { recursive: true });
  const { ctx, page } = await abrir(nav, base, w, h, { ruta: "?portada=nueva", video: dir, extra: DATOS });
  const errores = []; page.on("pageerror", (e) => errores.push(e.message));
  const t = (ms) => page.waitForTimeout(ms);
  const des = async (paso) => { const d = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); console.log(w, paso, "desborde", d); };
  await t(1500); await des("entrada");
  await page.click("text=Otro tema"); await t(1300);
  await page.click("text=Otro tema"); await t(1300); await des("otro tema");
  await page.click(".pn-ficha >> text=Proyectos"); await t(1500);
  await page.mouse.wheel(0, 420); await t(1100);
  await page.click(".pn-ficha >> text=Logística"); await t(1500); await des("logística");
  await page.click(".pn-ficha >> text=Macro"); await t(1400);
  await page.mouse.wheel(0, 500); await t(1000);
  await page.mouse.wheel(0, 500); await t(1000); await des("lado");
  await page.click(".pn-dato"); await t(2200); await des("gráfica");
  for (let i = 0; i < 8; i++) { await page.mouse.wheel(0, -700); await t(160); } await t(900);
  await page.click(".pn-boton-vamos"); await t(2200); await des("tema");
  await page.goBack(); await t(2000); await des("vuelta");
  await page.locator(".pn-volver").scrollIntoViewIfNeeded(); await t(900);
  await page.click(".pn-volver"); await t(2500);
  console.log(w, "portada actual de vuelta:", await page.locator(".fae-materia").count() > 0, "errores:", errores.length ? errores : "ninguno");
  await ctx.close();
  const f = readdirSync(dir).find((x) => x.endsWith(".webm")); renameSync(`${dir}/${f}`, `${out}/portada-nueva-${w}.webm`);
}
await nav.close();
