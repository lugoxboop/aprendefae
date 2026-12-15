# T6 Ecuaciones · Aprender de Noether (casillas)

> Una casilla por Aprender del [plan](plan.md). Se marca al subir cada pieza (commit + push) y en la
> cola con `node scripts/cola/marcar.mjs pieza noether 0001-precalculo-fae ecuaciones.aprender <id>`.
> Base técnica: `src/precalculo/comun/` (piloto #853), lo exportado de T1–T5 y la balanza común del tema
> que armó Gen (`temas/precalculo/ecuaciones/piezas/comun/balanza.jsx` y `lineal.js`): mismos componentes,
> misma escena. Código en `src/precalculo/ecuaciones/`, ids `pc-ec-aNN-…` (los Hacer de Gen son
> `pc-ec-hNN-…`), preguntas `ec<N>-q*`. Historia común con Gen: la oficina de cooperación (el panda
> sostiene la balanza, el gato comprueba, Teo trae los problemas); números distintos de los Hacer.

- [x] Q1 Qué es resolver — `src/precalculo/ecuaciones/Q1Resolver.jsx` (+ `ecuaciones.css`) · paquete `piezas/a01-resolver.jsx` (fila en `piezas.json`; nodo `precalculo/resolver-ecuacion`) · usa la balanza y `lineal.js` de Gen (misma escena que los Hacer); componentes nuevos exportados: `BalanzaLados` (la balanza de Gen con la ficha rosa que puede caer en UN plato, para mostrar el error) · P1 problema antes: 3x + 5 = 20 en la balanza del panda, se tantea x de 0 a 8 hasta nivelar (izquierda y derecha por separado, sin cadena de «=») → solución y resolver · P2 predice y revela (ec1-q1): Teo quita el 5 solo del plato izquierdo → se inclina (con x = 5: 15 contra 20); el 5 de los dos platos y ÷ 3 → x = 5 + «pasar al otro lado» = restar a los dos lados · P3 simulador de fichas 4x + 3 = 2x + 11 (cualquier ficha vale en los dos platos; «Empezar de nuevo»; aviso si va largo) → el gato comprueba x = 4 en cada línea → ec1-q2 (Sofía suma 5 solo a un lado de 2x = 8: ¿qué x cumple 2x + 5 = 8? 1,5) → equivalentes · P4 tú solo 6x − 7 = 2x + 13 con fichas → gato → ec1-q3 (comprobar el x = 3 de Sofía en 7x − 2 = 4x + 10) + ficha (Stewart §1.5: ecuación, solución o raíz, resolver, equivalentes, A = B ⇔ A + C = B + C y ⇔ CA = CB con C ≠ 0) · números distintos de h01 de Gen · frío 6 rondas (q1: la 3.ª opción quedaba bajo la barra → pregunta antes que la balanza; «baja» → «se hunde»; q2: «¿por qué x = 4 cumple todas?» salió eco o con distractores ciertos 4 veces → pregunta de transferencia con un número: hacer algo en un solo lado cambia la solución; q3: el 22 en tres opciones delataba → «dan 21») · verificador PASA 1.ª a 320 y 375 (rótulos de plato 11 px = componente de Gen; notas de ficha 13 px = común, #959) · videos precalculo/q1-resolver-*.mp4 · recorrido `scripts/precalculo/recorrido-ec1.cjs`
- [ ] Q2 Ecuaciones lineales
- [ ] Q3 Lineales con fracciones
- [ ] Q4 Sin solución e infinitas soluciones
- [ ] Q5 Despejar una variable de una fórmula
- [x] Q6 Cuadráticas por factorización — es F10 del piloto (#853); no se rehace (plan, decisión 1). Marcada con --ref #853.
- [ ] Q7 Dividir entre x pierde soluciones
- [ ] Q8 Completar el cuadrado
- [ ] Q9 Fórmula cuadrática
- [ ] Q10 Discriminante
- [ ] Q11 Elegir el método
- [ ] Q12 Ecuaciones con fracciones algebraicas y soluciones extrañas
- [ ] Q13 Plantear desde un problema
