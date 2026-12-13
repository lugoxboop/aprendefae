// Recorrido de P1 de T3 (multiplicación de monomios) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-po1.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/po1/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-po-a01-producto-monomios'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/po1/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/po1/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1000) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1 · el stand
  await s('p1');
  await boton('5x²', 900); await s('p1-error');
  await p.waitForTimeout(1500); await s('p1-tramos');
  await p.waitForTimeout(2200); await s('p1-cuadrados');
  await p.waitForTimeout(3000); await s('p1-fin');
  // P2 · 2x³ · 5x²
  await sig(); await s('p2');
  await boton('10x⁶', 900); await s('p2-error');
  await p.waitForTimeout(2200); await s('p2-desplegada');
  await p.waitForTimeout(1500); await s('p2-reordenada');
  await p.waitForTimeout(1500); await s('p2-contada');
  await p.waitForTimeout(2500); await s('p2-fin');
  // P3 · ejemplo completo
  await sig(); await s('p3');
  await paso(1400); await s('p3-paso2');
  await boton('Porque los coeficientes se suman primero', 900); await s('p3-q3-error');
  await boton('Porque en un producto el orden da igual', 900); await s('p3-q3-bien');
  await paso(1400); await s('p3-paso3');
  await boton('Listo', 1200); await s('p3-fin');
  // P4 · falta el último paso
  await sig(); await s('p4');
  await paso(1400); await s('p4-paso2');
  await paso(1200); await s('p4-hueco');
  await escribir('Tu respuesta', '-6x^8'); await s('p4-error');
  await escribir('Tu respuesta', '5x^6'); await s('p4-error2');
  await escribir('Tu respuesta', '-6x^6', 2200); await s('p4-bien');
  await boton('Listo', 900);
  // P5 · tú solo
  await sig(); await s('p5');
  await escribir('Un solo monomio', '14x^12'); await s('p5-error');
  await escribir('Un solo monomio', '-14x^7'); await s('p5-error2');
  await escribir('Un solo monomio', '14x^7', 1300); await s('p5-bien');
  await boton('Ver la ficha: multiplicación de monomios', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
