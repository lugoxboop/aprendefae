/*
 * Sonda de la pastilla flotante (3-dic-2026): ¿qué tapa el control de la
 * cuenta («0 FP» con sesión, «Entrar» sin ella) cuando se baja en el celular?
 * Recorre portada, salas y amigos a 320 y 375, con y sin sesión, y por cada
 * altura de scroll mide qué texto queda debajo del control.
 *
 *   PGHOST=/var/tmp PGPORT=5444 PGUSER=postgres node scripts/entreno/sonda-pastilla.mjs http://localhost:8100 <carpeta>
 */
import { mkdirSync } from "node:fs";
import { chromium, abrir, U } from "./puente.mjs";
const OUT = process.argv[3] ?? "capturas-pastilla"; mkdirSync(OUT, { recursive: true });
const res = [];
const nav = await chromium.launch();
const linea = (t) => t.sin ? "sin control" : t.apartada ? "apartada (no tapa)" : `caja ${t.caja} tapa ${t.tapa.length ? t.tapa.map((x) => `«${x}»`).join(" ") : "nada"}`;

/* Texto visible cuyo rectángulo se cruza con el del control (sin contar el propio control). */
const tapado = (page) => page.evaluate(() => {
  const ctl = document.querySelector(".fae-cuenta-boton, [data-fae-entrar], .fae-gsi-icono")?.closest("div[style*='fixed']") ?? document.querySelector(".fae-cuenta-boton");
  if (!ctl) return { sin: true };
  const c = ctl.getBoundingClientRect();
  if (getComputedStyle(ctl).opacity === "0" || c.bottom <= 0) return { apartada: true };
  const fuera = [];
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const t = n.textContent.trim(); if (t.length < 2 || ctl.contains(n)) continue;
    const el = n.parentElement; const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.opacity === "0") continue;
    const r = document.createRange(); r.selectNodeContents(n);
    for (const b of r.getClientRects()) {
      if (b.right > c.left && b.left < c.right && b.bottom > c.top && b.top < c.bottom) { fuera.push(t.slice(0, 40)); break; }
    }
  }
  return { caja: [c.left, c.top, c.width, c.height].map(Math.round), tapa: fuera };
});

for (const [w, h] of [[375, 740], [320, 640]]) {
  for (const conSesion of [true, false]) {
    for (const hash of ["#/", "#/salas", "#/amigos"]) {
      if (!conSesion && hash !== "#/") continue;
      let ctx, page;
      if (conSesion) ({ ctx, page } = await abrir(nav, w, h, hash));
      else {
        ctx = await nav.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
        page = await ctx.newPage();
        await page.route("**/*", (r) => { const u = r.request().url(); if (u.includes("fake.supabase.test")) return r.fulfill({ status: 200, contentType: "application/json", body: "[]" }); if (u.startsWith(U)) return r.continue(); return r.abort(); });
        await page.goto(`${U}/${hash}`); await page.waitForTimeout(2200);
      }
      const et = `${w}-${conSesion ? "sesion" : "sin"}-${hash.replace(/[#/]/g, "") || "portada"}`;
      for (const y of [0, 120, 260, 420, 640]) {
        await page.evaluate((y) => scrollTo(0, y), y); await page.waitForTimeout(350);
        const t = await tapado(page);
        res.push(`${et} y=${y}: ${linea(t)}`);
        await page.screenshot({ path: `${OUT}/${et}-y${y}.png` });
      }
      /* Al subir un poco, la cuenta tiene que volver a estar a la mano. */
      await page.mouse.wheel(0, -160); await page.waitForTimeout(600);
      const arriba = await tapado(page);
      res.push(`${et} al subir: ${arriba.apartada ? "✗ sigue apartada" : "✓ vuelve"}`);
      await page.screenshot({ path: `${OUT}/${et}-subiendo.png` });
      await ctx.close();
    }
  }
}
await nav.close();
console.log(res.join("\n"));
