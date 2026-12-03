/*
 * Fotos de página entera de la portada a 320, 375 y escritorio, con y sin
 * sesión. Sirve para el «antes» y el «después».
 *   node scripts/portada-nueva/fotos.mjs http://localhost:8099 <carpeta> <prefijo> [--nueva]
 */
import { mkdirSync } from "node:fs";
import { chromium, abrir, ANCHOS, DATOS } from "./montaje.mjs";
const [, , base, out, pref] = process.argv;
const nueva = process.argv.includes("--nueva");
mkdirSync(out, { recursive: true });
const nav = await chromium.launch();
for (const conSesion of [true, false]) for (const [w, h, et] of ANCHOS) {
  const { ctx, page } = await abrir(nav, base, w, h, { conSesion, extra: conSesion ? DATOS : {}, init: nueva ? () => { try { localStorage.setItem("aprendefae-portada", "nueva"); } catch {} } : null });
  await page.waitForTimeout(800);
  const des = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  const nombre = `${pref}-${conSesion ? "con-sesion" : "sin-sesion"}-${et}`;
  await page.screenshot({ path: `${out}/${nombre}.png`, fullPage: true });
  await page.screenshot({ path: `${out}/${nombre}-pliegue.png` });
  console.log(nombre, "desborde", des);
  await ctx.close();
}
await nav.close();
