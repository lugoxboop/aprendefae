// Recorrido de R8 de T5 (errores de reparto) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-fr8.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/fr8/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-fr-a08-errores-reparto'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/fr8/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/fr8/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const fraccion = async (a, c, t = 1000) => { await p.getByLabel('Numerador', { exact: true }).last().fill(a); await p.getByLabel('Denominador', { exact: true }).last().fill(c); await p.getByRole('button', { name: 'Comprobar' }).last().click(); await p.waitForTimeout(t); };
  // P1 · el atajo de Teo
  await s('p1');
  await boton('1/9', 900); await s('p1-error');
  await p.waitForTimeout(1400); await s('p1-barras');
  await p.waitForTimeout(2600); await s('p1-porque');
  await p.waitForTimeout(1800); await s('p1-cierre');
  // P2 · simulador
  await sig(); await s('p2');
  await boton('Subir x', 500); await s('p2-una');
  await boton('Subir y', 500); await boton('Subir y', 500); await s('p2-dos');
  for (let i = 0; i < 6; i++) await boton('Bajar y', 120);
  await boton('Bajar x', 120); await boton('Bajar x', 500); await s('p2-x1-y1');
  await p.waitForTimeout(800); await s('p2-pregunta');
  await boton(/es más que 1\/x, y la suma/, 900); await s('p2-q2-error');
  await boton(/es menos que 1\/x, y la suma/, 1600); await s('p2-q2-bien');
  await p.waitForTimeout(1400); await s('p2-cierre');
  // P3 · dos repartos
  await sig(); await s('p3');
  await boton('Solo la de Teo', 900); await s('p3-error');
  await p.waitForTimeout(1400); await s('p3-casos');
  await p.waitForTimeout(2600); await s('p3-regla');
  await p.waitForTimeout(1600); await s('p3-cierre');
  // P4 · tú solo
  await sig(); await s('p4');
  await fraccion('1', 'x+5'); await s('p4-error-atajo');
  await fraccion('2', '5x'); await s('p4-error-arriba');
  await fraccion('x+5', '5x', 1600); await s('p4-bien');
  await boton('Ver la ficha: errores de reparto', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
