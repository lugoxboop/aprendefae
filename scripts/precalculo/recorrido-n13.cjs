// Recorrido de N13 (los reales y sus conjuntos) a un ancho dado: capturas + video. Uso: node scripts/precalculo/recorrido-n13.cjs 320
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir: `/tmp/n13/v${w}`, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-nre-a13-conjuntos'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/n13/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/n13/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  // P1
  await s('p1');
  await boton('Calcular 2 − 5', 700); await s('p1-z'); await p.waitForTimeout(1600); await s('p1-pregunta');
  await boton(/^Al lado de ℤ/, 1400); await s('p1-error');
  await sig(); await s('p2');
  await boton(/^Dentro de ℚ/, 1600); await s('p2-revela');
  await sig(); await s('p3');
  for (const n of ['8', '−6', '1,25', '√5', '√16', '−3/8', '0,1616…', '−√3']) { await boton(`Soltar ${n}`, 500); if (n === '√5' || n === '0,1616…') await s(`p3-${n}`); }
  await p.waitForTimeout(2200); await s('p3-q3');
  await boton('3 números'); await s('p3-q3-error');
  await boton('6 números', 1000); await s('p3-q3-bien');
  await sig(); await s('p4');
  await boton('ℤ intersección ℚ', 900); await s('p4-zq');
  await boton('ℚ unión I', 2200); await s('p4-qi');
  await boton(/^Todos los reales/, 900); await s('p4-error');
  await boton(/^Ninguno: es el conjunto/, 1200); await s('p4-bien');
  await sig(); await s('p5');
  const resp = ['Falso', 'Verdadero', 'Falso', 'Verdadero', 'Verdadero', 'Falso'];
  const mal = ['Verdadero', 'Verdadero', 'Falso', 'Verdadero', 'Verdadero', 'Falso'];
  for (let i = 0; i < 6; i++) await boton(`${mal[i]}, afirmación ${i + 1}`, 200);
  await boton('Comprobar', 900); await s('p5-error');
  for (let i = 0; i < 6; i++) await boton(`${resp[i]}, afirmación ${i + 1}`, 200);
  await boton('Comprobar', 1400); await s('p5-bien');
  await boton('Ver la ficha de la notación', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
