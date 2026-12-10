const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir: `/tmp/n1/v${w}`, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-nre-a01-enteros'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/n1/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente' }).click(); await p.waitForTimeout(700); };
  await s('p1');
  await p.getByRole('button', { name: /−8 millones, porque/ }).click(); await p.waitForTimeout(500); await s('p1-error');
  await sig(); await s('p2'); await p.screenshot({ path: `/tmp/n1/${w}-ventana-p2.png` });
  for (let i = 0; i < 8; i++) { await p.getByRole('button', { name: 'Bajar el saldo' }).click(); await p.waitForTimeout(150); }
  await p.waitForTimeout(500); await s('p2-menos8');
  await p.getByRole('button', { name: 'Subir el saldo' }).click(); await p.waitForTimeout(600); await s('p2-menos7-rotulos');
  await p.getByRole('button', { name: 'Subir el saldo' }).click(); await p.waitForTimeout(600); await s('p2-menos6-rotulos');
  const r = p.locator('input[type=range]'); await r.focus();
  for (let i = 0; i < 4; i++) { await p.keyboard.press('ArrowRight'); await p.waitForTimeout(150); }
  await p.waitForTimeout(600); await s('p2-menos2');
  await sig(); await s('p3');
  await p.getByRole('button', { name: '−2', exact: true }).click(); await p.waitForTimeout(400); await s('p3-error');
  for (const n of ['−8', '−2', '3', '5']) { await p.getByRole('button', { name: n, exact: true }).click(); await p.waitForTimeout(500); }
  await s('p3-bien');
  await p.getByRole('button', { name: 'Ver la definición' }).click(); await p.waitForTimeout(500); await s('p3-ficha');
  await p.getByRole('button', { name: 'Cerrar' }).click(); await p.waitForTimeout(300);
  await sig(); await s('p4'); await p.screenshot({ path: `/tmp/n1/${w}-ventana-p4.png` });
  for (let i = 0; i < 3; i++) { await p.getByRole('button', { name: 'Bajar el saldo' }).click(); await p.waitForTimeout(150); }
  await p.getByRole('button', { name: 'Marcar este saldo' }).click(); await p.waitForTimeout(400); await s('p4-error');
  for (let i = 0; i < 2; i++) { await p.getByRole('button', { name: 'Bajar el saldo' }).click(); await p.waitForTimeout(150); }
  await p.getByRole('button', { name: 'Marcar este saldo' }).click(); await p.waitForTimeout(300);
  await p.getByRole('button', { name: 'Subir el saldo' }).click(); await p.waitForTimeout(600); await s('p4-menos4-rotulos');
  await p.getByRole('button', { name: 'Bajar el saldo' }).click(); await p.waitForTimeout(150);
  for (let i = 0; i < 10; i++) { await p.getByRole('button', { name: 'Subir el saldo' }).click(); await p.waitForTimeout(120); }
  await p.getByRole('button', { name: 'Marcar este saldo' }).click(); await p.waitForTimeout(600); await s('p4-bien');
  await p.getByRole('button', { name: 'Ver la definición' }).click(); await p.waitForTimeout(500); await s('p4-ficha');
  await p.getByRole('button', { name: 'Cerrar' }).click(); await p.waitForTimeout(800);
  await ctx.close(); await b.close();
  console.log(w, errs.length ? errs.join('\n') : 'sin errores');
})();
