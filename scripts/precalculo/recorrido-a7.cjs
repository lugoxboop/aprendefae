// Recorrido de A7 (potencia de una potencia, de un producto y de un cociente) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-a7.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/a7/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ea-a07-potencia-potencia'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/a7/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/a7/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1
  await s('p1');
  await boton('x⁵', 1000); await s('p1-error-copias');
  await p.waitForTimeout(1500); await s('p1-desplegada');
  await p.waitForTimeout(2600); await s('p1-contada');
  await p.waitForTimeout(3000); await s('p1-plegada');
  await sig(); await s('p2');
  await boton('Bajar el exponente de adentro', 400); await s('p2-2-2');
  await boton('Subir el exponente de afuera', 400); await boton('Subir el exponente de afuera', 1200); await s('p2-armo');
  await boton(/^Sí: son 6/, 900); await s('p2-error');
  await boton(/^No: son 8/, 1000); await s('p2-bien');
  await sig(); await s('p3');
  await boton('3x²', 1500); await s('p3-error');
  await p.waitForTimeout(1500); await s('p3-desplegada');
  await p.waitForTimeout(1500); await s('p3-juntos');
  await p.waitForTimeout(3500); await s('p3-plegada');
  await sig(); await s('p4');
  await boton('Desplegar las copias', 1300); await s('p4-copias');
  await p.waitForTimeout(2600); await s('p4-fraccion');
  await boton(/^Porque al dividir/, 900); await s('p4-error');
  await boton(/^Porque se multiplican tres/, 1700); await s('p4-bien');
  await sig(); await s('p5');
  await escribir('Un número por una potencia de x', '2x^6'); await s('p5-error');
  await escribir('Un número por una potencia de x', '2^2x^6'); await s('p5-sin-terminar');
  await escribir('Un número por una potencia de x', '4x^6', 1300); await s('p5-bien');
  await boton('Ver la ficha: potencia de una potencia, de un producto y de un cociente', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
