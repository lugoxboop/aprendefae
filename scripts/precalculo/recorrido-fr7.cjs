// Recorrido de R7 de T5 (sumar y restar con distinto denominador) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-fr7.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/fr7/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-fr-a07-distinto-denominador'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/fr7/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/fr7/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1400) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const fraccion = async (a, c, t = 1000) => { await p.getByLabel('Numerador', { exact: true }).last().fill(a); await p.getByLabel('Denominador', { exact: true }).last().fill(c); await p.getByRole('button', { name: 'Comprobar' }).last().click(); await p.waitForTimeout(t); };
  // P1 · los dos traductores
  await s('p1');
  await boton('2/12 del documento', 900); await s('p1-error');
  await p.waitForTimeout(1400); await s('p1-barras');
  await p.waitForTimeout(2600); await s('p1-porque');
  await p.waitForTimeout(1800); await s('p1-cierre');
  // P2 · ejemplo en pantalla partida
  await sig(); await s('p2');
  await paso(); await s('p2-comun');
  await paso(1600); await s('p2-falta');
  await boton('Se queda igual: sigue siendo 2', 900); await s('p2-q2-error');
  await boton('Se multiplica por (x + 2): 2(x + 2)', 2400); await s('p2-q2-bien');
  await paso(); await s('p2-completar');
  await paso(); await s('p2-raya');
  await paso(400); await s('p2-juntar-400ms'); await p.waitForTimeout(1000); await s('p2-juntar');
  await paso(1600); await s('p2-simplificar');
  await boton('Listo', 1300); await s('p2-fin');
  // P3 · falta el final
  await sig(); await s('p3');
  await paso(); await s('p3-comun');
  await paso(); await s('p3-completar');
  await boton('Listo', 1300); await s('p3-entrada');
  await fraccion('3', 'x(x+3)'); await s('p3-error-amplificar');
  await fraccion('5+2x', 'x(x+3)'); await s('p3-error-signo');
  await fraccion('5−2x', 'x(x+3)', 1200); await s('p3-bien');
  await p.waitForTimeout(2600); await s('p3-cierre');
  // P4 · tú solo
  await sig(); await s('p4');
  await fraccion('12', 'x^2+6x+5'); await s('p4-error-er5');
  await fraccion('2x+10', 'x(x+5)'); await s('p4-casi');
  await fraccion('2', 'x', 1600); await s('p4-bien');
  await boton('Ver la ficha: distinto denominador', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
