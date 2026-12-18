// Recorrido de P12 de T7 (conversión de unidades) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-pr12.cjs 320 [alto]   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2], h = +(process.argv[3] || 700);
  const dir = `/tmp/pr12/v${w}x${h}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: h } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-pr-a12-conversion-unidades'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); const f = `/tmp/pr12/${w}x${h}-${String(k++).padStart(2,'0')}-${n}`; await p.screenshot({ path: `${f}.png`, fullPage: true }); await p.screenshot({ path: `${f}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (n, t = 1300) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); if (n) await s(n); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · ejemplo completo: pesos a dólares
  await s('p1');
  await boton('Más de 900 dólares', 900); await s('p1-sentido-error');
  await boton('Menos de 900 dólares', 2400); await s('p1-unos');
  await boton('Por 4 mil pesos / 1 dólar', 900); await s('p1-factor-error');
  await boton('Por 1 dólar / 4 mil pesos', 2400); await s('p1-factor-bien');
  await paso('p1-multiplica'); await paso('p1-tacha'); await paso('p1-queda'); await paso('p1-divide');
  await boton('Listo', 2600); await s('p1-cierre');
  // P2 · te falta un paso: km a m
  await sig(); await s('p2');
  await boton('Porque 1 000 m y 1 km son la misma distancia: el factor vale 1', 2400); await s('p2-porque');
  await paso('p2-multiplica'); await paso('p2-tacha'); await paso('p2-hueco');
  await escribir('Tu respuesta', '240'); await s('p2-error');
  await escribir('Tu respuesta', '2400', 2400); await s('p2-bien');
  await paso('p2-resultado'); await boton('Listo', 2600); await s('p2-cierre');
  // P3 · te faltan dos: km/h a m/s
  await sig(); await s('p3');
  await paso('p3-km', 1800);
  await boton('Por 3 600 s / 1 h', 900); await s('p3-factor-error');
  await boton('Por 1 h / 3 600 s', 2400); await s('p3-factor-bien');
  await paso('p3-horas'); await paso('p3-hueco');
  await escribir('Tu respuesta', '54000'); await s('p3-error');
  await escribir('Tu respuesta', '15', 2400); await s('p3-bien');
  await paso('p3-resultado'); await boton('Listo', 2600); await s('p3-cierre');
  // P4 · tú solo + ficha
  await sig(); await s('p4');
  await escribir('Tu respuesta', '21,25'); await s('p4-error');
  await escribir('Tu respuesta', '340', 2400); await s('p4-bien');
  await boton('Ver la ficha: factor unitario', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
