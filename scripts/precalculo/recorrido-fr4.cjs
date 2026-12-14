// Recorrido de R4 de T5 (dividir fracciones algebraicas) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-fr4.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/fr4/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-fr-a04-dividir'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/fr4/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/fr4/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1400) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const frac = async (n, d, t = 1000) => { await p.getByLabel('Numerador', { exact: true }).last().fill(n); await p.getByLabel('Denominador', { exact: true }).last().fill(d); await p.getByRole('button', { name: 'Comprobar' }).last().click(); await p.waitForTimeout(t); };
  // P1 · ¿cuál se voltea?
  await s('p1');
  await boton('La de Teo, 4/3 · 1/8', 900); await s('p1-error');
  await p.waitForTimeout(2600); await s('p1-revela');
  await p.waitForTimeout(2200); await s('p1-cierre');
  // P2 · ejemplo en pantalla partida
  await sig(); await s('p2');
  await paso(300); await s('p2-voltea-300ms'); await p.waitForTimeout(1100); await s('p2-volteada');
  await paso(); await s('p2-raya');
  await paso(1600); await s('p2-factores');
  await paso(1800); await s('p2-cancela');
  await paso(1400); await s('p2-queda');
  await boton('Porque con x = 2 el resultado (x + 2)/x vale 0', 900); await s('p2-q2-error');
  await boton('Porque al voltear, (x − 2) queda abajo y con x = 2 vale 0', 2400); await s('p2-q2-bien');
  await paso(1400); await s('p2-prohibidos');
  await boton('Listo', 1300); await s('p2-fin');
  // P3 · te falta el final
  await sig(); await s('p3');
  await paso(1500); await s('p3-volteada');
  await paso(1400); await s('p3-factores');
  await boton('Listo', 1300); await s('p3-entrada');
  await frac('x', 'x+5'); await s('p3-error');
  await frac('x(x-4)', '(x-4)(x-5)'); await s('p3-casi');
  await frac('x', 'x−5', 1200); await s('p3-bien');
  await p.waitForTimeout(1500); await s('p3-cancela');
  await p.waitForTimeout(2600); await s('p3-cierre');
  // P4 · tú solo
  await sig(); await s('p4');
  await frac('x+7', '4'); await s('p4-error-volteo');
  await frac('4', 'x+7', 1300); await s('p4-bien');
  await boton('Ver la ficha: dividir', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
