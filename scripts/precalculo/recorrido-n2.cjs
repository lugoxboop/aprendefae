// Recorrido de N2 (operaciones con signos) a un ancho dado: capturas + video. Uso: node scripts/precalculo/recorrido-n2.cjs 320
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir: `/tmp/n2/v${w}`, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-nre-a02-signos'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/n2/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/n2/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  await s('p1');
  await p.getByRole('button', { name: /^2 millones/ }).click(); await p.waitForTimeout(500); await s('p1-error');
  await p.getByRole('button', { name: /^8 millones/ }).click(); await p.waitForTimeout(500);
  await sig(); await s('p2');
  await p.getByRole('button', { name: 'Subir lo que se suma' }).click(); await p.waitForTimeout(500); await s('p2-mas1');
  await p.getByRole('button', { name: 'Bajar lo que se suma' }).click(); await p.waitForTimeout(150);
  for (let i = 0; i < 5; i++) { await p.getByRole('button', { name: 'Bajar lo que se suma' }).click(); await p.waitForTimeout(250); }
  await p.waitForTimeout(500); await s('p2-menos5');
  await sig(); await s('p3');
  await p.getByRole('button', { name: 'Restar −3' }).click(); await p.waitForTimeout(600); await s('p3-resta-neg');
  await p.getByRole('button', { name: 'Siguiente paso' }).click(); await p.waitForTimeout(900); await s('p3-paso2');
  await p.getByRole('button', { name: 'Siguiente paso' }).click(); await p.waitForTimeout(900); await s('p3-paso3');
  await p.getByRole('button', { name: 'Restar 3', exact: true }).click(); await p.waitForTimeout(600); await s('p3-bien');
  await p.getByRole('button', { name: 'Ver la definición' }).click(); await p.waitForTimeout(500); await s('p3-ficha');
  await p.getByRole('button', { name: 'Cerrar' }).click(); await p.waitForTimeout(300);
  await sig(); await s('p4');
  for (let i = 0; i < 3; i++) { await p.getByRole('button', { name: 'Bajar una fila', exact: true }).click(); await p.waitForTimeout(500); }
  await s('p4-pregunta');
  await p.getByRole('button', { name: /^−2, porque/ }).click(); await p.waitForTimeout(500); await s('p4-error');
  await p.getByRole('button', { name: /^2, porque/ }).click(); await p.waitForTimeout(600); await s('p4-revela');
  await p.getByRole('button', { name: 'Bajar una fila más' }).click(); await p.waitForTimeout(600); await s('p4-bien');
  await p.getByRole('button', { name: 'Ver la definición' }).click(); await p.waitForTimeout(500); await s('p4-ficha');
  await p.getByRole('button', { name: 'Cerrar' }).click(); await p.waitForTimeout(800);
  await ctx.close(); await b.close();
  console.log(w, errs.length ? errs.join('\n') : 'sin errores');
})();
