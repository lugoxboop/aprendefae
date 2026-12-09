import { createServer } from "vite";
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { mkdirSync } from "node:fs";
/* Fotos de las maquetas de la entrada: node scripts/entrada/propuestas/capturar.mjs <carpeta> */
const RAIZ = resolve(import.meta.dirname, "../../..");
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const SALIDA = resolve(process.argv[2] ?? "maquetas"); mkdirSync(SALIDA, { recursive: true });
const s = await createServer({ root: RAIZ, logLevel: "error", server: { port: 0, host: "127.0.0.1" } });
await s.listen();
const base = `http://127.0.0.1:${s.httpServer.address().port}/scripts/entrada/propuestas/index.html`;
const nav = await chromium.launch();
const casos = [];
for (const d of ["A", "B", "C"]) casos.push([d, "portada"]);
for (const d of ["A", "B"]) { casos.push([d, "facultad"]); casos.push([d, "hub"]); }
for (const [w, h] of [[375, 740], [1280, 800]]) {
  const ctx = await nav.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
  const pg = await ctx.newPage();
  for (const [d, p] of casos) {
    await pg.goto(`${base}?dir=${d}&pantalla=${p}`); await pg.waitForLoadState("networkidle");
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(400);
    const ow = await pg.evaluate(() => document.documentElement.scrollWidth);
    if (ow > w) console.log("DESBORDA", d, p, w, ow);
    await pg.screenshot({ path: join(SALIDA, `${d}-${p}-${w}.png`), fullPage: true });
  }
  await ctx.close();
}
await nav.close(); await s.close(); console.log("ok");
