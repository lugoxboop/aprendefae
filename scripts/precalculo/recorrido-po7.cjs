// Recorrido de P7 de T3 (productos notables: ¿qué forma tiene?) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-po7.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/po7/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-po-a07-productos-notables'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/po7/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/po7/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1 · el atajo de Teo
  await s('p1');
  await boton('x² − 49', 900); await s('p1-error');
  await p.waitForTimeout(2700); await s('p1-orden');
  await p.waitForTimeout(2000); await s('p1-mismos');
  await p.waitForTimeout(2000); await s('p1-molde');
  await p.waitForTimeout(2000); await s('p1-fin');
  await p.waitForTimeout(1500); await s('p1-cierre');
  // P2 · clasificar
  await p.waitForTimeout(1200); await sig(); await s('p2');
  const resp = [['Suma por diferencia', 'Cuadrado de un binomio'], ['Ninguno: se multiplica', 'Cuadrado de un binomio'], ['Cuadrado de un binomio', 'Cubo de un binomio'], ['Suma por diferencia', 'Ninguno: se multiplica'], ['Ninguno: se multiplica', 'Suma por diferencia'], [null, 'Suma por diferencia']];
  for (let i = 0; i < resp.length; i++) {
    const [m, b2] = resp[i];
    if (m) { await boton(m, 700); await s(`p2-i${i + 1}-error`); }
    await boton(b2, 900); await s(`p2-i${i + 1}-bien`);
    await boton(i === resp.length - 1 ? 'Ver las tres preguntas' : 'Siguiente producto', 900);
  }
  await p.waitForTimeout(800); await s('p2-fin');
  // P3 · quién tiene razón
  await sig(); await s('p3');
  await boton('Sofía: un factor suma y el otro resta', 900); await s('p3-error');
  await boton('Teo: el 6 y el 1 son distintos, así que el molde no aplica', 900); await s('p3-bien');
  // P4 · tú solo
  await p.waitForTimeout(600); await sig(); await s('p4');
  await escribir('Sin paréntesis', '4x^2-25'); await s('p4-error');
  await escribir('Sin paréntesis', '4x^2+10x+25'); await s('p4-error2');
  await escribir('Sin paréntesis', '4x^2+20x+25', 1300); await s('p4-bien');
  await boton('Ver la ficha: ¿qué forma tiene?', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
