// Recorrido de Q10 de T6 (discriminante) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-ec10.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/ec10/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ec-a10-discriminante'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/ec10/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/ec10/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const paso = async (t = 1300) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · ¿siempre dos?
  await s('p1');
  await boton('Dos soluciones reales', 1800); await s('p1-error');
  await p.waitForTimeout(2300); await s('p1-gato');
  await p.waitForTimeout(2300); await s('p1-curva');
  await p.waitForTimeout(3400); await s('p1-cierre');
  // P2 · simulador
  await sig(); await s('p2');
  for (let i = 0; i < 8; i++) await boton('Subir el coeficiente b', 250);
  await p.waitForTimeout(600); await s('p2-pista');
  await p.getByLabel('el coeficiente c', { exact: true }).fill('-3'); await p.waitForTimeout(500); await s('p2-dos');
  await p.getByLabel('el coeficiente b', { exact: true }).fill('2'); await p.getByLabel('el coeficiente c', { exact: true }).fill('1'); await p.waitForTimeout(500); await s('p2-una');
  await p.waitForTimeout(900); await s('p2-pregunta');
  await boton('√0 no existe en los reales', 900); await s('p2-q2-error');
  await boton('Sumar 0 o restar 0 da lo mismo', 1200); await s('p2-q2-bien');
  await boton('Bajar el coeficiente a', 400); await boton('Bajar el coeficiente a', 400); await s('p2-a-negativa');
  // P3 · ejemplo completo
  await sig(); await s('p3');
  await paso(); await paso(1500); await s('p3-pregunta');
  await boton('Negativo, porque c = −7', 900); await s('p3-q3-error');
  await boton('Positivo: b² y −4ac son positivos', 2700); await s('p3-q3-bien');
  await paso(); await s('p3-49'); await paso(); await s('p3-fin');
  await boton('Listo', 700);
  // P4 · falta un paso
  await sig(); await s('p4');
  await escribir('Tu respuesta', '288'); await s('p4-error');
  await escribir('Tu respuesta', '0', 1800); await s('p4-bien');
  await p.waitForTimeout(2600); await s('p4-cierre');
  // P5 · tú solo
  await sig(); await s('p5');
  await escribir('Cuántas soluciones', '2'); await s('p5-error');
  await escribir('Cuántas soluciones', '0', 1800); await s('p5-bien');
  await boton('Ver la ficha: el discriminante', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
