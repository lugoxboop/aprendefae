import { createServer } from "vite";
import { resolve } from "node:path";
import { createRequire } from "node:module";
/* SONDA: altura del selector de facultad en cada inicio (debe ser la misma en FAE y Gobierno). node scripts/entrada/capturas/medir-selector.mjs */
const AQUI = import.meta.dirname, RAIZ = resolve(AQUI, "../../..");
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE ?? "playwright");
const s = await createServer({ root: RAIZ, logLevel: "error", server: { port: 0, host: "127.0.0.1" }, plugins: [{ name: "b", enforce: "pre", resolveId(id) {
  if (id.endsWith("useAccesoDocente.js")) return resolve(RAIZ, "scripts/ingreso/capturas/acceso-falso.js");
  if (id.endsWith("lib/supabase.js")) return resolve(AQUI, "supabase-falso.js");
  if (id.endsWith("GoogleSignInButton.jsx")) return resolve(AQUI, "google-falso.jsx"); } }] });
await s.listen(); const p = s.httpServer.address().port;
const nav = await chromium.launch();
for (const w of [320, 375, 1280]) for (const [est, f] of [["admin", "fae"], ["admin", "gri"], ["nuevo", "fae"], ["nuevo", "gri"], ["nuevo", ""]]) {
  const pg = await nav.newPage({ viewport: { width: w, height: 700 } });
  await pg.goto(`http://127.0.0.1:${p}/scripts/entrada/capturas/index.html?estado=${est}&equipo=1${f ? "&facultad=" + f : ""}`);
  await pg.waitForTimeout(2500);
  const r = await pg.evaluate(() => { const b = document.querySelector("[data-selector-facultad]")?.getBoundingClientRect(); const fp = [...document.querySelectorAll("button,a,div")].find((e) => /FP$|^Entrar$/.test(e.textContent.trim()) && getComputedStyle(e).position === "fixed"); const c = fp?.getBoundingClientRect(); return { top: b && Math.round(b.top), alto: b && Math.round(b.height), fpAbajo: c && Math.round(c.bottom) }; });
  console.log(w, est, f || "-", JSON.stringify(r)); await pg.close();
}
await nav.close(); await s.close();
