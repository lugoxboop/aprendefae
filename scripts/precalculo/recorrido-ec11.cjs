// Recorrido de Q11 de T6 (elegir el método) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-ec11.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/ec11/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ec-a11-elegir-metodo'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/ec11/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/ec11/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).last().click(); await p.waitForTimeout(t); };
  const paso = async (t = 1300) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · dos hojas
  await s('p1');
  await boton('Nada: con x² hay que usar la fórmula', 1600); await s('p1-error');
  await p.waitForTimeout(2300); await s('p1-teo');
  await p.waitForTimeout(2300); await s('p1-gato');
  await p.waitForTimeout(3200); await s('p1-cierre');
  // P2 · el diagrama, en orden
  await sig(); await s('p2');
  await paso(); await s('p2-factoriza');
  await paso(); await s('p2-fin');
  await boton('Listo', 700);
  // P3 · recórrelo tú
  await sig(); await s('p3');
  await boton('Sí', 700); await s('p3-error1');
  await boton('No', 900); await s('p3-preg2');
  await boton('No', 1100); await s('p3-preg3');
  await boton('Sí: con b = 5 la esquina sale entera', 900); await s('p3-q2-error');
  await boton('No: con a = 2 hay que dividir y salen fracciones', 2600); await s('p3-formula');
  // P4 · mezcladas
  await sig(); await s('p4');
  await boton('Fórmula cuadrática', 900); await s('p4-q3-error');
  await boton('Factorizar', 1600); await s('p4-q3-bien');
  await boton('Siguiente ecuación', 900); await s('p4-q4');
  await boton('Raíz cuadrada', 1600); await s('p4-q4-bien');
  await boton('Siguiente ecuación', 900);
  await boton('Fórmula cuadrática', 1600); await s('p4-q5-bien');
  await boton('Siguiente ecuación', 900);
  await boton('Factorizar', 900); await s('p4-q6-error');
  await boton('Completar el cuadrado', 1800); await s('p4-q6-bien');
  // P5 · tú solo
  await sig(); await s('p5');
  await escribir('Tus soluciones', '4'); await s('p5-error');
  await escribir('Tus soluciones', '4, −2', 1800); await s('p5-bien');
  await boton('Ver la ficha: elegir el método', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
