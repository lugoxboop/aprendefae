# Ecuaciones (Precálculo, T6) · los Hacer de Gen — casillas

> Etapa `ecuaciones.actividades` de la orden `0001-precalculo-fae`.
> Plan: `temas/precalculo/ecuaciones/plan.md` (Noether, en main). **Se marca cada casilla
> al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** las decisiones de la oficina de cooperación para la
   cumbre. El estudiante sigue siendo el **analista de presupuestos** (T2–T5). El **panda**
   sostiene la balanza de la igualdad (Q1–Q4, como B0 del piloto); el **conejo** es el
   pasante que se equivoca (los «encuentra el error»); el **gato** comprueba con números;
   **Teo** (zorro) trae los problemas (Q5, Q13) y el salón (cuadráticas). Cifras inventadas,
   y se dice.
2. **Q6 no tiene Hacer propio:** su Hacer es `pc-fac-h10-producto-cero` del piloto (PR #850),
   igual que su Aprender es F10 (decisión 1 del plan). Los errores E-Q4 y E-Q5 entran en h05.
3. **Lo común es propio del tema** (`piezas/comun/`): `oficina.jsx`, `presupuesto.jsx`,
   `algebra.js`, `numeros.js`, `racional.js` copiados del T5 (PR #898). Cambios: el revisor
   distingue mayúsculas (I = P·r·t) y evalúa con x fraccionario. **Nuevos:** `lineal.js` (la
   ecuación a·x + b = c·x + d exacta y la operación a los dos lados), `balanza.jsx` (la
   balanza ilustrada B0 con la ficha rosa que cae en los dos platos) y `soluciones.jsx`
   (escribir **todas** las soluciones como fichas, o «No tiene solución», con retro de la
   que falta y la que sobra). Marcados para reemplazo por el teclado y revisor de #849.
4. **Colores del plan §6:** x cian, constante ámbar, la operación a ambos lados rosa (ficha
   con borde punteado y texto: nunca solo color), x² violeta. Sobre papel claro, los mismos
   papeles en tono oscuro para el contraste.
5. **Paso 6:** balanza (columna y viga) de los ilustrados de Gemini ya revisados de Macro;
   objetos de escena de `public/gestion-proyectos/ilustrados/`. A mano solo lo exacto:
   el modelo de área de completar el cuadrado, la parábola del discriminante y las fichas.
6. **Puntaje con la escala de la casa** (plan §4). **A-B-C-D: solo h03** (1 de 11).
7. **Mascotas en Q8–Q11:** el plan §6 propone «sin mascota» en completar el cuadrado y la
   fórmula; manda la REGLA MAESTRA de Mateo (visual con mascotas en la acción): Teo embaldosa
   y el gato proyecta la parábola, siempre fuera del modelo exacto, que queda limpio.
8. **Q11 sin irracionales:** todas las respuestas son racionales, porque el campo de
   soluciones aún no tiene raíz (#849). Completar el cuadrado y la fórmula se practican con
   discriminante cuadrado perfecto; las de raíz irracional esperan el teclado común.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-ec-h01-balanza-dias | Q1–Q2 | La balanza de los días | Elegir la operación; la balanza la hace en los dos platos (se retira: b5 se escribe) | fácil |
| [x] | pc-ec-h02-libreta-lineal | Q2–Q3 | La libreta del pasante | Tocar la primera línea mala (E-Q1, E-Q2, E-Q3) y escribir x | medio |
| [x] | pc-ec-h03-una-ninguna-infinitas | Q4 | ¿Una, ninguna o infinitas? | A-B-C (la única) + la balanza prueba valores | fácil |
| [x] | pc-ec-h04-que-tasa | Q5 | ¿Qué tasa hace falta? | Despejar la letra pedida y escribir el número | medio |
| [x] | (enlace) pc-fac-h10-producto-cero | Q6 | La balanza en cero | Ya construida en el piloto | — |
| [x] | pc-ec-h05-soluciones-perdidas | Q6–Q7 | Las soluciones perdidas | Tocar la línea mala (E-Q4, E-Q5, E-Q6) y escribir todas las soluciones | medio |
| [x] | pc-ec-h06-esquina-que-falta | Q8–Q9 | La esquina que falta | Completar el cuadrado con el modelo de área; luego la fórmula | medio |
| [x] | pc-ec-h07-cuantas-soluciones | Q10 | ¿Cuántas soluciones? | Escribir el discriminante, decidir y ver la parábola | fácil |
| [x] | pc-ec-h08-elige-metodo | Q11 | Elige el método | Elegir método y resolver, mezclado | difícil |
| [x] | pc-ec-h09-sirve-solucion | Q12 | ¿Sirve esa solución? | Tocar las soluciones que se descartan; el gato prueba | medio |
| [x] | pc-ec-h10-plantea-resuelve | Q13 | Plantea y resuelve | Armar la ecuación con fichas y responder en el contexto | difícil |
| [x] | pc-ec-h11-repaso-salon | T4–T6 | Repaso del salón | Escribir las soluciones, tipos mezclados | medio |

## h01 · La balanza de los días (spec)

- **Ingenio:** el panda pone la cuenta en la balanza (B0). El analista elige una operación
  de cuatro fichas rosas; la balanza la hace **en los dos platos** (la ficha cae en los dos)
  y la viga sigue nivelada: cada paso da una ecuación equivalente. Se termina cuando x queda
  sola; el panda mete el valor en la original. Toda ficha es válida, pero no todas acercan
  (retro propia por ficha; «Deshacer»). Retirada (M4): b1 con pista, b2–b4 sin pista, b5 sin
  fichas (se escribe x). Respaldo: modelo fiel manipulable; Renkl y Atkinson (2003); Chi (1994).
- **Contexto (28):** «El panda pone cada cuenta de la cumbre en una balanza: x es lo que no
  se sabe. Lo que haces a un plato, la balanza lo hace al otro.» **Rol:** analista de
  presupuestos de la cumbre. **Reto (7):** «Deja la x sola en un plato.» · En juego: «Haz lo
  mismo a los dos platos.» (7) · b5: «Sin fichas: ¿cuánto vale x?» (5)
- **Visual:** portada con el panda (165 px) entre el calendario y la bolsa de dinero
  ilustrados; en juego, la balanza ilustrada a lo ancho (≈ 340 × 200 px) con los platos de
  papel, el panda al pie y la lista de pasos con la operación en rosa al lado.
- **Ítems:** b1 2x + 6 = 10 · b2 3x − 4 = 11 · b3 5x + 3 = 2x + 15 · b4 x/4 + 1 = 3 ·
  b5 4x − 7 = 2x + 5 (típicos: −1 signo al pasar, 2 y 1/3).
- **Puntaje:** fácil, 10 FP × %: cuenta el ítem si llega por la ruta corta (sin pasos que alejan).

## h02 · La libreta del pasante (spec)

- **Ingenio:** el conejo pasante resolvió en su libreta; se toca la **primera** línea mala (o
  «No hay error») y se escribe el x bueno. Luego la **balanza prueba en la original** los dos
  valores (botones «Libreta» y «Bueno»): con el de la libreta la viga se inclina, con el bueno
  se nivela, y cada plato muestra la sustitución y su valor. e1 E-Q1, e2 E-Q2, e3 y e5 E-Q3,
  e4 sin error (buscar errores donde no hay también se practica). e1 primero, e2–e4 al azar,
  e5 al final. Respaldo: ejemplos erróneos (Große y Renkl, 2007); comprobar sustituyendo (Q1).
- **Contexto (23):** «El pasante resolvió en su libreta las ecuaciones de la cumbre. A veces
  hace una operación en un solo término o en un solo lado.» **Rol:** analista. **Reto (9):**
  «Toca la primera línea con error y corrígela.» · En juego: «¿Cuánto vale x de verdad?» (6)
- **Visual:** portada con el conejo entre la libreta y el escritorio ilustrados; en juego, la
  libreta de papel rayado (líneas-botón ≥ 52 px; la mala con ✗ y borde, la buena con ✓) y la
  balanza ilustrada que se inclina o se nivela con texto «≠ inclinada» / «= nivelada».
- **Retro:** propia por línea y típicos por página (el valor de la libreta y uno más).
  **Puntaje:** medio, 25 FP × % (cuenta si no hubo toques errados ni fallos).

## h03 · ¿Una, ninguna o infinitas? (spec) — la única de selección

- **Ingenio:** predecir y revelar. Se apuesta entre «Una», «Ninguna» o «Infinitas soluciones»
  (iconos 1, 0, ∞ además del texto). Al acertar (o tras dos fallos) cae la ficha rosa que quita
  las x de los dos platos: «1 y 2» inclina la viga (≠), «6 y 6» la nivela (=), «2x + 1 y 7»
  deja una x por despejar. Debajo, el panda prueba tres x en la original con ✓/✗ y texto.
  q6 (3(x − 1) = 2x − 3, x = 0) separa «x = 0» de «infinitas» (error del plan). q1 primero;
  ítems y opciones al azar. Respaldo: refutación (Butterfield y Metcalfe, 2001).
- **Contexto (26):** «No toda ecuación tiene una sola respuesta. Algunas no se cumplen con
  ningún x; otras, con todos. El panda lo prueba en su balanza.» **Rol:** analista.
  **Reto (6):** «¿Cuántas soluciones tiene cada ecuación?»
- **Visual:** portada con el panda entre el reloj de arena y la carpeta ilustrados; en juego, la
  balanza a lo ancho con la ecuación debajo y la tabla de prueba del panda.
- **Retro:** propia por ítem y opción (18). **Puntaje:** fácil, 10 FP × % (cuenta al primer toque).
  Sirve para la sala y el caso del día: 3 preguntas propias en `piezas.json` (rol, datos, una pregunta).

## h04 · ¿Qué tasa hace falta? (spec)

- **Ingenio:** dos pasos por fórmula. 1) Despejar la letra marcada (cian, en recuadro) con el
  revisor por equivalencia (acepta I/(Pt), I/P/t…). 2) Con los datos en la hoja, escribir el
  número. El objeto ilustrado de cada fórmula acompaña a Teo (caja fuerte, reloj de arena,
  cinta métrica, termómetro). Retirada: t1 trae la ficha rosa de Teo «÷ (P·t) a los dos
  lados»; t2–t4 sin ayuda. Respaldo: Renkl y Atkinson (2003); mismo procedimiento de Q2 con
  letras (plan Q5).
- **Contexto (22):** «Teo, el tesorero, usa fórmulas como I = P·r·t (interés simple). Cada
  letra es un número; él necesita la que no conoce.» **Rol:** analista. **Reto (7):** «Despeja
  la letra marcada y calcula su valor.» · En juego: «Escribe r = …» (3) y la pregunta del número.
- **Ítems:** t1 r de I = Prt (0,05) · t2 t (3 años) · t3 a de P = 2l + 2a (8 m) · t4 C de
  F = 9C/5 + 32 (25 °C). Típicos por paso (despejar a medias, dividir solo un factor, al revés).
- **Puntaje:** medio, 25 FP × % (cuenta si los dos pasos salen al primer intento).

## h05 · Las soluciones perdidas (spec)

- **Ingenio:** el pasante resolvió cuadráticas y en unas páginas **perdió** soluciones (dividir
  entre x, olvidar el ±) y en otra las **inventó** (producto cero con 6). Se toca la primera
  línea mala y se escriben **todas** las soluciones como fichas (`soluciones.jsx`). Al cerrar,
  la línea mala queda con la etiqueta rosa «↑ aquí se perdió x = 0» y el panda prueba cada
  valor (libreta y tuyos) en la original: los dos lados en números y ✓/✗. p1 E-Q4, p2 y p5
  E-Q5 (en p5 la línea buena ÷ 2 va antes de la mala ÷ x), p3 E-Q6, p4 sin error.
  Respaldo: Große y Renkl (2007); predecir cuántas y comprobar (plan Q7).
- **Contexto (24):** «El pasante resolvió ecuaciones con x² para la cumbre. En algunas páginas
  perdió soluciones; en otras, inventó soluciones que no sirven.» **Rol:** analista.
  **Reto (9):** «Toca la línea mala y escribe todas las soluciones.»
- **Visual:** portada con el conejo (triste) entre el montón de hojas y la libreta ilustrados;
  en juego, la libreta y la tabla de la balanza con el panda.
- **Retro:** por línea, por solución que falta o sobra (`falta`/`sobra`) y el típico de la
  libreta. **Puntaje:** medio, 25 FP × %.

## h06 · La esquina que falta (spec)

- **Ingenio:** Teo embaldosa los salones. x² + bx es un piso: cuadrado x² (violeta) y dos tiras
  de b/2 por x (cian). El analista elige la esquina con − n + y la pone: solo la de b/2 × b/2
  cierra («queda un hueco» / «se sale», con texto); entonces el piso se enmarca «✓ un cuadrado
  de lado x + 3», cae la ficha rosa «+ 9 a los dos lados» y aparecen los pasos. Luego se
  escriben **todas** las soluciones (el ±, E-Q6). c4 pasa a la fórmula (a = 2), presentada como
  lo que sale de completar el cuadrado (Q9); típicos E-Q7 y signo de −b. Modelo de área exacto
  a mano (medidas). Retirada: c1 con los dos pasos, c2 uno, c3 ninguno.
  Respaldo: representación concreta → simbólica (Mayer); Renkl y Atkinson (2003).
- **Contexto (28):** «Teo embaldosa los salones de la cumbre. x² + 6x = 16 es un piso: un
  cuadrado y dos tiras. Le falta una esquina para ser un cuadrado completo.» **Rol:** analista.
  **Reto (8):** «Completa el cuadrado y halla todos los x.» · En juego: «¿De qué tamaño es la
  esquina?» (7) · «Escribe todas las soluciones.» (4)
- **Visual:** portada con Teo entre el patio cuadriculado y la regla ilustrados; en juego, la
  hoja con el modelo de área a lo ancho (≈ 300 px) y la ficha de la fórmula en c4.
- **Puntaje:** medio, 25 FP × % (cuenta si la esquina y las soluciones salen al primer intento).

## h07 · ¿Cuántas soluciones? (spec)

- **Ingenio:** dos pasos. 1) Escribir D = b² − 4ac con a, b, c en fichas (con su signo).
  2) Decidir 0, 1 o 2 (tres botones con número y texto). Entonces el gato proyecta la parábola
  en la pizarra ilustrada (datos exactos, a mano, trazo que se dibuja): los cortes con el eje x
  con aro y valor (≈ si no es entero) o el rótulo «no toca el eje x». d2 (D = 0) y d3 (D < 0)
  rompen «siempre hay dos». d5 con a negativo (parábola hacia abajo). d1 primero, d2–d4 al
  azar, d5 al final. Respaldo: doble codificación número + gráfica (Mayer); anticipa T10.
