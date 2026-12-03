/*
 * Montaje común de la prueba del rediseño de la portada (Erwin, 3-dic-2026):
 * Supabase falso con sesión fingida y datos de muestra (perfil, progreso,
 * amigos), igual que scripts/portada/capturas-portada.mjs.
 *   VITE_SUPABASE_URL=http://fake.supabase.test VITE_SUPABASE_ANON_KEY=anon-falsa npx vite build --outDir /tmp/dist
 */
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
export const { chromium } = require("playwright");

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
export const USER = { id: "00000000-0000-0000-0000-000000000002", aud: "authenticated", role: "authenticated", email: "estudiante@s.test", app_metadata: {}, user_metadata: {}, created_at: "2026-10-01T00:00:00Z" };
const hoy = new Date().toISOString().slice(0, 10);
export const PERFIL = {
  user_id: USER.id, id: USER.id, nickname: "Mateo", full_name: "Mateo de prueba",
  points: 1085, cristales_balance: 75, streak: 4, last_activity_day: hoy,
  mascota_especie: "zorro", mascota_nombre: "Pancho",
};
function sesion() {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  return { access_token: `${b64({ alg: "HS256", typ: "JWT" })}.${b64({ sub: USER.id, exp, role: "authenticated", aud: "authenticated" })}.f`, token_type: "bearer", expires_in: 3600, expires_at: exp, refresh_token: "r", user: USER };
}
/* Respuestas extra por ruta REST (rpc/xxx o tabla): { "rpc/amigos_lista": [...] } */
export async function abrir(nav, base, ancho, alto, { ruta = "", conSesion = true, video = null, extra = {}, init = null } = {}) {
  const ctx = await nav.newContext({
    viewport: { width: ancho, height: alto }, deviceScaleFactor: video ? 1 : 2,
    ...(video ? { recordVideo: { dir: video, size: { width: ancho, height: alto } } } : {}),
  });
  const page = await ctx.newPage();
  await page.route("**/*", async (route) => {
    const req = route.request(); const u = req.url();
    if (u.includes("fake.supabase.test")) {
      if (u.includes("/auth/v1/user")) return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(USER) });
      for (const [k, v] of Object.entries(extra)) if (u.includes(`/rest/v1/${k}`)) {
        const obj = (req.headers().accept ?? "").includes("vnd.pgrst.object");
        return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(obj && Array.isArray(v) ? v[0] ?? null : v) });
      }
      if (u.includes("/rest/v1/rpc/es_docente")) return route.fulfill({ status: 200, contentType: "application/json", body: "false" });
      if (u.includes("/rest/v1/rpc/")) return route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
      if (u.includes("/rest/v1/profiles")) {
        const obj = (req.headers().accept ?? "").includes("vnd.pgrst.object");
        return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(obj ? PERFIL : [PERFIL]) });
      }
      return route.fulfill({ status: 200, contentType: "application/json", body: "[]" });
    }
    if (u.startsWith(base)) return route.continue();
    return route.abort();
  });
  if (conSesion) await page.addInitScript((s) => { try { localStorage.setItem("aprendefae-auth", s); } catch { /* */ } }, JSON.stringify(sesion()));
  if (init) await page.addInitScript(init);
  await page.emulateMedia({ reducedMotion: video ? "no-preference" : "reduce" });
  await page.goto(`${base}/${ruta}`);
  await page.waitForSelector(".fae-cuenta-boton", { timeout: 20000 }).catch(() => null);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
  return { ctx, page };
}
import { readFileSync } from "node:fs";
/* Un estudiante de muestra: T1 de Macro completo, T2 empezado, tres amigos. */
export const DATOS = {
  "rpc/actividades_hechas": JSON.parse(readFileSync(new URL("./hechas-muestra.json", import.meta.url))),
  "rpc/amigos_inicio": { total: 3, sugerencias: [], amigos: [
    { user_id: "a1", apodo: "laurita", mascota_especie: "gato", mascota_paleta: "natural", racha: 5 },
    { user_id: "a2", apodo: "valen", mascota_especie: "conejo", mascota_paleta: "natural", racha: 2 },
    { user_id: "a3", apodo: "sebas", mascota_especie: "perro", mascota_paleta: "natural", racha: 0 },
  ] },
};
export const ANCHOS = [[320, 640, "320"], [375, 812, "375"], [1280, 860, "escritorio"]];
