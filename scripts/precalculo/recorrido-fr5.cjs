// Recorrido de R5 de T5 (sumar y restar con igual denominador) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-fr5.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/fr5/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-fr-a05-mismo-denominador'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/fr5/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/fr5/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1400) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const frac = async (n, d, t = 1000) => { await p.getByLabel('Numerador', { exact: true }).last().fill(n); await p.getByLabel('Denominador', { exact: true }).last().fill(d); await p.getByRole('button', { name: 'Comprobar' }).last().click(); await p.waitForTimeout(t); };
  // P1 · ¿quién restó bien?
  await s('p1');
  await boton('El de Teo, (x + 11)/(x − 1)', 900); await s('p1-error');
  await p.waitForTimeout(1800); await s('p1-tabla');
  await p.waitForTimeout(1900); await s('p1-menos-rosa');
  await p.waitForTimeout(1800); await s('p1-reparte');
  await p.waitForTimeout(1800); await s('p1-queda');
  await p.waitForTimeout(2400); await s('p1-cierre');
  // P2 · ejemplo en pantalla partida
  await sig(); await s('p2');
  await paso(); await s('p2-raya');
  await paso(1600); await s('p2-menos');
  await boton('Le cambia el signo solo a la x: queda −x − 5', 900); await s('p2-q2-error');
  await boton('Multiplica cada término por −1: queda −x + 5', 2400); await s('p2-q2-bien');
  await paso(300); await s('p2-reparte-300ms'); await p.waitForTimeout(1100); await s('p2-reparte');
  await paso(1600); await s('p2-junta');
  await paso(1400); await s('p2-simplifica');
  await boton('Listo', 1300); await s('p2-fin');
  // P3 · te faltan dos pasos
  await sig(); await s('p3');
  await paso(1500); await s('p3-raya');
  await boton('Listo', 1300); await s('p3-entrada');
  await frac('-x+4', 'x+5'); await s('p3-error-e-r4');
  await frac('5x+4', 'x+5'); await s('p3-error-4');
  await frac('5x−4', 'x+5', 1200); await s('p3-bien');
  await p.waitForTimeout(1500); await s('p3-reparte');
  await p.waitForTimeout(2000); await s('p3-junta');
  await p.waitForTimeout(2400); await s('p3-cierre');
  // P4 · tú solo
  await sig(); await s('p4');
  await frac('x+8', 'x^2-4'); await s('p4-error-e-r4');
  await frac('x+2', 'x^2-4'); await s('p4-casi');
  await frac('1', 'x-2', 1300); await s('p4-bien');
  await boton('Ver la ficha: igual denominador', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