- **Contexto (24):** «Antes de resolver una ecuación con x², Teo quiere saber cuántas
  soluciones reales tiene. El discriminante b² − 4ac lo dice sin resolver.» **Rol:** analista.
  **Reto (8):** «Calcula el discriminante y di cuántas soluciones hay.»
- **Visual:** portada con Teo entre la pantalla de proyección ilustrada y el gato; en juego,
  Teo con la ecuación, las fichas a/b/c y la pizarra ilustrada con la parábola (≈ 340 px).
- **Retro:** típicos de signo en −4ac por ítem; por opción, según D. **Puntaje:** fácil,
  10 FP × % (cuentan los dos pasos). Sirve para la sala y el caso del día (3 preguntas propias).

## h08 · Elige el método (spec)

- **Ingenio:** seis cuadráticas mezcladas (orden aleatorio, M3). En el tablero de corcho de
  Teo (ilustrado, como marco) hay cuatro fichas clavadas: Factorizar, Raíz cuadrada, Completar
  el cuadrado, Fórmula, cada una con su «cuándo» (la pista del diagrama de Q11). Se elige una;
  la hoja muestra el **primer paso de ese método** (todos funcionan) y la retro dice si era el
  atajo y por qué; la ficha elegida queda con borde (sólido = atajo, punteado = largo) y el
  atajo se señala. Luego se escriben todas las soluciones. e3 y e6 tienen dos atajos válidos.
  Respaldo: Rohrer y Taylor (2007); Rittle-Johnson y Star (2007).
