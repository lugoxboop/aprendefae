# Fracciones algebraicas (Precálculo, T5) · los Hacer de Gen — casillas

> Etapa `expresiones-racionales.actividades` de la orden `0001-precalculo-fae`.
> Plan: `temas/precalculo/expresiones-racionales/plan.md` (Noether, PR #885). **Se marca
> cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** la cumbre de la oficina de cooperación. Teo (zorro
   con gorra) la organiza; el estudiante sigue siendo el **analista de presupuestos** de T2 y
   T3; el gato con gafas comprueba poniendo números; el conejo es el pasante que se equivoca
   (los «encuentra el error»). Cifras inventadas, y se dice.
2. **R2 no tiene Hacer nuevo:** su Hacer es `pc-fac-h11-se-cancela` del piloto (PR #850),
   igual que su Aprender es F11 (decisión 1 del plan). Erwin lo enlaza al integrar.
   Quedan 9 piezas nuevas.
3. **Lo común es propio del tema** (`piezas/comun/`): `oficina.jsx`, `presupuesto.jsx`,
   `algebra.js`, `numeros.js` copiados del T3 (PR #895) y **`racional.js(x)` nuevo**: la
   respuesta con forma de fracción (numerador arriba, denominador abajo) y un revisor exacto
   por producto cruzado (N·De ≡ Ne·D) que además exige la forma simplificada (mismo grado
   del denominador que la respuesta en mínima expresión). Marcado para reemplazo por #849.
4. **Colores del plan §6:** numerador cian, denominador ámbar, factor que se cancela rosa;
   la restricción «x ≠ …» va con marco y rótulo, nunca coral. Ningún color va solo.
5. **Paso 6:** objetos de la escena tomados de los ilustrados de Gemini ya revisados
   (`public/gestion-proyectos/ilustrados/`: mesa de conferencias, mástil de banderas,
   credencial, máquina de escribir, carpeta…). A mano solo lo exacto: la recta de valores,
   las barras de avance de los traductores y las fracciones.
6. **Puntaje con la escala de la casa** (plan §4). **A-B-C-D: solo h08** (1 de 9).

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-fr-h01-valores-prohibidos | R1 | Los valores prohibidos | Tocar en la recta los x que anulan el denominador; el gato prueba cada uno | fácil |
| [x] | (enlace) pc-fac-h11-se-cancela | R2 | ¿Se puede cancelar? | Ya construida en el piloto | — |
| [x] | pc-fr-h03-costo-delegado | R3 | Costo por delegado | Tachar factores comunes entre las dos fracciones y escribir lo que queda (se retira) | medio |
| [x] | pc-fr-h04-libreta-division | R4 | La libreta del pasante | Encontrar la línea mala (E-R3) y escribir el resultado bueno | medio |
| [x] | pc-fr-h05-menos-reparte | R5 | El menos que reparte | Escribir la resta; el menos cae sobre el paréntesis y voltea los signos | medio |
| [x] | pc-fr-h06-denominador-comun | R6 | El denominador común | Construir el m. c. d. con fichas de factores y exponentes | medio |
| [x] | pc-fr-h07-traductores | R7 | Los dos traductores | Escribir la suma; barras de avance por hora que se mueven con x | difícil |
| [x] | pc-fr-h08-igual-distinto | R8 | ¿Igual o distinto? | A-B-C (la única) + el gato prueba con números | fácil |
| [x] | pc-fr-h09-fraccion-compleja | R9 | El edificio de fracciones | Elegir método y escribir el resultado | difícil |
| [x] | pc-fr-h10-repaso | T1+F+T5 | Repaso de la cumbre | Escribir, tipos mezclados (Saber Pro) | medio |

## h01 · Los valores prohibidos (spec)

- **Ingenio:** el analista marca en la recta los x que anulan el **denominador**; el gato
  prueba cada uno abajo («0 → no existe») y la recta queda con aros vacíos (el hueco del
  plan R1). Distractor: los ceros del numerador (E-R1); el gato muestra 0 ÷ 3 = 0, que sí
  existe. Respaldo: predecir y comprobar con números (refutación); recuperación.
- **Contexto (27):** «Para la cumbre de la oficina, Teo guarda sus fórmulas de costos como
  fracciones con x. Si el denominador da 0, la cuenta no existe: ese x queda prohibido.»
  **Rol:** analista de presupuestos de la cumbre. **Reto (7):** «Marca en la recta los x
  prohibidos.» · En juego: «¿Qué x hacen 0 el denominador?» (7)
- **Visual:** portada con Teo (165 px) entre el mástil de banderas y la mesa de
  conferencias ilustrados; en juego, la hoja con la fracción (numerador cian, denominador
  ámbar, con rótulo), la recta −6…6 (a mano, modelo exacto) y 13 botones de 46 px + «Ninguno».
  Lo marcado va con aro punteado y borde ámbar; lo comprobado, con texto («0 → no existe»).
- **Ítems:** d1 (x−1)/(x+2) · d2 7/(x(x−5)) · d3 (x+3)/(x²−9) (−3 anula los dos: 0/0
  tampoco existe) · d4 (2x+1)/(x²+x−6) · d5 (x²−4)/(x²+4) (ninguno). Retro propia: cero del
  numerador, valor que no anula, falta uno (pista por ítem). «Ver respuesta» tras 2 fallos.
- **Puntaje:** fácil, 10 FP × % al primer intento.

## h03 · Costo por delegado (spec)

- **Ingenio:** las dos fracciones llegan factorizadas en fichas (un factor por ficha). Se toca
  un factor de arriba y su igual abajo, en cualquiera de las dos: se tachan en rosa («÷ = 1»).
  Lo que queda se multiplica y se escribe en la respuesta con forma de fracción. Enseña a
  cancelar **antes** de multiplicar (error del plan R3). Ejemplo que se retira (M4): c1 Teo
  cancela; c2–c3 cancelas tú; c4 sin fichas, que confirman al final. Respaldo: Renkl y
  Atkinson (2003); señalización en rosa (Mayer).
- **Contexto (26):** «Teo calcula el costo de cada delegado: costo por sala × salas por
  delegado. Las dos son fracciones en x (cifras inventadas) y llegan factorizadas.» **Rol:**
  analista. **Reto (10):** «Cancela lo que se repite y multiplica lo que queda.» · En juego:
  «Toca un factor arriba y su igual abajo.» (8) · «¿Cuál es el costo por delegado?» (6)
- **Visual:** portada con Teo entre la calculadora y la carpeta ilustradas; en juego, la hoja
  con la multiplicación original y la mesa de fichas (borde cian arriba, ámbar abajo, tachón
  rosa; la leyenda lo dice con forma y texto).
- **Ítems:** ver `piezas.json`. Retro propia: par equivocado («x − 2 y x + 2 no son el mismo
  factor»), fracción volteada, factor que se queda, «aún hay un factor que se cancela».
- **Puntaje:** medio, 25 FP × % (un ítem cuenta si no hubo pares equivocados ni fallos).

## h04 · La libreta del pasante (spec)

- **Ingenio:** el conejo pasante dividió en su libreta; se toca la **primera** línea mala (o
  «No hay error») y se escribe el resultado bueno. El gato pone el mismo x en la división
  original, en la libreta y en lo tuyo: la libreta no coincide. e1 invierte la primera (E-R3),
  e3 invierte las dos, e4 cancela mal al final, e2 está bien. e2 y e3 salen en orden
  aleatorio. Respaldo: ejemplos erróneos (Große y Renkl, 2007).
- **Contexto (29):** «El pasante dividió las cuentas de la cumbre en su libreta. Para dividir
  se multiplica por la recíproca de la que divide. Antes de enviarlas, revisas cada página.»
  **Rol:** analista. **Reto (9):** «Toca la primera línea con error y corrígela.»
- **Visual:** portada con el conejo entre la libreta y el escritorio ilustrados; en juego, la
  libreta de papel rayado con margen rojo y una línea por botón (≥ 52 px); la mala queda con
  ✗ y borde (no solo color). Tabla del gato con los tres valores.
- **Retro:** propia por línea (3 por página) + típicos por página. **Puntaje:** medio, 25 FP × %.

## h05 · El menos que reparte (spec)

- **Ingenio:** predecir y revelar. Se escribe el resultado **antes** de ver el procedimiento.
  Al comprobar (bien, o con el error típico), el segundo numerador entra entre paréntesis,
  el menos rosa cae sobre él y cada ficha gira mostrando su signo nuevo. El gato pone x = 5
  en la cuenta y en lo escrito. E-R4 es el típico de s2–s4. Respaldo: refutación e
  hipercorrección (Butterfield y Metcalfe, 2001).
- **Contexto (22):** «Teo junta presupuestos con el mismo denominador: se opera solo lo de
  arriba. Unos se suman y otros se restan (cifras inventadas).» **Rol:** analista.
  **Reto (7):** «Escribe el resultado en una sola fracción.»
- **Visual:** portada con Teo entre la factura y la carpeta ilustradas; en juego, la mesa con
  la cuenta en colores (numerador cian, denominador ámbar) y la revelación con fichas que
  giran (borde punteado rosa = signo cambiado, no solo color).
- **Ítems:** s1 suma (el denominador no se suma) · s2 E-R4 · s3 y s4 terminan en 1 y 2
  (simplificar). **Puntaje:** medio, 25 FP × %.

## h06 · El denominador común (spec)

- **Ingenio:** construir el m. c. d. en una bandeja: una fila por factor distinto con
  contador de exponente (− n +, botones de 46 px). Al comprobar, cada denominador muestra
  «✓ cabe» o «✗ no cabe» (texto, no solo color). m1 con números (12 y 18 por primos), luego
  polinomios en el mismo formato (pantalla partida del plan R6). m3 y m5 piden factorizar
  primero. Errores del plan: falta un factor o su exponente mayor; sobra (multiplicar todo).
  Respaldo: analogía con un caso conocido (Richland et al., 2007); efecto de generación.
- **Contexto (23):** «Teo va a sumar costos con distinto denominador. Antes necesita el mínimo
  común denominador: el más pequeño donde caben todos los denominadores.» **Rol:** analista.
  **Reto (5):** «Arma el mínimo común denominador.»
- **Visual:** portada con Teo entre la bandeja y el archivador ilustrados; en juego, las dos
  tarjetas de denominador (borde ámbar) y la bandeja con el total en vivo en TeX.
- **Retro:** «x² − 4 no cabe: le falta (x − 2)» · «12 no cabe: 2 va dos veces» · «Todos
  caben, pero sobra x: basta una vez». **Puntaje:** medio, 25 FP × %.

## h07 · Los dos traductores (spec)

- **Ingenio:** el problema del plan R7 primero. A tarda x horas (avanza 1/x por hora), B
  tarda otra cantidad. Un control de x (2 a 8) mueve las barras de avance de A, de B y de los
  dos juntos sobre el documento (modelo exacto, a mano). Tras el primer intento aparece «tu
  fórmula» como cuarta barra: si está bien, coincide para todo x («Mueve x»); con E-R5 no
  alcanza. Ejemplo que se retira: t1 trae m. c. d. y amplificación; t2 solo el m. c. d.; t3 y
  t4 nada; t4 resta. Respaldo: problema antes de la explicación (Kapur, 2016); Renkl y
  Atkinson (2003); equivalencia «para todo x» (B2).
- **Contexto (30):** «Dos traductores pasan un documento de la cumbre. Si uno tarda x horas en
  hacerlo solo, en una hora avanza 1/x. Teo paga por hora de los dos juntos.» **Rol:**
  analista. **Reto (10):** «Escribe en una sola fracción cuánto avanzan en una hora.»
- **Visual:** portada con la traductora A (panda) y el traductor B (conejo) a los lados de la
  máquina de escribir ilustrada; en juego, los dos en la cabecera y el simulador de barras
  (B con rayas, no solo color; cada barra con su valor en texto).
- **Ítems y retro:** ver `piezas.json`; típicos E-R5 en t1–t3 y E-R4 en t4.
  **Puntaje:** difícil, 50 FP × %.

## h08 · ¿Igual o distinto? (spec) — la única de selección

- **Ingenio:** dos tarjetas con un «?» en medio; se elige «Sí: dan lo mismo para todo
  valor» o «No: con algún valor dan distinto». Al elegir, el «?» se vuelve «=» o «≠» y el gato
  prueba dos pares de números. Tres atajos falsos del plan (E-R6, E-R7, E-R2) y dos
  verdaderos, para que no se responda «siempre falso». q1 va primero; el resto y las
  opciones, al azar. Respaldo: un contraejemplo basta (B2, plan R8).
- **Contexto (26):** «En los pasillos de la cumbre, Teo oyó «atajos» para operar fracciones.
  Antes de usarlos en el informe, el analista revisa si cada uno es cierto.» **Rol:** analista.
  **Reto (6):** «¿Las dos expresiones son la misma?»
- **Visual:** portada con Teo entre la nota adhesiva y la pantalla de proyección ilustradas;
  en juego, la mesa con las dos tarjetas grandes y el signo; tabla del gato.
- **Retro:** propia por ítem y por opción (10). **Puntaje:** fácil, 10 FP × %.

## h09 · El edificio de fracciones (spec)

- **Ingenio:** la fracción compleja es un edificio (piso de arriba, raya gruesa, piso de
  abajo, con rótulos). Se **elige** el método (los dos del plan R9: por separado, o por el
  m. c. d.); la hoja muestra su primer paso y el analista termina y escribe. El gato pone
  x = 3 en el edificio y en lo escrito. Retirada: f1 muestra el primer paso de los dos (sin
  el final), f2–f3 solo el elegido, f4 nada. Respaldo: comparar procedimientos
  (Rittle-Johnson y Star, 2007); Renkl y Atkinson (2003).
- **Contexto (23):** «Algunas cuentas de la cumbre quedaron como edificios: una fracción
  encima de otra. Teo necesita cada una como una sola fracción simplificada.» **Rol:**
  analista. **Reto (8):** «Elige un método y simplifica el edificio.»
- **Visual:** portada con Teo junto al edificio de oficinas ilustrado; en juego, Teo al pie
  del edificio de la fracción (grande, ≥ 170 px de alto).
- **Retro:** típicos por ítem (volteada, el signo de 2 − x, cancelar (x + 2), dividir entre
  1/(x(x + 1))). **Puntaje:** difícil, 50 FP × %. El método elegido queda en el detalle.

## h10 · Repaso de la cumbre (spec)

- **Ingenio:** seis cuentas del informe final, una por idea (T1 fracciones, R2, R7, R4, R5,
  R9), en orden aleatorio y con la misma respuesta de dos pisos, para que la interfaz no
  delate el tipo: lo que se practica es **decidir** qué hacer (M3). Estilo Saber Pro: una
  situación corta con todos los datos y una sola pregunta. Respaldo: práctica intercalada
  (Rohrer y Taylor, 2007). El repaso a los 2 y 7 días lo agenda la plataforma (se pide a Erwin).
- **Contexto (26):** «Cierra la cumbre. Teo arma el informe final con seis cuentas sueltas,
  cada una de un tipo distinto. Mira bien qué te piden antes de operar.» **Rol:** analista.
  **Reto (6):** «Resuelve cada cuenta del informe final.»
- **Visual:** portada con Teo (feliz) entre el pendón y la carpeta de argollas ilustrados; en
  juego, la tarjeta del caso con la cuenta grande.
- **Retro:** típicos por ítem (ver el archivo). **Puntaje:** medio, 25 FP × %.

## Pendiente para Erwin al integrar

- Conceptos nuevos del plan §3 (#880): `precalculo/expresion-racional`, `producto-racional`,
  `division-racional`, `suma-mismo-denominador`, `mcd-algebraico`, `suma-racional`,
  `errores-racionales`, `fraccion-compleja`. Hasta entonces `indexar --revisar` avisa.
- R2 = `pc-fac-h11-se-cancela` (paquete de factorización, PR #850).
- Teclado y revisor comunes (#849): reemplazan `PreguntaFraccion` y `racional.js`.

## Pasada de alineación con los Aprender (`expresiones-racionales.alinear`, 2026-12-15 09:08)

Comparados los 9 Hacer con R1, R3–R8 (main) y R9 (PR #1033): nombres, personajes y números.
Noether ya usó números distintos de los Hacer en todos los Aprender, así que ningún ítem
repite un ejemplo resuelto. Cambios (solo texto; ids, ítems y puntajes intactos):

- [x] **h07 · traductores con nombre:** «traductora A» y «traductor B» pasan a **Ana** y
  **Beto**, como en R7 (Ana tarda x horas, Beto x + 4). Contexto (28): «Ana y Beto traducen
  un documento de la cumbre. Si uno tarda x horas solo, en una hora avanza 1/x. Teo paga por
  hora de los dos juntos.» Barras, fórmula, título de t4 y consigna de la resta con los nombres.
- [x] **h09 · el nombre del profesor y los métodos de R9:** el contexto dice **fracciones
  complejas** (el edificio queda como imagen, no como nombre). Contexto (29): «Algunas cuentas
  de la cumbre quedaron como fracciones complejas: una fracción encima de otra, como un
  edificio de dos pisos. Teo necesita cada una como una sola fracción simplificada.» Reto (8):
  «Elige un método y simplifica la fracción compleja.» Botones con los nombres de R9:
  «Método 1: juntar cada piso y dividir» / «Método 2: los dos pisos por el común» (antes «m.
  c. d.», sigla que R6 evita porque choca con el M. C. D. de T1).
- Sin cambio: h01 (prohibido, dominio, «x ≠» como R1), h03 (cancelar, R3), h04 (recíproca y
  voltear, R4), h05 («el menos que reparte», R5), h06 («mínimo común denominador», R6), h08
  (atajos, R8), h10. Piso de arriba/abajo y raya gruesa ya eran las palabras de R9.
- Evidencia a 320 y 375 px (sin desborde, sin errores): /mnt/project-files/precalculo-expresiones-racionales/gen-alinear/.
