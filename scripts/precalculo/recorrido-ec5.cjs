// Recorrido de Q5 de T6 (despejar una fórmula) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-ec5.cjs 320   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const dir = `/tmp/ec5/v${w}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-ec-a05-despejar'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/ec5/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/ec5/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const paso = async (t = 1300) => { await p.getByRole('button', { name: 'Siguiente paso', exact: true }).click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · cada letra es un número
  await s('p1');
  await boton('Restar 300', 800); await s('p1-aviso');
  await boton('Dividir entre 300', 900); await s('p1-d300');
  await boton('Dividir entre 4', 1400); await s('p1-r');
  await boton('Hacer los mismos pasos con letras', 2200); await s('p1-letras');
  await p.waitForTimeout(2600); await s('p1-cierre');
  // P2 · a medias
  await sig(); await s('p2');
  await boton('r', 2000); await s('p2-error');
  await boton('r · t', 1700); await s('p2-bien');
  await boton('Dividir los dos lados entre P', 500); await s('p2-viaje');
  await p.waitForTimeout(2600); await s('p2-gato');
  await p.waitForTimeout(1800); await s('p2-cierre');
  // P3 · ejemplo completo
  await sig(); await s('p3');
  await paso(1500); await s('p3-pregunta');
  await boton('Restar F cambia un solo lado', 900); await s('p3-q2-error');
  await boton('F fue lo último que se le hizo a v · q', 1600); await s('p3-q2-bien');
  await paso(); await s('p3-vq'); await paso(); await s('p3-div'); await paso(); await s('p3-q'); await paso(); await s('p3-fin');
  await boton('Listo', 700);
  // P4 · falta un paso
  await sig(); await s('p4');
  await paso(); await s('p4-por2'); await paso(1500); await paso(1500); await s('p4-rosa'); await paso(1500); await s('p4-hueco');
  await escribir('Tu respuesta', '2p+a'); await s('p4-error');
  await escribir('Tu respuesta', '2p-a', 2400); await s('p4-bien');
  await paso(); await s('p4-b');
  await boton('Listo', 700);
  // P5 · tú solo
  await sig(); await s('p5');
  await escribir('Tu respuesta', 'I/r'); await s('p5-error');
  await escribir('Tu respuesta', 'I/r·t'); await s('p5-error2');
  await escribir('Tu respuesta', 'I/(r·t)', 1800); await s('p5-bien');
  await boton('Ver la ficha: despejar una variable', 900); await s('p5-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p5-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