- **Contexto (28):** «Es la víspera de la cumbre y llegan seis ecuaciones con x², mezcladas.
  Teo tiene cuatro métodos en su tablero. Todos sirven, pero uno suele ser más corto.»
  **Rol:** analista. **Reto (9):** «Elige el método más corto y halla todos los x.»
- **Retro:** por ítem y método (24) + falta/típicos. **Puntaje:** difícil, 50 FP × % (cuenta si
  el método es un atajo y las soluciones salen al primer intento; el método queda en el detalle).

## h09 · ¿Sirve esa solución? (spec)

- **Ingenio:** la hoja muestra la ecuación, la ficha rosa «× (denominador) a los dos lados» y lo
  que quedó. Los candidatos del pasante cuelgan como pesas; se tocan las que se descartan
  (quedan tachadas, punteadas y con «se descarta»: no solo color) o «Todas sirven». Al cerrar,
  aparece la restricción «x ≠ …» con marco ámbar y rótulo (T5 R1, nunca coral), y el gato prueba
  cada candidato en la original: «÷ 0 → no existe» o los dos lados en números; debajo, la
  solución final o «No tiene solución». s2 y s5 no descartan nada. s1 primero, el resto al azar.
  Respaldo: comprobación como hábito (plan Q12); refutación con números.
