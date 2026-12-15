// Recorrido de Q4 de T6 (sin solución e infinitas soluciones) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-ec4.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/ec4/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ec-a04-casos-especiales'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/ec4/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/ec4/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · nunca se nivela
  await s('p1');
  await boton('Subir x', 400); await boton('Subir x', 400); await s('p1-x2');
  await boton('Bajar x', 300); await boton('Bajar x', 300); await boton('Bajar x', 300); await boton('Bajar x', 500); await s('p1-x-2');
  await boton('Quitar x de los dos platos', 1600); await s('p1-quitada');
  await p.waitForTimeout(2600); await s('p1-cierre');
  // P2 · −6 = −6
  await sig(); await s('p2');
  await boton('Solo x = 0', 2200); await s('p2-error');
  await boton('Subir x', 400); await boton('Subir x', 400); await boton('Subir x', 400); await s('p2-x3');
  await boton('Bajar x', 300); await boton('Bajar x', 300); await boton('Bajar x', 300); await boton('Bajar x', 300); await boton('Bajar x', 900); await s('p2-gato');
  await p.waitForTimeout(2600); await s('p2-cierre');
  // P3 · tres salidas
  await sig(); await s('p3');
  await boton('Juntar las x', 1800); await s('p3-una');
  await boton('Juntar las x', 1800); await s('p3-ninguna');
  await boton('Juntar las x', 2000); await s('p3-infinitas');
  await p.waitForTimeout(1800); await s('p3-tarea');
  await escribir('Tu respuesta', '4'); await s('p3-error');
  await escribir('Tu respuesta', '-4', 1800); await s('p3-bien');
  // P4 · ¿error de cuentas?
  await sig(); await s('p4');
  await boton('Hay un error: hay que rehacer las cuentas', 900); await s('p4-error');
  await boton('La ecuación no tiene solución', 1600); await s('p4-bien');
  await boton('Ver la ficha: una, ninguna o infinitas', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
