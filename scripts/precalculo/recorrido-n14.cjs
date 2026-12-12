// Recorrido de N14 (propiedades de los reales) a un ancho dado: capturas + video. Uso: node scripts/precalculo/recorrido-n14.cjs 320
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir: `/tmp/n14/v${w}`, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-nre-a14-propiedades'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/n14/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/n14/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  // P1 conmutativa
  await s('p1');
  await boton(/^En las cuatro/, 1400); await s('p1-pred');
  for (const n of ['Suma', 'Multiplicación', 'Resta', 'División']) { await boton(n, 400); await boton('Cambiar el orden', 900); await s(`p1-${n}`); }
  await p.waitForTimeout(900); await s('p1-fin');
  await sig(); await s('p2');
  await boton(/^Son iguales/, 2600); await s('p2-revela');
  await sig(); await s('p3');
  await boton(/^Una fila entera/, 900); await s('p3-error');
  await boton(/^Las de prensa/, 2200); await s('p3-bien');
  await boton('Subir filas', 500); await boton('Subir prensa', 1400); await s('p3-sim');
  await sig(); await s('p4');
  await boton('−13', 1200); await s('p4-pred');
  await boton('Siguiente paso', 900); await s('p4-paso2');
  await boton('Siguiente paso', 900); await s('p4-paso3');
  await boton(/^Porque el 3 ya era/, 700); await s('p4-q5-error');
  await boton(/^Porque menos por menos/, 900); await s('p4-q5-bien');
  await boton('Siguiente paso', 900); await boton('Siguiente paso', 900); await s('p4-ultimo');
  await boton('Listo', 900); await s('p4-fin');
  await sig(); await s('p5');
  await boton(/^Sí: el 2/, 2400); await s('p5-revela');
  await sig(); await s('p6');
  await p.getByLabel('El resultado').fill('599'); await boton('Comprobar', 800); await s('p6-error');
  await p.getByLabel('El resultado').fill('594'); await boton('Comprobar', 1200); await s('p6-bien');
  await boton('Ver la ficha de las propiedades', 900); await s('p6-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p6-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
