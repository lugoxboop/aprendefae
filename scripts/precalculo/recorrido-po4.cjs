// Recorrido de P4 de T3 (cuadrado de un binomio) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-po4.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/po4/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-po-a04-cuadrado-binomio'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/po4/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/po4/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1000) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1 · la tarima
  await s('p1');
  await boton('x² − 36', 900); await s('p1-error');
  await p.waitForTimeout(2600); await s('p1-entero');
  await p.waitForTimeout(1900); await s('p1-franja1');
  await p.waitForTimeout(1900); await s('p1-franja2');
  await p.waitForTimeout(1900); await s('p1-esquina');
  await p.waitForTimeout(2800); await s('p1-fin');
  // P2 · la tabla
  await sig(); await s('p2');
  for (const id of ['Multiplicar x por x','Multiplicar x por 3','Multiplicar 3 por x','Multiplicar 3 por 3']) await boton(id, 350);
  await p.waitForTimeout(500); await s('p2-llena');
  await boton('Juntar semejantes', 1200); await s('p2-junta');
  for (let i = 0; i < 4; i++) await boton('Bajar número del binomio', 300);
  await s('p2-cambio');
  for (const id of ['Multiplicar x por x','Multiplicar x por −2','Multiplicar −2 por x','Multiplicar −2 por −2']) await boton(id, 350);
  await p.waitForTimeout(500); await boton('Juntar semejantes', 2500); await s('p2-pregunta');
  await boton('−7x', 900); await s('p2-error');
  await boton('−14x', 1800); await s('p2-bien');
  // P3 · ejemplo
  await sig(); await s('p3');
  await paso(1400); await s('p3-paso2');
  await paso(1400); await s('p3-paso3');
  await boton('El exponente 2 de afuera multiplica la casilla del medio', 900); await s('p3-q3-error');
  await boton('Hay dos casillas con el mismo producto, 3x · (−5)', 900); await s('p3-q3-bien');
  await boton('Listo', 1200).catch(() => {}); await s('p3-fin');
  // P4 · falta el último paso
  await sig(); await s('p4');
  await paso(1400); await s('p4-paso2');
  await paso(1200); await s('p4-hueco');
  await escribir('Tu respuesta', '4x^2+49'); await s('p4-error');
  await escribir('Tu respuesta', '4x^2+14x+14x+49'); await s('p4-sinjuntar');
  await escribir('Tu respuesta', '4x^2+28x+49', 2200); await s('p4-bien');
  await boton('Listo', 900).catch(() => {});
  // P5 · tú solo
  await sig(); await s('p5');
  await escribir('Sin paréntesis', '16x^2-9'); await s('p5-error');
  await escribir('Sin paréntesis', '16x^2-12x+9'); await s('p5-error2');
  await escribir('Sin paréntesis', '16x^2-24x+9', 1300); await s('p5-bien');
  await boton('Ver la ficha: cuadrado de un binomio', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
