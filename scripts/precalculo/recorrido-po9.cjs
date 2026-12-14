// Recorrido de P9 de T3 (división larga) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-po9.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/po9/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-po-a09-division-larga'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/po9/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/po9/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 4200) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1 · como 1 573 ÷ 12
  await s('p1');
  await boton('x² + 5x + 7', 900); await s('p1-error');
  await p.waitForTimeout(2500); await s('p1-galera');
  for (let i = 1; i <= 5; i++) { await paso(); await s(`p1-paso${i + 1}`); }
  await paso(); await s('p1-paso7-pregunta');
  await boton('Restar otra vez dejaría un residuo negativo', 900); await s('p1-q2-error');
  await boton('1 ÷ x da 1/x, que no es un término de polinomio', 900); await s('p1-q2-bien');
  await paso(2500); await s('p1-fin');
  await boton('Listo', 1200);
  // P2 · falta un paso
  await sig(); await s('p2');
  await boton('Sin el 0x², el x³ no se podría dividir entre x', 900); await s('p2-q3-error');
  await boton('Para que el −2x² de x²(x − 2) caiga en su columna', 900); await s('p2-q3-bien');
  await paso(1500); await s('p2-cero');
  await paso(); await s('p2-multiplica');
  await paso(1200); await s('p2-hueco');
  await escribir('Tu respuesta', '-x^3-2x^2'); await s('p2-error');
  await escribir('Tu respuesta', '-x^3+2x^2', 5500); await s('p2-bien');
  for (let i = 0; i < 3; i++) { await paso(); await s(`p2-paso${i + 5}`); }
  await paso(); await s('p2-fin');
  await boton('Listo', 900);
  // P3 · tú solo
  await sig(); await s('p3');
  await escribir('El cociente', '2x^2+7x+14'); await s('p3-error');
  await escribir('El cociente', '2x^2-x+2', 1300); await s('p3-coc');
  await escribir('El residuo', '11'); await s('p3-res-error');
  await escribir('El residuo', '3', 2200); await s('p3-bien');
  await boton('Ver la ficha: división larga', 900); await s('p3-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p3-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
