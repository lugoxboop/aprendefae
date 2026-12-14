// Recorrido de P6 de T3 (cubo de un binomio) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-po6.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/po6/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-po-a06-cubo-binomio'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/po6/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/po6/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1000) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1 · la caja de Teo
  await s('p1');
  await boton('x³ + 27', 900); await s('p1-error');
  await p.waitForTimeout(2600); await s('p1-factores');
  await p.waitForTimeout(1900); await s('p1-cuadrado');
  await p.waitForTimeout(1900); await s('p1-fila1');
  await p.waitForTimeout(3800); await s('p1-fila3');
  await p.waitForTimeout(1900); await s('p1-seis');
  await p.waitForTimeout(1900); await s('p1-juntos');
  await p.waitForTimeout(1500); await s('p1-fin');
  // P2 · ejemplo con resta
  await p.waitForTimeout(1200); await sig(); await s('p2');
  await paso(1400); await s('p2-paso2');
  await paso(1400); await s('p2-paso3');
  await boton('El 3 le cambia el signo al −4', 900); await s('p2-q2-error');
  await boton('Lleva el −4 dos veces: menos por menos', 900); await s('p2-q2-bien');
  await boton('Listo', 1200).catch(() => {}); await s('p2-fin');
  // P3 · tú solo
  await sig(); await s('p3');
  await escribir('Sin paréntesis', '8x^3-1'); await s('p3-error');
  await escribir('Sin paréntesis', '8x^3-12x^2-6x-1'); await s('p3-error2');
  await escribir('Sin paréntesis', '8x^3-12x^2+6x-1', 1300); await s('p3-bien');
  await boton('Ver la ficha: cubo de un binomio', 900); await s('p3-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p3-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
