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
  const ctx = await nav.newContext({ viewport: { width: ancho, height: alto }, hasTouch: movil, isMobile: movil, recordVideo: { dir: tmp, size: { width: ancho, height: alto } } });
  const pg = await ctx.newPage();
  const tVideo = Date.now();
  await pg.goto(base); await pg.waitForLoadState("networkidle");
  await pg.reload(); await pg.waitForSelector("#paso-mascota-nombre");
  const t0 = Date.now();
  let n = 0;
  const foto = async (q) => pg.screenshot({ path: join(SALIDA, "cuadros", `${ETIQ}-${ancho}-${String(n++).padStart(2, "0")}-${q}.png`) });
  await pg.waitForTimeout(700); await foto("abre");
  const medida = await pg.evaluate(() => {
    const tarjeta = document.querySelector("[data-mv-ventana]").getBoundingClientRect();
    const boton = [...document.querySelectorAll("button")].find((b) => /Crear mi mascota/.test(b.textContent)).getBoundingClientRect();
    return { tarjetaAlto: Math.round(tarjeta.height), tarjetaArriba: Math.round(tarjeta.top), tarjetaAbajo: Math.round(tarjeta.bottom), botonAbajo: Math.round(boton.bottom), alto: innerHeight };
  });
  /* El dedo: arrastrar hacia arriba sobre la tarjeta para bajar (en escritorio, la rueda). */
  const cx = Math.round(ancho / 2), cy = Math.round(alto * 0.7);
  for (let i = 0; i < 3; i++) {
    if (movil) {
      const cdp = await ctx.newCDPSession(pg);
      await cdp.send("Input.synthesizeScrollGesture", { x: cx, y: cy, yDistance: -Math.round(alto * 0.5), speed: 900 });
    } else { await pg.mouse.move(cx, cy); await pg.mouse.wheel(0, alto * 0.5); }
    await pg.waitForTimeout(350);
  }
  await foto("tras-bajar");
  const tras = await pg.evaluate(() => {
    const b = [...document.querySelectorAll("button")].find((x) => /Crear mi mascota/.test(x.textContent)).getBoundingClientRect();
    return { botonArriba: Math.round(b.top), botonAbajo: Math.round(b.bottom), visible: b.top >= 0 && b.bottom <= innerHeight };
  });
  /* Elegir el último animal (el panda) y escribir el nombre, como lo haría el estudiante. */
  let tocoPanda = false, escribio = false, creo = false;
  const panda = pg.getByRole("button", { name: "Panda" });
  const enPantalla = async (loc) => loc.evaluate((el) => { const r = el.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; return y > 0 && y < innerHeight && el.contains(document.elementFromPoint(x, y)); });
  if (await enPantalla(panda)) { await (movil ? panda.tap() : panda.click()); tocoPanda = true; }
  await foto("panda");
  const campo = pg.locator("#paso-mascota-nombre");
  if (await enPantalla(campo)) { await (movil ? campo.tap() : campo.click()); await pg.keyboard.type("Kiko", { delay: 90 }); escribio = true; }
  await foto("nombre");
  const crear = pg.getByRole("button", { name: /Crear mi mascota/ });
  if (await enPantalla(crear)) { await (movil ? crear.tap() : crear.click()); }
  await pg.waitForTimeout(500);
  creo = await pg.evaluate(() => Boolean(window.__creada));
  await foto("final");
  informe.push({ tamano: `${ancho}x${alto}`, ...medida, trasBajar: tras, tocoPanda, escribio, creo, ms: Date.now() - t0 });
  await pg.waitForTimeout(600);
  await ctx.close();
  const v = readdirSync(tmp).find((f) => f.endsWith(".webm"));
  const recorte = Math.max(0, (t0 - tVideo) / 1000 - 0.05);
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-ss", recorte.toFixed(2), "-i", join(tmp, v), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2", join(SALIDA, `${ETIQ}-${ancho}.mp4`)]);
  rmSync(tmp, { recursive: true });
}
await nav.close(); await s.close();
writeFileSync(join(SALIDA, `${ETIQ}-medidas.json`), JSON.stringify(informe, null, 2));
console.log(JSON.stringify(informe, null, 2));
