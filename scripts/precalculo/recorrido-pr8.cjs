// Recorrido de P8 de T7 (porcentaje) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-pr8.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/pr8/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-pr-a08-porcentaje'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/pr8/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/pr8/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · predice y revela
  await s('p1');
  await boton('8 delegados', 1800); await s('p1-error');
  await p.waitForTimeout(2600); await s('p1-cinta');
  await p.waitForTimeout(3000); await s('p1-cierre');
  // P2 · una barra, tres preguntas
  await sig(); await s('p2');
  await boton('¿Cuánto es el 30 % de 120?', 900); await s('p2-B');
  await boton('¿Qué % de 120 es 36?', 900); await s('p2-p');
  await boton('36 es el 30 % de ¿cuánto?', 2400); await s('p2-A');
  await escribir('Tu respuesta, en %', '21'); await s('p2-error');
  await escribir('Tu respuesta, en %', '15', 2400); await s('p2-bien');
  // P3 · la libreta de Teo
  await sig(); await s('p3');
  await boton('En B, la parte: es el dato que se tiene', 900); await s('p3-error');
  await boton('En A, el todo: son todos los delegados', 2600); await s('p3-bien');
  await p.waitForTimeout(2600); await s('p3-cierre');
  // P4 · tú solo + ficha
  await sig(); await s('p4');
  await escribir('Tu respuesta', '3000'); await s('p4-error');
  await escribir('Tu respuesta', '30', 1600); await s('p4-bien');
  await boton('Ver la ficha: porcentaje', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
