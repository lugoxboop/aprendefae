// Recorrido de P3 de T3 (polinomio por polinomio) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-po3.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/po3/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-po-a03-polinomio-por-polinomio'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/po3/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/po3/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1000) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1 · la pista
  await s('p1');
  await boton('x² + 15', 900); await s('p1-error');
  await p.waitForTimeout(2700); await s('p1-productos');
  await p.waitForTimeout(3200); await s('p1-tiras3');
  await p.waitForTimeout(3200); await s('p1-cuadritos');
  await p.waitForTimeout(3500); await s('p1-fin');
  // P2 · la tabla
  await sig(); await s('p2');
  await boton('Multiplicar x por x', 400); await boton('Multiplicar x por 3', 400); await s('p2-dos');
  await boton('Multiplicar −2 por x', 400); await boton('Multiplicar −2 por 3', 900); await s('p2-llena');
  await boton('Juntar semejantes', 1200); await s('p2-junta');
  await boton('Bajar número del primer factor', 300); await boton('Bajar número del primer factor', 300); await boton('Bajar número del primer factor', 300); await boton('Subir número del segundo factor', 300); await boton('Subir número del segundo factor', 300); await boton('Subir número del segundo factor', 300); await boton('Subir número del segundo factor', 300); await s('p2-cambio');
  for (const id of ['Multiplicar x por x','Multiplicar x por −1','Multiplicar 3 por x','Multiplicar 3 por −1']) await boton(id, 350);
  await p.waitForTimeout(500); await boton('Juntar semejantes', 2500); await s('p2-pregunta');
  await boton('8x', 900); await s('p2-error');
  await boton('4x', 1200); await s('p2-bien');
  // P3 · ejemplo
  await sig(); await s('p3');
  await paso(1400); await s('p3-paso2');
  await paso(1400); await s('p3-paso3');
  await boton('Porque cualquier par de términos se puede sumar en uno', 900); await s('p3-q3-error');
  await boton('Porque tienen la misma letra con el mismo exponente', 900); await s('p3-q3-bien');
  await paso(1500); await s('p3-paso4');
  await boton('Listo', 1200); await s('p3-fin');
  // P4 · falta el último paso
  await sig(); await s('p4');
  await paso(1400); await paso(1400); await s('p4-paso3');
  await paso(1200); await s('p4-hueco');
  await escribir('Tu respuesta', 'x^3+15'); await s('p4-error');
  await escribir('Tu respuesta', 'x^3+2x^2-5x-3x^2-6x+15'); await s('p4-sinjuntar');
  await escribir('Tu respuesta', 'x^3-x^2-11x+15', 2200); await s('p4-bien');
  await boton('Listo', 900).catch(() => {});
  // P5 · tú solo
  await sig(); await s('p5');
  await escribir('Sin paréntesis', '6x^2-10'); await s('p5-error');
  await escribir('Sin paréntesis', '6x^2+19x-10'); await s('p5-error2');
  await escribir('Sin paréntesis', '6x^2+11x-10', 1300); await s('p5-bien');
  await boton('Ver la ficha: polinomio por polinomio', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
