// Recorrido de P10 de T7 (cambio porcentual y puntos porcentuales) a un ancho dado: capturas + video.
// Uso: node scripts/precalculo/recorrido-pr10.cjs 320 [alto]   (con vite en --port 5199)
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2], h = +(process.argv[3] || 700);
  const dir = `/tmp/pr10/v${w}x${h}`;
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, recordVideo: { dir, size: { width: w, height: h } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-pr-a10-cambio-porcentual'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); const f = `/tmp/pr10/${w}x${h}-${String(k++).padStart(2,'0')}-${n}`; await p.screenshot({ path: `${f}.png`, fullPage: true }); await p.screenshot({ path: `${f}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  const boton = async (n, t = 600) => { await p.getByRole('button', { name: n, exact: typeof n === 'string' }).first().click(); await p.waitForTimeout(t); };
  const escribir = async (etq, v, t = 1200) => { const c = p.getByLabel(etq, { exact: true }).last(); await c.fill(v); await p.getByRole('button', { name: 'Comprobar', exact: true }).last().click(); await p.waitForTimeout(t); };
  const N = '\u00a0%';
  // P1 · predice y revela
  await s('p1');
  await boton(`Subió 2${N}`, 2400); await s('p1-error');
  await p.waitForTimeout(3000); await s('p1-tramo');
  await p.waitForTimeout(2600); await s('p1-cierre');
  // P2 · simulador
  await sig(); await s('p2');
  for (let i = 0; i < 8; i++) await boton('Subir ahora', 150);
  for (let i = 0; i < 8; i++) await boton('Subir antes', 150);
  await p.waitForTimeout(900); await s('p2-10-12');
  for (let i = 0; i < 8; i++) await boton('Subir ahora', 150);
  for (let i = 0; i < 8; i++) await boton('Subir antes', 150);
  await p.waitForTimeout(2200); await s('p2-18-20');
  await escribir('Tu respuesta', '16,7'); await s('p2-error');
  await escribir('Tu respuesta', '20', 2600); await s('p2-bien');
  // P3 · Teo
  await sig(); await s('p3');
  await boton('33,3 %, porque 3 ÷ 9 = 0,333'.replace(' %', N), 900); await s('p3-error');
  await boton('25 %, porque 3 ÷ 12 = 0,25'.replace(' %', N), 2800); await s('p3-bien');
  await p.waitForTimeout(3000); await s('p3-cierre');
  // P4 · tú solo + ficha
  await sig(); await s('p4');
  await escribir('Tu respuesta', '25'); await s('p4-error');
  await escribir('Tu respuesta', '20', 3200); await s('p4-bien');
  await boton('Ver la ficha: puntos porcentuales', 900); await s('p4-ficha');
  await p.evaluate(() => { const d = document.querySelector('dialog[open]'); if (d) d.scrollTop = d.scrollHeight; }); await p.waitForTimeout(500); await s('p4-ficha-abajo');
  await boton('Cerrar', 600);
  await p.getByRole('button', { name: 'Terminar', exact: true }).click(); await p.waitForTimeout(600); await s('fin');
  await ctx.close(); await b.close();
  console.log(errs.length ? errs.join('\n') : 'sin errores');
})();
