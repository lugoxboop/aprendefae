// Recorrido de Q9 de T6 (fórmula cuadrática) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-ec9.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/ec9/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ec-a09-formula-cuadratica'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/ec9/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/ec9/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const paso = async (t = 1300) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · la deducción con su gemelo
  await s('p1');
  await paso(); await s('p1-entre-a');
  await paso(1500); await s('p1-pregunta');
  await boton('b/a, al cuadrado: (b/a)²', 900); await s('p1-q1-error');
  await boton('La mitad de b/a, al cuadrado: (b/2a)²', 2700); await s('p1-q1-bien');
  await paso(); await s('p1-esquina'); await paso(); await s('p1-cerrado'); await paso(); await s('p1-raiz');
  await paso(); await s('p1-resta'); await paso(); await s('p1-formula');
  await boton('Listo', 700);
  // P2 · la raya de Teo
  await sig(); await s('p2');
  await boton('x = 5 y x = −1', 2200); await s('p2-error');
  await p.waitForTimeout(2400); await s('p2-cuenta');
  await p.waitForTimeout(2000); await s('p2-gato');
  await p.waitForTimeout(3000); await s('p2-cierre');
  // P3 · la fórmula directa
  await sig(); await s('p3');
  await paso(1500); await s('p3-pregunta');
  await boton('−5', 900); await s('p3-q3-error');
  await boton('5', 2700); await s('p3-q3-bien');
  await paso(); await s('p3-25'); await paso(); await s('p3-5'); await paso(); await s('p3-dos'); await paso(); await s('p3-fin');
  await boton('Listo', 700);
  // P4 · falta un paso
  await sig(); await s('p4');
  await escribir('Tu respuesta', '−32'); await s('p4-error');
  await escribir('Tu respuesta', '64', 1800); await s('p4-bien');
  await p.waitForTimeout(2600); await s('p4-cierre');
  // P5 · tú solo
  await sig(); await s('p5');
  await escribir('Tus soluciones', '8, −6'); await s('p5-error');
  await escribir('Tus soluciones', '2'); await s('p5-falta');
  await escribir('Tus soluciones', '2, −3/2', 1800); await s('p5-bien');
  await boton('Ver la ficha: fórmula cuadrática', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
