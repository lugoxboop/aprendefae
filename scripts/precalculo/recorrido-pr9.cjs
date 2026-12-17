// Recorrido de P9 de T7 (aumentos y descuentos) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-pr9.cjs 320 [alto]   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2], h = +(process.argv[3] || 700);
  const dir = `/tmp/pr9/v${w}x${h}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: h } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-pr-a09-aumentos-descuentos'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); const f = `/tmp/pr9/${w}x${h}-${String(k++).padStart(2,'0')}-${n}`; await p.screenshot({ path: `${f}.png`, fullPage: true }); await p.screenshot({ path: `${f}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · predice y revela
  await s('p1');
  await boton('100 dólares', 2200); await s('p1-error');
  await p.waitForTimeout(2600); await s('p1-tramo2');
  await p.waitForTimeout(4200); await s('p1-cierre');
  // P2 · simulador
  await sig(); await s('p2');
  await boton('Subir Cambio 1, en %', 1000); await s('p2-a');
  await boton('Bajar Cambio 2, en %', 500); await boton('Bajar Cambio 2, en %', 500); await boton('Bajar Cambio 2, en %', 1200); await s('p2-20-20');
  await escribir('Tu respuesta', '360'); await s('p2-error');
  await escribir('Tu respuesta', '363', 2600); await s('p2-bien');
  // P3 · Teo
  await sig(); await s('p3');
  await boton('0,15: el descuento que se quita', 900); await s('p3-error');
  await boton('0,85: lo que queda al quitar el 15\u00a0%', 2800); await s('p3-bien');
  await p.waitForTimeout(3000); await s('p3-cierre');
  // P4 · tú solo + ficha
  await sig(); await s('p4');
  await escribir('Tu respuesta', '52'); await s('p4-error');
  await escribir('Tu respuesta', '54', 3200); await s('p4-bien');
  await boton('Ver la ficha: aumentos y descuentos', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
