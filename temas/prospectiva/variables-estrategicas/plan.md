# Prospectiva · T6 Variables estratégicas — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-11 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuentes (material de la profesora; leídas **una vez**, no se reabren):
> - **Presentación base**: paso 3 «Variables estratégicas» → MICMAC · Retos; en «Herramientas vs
>   técnica»: aproximación de los posibles factores → **MICMAC-análisis estructural** para hallar las
>   variables estratégicas; **Ábaco de Régnier e IGO** para identificar los **direccionadores de
>   futuro**; gráfica de relación de variables. En [`../plan-curso.md`](../plan-curso.md) §2–§3.
> - **Godet (2000)**, ficha 6 «El análisis estructural» (fases, escala 0–3 y P, clasificación directa
>   e indirecta, plano influencia-dependencia, ejemplo nuclear francés, límites). En
>   [`../plan-curso.md`](../plan-curso.md) §6.
> - **Liévano y Londoño (2012)** (base de T1): sistema, variables y relaciones causales.
> Estética: `temas/sistema-visual.md`. **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**No todos los factores pesan igual: algunos mueven al resto.** El análisis estructural pregunta, par
por par, «¿esta variable influye directamente en aquella?», y con esas respuestas encuentra las
variables que **mueven el sistema** (mucha influencia) y las que **solo reciben** (mucha dependencia).
El MICMAC va más allá: sigue las influencias **indirectas** (A mueve a B, que mueve a C) y destapa
variables que parecían menores. Godet: en el estudio nuclear francés de 1972, «problemas de ubicación
de las centrales» pasó del puesto 32 al 10 al contar lo indirecto, y anticipó con casi diez años los
conflictos que vinieron. Las variables que salen de aquí se escriben como **retos** y pasan al juego de
actores (T7).

Caso guía: el listado de factores de **Altomira** (T5 FC8), reducido a ocho variables de juguete
(dichas así) para que la matriz quepa a 320 px. El ejemplo nuclear de Godet es real y citado.

Fidelidad (regla 10): la influencia se dibuja como **flecha con dirección** (i→j no es j→i); la
indirecta como un camino de dos flechas que se ilumina. El plano se dibuja con los ejes de Godet:
**dependencia en las abscisas, influencia en las ordenadas** (no al revés). El resultado se presenta
como «lo que el grupo percibe», nunca como «la verdad» (Godet: «un análisis estructural no es la
realidad, pero es un medio para verla»).

## 2. Ideas, qué confunde y formato

