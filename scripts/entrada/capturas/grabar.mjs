import { createServer } from "vite";
import { createRequire } from "node:module";
import { resolve, join } from "node:path";
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
/*
 * VIDEO DE LA ENTRADA PLANCK (regla p, evidencia visual).
 *   node scripts/entrada/capturas/grabar.mjs <carpeta> [--recorrido=gri|fae|cuenta-gri|admin|equipo-admin|equipo-sin-cuenta] [--modo=video|fotos] [--tamanos=320x568,375x667]
 *
 * Monta la App real con una cuenta de mentira (main.jsx) y hace con el DEDO
 * lo que haría un estudiante nuevo: portada → «Crear cuenta» → casilla de la
 * política → Google → apodo → FACULTAD → mascota (3 pasos) → su hub.
 * «cuenta-gri»: un estudiante de Gobierno ya creado intenta abrir Macro por
 * enlace y cae en su hub (no puede saltar de facultad).
 * Movimiento normal (reducir movimiento esconde fallos). Video y fotos en
 * pasadas separadas: una foto durante la grabación ensucia el video.
 */
const RAIZ = resolve(import.meta.dirname, "../../..");
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const arg = (n, d) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3) ?? d;
const SALIDA = resolve(process.argv[2] ?? "video-entrada");
const MODO = arg("modo", "video");
const REC = arg("recorrido", "gri");
const TAMANOS = arg("tamanos", "320x568,375x667").split(",").map((t) => t.split("x").map(Number));
mkdirSync(join(SALIDA, "cuadros"), { recursive: true });

const AQUI = import.meta.dirname;
const s = await createServer({
  root: RAIZ, logLevel: "error", server: { port: 0, host: "127.0.0.1" },
  plugins: [{
    name: "banco-entrada", enforce: "pre",
    resolveId(id) {
      if (id.endsWith("useAccesoDocente.js")) return resolve(RAIZ, "scripts/ingreso/capturas/acceso-falso.js");
      if (id.endsWith("lib/supabase.js")) return resolve(AQUI, "supabase-falso.js");
      if (id.endsWith("GoogleSignInButton.jsx")) return resolve(AQUI, "google-falso.jsx");
    },
  }],
});
await s.listen();
const puerto = s.httpServer.address().port;
const url = (estado, hash = "") => `http://127.0.0.1:${puerto}/scripts/entrada/capturas/index.html?estado=${estado}${hash}`;
const nav = await chromium.launch();
const informe = [];

