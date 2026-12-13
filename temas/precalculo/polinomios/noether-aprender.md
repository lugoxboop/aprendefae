# T3 Operaciones con polinomios · Aprender de Noether (casillas)

> Una casilla por Aprender del [plan](plan.md). Se marca al subir cada pieza (commit + push) y en la
> cola con `node scripts/cola/marcar.mjs pieza noether 0001-precalculo-fae polinomios.aprender <id>`.
> Base técnica: `src/precalculo/comun/` (piloto #853) y lo exportado de T2. Código en `src/precalculo/polinomios/`,
> ids `pc-po-aNN-…` (los Hacer de Gen son `pc-po-hNN-…`). Historia común con Gen: el evento de la oficina de
> cooperación que organiza Teo; números distintos de los Hacer. P6 (cubo) es video de Jane: aquí solo su ficha.

- [x] P1 Multiplicación de monomios — `src/precalculo/polinomios/P1Monomios.jsx` (+ `polinomios.css`) · paquete `piezas/a01-producto-monomios.jsx` (fila en `piezas.json`; nodo `precalculo/producto-monomios`) · componente `Stand` (rectángulo 3x por 2x que se parte en tramos x y en 6 cuadrados x² violeta, uno a uno; exportado para P2) y `Producto` (dos monomios se despliegan en factores, los coeficientes ámbar VIAJAN adelante, se multiplican y las x se cuentan; exportado) · predice y revela del área del stand (6x², 5x², 6x, 5x), predice y revela de E-P1 con 2x³ · 5x² (10x⁵, 7x⁵, 10x⁶, 7x⁶) + prueba con x = 2, ejemplo completo (−4x⁵)(3x) con autoexplicación del reordenar, falta el último paso (6x²)(−x⁴) (coeficiente −1 oculto) y tú solo (−2x³)(−7x⁴) = 14x⁷ escrito (revisor nombra E-P1, el signo, sumar coeficientes) + ficha (Stewart §1.2 y §1.3) · preguntas po1-q1…q5 (prueba en frío en 2 rondas: q1 y q2 con una 4.ª opción que cruza número y potencia para que la correcta no se adivine por convergencia; distractor de q3 que sí se vio) · verificador PASA a 320 y 375 en la 2.ª ronda (el cierre de P1 y P2 quedaba bajo la barra: AlaVistaTras espera a que termine la animación; cadena en una línea a 320) · videos precalculo/p1-producto-monomios-*.mp4 · recorrido `scripts/precalculo/recorrido-po1.cjs`
- [ ] P2 Monomio por polinomio (simulador del rectángulo partido, reutiliza B3)
- [ ] P3 Polinomio por polinomio (simulador de la tabla de productos, reutiliza B6)
- [ ] P4 Cuadrado de un binomio (predice y revela + ficha; usa `CuadradoSuma` de A9)
- [ ] P5 Suma por diferencia (simulador de recorte)
- [ ] P6 Cubo de un binomio: la ficha (el video es de Jane)
- [ ] P7 Productos notables como atajo (ficha «¿qué forma tiene?»)
- [ ] P8 Polinomio entre monomio (ejemplo resuelto + prueba multiplicando)
- [ ] P9 División larga de polinomios (ejemplo que se retira, junto a 1 573 ÷ 12)
- [ ] P10 Algoritmo de la división (ficha + comprobación)
