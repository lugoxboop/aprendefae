# Factorización (Precálculo) · los Hacer de Gen — casillas

> Etapa `factorizacion.actividades` de la orden `0001-precalculo-fae`.
> Plan: `temas/precalculo/factorizacion/plan.md` (Noether, PR #853). Preparación:
> `gen-hacer-preparacion.md` (errores F1-F15). **Se marca cada casilla al subir su
> pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **El hilo de historia es el del plan:** el taller de baldosas de **Teo** (zorro
   con gorra). El estudiante es su **inspector de obra**: revisa etiquetas, cuentas
   y pisos antes de que se instalen. Gato con gafas = comprueba con números;
   panda = balanza (F10). Mismos colores por papel (`sistema-visual.md` §4).
2. **Puntaje con la escala de la casa** (`facil` 10, `medio` 25, `dificil` 50),
   no el 15/20 sugerido en el §4 del plan.
3. **A-B-C-D: solo h05** (1 de 12).
4. **Paso 6 sin imágenes nuevas en este lote:** los objetos se toman de los
   ilustrados de Gemini ya revisados (`public/gestion-proyectos/ilustrados/`:
   banco de taller, patio, cinta métrica, libreta, bandeja…). Las baldosas x², x y 1
   se dibujan a mano porque son un modelo con medidas exactas (la excepción del
   paso 6) y van montadas sobre el patio ilustrado.
5. **Teclado y revisor (issue #849, Erwin) aún no existen:** cada pieza que pide
   escribir trae una versión mínima aislada (`piezas/comun/revisor.js` y botones de
   símbolos), con la misma interfaz que pedí en #849, marcada para reemplazo.
6. Las piezas con concepto que aún no está en `src/bases/mapa.js` (agrupación,
   trinomio ac, estrategia, producto cero, fracciones) se piden a Erwin al integrar.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-fac-h01-producto-o-suma | F1 | ¿Producto o suma? | Clasificar etiquetas; el piso se arma con los factores | fácil |
| [x] | pc-fac-h02-factor-comun | F2 | Lo que se repite en todos | Escribir con ejemplos que se retiran | medio |
| [x] | pc-fac-h03-libreta-errores | F2 | La libreta del aprendiz | Encontrar el error (E-b, E-i, F2) y corregir | medio |
| [x] | pc-fac-h04-dos-grupos | F3 | Los dos grupos | Construir: agrupar y sacar el común | medio |
| [x] | pc-fac-h05-cual-patron | F4/F5 | ¿Qué patrón es? | A-B-C-D con revelado animado (la única) | medio |
| [x] | pc-fac-h06-piso-cuadrado | F5 | El piso cuadrado | Completar el piso (x+a)²: faltan las franjas 2ab | medio |
| [x] | pc-fac-h07-par-que-cuadra | F6 | El par que cuadra | Simulador: dos ruedas de divisores | medio |
| [x] | pc-fac-h08-metodo-ac | F7 | Método ac, de la mano a solo | Ejemplos que se retiran (4 pasos) | difícil |
| [x] | pc-fac-h09-hasta-el-fondo | F9 | Hasta el fondo | Microdesafíos encadenados | difícil |
| [x] | pc-fac-h10-producto-cero | F10 | La balanza en cero | Escribir soluciones; E-g, E-h | difícil |
| [x] | pc-fac-h11-se-cancela | F11 | ¿Se puede cancelar? | Tocar lo cancelable; E-f | difícil |
| [x] | pc-fac-h12-repaso-mezclado | F2–F11 | Repaso mezclado | Escribir, tipos mezclados | difícil |
| [x] | alinear | — | Pasada de alineación con los Aprender | (etapa `factorizacion.alinear`) | — |

## h01 · ¿Producto o suma? (spec)

- **Ingenio:** la diferencia entre forma factorizada y desarrollada es *qué se hace
  de último*. Cuando el estudiante acierta un producto, el piso de baldosas se
  arma con esos lados (factorizar = los lados del rectángulo); una suma deja las
  baldosas sueltas. Respaldo: práctica de recuperación + señalización (Mayer).
- **Contexto (24 palabras):** «Teo arma pisos con baldosas. Cada pedido llega con
  una etiqueta: unas dicen los lados del piso; otras, solo cuántas baldosas sumar.»
- **Rol:** «Eres el inspector del taller.»
- **Reto (8):** «¿Esta etiqueta es un producto o una suma?»
- **Visual:** banco de taller ilustrado + Teo (≥180 px) + etiqueta grande en el
  centro + el piso sobre el patio ilustrado. Dos botones-carpeta grandes con
  ícono distinto (× rectángulo / + baldosas sueltas): no depende del color.
- **Ítems (orden fijo, de menos a más):** ver `piezas/h01-producto-o-suma.jsx`
  (8 etiquetas, retro propia por ítem y por opción, ≤15 palabras).
- **Puntaje:** fácil, 10 FP × % de aciertos al primer intento. Un fallo exige
  elegir la buena antes de seguir (la retro se lee) y avisa `onFallo`.

## h02 · Lo que se repite en todos (spec)

- **Ingenio:** ejemplos que se retiran (Renkl y Atkinson): pedido 1 da el factor y
  falta lo de adentro; el 2 da lo de adentro y falta el factor; 3 a 5, todo. Las
  baldosas llegan sueltas y, al acertar, se arman en filas iguales con el factor
  común como lado rosa (señalización, Mayer). Recuperación: se escribe, no se elige.
- **Contexto (23):** «Teo quiere cada piso en filas iguales. Lo que se repite en
  todas las filas va afuera del paréntesis: es el factor común.» **Rol:** inspector.
- **Reto (6):** «Escribe lo que falta para factorizar.» Cada pedido trae su línea
  de hilo («Este pedido llega sin pista», …) y su consigna corta.
- **Ítems:** 4x+8 = 4(□) · 4x²+6x = □(2x+3) · 5x²+10x · 3x+3 (E-b) · 12x²+8x (F2).
  Retro propia por error típico (2 por ítem) + motivos del revisor: suma (F15),
  incompleto (F2), distinta. Tras 2 fallos aparece «Ver respuesta».
- **Revisor mínimo:** `piezas/comun/revisor.js` (equivalencia + producto + nada común adentro).
- **Puntaje:** medio, 25 FP × % de aciertos al primer intento.

## h03 · La libreta del aprendiz (spec)

- **Ingenio:** encuentra el error (M2) + comprobación numérica. Se toca la *primera*
  línea mala (o «No hay error») y se escribe la correcta; el gato con gafas prueba
  x = 2 con la etiqueta, la libreta y la corrección. La página 2 enseña lo fino:
  3(2x²+3x) da el mismo número (equivalente) y aun así no está terminada.
  Respaldo: aprender de ejemplos erróneos (Große y Renkl, 2007; Adams et al., 2014).
- **Contexto (19):** «El aprendiz de Teo factorizó cinco etiquetas en su libreta.
  Antes de cortar baldosas, revisas cada página.» **Rol:** inspector.
- **Reto (8):** «Toca la primera línea con error y corrígela.»
- **Páginas:** 3x+3→3(x) (E-b) · 6x²+9x→3(2x²+3x) (F2) · −x²+4x→−x(x+4) (E-i) ·
  10x²−5x→5x(2x−1) (sin error) · −2x−8 con el error en la línea del medio (E-i).
  Retro propia por línea tocada; la línea que viene después del error se marca
  «arrastra el error» (no «bien»: no es igual a la etiqueta).
- **Visual:** el bloc cuadriculado ilustrado es la página; sin baldosas porque hay
  negativos (regla 10). **Puntaje:** medio, 25 FP × % de páginas bien al primer intento.

## h04 · Los dos grupos (spec)

- **Ingenio:** construir por pasos con andamiaje (Renkl): (1) ¿con qué término va el
  primero? —se aceptan todas las parejas válidas; una inválida se explica—,
  (2) en cada bandeja ilustrada se elige el factor (mayor común con +, con −, o a
  medias) y se ve en vivo qué queda adentro; cuando los dos paréntesis coinciden
  se iluminan en rosa y la expresión completa aparece; (3) se escribe la forma
  factorizada. Detecta «paréntesis con signo contrario» (F11) y «quedarse a
  medio camino» (respuesta con + entre dos productos).
- **Contexto (24):** «Llegan pedidos de cuatro términos sin un factor común en todos.
  Teo los reparte en dos bandejas y saca el común de cada una.» **Rol:** inspector.
- **Reto (8):** «Arma dos bandejas que dejen el mismo paréntesis.»
- **Pedidos:** x³+2x²+3x+6 · x³+2x²−3x−6 · 2x³−x²+6x−3 · x³−5x²−2x+10.
- **Concepto:** `precalculo/factor-comun` mientras el mapa no tenga `precalculo/agrupacion`
  (se pide a Erwin al integrar). **Puntaje:** medio, 25 FP × % limpio al primer intento.

## h05 · ¿Qué patrón es? (spec) — la única A-B-C del tema

- **Ingenio:** reconocer el patrón antes de factorizar (F9 lo exige). Tres opciones
  fijas (diferencia de cuadrados / trinomio cuadrado perfecto / ninguno), en orden
  aleatorio. El componente animado es el **revelado**, que enseña el porqué:
  el cuadrado sin esquina cuya franja gira y forma (a+b)(a−b) (prueba geométrica del
  plan F4); el piso cuadrado (x+3)² con sus dos franjas 3x (F5, E-a); la tabla de
  productos para (x−5)² (con negativos no hay área, regla 10); baldosas que no
  cierran en rectángulo para «ninguno».
- **Contexto (19):** «Algunos pedidos tienen forma especial. Antes de cortar baldosas,
  Teo quiere saber qué patrón trae cada etiqueta.» **Rol:** inspector.
- **Reto (5):** «¿Qué patrón tiene esta etiqueta?»
- **Ítems:** x²−9 · x²+6x+9 · x²+9 (E-d) · x²−10x+25 · 4x²−25 · x²+5x+9 (trampa).
  Retro propia por opción y por ítem (18 textos, ≤ 15 palabras).
- **Puntaje:** medio, 25 FP × % de aciertos.

## h06 · El piso cuadrado (spec)

- **Ingenio:** ataca E-a, (a+b)² = a²+b². Teo ya puso x² y los a² cuadritos; el
  inspector agrega tiras x con − / + y ve los huecos en vivo. Solo cierra con 2a
  tiras (las dos franjas ab); con a tiras la retro dice «queda una franja vacía»;
  si se pasa, las que sobran quedan fuera del piso. Luego escribe el término del
  medio. Pedido 4 va al revés (factorizar): x²+8x+16 → ajustar el lado x+□ hasta
  que calce y escribir (x+4)². Respaldo: hipercorrección (el error predicho y
  refutado se recuerda) y manipulación concreta → símbolo (CRA).
- **Contexto (20):** «Un cliente quiere pisos cuadrados. Teo ya puso el x² y los
  cuadritos de la esquina; faltan las tiras x.» **Rol:** inspector.
- **Reto (9):** «Agrega las tiras que faltan para cerrar el cuadrado.»
- **Pedidos:** x+3 · x+2 · x+5 · x²+8x+16 al revés. **Puntaje:** medio, 25 FP × %.

## h07 · El par que cuadra (spec)

- **Ingenio:** simulador con controles (plan F6, «la caja de pares»). Dos ruedas
  (− / +) eligen p y q; en vivo se ven producto (contra c) y suma (contra b) con
  su marca ✓, y el piso (x+p)(x+q) se arma con esos lados; cuadra (borde verde)
  solo con producto = c y suma = b. Con negativos, tabla de productos (regla 10).
  Retro según el error: E-c (el par suma c), signos invertidos (F7), solo producto
  o solo suma bien. Luego se escribe la forma factorizada.
- **Contexto (18):** «Para armar x² + bx + c, Teo necesita dos números: que
  multipliquen c y que sumen b.» **Rol:** inspector.
- **Reto (9):** «Gira las ruedas hasta encontrar el par que cuadra.»
- **Etiquetas:** x²+5x+6 · x²+7x+12 · x²+x−6 · x²−7x+10 · x²−x−12. **Puntaje:** medio, 25 FP × %.
- La retro sube sola por encima de la barra fija (`RetroTT` en el taller común).

## h08 · Método ac, de la mano a solo (spec)

- **Ingenio:** ejemplos que se retiran (M4; Renkl y Atkinson) en cuatro etiquetas:
  2x²+7x+3 (el ejemplo del video de Jane, completo salvo el resultado, con una
  autoexplicación «¿por qué 1 y 6?», Chi 1989) → 3x²+10x+8 (faltan par y
  resultado) → 2x²+5x−3 (faltan a·c, par y resultado) → 6x²+x−2 (solo). Mismas
  palabras del video: «multiplicamos a·c», «partimos 7x en x + 6x», «agrupamos»,
  «comprobar». El par se busca con las ruedas de h07 (transferencia). Detecta
  E-F7 («tus factores dan x², no 2x²: ¿dónde quedó el 2?»), a + c en vez de a·c,
  y el par que multiplica c en vez de a·c. Con términos positivos el resultado se
  ve como piso (2x+1)(x+3).
- **Contexto (21):** «Llegan etiquetas con un número delante de x². Teo usa el método
  ac: multiplica a·c, parte bx en dos y agrupa.» **Rol:** inspector.
- **Reto (8):** «Completa los pasos que faltan del método ac.»
- **Concepto:** `precalculo/trinomio-x2-bx-c` hasta que el mapa tenga el de ax²+bx+c.
- **Puntaje:** difícil, 50 FP × % de etiquetas limpias.

## h09 · Hasta el fondo (spec)

- **Ingenio:** microdesafíos encadenados con práctica mezclada (Rohrer y Taylor):
  cada etiqueta es un bloque de madera ilustrado que se parte por pasos. En cada
  paso se elige el método (6 botones: factor común, diferencia de cuadrados,
  trinomio cuadrado perfecto, trinomio con par, agrupación, «ya no se parte») y se
  escribe cómo queda; los bloques se parten en pantalla. Elegir «ya no se parte»
  antes de tiempo es E-e y tiene retro propia por paso; x²+4 se queda entero (E-d).
  El revisor exige equivalencia, producto y más factores que antes.
- **Contexto (22):** «Cada etiqueta es un bloque de madera. Teo lo parte con un método
  a la vez, hasta que ningún pedazo se pueda partir.» **Rol:** inspector.
- **Reto (6):** «Parte cada bloque hasta el fondo.»
- **Etiquetas:** 2x²−8 · x⁴−16 · 3x³+6x²−24x · x³−x. **Puntaje:** difícil, 50 FP × %.
- **Concepto:** `precalculo/factorizar` hasta que el mapa tenga el de estrategia (F9).

## h10 · La balanza en cero (spec)

- **Ingenio:** el panda sostiene la balanza de la igualdad (plan §7). Izquierda: una
  expresión en x; derecha: un número. Cada valor que el inspector pone es una pesa:
  la viga ilustrada se nivela solo si los dos lados valen lo mismo (y se inclina
  hacia el lado que pesa más). Hay que encontrar todas y decir «son todas».
  Predice y comprueba en vivo; une B0 (igualdad) con F10.
- **Contexto (19):** «El panda cuida la balanza de la igualdad: solo se queda quieta si
  los dos lados valen lo mismo.» **Rol:** inspector.
- **Reto (8):** «Encuentra todos los x que equilibran la balanza.»
- **Ecuaciones:** (x−2)(x−3)=0 · x(x+5)=0 · x²−7x=0 (E-h: «falta x = 0, no dividas
  entre x») · (x−1)(x−4)=10 (E-g: con 11 o 14, «el truco solo vale si el otro lado es 0»)
  · x²+x−12=0. **Puntaje:** difícil, 50 FP × % de ecuaciones limpias.
- **Concepto:** `precalculo/factorizar` hasta que el mapa tenga el de producto cero.

## h11 · ¿Se puede cancelar? (spec)

- **Ingenio:** tocar lo cancelable. Cada pedazo de la fracción es una ficha: los
  factores con borde continuo, los términos con borde punteado (no depende del
  color). Se toca una ficha de arriba y una de abajo; solo se cancelan factores
  iguales. Si se intenta tachar un término, el gato con gafas comprueba con x = 1 y
  muestra que el valor cambia (E-f; plan F11 «se prueba con x = 1»). «Factorizar
  primero» parte la suma en factores y aparecen los cancelables.
- **Contexto (19):** «El aprendiz simplifica fracciones tachando arriba y abajo. El gato
  con gafas comprueba cada tachón con x = 1.» **Rol:** inspector.
- **Reto (7):** «Cancela solo lo que se puede cancelar.»
- **Fracciones:** (x+5)/x (no se cancela) · x(x+3)/(x(x−1)) · (x²−16)/(x−4) ·
  (2x+4)/(x+2) · (x²+5x+6)/(x²+2x). **Puntaje:** difícil, 50 FP × % limpias.

## h12 · Repaso mezclado (spec)

- **Ingenio:** práctica mezclada y de recuperación (Rohrer y Taylor 2007; M3): 6
  pedidos al azar de un banco de 10, sin decir el método, clavados en el tablero de
  corcho ilustrado. Se escribe la factorización **completa** o se toca «No se parte en
  los reales». Revisor: equivalencia + producto + cada factor primo
  (`revisarCompleta`). Tras un fallo, pista del método; tras dos, «Ver respuesta».
- **Contexto (17):** «Fin de semana en el taller: llegan seis pedidos mezclados y nadie
  dice qué método toca.» **Rol:** inspector. **Reto (6):** «Factoriza cada pedido por completo.»
- **Repaso espaciado:** a los 2 y 7 días (plan §5) lo agenda la plataforma: se pide a Erwin.
- **Puntaje:** difícil, 50 FP × % al primer intento.

## Para Erwin al integrar (anotado también en la orden)

1. Conceptos que faltan en `src/bases/mapa.js`: agrupación, trinomio ax²+bx+c,
   estrategia, producto cero, fracciones algebraicas. Mientras, las piezas apuntan
   al concepto padre más cercano.
2. `piezas/comun/revisor.js` y `entrada.jsx` son la versión mínima hasta el teclado y
   revisor comunes (#849); misma idea: equivalencia + forma.
3. Repaso espaciado de h12 a los 2 y 7 días.
4. El `plan.md` del tema vive en el PR #853 (Noether); este paquete lo necesita.

## Pasada de alineación con los Aprender (etapa `factorizacion.alinear`, 10-dic)

Comparé los textos de los 12 Hacer con los 11 Aprender de Noether (PR #853,
`src/precalculo/factorizacion/F1…F11`). Casi todo ya coincidía (factor común,
agrupación, diferencia de cuadrados, trinomio cuadrado perfecto, término del medio,
método ac, tiras, cuadritos, franjas, tabla de productos). Cambios:

1. **Nombres iguales a los del Aprender:** h01 «forma desarrollada» → «sin factorizar»
   (F1 no enseña «desarrollada»); h09 «cada bloque es primo» → «ningún factor se puede
   factorizar más» y el cierre dice «Factorizada por completo» (nombre de F9); h10
   nombra la **propiedad del producto cero** al cerrar (nombre de F10).
2. **Ningún ítem repite un ejemplo resuelto del Aprender** (si no, se recuerda la
   respuesta en vez de practicar): h02 6x²+9x → 4x²+6x; h10 x²=4x → x²−7x=0 y
   (x−2)(x−3)=6 → (x−1)(x−4)=10 (soluciones 6 y −1; E-g ahora da 11 o 14);
   h11 (x+2)/x → (x+5)/x y (x²−9)/(x−3) → (x²−16)/(x−4); h12 6x²+9x → 6x²+15x.
   Se queda a propósito h08 2x²+7x+3 como primer ejemplo completo: es el mismo de
   F7 y del video de Jane (plan §6), y ahí Teo lo muestra, no se evalúa. h03 sigue
   mostrando 6x²+9x = 3(2x²+3x) como página de la libreta: se pide encontrar el error,
   no la respuesta.
3. **Mascota:** el Aprender dice «el zorro, que arma pisos»; los Hacer y el video de
   Jane lo llaman **Teo**. Se queda Teo (mismo personaje, el nombre no regala nada).
4. **Prueba (10-dic):** h01, h02, h09, h10, h11 y h12 abiertos a 320 y 375 px: 0 errores
   de consola, 0 desbordes. Jugados los ítems cambiados de h02 (error típico «2» y
   respuesta «2x») y h10 (hasta z4: E-g con x = 11, luego 6 y −1). Al jugar salió un
   error de fondo en h10: en la ecuación con 10 al otro lado decía «cada una anula un
   factor», falso para (x−1)(x−4) con x = 6; ahora dice «con 0 al otro lado, cada una
   anuló un factor». Capturas en `/mnt/project-files/precalculo-factorizacion/gen-alinear/`.
