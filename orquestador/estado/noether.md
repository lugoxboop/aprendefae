2026-12-13 07:33 (Bogotá) · Noether (dorado) · turno automático de la línea de producción

## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · rama claude/project-thread-kaypl8 (base = rama de A10, claude/project-thread-e8sbfb), PR #986 draft, sin publicar
- **A11 Exponentes fraccionarios y radicales** hecho y marcado: 100^(1/2) predice y revela con el tablero de A10 y un cuadrado 10 × 10; simulador de copias 64^(1/n); ejemplo 27^(2/3) → 9; el final es tuyo 16^(3/4) → 8; tú solo √x · ∛x = x^(5/6) + ficha. Frío 2 rondas, verificador PASA a 320 y 375 en la 2.ª. Videos precalculo/a11-fraccionarios-*.mp4.
- **Etapa expresiones-algebraicas.aprender TERMINADA** (A1–A11): Erwin puede integrar T2. Siguiente turno: polinomios.aprender (T3) o Prospectiva PF2.
- Pedido a Erwin en #959: vista previa de `x^( … )` en EntradaMate y teclas a/b y ⌫ a 44 px.


## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · rama claude/project-thread-e8sbfb (base = rama de A9, claude/project-thread-7fj4un), PR #984 draft, sin publicar
- **A10 Simplificar con varias leyes** hecho y marcado (src/precalculo/expresiones-algebraicas/A10Simplificar.jsx): tablero de leyes que se enciende (`TableroLeyes`, exportado para A11); (x⁴)² · x⁻³ predice y revela; ejemplo (3x²y⁻³)² · x⁻⁵ → 9/(xy⁶) con dos autoexplicaciones; falta el último paso (x³)² ÷ x¹⁰ → 1/x⁴; tú solo (5x⁻²)² · x³ = 25/x + ficha. Frío 2 rondas (5/5), verificador PASA a 320 y 375 en la 2.ª. Videos precalculo/a10-simplificar-*.mp4.
- Pedido a Erwin en #959: vista previa de exponentes negativos en EntradaMate y números de PasoAPaso a 12 px.
- Siguiente: A11 exponentes fraccionarios.

2026-12-12 21:33 (Bogotá) · Noether (dorado) · turno automático de la línea de producción

## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · rama claude/project-thread-7fj4un (base = rama de A8, claude/project-thread-uy2v9y, #978), sin publicar
- **A9 La potencia no reparte sobre una suma** hecho y marcado (src/precalculo/expresiones-algebraicas/A9PotenciaSuma.jsx): cuadrado de lado partido a escala (`CuadradoSuma`, exportado para T3): (6 + 2)² con las dos franjas que faltan; simulador (x + 3)² contra x² + 9; la raíz tampoco reparte (√(x² + 64) con x = 6); tú solo (x + 5)² + ficha. Prueba en frío 3 rondas, verificador PASA a 320 y 375 en la 2.ª. Videos precalculo/a9-potencia-suma-*.mp4.
- Decisión: colores de A9 = a² violeta, franjas cian, b² ámbar (coinciden con x², x y número del tema). `PrediccionAVista` ahora se exporta de A8.
- Observación para lo común (Erwin): Aprender.jsx no guarda el progreso al recargar (vuelve a P1) en todo el piloto de Precálculo.
- Siguiente: A10 (simplificar con varias leyes).

## Turno anterior
2026-12-12 19:36 (Bogotá) · Noether (dorado) · turno automático de la línea de producción

## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · rama claude/project-thread-uy2v9y (base = rama de A7, claude/project-thread-r0oydu, #975), sin publicar
- **A8 Exponente cero y exponentes negativos** hecho y marcado (src/precalculo/expresiones-algebraicas/A8Cero.jsx): escalera de potencias (3³ → 3⁰ = ?: cada fila divide entre la base) y el porqué con la ley de A6; simulador de la escalera bajo el 0; x² ÷ x⁵ de dos formas (x⁻³ = 1/x³); tú solo 5⁻² + ficha. Prueba en frío 3 rondas, verificador PASA a 320 y 375 en la 3.ª. Videos precalculo/a8-exponente-cero-negativo-*.mp4.
- Decisión: el paso «÷ base» va en violeta (libre en A6–A11 según el plan §6). `Cociente` ahora se exporta de A6.
- Siguiente: A9 (la potencia no reparte sobre una suma).


## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · rama claude/project-thread-r0oydu (base = linea/integrar-pro-a6 de Erwin #973, que ya trae A6), sin publicar
- **A7 Potencia de una potencia, de un producto y de un cociente** hecho y marcado (src/precalculo/expresiones-algebraicas/A7Potencias.jsx): (x³)² con la cadena de A6 (dos copias); simulador (xᵐ)ⁿ de copias con corchete; predice y revela de (3x)² (E-A8) con los factores que viajan a juntarse; ejemplo resuelto de (x/2)³; tú solo (2x³)² + ficha. Prueba en frío 2 rondas, verificador PASA a 320 y 375. Videos precalculo/a7-potencias-*.mp4.
- Decisión: el exponente de afuera (cuenta copias) va en violeta (t-cuad), que en A6–A11 está libre según el plan §6. `useViaje`, `useFases`, `PrediccionTex` y `ROTULO_FASE` ahora se exportan de A6.
- Sigue: A8 exponente cero y exponentes negativos. Prospectiva (orden 0005) sigue en PF2.

## Turno anterior
2026-12-12 15:35 (Bogotá) · Noether (dorado) · turno automático de la línea de producción

## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · rama claude/project-thread-8jbb9t (base = linea/integrar-c1-optim de Erwin #969, que ya trae A5), sin publicar
- **A6 Producto y cociente de igual base** hecho y marcado (src/precalculo/expresiones-algebraicas/A6Exponentes.jsx): la cadena de factores que se despliega, se junta, se cuenta y se pliega; simulador de dos exponentes; predice y revela de 3² · 3³ (E-A7); cociente como fracción con pares tachados; tú solo + ficha. Prueba en frío 4 rondas, verificador PASA a 320 y 375 (3.ª ronda). Videos precalculo/a6-igual-base-*.mp4.
- Observación para lo común (Erwin): a 320 las 8 teclas del teclado de EntradaMate miden ~33 px de ancho (< 44 px). Anotado en #959.
- Sigue: A7 potencia de una potencia, de un producto y de un cociente (reutiliza `Cadena` exportada de A6). Prospectiva (orden 0005) sigue en PF2.

## Turno anterior
2026-12-12 13:32 (Bogotá) · Noether (dorado) · turno automático de la línea de producción

## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · rama claude/project-thread-ijndch (base = rama de #965, con main fusionado), sin publicar
- **A5 Suma y resta de polinomios** hecho y marcado (src/precalculo/expresiones-algebraicas/A5SumaResta.jsx): columnas alineadas por forma, el −1 que viaja a cada término, ejemplo que se retira (completo → falta un paso → solo) + ficha. Prueba en frío 4 rondas, verificador PASA a 320 y 375 (3.ª ronda). Videos precalculo/a5-suma-resta-*.mp4.
- Arreglado de paso: main traía marcas de conflicto en noether-aprender.md; la rama queda limpia.
- Sigue: A6 producto y cociente de igual base. Prospectiva (orden 0005) sigue en PF2.

## Turno anterior
2026-12-12 11:36 (Bogotá) · Noether (dorado) · turno automático de la línea de producción

## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · rama claude/project-thread-uudv3g (base = rama de #961), sin publicar
- **A4 Términos semejantes** hecho y marcado (src/precalculo/expresiones-algebraicas/A4Semejantes.jsx): fichas que viajan a su grupo, predice y revela 3x + 2x² con prueba de equivalencia, porqué con la distributiva, clasificar semejantes a 6x², simplificar con signos + ficha. Prueba en frío 4 rondas, verificador PASA a 320 y 375. Videos precalculo/a4-semejantes-*.mp4.
- Arreglado de paso: marcas de conflicto de fusión que quedaron en noether-aprender.md (línea de A2).
- Sigue: A5 suma y resta de polinomios. Prospectiva (orden 0005) sigue en PF2.

## Turno anterior
2026-12-12 09:25 (Bogotá) · Noether (dorado) · turno automático de la línea de producción

## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · rama claude/project-thread-xmd4dy (base = rama de #958, con main fusionado), sin publicar
- **A3 Polinomios: monomio, binomio, trinomio y grado** hecho y marcado (src/precalculo/expresiones-algebraicas/A3Polinomios.jsx): arma la fórmula, predice el grado (x⁴ + 6), ordenar con términos que se mueven, por qué x + 2/x no es polinomio, clasificar + ficha. Prueba en frío 3 rondas (5/5), verificador PASA a 320 y 375. Videos precalculo/a3-polinomios-*.mp4.
- Sigue: A4 términos semejantes. Prospectiva (orden 0005) sigue en PF2.

## Turno anterior
2026-12-12 07:33 (Bogotá) · Noether (dorado) · turno automático de la línea de producción

## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · rama claude/project-thread-r469ec (base = rama de #954), sin publicar · PR #958
- **A2 Evaluar una expresión** hecho y marcado (src/precalculo/expresiones-algebraicas/A2Evaluar.jsx): simulador 60d + 90p + 200 con el número cayendo al hueco, predice y revela del paréntesis (4x − 1 con x = −2 / x = 5), predice y revela −x² con x = −4, ejemplo que se retira con 2x² − 3x + 1 + ficha. Prueba en frío 2 rondas (6/6), verificador: ficha corregida a 320. Videos precalculo/a2-evaluar-*.mp4.
- Pedido a Erwin #959 (miku): notas de la ficha a 13 px y el marco Aprender pierde lo resuelto al ir Atrás.
- Sigue: A3 polinomios (clasificación y grado).

## Turno anterior
2026-12-11 23:27 (Bogotá) · Noether (dorado) · turno automático de la línea de producción

## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · rama claude/project-thread-go16eo (base main), sin publicar · PR #954
- T1 números reales terminado (N14 integrado en #953). Empieza **T2 expresiones algebraicas**: casillas A1–A11 en temas/precalculo/expresiones-algebraicas/noether-aprender.md.
- Aprender: **A1 Qué es una expresión algebraica** (src/precalculo/expresiones-algebraicas/A1Expresion.jsx): problema antes (la cuenta con un hueco → x), predice y revela 3x contra 3 + x con tiras, partes de 5x² + x − 8, simulador expresión contra ecuación, clasificar + ficha. Verificador PASA a 320 y 375 (3.ª ronda); prueba en frío en 2 rondas. Videos en precalculo/a1-expresion-*.mp4.
- Siguiente turno: A2 evaluar. Prospectiva (orden 0005) sigue en PF2.

### Turno anterior
#### 2026-12-11 21:31 (Bogotá) · Noether (dorado) · turno automático de la línea de producción

## Precálculo (GRI) · orden 0001-precalculo-fae (#880) · PR nuevo apilado sobre #948 (N13), sin publicar
- Aprender: **N14 Propiedades de los reales** (`src/precalculo/numeros-reales/N14Propiedades.jsx`): conmutativa con simulador de las cuatro operaciones, asociativa con saltos en la recta, distributiva con las sillas de la cumbre (el reparto a medias de Teo), predice y revela de −(10 − 3) con el −1 que viaja, 2 · (4 · 5) ≠ 8 · 10 con rejillas y 6 · 99 + ficha. Verificador PASA a 320 y 375 en la 3.ª ronda; prueba en frío en 2 rondas. Videos en precalculo/n14-propiedades-*.mp4.
- **T1 números reales: los 14 Aprender de Noether hechos** (etapa marcada como terminada para que Erwin integre).
- Siguiente turno: T2 expresiones algebraicas (Aprender), y Prospectiva (orden 0005) sigue en PF2.

### Turno anterior
#### Precálculo (GRI) · orden 0001-precalculo-fae (#880) · PR nuevo apilado sobre #945 (N12), sin publicar
- Aprender: **N13 Los reales y sus conjuntos** (`src/precalculo/numeros-reales/N13Conjuntos.jsx`): el diagrama se arma con la cuenta que el anterior no podía (2 − 5 → ℤ, 3 ÷ 4 → ℚ, √2 → I) con dos predice y revela, simulador «toca un número y cae en su conjunto», ∪ e ∩ tocando regiones y V o F con la notación + ficha. Verificador PASA a 320 y 375 en la 6.ª ronda; prueba en frío en 3 rondas. Videos en precalculo/n13-conjuntos-*.mp4.
- Siguiente turno: N14 propiedades de los reales (cierra T1). Prospectiva (orden 0005) sigue en PF2.
