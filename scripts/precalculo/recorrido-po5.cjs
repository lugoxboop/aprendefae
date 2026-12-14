// Recorrido de P5 de T3 (suma por diferencia) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-po5.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/po5/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-po-a05-suma-por-diferencia'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/po5/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/po5/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const paso = async (t = 1000) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1000) => { const c = p.getByLabel(etq).last(); await c.fill(v); await c.press('Enter'); await p.waitForTimeout(t); };
  // P1 · la pancarta
  await s('p1');
  await boton('x² + 16', 900); await s('p1-error');
  await p.waitForTimeout(2600); await s('p1-pinta');
  await p.waitForTimeout(2000); await s('p1-corta');
  await p.waitForTimeout(2000); await s('p1-gira');
  await p.waitForTimeout(2000); await s('p1-esquina');
  await p.waitForTimeout(2200); await s('p1-fin');
  // P2 · simulador
  await sig(); await s('p2');
  await boton('Bajar número del binomio', 300);
  await boton('Cortar y girar', 7500); await s('p2-b1');
  for (let i = 0; i < 4; i++) await boton('Subir número del binomio', 300);
  await s('p2-cambio');
  await boton('Cortar y girar', 7500); await p.waitForTimeout(2200); await s('p2-pregunta');
  await boton('18', 900); await s('p2-error');
  await boton('81', 1800); await s('p2-bien');
  // P3 · ejemplo
  await sig(); await s('p3');
  await paso(1400); await s('p3-paso2');
  await paso(1400); await s('p3-paso3');
  await boton('Es (−3) · (−3): el −3 por sí mismo', 900); await s('p3-q3-error');
  await boton('Es 3 · (−3): un número por su opuesto', 900); await s('p3-q3-bien');
  await boton('Listo', 1200).catch(() => {}); await s('p3-fin');
  // P4 · falta el último paso
  await sig(); await s('p4');
  await paso(1400); await s('p4-paso2');
  await paso(1200); await s('p4-hueco');
  await escribir('Tu respuesta', 'x^4+36'); await s('p4-error');
  await escribir('Tu respuesta', 'x^4-6x^2+6x^2-36'); await s('p4-sinjuntar');
  await escribir('Tu respuesta', 'x^4-36', 2200); await s('p4-bien');
  await boton('Listo', 900).catch(() => {});
  // P5 · tú solo
  await sig(); await s('p5');
  await escribir('Sin paréntesis', '36x^2+1'); await s('p5-error');
  await escribir('Sin paréntesis', '36x^2-12x+1'); await s('p5-error2');
  await escribir('Sin paréntesis', '36x^2-1', 1300); await s('p5-bien');
  await boton('Ver la ficha: suma por diferencia', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
