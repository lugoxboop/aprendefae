/*
 * Banco del rediseño de las salas (2-dic-2026): recorre en VIDEO el flujo
 * completo con la base de verdad (ver puente.mjs y semilla.sql) a 320 y 375:
 * portada bajada → salas → crear paso a paso (materia, tema con muestra,
 * equipo y ritmo) → lobby (con la hoja «Cambiar» y sus tres materias) →
 * cuenta atrás → caso con su escena → resultados → podio.
 *
 *   PGHOST=/var/tmp PGPORT=5444 PGUSER=postgres psql -f scripts/entreno/semilla.sql
 *   PGHOST=/var/tmp PGPORT=5444 PGUSER=postgres node scripts/entreno/rediseno.mjs http://localhost:8100 <carpeta>
 *
 * Mide: sin desborde a lo ancho en cada pantalla, las tres materias en el
 * paso 1 y en la hoja, que cada pregunta traiga caso, papel y tema, y que no
 * haya errores de página.
 */
import { mkdirSync, renameSync, readdirSync } from "node:fs";
import { chromium, KEVIN, q, psql, rpc, abrir } from "./puente.mjs";
const OUT = process.argv[3] ?? "capturas-rediseno"; mkdirSync(OUT, { recursive: true });
const res = []; const ok = (n, c) => res.push(`${c ? "✓" : "✗"} ${n}`);
const espera = (page, ms) => page.waitForTimeout(ms);
const desborde = (page) => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

const nav = await chromium.launch();
const ANCHOS = [[375, 740, "375"], [320, 640, "320"]].filter(([, , et]) => !process.env.ANCHOS || process.env.ANCHOS.split(",").includes(et));
for (const [w, h, et] of ANCHOS) {
  psql(`update public.entreno_salas set estado = 'cerrada' where estado <> 'cerrada'`);
  const dirVideo = `${OUT}/video-${et}`; mkdirSync(dirVideo, { recursive: true });
  const { ctx, page } = await abrir(nav, w, h, "#/", { video: dirVideo });
  const foto = async (nombre) => {
    const d = await desborde(page);
    ok(`${et} ${nombre}: sin desborde (${d}px)`, d <= 0);
    await page.screenshot({ path: `${OUT}/${nombre}-${et}.png` });
  };
  /* Desde la portada bajada (lección del 1-dic). */
  await page.mouse.wheel(0, 900); await espera(page, 700);
  await page.evaluate(() => { location.hash = "#/salas"; }); await espera(page, 1800);
  await foto("01-salas-inicio");
  await page.mouse.wheel(0, 500); await espera(page, 900); await page.mouse.wheel(0, -500); await espera(page, 500);

  await page.click("[data-sal-crear]"); await espera(page, 1400);
  ok(`${et} paso 1: tres materias`, (await page.$$("[data-sal-materia]")).length === 3);
  await foto("02-paso-materia");
  await page.click('[data-sal-materia="logistica"]'); await espera(page, 1300);
  await foto("03-paso-tema");
  await page.click('[data-sal-tema="log-inventarios"]'); await espera(page, 900);
  await page.locator("[data-sal-muestra]").scrollIntoViewIfNeeded(); await espera(page, 1600);
  await foto("04-muestra-caso");
  await page.click("[data-sal-otra-muestra]"); await espera(page, 1500);
  await page.click("[data-sal-siguiente]"); await espera(page, 1300);
  for (const a of ["kevin.r", "valen.conta"]) { await page.click(`[data-sal-invitar="${a}"]`); await espera(page, 350); }
  await page.click('[data-sal-cantidad="5"]'); await espera(page, 400);
  await foto("05-paso-equipo");
  await page.mouse.wheel(0, 600); await espera(page, 900);
  await page.click("[data-sal-confirmar]");
  await page.waitForSelector("[data-sal-fase=lobby]", { timeout: 8000 });
  const sala = await page.evaluate(() => location.hash.split("/s-")[1]);
  rpc(KEVIN, "entreno_entrar", { p_sala: sala }); rpc(KEVIN, "entreno_listo", { p_sala: sala, p_listo: true });
  await espera(page, 3600);
  await foto("06-lobby");
  await page.mouse.wheel(0, 500); await espera(page, 900);
  await page.click('[aria-label="Cambiar el reto"]'); await espera(page, 1000);
  ok(`${et} hoja «Cambiar»: tres materias`, (await page.$$("[role=dialog] [data-sal-materia]")).length === 3);
  await foto("07-hoja-cambiar");
  await page.keyboard.press("Escape"); await espera(page, 600);

  await page.click("[data-sal-empezar]"); await espera(page, 1500);
  ok(`${et} cuenta atrás`, Boolean(await page.$("[data-sal-cuenta-atras]")));
  const total = Number(psql(`select total from public.entreno_salas where id = ${q(sala)}`).out);
  for (let i = 0; i < total; i++) {
    await page.waitForSelector("[data-sal-fase=pregunta] [data-vivo-opcion]", { timeout: 15000 });
    if (i === 0) {
      const papel = (await page.textContent(".sal-caso-papel").catch(() => "")) ?? "";
      ok(`${et} el caso trae escena, papel y tema`, Boolean(await page.$(".sal-caso-escena")) && papel.includes("Tu papel") && Boolean(await page.$("[data-sal-tema-pregunta]")));
      await espera(page, 2500); await foto("08-caso");
      await page.mouse.wheel(0, 400); await espera(page, 1200);
    } else await espera(page, 900);
    const est = rpc(KEVIN, "entreno_estado", { p_sala: sala }).data;
    if (est?.pregunta?.opciones?.[0]) rpc(KEVIN, "entreno_responder", { p_sala: sala, p_indice: i, p_opcion: est.pregunta.opciones[0].id });
    await page.click("[data-vivo-opcion] >> nth=0");
    await page.waitForSelector("[data-sal-fase=resultados]", { timeout: 9000 });
    await espera(page, i === 0 ? 2200 : 900);
    if (i === 0) await foto("09-resultados");
    await page.click("[data-sal-fase=resultados] >> text=/Siguiente caso|Ver el podio/");
    await espera(page, 500);
  }
  await page.waitForSelector("[data-sal-fase=final]", { timeout: 9000 });
  await espera(page, 2600);
  await foto("10-podio");
  ok(`${et} sin errores de página (${page.errores.join(" | ")})`, page.errores.length === 0);
  await ctx.close();
  const archivo = readdirSync(dirVideo).find((f) => f.endsWith(".webm"));
  if (archivo) renameSync(`${dirVideo}/${archivo}`, `${OUT}/salas-recorrido-${et}.webm`);
}
await nav.close();
console.log(res.join("\n"));