Leyenda: **FI** ficha · **SIM** simulador · **ER** ejemplo resuelto que se retira · **PyR** predice y
revela · **DIA** diagrama · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| VE1 | **Qué es el análisis estructural**: describir un sistema con una matriz que relaciona todos sus elementos, para hallar las variables esenciales a su evolución. Tres fases: listado de variables (internas y externas, cada una **definida**, máx. 70–80) → matriz de relaciones directas → variables clave con el MICMAC | Creer que la lista de factores ya es el resultado; saltarse la definición de cada variable | **FI** con las tres fases como tres pantallas que se encadenan + contraejemplo («una lista de 30 factores sin definir no es un análisis estructural») | T5 `prospectiva/listado-factores`, T1 `prospectiva/pensamiento-sistemico` | `prospectiva/analisis-estructural` |
| VE2 | **La pregunta de la matriz**: por cada par, «¿existe influencia **directa** de i sobre j?»; 0 si no; si sí, débil (1), mediana (2), fuerte (3) o potencial (P). Son n×(n−1) preguntas (~5.000 para 70) | Responder por las dos direcciones a la vez; marcar influencias **indirectas** como directas; confundir correlación con influencia | **PyR** + **SIM** pequeño: cuatro variables de Altomira; el estudiante llena 12 casillas tocando la flecha entre dos tarjetas (la flecha sale de la fila y llega a la columna). Revela dos casillas donde puso una indirecta | VE1, T1 `prospectiva/diagrama-causal` | `prospectiva/matriz-influencias` |
| VE3 | **Influencia y dependencia de cada variable**: la suma de su **fila** es su influencia (motricidad), la de su **columna** su dependencia | Cruzar fila y columna; creer que la variable con más casillas llenas es la más influyente sin mirar en qué dirección | **ER que se retira** (procedimiento): 1) sumas completas de la matriz de VE2; 2) falta una fila; 3) faltan una fila y una columna; 4) el estudiante solo con otra matriz. Autoexplicación: «¿por qué la fila mide lo que la variable **hace** y la columna lo que **recibe**?». Los números **viajan** de la casilla a la suma | VE2 | `prospectiva/influencia-dependencia` |
| VE4 | **El plano influencia-dependencia y sus zonas**: variables de **entrada** (mucha influencia, poca dependencia), de **enlace** (mucha y mucha: inestables, todo lo que les pasa rebota), **resultado** (poca influencia, mucha dependencia), **excluidas** (poca y poca) y el **pelotón** (en medio) | Leer los ejes al revés; creer que «resultado» = lo más importante; descartar las de enlace por ser «dependientes» | **SIM** (relación entre variables): el estudiante cambia un valor de la matriz y ve el punto moverse en el plano y cambiar de zona; las cinco zonas se nombran al cruzarlas. Luego **FI** de las cinco zonas con un ejemplo de Altomira cada una | VE3 | `prospectiva/plano-micmac` |
| VE5 | **Directa vs. indirecta (MICMAC)**: elevar la matriz a potencias cuenta los caminos de dos, tres… pasos; la clasificación indirecta puede subir variables ocultas. Ejemplo de Godet: «sensibilidad a los efectos externos» pasó del 5.º al 1.er puesto; «problemas de ubicación» del 32.º al 10.º | Creer que la clasificación directa basta; creer que el MICMAC «corrige» al grupo (solo reordena lo que el grupo dijo) | **PyR**: con la matriz de Altomira, el estudiante predice qué variable sube al contar lo indirecto; la animación **recorre los caminos** de dos pasos (flecha A→B→C que se ilumina) y el ranking se reordena con las tarjetas moviéndose. Cierre con el caso nuclear (cifras reales) | VE4 | `prospectiva/micmac-indirecto` |
| VE6 | **De las variables clave a los retos**: las variables estratégicas (las que mueven el sistema: zonas de entrada y enlace) se escriben como **retos** —un desafío que la organización debe enfrentar— y con el Ábaco de Régnier y el IGO se eligen los **direccionadores de futuro** | Dejar la variable como sustantivo («precio del café») sin volverla desafío; elegir por la zona sin pasar por los expertos y el IGO | **ER que se retira** (procedimiento corto: variable → reto): 1) completo; 2) falta el verbo del reto; 3) el estudiante solo. Luego el puente: las dos herramientas de T5 vuelven (mosaico e IGO mini) | VE5, T5 `prospectiva/abaco-regnier`, `prospectiva/igo` | `prospectiva/retos` |
| VE7 | **Qué no es el MICMAC**: no es la realidad sino cómo la percibe el grupo; el 80 % de los resultados confirman la intuición y el valor está en el **20 % contraintuitivo**; no se subcontrata a un consultor; toma meses | Creer que el programa «da la respuesta»; tomar el ranking al pie de la letra | **FI** con las cuatro advertencias de Godet + **PyR**: «el consultor entrega la matriz hecha; ¿le sirve a Altomira?» | VE5, T2 `prospectiva/prospectiva-estrategia` | `prospectiva/limites-micmac` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-VE1 | Variables sin definir («el mercado») | VE1 |
| E-VE2 | Marcar una influencia indirecta como directa | VE2 |
| E-VE3 | Sumar la columna para la influencia | VE3 |
| E-VE4 | Leer el plano con los ejes cambiados | VE4 |
| E-VE5 | Quedarse con la clasificación directa | VE5 |
| E-VE6 | Dejar la variable clave como sustantivo, sin reto | VE6 |
| E-VE7 | «El MICMAC dice que…» como si fuera un hecho | VE7 |

## 3. Bases y subtemas