- **Contexto (28):** «El pasante resolvió ecuaciones con x en el denominador: multiplicó por el
  denominador y halló candidatos. Pero un x que hace 0 un denominador no sirve.» **Rol:**
  analista. **Reto (5):** «Toca los candidatos que se descartan.»
- **Retro:** por candidato mal descartado y por «todas sirven» cuando no; tras 2 fallos se
  muestra la respuesta. **Puntaje:** medio, 25 FP × %.

## h10 · Plantea y resuelve (spec)

- **Ingenio:** estilo Saber Pro, los cuatro problemas del plan (presupuesto, interés, salón,
  mezcla), con la incógnita ya nombrada en un rótulo cian. Se **arma** la ecuación llevando
  fichas a los dos platos de la balanza del panda; cada ficha mal traducida queda punteada con
  su retro («2(x + 15)», «x + (x + 3)», «20x + 30x»…). Con la balanza armada y nivelada, se
  resuelve y se responde en el contexto (la unidad se dice). En el salón, −8 resuelve la
  ecuación pero no es un ancho (E-Q9). Retirada: p1 con la pista «lo que se gasta = lo que
  hay». Respaldo: traducir antes de calcular (plan Q13); Renkl y Atkinson (2003).
- **Contexto (25):** «Teo trae cuatro problemas de la cumbre escritos en palabras. Primero se
  traducen a una ecuación; después se resuelven y se responde con su unidad.» **Rol:**
  analista. **Reto (8):** «Arma la ecuación en la balanza y responde.» · Cada problema:
  situación con todos los datos (≤ 33 palabras) y una sola pregunta.
