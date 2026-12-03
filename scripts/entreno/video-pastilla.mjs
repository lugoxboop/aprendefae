/*
 * Video de la pastilla flotante (3-dic-2026), a 320 y 375: como lo haría un
 * estudiante, baja despacio leyendo, se detiene, y sube un poco.
 *   1. Portada SIN sesión: el «Entrar» frente a la primera tarjeta de materia.
 *   2. Salas CON sesión: «0 FP» frente a los títulos.
 *   3. Amigos CON sesión.
 *
 *   PGHOST=/var/tmp PGPORT=5444 PGUSER=postgres node scripts/entreno/video-pastilla.mjs <url> <carpeta> <etiqueta>
 */
import { mkdirSync, readdirSync, renameSync, rmSync } from "node:fs";
import { chromium, abrir, U } from "./puente.mjs";
const OUT = process.argv[3] ?? "video-pastilla"; const ETQ = process.argv[4] ?? "despues";
mkdirSync(OUT, { recursive: true });
const nav = await chromium.launch();
const espera = (p, ms) => p.waitForTimeout(ms);
const baja = async (page, total, paso = 60) => { for (let y = 0; y < Math.abs(total); y += paso) { await page.mouse.wheel(0, Math.sign(total) * paso); await espera(page, 90); } };

for (const [w, h] of [[375, 740], [320, 640]]) {
  const dir = `${OUT}/tmp-${w}`; mkdirSync(dir, { recursive: true });
  const ctx = await nav.newContext({ viewport: { width: w, height: h }, recordVideo: { dir, size: { width: w, height: h } } });
  const page = await ctx.newPage();
  await page.route("**/*", (r) => { const u = r.request().url(); if (u.includes("fake.supabase.test")) return r.fulfill({ status: 200, contentType: "application/json", body: "[]" }); if (u.startsWith(U)) return r.continue(); return r.abort(); });
  /* 1. Portada sin sesión. */
  await page.goto(`${U}/#/`); await espera(page, 2400);
  await baja(page, 700); await espera(page, 1800);     // detenido sobre la primera tarjeta
  await baja(page, -180); await espera(page, 1500);    // sube un poco: «Entrar» vuelve
  await baja(page, 400); await espera(page, 1200);
  await ctx.close();
  /* 2 y 3. Con sesión, en el mismo video. */
  const dir2 = `${OUT}/tmp2-${w}`; mkdirSync(dir2, { recursive: true });
  const { ctx: c2, page: p2 } = await abrir(nav, w, h, "#/salas", { video: dir2 });
  await espera(p2, 800);
  await baja(p2, 300); await espera(p2, 1800);          // «Arma tu sala…» con la pastilla encima (antes)
  await baja(p2, 300); await espera(p2, 1500);
  await baja(p2, -200); await espera(p2, 1500);         // sube: «0 FP» vuelve
  await p2.evaluate(() => { location.hash = "#/amigos"; }); await espera(p2, 2000);
  await baja(p2, 300); await espera(p2, 1800);
  await baja(p2, -150); await espera(p2, 1500);
  await c2.close();
  for (const [d, n] of [[dir, "portada-sin-sesion"], [dir2, "salas-amigos"]]) {
    const f = readdirSync(d).find((x) => x.endsWith(".webm"));
    if (f) renameSync(`${d}/${f}`, `${OUT}/${ETQ}-${n}-${w}.webm`);
    rmSync(d, { recursive: true, force: true });
  }
}
await nav.close();
console.log("videos en", OUT);
