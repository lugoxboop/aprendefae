// Recorrido de P10 de T3 (algoritmo de la división) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-po10.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/po10/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-po-a10-algoritmo-division'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/po10/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/po10/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 2500) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1 · ¿salió mal?
  await s('p1');
  await boton('x² + 7x + 9', 900); await s('p1-error');
  await p.waitForTimeout(2500); await s('p1-pasos');
  for (let i = 1; i <= 3; i++) { await paso(); await s(`p1-paso${i + 1}`); }
  const listo = p.getByRole('button', { name: 'Listo', exact: true });
  if (await listo.count()) { await listo.first().click(); await p.waitForTimeout(1200); }
  await s('p1-fin');
  // P2 · la división de Sofía
  await sig(); await s('p2');
  await boton('Sofía: si la igualdad cuadra, la división terminó', 900); await s('p2-error');
  await boton('Teo: el residuo tiene grado 2, igual que x² + 1', 900); await s('p2-bien'); await p.waitForTimeout(2600); await p.waitForTimeout(2200); await s('p2-galera');
  await p.waitForTimeout(6500); await s('p2-fin');
  // P3 · te toca
  await sig(); await s('p3');
  await escribir('Divisor · cociente', '3x^2-4'); await s('p3-error');
  await escribir('Divisor · cociente', '3x^2+4x-4', 2000); await s('p3-suma');
  await p.waitForTimeout(2500); await s('p3-q4');
  await escribir('El dividendo', 'x^3-x^2+4x-4'); await s('p3-q4-error');
  await escribir('El dividendo', 'x^3-x^2+4x+1', 2200); await s('p3-bien');
  await boton('Ver la ficha: algoritmo de la división', 900); await s('p3-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p3-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
