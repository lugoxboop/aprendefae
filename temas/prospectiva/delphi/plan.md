# Prospectiva · T8 Delphi — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-11 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuentes (material de la profesora; leídas **una vez**, no se reabren):
> - **Presentación base**: Delphi «califica la ocurrencia de un evento futuro y los elementos que lo
>   impulsan · reconoce la presencia de tecnologías de futuro · complejidad mediana».
> - **Godet (2000)**, ficha 9 «Método Delphi». En [`../plan-curso.md`](../plan-curso.md) §6.
> - «Tema 2. Un estudio Delphi…»: **Acero, L. A. (2015)**, *Un estudio DELPHI de la sociedad y la
>   seguridad pública colombiana del posconflicto: una visión de futuro al 2032*, Revista Criminalidad
>   57(2): 267–285. Extraído aquí en §9.
> Estética: `temas/sistema-visual.md`. **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**Preguntar a muchos expertos, por separado y en rondas, para ver dónde convergen.** El Delphi no
adivina el futuro: muestra qué tanto **acuerdo** hay entre quienes más saben sobre cuándo y con qué
fuerza ocurrirá un hecho. Lo que lo hace distinto de una reunión es que los expertos **no se ven**
(anónimo, a distancia): así nadie se pliega al jefe ni al más elocuente (Godet: «eliminación de
líderes»; Acero: control de «fenómenos de dominancia, autoridad o afiliaciones interpersonales»). Y lo
que lo hace distinto de una encuesta es la **segunda ronda**: cada experto vuelve a responder viendo
la síntesis del grupo.

Caso guía: el estudio **real** de Acero (2015), 48 expertos, posconflicto colombiano al 2032 — es la
lectura del curso y se usa con sus cifras. Altomira aparece solo en la práctica (diseñar su propio
mini-Delphi), dicha como inventada.

Fidelidad (regla 10): las rondas se dibujan como **cuestionarios que van y vuelven** entre expertos
aislados (sin flechas entre expertos); el consenso como el **porcentaje** que el estudio reporta, no
como «verdad». El tema es sensible (seguridad, posconflicto): se tratan los hallazgos como
**percepciones de expertos en 2014**, con su fecha, sin juzgar si se cumplieron.

## 2. Ideas, qué confunde y formato

