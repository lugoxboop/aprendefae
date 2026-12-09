// Recorrido de los Aprender de Cálculo 1 como un estudiante (con un error típico cada uno).
// Uso: npx vite --port 5199 & ; node scripts/calculo-1-recorrido.cjs <ancho> [id|todos] [video]
// Mide: errores de consola, desborde horizontal y que cada pieza llegue a «Terminaste».
const { chromium } = require('playwright');
const fs = require('fs');
const ancho = +process.argv[2] || 320;
const solo = process.argv[3] && process.argv[3] !== 'todos' ? process.argv[3] : null;
const video = process.argv[4] === 'video';
const OUT = `/tmp/c1-recorrido/${ancho}`;
fs.mkdirSync(OUT, { recursive: true });

const sig = async (p) => { await p.locator('.mp-barra .c1-boton:not(.c1-boton-2)').click(); await p.waitForTimeout(450); };
const paso = async (p) => { await p.getByRole('button', { name: 'Siguiente paso' }).click(); await p.waitForTimeout(350); };
const op = async (p, t) => { await p.locator('.c1-opcion', { hasText: t }).first().click(); await p.waitForTimeout(400); };
const opN = async (p, n) => { await p.locator('.c1-pantalla .c1-opcion').nth(n).click(); await p.waitForTimeout(400); };
const esc = async (p, t) => { const i = p.locator('.c1-campo').last(); await i.fill(t); await p.getByRole('button', { name: 'Comprobar' }).last().click(); await p.waitForTimeout(700); };
const flechas = async (p, sel, tecla, n) => { const a = p.locator(sel).first(); await a.focus(); for (let k = 0; k < n; k++) { await p.keyboard.press(tecla); await p.waitForTimeout(90); } await p.waitForTimeout(250); };
const rango = async (p, v) => { await p.locator('input[type=range]').first().fill(String(v)); await p.waitForTimeout(400); };

