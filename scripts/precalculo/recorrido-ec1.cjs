// Recorrido de Q1 de T6 (qué es resolver una ecuación) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-ec1.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/ec1/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ec-a01-resolver'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/ec1/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/ec1/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  // P1 · tantear
  await s('p1');
  await boton('Subir x', 500); await boton('Subir x', 500); await s('p1-x2');
  await boton('Subir x', 400); await boton('Subir x', 400); await boton('Subir x', 1000); await s('p1-x5');
  await p.waitForTimeout(1500); await s('p1-cierre');
  // P2 · predice y revela
  await sig(); await s('p2');
  await boton('Sigue nivelada', 900); await s('p2-error');
  await boton('Baja el plato derecho', 900); await p.waitForTimeout(1300); await s('p2-bien');
  await boton('Quitar 5 solo a la izquierda', 1300); await s('p2-solo-izq');
  await boton('Quitar 5 de los dos platos', 1300); await s('p2-dos');
  await boton('Dividir los dos platos entre 3', 1300); await s('p2-x5');
  await p.waitForTimeout(1600); await s('p2-cierre');
  // P3 · fichas
  await sig(); await s('p3');
  await boton('sumar 3 a los dos lados', 1000); await s('p3-suma3');
  await boton('Empezar de nuevo', 700);
  await boton('restar 2x a los dos lados', 1000); await s('p3-paso1');
  await boton('restar 3 a los dos lados', 1000);
  await boton('dividir entre 2 a los dos lados', 1200); await s('p3-sola');
  await p.waitForTimeout(3200); await s('p3-gato');
  await boton('Porque cualquier operación deja la balanza nivelada', 900); await s('p3-q2-error');
  await boton('Porque cada ficha cayó igual en los dos platos', 900); await p.waitForTimeout(1500); await s('p3-q2-bien');
  await p.waitForTimeout(1300);
  // P4 · tú solo
  await sig(); await s('p4');
  await boton('restar 2x a los dos lados', 1000);
  await boton('sumar 7 a los dos lados', 1000);
  await boton('dividir entre 4 a los dos lados', 1200); await s('p4-sola');
  await p.waitForTimeout(3600); await s('p4-gato');
  await boton('No es solución: da 21 a un lado y 22 al otro', 900); await s('p4-q3-error');
  await boton('No es solución: da 19 a un lado y 22 al otro', 1300); await s('p4-q3-bien');
  await boton('Ver la ficha: resolver una ecuación', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
