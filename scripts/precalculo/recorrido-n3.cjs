// Recorrido de N3 (potenciación y radicación) a un ancho dado: capturas + video. Uso: node scripts/precalculo/recorrido-n3.cjs 320
const { chromium } = require('playwright');
(async () => {
  const w = +process.argv[2];
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: w, height: 700 }, deviceScaleFactor: 1, recordVideo: { dir: `/tmp/n3/v${w}`, size: { width: w, height: 700 } } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  p.on('pageerror', e => errs.push(String(e)));
  await p.goto('http://localhost:5199/piloto-precalculo/#pc-nre-a03-potencias'); await p.waitForTimeout(1500);
  let k = 0; const s = async (n) => { const o = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth); if (o) errs.push(`desborde en ${n}`); await p.screenshot({ path: `/tmp/n3/${w}-${String(k++).padStart(2,'0')}-${n}.png`, fullPage: true }); await p.screenshot({ path: `/tmp/n3/${w}-${String(k-1).padStart(2,'0')}-${n}-ventana.png` }); };
  const sig = async () => { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(700); };
  await s('p1');
  await p.getByRole('button', { name: /^6, porque/ }).click(); await p.waitForTimeout(500); await s('p1-error');
  await p.getByRole('button', { name: /^8, porque/ }).click(); await p.waitForTimeout(500);
  await sig(); await s('p2');
  for (let i = 0; i < 2; i++) { await p.getByRole('button', { name: 'Subir las rondas' }).click(); await p.waitForTimeout(600); }
  await s('p2-ronda3');
  await p.getByRole('button', { name: 'Subir los reenvíos' }).click(); await p.waitForTimeout(700); await s('p2-base3');
  await sig(); await s('p3');
  await p.getByRole('button', { name: /^9, porque menos/ }).click(); await p.waitForTimeout(700); await s('p3-error');
  await p.getByRole('button', { name: 'Siguiente paso' }).click(); await p.waitForTimeout(900); await s('p3-paso2');
  await p.getByRole('button', { name: 'Siguiente paso' }).click(); await p.waitForTimeout(900); await s('p3-paso3');
  await p.getByRole('button', { name: /^−9, porque el paréntesis/ }).click(); await p.waitForTimeout(500); await s('p3-q3-error');
  await p.getByRole('button', { name: /^9, porque la base/ }).click(); await p.waitForTimeout(500);
  await p.getByRole('button', { name: 'Listo' }).click(); await p.waitForTimeout(900); await s('p3-bien');
  await sig(); await s('p4');
  for (let i = 0; i < 3; i++) { await p.getByRole('button', { name: 'Subir el lado' }).click(); await p.waitForTimeout(500); }
  await p.waitForTimeout(400); await s('p4-lado5');
  await sig(); await s('p5');
  await p.getByRole('button', { name: /^7, porque/ }).click(); await p.waitForTimeout(800); await s('p5-error');
  await p.getByRole('button', { name: 'Juntar las baldosas' }).click(); await p.waitForTimeout(1600); await s('p5-junto');
  await p.getByRole('button', { name: 'Ver la definición' }).click(); await p.waitForTimeout(500); await s('p5-ficha');
  await p.getByRole('button', { name: 'Cerrar' }).click(); await p.waitForTimeout(800);
  const fin = await p.getByRole('button', { name: 'Terminar' }).isEnabled(); if (!fin) errs.push('Terminar no se activa');
  await ctx.close(); await b.close();
  console.log(w, errs.length ? errs.join('\n') : 'sin errores');
})();