const R = {
  'c1-des-a01-intervalos': async (p, s) => {
    await s('p1'); await flechas(p, '[role=slider]', 'ArrowRight', 6); await flechas(p, '[role=slider]', 'ArrowLeft', 2); await s('p1-listo'); await sig(p);
    await p.getByRole('button', { name: 'Más de 3' }).click(); await p.waitForTimeout(300); await s('p2-abierto');
    await p.getByRole('button', { name: 'Ver la definición' }).click(); await p.waitForTimeout(400); await s('p2-ficha'); await p.getByRole('button', { name: 'Cerrar' }).click(); await sig(p);
    await opN(p, 0); await s('p3-error'); await sig(p);
    await esc(p, '[40, 100]'); await s('p4-error'); await esc(p, '(40, 100]'); await s('p4-bien'); await sig(p);
  },
  'c1-des-a02-desigualdad-lineal': async (p, s) => {
    await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await s('p1-fin'); await sig(p);
    await paso(p); await paso(p); await esc(p, 'x<18'); await s('p2-error'); await esc(p, 'x<6'); await s('p2-bien'); await sig(p);
    await paso(p); await esc(p, '6'); await s('p3-error'); await esc(p, '-4'); await p.waitForTimeout(500); await paso(p); await esc(p, 'x ≥ −2'); await s('p3-bien'); await sig(p);
    await esc(p, 'x<3'); await s('p4-error'); await esc(p, '(3, ∞)'); await s('p4-bien'); await sig(p); await s('p5'); await sig(p);
  },
  'c1-des-a03-signo': async (p, s) => {
    await opN(p, 0); await s('p1-prediccion'); await p.getByRole('button', { name: /Multiplicar por −1/ }).click(); await p.waitForTimeout(400); await s('p1-viaje'); await p.waitForTimeout(800); await s('p1-revelado'); await sig(p);
    await rango(p, -1.5); await s('p2-negativo'); await sig(p);
    await paso(p); await opN(p, 2); await s('p3-error'); await opN(p, 0); await s('p3-bien'); await sig(p); await s('p4'); await p.getByRole('button', { name: 'Visto' }).click(); await sig(p);
    await esc(p, 'm>20'); await s('p5-error'); await esc(p, 'm<20'); await s('p5-bien'); await sig(p);
  },
  'c1-des-a04-doble': async (p, s) => {
    await paso(p); await opN(p, 1); await opN(p, 0); await paso(p); await paso(p); await s('p1-fin'); await sig(p);
    await paso(p); await paso(p); await paso(p); await esc(p, '(-2, 1]'); await s('p2-error'); await esc(p, '[-2, 1)'); await s('p2-bien'); await sig(p);
    await esc(p, '(8, 28)'); await s('p3-error'); await esc(p, '(2, 7)'); await s('p3-bien'); await sig(p);
  },
  'c1-des-a05-polinomial': async (p, s) => {
    await opN(p, 0); await s('p1-error'); await sig(p);
    await flechas(p, '[role=slider]', 'ArrowRight', 5); await s('p2-medio'); await flechas(p, '[role=slider]', 'ArrowRight', 5); await s('p2-der'); await sig(p);
    await paso(p); await paso(p); await opN(p, 0); await paso(p); await s('p3-tabla'); await paso(p); await esc(p, '[-2, 3]'); await s('p3-error'); await esc(p, '(-∞,-2] ∪ [3,∞)'); await s('p3-bien'); await sig(p);
    await esc(p, 'x<4'); await s('p4-error'); await esc(p, '(0, 4)'); await s('p4-bien'); await sig(p);
  },
  'c1-des-a06-racional': async (p, s) => {
    await opN(p, 0); await s('p1-error'); await sig(p);
    for (let k = 0; k < 5; k++) { await p.getByRole('button', { name: /^Probar/ }).click(); await p.waitForTimeout(300); if (k === 2) await s('p2-medio'); }
    await s('p2-fin'); await sig(p);
    await esc(p, 'x<0'); await s('p3-error'); await esc(p, '(0, 2)'); await s('p3-bien'); await sig(p);
  },
  'c1-des-a07-valor-absoluto': async (p, s) => {
    await flechas(p, '[role=slider]', 'ArrowRight', 8); await s('p1'); await sig(p);
    await flechas(p, '[role=slider]', 'ArrowRight', 1); await s('p2'); await sig(p);
    await opN(p, 0); await s('p3-error'); await p.getByRole('button', { name: 'Ver la definición' }).click(); await p.waitForTimeout(400); await s('p3-ficha'); await p.getByRole('button', { name: 'Cerrar' }).click(); await sig(p);
    await esc(p, '4'); await s('p4-error'); await esc(p, '2'); await s('p4-bien'); await sig(p);
  },
  'c1-des-a08-valor-absoluto-desigualdad': async (p, s) => {
    await opN(p, 0); await s('p1-error'); await sig(p);
    await paso(p); await opN(p, 0); await paso(p); await paso(p); await s('p2-fin'); await sig(p);
    await opN(p, 0); await s('p3-error'); await sig(p);
    await paso(p); await paso(p); await esc(p, '(-4, 6)'); await s('p4-error'); await esc(p, '(-2, 3)'); await s('p4-bien'); await sig(p);
    await esc(p, '(41, 49)'); await s('p5-error'); await esc(p, '(-∞, 41) ∪ (49, ∞)'); await s('p5-bien'); await sig(p);
  },
  'c1-des-a09-estrategia': async (p, s) => {
    for (const t of ['valor absoluto', 'denominador', 'x²', 'lineal']) { await p.locator('.c1-arbol button', { hasText: t }).click(); await p.waitForTimeout(250); }
    await s('p1'); await sig(p);
    await p.locator('.c1-opcion', { hasText: 'Lineal' }).click(); await p.waitForTimeout(250); await s('p2-error');
    const resp = ['Racional', 'Lineal', 'Valor absoluto', 'Polinomial'];
    for (let k = 0; k < 4; k++) { await p.locator('.c1-opcion', { hasText: resp[k] }).click(); await p.waitForTimeout(250); if (k === 0) await s('p2-bien'); await p.locator('.c1-pantalla .c1-boton-2').click(); await p.waitForTimeout(250); }
    await s('p2-fin'); await sig(p);
  },
  'c1-rec-a01-plano-distancia': async (p, s) => {
    await s('p1'); await flechas(p, '[role=group][aria-label^=colegio]', 'ArrowUp', 2); await s('p1-movido'); await sig(p);
    await esc(p, '7'); await s('p2-error'); await esc(p, '5'); await s('p2-bien'); await sig(p);
  },
  'c1-rec-a02-pendiente': async (p, s) => {
    await s('p1'); await flechas(p, '[role=group][aria-label^="punto B"]', 'ArrowDown', 4); await s('p1-baja'); await flechas(p, '[role=group][aria-label^="punto B"]', 'ArrowUp', 6); await s('p1-sube'); await sig(p);
    await opN(p, 1); await s('p2-error'); await sig(p);
    await esc(p, '1/3'); await s('p3-error'); await esc(p, '3'); await s('p3-bien'); await sig(p);
  },
  'c1-rec-a03-punto-pendiente': async (p, s) => {
    await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await s('p1-fin'); await sig(p);
    await paso(p); await esc(p, 'y-3=2(x+1)'); await s('p2-error'); await esc(p, 'y − 3 = 2(x − 1)'); await s('p2-bien'); await sig(p);
    await esc(p, 'y-25=4(x+3)'); await s('p3-error'); await esc(p, 'y = 4x + 13'); await s('p3-bien'); await sig(p);
  },
  'c1-rec-a04-pendiente-interseccion': async (p, s) => {
    await rango(p, -1.5); await p.locator('input[type=range]').nth(1).fill('3'); await p.waitForTimeout(400); await s('p1'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await esc(p, 'y=12x+2'); await s('p3-error'); await esc(p, 'y=2x+12'); await s('p3-bien'); await sig(p);
  },
  'c1-rec-a05-paralelas-perpendiculares': async (p, s) => {
    await opN(p, 0); await s('p1-prediccion'); await p.getByRole('button', { name: /Girar/ }).click(); await p.waitForTimeout(500); await s('p1-revelado'); await sig(p);
    await p.getByRole('button', { name: 'Perpendicular' }).click(); await p.waitForTimeout(300); await p.getByRole('button', { name: 'm₁ = 3' }).click(); await p.waitForTimeout(300); await s('p2'); await sig(p);
    await esc(p, '-3/4'); await s('p3-error'); await esc(p, '−4/3'); await s('p3-bien'); await sig(p);
  },
  'c1-rec-a06-modelo-lineal': async (p, s) => {
    await opN(p, 1); await s('p1-error'); await opN(p, 0); await p.waitForTimeout(300); await p.locator('.c1-pantalla .c1-opcion').nth(3).click(); await p.waitForTimeout(300); await s('p1-bien'); await sig(p);
    await esc(p, '15'); await s('p2-error'); await esc(p, '55'); await s('p2-bien'); await sig(p);
    await s('p3'); await p.getByRole('button', { name: 'Entendido' }).click(); await sig(p);
  },
};

(async () => {
  const b = await chromium.launch();
  const ids = solo ? [solo] : Object.keys(R);
  const filas = [];
  for (const id of ids) {
    const ctx = await b.newContext({ viewport: { width: ancho, height: 740 }, deviceScaleFactor: 2, ...(video ? { recordVideo: { dir: `${OUT}/video`, size: { width: ancho, height: 740 } } } : {}) });
    const p = await ctx.newPage();
    const errs = []; let desborde = 0;
    p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); }); p.on('pageerror', (e) => errs.push(String(e)));
    await p.goto(`http://localhost:5199/piloto-calculo/#${id}`); await p.waitForTimeout(1600);
    let n = 0;
    const s = async (nombre) => { n++; desborde = Math.max(desborde, await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)); await p.screenshot({ path: `${OUT}/${id}__${String(n).padStart(2, '0')}-${nombre}.png`, fullPage: true }); };
    let fallo = null;
    try { await R[id](p, s); } catch (e) { fallo = e.message.split('\n')[0]; await s('FALLO'); }
    const termino = await p.getByText('Terminaste').count() > 0;
    filas.push({ id, termino, errores: errs.length, desborde, fallo });
    await ctx.close();
  }
  await b.close();
  console.table(filas);
  fs.writeFileSync(`${OUT}/resultado.json`, JSON.stringify(filas, null, 2));
})();
