// Recorrido de P14 de T7 (elegir la herramienta) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-pr14.cjs 320 [alto]   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2], h = +(process.argv[3] || 700);
  const dir = `/tmp/pr14/v${w}x${h}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: h } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-pr-a14-elegir-herramienta'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); const f = `/tmp/pr14/${w}x${h}-${String(k++).padStart(2,'0')}-${n}`; await p.screenshot({ path: `${f}.png`, fullPage: true }); await p.screenshot({ path: `${f}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (v, t = 1200) => { const c = p.getByLabel('Tu respuesta', { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  // P1 · predice y revela
  await s('p1');
  await boton('En las dos', 2400); await s('p1-pred');
  await p.waitForTimeout(1200); await s('p1-falla');
  await p.waitForTimeout(2400); await s('p1-inversa');
  await p.waitForTimeout(2200); await s('p1-cierre');
  // P2 · el diagrama, ejemplo completo
  await sig(); await s('p2');
  await boton('Siguiente pregunta', 1100); await s('p2-n2');
  await boton('Siguiente pregunta', 1100); await s('p2-n3');
  await boton('Siguiente pregunta', 1100); await s('p2-n4');
  await boton('Más minutos', 900); await s('p2-error');
  await boton('Menos minutos', 3200); await s('p2-salida');
  await p.waitForTimeout(1800); await s('p2-tabla');
  await p.waitForTimeout(2200); await s('p2-cierre');
  // P3 · contesta tú
  await sig(); await s('p3');
  await boton('Sí', 900); await s('p3-error');
  await boton('No', 1100); await s('p3-n2');
  await boton('Sí', 2000); await s('p3-salida');
  await escribir('815'); await s('p3-mal');
  await escribir('920', 2800); await s('p3-bien');
  // P4 · mezclados
  await sig(); await s('p4');
  await boton('Regla de tres inversa', 900); await s('p4-a-mal');
  await boton('Regla de tres directa', 1200); await s('p4-a-ok');
  await escribir('18', 2000); await s('p4-a-bien');
  await boton('Siguiente ficha', 1200); await s('p4-b');
  await boton('Conversión de unidades', 1200);
  await escribir('4.5'); await s('p4-b-mal');
  await escribir('4500', 2000); await s('p4-b-bien');
  await boton('Siguiente ficha', 1200); await s('p4-c');
  await boton('Razón (partes de un todo)', 1200);
  await escribir('20', 2600); await s('p4-c-bien');
  await boton('Ver la ficha: elegir la herramienta', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
