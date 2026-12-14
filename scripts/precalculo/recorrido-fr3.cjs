// Recorrido de R3 de T5 (multiplicar fracciones algebraicas) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-fr3.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/fr3/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-fr-a03-multiplicar'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/fr3/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/fr3/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1400) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const frac = async (n, d, t = 1000) => { await p.getByLabel('Numerador', { exact: true }).last().fill(n); await p.getByLabel('Denominador', { exact: true }).last().fill(d); await p.getByRole('button', { name: 'Comprobar' }).last().click(); await p.waitForTimeout(t); };
  // P1 · Teo multiplicó primero
  await s('p1');
  await boton('El x³ de arriba con el de abajo', 900); await s('p1-error');
  await p.waitForTimeout(2200); await s('p1-revela');
  await p.waitForTimeout(1800);
  // P2 · ejemplo en pantalla partida
  await sig(); await s('p2');
  await paso(); await s('p2-paso2');
  await paso(1800); await s('p2-paso3');
  await boton('Porque aparece en las dos fracciones del ejercicio', 900); await s('p2-q2-error');
  await boton('Porque multiplica a todo lo de arriba y lo de abajo', 2400); await s('p2-q2-bien');
  await paso(1600); await s('p2-paso4');
  await paso(240); await s('p2-sale-240ms'); await p.waitForTimeout(1400); await s('p2-paso5');
  await boton('Listo', 1300); await s('p2-fin');
  // P3 · te falta el final
  await sig(); await s('p3');
  await paso(1600); await s('p3-paso2');
  await boton('Listo', 1300); await s('p3-entrada');
  await frac('x-2', 'x+1'); await s('p3-error');
  await frac('(x-2)(x+3)', '(x-1)(x+3)'); await s('p3-casi');
  await frac('x−2', 'x−1', 1200); await s('p3-bien');
  await p.waitForTimeout(1500); await s('p3-cancela');
  await p.waitForTimeout(2600); await s('p3-cierre');
  // P4 · tú solo
  await sig(); await s('p4');
  await frac('x+4', '2x'); await s('p4-error');
  await frac('x-4', '2x', 1300); await s('p4-bien');
  await boton('Ver la ficha: multiplicar', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
