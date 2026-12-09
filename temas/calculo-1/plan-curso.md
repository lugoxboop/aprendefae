# Cálculo 1 (FI302I) · Gobierno y Relaciones Internacionales — plan del curso

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video), **Gen** (Hacer), **Erwin** (bases, fórmulas, integración).
> Creado: 2026-12-09 16:18 (Bogotá). Estado: **borrador para revisión**.
> Parada: **nada se publica a estudiantes hasta que Mateo lo apruebe.**
> Estética: [`temas/sistema-visual.md`](../sistema-visual.md) (llega con el PR #853 del piloto) + el código de colores de cálculo de §4 de este archivo.

## 0. La fuente (una sola lectura; no se vuelve a abrir)

Programa de curso «Cálculo 1», docente **Daniel Arbeláez Alvarado**, Universidad Externado
de Colombia, FIGRI (programa: Finanzas y Relaciones Internacionales). 2 créditos, 48 sesiones
(L-M-V), 3 parciales (15 %, 20 %, 20 %), final (20 %), quices (25 %).

- Texto guía: **Stewart, *Cálculo de una variable. Trascendentes tempranas*, 7.ª ed.** (Apéndices A y B, cap. 1–4)
  y **Stewart, Redlin y Watson, *Precálculo*, 6.ª ed.** (§4.5, exponenciales, logaritmos, interés compuesto).
- Complementaria: Arya y Lardner (5.ª), Haeussler, Paul y Wood (13.ª): de ahí salen los nombres de
  economía que usa el curso (**costo marginal**, **ingreso marginal**, **utilidad**).
- Prerrequisitos que el profesor declara: álgebra básica, ecuaciones lineales, desigualdades, noción
  de función; geometría elemental y trigonometría. La sesión 2 dice textual **«Revisar casos de
  factorización»**: el piloto de Precálculo (`temas/precalculo/factorizacion/`) es la base directa.
- **Términos del profesor tal cual la fuente** (preguntas claras, regla 1): «desigualdades lineales y no
  lineales», «cuatro maneras de representar una función: verbal, tabular, gráfica y algebraica»,
  «un catálogo de funciones esenciales», «nuevas funciones a partir de funciones viejas»,
  «desplazamientos, reflexiones, contracciones y alargamientos», «funciones definidas por secciones»,
  «límite de una función», «leyes de los límites», «límites infinitos y al infinito», «asíntotas»,
  «tangentes», «la derivada como una función», «regla del producto», «regla del cociente»,
  «regla de la cadena», «derivación implícita», «derivación logarítmica», «razones de cambio»,
  «valores máximos y mínimos», «formas indeterminadas y regla de l'Hospital», «trazado de curvas»,
  «optimización», «marginalidad», «aversión al riesgo».

## 1. La idea que une el curso

**Cálculo es la matemática de «cuánto cambia una cosa cuando cambia otra».**

El curso entero es una sola pregunta que se va afilando:
1. *¿Qué depende de qué?* (funciones, T3–T5).
2. *¿A qué valor se acerca?* (límites, T7).
3. *¿Qué tan rápido cambia, justo ahora?* (derivada, T8–T9).
4. *¿Y eso para qué?* (razones de cambio, marginalidad, máximos, optimización, riesgo, T10–T11).

Hilo concreto para Gobierno y RRII: **una campaña y un gobierno**. La misma historia
recorre el curso, con números inventados y dichos como tales (nada de datos «reales» que no lo sean):
una encuesta de aprobación que sube y baja, el presupuesto de un ministerio, impuestos por tramos,
la deuda de un país que crece con interés compuesto, la población que se proyecta, el costo de una
política pública y cuánto cuesta «una unidad más» (marginalidad).

Respaldo: aprender con problemas del propio campo aumenta el interés y la transferencia
(*utility-value interventions*, Hulleman y Harackiewicz, 2009); el resto del método es el del piloto
(concreto → abstracto, ejemplo resuelto que se retira, predice y revela, práctica mezclada).

## 2. Los temas (en el orden del profesor)

| # | Tema (`id`) | Sesiones | Fuente | Ideas | Bases de entrada |
|---|---|---|---|---|---|
| T1 | Desigualdades lineales y no lineales (`desigualdades`) | 2–4 | Stewart Cálc. Apéndice A | 9 | igualdad, ecuación, factorización |
| T2 | Geometría de coordenadas y rectas (`rectas`) | 5 | Apéndice B | 6 | leer-grafica, fracciones |
| T3 | Funciones (`funciones`) | 6, 7, 12 | §1.1, §1.2 (y §1.5 según el programa) | 10 | T1, T2 |
| T4 | Nuevas funciones a partir de funciones viejas (`transformaciones`) | 8, 10, 11 | §1.3 | 7 | T3 |
| T5 | Exponenciales, inversas y logaritmos (`exponenciales-logaritmos`) | 14, 16–18 | §1.4–1.6; Precálculo cap. 4 | 9 | T3, T4, potencias |
| T6 | Interés compuesto (`interes-compuesto`) | 20 | Precálculo §4.5 ej. 75–80 | 5 | T5, porcentajes |
| T7 | Límites (`limites`) | 21–23 | §2.2, §2.3, §2.6 | 9 | T3, factorización |
| T8 | La derivada (`derivada`) | 25 | §2.7, §2.8 | 6 | T2, T7 |
| T9 | Reglas de derivación (`reglas-derivacion`) | 28, 31–33, 36–37 | §3.1–3.6 | 9 | T5, T8 |
| T10 | Razones de cambio y marginalidad (`razones-de-cambio`) | 39 | §2.7, §3.7 | 5 | T8, T9 |
| T11 | Máximos, mínimos, gráficas y optimización (`optimizacion`) | 40, 44–47 | §4.1, §4.3, §4.4, §4.5, §4.7 | 9 | T9, T10 |

**Total: 84 ideas → 84 Aprender de Noether** (algunas ideas llevan dos formatos, p. ej. PyR + ER),
más 11 videos de Jane donde la tabla lo pide y unos 65 Hacer de Gen (propuesta). Cada tema tiene su `plan.md` con la tabla de formato.

Los talleres, parciales y festivos del programa no son temas: los talleres se cubren con el
**repaso mezclado y espaciado** al final de cada tema y uno por parcial (Gen):
- Repaso Parcial 1 (S15): T1–T4 · Repaso Parcial 2 (S30): T5–T8 y §3.1 · Repaso Parcial 3 (S42): T9–T10 y §4.1 · Repaso final: todo.

## 3. La cadena de bases (en datos: `src/bases/mapa.js`, lo carga Erwin)

```
fundamentos/igualdad ─► fundamentos/ecuacion ─► T1 desigualdades ─┐
precalculo/factorizar ─────────────────────────► T1 (no lineales)  ├─► T3 funciones ─► T4 transformaciones ─► T5 exp/log ─► T6 interés
fundamentos/leer-grafica ─► T2 rectas (pendiente) ─────────────────┘           │                                │
                                    │                                          └──────────► T7 límites ◄─────────┘
                                    └──────────────────────────────────────────► T8 derivada ◄─┘
                                                                                     └─► T9 reglas ─► T10 razones de cambio ─► T11 optimización
```

Bases que **faltan** en el mapa y propongo a Erwin (nodos nuevos, materia `calculo-1` salvo indicado):
`fundamentos/intervalos` · `fundamentos/valor-absoluto` · `fundamentos/plano-cartesiano` ·
`precalculo/fracciones-algebraicas` (ya es F11 del piloto) · `precalculo/racionalizar` ·
`fundamentos/trigonometria-basica` (seno y coseno como coordenadas; el profesor la «recomienda»).

Etiquetas de concepto: `calculo-1/<concepto>` (lista completa en cada `plan.md`, columna «Etiqueta»).
Ids de pieza: prefijo **`c1-`** (libre en todo el repo, comprobado con grep el 9-dic):
`c1-<tema3>-a01-<nombre>` (Aprender), `-v` (video), `-h` (Hacer). Abreviaturas de tema:
`des rec fun tra exl int lim der reg raz opt`.

## 4. El código de colores de cálculo (los mismos cuatro colores del sistema visual)

El sistema visual (§4.5) pide que cada tema no de factorización defina sus papeles con los
mismos cuatro colores. En **todo Cálculo 1** son estos, fijos, para que el estudiante no
reaprenda el código en cada tema:

| Papel | Clase | Color | Ejemplos |
|---|---|---|---|
| **Entrada** (variable independiente) | `.t-lin` | cian | x, t (tiempo), q (cantidad), el eje horizontal |
| **Salida** (variable dependiente) | `.t-cuad` | violeta | y, f(x), C(q), A(t) (aprobación), la curva |
| **Lo que cambia / la pendiente** (parámetro que mueves, razón de cambio, derivada) | `.t-fac` | rosa | m, h, k, a, Δx, f′(x), la recta tangente |
| **Constante / número fijo** | `.t-cte` | ámbar | 2, b, el límite L, la asíntota, el umbral |

Reglas extra de cálculo: el **eje** de la entrada es cian y el de la salida violeta (también en las
gráficas de Jane y Gen); la recta tangente y su pendiente siempre rosa; un valor que «se acerca»
(límites) es cian que se mueve hacia un punto ámbar. El color nunca es la única pista: cada eje lleva
su letra y cada recta su rótulo.

## 5. Mascotas (solo si la metáfora es fiel)

| Mascota | Papel en Cálculo 1 | Dónde sí | Dónde no |
|---|---|---|---|
| Panda con la **balanza** (la del piloto) | Igualdad y desigualdad: balanza inclinada = «es mayor» | T1 sumar/restar a ambos lados | **Multiplicar por un negativo**: la balanza no puede mostrar por qué se invierte; ahí se usa la **recta numérica** (reflejo), y se dice |
| Gato con gafas | Comprueba con números («probemos x = 0») | Todas las comprobaciones; tabla de signos; T7 tabla numérica | Como prueba: comprobar no demuestra |
| Teo (zorro con gorra) | El asesor de campaña que lee la encuesta | Contexto de T3, T8, T10, T11 | Dentro de una gráfica abstracta (no tapa la curva) |
| Ninguna | — | Definición formal de límite, reglas de derivación en abstracto | Forzar mascota está prohibido (regla 10) |

El **velocímetro** de la aprobación (cuántos puntos por semana, *ahora mismo*) es la metáfora de la
derivada: es fiel (rapidez instantánea = derivada) y la usa Stewart (§2.7).

## 6. Formato por tema (conteo de las tablas de cada `plan.md`; una idea puede llevar dos)

| Formato | Cuántos | Dónde pesa |
|---|---|---|
| **SIM** simulador (Noether) | 28 | T2 pendiente, T4 transformaciones (deslizadores a, h, k), T6 interés, T7 límites, T8 secante → tangente, T11 forma de la gráfica |
| **ER** ejemplo resuelto que se retira (Noether) | 35 | T1, T5, T7 leyes, T9 todas las reglas, T11 optimización |
| **FI** ficha (Noether) | 21 | definiciones: intervalo, función, dominio, catálogo, logaritmo, límite, derivada |
| **PyR** predice y revela (Noether) | 23 | los errores de intuición: invertir el signo, (f∘g), límite ≠ f(a), (fg)′ ≠ f′g′, máximo en el borde |
| **Diagrama** (Noether) | 3 | T1 estrategia, T7 qué ley/qué truco, T9 qué regla uso |
| **VID** video (Jane) | 11 | algo que pasa en el tiempo: la secante que se vuelve tangente, el interés que capitaliza, la regla de la cadena como engranajes, la historia de la campaña |

## 7. El orden y los lotes de producción

Orden para el estudiante: **Aprender → práctica corta → siguiente idea**, tema por tema, en el orden
del profesor (la tabla §2). Los Hacer del repaso de parcial se desbloquean al terminar sus temas.

Lotes de Noether (cada lote: construir, autoevaluar contra el Kit, recorrer a 320 y 375 px, video):
1. **T1 + T2** (antes del Parcial 1, son las primeras clases).
2. **T3 + T4.**
3. **T5 + T6.**
4. **T7 + T8.**
5. **T9.**
6. **T10 + T11.**

## 8. Preguntas para Mateo — respondidas el 2026-12-09

> **Decidido por Mateo (9-dic):** 1) la aversión al riesgo **sí entra**, al final de T11 (O9); 2) derivadas de seno y coseno en **un solo Aprender corto** (G5). La 3 sigue como está.


