// Recorrido de P7 de T7 (regla de tres compuesta) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-pr7.cjs 320 [alto]   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2], h = +(process.argv[3] || 700);
  const dir = `/tmp/pr7/v${w}x${h}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: h } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-pr-a07-regla-de-tres-compuesta'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/pr7/${w}x${h}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/pr7/${w}x${h}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (n) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(1300); if (n) await s(n); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · ejemplo completo
  await s('p1');
  await boton('Con los folletos, con las horas fijas', 900); await s('p1-q1-error');
  await boton('Con las horas, con los folletos fijos', 3200); await s('p1-pasos');
  await paso('p1-paso2');
  await boton('400/600', 900); await s('p1-q2-error');
  await boton('600/400', 2800); await s('p1-q2-bien');
  await paso('p1-paso3'); await paso('p1-paso4'); await paso('p1-paso5');
  await boton('Listo', 2600); await s('p1-cierre');
  // P2 · falta un paso
  await sig(); await s('p2');
  await boton('Inversa: con las mismas botellas, más delegados, menos días', 900); await s('p2-q3-error');
  await boton('Directa: con los mismos delegados, más días, más botellas', 3200); await s('p2-pasos');
  await paso('p2-paso2'); await paso('p2-paso3'); await paso('p2-paso4'); await paso('p2-hueco');
  await escribir('Tu respuesta', '60'); await s('p2-error');
  await escribir('Tu respuesta', '240', 2800); await s('p2-bien');
  await boton('Listo', 2600); await s('p2-cierre');
  // P3 · faltan dos
  await sig(); await s('p3');
  await boton('Las dos directas: voluntarios y stands', 900); await s('p3-q5-error');
  await boton('Voluntarios inversa, stands directa', 3200); await s('p3-pasos');
  await boton('9/6', 900); await s('p3-q6-error');
  await boton('6/9', 2800); await s('p3-q6-bien');
  await paso('p3-paso2'); await paso('p3-paso3'); await paso('p3-paso4'); await paso('p3-hueco');
  await escribir('Tu respuesta', '27'); await s('p3-error');
  await escribir('Tu respuesta', '12', 2800); await s('p3-bien');
  await boton('Listo', 2600); await s('p3-cierre');
  // P4 · tú solo + ficha
  await sig(); await s('p4');
  await escribir('Tu respuesta', '7,5'); await s('p4-error');
  await escribir('Tu respuesta', '10', 3200); await s('p4-bien');
  await boton('Ver la ficha: regla de tres compuesta', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
