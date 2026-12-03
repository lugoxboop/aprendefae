import { createServer } from "vite";
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
/*
 * VIDEO DEL PASO «ELIGE TU MASCOTICA» (regla p, evidencia visual).
 *   node scripts/ingreso/capturas/grabar.mjs <carpeta> [--tamanos=320x568,375x667,1280x720] [--etiqueta=antes]
 * Monta el AuthDialog real y hace lo que haría un estudiante con el DEDO:
 * elegir el último animal, arrastrar hacia arriba para bajar, escribir el
 * nombre y tocar «Crear mi mascota». Mide si el botón existe en pantalla y si
 * el toque llega (window.__creada). Graba un .mp4 por tamaño y saca cuadros.
 * Movimiento normal: «reducir movimiento» esconde fallos (bitácora 20-nov).
 */
const RAIZ = resolve(import.meta.dirname, "../../..");
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const arg = (n, d) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? d;
const SALIDA = resolve(process.argv[2] ?? "video-ingreso");
const ETIQ = arg("etiqueta", "ingreso");
/*
 * Una captura de pantalla DURANTE la grabación ensucia el video (cuadros grises
 * o encogidos: lo vio el verificador el 3-dic). Por eso hay dos modos:
 *   --modo=video  graba sin tomar ninguna foto (lo que se le da al verificador);
 *   --modo=fotos  sin video: fotos por paso y ráfagas de los cambios.
 */
const MODO = arg("modo", "video");
const TAMANOS = arg("tamanos", "320x568,375x667,1280x720").split(",").map((t) => t.split("x").map(Number));
mkdirSync(join(SALIDA, "cuadros"), { recursive: true });

