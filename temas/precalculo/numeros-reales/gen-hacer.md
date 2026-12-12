# Números reales (Precálculo, T1) · los Hacer de Gen — casillas

> Etapa `numeros-reales.actividades` de la orden `0001-precalculo-fae` (Precálculo GRI).
> Plan: `temas/precalculo/numeros-reales/plan.md` (Noether, PR #885). **Se marca cada
> casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan:** la cuenta de una **oficina de cooperación
   internacional**. Teo (zorro con gorra) es el **tesorero**; el estudiante es el
   **analista financiero** que revisa saldos, repartos y reuniones antes de los
   informes. El gato con gafas comprueba con números. Cifras inventadas, y se dice.
   En N12–N14 el plan pide «sin mascota»; la regla maestra pide mascotas en la
   escena: van en la portada y al comprobar, nunca dentro del diagrama abstracto.
2. **Lo común es propio del tema** (`piezas/comun/oficina.jsx` y `numeros.js`): no
   depende del PR #850 de factorización, para que este paquete se fusione solo.
   Revisor de números exacto (enteros, decimales, fracciones; exige simplificar
   cuando se pide), marcado para reemplazo por el común de #849.
3. **Paso 6:** objetos de la escena tomados de los ilustrados de Gemini ya
   revisados (`public/gestion-proyectos/ilustrados/`: libro contable, calculadora,
   sumadora, calendario, mesa de conferencias, bolsa de dinero…). La recta, las
   barras de fracción y los árboles de factores van a mano: son modelos con
   medidas exactas (la excepción del paso 6), montados sobre la pizarra.
4. **Puntaje con la escala de la casa** (`facil` 10, `medio` 25, `dificil` 50), el
   mismo del §4 del plan. **A-B-C-D: solo h10** (1 de 12).
5. **Conceptos `precalculo/*` nuevos:** los 14 nodos del plan los crea Erwin (issue
   #880); hasta entonces `indexar --revisar` avisa que no están en el mapa de bases.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-num-h01-ordena-saldos | N1 | Ordena los saldos | Tocar en orden → vuelan a la recta; distancia al 0 | fácil |
| [x] | pc-num-h02-saldo-final | N2 | El saldo final | Escribir el número; el punto se mueve en la recta; patrón del producto | fácil |
| [x] | pc-num-h03-tira-sumadora | N3–N4 | La tira de la sumadora | Encontrar el error (E-N3, E-N4, E-N5) y corregir | medio |
| [x] | pc-num-h04-que-va-primero | N4 | ¿Qué va primero? | Tocar la operación que toca; se colapsa a su resultado | medio |
| [x] | pc-num-h05-primos | N5–N6 | Códigos primos y el árbol | Clasificar en tres bandejas + completar el árbol | fácil |
| [x] | pc-num-h06-cumbre | N7 | La cumbre y las reuniones | Decidir M. C. D. o m. c. m. y escribir el número | medio |
| [x] | pc-num-h07-cual-mayor | N8 | ¿Qué proyecto recibe más? | Comparar fracciones; las barras se llenan | fácil |
| [x] | pc-num-h08-reparto | N9–N10 | El reparto del pasante | Predecir ½+⅓, revelar con barras, operar | medio |
| [x] | pc-num-h09-combinada | N11 | La operación del informe | Ejemplos que se retiran (pasos con fracciones) | difícil |
| [x] | pc-num-h10-conjunto | N12–N13 | ¿En qué conjunto cae? | A-B-C-D; el número cae en su anillo (la única) | fácil |
| [x] | pc-num-h11-sello | N14 | El sello de las reglas | Sellar «vale / no vale»; el gato comprueba | medio |
| [x] | pc-num-h12-repaso | N1–N14 | Repaso del informe anual | Escribir, tipos mezclados (Saber Pro) | medio |

## h01 · Ordena los saldos (spec)

- **Ingenio:** cada proyecto tiene un saldo entero; tocarlos del menor al mayor los
  hace volar a su sitio en la recta (el orden se ve como posición). Ronda 3: valor
  absoluto = distancia al 0, con el tramo dibujado. Respaldo: práctica de
  recuperación con retro inmediata; señalización (Mayer) con color + signo escrito.
- **Contexto (23):** «Teo, el tesorero, lleva el saldo de cada proyecto. Unos tienen
  plata a favor; otros deben (saldo negativo). Millones, cifras inventadas.»
- **Rol:** analista financiero de la oficina de cooperación.
- **Reto (8):** «Toca los saldos del menor al mayor.» · Ronda 3 (6): «¿Cuál está más lejos de 0?»
- **Visual:** portada con Teo (170 px) entre el libro contable y la calculadora
  ilustrados; en juego, pizarra cuadriculada con la recta −10 a 12 (deuda violeta a
  la izquierda, a favor cian a la derecha, rotulados con texto) y tarjetas grandes
  con nombre del proyecto y saldo con signo.
- **Ítems (de menos a más):** r1 −8, −2, 0, +5 · r2 −10, −6, −1, 3, 7 · d1 −9 vs 6 ·
  d2 −4 vs 4 (igual) · d3 −3 vs 7. Retro propia por toque equivocado (E-N1: «−2 está
  más cerca de 0 que −8: debe menos») y por opción en d1–d3.
- **Puntaje:** fácil, 10 FP × % de rondas sin error. Tarjetas barajadas en cada intento.
- **Evidencia:** `/mnt/project-files/precalculo-numeros-reales/gen-hacer/h01-*`.

## h02 · El saldo final (spec)

- **Ingenio:** el saldo de Becas es un punto en la recta; cada comprobante lo mueve
  (sumar = derecha, restar = izquierda, anular un cargo = restar un negativo = subir).
  El analista escribe el saldo y el punto camina. Parte 2: el gato dice en pantalla
  que un saldo no se multiplica por una deuda (fidelidad, plan §1) y pasa al patrón
  de la tabla, que sí es la razón del signo del producto. Respaldo: recuperación
  (se escribe) y doble codificación número + movimiento (Mayer).
- **Contexto (20):** «La cuenta del proyecto Becas arranca en −3 millones (debe). Teo
  te pasa los comprobantes del mes, uno por uno.» **Rol:** analista financiero.
- **Reto (7):** «Escribe el saldo después de cada comprobante.» · En juego (5): «¿Cuál es
  el saldo nuevo?» · Patrón (8): «Sigue el patrón: ¿qué va en el hueco?»
- **Visual:** portada con Teo entre la factura y la sumadora ilustradas; en juego,
  panel de la cuenta con Teo (104 px), el saldo grande con «debe / a favor» escrito y
  la recta −12 a 10 con el punto que se mueve; el comprobante sobre papel con la
  factura ilustrada. Patrón: tabla grande con el hueco punteado.
- **Ítems:** m1 −3+7=4 · m2 4−9=−5 · m3 −5−6=−11 · m4 −11−(−4)=−7 · m5 5−(−3)=8 (E-N2) ·
  p1 3·(−1)=−3 · p2 (−3)·(−1)=3 · p3 (−2)·(−5)=10. Retro propia por error típico
  (2–3 por ítem, ver código); «Ver respuesta» tras 2 fallos.
- **Puntaje:** fácil, 10 FP × % de ítems al primer intento.

## h03 · La tira de la sumadora (spec)

- **Ingenio:** encontrar el error (M2). La sumadora ilustrada imprime una tira de papel
  con la cuenta y los pasos del pasante (conejo). El analista toca la PRIMERA línea
  mala (se tacha; las de abajo quedan «↳ arrastra») o «No hay error», y escribe el
  resultado correcto. El gato cierra con la regla en una línea. Respaldo: ejemplos
  con errores + autoexplicación (Große y Renkl, 2007).
- **Contexto (21):** «El pasante pasó seis cuentas por la sumadora y anotó los pasos en
  la tira. Antes del informe, tú las revisas.» **Rol:** analista financiero.
- **Reto (8):** «Toca la primera línea con error y corrígela.» · En juego (6): «Toca la
  primera línea con error.» · (5) «¿Cuál es el resultado correcto?»
- **Visual:** la sumadora ilustrada arriba y la tira saliendo (animación de impresión,
  borde rasgado); estados de línea con marca escrita (✗ error / ↳ arrastra / ✓ bien),
  no solo color.
- **Ítems (de menos a más):** t1 −3²+10 → 1 (E-N3) · t2 12÷3·2 → 8 (E-N5) · t3 √(9+16)−2 → 3
  (E-N4) · t4 2·5² = 50 sin error · t5 20−2³·2 → 4 · t6 8−3+2 → 7. Retro propia por línea
  tocada y por el error de la tira escrito como respuesta.
- **Puntaje:** medio, 25 FP × % de cuentas con toque y resultado al primer intento.

## h04 · ¿Qué va primero? (spec)

- **Ingenio:** la calculadora de la oficina se dañó; la cuenta aparece en una pantalla
  LCD donde cada operador es un botón. El analista toca el que va primero: su tramo se
  enmarca y colapsa a su resultado (el movimiento del Aprender N4), hasta que queda un
  número. Respaldo: recuperación del procedimiento un paso a la vez con retro inmediata.
- **Contexto (22):** «La calculadora de la oficina se dañó. Teo dicta seis cuentas del
  informe y tú las resuelves en la pantalla, paso a paso.» **Rol:** analista financiero.
- **Reto (6):** «Toca la operación que va primero.»
- **Visual:** portada con Teo y la calculadora ilustrada apagada; pantalla LCD verde
  grande con fichas de 44–48 px; el tramo que colapsa con marco azul y «→ resultado»;
  el operador equivocado se tacha (no solo color).
- **Ítems:** j1 6+4·3 · j2 12÷3·2 (E-N5) · j3 18−6÷2+1 · j4 (−3)²−2·5 · j5 2+3·(4−1)² ·
  j6 10−(2+3)²÷5. Retro propia por operador equivocado en cada paso (ver código).
- **Puntaje:** medio, 25 FP × % de cuentas sin toques equivocados.

## h05 · Las mesas y el árbol (spec)

- **Nota:** se llamaba «Códigos primos y el árbol» en la lista; el nombre final es
  «Las mesas y el árbol» (la escena de la cumbre explica la definición).
- **Ingenio:** parte 1, simulador + clasificar: una delegación de N personas; el
  deslizador cambia el número de mesas iguales y se ve si sobra alguien (puestos
  punteados en coral con «sobran r ✗»). Compuesto = algún reparto sin sobrantes;
  primo = ninguno; el 1 = un solo divisor. Parte 2: completar el árbol de factores
  (hojas primas en rosa con anillo punteado, rótulo «◌ = factor primo»). Dos árboles
  de 60 por caminos distintos dan los mismos primos. Respaldo: descubrimiento guiado
  con retro (Alfieri y otros, 2011) + recuperación.
- **Contexto (23):** «Llegan delegaciones a una cumbre. Teo quiere sentar cada una en
  mesas iguales: más de una mesa y más de un delegado por mesa.» **Rol:** analista.
- **Reto (7):** «Mueve las mesas y clasifica cada número.» · En juego (6): «¿N es primo
  o compuesto?» · Árbol (9): «¿Qué número va en el círculo «?»?»
- **Visual:** portada con Teo y la mesa redonda ilustrada; mesas de madera con sillas
  que se reacomodan al mover el deslizador; árbol grande en SVG.
- **Ítems:** 9 · 7 · 51 (parece primo) · 1 (E-N6) · 29 · árbol 60 = 6·10 · 84 = 4·21 ·
  60 = 4·15. Retro propia por bandeja elegida y por hueco («Busca el número que por 7 da 21»).
- **Puntaje:** fácil, 10 FP × % de ítems al primer intento (un árbol cuenta si todos sus huecos salen al primer intento).

## h06 · La cumbre y las reuniones (spec)

- **Ingenio:** cada caso pide decidir primero M. C. D. (repartir en partes iguales, lo
  más grandes) o m. c. m. (hacer coincidir dos ciclos), con dos cartas de ícono
  distinto (barras cortadas / dos ritmos de saltos); luego escribir el número. El
  modelo revela: barras repartidas en grupos o tramos (M. C. D.) o el primer punto
  donde caen juntos los dos ritmos (m. c. m.). Respaldo: decidir el método =
  práctica intercalada (Rohrer y Taylor, 2007); modelo visual (Mayer).
- **Contexto (20):** «La oficina organiza una cumbre. Unos casos piden repartir en
  partes iguales; otros, hacer coincidir fechas. Cifras inventadas.» **Rol:** analista.
- **Reto (8):** «Decide M. C. D. o m. c. m. y calcula.» · En juego (7): «¿Esto es M. C. D.
  o m. c. m.?» y luego la pregunta del caso (≤ 7).
- **Ítems:** s1 kits 24/36 → 12 · s2 comités 6/8 → 24 · s3 rollos 45/60 → 15 · s4 vuelos
  4/10 → 20 · s5 mesas 18/30 → 6. Retro propia por decisión, por usar el otro (E-N7),
  por el producto (48, 40) y por divisores comunes no máximos.
- **Caso del día y sala:** buena candidata (situación completa, estilo Saber Pro); queda en `false` hasta escribirle su bloque `preguntas` en la pasada de alineación.
- **Puntaje:** medio, 25 FP × % de casos con decisión y número al primer intento.

## h07 · ¿Qué proyecto recibe más? (spec)

- **Ingenio:** el fondo (bolsa de dinero ilustrada) se reparte entre Agua y Salud.
  Parte 1, predice y revela: el analista apuesta y las dos barras del mismo tamaño se
  llenan, con los dos puntos en la recta de 0 a 1. Parte 2, simulador: mover el
  numerador de Salud hasta igualar a Agua (equivalentes), con la barra en vivo.
  Respaldo: refutación de la intuición falsa (Kowalski y Taylor, 2009); contigüidad (Mayer).
- **Contexto (22):** «El fondo de la oficina se reparte en fracciones entre dos
  proyectos: Agua y Salud. La junta quiere saber cuál recibe más.» **Rol:** analista.
- **Reto (7):** «Apuesta qué proyecto recibe más del fondo.» · En juego (5): «¿Qué
  proyecto recibe más?» · Ajuste (7): «Mueve el numerador de Salud hasta igualar.»
- **Visual:** barras grandes partidas en d partes (numerador cian / denominador ámbar
  en la fracción, y «n de d partes» escrito); recta 0–1 con los dos puntos rotulados.
- **Ítems:** 1/4 vs 1/3 · 3/4 vs 2/3 · 3/6 vs 1/2 (igual) · 1/3 vs 0,333… (igual) ·
  5/8 vs 3/5 · ?/8 = 1/2 · ?/12 = 2/3. Retro propia por opción; en el ajuste, «se pasa / le falta».
- **Puntaje:** fácil, 10 FP × % al primer intento.

## h08 · El reparto del pasante (spec)

- **Ingenio:** el pasante (conejo) armó el reparto en fracciones del fondo. a1 predice
  y revela: «½ + ⅓ = 2/5, ¿cuadra?» y aparece la barra de 2/5, más corta que ½ sola
  (E-N8); luego se escribe 5/6 y las barras se recortan en sextos. a2 resta con común
  denominador. m1 multiplicar = parte de una parte (rectángulo de área). d1–d2 dividir
  = cuántas porciones caben (la barra se llena de bloques numerados). Respaldo:
  refutación + concreto → dibujo → símbolo (Fyfe, McNeil y Borjas, 2014).
- **Contexto (21):** «El pasante armó el reparto del fondo entre donantes y proyectos.
  Todo va en fracciones del fondo. Revisas cada cuenta.» **Rol:** analista.
- **Reto (8):** «Calcula cada fracción y compárala con el pasante.» · En juego, una
  pregunta por caso (≤ 9 palabras, ver código).
- **Ítems:** ½+⅓ = 5/6 · ¾−1/6 = 7/12 · ⅔·¾ = 1/2 (se exige simplificar) · ¾÷1/8 = 6 ·
  2÷2/5 = 5. Retro propia por error típico (sumar arriba y abajo, sumar en vez de
  multiplicar, invertir la primera, multiplicar en vez de dividir).
- **Puntaje:** medio, 25 FP × % de cuentas al primer intento (a1 exige además «No cuadra»).

## h09 · La operación del informe (spec)

- **Ingenio:** ejemplos que se retiran (M4; Renkl y Atkinson, 2003). En la hoja del
  informe Teo deja cada vez menos pasos hechos: c1 solo falta el último; c2 faltan dos;
  c3 todos los valores con los pasos marcados; c4 y c5, solo. Cada recuadro trae su
  «Regla» antes de escribir (autoexplicación). Se exige el resultado simplificado.
- **Contexto (20):** «El informe trae cinco operaciones con fracciones. Teo resolvió
  parte de cada una; cada vez deja menos pasos hechos.» **Rol:** analista.
- **Reto (4):** «Completa los pasos que faltan.» · En juego (7): «¿Qué valor va en el recuadro?»
- **Visual:** Teo y la carpeta de argollas ilustrada; hoja de cuaderno con margen
  rojo, el recuadro punteado y los valores ya puestos en verde con negrilla.
- **Ítems:** (½+⅓)·6/5 = 1 · 2/3 − ¼÷3/8 = 0 · (3+6)/3 = 3 (E-N9) · (½)/(¾) = 2/3 ·
  1 − (½)²·4/3 = 2/3. Retro propia por error típico (restar antes de dividir, tachar
  en una suma, invertir la de arriba).
- **Puntaje:** difícil, 50 FP × % de operaciones con todos sus recuadros al primer intento.

## h10 · ¿En qué conjunto cae? (spec)

- **Ingenio:** la única A-B-C-D del tema, con componente animado: el archivo de la
  oficina tiene cajones anidados (ℕ ⊂ ℤ ⊂ ℚ, I aparte, todo en ℝ). El analista elige
  el cajón MÁS PEQUEÑO y la cifra cae en su anillo; el gato escribe la cadena de
  pertenencia (7 ∈ ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ). Opciones barajadas en cada cifra. Naturales como en
  Stewart §1.1 (1, 2, 3…; el 0 no se pregunta). Respaldo: clasificación con
  contraejemplos + recuperación.
- **Nota de fidelidad:** el plan pide N12–N14 «sin mascota» dentro del diagrama: el
  diagrama va solo; Teo y el gato quedan fuera de él (encabezado y cierre).
- **Contexto (26):** «Teo archiva cada cifra del informe por tipo de número. Los cajones
  van uno dentro de otro; cada cifra va al más pequeño que le sirve.» **Rol:** analista.
- **Reto (8):** «Elige el cajón más pequeño para cada cifra.» · En juego (7): «¿En qué
  cajón va, el más pequeño?»
- **Visual:** portada con Teo y el archivador de cajones ilustrado; diagrama grande con
  cada anillo de color y trazo distintos (continuo, rayado, punteado) y su símbolo escrito.
- **Ítems:** 7 · −4 · 0,75 · √2 · √9 · π · 0,333… · 22/7 · −2/3 · 1,0100100010…
  Retro propia por opción (regla por cajón + nota del ítem: √9 = 3, 22/7 no es π, periódico = fracción).
- **Puntaje:** fácil, 10 FP × % de aciertos.

## h11 · El sello de las reglas (spec)

- **Ingenio:** el pasante clavó en el tablero de corcho ilustrado sus «atajos». El
  analista sella cada tarjeta VALE o NO VALE (el sello cae con golpe animado) y el gato
  comprueba los dos lados con números (un contraejemplo basta); en la distributiva sale
  el rectángulo partido (escena B3 del piloto), y en 3(x + 4) = 3x + 4 la parte que se
  quedó sin multiplicar aparece punteada con «¿y este?». Respaldo: contraejemplos
  (refutación) + recuperación.
- **Contexto (21):** «El pasante clavó en el tablero sus atajos para hacer cuentas
  rápido. Algunos son propiedades de los reales; otros, errores.» **Rol:** analista.
- **Reto (7):** «Sella cada atajo: vale o no vale.» · En juego (5): «¿Este atajo vale siempre?»
- **Ítems (de menos a más):** 3+8 = 8+3 · 9−4 = 4−9 · (2+5)+1 = 2+(5+1) · 4(5+2) = 4·5+4·2 ·
  (8−3)−1 = 8−(3−1) · 2(3·4) = (2·3)(2·4) · −(7−2) = −7−2 (E-N11) · 3(x+4) = 3x+4.
  Retro propia por sello + la propiedad o la corrección escrita.
- **Puntaje:** medio, 25 FP × % de aciertos.

## h12 · El informe anual (spec)

- **Nota:** en la lista se llamaba «Repaso del informe anual»; el nombre final es «El informe anual».
- **Ingenio:** cierre del hilo. A cada página del informe anual le falta una cifra de un
  tipo distinto y sin aviso (saldo, jerarquía, m. c. m., primos, fracciones, conjuntos):
  el analista elige el método y escribe. Cada página lista se archiva en la pila de la
  derecha. Respaldo: práctica intercalada (Rohrer y Taylor, 2007) + recuperación; la
  plataforma la vuelve a ofrecer a los 2 y 7 días (repaso espaciado), pedido a Erwin.
- **Contexto (22):** «Cierre del año: Teo arma el informe anual. A cada página le falta
  una cifra, y cada una pide un cálculo distinto.» **Rol:** analista.
- **Reto (8):** «Completa la cifra que falta en cada página.» · Cada página trae su caso
  (≤ 20 palabras) y su pregunta (≤ 8).
- **Ítems:** 9 páginas, una por idea N1–N13 (ver `items` en piezas.json); retro propia por
  error típico (2–3 por página).
- **Puntaje:** medio, 25 FP × % de páginas al primer intento.

## Pasada de alineación con los Aprender (numeros-reales.alinear)

Hecha el 11-dic noche contra los Aprender N1–N14 de Noether (todos en la rama del PR #951,
apilados). Solo cambia texto; ids, puntajes y mecánicas intactos.

- [x] **Nombres del profesor, como en el Aprender:** h08 decía «común denominador»; N9–N11
  dicen «denominador común» (17 veces) → cambiado. h10 decía «cajón» como si fuera el
  concepto; N13 dice «conjunto» → el cajón queda como imagen del archivador, pero contexto,
  reto, consigna y retro dicen «conjunto más pequeño». h02 (5 − (−3)) ahora usa la regla de
  N2: «restar es sumar el opuesto».
- [x] **Cifras distintas (recuperación, no copia):** Noether ya eligió números distintos de
  los de cada Hacer (lo anota pieza por pieza en `noether-aprender.md`); revisado, ningún
  Hacer repite un ejemplo resuelto del Aprender.
- [x] **Colores iguales:** N13 usa ℕ rosa, ℤ ámbar, ℚ cian, I violeta, los de h10; N14 usa el
  factor de afuera rosa como h11. Sin cambios.
- [x] **Ningún concepto fuera del plan** en los Hacer.
- [ ] **Choque de personaje (lo arregla Noether, anotado en la orden):** en los Hacer, Teo
  (zorro con gorra) es el **tesorero** en 10 de 12 piezas y el **pasante** que se equivoca es
  el conejo, sin nombre. N14 (y las preguntas n10-q9 y n11-q10) llaman «Teo, el pasante» al
  que se equivoca, creyendo que así era en h11. Arreglo propuesto, solo texto en el Aprender:
  «Teo» → «el pasante» en N14 y en esas preguntas (el pasante no tiene nombre). No se cambia
  en los Hacer porque Teo-tesorero está en diez piezas y en N1–N2 el zorro ya «lleva las
  cuentas de la oficina».
