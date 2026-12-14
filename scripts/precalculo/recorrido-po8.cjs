// Recorrido de P8 de T3 (polinomio entre monomio) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-po8.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/po8/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-po-a08-polinomio-entre-monomio'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/po8/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/po8/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1200) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1 · la tarima de Teo
  await s('p1');
  await boton('x + 12', 900); await s('p1-error');
  await p.waitForTimeout(2700); await s('p1-debajo');
  await p.waitForTimeout(1900); await s('p1-cuadrados');
  await p.waitForTimeout(1900); await s('p1-tiras');
  await p.waitForTimeout(1900); await s('p1-prueba');
  await p.waitForTimeout(1500); await s('p1-cierre');
  // P2 · ejemplo completo
  await p.waitForTimeout(1200); await sig(); await s('p2');
  await paso(1400); await s('p2-paso2');
  await boton('Sofía: lo que se divide entre sí mismo se va y deja 0', 900); await s('p2-q2-error');
  await boton('Teo: algo distinto de 0 entre sí mismo da 1, como 5 ÷ 5', 900); await s('p2-q2-bien');
  await paso(1400); await s('p2-paso3');
  await paso(1400); await s('p2-prueba');
  await boton('Listo', 1200); await s('p2-fin');
  // P3 · falta un paso
  await sig(); await s('p3');
  await paso(1400); await s('p3-paso2');
  await paso(1200); await s('p3-hueco');
  await escribir('Tu respuesta', '5x^2-4x^2+6x'); await s('p3-error');
  await escribir('Tu respuesta', '5x^3-2x^2+3x'); await s('p3-error2');
  await escribir('Tu respuesta', '5x^2-2x+3', 2200); await s('p3-bien');
  await paso(1400); await s('p3-prueba');
  await boton('Listo', 900);
  // P4 · tú solo
  await sig(); await s('p4');
  await escribir('El cociente', '3x^3-2x'); await s('p4-error');
  await escribir('El cociente', '-3x^3-2x'); await s('p4-error2');
  await escribir('El cociente', '-3x^3+2x', 1300); await s('p4-bien');
  await boton('Ver la ficha: polinomio entre monomio', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