const s = await createServer({
  root: RAIZ, logLevel: "error", server: { port: 0, host: "127.0.0.1" },
  plugins: [{
    name: "acceso-falso", enforce: "pre",
    resolveId(id) { if (id.endsWith("useAccesoDocente.js")) return resolve(import.meta.dirname, "acceso-falso.js"); },
  }],
});
await s.listen();
const base = `http://127.0.0.1:${s.httpServer.address().port}/scripts/ingreso/capturas/index.html?paso=mascota`;
const nav = await chromium.launch();
const informe = [];
for (const [ancho, alto] of TAMANOS) {
  const movil = ancho < 600;
  const tmp = join(SALIDA, `tmp-${ancho}`);
  const ctx = await nav.newContext({ viewport: { width: ancho, height: alto }, hasTouch: movil, isMobile: movil, ...(MODO === "video" ? { recordVideo: { dir: tmp, size: { width: ancho, height: alto } } } : {}) });
  const pg = await ctx.newPage();
  const tVideo = Date.now();
  await pg.goto(base); await pg.waitForLoadState("networkidle");
  await pg.reload(); await pg.waitForSelector("#paso-mascota-nombre, [data-paso-mascota]");
  const t0 = Date.now();
  let n = 0;
  const foto = async (q) => MODO === "video" ? null : pg.screenshot({ path: join(SALIDA, "cuadros", `${ETIQ}-${ancho}-${String(n++).padStart(2, "0")}-${q}.png`) });
  await pg.waitForTimeout(700); await foto("abre");
  const caja = () => pg.evaluate(() => {
    const t = document.querySelector("[data-mv-ventana]").getBoundingClientRect();
    return { tarjetaAlto: Math.round(t.height), tarjetaArriba: Math.round(t.top), tarjetaAbajo: Math.round(t.bottom), alto: innerHeight };
  });
  const medida = await caja();
  /* ¿Se ve y recibe el toque sin bajar? Si no, se baja con el dedo y se anota. */
  const enPantalla = async (loc) => loc.evaluate((el) => { const r = el.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; return r.top >= 0 && r.bottom <= innerHeight && el.contains(document.elementFromPoint(x, y)); });
  const bajadas = [];
  const tocar = async (loc, que) => {
    for (let i = 0; i < 4 && !(await enPantalla(loc)); i++) {
      bajadas.push(que);
      if (movil) { const cdp = await ctx.newCDPSession(pg); await cdp.send("Input.synthesizeScrollGesture", { x: Math.round(ancho / 2), y: Math.round(alto * 0.7), yDistance: -Math.round(alto * 0.4), speed: 900 }); }
      else { await pg.mouse.move(ancho / 2, alto * 0.7); await pg.mouse.wheel(0, alto * 0.4); }
      await pg.waitForTimeout(300);
    }
    if (!(await enPantalla(loc))) return false;
    await (movil ? loc.tap() : loc.click());
    await pg.waitForTimeout(450);
    return true;
  };
  const pasos = [];
  const viejo = await pg.locator("[data-paso-mascota]").count() === 0;
  let creo = false;
  if (viejo) {
    /* El formulario de una sola pantalla (antes del rediseño del 3-dic). */
    pasos.push(await tocar(pg.getByRole("button", { name: "Panda" }), "panda")); await foto("panda");
    const campo = pg.locator("#paso-mascota-nombre");
    if (await tocar(campo, "nombre")) { await pg.keyboard.type("Kiko", { delay: 90 }); pasos.push(true); } else pasos.push(false);
    await foto("nombre");
    pasos.push(await tocar(pg.getByRole("button", { name: /Crear mi mascota/ }), "crear"));
  } else {
    /* «Paso a paso»: deslizar con el dedo al siguiente animal, flecha atrás hasta el panda, color, nombre. */
    if (movil) { const cdp = await ctx.newCDPSession(pg); const e = await pg.locator(".fae-msc-flota").boundingBox(); await cdp.send("Input.synthesizeScrollGesture", { x: Math.round(e.x + e.width / 2), y: Math.round(e.y + e.height / 2), xDistance: -120, yDistance: 0, speed: 600, gestureSourceType: "touch" }); await pg.waitForTimeout(500); }
    await foto("desliza");
    const desliza = movil ? await pg.evaluate(() => document.querySelector(".fae-msc-flota svg, .fae-msc-flota [aria-label]")?.closest("[class]") && document.querySelector("[aria-pressed=true].fae-msc-punto")?.getAttribute("aria-label")) : null;
    pasos.push(await tocar(pg.getByRole("button", { name: "Panda" }), "punto-panda"));
    await foto("panda");
    /* El salto a un animal nuevo, en ráfaga: un cuadro con el círculo vacío es un fallo (3-dic). */
    await pg.getByRole("button", { name: "Hurón" }).click();
    for (let k = 0; MODO !== "video" && k < 10; k++) await pg.screenshot({ clip: await pg.locator("[data-paso-mascota]").boundingBox(), path: join(SALIDA, "cuadros", `${ETIQ}-${ancho}-rafaga-${k}.png`) });
    await pg.getByRole("button", { name: "Panda" }).click(); await pg.waitForTimeout(400);
    pasos.push(await tocar(pg.getByRole("button", { name: /Elegir panda/ }), "elegir")); await foto("color");
    const colores = pg.getByRole("radio");
    pasos.push(await tocar(colores.nth(1), "color"));
    for (let k = 0; MODO !== "video" && k < 10; k++) await pg.screenshot({ clip: await pg.locator("[data-paso-mascota]").boundingBox(), path: join(SALIDA, "cuadros", `${ETIQ}-${ancho}-rafagacolor-${k}.png`) });
    await foto("color-elegido");
    pasos.push(await tocar(pg.getByRole("button", { name: "Seguir" }), "seguir")); await foto("nombre");
    await pg.keyboard.type("Kiko", { delay: 90 }); await foto("escrito");
    pasos.push(await tocar(pg.getByRole("button", { name: /Crear a Kiko/ }), "crear"));
    medida.deslizoA = desliza;
  }
  await pg.waitForTimeout(500);
  creo = await pg.evaluate(() => window.__creada ?? false);
  await foto("final");
  informe.push({ tamano: `${ancho}x${alto}`, ...medida, pasos, tuvoQueBajarPara: bajadas, creo, ms: Date.now() - t0 });
  await pg.waitForTimeout(600);
  await ctx.close();
  if (MODO === "video") {
  const v = readdirSync(tmp).find((f) => f.endsWith(".webm"));
  const recorte = Math.max(0, (t0 - tVideo) / 1000 - 0.05);
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-ss", recorte.toFixed(2), "-i", join(tmp, v), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2", join(SALIDA, `${ETIQ}-${ancho}.mp4`)]);
  rmSync(tmp, { recursive: true });
  }
}
await nav.close(); await s.close();
writeFileSync(join(SALIDA, `${ETIQ}-medidas-${MODO}.json`), JSON.stringify(informe, null, 2));
console.log(JSON.stringify(informe, null, 2));
