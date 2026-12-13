// Recorrido de A8 (exponente cero y exponentes negativos) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-a8.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/a8/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ea-a08-exponente-cero-negativo'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/a8/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/a8/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1
  await s('p1');
  await boton('0', 900); await s('p1-error');
  await p.waitForTimeout(3600); await s('p1-escalones');
  await p.waitForTimeout(4200); await s('p1-lleno');
  await sig(); await s('p2');
  await boton('Subir la base', 400); await s('p2-base4');
  await boton('Bajar el último exponente', 500); await s('p2-menos1');
  await boton('Bajar el último exponente', 1300); await s('p2-armo');
  await boton('−12', 900); await s('p2-error');
  await boton('1/64', 2200); await s('p2-fila'); await p.waitForTimeout(2600); await s('p2-bien');
  await sig(); await s('p3');
  await boton('Tachar los pares', 2600); await s('p3-tachado');
  await p.waitForTimeout(1200); await s('p3-pregunta');
  await boton('x⁻³ = −x³', 900); await s('p3-error');
  await boton('x⁻³ = 1/x³', 1700); await s('p3-bien');
  await sig(); await s('p4');
  await escribir('Una fracción sin exponentes', '-25'); await s('p4-error');
  await escribir('Una fracción sin exponentes', '1/10'); await s('p4-error2');
  await escribir('Una fracción sin exponentes', '1/25', 1300); await s('p4-bien');
  await boton('Ver la ficha: exponente cero y exponentes negativos', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
