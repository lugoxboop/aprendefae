// Recorrido de D2 de T8 (unión e intersección) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-d2.cjs 320 [alto]   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2], h = +(process.argv[3] || 700);
  const dir = `/tmp/d2/v${w}x${h}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: h } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-de-a02-union-interseccion'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/d2/${w}x${h}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/d2/${w}x${h}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (v, t = 1200) => { const c = p.locator('input.pc-campo').last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  const rango = async (v) => { await p.locator('.de2-desliza input').fill(String(v)); await p.waitForTimeout(400); };
  // P1 · predice y revela
  await s('p1');
  await boton('[10, 12]', 2200); await s('p1-error');
  await p.waitForTimeout(1600); await s('p1-guias');
  await p.waitForTimeout(1600); await s('p1-cae');
  await p.waitForTimeout(3000); await s('p1-cierre');
  // P2 · simulador
  await sig(); await s('p2');
  await rango(2); await s('p2-inter-vacia');
  await boton(/Unión/, 500); await s('p2-union-dos');
  await rango(-2); await s('p2-union-una');
  await p.waitForTimeout(1500); await s('p2-listo');
  // P3 · Teo
  await sig(); await s('p3');
  await boton('5 °C', 900); await s('p3-error');
  await boton('10 °C', 2800); await s('p3-alarma');
  await p.waitForTimeout(1200); await s('p3-cae');
  await p.waitForTimeout(3000); await s('p3-cierre');
  // P4 · tú solo + ficha
  await sig(); await s('p4');
  await escribir('[−5, 7)'); await s('p4-union');
  await escribir('[3, 3]'); await s('p4-tres');
  await p.locator('input.pc-campo').last().fill('');
  await boton('Conjunto vacío', 200);
  await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(1600); await s('p4-bien');
  await boton('Ver la ficha: unión e intersección', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
