// Recorrido de los Aprender de Cálculo 1 como un estudiante (con un error típico cada uno).
// Uso: npx vite --port 5199 & ; node scripts/calculo-1-recorrido.cjs <ancho> [id|prefijo,prefijo|todos] [video]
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
const boton = async (p, n) => { await p.getByRole('button', { name: n, exact: true }).first().click(); await p.waitForTimeout(300); };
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
  // ── Lote 2: T3 Funciones ──
  'c1-fun-a01-funcion': async (p, s) => {
    await boton(p, 'Semana 1'); await p.waitForTimeout(600); await s('p1-una'); await boton(p, 'Semana 3'); await p.waitForTimeout(600); await s('p1-dos'); await sig(p);
    await opN(p, 1); await s('p2-error'); await opN(p, 0); await opN(p, 2); await s('p2-error2'); await opN(p, 3); await s('p2-bien'); await sig(p);
    await boton(p, 'Ver la definición'); await p.waitForTimeout(400); await s('p3-ficha'); await boton(p, 'Cerrar'); await boton(p, 'Entendido'); await sig(p);
  },
  'c1-fun-a02-representaciones': async (p, s) => {
    await rango(p, 4); await rango(p, 5); await s('p1'); await sig(p);
    await esc(p, '21'); await s('p2-error'); await esc(p, '51'); await s('p2-bien'); await sig(p);
  },
  'c1-fun-a03-dominio-rango': async (p, s) => {
    await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await paso(p);
    await esc(p, '(-∞,∞)'); await s('p1-error'); await esc(p, '(-∞,3) ∪ (3,∞)'); await s('p1-bien'); await sig(p);
    await s('p2-dominio'); await boton(p, 'Rango (eje y)'); await s('p2-rango'); await sig(p);
    await esc(p, '(-∞,4) ∪ (4,∞)'); await s('p3-error'); await esc(p, '(-∞,-4) ∪ (-4,∞)'); await s('p3-bien'); await sig(p);
  },
  'c1-fun-a04-notacion': async (p, s) => {
    await opN(p, 0); await p.waitForTimeout(300); await s('p1-revelado'); await sig(p);
    await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await s('p2-fin'); await sig(p);
    await esc(p, '3a-2+h'); await s('p3-error'); await esc(p, '3(a+h)-2'); await s('p3-bien'); await sig(p);
  },
  'c1-fun-a05-recta-vertical': async (p, s) => {
    await s('p1-parabola'); await p.locator('.c1-seg button', { hasText: 'Círculo' }).click(); await p.waitForTimeout(300);
    await flechas(p, '[role=group][aria-label^="recta vertical"]', 'ArrowLeft', 2); await s('p1-circulo'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
  },
  'c1-fun-a06-por-secciones': async (p, s) => {
    await rango(p, 30); await s('p1-tramo2'); await rango(p, 60); await s('p1-tramo3'); await sig(p);
    await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await paso(p);
    await esc(p, '5'); await s('p2-error'); await esc(p, '7'); await s('p2-bien'); await sig(p);
    await esc(p, '7'); await s('p3-error'); await esc(p, '4'); await s('p3-bien'); await sig(p);
  },
  'c1-fun-a07-simetria': async (p, s) => {
    await boton(p, 'Espejo en el eje y'); await s('p1-espejo'); await p.locator('.c1-seg button').nth(1).click(); await p.waitForTimeout(300);
    await boton(p, 'Girar 180°'); await s('p1-giro'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
  },
  'c1-fun-a08-creciente': async (p, s) => {
    await rango(p, 2); await s('p1-sube'); await rango(p, 6); await s('p1-baja'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await esc(p, '(20, 29)'); await s('p3-error'); await esc(p, '(0, 3)'); await s('p3-bien'); await sig(p);
  },
  'c1-fun-a09-catalogo': async (p, s) => {
    for (let i = 1; i < 6; i++) { await p.locator('[aria-label="Tipo de función"] button').nth(i).click(); await p.waitForTimeout(250); if (i === 3) await s('p1-racional'); }
    await s('p1-fin'); await sig(p);
    const t = async (n) => { await p.locator('[aria-label="Tipo"] button', { hasText: n }).click(); await p.waitForTimeout(300); };
    await t('Lineal'); await s('p2-error'); await t('Potencia'); await s('p2-bien'); await boton(p, 'Siguiente caso');
    await t('Racional'); await boton(p, 'Siguiente caso'); await t('Raíz'); await boton(p, 'Siguiente caso');
    await t('Potencia'); await s('p2-error-exp'); await t('Ninguna de estas'); await s('p2-exp'); await boton(p, 'Terminar'); await sig(p);
  },
  'c1-fun-a10-modelo': async (p, s) => {
    await boton(p, 'Calcular los cambios año a año'); await s('p1-lineal'); await boton(p, 'Población urbana'); await boton(p, 'Calcular los cambios año a año'); await s('p1-no-lineal'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await esc(p, 'y=2x+3'); await s('p3-error'); await esc(p, 'y = 3x + 2'); await s('p3-bien'); await sig(p);
  },
  // ── Lote 2: T4 Transformaciones ──
  'c1-tra-a01-vertical': async (p, s) => {
    await rango(p, 2); await s('p1-sube'); await rango(p, -2); await s('p1-baja'); await sig(p);
    await esc(p, '5'); await s('p2-error'); await esc(p, '-5'); await s('p2-bien'); await sig(p);
  },
  'c1-tra-a02-horizontal': async (p, s) => {
    await opN(p, 0); await p.waitForTimeout(500); await s('p1-revelado'); await sig(p);
    await s('p2'); await boton(p, 'Entendido'); await sig(p);
    await rango(p, 3); await s('p3-derecha'); await rango(p, -2); await s('p3-izquierda'); await sig(p);
    await esc(p, '-3'); await s('p4-error'); await esc(p, '3'); await s('p4-bien'); await sig(p);
  },
  'c1-tra-a03-reflexiones': async (p, s) => {
    await p.locator('.c1-nav button').nth(0).click(); await p.waitForTimeout(300); await s('p1-salida'); await p.locator('.c1-nav button').nth(1).click(); await p.waitForTimeout(300); await s('p1-entrada'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
  },
  'c1-tra-a04-alargamiento-vertical': async (p, s) => {
    await rango(p, 2); await s('p1-alarga'); await rango(p, 0.5); await s('p1-contrae'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
  },
  'c1-tra-a05-alargamiento-horizontal': async (p, s) => {
    await opN(p, 0); await p.waitForTimeout(500); await s('p1-revelado'); await sig(p);
    await rango(p, 2); await s('p2-c2'); await rango(p, 0.5); await s('p2-c05'); await sig(p);
  },
  'c1-tra-a06-combinar': async (p, s) => {
    await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await s('p1-fin'); await sig(p);
    await opN(p, 1); await s('p2-error'); await sig(p);
  },
  'c1-tra-a07-composicion': async (p, s) => {
    await boton(p, 'Meter x = 2'); await p.waitForTimeout(400); await s('p1-medio'); await p.waitForTimeout(900); await s('p1-fin'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await paso(p); await paso(p); await opN(p, 1); await s('p3-autoexp-error'); await opN(p, 0); await s('p3-fin'); await sig(p);
    await esc(p, 'x^2+1'); await s('p4-error'); await esc(p, '(x+1)^2'); await s('p4-bien'); await sig(p);
  },
  // ── Lote 3: T5 Exponenciales y logaritmos ──
  'c1-exp-a01-exponencial': async (p, s) => {
    await opN(p, 0); await p.waitForTimeout(300); await s('p1-revelado'); await sig(p);
    await rango(p, 0.5); await s('p2-decae'); await rango(p, 2.5); await s('p2-crece'); await sig(p);
    await esc(p, '1000'); await s('p3-error'); await esc(p, '3200'); await s('p3-bien'); await sig(p);
  },
  'c1-exp-a02-numero-e': async (p, s) => {
    await rango(p, 3); await s('p1-mensual'); await rango(p, 6); await s('p1-hora'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
  },
  'c1-exp-a03-inversa': async (p, s) => {
    await opN(p, 0); await p.waitForTimeout(300); await s('p1-revelado'); await sig(p);
    await rango(p, 1); await s('p2-espejo'); await sig(p);
    await opN(p, 1); await s('p3-error'); await sig(p);
    await esc(p, '25'); await s('p4-error'); await esc(p, '4'); await s('p4-bien'); await sig(p);
  },
  'c1-exp-a04-logaritmo': async (p, s) => {
    for (const m of ['× 2', '× 8', '× 32']) await boton(p, m); await s('p1'); await sig(p);
    await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await paso(p);
    await esc(p, '100'); await s('p2-error'); await esc(p, '3'); await s('p2-bien'); await sig(p);
    await s('p3'); await boton(p, 'Entendido'); await sig(p);
    await esc(p, '625'); await s('p4-error'); await esc(p, '3'); await s('p4-bien'); await sig(p);
  },
  'c1-exp-a05-leyes': async (p, s) => {
    await opN(p, 0); await s('p1-error'); await sig(p);
    await paso(p); await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await s('p2-fin'); await sig(p);
    await s('p3'); await boton(p, 'Entendido'); await sig(p);
    await esc(p, '0,144'); await s('p4-error'); await esc(p, '0,778'); await s('p4-bien'); await sig(p);
  },
  'c1-exp-a06-ln': async (p, s) => {
    await opN(p, 0); await s('p1-error'); await sig(p);
    await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await s('p2-fin'); await sig(p);
    await esc(p, '1,897'); await s('p3-error'); await esc(p, '2,73'); await s('p3-bien'); await sig(p);
  },
  'c1-exp-a07-ecuacion-exponencial': async (p, s) => {
    await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await s('p1-fin'); await sig(p);
    await paso(p); await paso(p); await esc(p, '1,839'); await s('p2-error'); await esc(p, '1,61'); await s('p2-bien'); await sig(p);
    await esc(p, '40'); await s('p3-error'); await esc(p, '13,9'); await s('p3-bien'); await sig(p);
  },
  'c1-exp-a08-ecuacion-logaritmica': async (p, s) => {
    for (let k = 0; k < 5; k++) await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await s('p1-fin'); await sig(p);
    await opN(p, 1); await s('p2-error'); await opN(p, 0); await s('p2-bien'); await sig(p);
    await esc(p, '0,693'); await s('p3-error'); await esc(p, '7,39'); await s('p3-bien'); await sig(p);
  },
  'c1-exp-a09-crecimiento': async (p, s) => {
    await rango(p, 0.08); await s('p1-crece'); await rango(p, -0.05); await s('p1-decae'); await sig(p);
    await esc(p, '0,198'); await s('p2-error'); await esc(p, '19,8'); await s('p2-bien'); await sig(p);
  },
  // ── Lote 3: T6 Interés compuesto ──
  'c1-int-a01-simple-compuesto': async (p, s) => {
    await opN(p, 0); await p.waitForTimeout(300); await s('p1-revelado'); await sig(p);
    await rango(p, 4); await s('p2'); await sig(p);
    await esc(p, '60'); await s('p3-error'); await esc(p, '60,5'); await s('p3-bien'); await sig(p);
  },
  'c1-int-a02-formula': async (p, s) => {
    await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await paso(p); await s('p1-fin'); await sig(p);
    await paso(p); await paso(p); await paso(p); await esc(p, '1157,63'); await s('p2-error'); await esc(p, '1160,75'); await s('p2-bien'); await sig(p);
    await esc(p, '95,05'); await s('p3-error'); await esc(p, '95,68'); await s('p3-bien'); await sig(p);
  },
  'c1-int-a03-continua': async (p, s) => {
    await rango(p, 3); await s('p1-mensual'); await rango(p, 5); await s('p1-diaria'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await esc(p, '325,78'); await s('p3-error'); await esc(p, '329,74'); await s('p3-bien'); await sig(p);
  },
  'c1-int-a04-despejar': async (p, s) => {
    await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await s('p1-fin'); await sig(p);
    await esc(p, '50'); await s('p2-error'); await esc(p, '17,3'); await s('p2-bien'); await sig(p);
    await esc(p, '10'); await s('p3-error'); await esc(p, '8,4'); await s('p3-bien'); await sig(p);
  },
  'c1-int-a05-tasa-efectiva': async (p, s) => {
    await opN(p, 0); await s('p1-error'); await sig(p);
    await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await s('p2-fin'); await sig(p);
    await esc(p, '10'); await s('p3-error'); await esc(p, '10,38'); await s('p3-bien'); await sig(p);
  },
  // ── Lote 4: T7 Límites ──
  'c1-lim-a01-limite': async (p, s) => {
    await rango(p, 2); await s('p1-medio'); await rango(p, 4); await s('p1-cerca'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await esc(p, '1'); await s('p3-error'); await esc(p, '2'); await s('p3-bien'); await sig(p);
  },
  'c1-lim-a02-laterales': async (p, s) => {
    await boton(p, 'Por la izquierda'); await s('p1-izq'); await boton(p, 'Por la derecha'); await s('p1-der'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await esc(p, '2000'); await s('p3-error'); await esc(p, '3500'); await s('p3-bien'); await sig(p);
  },
  'c1-lim-a03-infinito': async (p, s) => {
    await rango(p, 3); await s('p1-der'); await boton(p, 'Izquierda'); await s('p1-izq'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await esc(p, '4'); await s('p3-error'); await esc(p, '-4'); await s('p3-bien'); await sig(p);
  },
  'c1-lim-a04-leyes': async (p, s) => {
    await s('p1'); await boton(p, 'Entendido'); await sig(p);
    await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await s('p2-fin'); await sig(p);
    await esc(p, '9'); await s('p3-error'); await esc(p, '5'); await s('p3-bien'); await sig(p);
  },
  'c1-lim-a05-factorizar': async (p, s) => {
    await opN(p, 0); await p.waitForTimeout(300); await s('p1-revelado'); await sig(p);
    await paso(p); await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await s('p2-fin'); await sig(p);
    await esc(p, '0'); await s('p3-error'); await esc(p, '1'); await s('p3-bien'); await sig(p);
  },
  'c1-lim-a06-racionalizar': async (p, s) => {
    await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await paso(p); await s('p1-fin'); await sig(p);
    await paso(p); await paso(p); await esc(p, '0'); await s('p2-error'); await esc(p, '1/4'); await s('p2-bien'); await sig(p);
    await opN(p, 0); await s('p3-error'); await sig(p);
  },
  'c1-lim-a07-al-infinito': async (p, s) => {
    await s('p1-cerca'); await rango(p, 2); await s('p1-lejos'); await rango(p, 3); await sig(p);
    await paso(p); await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await s('p2-fin'); await sig(p);
    await opN(p, 0); await s('p3-error'); await sig(p);
    await esc(p, '1'); await s('p4-error'); await esc(p, '0,5'); await s('p4-bien'); await sig(p);
  },
  'c1-lim-a08-grados': async (p, s) => {
    for (const n of ['Arriba menor', 'Iguales', 'Arriba mayor']) await boton(p, n); await s('p1'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await esc(p, '0'); await s('p3-error'); await esc(p, '2'); await s('p3-bien'); await sig(p);
  },
  'c1-lim-a09-estrategia': async (p, s) => {
    for (let k = 0; k < 4; k++) { await p.locator('.c1-arbol button').nth(k).click(); await p.waitForTimeout(250); }
    await s('p1'); await sig(p);
    const t = async (n) => { await p.locator('[aria-label="Método"] button', { hasText: n }).click(); await p.waitForTimeout(300); };
    await t('Sustituir'); await s('p2-error'); await t('Factorizar'); await s('p2-bien'); await boton(p, 'Siguiente caso');
    await t('Dividir'); await boton(p, 'Siguiente caso'); await t('Sustituir'); await boton(p, 'Siguiente caso');
    await t('Conjugado'); await boton(p, 'Siguiente caso'); await t('Mirar signos'); await s('p2-ultimo'); await boton(p, 'Terminar'); await sig(p);
  },
  // ── Lote 4: T8 La derivada ──
  'c1-der-a01-tasa-promedio': async (p, s) => {
    await rango(p, 5); await s('p1'); await sig(p);
    await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await s('p2-fin'); await sig(p);
    await esc(p, '120'); await s('p3-error'); await esc(p, '30'); await s('p3-bien'); await sig(p);
  },
  'c1-der-a02-tangente': async (p, s) => {
    await rango(p, 2); await s('p1-medio'); await rango(p, 3); await rango(p, 4); await s('p1-tangente'); await sig(p);
    await opN(p, 0); await p.waitForTimeout(400); await s('p2-revelado'); await sig(p);
    await esc(p, '4,001'); await s('p3-error'); await esc(p, '4'); await s('p3-bien'); await sig(p);
  },
  'c1-der-a03-definicion': async (p, s) => {
    await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await s('p1-fin'); await sig(p);
    await paso(p); await paso(p); await esc(p, '0'); await s('p2-error'); await esc(p, '3'); await s('p2-bien'); await sig(p);
    await esc(p, '25'); await s('p3-error'); await esc(p, '10'); await s('p3-bien'); await sig(p);
  },
  'c1-der-a04-interpretacion': async (p, s) => {
    await opN(p, 0); await s('p1-error'); await sig(p);
    await opN(p, 1); await s('p2-error'); await opN(p, 0); await s('p2-bien'); await sig(p);
    await esc(p, '3,5'); await s('p3-error'); await esc(p, '51,5'); await s('p3-bien'); await sig(p);
  },
  'c1-der-a05-derivada-funcion': async (p, s) => {
    await rango(p, 2); await s('p1-sube'); await rango(p, 4); await s('p1-cima'); await rango(p, 6); await s('p1-baja'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await esc(p, '8'); await s('p3-error'); await esc(p, '4'); await s('p3-bien'); await sig(p);
  },
  'c1-der-a06-derivabilidad': async (p, s) => {
    await opN(p, 0); await p.waitForTimeout(300); await s('p1-revelado'); await sig(p);
    await boton(p, 'Salto'); await s('p2-salto'); await boton(p, 'Tangente vertical'); await s('p2-vertical'); await sig(p);
    await opN(p, 0); await s('p3-error'); await sig(p);
  },
  // ── Lote 5: T9 Reglas de derivación ──
  'c1-reg-a01-potencia': async (p, s) => {
    await opN(p, 1); await s('p1-error'); await sig(p);
    await paso(p); await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await s('p2-fin'); await sig(p);
    await esc(p, '12x^3-10x^2'); await s('p3-error'); await esc(p, '12x^2-10x'); await s('p3-bien'); await sig(p);
  },
  'c1-reg-a02-exponencial': async (p, s) => {
    await opN(p, 0); await s('p1-error'); await sig(p);
    await rango(p, 1); await rango(p, 1.5); await s('p2'); await sig(p);
    await esc(p, '5xe^(x-1)+2x'); await s('p3-error'); await esc(p, '5e^x+2x'); await s('p3-bien'); await sig(p);
  },
  'c1-reg-a03-producto': async (p, s) => {
    await opN(p, 0); await s('p1-error'); await sig(p);
    await rango(p, 0.3); await s('p2-rectangulo'); await sig(p);
    await paso(p); await paso(p); await opN(p, 1); await s('p3-autoexp-error'); await opN(p, 0); await s('p3-fin'); await sig(p);
    await esc(p, '6x'); await s('p4-error'); await esc(p, '9x^2-4x+3'); await s('p4-bien'); await sig(p);
  },
  'c1-reg-a04-cociente': async (p, s) => {
    await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await s('p1-fin'); await sig(p);
    await paso(p); await paso(p); await esc(p, '2/(2x)'); await s('p2-error'); await esc(p, '(2-2x^2)/(x^2+1)^2'); await s('p2-bien'); await sig(p);
    await esc(p, '2'); await s('p3-error'); await esc(p, '-500/q^2'); await s('p3-bien'); await sig(p);
  },
  'c1-reg-a05-trigonometricas': async (p, s) => {
    await rango(p, 1.5); await s('p1-medio'); await rango(p, 3.5); await s('p1-pi'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
  },
  'c1-reg-a06-cadena': async (p, s) => {
    await opN(p, 0); await p.waitForTimeout(300); await s('p1-revelado'); await sig(p);
    await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await s('p2-fin'); await sig(p);
    await paso(p); await esc(p, '3(x^2+5)^2'); await s('p3-error'); await esc(p, '6x(x^2+5)^2'); await s('p3-bien'); await sig(p);
    await esc(p, 'e^(x^2)'); await s('p4-error'); await esc(p, '2xe^(x^2)'); await s('p4-bien'); await sig(p);
  },
  'c1-reg-a07-implicita': async (p, s) => {
    await opN(p, 0); await s('p1-error'); await sig(p);
    await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await s('p2-fin'); await sig(p);
    await esc(p, '-4/3'); await s('p3-error'); await esc(p, '-0,75'); await s('p3-bien'); await sig(p);
  },
  'c1-reg-a08-logaritmo': async (p, s) => {
    await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await s('p1-fin'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await esc(p, '1/(x^3+2x)'); await s('p3-error'); await esc(p, '(3x^2+2)/(x^3+2x)'); await s('p3-bien'); await sig(p);
  },
  'c1-reg-a09-estrategia': async (p, s) => {
    await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await s('p1-fin'); await sig(p);
    const t = async (n) => { await p.locator('[aria-label="Regla"] button', { hasText: n }).click(); await p.waitForTimeout(300); };
    await t('Producto'); await s('p2-error'); await t('Potencia'); await s('p2-bien'); await boton(p, 'Siguiente caso');
    await t('Producto'); await boton(p, 'Siguiente caso'); await t('Cociente'); await boton(p, 'Siguiente caso');
    await t('Cadena'); await boton(p, 'Siguiente caso'); await t('logarítmica'); await s('p2-ultimo'); await boton(p, 'Terminar'); await sig(p);
  },
  // ── Lote 6: T10 Razones de cambio y T11 Optimización ──
  'c1-raz-a01-razon': async (p, s) => {
    await paso(p); await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await s('p1-fin'); await sig(p);
    await paso(p); await esc(p, '150'); await s('p2-error'); await esc(p, '20'); await s('p2-bien'); await sig(p);
    await esc(p, '50'); await s('p3-error'); await esc(p, '0,5'); await s('p3-bien'); await sig(p);
  },
  'c1-raz-a02-costo-marginal': async (p, s) => {
    await s('p1-inicio'); await rango(p, 10); await rango(p, 16); await s('p1-fin'); await sig(p);
    await opN(p, 1); await s('p2-error'); await sig(p);
    await esc(p, '420'); await s('p3-error'); await esc(p, '28'); await s('p3-bien'); await sig(p);
  },
  'c1-raz-a03-utilidad-marginal': async (p, s) => {
    await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await s('p1-u'); await paso(p); await esc(p, '38'); await s('p1-error'); await esc(p, '20'); await s('p1-bien'); await sig(p);
    await opN(p, 1); await s('p2-error'); await sig(p);
    await esc(p, '30'); await s('p3-error'); await esc(p, '8'); await s('p3-bien'); await sig(p);
  },
  'c1-raz-a04-promedio': async (p, s) => {
    await opN(p, 1); await s('p1-error'); await sig(p);
    await rango(p, 10); await s('p2-baja'); await rango(p, 18); await s('p2-sube'); await sig(p);
    await esc(p, '22'); await s('p3-error'); await esc(p, '27'); await s('p3-bien'); await sig(p);
  },
  'c1-raz-a05-leer-tasa': async (p, s) => {
    await s('p1-inicio'); for (let k = 0; k < 4; k++) await boton(p, 'Siguiente pieza'); await s('p1-fin'); await sig(p);
    await opN(p, 1); await s('p2-error'); await opN(p, 0); await s('p2-bien'); await sig(p);
    await esc(p, '-2'); await s('p3-error'); await esc(p, '2'); await s('p3-bien'); await sig(p);
  },
  'c1-opt-a01-extremos': async (p, s) => {
    await opN(p, 0); await p.waitForTimeout(300); await s('p1-revelado'); await sig(p);
    await boton(p, 'Locales'); await s('p2-locales'); await boton(p, 'Absolutos'); await s('p2-absolutos'); await sig(p);
    await esc(p, '-8'); await s('p3-error'); await esc(p, '3'); await s('p3-bien'); await sig(p);
  },
  'c1-opt-a02-intervalo-cerrado': async (p, s) => {
    await opN(p, 0); await p.waitForTimeout(300); await s('p1-revelado'); await sig(p);
    await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await paso(p); await esc(p, '0'); await s('p2-error'); await esc(p, '18'); await s('p2-bien'); await sig(p);
    await esc(p, '1'); await s('p3-error'); await esc(p, '2'); await s('p3-bien'); await sig(p);
  },
  'c1-opt-a03-crece-decrece': async (p, s) => {
    await s('p1-inicio'); await rango(p, 0); await s('p1-baja'); await rango(p, 2); await s('p1-fin'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await esc(p, '(3, ∞)'); await s('p3-error'); await esc(p, '(-∞, 3)'); await s('p3-bien'); await sig(p);
  },
  'c1-opt-a04-concavidad': async (p, s) => {
    await s('p1-inicio'); await rango(p, 1); await s('p1-arriba'); await rango(p, 0); await s('p1-inflexion'); await sig(p);
    await opN(p, 0); await p.waitForTimeout(300); await s('p2-revelado'); await sig(p);
    await esc(p, '4'); await s('p3-error'); await esc(p, '2'); await s('p3-bien'); await sig(p);
  },
  'c1-opt-a05-segunda-derivada': async (p, s) => {
    await paso(p); await paso(p); await opN(p, 1); await s('p1-autoexp-error'); await opN(p, 0); await paso(p); await esc(p, '6'); await s('p1-error'); await esc(p, '-6'); await s('p1-bien'); await sig(p);
    await opN(p, 0); await p.waitForTimeout(300); await s('p2-revelado'); await sig(p);
    await esc(p, '4'); await s('p3-error'); await esc(p, '16'); await s('p3-bien'); await sig(p);
  },
  'c1-opt-a06-lhospital': async (p, s) => {
    await opN(p, 0); await s('p1-error'); await sig(p);
    await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await esc(p, '0'); await s('p2-error'); await esc(p, '1'); await s('p2-bien'); await sig(p);
    await esc(p, '0'); await s('p3-error'); await esc(p, '1'); await s('p3-bien'); await sig(p);
  },
  'c1-opt-a07-trazado': async (p, s) => {
    await s('p1-dominio'); for (let k = 0; k < 3; k++) await boton(p, 'Siguiente capa'); await s('p1-asintotas'); await boton(p, 'Siguiente capa'); await boton(p, 'Siguiente capa'); await s('p1-fin'); await sig(p);
    await opN(p, 1); await s('p2-error'); await opN(p, 0); await s('p2-bien'); await sig(p);
    await esc(p, '0,75'); await s('p3-error'); await esc(p, '3'); await s('p3-bien'); await sig(p);
  },
  'c1-opt-a08-optimizacion': async (p, s) => {
    await s('p1-inicio'); await rango(p, 50); await s('p1-maximo'); await rango(p, 80); await s('p1-fin'); await sig(p);
    await paso(p); await paso(p); await opN(p, 1); await s('p2-autoexp-error'); await opN(p, 0); await paso(p); await esc(p, '50'); await s('p2-error'); await esc(p, '25'); await s('p2-bien'); await sig(p);
    await esc(p, '40'); await s('p3-error'); await esc(p, '20'); await s('p3-bien'); await sig(p);
  },
  'c1-opt-a09-aversion-riesgo': async (p, s) => {
    await s('p1-concava'); await boton(p, 'Lineal'); await s('p1-lineal'); await boton(p, 'Convexa'); await s('p1-convexa'); await sig(p);
    await opN(p, 0); await s('p2-error'); await sig(p);
    await opN(p, 2); await s('p3-error'); await opN(p, 0); await s('p3-bien'); await sig(p);
  },
};

(async () => {
  const b = await chromium.launch();
  const ids = solo ? Object.keys(R).filter((k) => solo.split(',').some((q) => k.startsWith(q))) : Object.keys(R);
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
