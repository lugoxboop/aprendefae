// Recorrido de Q2 de T6 (ecuaciones lineales) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-ec2.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/ec2/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ec-a02-lineales'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/ec2/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/ec2/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const paso = async (t = 1300) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · la máquina
  await s('p1');
  await boton('Dividir entre\u00A04', 700); await boton('Restar 7', 1200); await s('p1-mal');
  await boton('Empezar de nuevo', 600);
  await boton('Restar 7', 700); await boton('Dividir entre\u00A04', 1400); await s('p1-bien');
  await p.waitForTimeout(1600); await s('p1-cierre');
  // P2 · repartir
  await sig(); await s('p2');
  await boton('x + 12', 2200); await s('p2-error');
  await boton('x + 4', 1700); await s('p2-bien');
  await boton('Repartir el plato entre 3', 700); await s('p2-viaje');
  await p.waitForTimeout(1500); await s('p2-reparto');
  await p.waitForTimeout(1800); await s('p2-cierre');
  // P3 · ejemplo completo
  await sig(); await s('p3');
  await paso(); await s('p3-menos2x'); await paso(1500); await s('p3-pregunta');
  await boton('Restar 8', 900); await s('p3-q2-error');
  await boton('Sumar 8', 1600); await s('p3-q2-bien');
  await paso(); await s('p3-mas8'); await paso(); await s('p3-21'); await paso(); await paso(); await s('p3-x7');
  await boton('Listo', 700);
  // P4 · falta un paso
  await sig(); await s('p4');
  await paso(); await paso(); await paso(1500); await s('p4-hueco');
  await escribir('Tu respuesta', '-12'); await s('p4-error');
  await escribir('Tu respuesta', '-20', 2400); await s('p4-bien');
  await paso(); await paso(); await s('p4-x');
  await boton('Listo', 700);
  // P5 · tú solo
  await sig(); await s('p5');
  await escribir('Tu respuesta', '3,5'); await s('p5-error');
  await escribir('Tu respuesta', '8', 1800); await s('p5-bien');
  await boton('Ver la ficha: ecuación lineal', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
