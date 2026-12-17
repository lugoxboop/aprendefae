// Recorrido de P6 de T7 (regla de tres simple inversa) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-pr6.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/pr6/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-pr-a06-regla-de-tres-inversa'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/pr6/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/pr6/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (n) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(1300); if (n) await s(n); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · ejemplo completo
  await s('p1');
  await boton('Suben: más delegados, más días', 900); await s('p1-sentido-error');
  await boton('Bajan: más delegados, menos días', 2200); await s('p1-pasos');
  await boton('120', 900); await s('p1-prod-error');
  await boton('168', 900); await s('p1-prod-bien');
  await paso('p1-paso2'); await paso('p1-paso3'); await paso('p1-paso4'); await paso('p1-paso5');
  await boton('Listo', 2400); await s('p1-cierre-tabla'); await p.waitForTimeout(3500); await s('p1-cierre');
  // P2 · falta un paso
  await sig(); await s('p2');
  await boton('Bajan: más voluntarios, menos horas', 2200); await s('p2-pasos');
  await paso('p2-paso2'); await paso('p2-paso3'); await paso('p2-hueco');
  await escribir('Tu respuesta', '22,5'); await s('p2-error');
  await escribir('Tu respuesta', '10', 2600); await s('p2-bien');
  await boton('Listo', 2400); await s('p2-cierre');
  // P3 · faltan dos
  await sig(); await s('p3');
  await boton('Se multiplica por 0,75: bajan', 900); await s('p3-sentido-error');
  await boton('Se divide entre 0,75: suben', 2200); await s('p3-pasos');
  await boton('8/12 = 6/x', 900); await s('p3-igualdad-error');
  await boton('8 · 12 = 6 · x', 900); await s('p3-igualdad-bien');
  await paso('p3-paso2'); await paso('p3-hueco');
  await escribir('Tu respuesta', '9'); await s('p3-error');
  await escribir('Tu respuesta', '16', 2600); await s('p3-bien');
  await boton('Listo', 2400); await s('p3-cierre');
  // P4 · tú solo + ficha
  await sig(); await s('p4');
  await escribir('Tu respuesta', '5,33'); await s('p4-error');
  await escribir('Tu respuesta', '12', 3200); await s('p4-bien');
  await boton('Ver la ficha: regla de tres inversa', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
