// Recorrido de R9 de T5 (fracciones complejas) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-fr9.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/fr9/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-fr-a09-fraccion-compleja'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/fr9/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/fr9/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const fraccion = async (a, c, t = 1000) => { await p.getByLabel('Numerador', { exact: true }).last().fill(a); await p.getByLabel('Denominador', { exact: true }).last().fill(c); await p.getByRole('button', { name: 'Comprobar' }).last().click(); await p.waitForTimeout(t); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1100) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const listo = async (t = 1100) => { await p.getByRole('button', { name: 'Listo', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · la raya gruesa
  await s('p1');
  await boton('3/8', 900); await s('p1-error');
  await p.waitForTimeout(1400); await s('p1-division');
  await p.waitForTimeout(1800); await s('p1-volteo');
  await p.waitForTimeout(2200); await s('p1-porque');
  // P2 · método 1
  await sig(); await s('p2');
  for (let i = 0; i < 4; i++) { await paso(); await s(`p2-paso${i + 2}`); }
  await boton(/porque está en otra fracción/, 900); await s('p2-q2-error');
  await boton(/del numerador de la segunda/, 2800); await s('p2-q2-bien');
  await paso(); await s('p2-paso6');
  await paso(); await s('p2-paso7');
  await listo(); await s('p2-cierre');
  // P3 · método 2
  await sig(); await s('p3');
  await paso(); await s('p3-paso2');
  await boton(/por un positivo/, 900); await s('p3-q3-error');
  await boton(/por 1 nada cambia/, 2800); await s('p3-q3-bien');
  await paso(); await s('p3-paso3'); await paso(); await s('p3-paso4');
  await listo(1600); await s('p3-cierre');
  // P4 · elige el método
  await sig(); await s('p4');
  await boton(/Método 2/, 900); await s('p4-m2');
  await paso(); await s('p4-m2-paso2');
  await listo(1000); await s('p4-entrada');
  await fraccion('x-2', '2x'); await s('p4-error');
  await fraccion('x^2-4', '2x(x-2)'); await s('p4-casi');
  await fraccion('x+2', '2x', 1800); await s('p4-bien');
  // P5 · tú solo
  await sig(); await s('p5');
  await fraccion('-2', 'x-9'); await s('p5-error');
  await fraccion('1', 'x+3', 1600); await s('p5-bien');
  await boton('Ver la ficha: fracción compleja', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
