/*
 * Banco de la PANTALLA DE INGRESO NUEVA y del paso «Política de privacidad»
 * (3-dic-2026, Ley 1581). Usa el mismo banco de grabar.mjs (diálogo real, sin
 * Supabase) y graba, por tamaño, el recorrido que hace un estudiante:
 *
 *   login:        abre → toca «Continuar con Google» sin marcar (aviso) →
 *                 marca la casilla → aparece el botón de Google.
 *   autorizacion: abre → marca → «Continuar» guarda.
 *
 *   node scripts/ingreso/capturas/grabar-autorizacion.mjs <carpeta>
 * Deja <paso>-<ancho>.mp4, cuadros PNG y medidas.json en la carpeta.
 */
import { createServer } from "vite";
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const RAIZ = resolve(import.meta.dirname, "../../..");
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const SALIDA = resolve(process.argv[2] ?? "video-autorizacion");
const TAMANOS = [[320, 568], [375, 667], [1280, 720]];
mkdirSync(join(SALIDA, "cuadros"), { recursive: true });

const s = await createServer({
  root: RAIZ, logLevel: "error", server: { port: 0, host: "127.0.0.1" },
  plugins: [{ name: "acceso-falso", enforce: "pre", resolveId(id) { if (id.endsWith("useAccesoDocente.js")) return resolve(import.meta.dirname, "acceso-falso.js"); } }],
});
await s.listen();
const base = `http://127.0.0.1:${s.httpServer.address().port}/scripts/ingreso/capturas/index.html`;
const nav = await chromium.launch();
const informe = [];

const medir = (pg) => pg.evaluate(() => {
  const t = document.querySelector("[data-mv-ventana]").getBoundingClientRect();
  return {
    tarjeta: { arriba: Math.round(t.top), abajo: Math.round(t.bottom), ancho: Math.round(t.width) },
    alto: innerHeight,
    scrollHorizontal: document.documentElement.scrollWidth > innerWidth,
    textoDesborda: [...document.querySelectorAll("[data-mv-ventana] *")].filter((el) => !el.closest("[aria-hidden=true]")).some((el) => el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflow !== "visible"),
    botonAbajo: Math.round(Math.max(...[...document.querySelectorAll("[data-mv-ventana] button")].map((b) => b.getBoundingClientRect().bottom))),
    toquesChicos: [...document.querySelectorAll("[data-mv-ventana] button, [data-mv-ventana] input")].filter((b) => { const r = b.getBoundingClientRect(); return r.height > 0 && Math.max(r.height, r.width) < 44 && !b.matches("input[type=checkbox]"); }).map((b) => b.textContent.trim() || b.getAttribute("aria-label")),
  };
});

for (const paso of ["login", "autorizacion"]) {
  for (const [ancho, alto] of TAMANOS) {
    const movil = ancho < 600;
    const tmp = join(SALIDA, `tmp-${paso}-${ancho}`);
    const ctx = await nav.newContext({ viewport: { width: ancho, height: alto }, hasTouch: movil, isMobile: movil, recordVideo: { dir: tmp, size: { width: ancho, height: alto } } });
    const pg = await ctx.newPage();
    const tVideo = Date.now();
    await pg.goto(`${base}?paso=${paso}`); await pg.waitForLoadState("networkidle");
    await pg.evaluate(() => sessionStorage.clear());
    await pg.reload(); await pg.waitForSelector("[data-mv-ventana] input[type=checkbox]");
    const t0 = Date.now();
    let n = 0;
    const foto = (q) => pg.screenshot({ path: join(SALIDA, "cuadros", `${paso}-${ancho}-${String(n++).padStart(2, "0")}-${q}.png`) });
    const toca = (loc) => (movil ? loc.tap() : loc.click());
    await pg.waitForTimeout(900); await foto("abre");
    const r = { paso, tamano: `${ancho}x${alto}`, al_abrir: await medir(pg) };
    const casilla = pg.locator("[data-mv-ventana] input[type=checkbox]");
    if (paso === "login") {
      const apagado = pg.getByRole("button", { name: /Continuar con Google/ });
      await (movil ? apagado.tap({ force: true }) : apagado.click({ force: true })); await pg.waitForTimeout(450); await foto("aviso");
      r.aviso = await pg.evaluate(() => document.querySelector("[role=status]")?.textContent);
      r.focoEnCasilla = await pg.evaluate(() => document.activeElement?.type === "checkbox");
      await toca(casilla); await pg.waitForTimeout(700); await foto("marcado");
      r.marcaGuardada = await pg.evaluate(() => sessionStorage.getItem("fae-autorizacion-previa"));
      r.botonGoogleVivo = await pg.evaluate(() => [...document.querySelectorAll("[data-mv-ventana] button")].some((b) => !b.hasAttribute("aria-disabled") && /Google|Entrar/.test(b.textContent)));
      r.tras_marcar = await medir(pg);
    } else {
      const seguir = pg.getByRole("button", { name: "Continuar" });
      r.continuarApagadoAntes = await seguir.isDisabled();
      await toca(casilla); await pg.waitForTimeout(500); await foto("marcado");
      if (!(await seguir.isVisible()) || (await seguir.boundingBox()).y + 48 > alto) {
        await seguir.scrollIntoViewIfNeeded(); await pg.waitForTimeout(300); await foto("bajo");
      }
      await toca(seguir); await pg.waitForTimeout(500); await foto("final");
      r.guardo = await pg.evaluate(() => Boolean(window.__acepto));
    }
    informe.push(r);
    await pg.waitForTimeout(500);
    await ctx.close();
    const v = readdirSync(tmp).find((f) => f.endsWith(".webm"));
    const recorte = Math.max(0, (t0 - tVideo) / 1000 - 0.05);
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-ss", recorte.toFixed(2), "-i", join(tmp, v), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2", join(SALIDA, `${paso}-${ancho}.mp4`)]);
    rmSync(tmp, { recursive: true });
  }
}
await nav.close(); await s.close();
writeFileSync(join(SALIDA, "medidas.json"), JSON.stringify(informe, null, 2));
console.log(JSON.stringify(informe, null, 2));
