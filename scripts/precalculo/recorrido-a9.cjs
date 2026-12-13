// Recorrido de A9 (la potencia no reparte sobre una suma) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-a9.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/a9/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ea-a09-potencia-suma'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/a9/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/a9/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1
  await s('p1');
  await boton('40', 900); await s('p1-error');
  await p.waitForTimeout(1500); await s('p1-pintado');
  await p.waitForTimeout(2600); await s('p1-franjas');
  await p.waitForTimeout(3600); await s('p1-porque');
  await sig(); await s('p2');
  await boton('Subir x', 600); await s('p2-x3');
  await boton('Subir x', 600); await boton('Subir x', 600); await boton('Subir x', 1200); await s('p2-x6');
  await boton('30', 900); await s('p2-error');
  await boton('60', 2800); await s('p2-bien');
  await sig(); await s('p3');
  await boton('14 y 14', 900); await s('p3-error');
  await boton('10 y 14', 2000); await s('p3-cuadrado');
  await p.waitForTimeout(3600); await s('p3-porque');
  await sig(); await s('p4');
  await escribir('Sin paréntesis', 'x^2+25'); await s('p4-error');
  await escribir('Sin paréntesis', 'x^2+5x+25'); await s('p4-error2');
  await escribir('Sin paréntesis', '(x+5)^2'); await s('p4-sinoperar');
  await escribir('Sin paréntesis', 'x^2+10x+25', 1300); await s('p4-bien');
  await boton('Ver la ficha: la potencia no reparte sobre una suma', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
