// Recorrido de Q13 de T6 (plantear una ecuación desde un problema) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-ec13.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/ec13/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ec-a13-plantear-ecuacion'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/ec13/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/ec13/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).last().click(); await p.waitForTimeout(t); };
  const paso = async (t = 1300) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · el doble de la suma
  await s('p1');
  await boton('Sí: 2x son los inscritos y 3 los invitados', 2200); await s('p1-error');
  await boton('Subir x', 500); await s('p1-x15');
  await boton('Subir x', 500);
  await boton('Subir x', 1200); await s('p1-x17');
  await p.waitForTimeout(2600); await s('p1-cierre');
  // P2 · ejemplo completo
  await sig(); await s('p2');
  await paso(1500); await s('p2-pregunta');
  await boton('Porque 14 es mayor que 3', 900); await s('p2-q2-error');
  await boton('Los tiquetes se pagan una sola vez', 1600); await s('p2-q2-bien');
  for (const n of ['resta', 'cuenta', 'divide', 'x', 'responde']) { await paso(); await s(`p2-${n}`); }
  await boton('Listo', 1200); await s('p2-fin');
  // P3 · falta un paso
  await sig(); await s('p3');
  for (const n of ['traduce', 'simplifica']) { await paso(); await s(`p3-${n}`); }
  await paso(); await s('p3-hueco');
  await escribir('Tu respuesta', '0,2'); await s('p3-error');
  await escribir('Tu respuesta', '5', 2200); await s('p3-bien');
  await paso(); await s('p3-responde');
  await boton('Listo', 700);
  // P4 · faltan dos
  await sig(); await s('p4');
  for (const n of ['traduce', 'reparte', 'lado']) { await paso(); await s(`p4-${n}`); }
  await paso(); await s('p4-hueco');
  await escribir('Tu respuesta', '6, −10'); await s('p4-error');
  await escribir('Tu respuesta', '6', 2200); await s('p4-bien');
  await boton('Listo', 700);
  // P5 · tú solo
  await sig(); await s('p5');
  await escribir('Kilos del de 18 mil', '8'); await s('p5-error');
  await escribir('Kilos del de 18 mil', '4', 1800); await s('p5-bien');
  await boton('Ver la ficha: los cinco pasos', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