for (const [ancho, alto] of TAMANOS) {
  const movil = ancho < 600;
  const tmp = join(SALIDA, `tmp-${REC}-${ancho}`);
  const ctx = await nav.newContext({ viewport: { width: ancho, height: alto }, hasTouch: movil, isMobile: movil, ...(MODO === "video" ? { recordVideo: { dir: tmp, size: { width: ancho, height: alto } } } : {}) });
  const pg = await ctx.newPage();
  const errores = [];
  pg.on("pageerror", (e) => errores.push(e.message));
  const tVideo = Date.now();
  /* Calentamiento: la primera carga compila; se recorta del video. */
  await pg.goto(url("fae")); await pg.waitForLoadState("networkidle");
  let n = 0;
  const foto = async (q) => (MODO === "video" ? null : pg.screenshot({ path: join(SALIDA, "cuadros", `${REC}-${ancho}-${String(n++).padStart(2, "0")}-${q}.png`) }));
  const enPantalla = (loc) => loc.evaluate((el) => { const r = el.getBoundingClientRect(); const x = r.left + r.width / 2, y = r.top + r.height / 2; return r.top >= 0 && r.bottom <= innerHeight && el.contains(document.elementFromPoint(x, y)); });
  const bajadas = [];
  const tocar = async (loc, que) => {
    await loc.waitFor({ state: "visible", timeout: 8000 });
    for (let i = 0; i < 4 && !(await enPantalla(loc)); i++) {
      bajadas.push(que);
      if (movil) { const cdp = await ctx.newCDPSession(pg); await cdp.send("Input.synthesizeScrollGesture", { x: Math.round(ancho / 2), y: Math.round(alto * 0.7), yDistance: -Math.round(alto * 0.4), speed: 900 }); }
      else { await pg.mouse.move(ancho / 2, alto * 0.7); await pg.mouse.wheel(0, alto * 0.4); }
      await pg.waitForTimeout(300);
    }
    if (!(await enPantalla(loc))) return false;
    await (movil ? loc.tap() : loc.click());
    await pg.waitForTimeout(500);
    return true;
  };
  const anchoDoc = () => pg.evaluate(() => document.documentElement.scrollWidth);
  const pasos = {};
  let t0;

  if (REC === "admin") {
    /* El administrador pasa de la FAE a Gobierno y vuelve, con el dedo. */
    await pg.evaluate(() => localStorage.removeItem("planck-facultad-vista"));
    await pg.goto(url("admin")); await pg.waitForSelector("[data-selector-facultad]");
    t0 = Date.now();
    await pg.waitForTimeout(1500); await foto("admin-fae");
    pasos.empiezaEnFae = await pg.locator("[data-hub-facultad]").count() === 0;
    pasos.aGobierno = await tocar(pg.locator("[data-ver-facultad=gri]"), "a-gobierno");
    await pg.waitForTimeout(1200); await foto("admin-gri");
    pasos.veGobierno = await pg.locator("[data-hub-facultad=gri]").count() === 1;
    pasos.aFae = await tocar(pg.locator("[data-ver-facultad=fae]"), "a-fae");
    await pg.waitForTimeout(1200); await foto("admin-fae-otra-vez");
    pasos.vuelveAFae = await pg.locator("[data-hub-facultad]").count() === 0;
    await pg.goto(url("gri")); await pg.waitForTimeout(1200);
    pasos.estudianteSinSelector = await pg.locator("[data-selector-facultad]").count() === 0;
  } else if (REC === "equipo-admin" || REC === "equipo-sin-cuenta") {
    /*
     * 10-dic (Mateo: «el botón, sin tocar la dirección»): se entra con
     * ?equipo=1&facultad=gri, como venía probando, y se cambia con el botón.
     * Antes: con cuenta el botón no podía con la dirección; sin cuenta no salía.
     */
    const estado = REC === "equipo-admin" ? "admin" : "nuevo";
    await pg.evaluate(() => { localStorage.removeItem("planck-facultad-vista"); sessionStorage.clear(); });
    await pg.goto(url(`${estado}&equipo=1&facultad=gri`)); await pg.waitForSelector("[data-hub-facultad=gri]");
    t0 = Date.now();
    await pg.waitForTimeout(1500); await foto("entra-en-gobierno");
    pasos.haySelector = await pg.locator("[data-selector-facultad]").count() === 1;
    if (pasos.haySelector) {
      pasos.aFae = await tocar(pg.locator("[data-ver-facultad=fae]"), "a-fae");
      await pg.waitForTimeout(1400); await foto("fae");
      pasos.veFae = await pg.locator("[data-hub-facultad]").count() === 0 && await pg.locator("[data-entrada-planck]").count() === 0;
      pasos.direccion = await pg.evaluate(() => location.search);
      pasos.aGobierno = await tocar(pg.locator("[data-ver-facultad=gri]"), "a-gobierno");
      await pg.waitForTimeout(1400); await foto("gobierno-otra-vez");
      pasos.veGobierno = await pg.locator("[data-hub-facultad=gri]").count() === 1;
      pasos.aFaeOtraVez = await tocar(pg.locator("[data-ver-facultad=fae]"), "a-fae-2");
      await pg.waitForTimeout(800);
      await pg.reload(); await pg.waitForTimeout(1800); await foto("recarga");
      pasos.recargaSigueEnFae = await pg.locator("[data-hub-facultad]").count() === 0 && await pg.locator("[data-entrada-planck]").count() === 0;
    } else {
      await pg.waitForTimeout(2500);
    }
  } else if (REC === "cuenta-gri") {
    t0 = Date.now();
    await pg.goto(url("gri", "#/macroeconomia")); await pg.waitForSelector("[data-hub-facultad]");
    await pg.waitForTimeout(1500); await foto("macro-por-enlace");
    pasos.macroLlevaAlHub = await pg.locator("[data-hub-facultad=gri]").count() === 1;
    await pg.goto(url("gri", "#/gestion-proyectos")); await pg.waitForSelector("[data-hub-facultad]");
    await pg.waitForTimeout(1200); await foto("gp-por-enlace");
    pasos.gpLlevaAlHub = await pg.locator("[data-hub-facultad=gri]").count() === 1;
    await pg.goto(url("fae")); await pg.waitForTimeout(1500); await foto("fae-ve-su-hub");
    pasos.faeVeSuHub = await pg.locator("[data-hub-facultad]").count() === 0 && await pg.locator("[data-entrada-planck]").count() === 0;
  } else {
    await pg.goto(url("nuevo")); await pg.waitForSelector("[data-entrada-planck]");
    t0 = Date.now();
    await pg.waitForTimeout(1600); await foto("portada");
    pasos.portadaAncho = await anchoDoc();
    const crear = pg.locator("[data-accion=crear]");
    pasos.crearBox = await crear.boundingBox();
    pasos.crear = await tocar(crear, "crear");
    await pg.waitForTimeout(500); await foto("ingreso");
    pasos.casilla = await tocar(pg.locator(".fae-ing-casilla"), "casilla");
    pasos.google = await tocar(pg.locator("[data-google-falso]"), "google");
    await pg.waitForTimeout(400); await foto("apodo");
    pasos.nombre = await tocar(pg.locator("#paso-nombre"), "nombre");
    await pg.keyboard.type("Kiko Prueba", { delay: 40 });
    pasos.apodo = await tocar(pg.locator("#paso-apodo"), "apodo");
    await pg.keyboard.type("kiko", { delay: 60 });
    pasos.continuar = await tocar(pg.getByRole("button", { name: "Continuar" }), "continuar");
    await pg.waitForSelector("[data-paso-facultad]"); await pg.waitForTimeout(600); await foto("facultad");
    pasos.botonApagadoAntes = await pg.locator(".pl-fac-boton").isDisabled();
    pasos.elegir = await tocar(pg.locator(`[data-facultad=${REC}]`), "opcion");
    await foto("facultad-elegida");
    pasos.entrar = await tocar(pg.getByRole("button", { name: "Entrar a mi facultad" }), "entrar");
    await pg.waitForSelector("[data-paso-mascota]"); await pg.waitForTimeout(700); await foto("mascota");
    pasos.elegirMascota = await tocar(pg.getByRole("button", { name: /^¡Este! Elegir/ }), "elegir-mascota");
    pasos.seguir = await tocar(pg.getByRole("button", { name: "Seguir" }), "seguir");
    await pg.keyboard.type("Bambú", { delay: 70 });
    pasos.crearMascota = await tocar(pg.getByRole("button", { name: /^Crear a / }), "crear-mascota");
    await pg.waitForTimeout(1600); await foto("hub");
    pasos.hub = REC === "gri" ? await pg.locator("[data-hub-facultad=gri]").count() === 1 : await pg.locator("[data-hub-facultad]").count() === 0 && await pg.locator("[data-entrada-planck]").count() === 0;
    pasos.hubAncho = await anchoDoc();
    pasos.facultadGuardada = await pg.evaluate(() => window.__perfil?.facultad);
    if (MODO !== "video") { await pg.screenshot({ path: join(SALIDA, "cuadros", `${REC}-${ancho}-${String(n++).padStart(2, "0")}-hub-entero.png`), fullPage: true }); }
  }
  informe.push({ recorrido: REC, tamano: `${ancho}x${alto}`, pasos, tuvoQueBajarPara: bajadas, errores, ms: Date.now() - t0 });
  await pg.waitForTimeout(600);
  await ctx.close();
  if (MODO === "video") {
    const v = readdirSync(tmp).find((f) => f.endsWith(".webm"));
    const recorte = Math.max(0, (t0 - tVideo) / 1000 - 0.3);
    execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-ss", recorte.toFixed(2), "-i", join(tmp, v), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-vf", "pad=ceil(iw/2)*2:ceil(ih/2)*2", join(SALIDA, `${REC}-${ancho}.mp4`)]);
    rmSync(tmp, { recursive: true });
  }
}
await nav.close(); await s.close();
writeFileSync(join(SALIDA, `${REC}-medidas-${MODO}.json`), JSON.stringify(informe, null, 2));
console.log(JSON.stringify(informe, null, 2));
