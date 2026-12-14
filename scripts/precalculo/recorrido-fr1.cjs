// Recorrido de R1 de T5 (expresión racional y su dominio) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-fr1.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/fr1/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-fr-a01-expresion-racional'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/fr1/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/fr1/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1200) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1 · la sala
  await s('p1');
  await boton('x = 0', 900); await s('p1-error');
  await p.waitForTimeout(2600); await s('p1-fila1');
  await p.waitForTimeout(2800); await s('p1-filas3');
  await p.waitForTimeout(1600); await s('p1-cero');
  await p.waitForTimeout(1600); await s('p1-cierre');
  // P2 · simulador
  await p.waitForTimeout(800); await sig(); await s('p2');
  await boton('No existe', 900); await s('p2-error');
  await boton('Vale 0', 900); await p.waitForTimeout(1200); await s('p2-sim');
  await boton('Subir x', 400); await boton('Subir x', 400); await boton('Subir x', 600); await s('p2-x3');
  for (let i = 0; i < 4; i++) await boton('Bajar x', 350);
  await p.waitForTimeout(500); await s('p2-x-1');
  await p.waitForTimeout(1600); await s('p2-cierre');
  // P3 · ejemplo
  await p.waitForTimeout(600); await sig(); await s('p3');
  await paso(1400); await s('p3-paso2');
  await paso(1600); await s('p3-q3');
  await boton('Para cancelarlo con el numerador, x + 2', 900); await s('p3-q3-error');
  await boton('Para ver con qué valor de x da 0 cada factor', 900); await s('p3-q3-bien');
  await paso(1400); await s('p3-paso4');
  await boton('Listo', 1300); await s('p3-fin');
  // P4 · tú solo
  await sig(); await s('p4');
  await escribir('Los valores prohibidos', '0, 7, 2'); await s('p4-error');
  await escribir('Los valores prohibidos', '7'); await s('p4-falta');
  await escribir('Los valores prohibidos', '0, -7'); await s('p4-signo');
  await escribir('Los valores prohibidos', '7, 0', 1300); await s('p4-bien');
  await boton('Ver la ficha: expresión racional', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
