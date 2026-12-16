// Recorrido de Q8 de T6 (completar el cuadrado) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-ec8.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/ec8/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ec-a08-completar-cuadrado'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/ec8/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/ec8/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const paso = async (t = 1300) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · la esquina que falta
  await s('p1');
  await boton('Partir la tira en dos', 1800); await s('p1-partida');
  await boton('Subir lado de la esquina', 400); await boton('Subir lado de la esquina', 400); await s('p1-n2');
  await boton('Subir lado de la esquina', 400); await boton('Subir lado de la esquina', 400); await boton('Subir lado de la esquina', 600); await s('p1-n5');
  await boton('Bajar lado de la esquina', 1500); await s('p1-cabe');
  await boton(/^Sumar/, 1500); await s('p1-sumado');
  await p.waitForTimeout(2800); await s('p1-cierre');
  // P2 · ¿una o dos?
  await sig(); await s('p2');
  await boton('Solo x = 2', 2500); await s('p2-error');
  await p.waitForTimeout(2000); await s('p2-caminos');
  await p.waitForTimeout(2200); await s('p2-gato');
  await p.waitForTimeout(2800); await s('p2-cierre');
  // P3 · ejemplo completo
  await sig(); await s('p3');
  await paso(1500); await s('p3-pregunta');
  await boton('100', 900); await s('p3-q2-error');
  await boton('25', 2700); await s('p3-q2-bien');
  await paso(); await s('p3-cerrado'); await paso(); await s('p3-raiz'); await paso(); await s('p3-dos'); await paso(); await s('p3-fin');
  await boton('Listo', 700);
  // P4 · falta un paso
  await sig(); await s('p4');
  await escribir('Tu respuesta', '7'); await s('p4-error');
  await escribir('Tu respuesta', '49', 1800); await s('p4-bien');
  await p.waitForTimeout(2600); await s('p4-cierre');
  // P5 · tú solo
  await sig(); await s('p5');
  await escribir('Tus soluciones', '5'); await s('p5-error');
  await escribir('Tus soluciones', '5, −7', 1800); await s('p5-bien');
  await boton('Ver la ficha: completar el cuadrado', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
