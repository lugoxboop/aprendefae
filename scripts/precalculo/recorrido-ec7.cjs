// Recorrido de Q7 de T6 (dividir entre x pierde soluciones) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-ec7.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/ec7/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ec-a07-perder-soluciones'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/ec7/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/ec7/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const paso = async (t = 1300) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · ¿cuántas soluciones?
  await s('p1');
  await boton('Solo x = 4', 2200); await s('p1-error');
  await boton('Subir x', 400); await boton('Subir x', 400); await boton('Subir x', 600); await s('p1-x4');
  await boton('Bajar x', 300); await boton('Bajar x', 300); await boton('Bajar x', 300); await boton('Bajar x', 300); await boton('Bajar x', 500); await s('p1-x-1');
  await boton('Subir x', 1200); await s('p1-gato');
  await p.waitForTimeout(2600); await s('p1-cierre');
  // P2 · ejemplo completo
  await sig(); await s('p2');
  await paso(1500); await s('p2-pregunta');
  await boton('Dividir entre x agrega la solución falsa x = 0', 900); await s('p2-q2-error');
  await boton('Dividir entre x pierde la solución x = 0', 1600); await s('p2-q2-bien');
  await paso(); await s('p2-cero'); await paso(); await s('p2-factor'); await paso(); await s('p2-o'); await paso(); await s('p2-fin');
  await boton('Listo', 700);
  // P3 · ¿qué solución perdió Teo?
  await sig(); await s('p3');
  await escribir('Tu respuesta', '-1'); await s('p3-error');
  await escribir('Tu respuesta', '1', 1800); await s('p3-bien');
  await p.waitForTimeout(2600); await s('p3-cierre');
  // P4 · tú solo
  await sig(); await s('p4');
  await escribir('Tus soluciones', '6'); await s('p4-error');
  await escribir('Tus soluciones', '0, 6', 1800); await s('p4-bien');
  await boton('Ver la ficha: no dividir entre x', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
