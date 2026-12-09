/*
 * LOS OJOS DE LAS MASCOTAS (3-dic). Rejilla de las siete especies con varios
 * colores de ojos (y la heterocromía), en grande para revisar el iris, y un
 * video a 320 y 375 px pasando por las expresiones (quieta, feliz, saluda,
 * baila) con cada color.
 *
 *   node scripts/mascota/rejilla-ojos.mjs carpeta [--prefijo=antes] [--video]
 */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync, existsSync, readdirSync, renameSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { svgMarioneta } from "../../src/mascota/marionetas.js";
import { ESTILO_MARIONETA } from "../../src/mascota/marioneta-estilo.js";
import { irisDe } from "../../src/mascota/mascotas.js";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), "../..");
const SALIDA = process.argv[2] ?? "rejilla-ojos";
const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.split("=")[1];
const PREFIJO = arg("prefijo") ?? "ojos";
const VIDEO = process.argv.includes("--video");
const HEMBRA = process.argv.includes("--hembra");
mkdirSync(SALIDA, { recursive: true });
const ESPECIES = ["perro", "gato", "conejo", "hamster", "huron", "panda", "zorro"];
const COLORES = ["natural", "avellana", "miel", "verde", "azul", "hielo", "gris", "rubi", "bicolor"];

let n = 0;
const fig = (esp, ojos, animo, t, busto = true, pie = "") => {
  const r = svgMarioneta(esp, { uid: `u${n++}`, busto, iris: ojos === "natural" ? null : irisDe(ojos), bicolor: ojos === "bicolor", pestanas: HEMBRA });
  return `<figure><svg class="mta mta-${animo}" viewBox="${r.viewBox}" width="${t}" height="${t}">${r.inner}</svg><figcaption>${pie}</figcaption></figure>`;
};
const css = `${ESTILO_MARIONETA}
body{margin:0;background:#1d2a44;font-family:sans-serif;color:#dfe7f5}
main{display:grid;gap:4px;padding:4px}
figure{margin:0;background:#2a3a5c;border-radius:10px;text-align:center}
figcaption{font-size:11px;padding-bottom:3px}`;
const html = (cuerpo, cols, t) => `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><style>${css} main{grid-template-columns:repeat(${cols},${t}px)}</style></head><body><main>${cuerpo}</main></body></html>`;

const nav = await chromium.launch();
async function abrir(ctx, cuerpo) {
  const page = await ctx.newPage();
  await page.route("http://ojos.test/**", (route) => {
    const p = new URL(route.request().url()).pathname;
    if (p === "/") return route.fulfill({ status: 200, contentType: "text/html", body: cuerpo });
    const f = join(RAIZ, "public", decodeURIComponent(p));
    if (!existsSync(f)) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ status: 200, contentType: "image/webp", body: readFileSync(f) });
  });
  await page.goto("http://ojos.test/");
  await page.waitForLoadState("networkidle");
  return page;
}

/* Foto: filas = especies, columnas = colores; caras en grande. */
{
  const t = 200;
  const cuerpo = ESPECIES.flatMap((e) => COLORES.map((c) => fig(e, c, "quieta", t, true, `${e} · ${c}`))).join("");
  const ctx = await nav.newContext({ viewport: { width: COLORES.length * (t + 4) + 8, height: 800 } });
  const page = await abrir(ctx, html(cuerpo, COLORES.length, t));
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(SALIDA, `${PREFIJO}-rejilla.png`), fullPage: true });
  await ctx.close();
  /* Zoom: una cara por especie a 420 px, azul y bicolor. */
  const z = 420;
  const cuerpo2 = ESPECIES.flatMap((e) => ["azul", "bicolor"].map((c) => fig(e, c, "quieta", z, true, `${e} · ${c}`))).join("");
  const ctx2 = await nav.newContext({ viewport: { width: 2 * (z + 4) + 8, height: 800 } });
  const page2 = await abrir(ctx2, html(cuerpo2, 2, z));
  await page2.waitForTimeout(400);
  await page2.screenshot({ path: join(SALIDA, `${PREFIJO}-zoom.png`), fullPage: true });
  await ctx2.close();
}

/* Video: a 320 y 375, cada especie en quieta/feliz/saluda/baila con 3 colores. */
if (VIDEO) {
  for (const ancho of [320, 375]) {
    const t = Math.floor((ancho - 16) / 2);
    const dir = join(SALIDA, `tmp-${ancho}`);
    const ctx = await nav.newContext({ viewport: { width: ancho, height: 760 }, recordVideo: { dir, size: { width: ancho, height: 760 } } });
    const page = await abrir(ctx, html("", 2, t));
    for (const e of ESPECIES) {
      for (const c of ["azul", "verde", "bicolor"]) {
        const cuerpo = ["quieta", "feliz", "saluda", "baila"].map((a) => fig(e, c, a, t, false, `${e} · ${c} · ${a}`)).join("");
        await page.evaluate((h) => { document.querySelector("main").innerHTML = h; }, cuerpo);
        await page.waitForTimeout(1300);
      }
    }
    await ctx.close();
    const v = readdirSync(dir).find((f) => f.endsWith(".webm"));
    renameSync(join(dir, v), join(SALIDA, `${PREFIJO}-${ancho}.webm`));
    rmSync(dir, { recursive: true });
    console.log("video", `${PREFIJO}-${ancho}.webm`);
  }
}
await nav.close();