- Bases: T1 `prospectiva/pensamiento-sistemico`, `prospectiva/diagrama-causal`; T5
  `prospectiva/listado-factores`, `prospectiva/abaco-regnier`, `prospectiva/igo`. Prepara: T7 (MACTOR
  toma los actores que controlan las variables clave y usa otro plano influencia-dependencia, el de
  actores), T9 (el morfológico parte de las variables clave).
- Matemática mínima: suma de filas y columnas, y la idea de «camino de dos pasos». Antes de crear un
  nodo de matrices, buscar en `src/bases/mapa.js`; si existe uno de matriz/tabla de doble entrada, se
  enlaza (matemáticas reutilizables).
- Subtemas: `matriz` (VE1–VE3) · `micmac` (VE4–VE5, VE7) · `retos` (VE6).
- Nodos `prospectiva/*` aún no en el mapa: filas en `piezas.borrador.json`.

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| VE2 | ¿Directa o indirecta? | Clasificar seis relaciones | facil | 10 |
| VE3 | Suma la matriz | Respuesta numérica: influencia y dependencia de dos variables | medio | 25 |
| VE4 | ¿En qué zona cae? | Ubicar seis variables en el plano por sus sumas | medio | 25 |
| VE4 | Encuentra el error (E-VE4) | Tocar el eje mal puesto | medio | 25 |
| VE5 | ¿Quién sube? | A-B-C-D con una matriz de 4×4 (la única del tema) | dificil | 40 |
| VE6 | Escribe el reto | Respuesta abierta corta con revisor de palabras clave | medio | 25 |
| Repaso | Mezclado T4–T6 | Mezcla | medio | 25 |

## 5. Orden en el camino

VE1 → VE2 → H «¿Directa o indirecta?» → VE3 → H «Suma la matriz» → VE4 → H «¿En qué zona cae?» →
H «Encuentra el error» → VE5 → H «¿Quién sube?» → VE6 → H «Escribe el reto» → VE7 → repaso T4–T6.

## 6. Colores, imágenes y mascotas

Mismos papeles: **cian** = influencia (lo que la variable hace; filas, eje vertical), **violeta** =
dependencia (lo que recibe; columnas, eje horizontal), **ámbar** = Altomira y sus variables internas,
**rosa** = el error (solo coral de marca para error de respuesta). El mismo cian marca la fila en la
matriz, la suma de influencia y el eje de influencia del plano (regla de un color por término). Sin
mascotas ni imágenes de Gemini salvo la escena del taller de Altomira (reutilizar la de T5): matriz,
flechas y plano llevan datos exactos y van con código.

## 7. Las cuatro preguntas

**Noether.** Idea: encontrar qué variables mueven el sistema. Confunde: la dirección de la influencia,
directa vs. indirecta, fila vs. columna, la lectura del plano y creer que el MICMAC es la verdad.
Formatos: ER que se retira en VE3 y VE6 porque son procedimientos (Renkl y Atkinson, 2003); SIM en VE2
y VE4 porque son relaciones (cambiar una casilla mueve un punto); PyR en VE5 y VE7 donde la intuición
falla (Kapur, 2014); los números que viajan de la casilla a la suma siguen la regla de procedimientos
animados y la contigüidad de Mayer. **Jane.** _(sin video necesario; si quiere, el caso nuclear
francés como historia de 60 s, en pausa)_ · **Gen.** _(pendiente)_

## 8. Decisiones (reversibles)

1. «Variables estratégicas = zonas de entrada y enlace» es la lectura usual del modelo de Mojica;
   Godet solo nombra «variables clave». Paráfrasis de Noether, marcada así.
2. «Retos» y «direccionadores de futuro» solo están **nombrados** en la presentación; la definición
   (variable estratégica escrita como desafío) es paráfrasis de Noether.
3. La elevación a potencias se muestra como **conteo de caminos**, sin álgebra de matrices: el curso es
   de Administración y la fuente no pide el cálculo.
4. La influencia potencial (P) se nombra en la ficha pero no entra en las matrices de juguete.
