// Recorrido de PF1 (prospectiva no es predicción) a un ancho dado: capturas + video.
// Uso: npx vite --port 5199 & ; node scripts/prospectiva/recorrido-pf1.cjs 320
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir: `/tmp/pf1/v${w}`, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-prospectiva/#pro-pfu-a01-prospectiva'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/pf1/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/pf1/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(800); };
  const boton = async (n, t = 700) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  await s('p1');
  await boton('Va a subir', 900); await s('p1-sube');
  await sig(); await s('p2');
  await boton('Abrir el abanico de 2035', 900); await s('p2-dibujando'); await p.waitForTimeout(1600); await s('p2-abierto');
  await sig(); await s('p3');
  await boton(/^Calcula con los datos/); await s('p3-error');
  await boton(/^Imagina distintos futuros/, 1000); await s('p3-bien');
  await sig(); await s('p4');
  await boton(/^En 2035 el café será/); await s('p4-error');
  await boton(/^Hasta 2035 pueden pasar/, 1000); await s('p4-bien');
  await p.getByRole('button', { name: 'Ver la definición' }).click(); await p.waitForTimeout(500); await s('p4-ficha');
  await p.getByRole('button', { name: 'Cerrar la ficha' }).click(); await p.waitForTimeout(500);
  const fin = await p.getByRole('button', { name: 'Terminar' }).isEnabled().catch(() => false); if (!fin) errs.push('Terminar no se activa');
  await p.waitForTimeout(800);
  await ctx.close(); await b.close();
  console.log(w, errs.length ? errs.join('\n') : 'sin errores');
})();
