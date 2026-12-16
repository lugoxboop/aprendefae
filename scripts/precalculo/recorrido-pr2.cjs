// Recorrido de P2 de T7 (proporción) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-pr2.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/pr2/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-pr-a02-proporcion'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/pr2/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/pr2/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · predice y revela
  await s('p1');
  await boton('14', 2000); await s('p1-error');
  await p.waitForTimeout(2800); await s('p1-cierre');
  // P2 · simulador
  await sig(); await s('p2');
  await boton('× 2', 900); await s('p2-m2');
  await boton('+ 6', 900); await s('p2-s6');
  await boton('+ 2', 1600); await s('p2-s2');
  await escribir('Tu respuesta', '35'); await s('p2-error');
  await escribir('Tu respuesta', '15', 2200); await s('p2-bien');
  // P3 · productos cruzados
  await sig(); await s('p3');
  for (let i = 0; i < 4; i++) { await boton('Siguiente paso', 1000); await s('p3-paso' + (i + 2)); }
  await boton('Listo', 1200); await s('p3-teo');
  await boton('4/6 = 6/8', 900); await s('p3-error');
  await boton('4/6 = 10/15', 2400); await s('p3-cruces');
  await p.waitForTimeout(3000); await s('p3-cierre');
  // P4 · tú solo + ficha
  await sig(); await s('p4');
  await escribir('Tu respuesta', '31'); await s('p4-error');
  await escribir('Tu respuesta', '16', 1600); await s('p4-bien');
  await boton('Ver la ficha: proporción', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
