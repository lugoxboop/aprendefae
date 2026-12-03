/*
 * VIDEO DEL LOTE 2 DE LOS VEINTE PRINCIPIOS (3-dic): el menú de cuenta. Mismo armado que el lote 1 — regla de evidencia visual.
 * Graba en la página real (build con Supabase falso, como scripts/cajas/video-cajas.mjs)
 * a 320 y 375 px:
 *   · podio   — con sesión fingida, «Mi perfil» → ranking general: la premiación
 *               (3.º, 2.º, 1.º), y luego cambiar de pestaña (debe entrar corto).
 *   · entrar  — sin sesión, «Mi perfil» → «Entrar»: el velo y la ventana de inicio de sesión.
 * Saca además los cuadros a 20 por segundo para revisarlos uno por uno, y mide
 * a mitad de la animación dónde está cada mascota respecto de su pedestal.
 *
 *   VITE_SUPABASE_URL=http://fake.supabase.test VITE_SUPABASE_ANON_KEY=anon-falsa npx vite build --outDir /tmp/dist
 *   (cd /tmp/dist && python3 -m http.server 8099) &
 *   node scripts/movimiento/video-lote1.mjs http://localhost:8099 carpeta
 */
import { createRequire } from "node:module";
import { mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const URL_BASE = process.argv[2] ?? "http://localhost:8099";
const SALIDA = process.argv[3] ?? "video-lote2";
const ANCHOS = (process.env.ANCHOS ?? "320,375").split(",").map(Number);
const ESCENAS = (process.env.ESCENAS ?? "cuenta").split(",");
mkdirSync(SALIDA, { recursive: true });

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const USER = { id: "00000000-0000-0000-0000-000000000002", aud: "authenticated", role: "authenticated", email: "estudiante@s.test", app_metadata: {}, user_metadata: {}, created_at: "2026-10-01T00:00:00Z" };
const hoy = new Date().toISOString().slice(0, 10);
const PERFIL = {
  user_id: USER.id, id: USER.id, nickname: "Mateo", full_name: "Mateo de prueba",
  points: Number(process.env.PUNTOS ?? 988), cristales_balance: 400, streak: 6, last_activity_day: hoy,
  mascota_especie: "zorro", mascota_nombre: "Chispa", mascota_paleta: "natural", mascota_ojos: "natural",
  mascota_accesorios: ["gafas"], mascota_puestos: [],
};
const ESPECIES = ["gato", "perro", "panda", "conejo", "hamster", "huron", "zorro"];
const APODOS = ["Valentina", "Santiago22", "Mateo", "Camila", "Isabella_M", "Juan Pablo", "Luis", "Ana"];
const RANKING = APODOS.map((nickname, i) => ({
  posicion: i + 1, nickname, fp: 4280 - i * 377, es_tuyo: nickname === "Mateo",
  mascota_especie: ESPECIES[i % 7], mascota_nombre: null, mascota_paleta: "natural", mascota_ojos: "natural", mascota_puestos: [],
}));
function sesion() {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  return { access_token: `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: USER.id, exp, role: "authenticated", aud: "authenticated" })}.f`, token_type: "bearer", expires_in: 3600, expires_at: exp, refresh_token: "r", user: USER };
}

async function rutas(page) {
  await page.route("**/*", async (route) => {
    const req = route.request();
    const u = req.url();
    if (u.includes("fake.supabase.test")) {
      if (u.includes("/auth/v1/user")) return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(USER) });
      if (u.includes("/rest/v1/rpc/es_docente")) return route.fulfill({ status: 200, contentType: "application/json", body: "false" });
      if (u.includes("/rest/v1/rpc/ranking_fp")) {
        await new Promise((r) => setTimeout(r, 250));
        return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(RANKING) });
      }
      if (u.includes("/rest/v1/rpc/")) return route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
      if (u.includes("/rest/v1/profiles")) {
        const obj = (req.headers().accept ?? "").includes("vnd.pgrst.object");
        return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(obj ? PERFIL : [PERFIL]) });
      }
      return route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
    }
    if (u.includes("fonts.googleapis.com")) return route.fulfill({ status: 200, contentType: "text/css", body: "" });
    if (u.startsWith(URL_BASE)) return route.continue();
    return route.abort();
  });
}

/* A mitad de la premiación: cuánto se separa cada mascota de su pedestal y si se sale de la pantalla. */
async function muestreo(page, ms) {
  const out = [];
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    out.push(await page.evaluate(() => [...document.querySelectorAll("[data-mv-puesto]")].map((p) => {
      const d = p.querySelector("[data-mv-cae]")?.getBoundingClientRect();
      const s = p.querySelector("[data-mv-pedestal]")?.getBoundingClientRect();
      return d && s ? { puesto: p.dataset.podioPuesto, hueco: Math.round(s.top - d.bottom), fuera: d.left < 0 || d.right > innerWidth } : null;
    })));
    await page.waitForTimeout(40);
  }
  return out;
}

