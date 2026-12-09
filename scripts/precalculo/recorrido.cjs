// Uso: npm run dev (puerto 5199: npx vite --port 5199) y luego: node scripts/precalculo/recorrido.cjs 320 [id] [video]
// Recorre las 19 piezas del piloto como un estudiante (con un error típico cada una), mide desborde y errores de consola.
// Recorre cada pieza como un estudiante (incluye un error típico) y guarda capturas por pantalla.
const { chromium } = require('playwright');
const ancho = +process.argv[2] || 320;
const soloId = process.argv[3];
const video = process.argv[4] === 'video';
const R = {
  'fu26-b0-igualdad': async (p, s) => {
    await escribir(p, '5'); await s('p1-error');
    await sig(p);
    for (let i = 0; i < 2; i++) await p.getByRole('button', { name: /Bajar/ }).click(), await p.waitForTimeout(500);
    await s('p2-nivelada'); await sig(p); await s('p3');
    await p.getByRole('button', { name: 'Ver la definición' }).click(); await p.waitForTimeout(500); await s('p3-ficha');
    await p.getByRole('button', { name: 'Cerrar' }).click(); await sig(p);
    for (let i = 0; i < 3; i++) await p.getByRole('button', { name: /Subir/ }).click(), await p.waitForTimeout(350);
    await p.getByRole('button', { name: 'x+3 = 2x' }).click().catch(()=>{});
    await p.locator('button[aria-pressed]').nth(1).click(); await p.waitForTimeout(600); await s('p4-ecuacion');
  },
  'pc26-fac-a01-que-es': async (p, s) => {
    await s('p1-inicio');
    await p.getByRole('button', { name: /Subir lado izquierdo/ }).click(); await p.waitForTimeout(900); await s('p1-cierra');
    await sig(p); await s('p2-area');
    await p.getByRole('button', { name: 'Factorizar' }).click(); await p.waitForTimeout(250); await s('p2-viajando'); await p.waitForTimeout(900); await s('p2-lados');
    await p.getByRole('button', { name: 'Desarrollar' }).click(); await p.waitForTimeout(1000);
    await sig(p);
    for (let i = 0; i < 3; i++) await p.getByRole('button', { name: /Subir/ }).click(), await p.waitForTimeout(250);
    await s('p3'); await sig(p);
    await escribir(p, '(x+1)(x+6)'); await s('p4-error');
    await escribir(p, '(x+2)(x+3)'); await p.waitForTimeout(900); await s('p4-bien');
  },
  'pc26-fac-a02-factor-comun': async (p, s) => {
    await s('p1-paso1');
    await paso(p); await p.waitForTimeout(250); await s('p1-paso2-viaje'); await p.waitForTimeout(800); await s('p1-paso2');
    await paso(p); await p.waitForTimeout(800); await s('p1-paso3');
    await p.getByRole('button', { name: /siempre se saca la x/ }).click(); await s('p1-autoexp-error');
    await p.getByRole('button', { name: /lo más grande/ }).click();
    await paso(p); await p.waitForTimeout(800); await s('p1-paso4');
    await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await paso(p); await paso(p); await s('p2-hueco');
    await escribir(p, '4(x)'); await s('p2-error-Eb');
    await escribir(p, '4(x+1)'); await p.waitForTimeout(1600); await s('p2-bien');
    await paso(p); await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await paso(p); await escribir(p, '5x'); await s('p3-error');
    await escribir(p, '5x^2'); await p.waitForTimeout(1600);
    await paso(p); await escribir(p, '5x(2x^2-3x)'); await s('p3-a-medias');
    await escribir(p, '5x²(2x−3)'); await p.waitForTimeout(1600); await s('p3-bien');
    await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await escribir(p, '-2x(x+4)'); await s('p4-error-Ei');
    await escribir(p, '-2x(x-4)'); await s('p4-bien');
  },
  'pc26-fac-a05-tcp': async (p, s) => {
    await escribir(p, 'x^2+9'); await s('p1-error-Ea');
    await sig(p); await s('p2-esquinas');
    await p.getByRole('button', { name: 'Llenar los huecos' }).click(); await p.waitForTimeout(900); await s('p2-tiras');
    await p.getByRole('button', { name: 'Juntar las franjas' }).click(); await p.waitForTimeout(250); await s('p2-juntando'); await p.waitForTimeout(800); await s('p2-juntas');
    await sig(p); await paso(p); await p.waitForTimeout(700); await paso(p); await p.waitForTimeout(700); await s('p3-medio');
    await p.getByRole('button', { name: /dos franjas iguales/ }).click(); await paso(p); await p.waitForTimeout(800); await s('p3-final');
    await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await escribir(p, '(x+3)^2'); await s('p4-error');
    await escribir(p, '(x-3)^2'); await s('p4-bien');
  },
  'pc26-fac-a03-agrupacion': async (p, s) => {
    await paso(p); await p.waitForTimeout(700); await s('p1-grupos');
    await paso(p); await p.waitForTimeout(250); await s('p1-viaje'); await p.waitForTimeout(700); await s('p1-comun');
    await p.getByRole('button', { name: /todavía es una suma/ }).click();
    await paso(p); await p.waitForTimeout(250); await s('p1-final-viaje'); await p.waitForTimeout(800); await s('p1-final');
    await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await paso(p); await paso(p); await escribir(p, 'x^2(x-3)+4(x-3)'); await s('p2-intermedio');
    await escribir(p, '(x-3)(x^2+4)'); await p.waitForTimeout(1600); await s('p2-bien');
    await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await paso(p); await escribir(p, '-5(x-1)'); await s('p3-signo');
    await escribir(p, '-5(x+1)'); await p.waitForTimeout(1600); await paso(p);
    await escribir(p, '(x+1)(x^2-5)'); await p.waitForTimeout(1600); await s('p3-bien');
  },
  'pc26-fac-a04-dif-cuadrados': async (p, s) => {
    await escribir(p, '(x-3)^2'); await s('p1-intento');
    await sig(p); await s('p2-cuadrado');
    await p.getByRole('button', { name: 'Quitar la esquina' }).click(); await p.waitForTimeout(800); await s('p2-sin-esquina');
    await p.getByRole('button', { name: 'Cortar y girar' }).click(); await p.waitForTimeout(350); await s('p2-girando'); await p.waitForTimeout(900); await s('p2-rectangulo');
    await sig(p); await p.getByRole('button', { name: /Sí: \(x \+ 3\)\(x − 3\)/ }).click(); await s('p3-error');
    await p.getByRole('button', { name: /No: \(x/ }).click(); await sig(p);
    await escribir(p, '(4x+5)(4x-5)'); await s('p4-error');
    await escribir(p, '(2x+5)(2x-5)'); await s('p4-bien');
  },
  'pc26-fac-a06-trinomio-simple': async (p, s) => {
    await s('p1-inicio');
    await p.getByRole('button', { name: 'Subir primer número' }).click(); await p.waitForTimeout(200);
    await p.getByRole('button', { name: 'Subir primer número' }).click(); await p.waitForTimeout(200);
    await p.getByRole('button', { name: 'Subir segundo número' }).click(); await p.waitForTimeout(200);
    await p.getByRole('button', { name: 'Subir segundo número' }).click(); await p.waitForTimeout(800); await s('p1-cierra');
    await sig(p); await paso(p); await s('p2-pares');
    await p.getByRole('button', { name: /^3 y −5/ }).click(); await paso(p); await p.waitForTimeout(800);
    await p.getByRole('button', { name: 'Listo' }).click(); await p.waitForTimeout(400); await s('p2-tabla');
    await sig(p); await escribir(p, '(x-4)(x+3)'); await s('p3-error');
    await escribir(p, '(x+4)(x-3)'); await s('p3-bien');
  },
  'pc26-fac-a07-trinomio-ac': async (p, s) => {
    await paso(p); await p.waitForTimeout(700); await paso(p); await p.waitForTimeout(250); await s('p1-partiendo'); await p.waitForTimeout(700); await s('p1-partido');
    await p.getByRole('button', { name: /multiplican a·c/ }).click();
    await paso(p); await p.waitForTimeout(800); await s('p1-grupos'); await paso(p); await p.waitForTimeout(800); await s('p1-final');
    await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await paso(p); await paso(p); await paso(p); await escribir(p, '(3x+2)(x+4)'); await s('p2-error');
    await escribir(p, '(3x+4)(x+2)'); await p.waitForTimeout(1600); await s('p2-bien');
    await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await escribir(p, '(2x-1)(3x+2)'); await s('p3-error');
    await escribir(p, '(2x+1)(3x-2)'); await s('p3-bien');
  },
  'pc26-fac-a08-cubos': async (p, s) => {
    await p.getByRole('button', { name: /Sí: es como/ }).click(); await s('p1-error');
    await p.getByRole('button', { name: /No: con x = 1/ }).click(); await p.getByRole('button', { name: 'Subir x' }).click(); await s('p1-prueba');
    await sig(p); await paso(p); await p.waitForTimeout(700); await paso(p); await p.waitForTimeout(800); await s('p2-formula');
    await p.getByRole('button', { name: /ningún par/ }).click(); await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await escribir(p, '(x-3)^3'); await s('p3-error'); await escribir(p, '(x-3)(x^2+3x+9)'); await s('p3-bien');
  },
  'pc26-fac-a09-estrategia': async (p, s) => {
    await p.getByRole('button', { name: 'Sí: 2.' }).click(); await s('p1-q1');
    await paso(p); await p.waitForTimeout(700); await p.getByRole('button', { name: /Diferencia de cuadrados: x/ }).click();
    await paso(p); await p.waitForTimeout(800); await p.getByRole('button', { name: 'Sí: x + 2.' }).click(); await s('p1-q3-error');
    await p.getByRole('button', { name: /No: quedan/ }).click(); await p.getByRole('button', { name: 'Listo' }).click(); await s('p1-fin');
    await sig(p); await p.getByRole('button', { name: 'Sí: x.' }).click(); await paso(p); await p.waitForTimeout(700);
    await p.getByRole('button', { name: /Dos números/ }).click(); await paso(p); await p.waitForTimeout(800);
    await p.getByRole('button', { name: /No: todos/ }).click(); await s('p2-fin'); await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await p.locator('input.pc-campo').nth(0).fill('3(x^2-9)'); await p.getByRole('button', { name: 'Comprobar' }).nth(0).click(); await p.waitForTimeout(300); await s('p3-amedias');
    await p.locator('input.pc-campo').nth(0).fill('3(x+3)(x-3)'); await p.getByRole('button', { name: 'Comprobar' }).nth(0).click();
    await p.locator('input.pc-campo').nth(1).fill('x^2+25'); await p.getByRole('button', { name: 'Comprobar' }).nth(1).click(); await p.waitForTimeout(300); await s('p3-bien');
  },
  'pc26-fac-a10-producto-cero': async (p, s) => {
    await escribir(p, '5'); await s('p1-error'); await escribir(p, '2'); await s('p1-bien');
    await sig(p); await s('p2-ocho');
    for (let i = 0; i < 3; i++) await p.getByRole('button', { name: 'Bajar x' }).click(), await p.waitForTimeout(200);
    await p.waitForTimeout(500); await s('p2-cinco');
    for (let i = 0; i < 5; i++) await p.getByRole('button', { name: 'Bajar x' }).click(), await p.waitForTimeout(150);
    await p.waitForTimeout(500); await s('p2-cero');
    await sig(p); await p.getByRole('button', { name: /x puede ser 0/ }).click(); await paso(p); await p.waitForTimeout(250); await s('p3-cruza'); await p.waitForTimeout(700); await s('p3-cero');
    await paso(p); await p.waitForTimeout(700); await paso(p); await p.waitForTimeout(800); await s('p3-soluciones');
    await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await escribir(p, '(x-2)(x-3)'); await p.locator('input.pc-campo').nth(1).fill('3'); await p.getByRole('button', { name: 'Comprobar' }).nth(1).click(); await p.waitForTimeout(300); await s('p4-bien');
  },
  'pc26-fac-a11-fracciones': async (p, s) => {
    await p.getByRole('button', { name: /Sí: se tacha/ }).click(); await p.getByRole('button', { name: 'Subir x' }).click(); await p.waitForTimeout(300); await s('p1-prueba');
    await sig(p); await s('p2'); await sig(p);
    await p.getByRole('button', { name: 'Siguiente paso' }).click(); await p.waitForTimeout(250); await s('p3-viaje'); await p.waitForTimeout(700); await s('p3-factor');
    await p.getByRole('button', { name: 'Siguiente paso' }).click(); await p.waitForTimeout(800); await p.getByRole('button', { name: /haría 0/ }).click(); await s('p3-final');
    await sig(p); await escribir(p, 'x^2+5x+3'); await s('p4-error'); await escribir(p, 'x+3'); await s('p4-bien');
  },
  'fu26-b1-variable': async (p, s) => {
    await p.getByRole('button', { name: 'Subir x' }).click(); await p.getByRole('button', { name: 'Subir x' }).click(); await s('p1');
    await sig(p); await p.getByRole('button', { name: 'Términos' }).click(); await p.waitForTimeout(300); await s('p2-terminos');
    await p.getByRole('button', { name: 'Coeficientes' }).click(); await p.waitForTimeout(500); await s('p2-coef');
  },
  'fu26-b2-equivalencia': async (p, s) => {
    await p.getByRole('button', { name: 'Sí, son equivalentes.' }).click(); await s('p1-cero');
    await p.getByRole('button', { name: 'Subir x' }).click(); await p.waitForTimeout(300); await s('p1-uno');
    await sig(p); await s('p2');
  },
  'fu26-b3-distributiva': async (p, s) => {
    await s('p1'); await p.getByRole('button', { name: 'Distribuir' }).click(); await p.waitForTimeout(250); await s('p1-viaje'); await p.waitForTimeout(700); await s('p1-dist');
    await sig(p); await escribir(p, '4x+5'); await s('p2-error'); await escribir(p, '4x+20'); await s('p2-bien');
  },
  'fu26-b4-potencias': async (p, s) => {
    await paso(p); await p.waitForTimeout(250); await s('p1-viaje'); await p.waitForTimeout(700); await s('p1-cuenta');
    await paso(p); await p.waitForTimeout(800); await p.getByRole('button', { name: /Se multiplican/ }).click(); await s('p1-error');
    await p.getByRole('button', { name: /se cuentan/ }).click(); await p.getByRole('button', { name: 'Listo' }).click(); await sig(p);
    await p.getByRole('button', { name: 'Subir x' }).click(); await s('p2');
  },
  'fu26-b5-signos': async (p, s) => {
    await s('p1-1'); await paso(p); await p.waitForTimeout(800); await s('p1-2'); await paso(p); await p.waitForTimeout(800); await s('p1-3');
    await p.getByRole('button', { name: 'Listo' }).click(); await sig(p); await escribir(p, '-x-3'); await s('p2-error'); await escribir(p, '-x+3'); await s('p2-bien');
  },
  'fu26-b6-binomios': async (p, s) => {
    await p.getByRole('button', { name: 'Subir número de arriba' }).click(); await p.getByRole('button', { name: 'Subir número del lado' }).click(); await p.waitForTimeout(500); await s('p1');
    await sig(p); await escribir(p, 'x^2+4'); await s('p2-error'); await escribir(p, 'x^2+5x+4'); await s('p2-bien');
  },
  'fu26-b7-factores': async (p, s) => {
    await s('p1-cinco'); await p.getByRole('button', { name: 'Bajar ancho' }).click(); await p.waitForTimeout(700); await s('p1-cuatro');
    await p.getByRole('button', { name: 'Bajar ancho' }).click(); await p.getByRole('button', { name: 'Bajar ancho' }).click(); await p.waitForTimeout(700); await s('p1-dos');
    await sig(p); await escribir(p, '36'); await s('p2-error'); await escribir(p, '6'); await s('p2-bien');
  },
};
async function escribir(p, t) { const c = p.locator('input.pc-campo'); await c.fill(t); await p.getByRole('button', { name: 'Comprobar' }).click(); await p.waitForTimeout(300); }
async function sig(p) { await p.getByRole('button', { name: 'Siguiente', exact: true }).click(); await p.waitForTimeout(500); }
async function paso(p) { await p.getByRole('button', { name: 'Siguiente paso' }).click(); await p.waitForTimeout(150); }
(async () => {
  const b = await chromium.launch();
  for (const [id, fn] of Object.entries(R)) {
    if (soloId && id !== soloId) continue;
    const ctx = await b.newContext({ viewport: { width: ancho, height: 700 }, deviceScaleFactor: 1, reducedMotion: process.env.RM ? 'reduce' : 'no-preference', ...(video ? { recordVideo: { dir: `/tmp/pc/video-${ancho}`, size: { width: ancho, height: 700 } } } : {}) });
    const p = await ctx.newPage();
    if (video) { const o = p.waitForTimeout.bind(p); p.waitForTimeout = (ms) => o(ms * 2.2); }
    const errs = [];
    p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
    p.on('console', m => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)); });
    await p.goto('http://localhost:5199/piloto-precalculo/' + (process.env.CLARO ? '?claro=1' : '') + '#' + id); await p.waitForTimeout(700);
    let n = 0; const anchos = [];
    const s = async (nom) => { n++; anchos.push(await p.evaluate(() => document.documentElement.scrollWidth)); if (!video) await p.screenshot({ path: `/tmp/pc/${id.split('-').slice(1,3).join('')}-${ancho}-${String(n).padStart(2,'0')}-${nom}.png`, fullPage: true }); };
    try { await p.waitForTimeout(video ? 600 : 0); await fn(p, s); if (video) await p.waitForTimeout(900); console.log(id, 'OK', 'maxScrollWidth', Math.max(...anchos), errs.join(' | ')); }
    catch (e) { console.log(id, 'FALLO', e.message.split('\n')[0], errs.join(' | ')); await p.screenshot({ path: `/tmp/pc/FALLO-${id}-${ancho}.png`, fullPage: true }); }
    const v = p.video(); await ctx.close(); if (v) console.log('video', await v.path());
  }
  await b.close();
})();
