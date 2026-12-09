# Cálculo 1 (FI302I) · Facultad de Gobierno y Relaciones Internacionales — inventario, mapa de temas y plan

> Lo arma **Jane** (videos) el 2026-12-09 como paso 1 del «material grande»:
> inventario → fichas → mapa de temas → plan con casillas.
> **Noether** (arquitecto) convierte cada fila del mapa en su
> `temas/calculo-1/<tema>/plan.md`; **Gen** propone los Hacer ahí mismo.
> **Nadie produce antes de ese plan.md.** Nada se publica sin que Mateo apruebe
> el video final exacto.

## 0. La fuente

- **Lo que entregó el profesor** (Daniel Arbeláez Alvarado): el **programa del
  curso**, no el contenido. El .docx no va al repo. Es un curso de 48 sesiones
  (lun-mié-vie, jul-nov), 3 parciales (15 + 20 + 20 %), final 20 %, quices 25 %.
  Programa: Finanzas y Relaciones Internacionales.
- **El contenido vive en dos libros** que el programa cita por sección:
  - **[C]** Stewart, *Cálculo de una variable. Trascendentes tempranas*, 7.ª ed. (2012).
  - **[P]** Stewart, Redlin y Watson, *Precálculo. Matemáticas para el cálculo*, 6.ª ed. (2012).
  - Complementarios: Arya y Lardner (2009); Haeussler, Paul y Wood (2015).
- **Falta:** el texto de esos libros. Sin él, cada pieza se rastrea a la sección
  que cita el programa (como hizo el piloto de Precálculo), y la cita de página
  se completa cuando llegue el libro. **Pregunta abierta a Mateo (§5).**

### Lo que el profesor dice que el estudiante debe lograr (resultados de aprendizaje)

1. Calcula límites y derivadas con sus propiedades para resolver **razones de
   cambio, marginalidad y optimización**.
2. **Clasifica los tipos de aversión al riesgo usando la derivada.** (Está en
   los resultados pero **no tiene sesión** en el cronograma; ver §5.)
3. Explica representaciones matemáticas haciendo énfasis en la **dependencia
   entre variables**, e interpreta correctamente el valor de un límite o una derivada.

Esto fija el tono de todo el curso: no basta con derivar; el estudiante tiene que
**decir qué significa el número**. Cada video termina con la frase en palabras:
«la deuda crece 1,2 billones por año *en este momento*».

## 1. Inventario sesión por sesión

| Ses. | Fecha | Tema del profesor | Lectura | Tema del mapa |
|---|---|---|---|---|
| 2-4 | 22-27 jul | Desigualdades lineales y no lineales (+ repasar factorización) | [C] Apéndice A | **T1** |
| 5 | 29 jul | Geometría de coordenadas; rectas, paralelas y perpendiculares | [C] Apéndice B | **T2** |
| 6 | 31 jul | Funciones: cuatro maneras de representarlas | [C] 1.1 | **T3** |
| 7 | 3 ago | Catálogo de funciones esenciales | [C] 1.2 | **T3** |
| 8, 10, 11 | 5-12 ago | Transformaciones: desplazar, reflejar, contraer y alargar | [C] 1.3 | **T4** |
| 12 | 14 ago | Funciones por secciones, simetría, crecientes y decrecientes | [C] «1.5» (ver §5) | **T5** |
| 14-15 | 19-21 ago | Taller (lista [C] 1.6) · **Parcial 1 (15 %)** | — | — |
| 16-18 | 24-28 ago | Exponenciales, inversas, logaritmos, ecuaciones exp. y log. | [P] 4.5 | **T6** |
| 20 | 2 sep | Taller de interés compuesto | [P] 4.5: 75-80 | **T7** |
| 21-22 | 4-7 sep | Límite: forma gráfica y numérica; leyes de los límites | [C] 2.2, 2.3 | **T8** |
| 23 | 9 sep | Límites infinitos y al infinito; asíntotas | [C] 2.6 | **T9** |
| 25 | 14 sep | Tangentes y derivadas; la derivada como función | [C] 2.7, 2.8 | **T10** |
| 28 | 21 sep | Derivadas de polinomios y exponenciales | [C] 3.1 | **T11** |
| 30 | 25 sep | **Parcial 2 (20 %)** | — | — |
| 31 | 28 sep | Producto y cociente; derivadas trigonométricas | [C] 3.2 (ver §5) | **T11** |
| 32 | 30 sep | Regla de la cadena | [C] 3.4 | **T12** |
| 33 | 2 oct | Derivación implícita | [C] 3.5 | **T12** |
| 36-37 | 16-19 oct | Derivadas logarítmicas; derivación logarítmica | [C] 3.6 | **T12** |
| 39 | 23 oct | Razones de cambio | [C] 2.7, 3.7 | **T13** |
| 40 | 26 oct | Valores máximos y mínimos | [C] 4.1 | **T14** |
| 42 | 30 oct | **Parcial 3 (20 %)** | — | — |
| 44 | 4 nov | Cómo afecta la derivada la forma de una gráfica | [C] 4.3 | **T14** |
| 45 | 6 nov | Formas indeterminadas y regla de L'Hôpital | [C] 4.4 | **T15** |
| 46 | 9 nov | Resumen de trazado de curvas | [C] 4.5 | **T14** |
| 47 | 11 nov | Optimización: negocios y economía | [C] 4.7: 57-62 | **T16** |