1. **Aversión al riesgo.** Está en las competencias y en los resultados de aprendizaje («clasifica los
   diferentes tipos de aversión al riesgo haciendo uso de la derivada»), pero **no aparece en ninguna
   sesión**. Lo pongo como la última idea de T11 (función de utilidad cóncava, lineal o convexa ↔ averso,
   neutral, amante del riesgo, con la segunda derivada). ¿Entra, o el profesor lo ve en otra materia?
2. **Derivadas trigonométricas** (sesión 31): el resto del curso no usa trigonometría. Las dejo en una
   sola idea de T9, sin aplicaciones. ¿Bien?
3. El programa dice «Finanzas y Relaciones Internacionales» y el encargo dice Gobierno y RRII: tomo
   **GRI** como la facultad y los ejemplos de política, economía pública y encuestas.

## 9. Qué necesita de Erwin (Célula A)

- Crear la materia **`calculo-1`** para la facultad **GRI** «en preparación» (es suya: no creo el
  `materia.json`). Propuesta: nombre «Cálculo 1», profesor «Daniel Arbeláez Alvarado», prefijo `c1-`,
  tono `cielo`, icono `FunctionSquare`, y los 11 temas de §2 con su `id`.
- Los nodos del mapa de bases de §3 y de cada `plan.md` (columna «Etiqueta»), y los nodos que faltan.
- **Graficador común** (`<Grafica>`: ejes coloreados por papel, curva, punto que se arrastra, recta
  tangente, asíntotas punteadas, zoom), legible a 320 px. Lo usan T2–T11 y los Hacer de Gen: debe ser
  compartido. Mientras no exista, construyo una versión mínima aislada, marcada para reemplazarse.
- El **teclado matemático** y el revisor de equivalencia del piloto, ampliado a intervalos
  (`(-∞, 3]`), desigualdades y funciones (`e^x`, `ln`, `√`).