Leyenda: **FI** ficha · **SIM** simulador · **ER** ejemplo resuelto que se retira · **PyR** predice y
revela · **DIA** diagrama · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| DE1 | **Qué es el Delphi y para qué**: consulta a expertos por cuestionarios sucesivos, anónimos y a distancia, para hacer emerger **convergencias de opinión** sobre hechos futuros y reducir la incertidumbre | Creer que es una encuesta de una sola vez, o una reunión de expertos; creer que el resultado es una predicción | **PyR** (problema antes): «Altomira reúne a 8 expertos en una sala y el gerente habla primero; ¿qué pasa con las opiniones?» → revela el efecto de líderes y por qué el Delphi los aísla. Luego **FI** con contraejemplos (grupo focal, encuesta única) | T4 `prospectiva/fuentes-prospectiva`, T5 `prospectiva/abaco-regnier` | `prospectiva/delphi` |
| DE2 | **Las rondas (circulaciones)**: 1) definir el tema y recopilar; 2) elegir expertos; 3) cuestionario abierto, validado con una muestra de control; 4) primera circulación; 5) síntesis (moda + análisis cualitativo) → lista manejable de hechos; 6) segundo cuestionario con importancia, tiempo de ocurrencia, restricciones y necesidades de colaboración; 7) segunda circulación; 8) análisis (media, moda, percentil) y aceptación si el consenso está entre 75 % y 100 % | Saltar la validación; creer que en la 2.ª ronda se pregunta lo mismo; no ver que la síntesis vuelve a los expertos | **ER que se retira** (procedimiento) con el estudio de Acero: 1) los ocho pasos completos con sus fechas (junio y septiembre de 2014); 2) falta la síntesis entre rondas; 3) faltan dos; 4) el estudiante arma el de Altomira. Los cuestionarios **viajan** entre investigador y expertos. Autoexplicación: «¿por qué la segunda ronda muestra la síntesis de la primera?» | DE1 | `prospectiva/rondas-delphi` |
| DE3 | **Quién es experto**: elegido por su **capacidad de encarar el futuro**, no por su título; independencia entre ellos. Acero: 48 expertos (8 de inteligencia policial, 10 directivos, 20 oficiales de la Escuela de Estudios Superiores de Policía, 2 + 2 docentes universitarios, 6 investigadores). Godet: ~100 invitados y no menos de 25 al final | Creer que más títulos = mejor experto; creer que el número no importa (abandonos) | **FI** con el panel de Acero como gráfica de barras (cifras reales) + **PyR**: «¿a quién invitarías al Delphi de Altomira?» con seis perfiles | DE1 | `prospectiva/expertos-delphi` |
| DE4 | **Hechos portadores de futuro y consenso**: lo que se califica son hechos que «pueden cambiar el curso normal de los acontecimientos»; el resultado es cuánto acuerdo hay sobre si **aumentan o disminuyen** y **cuándo** (bloques de cuatro años al 2032). Ej. real: delincuencia común urbana aumenta, 87,3 % de consenso (2015–2019); transferencia de conocimiento criminal, 81,2 %; corrupción **disminuye**, 79,3 % | Leer 87,3 % como probabilidad de que ocurra; creer que «consenso alto» = «verdad» | **SIM**: el estudiante ve las barras aumenta/disminuye de cinco hechos de la figura 3 de Acero; mueve el umbral de aceptación (Acero usa 75 %) y ve qué hechos quedan dentro. Predicción antes: «¿cuál tuvo más consenso?» | DE2, T4 `prospectiva/tendencias-megatendencias` | `prospectiva/hechos-portadores` |
| DE5 | **Delphi vs. Ábaco de Régnier**: los dos consultan expertos; el Delphi **busca convergencia** con rondas anónimas; el ábaco **no busca el consenso** sino el debate abierto con colores, y pueden combinarse (Delphi-Ábaco) | Creer que son lo mismo con distinta forma | **FI** lado a lado (variación contrastada) + **PyR**: dos situaciones de Altomira, ¿cuál herramienta usarías? | DE1, T5 `prospectiva/abaco-regnier` | `prospectiva/delphi-vs-abaco` |
| DE6 | **Límites y cuidados**: las preguntas deben ser precisas, cuantificables e independientes; el campo bien definido para que todos entiendan lo mismo; abandonos; el resultado es la percepción de un panel en una fecha (Acero: posturas de 2014) | Preguntas dobles o vagas («¿mejorará la seguridad y la economía?»); tomar el resultado como dato duro | **PyR** «encuentra la pregunta mala» en un cuestionario de Altomira (tres preguntas, una doble, una vaga) + **FI** con las tres reglas de Godet | DE2 | `prospectiva/limites-delphi` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-DE1 | Llamar Delphi a una reunión de expertos | DE1 |
| E-DE2 | Hacer una sola ronda | DE2 |
| E-DE3 | Elegir expertos solo por cargo o título | DE3 |
| E-DE4 | Leer el porcentaje de consenso como probabilidad | DE4 |
| E-DE5 | Decir que el ábaco busca consenso | DE5 |
| E-DE6 | Pregunta doble en el cuestionario | DE6 |

## 3. Bases y subtemas

- Bases: T4 `prospectiva/fuentes-prospectiva` (consulta a expertos), `prospectiva/tendencias-megatendencias`;
  T5 `prospectiva/abaco-regnier`. Prepara: T9 (SMIC también consulta expertos, con probabilidades) y el
  plan vigía (hechos portadores que se vigilan).
- Matemática mínima: porcentaje y moda. Buscar en `src/bases/mapa.js` los nodos de porcentaje y
  medidas de tendencia central (Precálculo T7 proporciones) y enlazarlos en vez de crear otros.
- Subtemas: `metodo` (DE1–DE3, DE6) · `resultados` (DE4) · `comparar` (DE5).
- Nodos `prospectiva/*` aún no en el mapa: filas en `piezas.borrador.json`.

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| DE1 | ¿Delphi o no? | Clasificar cinco consultas | facil | 10 |
| DE2 | Ordena las rondas | Ordenar los ocho pasos | medio | 25 |
| DE4 | ¿Pasa el umbral? | Con un umbral dado, marcar los hechos aceptados (cifras de Acero) | medio | 25 |
| DE4 | Encuentra el error (E-DE4) | Tocar la frase que lee consenso como probabilidad | medio | 25 |
| DE5 | ¿Delphi o ábaco? | A-B-C-D (la única del tema) | medio | 25 |
| DE6 | Arregla la pregunta | Respuesta abierta corta: separar una pregunta doble | dificil | 40 |
| Repaso | Mezclado T5–T8 | Mezcla | medio | 25 |

## 5. Orden en el camino

DE1 → H «¿Delphi o no?» → DE2 → H «Ordena las rondas» → DE3 → DE4 → H «¿Pasa el umbral?» →
H «Encuentra el error» → DE5 → H «¿Delphi o ábaco?» → DE6 → H «Arregla la pregunta» → repaso T5–T8.

## 6. Colores, imágenes y mascotas

