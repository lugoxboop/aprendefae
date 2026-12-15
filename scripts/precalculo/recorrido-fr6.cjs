// Recorrido de R6 de T5 (mínimo común denominador) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-fr6.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/fr6/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-fr-a06-comun-denominador'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/fr6/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/fr6/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1400) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (v, t = 1000) => { await p.getByLabel('Mínimo común denominador', { exact: true }).last().fill(v); await p.getByRole('button', { name: 'Comprobar' }).last().click(); await p.waitForTimeout(t); };
  // P1 · ¿qué denominador usar?
  await s('p1');
  await boton('Solo la de Teo, (x² − 25)⁠(x + 5)', 900); await s('p1-error');
  await p.waitForTimeout(1200); await s('p1-tabla');
  await p.waitForTimeout(2200); await s('p1-comun');
  await p.waitForTimeout(2200); await s('p1-teo');
  await p.waitForTimeout(2600); await s('p1-cierre');
  // P2 · ejemplo en pantalla partida
  await sig(); await s('p2');
  await paso(); await s('p2-factorizar');
  await paso(1600); await s('p2-tabla');
  await boton('Con 1: como está en los dos, basta un (x − 1)', 900); await s('p2-q2-error');
  await boton('Con 2: el mayor de sus dos exponentes', 2400); await s('p2-q2-bien');
  await paso(400); await s('p2-baja-400ms'); await p.waitForTimeout(1400); await s('p2-baja');
  await paso(1400); await s('p2-comun');
  await boton('Listo', 1300); await s('p2-fin');
  // P3 · falta el último paso
  await sig(); await s('p3');
  await paso(1400); await s('p3-factorizar');
  await paso(1400); await s('p3-tabla');
  await boton('Listo', 1300); await s('p3-entrada');
  await escribir('x(x+4)'); await s('p3-error-uno');
  await escribir('x^3+8x^2+16x'); await s('p3-desarrollada');
  await escribir('x(x+4)^2', 1200); await s('p3-bien');
  await p.waitForTimeout(1600); await s('p3-baja');
  await p.waitForTimeout(2200); await s('p3-cierre');
  // P4 · tú solo
  await sig(); await s('p4');
  await escribir('2(x-5)^3'); await s('p4-error-suma');
  await escribir('(x-5)^2'); await s('p4-error-2');
  await escribir('2(x-5)^2', 1600); await s('p4-bien');
  await boton('Ver la ficha: mínimo común denominador', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
