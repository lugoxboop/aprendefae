// Recorrido de P4 de T7 (proporcionalidad inversa) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-pr4.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/pr4/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-pr-a04-inversa'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/pr4/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/pr4/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · predice y revela
  await s('p1');
  await boton('13,5', 2000); await s('p1-error');
  await p.waitForTimeout(1600); await s('p1-movido');
  await p.waitForTimeout(3600); await s('p1-cierre');
  // P2 · simulador
  await sig(); await s('p2');
  await boton('Delegados por 2', 1300); await s('p2-x2');
  await boton('Delegados entre 3', 1300); await s('p2-d3');
  await boton('Delegados por 2', 1300); await s('p2-x2b');
  await p.waitForTimeout(1600); await s('p2-listos');
  await escribir('Tu respuesta', '32'); await s('p2-error');
  await escribir('Tu respuesta', '8', 2200); await s('p2-bien');
  // P3 · las tres agencias
  await sig(); await s('p3');
  await boton('En las tres', 900); await s('p3-error');
  await boton('Solo en C', 2400); await s('p3-tabla');
  await p.waitForTimeout(3000); await s('p3-cierre');
  // P4 · tú solo + ficha
  await sig(); await s('p4');
  await escribir('Tu respuesta', '22,5'); await s('p4-error');
  await escribir('Tu respuesta', '10', 2600); await s('p4-bien');
  await boton('Ver la ficha: proporcionalidad inversa', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