**Cian** = hecho portador de futuro y «aumenta»; **rosa** = «disminuye» cuando es un riesgo que baja
(y en las barras se rotula siempre con palabra, no solo color); **ámbar** = expertos y el
investigador; **violeta** = la síntesis que vuelve en la 2.ª ronda. Imágenes de Gemini (Browser 1):
una escena de expertos aislados recibiendo un sobre (sin uniformes ni símbolos institucionales
reales). Sin mascotas. Barras y umbral con código (datos exactos de Acero).

## 7. Las cuatro preguntas

**Noether.** Idea: convergencia de expertos aislados en rondas. Confunde: Delphi vs. reunión o
encuesta, la segunda ronda, consenso vs. probabilidad, Delphi vs. ábaco. Formatos: PyR donde la
intuición falla (DE1, DE4, DE6; Kapur, 2014); ER que se retira en DE2 porque es un procedimiento
(Renkl y Atkinson, 2003); SIM en DE4 porque el umbral de aceptación es una relación (umbral → hechos
aceptados); FI lado a lado en DE5 (variación contrastada). El caso real con cifras da concreción
(Mayer). **Jane.** _(el viaje de los cuestionarios del estudio de Acero, 60 s, en pausa)_ · **Gen.**
_(pendiente)_

## 8. Decisiones (reversibles)

1. Se usa el estudio de Acero tal cual (es la lectura del curso) con sus cifras y su fecha; los
   hallazgos se presentan como percepciones de expertos en 2014, sin evaluar si se cumplieron.
2. Acero llama al Delphi «método de pronosticación cualitativo»; el curso (T1) distingue prospectiva
   de pronóstico. Se dice en DE4: el Delphi mide **acuerdo** entre expertos; no se corrige a la autora.
3. Godet habla de correo postal; Acero usó correo electrónico. Se enseña «a distancia y anónimo».
4. «Reconoce la presencia de tecnologías de futuro» (presentación) se menciona en DE1 como uno de sus
   usos; el caso de Acero no es tecnológico, y se dice.

## 9. Lo extraído de Acero (2015) — no se reabre

- **Objetivo**: los «hechos portadores de futuro» que explicarán el futuro social y de seguridad
  pública de Colombia al 2032, y la «carta de navegación» para la Policía Nacional. Horizonte de 17 años
  (referencia: política de competitividad al 2032); bloques de cuatro años.
- **Estado del arte**: posconflicto en Guatemala, El Salvador, Nicaragua (≈22.000 excontras y soldados
  rearmados en menos de un año) y República Centroafricana; posconflicto según Galtung (antes, durante,
  después); construcción de paz minimalista, maximalista e intermedia (Rettberg, 2003).
- **Método**: Delphi (Linstone y Turoff, 2002); cuatro focos: sociedad del futuro, criminalidad,
  conflicto social y delitos ecológicos. Margen de error del 5 %; control de dominancia, autoridad y
  afiliaciones; «retroalimentación controlada». Muestreo no probabilístico por grupos: **48 expertos**
  (8 inteligencia policial, 10 directivos de la Policía, 20 oficiales de la Escuela de Estudios
  Superiores de Policía, 2 UNAD, 2 Universidad Militar Nueva Granada, 6 investigadores del Centro de
  Inteligencia Prospectiva).
- **Pasos**: definición del tema y fuentes abiertas → selección de expertos → cuestionario de la 1.ª
  circulación (preguntas abiertas) → validación con muestra de control → 1.ª circulación (junio 2014,
  correo) → análisis (moda + cualitativo) → cuestionario de la 2.ª (importancia, tiempo de ocurrencia,
  restricciones, necesidades de colaboración) → 2.ª circulación (septiembre 2014) → análisis (media,
  moda, percentil; aceptación con **75 %–100 % de consenso**) → argumentación de hechos portadores.
- **Resultados (sociedad)**: comunitarismo (Etzioni) como rasgo de la sociedad del futuro: veeduría
  social 80,25 % (2015–2019), respeto por las diferencias y resolución pacífica 79,9 % (2020–2028),
  valores de dignidad 75,3 % (2029–2032).
- **Resultados (criminalidad, figura 3)**: delincuencia común urbana aumenta 87,3 % (2015–2019; baja
  después de 2020); transferencia de conocimiento criminal 81,2 % (2015–2023); alianza de grupos
  subversivos 78,5 %; delitos transnacionales 77,8 %; corrupción **disminuye** 79,3 %.
- **Conclusiones**: posconflicto sin infraestructura económica, política y de seguridad agudiza crisis
  latentes («efecto diáspora»); la Policía debe renovar su estructura organizacional y funcional.