- **Puntaje:** difícil, 50 FP × % (cuenta si no hubo fichas malas y la respuesta salió al
  primer intento).

## h11 · Repaso del salón (spec)

- **Ingenio:** seis cuentas del cierre, una por tipo (T6 lineal, T4 factorización, T6 lineal
  con fracciones, T5 simplificar antes, T6 discriminante, T6 con fracciones algebraicas), en
  orden aleatorio y con la **misma** respuesta (fichas o «No tiene solución»), para que la
  interfaz no delate el tipo (M3). Tras responder aparece «Era: T… · …» (para ver qué tipo era).
  Cada tarjeta lleva su objeto ilustrado. Respaldo: Rohrer y Taylor (2007). El repaso a los 2
  y 7 días lo agenda la plataforma (se pide a Erwin).
- **Contexto (23):** «Cierra la cumbre. Teo cuadra las seis cuentas finales del salón, cada una
  de un tipo distinto. Mira qué es antes de operar.» **Rol:** analista. **Reto (7):** «Resuelve
  cada cuenta: escribe todas las soluciones.» · En juego: «¿Qué x la cumplen?» (4)
- **Retro:** típicos por cuenta, falta/sobra. **Puntaje:** medio, 25 FP × %.

## Pendiente para Erwin al integrar

- Conceptos nuevos del plan §3 (#880): los 13 de «Etiqueta» (`precalculo/resolver-ecuacion`,
  `ecuacion-lineal`, `lineal-con-fracciones`, `casos-especiales-ecuacion`, `despejar-formula`,
  `perder-soluciones`, `completar-cuadrado`, `formula-cuadratica`, `discriminante`,
  `elegir-metodo-cuadratica`, `ecuacion-racional`, `plantear-ecuacion`; `producto-cero` = F10).
  Hasta entonces `indexar --revisar` avisa por esos nombres (nada más).