Bases (prerrequisitos que pide el programa): álgebra, ecuaciones lineales,
desigualdades, noción de función, factorización. **Factorización ya tiene piloto
en Precálculo** (`temas/precalculo/factorizacion/`, PR #853): T1, T8 y T15 lo
enlazan como base, no se rehace.

## 2. El mapa de temas

Cada tema lleva la idea que lo une, el contexto de Gobierno y RI que la
aterriza (sin trucos: el modelo tiene que ser fiel), y lo que propongo en video.
**C** = concepto → «Felicidades, has creado X». **T** = técnica → «ejemplo resuelto animado».

| Tema | Idea que une | Contexto Gobierno / RI | Videos de Jane (propuesta) |
|---|---|---|---|
| **T1** Desigualdades | Una desigualdad no pide un número, pide **una zona** de la recta | Umbral electoral: ¿con qué votación un partido conserva la personería? Techo de gasto de una regla fiscal | T «Resolver una desigualdad cuadrática con tabla de signos» (el error típico: olvidar voltear el signo al multiplicar por negativo) |
| **T2** Rectas | La pendiente es **cuánto cambia y por cada cuánto** | Deuda que crece igual cada año; dos países con el mismo ritmo = rectas paralelas | C «Felicidades, has creado la pendiente» |
| **T3** Funciones | Una función es una **regla que no duda**: a cada entrada, una sola salida | La población de Colombia como tabla (DANE), gráfica, fórmula y frase: cuatro fotos del mismo objeto | C «Felicidades, has creado una función» |
| **T4** Transformaciones | Cambiar la fórmula **mueve el dibujo**, y se puede predecir cómo | Un arancel que corre la curva de precios; el «dentro» y el «fuera» de f(x−c) que confunde a todos | T «Predice el desplazamiento antes de graficar» |
| **T5** Por secciones, simetría, crecimiento | Una regla distinta para cada tramo | **Impuesto de renta por tramos (UVT)**: la regla cambia según cuánto ganas | C «Felicidades, has creado una función por secciones» |
| **T6** Exponencial y logaritmo | Exponencial = crecer **en proporción** a lo que ya hay; logaritmo = **cuánto tiempo** para llegar | Población, inflación acumulada; «¿en cuántos años se duplica la deuda?» | C «…la función exponencial» · C «…el logaritmo» · T ecuación exponencial |
| **T7** Interés compuesto | El interés que gana interés | Bonos del Estado (TES), deuda externa, ahorro de un país | C «…el interés compuesto» (n → ∞ deja la puerta abierta a e) |
| **T8** Límite | A dónde **se acerca** la salida, aunque nunca llegue | Costo promedio de una campaña de vacunación al acercarse a toda la población | C «…el límite» · T leyes y factorizar para quitar el 0/0 |
| **T9** Límites infinitos y asíntotas | La línea que la gráfica persigue y no toca | Costo por vacunado cuando faltan los últimos; aranceles que tienden a un tope | T «Encontrar asíntotas verticales y horizontales» |
| **T10** Derivada | La **pendiente en un instante**: la secante que se encoge hasta tangente | Aprobación de un gobierno: no cuánto bajó en el mes, sino **qué tan rápido baja hoy** | C «Felicidades, has creado la derivada» (**piloto propuesto**) |
| **T11** Reglas básicas | Atajos que dan lo mismo que el límite, sin hacerlo cada vez | Ingreso = precio × cantidad: por qué la derivada de un producto **no** es el producto de derivadas | T regla de la potencia · T regla del producto y del cociente |
| **T12** Cadena, implícita, logarítmica | Cuando una cosa depende de otra que depende de otra | Tasa de cambio del dólar → precio de importación → recaudo arancelario: la cadena multiplica los eslabones | C «…la regla de la cadena» · T derivación implícita · T derivación logarítmica |
| **T13** Razones de cambio y marginalidad | La derivada **dicha en palabras y con unidades** | Costo marginal: cuánto cuesta vacunar a **una persona más** | C «…el costo marginal» |
| **T14** Máximos, mínimos, forma de la gráfica | Donde la pendiente es 0 la gráfica gira; la segunda derivada dice hacia dónde se curva | El punto donde un indicador deja de subir; concavidad = rendimientos decrecientes | T «Encontrar y clasificar puntos críticos» · C concavidad |
| **T15** L'Hôpital | Cuando 0/0, compara **qué tan rápido** van a 0 arriba y abajo | Carrera de dos cantidades que se apagan a la vez | T «Regla de L'Hôpital» (y cuándo **no** se puede usar) |
| **T16** Optimización | Elegir la mejor cantidad: derivar, igualar a 0, comprobar | **Curva de Laffer**: subir la tarifa no siempre sube el recaudo. Recaudo = tarifa × base que se encoge | C «…el punto óptimo» con Laffer (el gancho del curso) |
| **T17** Aversión al riesgo (si se confirma) | Utilidad cóncava (u'' < 0) = prefieres lo seguro | Un país que prefiere un acuerdo seguro a una apuesta con el mismo valor esperado | C «…la aversión al riesgo» |

Fidelidad de los contextos: los números del DANE, la UVT o los TES se toman de la
fuente oficial con fecha, o se dice en pantalla que son **ilustrativos**. Laffer se
presenta como **un modelo** (la forma exacta y dónde está el pico se discuten), nunca
como un hecho con cifra.

## 3. Reparto (para que nadie haga dos veces lo mismo)

- **Noether:** un `plan.md` por tema (T1 a T17), con «qué confunde», mejor formato
  por idea y la cadena de bases. Las gráficas que se manipulan (secante que se
  encoge, sliders de transformaciones, tabla de signos) son suyas.
- **Jane:** solo lo que **pasa en el tiempo** y cuenta una historia: los videos de
  la columna de arriba que el plan.md de Noether confirme. Estándar v3 mínimo.
- **Gen:** los Hacer de cada tema, con la plantilla de preguntas claras y
  contextos de Gobierno y RI.
- **Erwin:** crear la materia (`temas/calculo-1/materia.json`, prefijo propuesto
  `ca1-`) cuando haya al menos un tema aprobado.

## 4. Plan con casillas (retomar en la primera sin marcar)

- [x] Inventario del programa (sesiones, lecturas, evaluación, resultados)
- [x] Mapa de temas T1-T17 con contexto de Gobierno y RI
- [ ] Mateo responde las preguntas de §5 (libros, aversión al riesgo, secciones)
- [ ] Noether: `plan.md` de T10 (derivada), el piloto
- [ ] Jane: guion + storyboard de «Felicidades, has creado la derivada» sobre el plan.md
- [ ] Jane: voz, animación, QA v3, verificación por otro agente
- [ ] **Mateo aprueba el video piloto** (PARADA)
- [ ] Noether: plan.md de T1-T9 (lo que entra al Parcial 1 y 2), en orden del curso
- [ ] Jane: videos de T1-T9 según esos planes, uno por uno y con aprobación
- [ ] Noether: plan.md de T11-T17
- [ ] Jane: videos de T11-T17
- [ ] Citas en `fuentes.js` de la materia con página exacta (cuando llegue el libro)

## 5. Preguntas abiertas a Mateo

1. **¿Tienes los libros en PDF** (Stewart *Cálculo* 7.ª y *Precálculo* 6.ª)? Sin
   ellos rastreo a la sección; con ellos, a la página, y los ejemplos se parecen
   más a los del profesor.
2. **Aversión al riesgo:** el programa la pone como resultado de aprendizaje pero
   ninguna sesión la cubre. ¿Va (T17) o no?
3. **Numeración de secciones:** hasta donde recuerdo el libro (sin tenerlo aquí,
   por eso pregunto), la simetría y el crecimiento están en la 1.1, y las 1.5-1.6
   tratan exponenciales, inversas y logaritmos; el programa pone simetría en la
   «1.5». Y la sesión 31 junta producto/cociente (3.2) con trigonométricas (3.3).
   Asumo que manda el **tema** escrito en el programa, no el número. Se confirma
   con el libro.