const nav = await chromium.launch();
for (const escena of ESCENAS) for (const ancho of ANCHOS) {
  const alto = ancho === 320 ? 640 : 812;
  const dir = join(SALIDA, `tmp-${escena}-${ancho}`);
  rmSync(dir, { recursive: true, force: true });
  const ctx = await nav.newContext({ viewport: { width: ancho, height: alto }, deviceScaleFactor: 2, recordVideo: { dir, size: { width: ancho, height: alto } } });
  const page = await ctx.newPage();
  await rutas(page);
  const medidas = { escena, ancho };
  if (escena === "cuenta") {
    /* El menú de cuenta, que se abre a cada rato: abrir, mirar, cerrar, dos veces. */
    await page.addInitScript((s) => { try { localStorage.setItem("aprendefae-auth", s); } catch { /* */ } }, JSON.stringify(sesion()));
    await page.goto(`${URL_BASE}/#/inicio`);
    const boton = page.locator('button[aria-label^="Tu cuenta:"]');
    if (!(await boton.waitFor({ timeout: 15000 }).then(() => true).catch(() => false))) { await page.reload(); await boton.waitFor({ timeout: 20000 }); }
    await page.waitForTimeout(1200);
    medidas.vueltas = [];
    for (let v = 0; v < 2; v++) {
      await boton.click();
      await page.waitForSelector(".fae-panel-cuenta");
      /* El borde izquierdo del panel cuadro a cuadro: cuándo deja de moverse. */
      medidas.vueltas.push(await page.evaluate(async () => {
        const p = document.querySelector(".fae-panel-cuenta");
        const t0 = performance.now(); const xs = []; let quieto = null;
        for (let i = 0; i < 30; i++) {
          const x = Math.round(p.getBoundingClientRect().left);
          if (xs.length && x === xs[xs.length - 1]) { if (quieto === null) quieto = Math.round(performance.now() - t0); } else quieto = null;
          xs.push(x);
          await new Promise((r) => requestAnimationFrame(r));
        }
        return { quietoEnMs: quieto, xs: xs.slice(0, 20).join(","), fueraDePantalla: p.getBoundingClientRect().right > innerWidth + 1 };
      }));
      await page.waitForTimeout(700);
      /* Las cifras del panel: ninguna se parte (a 320, «988» salía «98 / 8»). */
      if (v === 0) {
        medidas.cifras = await page.evaluate(() => [...document.querySelectorAll(".fae-panel-cuenta [data-entra] > span:first-child")].slice(0, 3).map((c) => {
          const n = c.lastElementChild; const r = n.getBoundingClientRect();
          return { texto: n.textContent, renglones: Math.round(r.height / parseFloat(getComputedStyle(n).lineHeight)), sale: r.right > c.parentElement.getBoundingClientRect().right + 0.5 };
        }));
        await page.screenshot({ path: join(SALIDA, `cuenta-${ancho}-${process.env.PUNTOS ?? 988}.png`) });
      }
      await page.locator('button[aria-label="Cerrar el panel de la cuenta"]').click();
      await page.waitForTimeout(800);
    }
  } else if (escena === "podio") {
    await page.addInitScript((s) => { try { localStorage.setItem("aprendefae-auth", s); } catch { /* */ } }, JSON.stringify(sesion()));
    await page.goto(`${URL_BASE}/#/perfil`);
    const podio = await page.waitForSelector("[data-podio]", { timeout: 20000 }).catch(() => null);
    if (!podio) { await page.reload(); await page.waitForSelector("[data-podio]", { timeout: 20000 }); }
    /* Llevar el podio a la vista y repetir la premiación ahí (la primera pasó fuera de pantalla). */
    await page.evaluate(() => document.querySelector("[data-ranking]").scrollIntoView({ block: "start" }));
    await page.waitForTimeout(700);
    medidas.premiacionPrimera = await page.evaluate(() => Boolean(document.querySelector("[data-mv-podio]")));
    await page.evaluate(() => {
      const p = document.querySelector("[data-mv-podio]");
      if (!p) return;
      p.removeAttribute("data-mv-podio");
      void p.offsetWidth;
      p.setAttribute("data-mv-podio", "");
    });
    medidas.muestras = await muestreo(page, 1300);
    await page.waitForTimeout(900);
    /* Frecuencia de uso: otra pestaña ya no repite la premiación. */
    const pestanas = page.locator('[aria-label="Periodo del ranking"] button');
    if (await pestanas.count() > 1) { await pestanas.nth(0).click(); await page.waitForTimeout(400); await page.waitForSelector("[data-podio]"); }
    medidas.premiacionAlCambiar = await page.evaluate(() => Boolean(document.querySelector("[data-mv-podio]")));
    await page.waitForTimeout(1200);
  } else {
    /* Sin sesión, «Mi perfil» pide entrar: su botón abre la ventana. */
    await page.goto(`${URL_BASE}/#/perfil`);
    await page.waitForTimeout(2000);
    await page.locator('p:has-text("Entra para ver tu perfil") + button').click();
    await page.waitForSelector("[data-mv-ventana]", { timeout: 8000 });
    medidas.muestras = await page.evaluate(async () => {
      const v = document.querySelector("[data-mv-ventana]");
      const out = [];
      for (let i = 0; i < 12; i++) {
        const r = v.getBoundingClientRect();
        out.push({ t: i * 33, op: getComputedStyle(v).opacity.slice(0, 4), ancho: Math.round(r.width) });
        await new Promise((res) => setTimeout(res, 33));
      }
      return out;
    });
    await page.waitForTimeout(1500);
  }
  medidas.barraHorizontal = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  console.log(JSON.stringify(medidas));
  await ctx.close();
  const webm = readdirSync(dir).find((f) => f.endsWith(".webm"));
  const mp4 = join(SALIDA, `${escena}-${ancho}.mp4`);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", join(dir, webm), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24", "-movflags", "+faststart", mp4]);
  const cuadros = join(SALIDA, `cuadros-${escena}-${ancho}`);
  rmSync(cuadros, { recursive: true, force: true });
  mkdirSync(cuadros, { recursive: true });
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", mp4, "-vf", "fps=20", join(cuadros, "c%04d.png")]);
  rmSync(dir, { recursive: true, force: true });
}
await nav.close();
