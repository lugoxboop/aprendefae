// Recorrido de P3 de T7 (proporcionalidad directa) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-pr3.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/pr3/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-pr-a03-directa'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/pr3/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/pr3/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · predice y revela
  await s('p1');
  await boton('100', 2000); await s('p1-error');
  await p.waitForTimeout(2800); await s('p1-cierre');
  // P2 · simulador
  await sig(); await s('p2');
  await boton('Subir tarifa k, en miles por km', 400); await boton('Subir tarifa k, en miles por km', 900); await s('p2-k7');
  for (let i = 0; i < 4; i++) await boton('Bajar kilómetros x', 250);
  await p.waitForTimeout(700); await s('p2-x0');
  await boton('Arranque de 30 mil', 1000); await s('p2-arranque');
  for (let i = 0; i < 6; i++) await boton('Subir kilómetros x', 200);
  await p.waitForTimeout(1800); await s('p2-listos');
  await escribir('Tu respuesta', '26'); await s('p2-error');
  await escribir('Tu respuesta', '66', 2200); await s('p2-bien');
  // P3 · las tres cotizaciones
  await sig(); await s('p3');
  await boton('En las tres', 900); await s('p3-error');
  await boton('Solo en B', 2400); await s('p3-rectas');
  await p.waitForTimeout(3000); await s('p3-cierre');
  // P4 · tú solo + ficha
  await sig(); await s('p4');
  await escribir('Tu respuesta', '0,4'); await s('p4-error');
  await escribir('Tu respuesta', '2,5', 1600); await s('p4-bien');
  await boton('Ver la ficha: proporcionalidad directa', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
