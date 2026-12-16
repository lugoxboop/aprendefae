// Recorrido de Q12 de T6 (ecuaciones con fracciones algebraicas) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-ec12.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/ec12/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ec-a12-ecuacion-racional'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/ec12/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/ec12/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).last().click(); await p.waitForTimeout(t); };
  const paso = async (t = 1300) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · ¿sirve x = 2?
  await s('p1');
  await boton('Sí: con x = 2 los dos lados dan 6', 2200); await s('p1-error');
  await boton('Subir x', 500); await s('p1-x1');
  await boton('Subir x', 600); await s('p1-x2');
  await boton('Subir x', 1200); await s('p1-x3');
  await p.waitForTimeout(2600); await s('p1-cierre');
  // P2 · ejemplo completo
  await sig(); await s('p2');
  await paso(1500); await s('p2-pregunta');
  await boton('Porque x(x − 2) nunca vale 0', 900); await s('p2-q2-error');
  await boton('Quita todos los denominadores de una vez', 1600); await s('p2-q2-bien');
  for (const n of ['cancela', 'reparte', 'resta', 'cero', 'factor', 'candidatos', 'descarta']) { await paso(); await s(`p2-${n}`); }
  await boton('Listo', 1200); await s('p2-gato');
  // P3 · falta un paso
  await sig(); await s('p3');
  for (const n of ['por', 'lado', 'factor', 'candidatos']) { await paso(); await s(`p3-${n}`); }
  await paso(); await s('p3-hueco');
  await escribir('Tu respuesta', '5, −1'); await s('p3-error');
  await escribir('Tu respuesta', '5', 2200); await s('p3-bien');
  await boton('Listo', 700);
  // P4 · tú solo
  await sig(); await s('p4');
  await escribir('Tus soluciones', '4, −2'); await s('p4-error');
  await escribir('Tus soluciones', '4', 1800); await s('p4-bien');
  await boton('Ver la ficha: soluciones extrañas', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