- Q6 = `pc-fac-h10-producto-cero` (paquete de factorización, PR #850).
- Teclado y revisor comunes (#849): reemplazan `PreguntaNumero`, `PreguntaExpresion` y
  `PreguntaSoluciones`; con raíz en el teclado se pueden sumar cuadráticas con soluciones
  irracionales a h06 y h08.

## Alineación con los Aprender Q1–Q13 (etapa `ecuaciones.alinear`, 16-dic)

Solo texto; ids, puntajes, ítems y respuestas intactos. Q13 comparado en la rama de #1063.

- **h07 · Q10:** «parábola» y «eje x» → «la curva» y «y = 0», como Q10 (la parábola la estudia el tema 10).
- **h08 · Q11:** el tablero sigue el orden y las palabras del diagrama de Q11: Raíz cuadrada, Factorizar
  («se factoriza fácil»), Completar el cuadrado, **Fórmula cuadrática**.
- **h09 · Q12 (y h11 r6):** el candidato que anula un denominador es **prohibido** y se nombra
  **solución extraña** (contexto, reto y retros).
- **h10 · Q13:** los cinco pasos de Q13 (leer, nombrar, traducir, resolver, responder) en el contexto y
  en los rótulos «Nombrar: x = …» y «Traducir: lleva una ficha a cada plato».
- **h01, h04, h05 · Q1/Q7:** «pasar al otro lado» → la operación «a los dos lados»; «ecuación
  equivalente» y «ecuación original» como Q1; «producto cero» como Q6/Q7.
- **h06 · Q9:** «la raya de 2a va bajo TODO −b ± √» (la raya de Q9).
- Personajes: los Aprender usan a Teo y a Sofía como quienes se equivocan solo en comentarios del
  código; en pantalla no hay choque con el conejo pasante de los Hacer. Se deja.
