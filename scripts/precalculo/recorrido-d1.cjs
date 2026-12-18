// Recorrido de D1 de T8 (intervalos) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-d1.cjs 320 [alto]   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2], h = +(process.argv[3] || 700);
  const dir = `/tmp/d1/v${w}x${h}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: h } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-de-a01-intervalos'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/d1/${w}x${h}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/d1/${w}x${h}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (v, t = 1200) => { const c = p.locator('input.pc-campo').last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · predice y revela
  await s('p1');
  await boton('Dos: 4 °C y 10 °C', 2200); await s('p1-error');
  await p.waitForTimeout(1600); await s('p1-puntos');
  await p.waitForTimeout(2800); await s('p1-cierre');
  // P2 · simulador
  await sig(); await s('p2');
  await p.locator('[data-ext="b-hueco"]').click(); await p.waitForTimeout(300);
  await p.locator('[data-ext="b-lleno"]').click(); await p.waitForTimeout(300); await s('p2-lleno');
  const asa = p.locator('g.asa').first(); const bb = await asa.boundingBox();
  await p.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await p.mouse.down(); await p.mouse.move(bb.x + bb.width / 2 + 40, bb.y + bb.height / 2, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(300);
  await s('p2-movido');
  await p.locator('[data-ext="b-inf"]').click(); await p.waitForTimeout(1800); await s('p2-inf');
  await escribir('[6, ∞)'); await s('p2-error');
  await escribir('(6, ∞)', 2200); await s('p2-bien');
  // P3 · Teo
  await sig(); await s('p3');
  await boton('El 3: va con paréntesis', 900); await s('p3-error');
  await boton('El ∞: va con paréntesis', 2600); await s('p3-mueve');
  await p.waitForTimeout(3000); await s('p3-cierre');
  // P4 · tú solo + ficha
  await sig(); await s('p4');
  await escribir('(−3, 2]'); await s('p4-error');
  await escribir('[2, −3)'); await s('p4-reves');
  await escribir('[−3, 2)', 1600); await s('p4-bien');
  await boton('Ver la ficha: intervalo', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
