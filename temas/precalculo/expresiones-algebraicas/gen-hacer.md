# Expresiones algebraicas (Precálculo, T2) · los Hacer de Gen — casillas

> Etapa `expresiones-algebraicas.actividades` de la orden `0001-precalculo-fae`.
> Plan: `temas/precalculo/expresiones-algebraicas/plan.md` (Noether, PR #885). **Se marca
> cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Hilo de historia, el del plan §1:** el presupuesto de una misión de la oficina de
   cooperación del T1. Teo (zorro con gorra) es el tesorero; el estudiante es el
   **analista de presupuestos**; el gato con gafas comprueba poniendo números; el
   conejo es el pasante que se equivoca (los «encuentra el error»). Cifras inventadas, y se dice.
   En A6–A11 el plan pide «sin mascota» en la escena de factores: las mascotas van en la
   portada y al comprobar, nunca dentro del despliegue de factores.
2. **Lo común es propio del tema** (`piezas/comun/`): `oficina.jsx` y `numeros.js` copiados
   del T1 (PR #889) más `algebra.js` (revisor nuevo) y `presupuesto.jsx`. El paquete se
   fusiona solo, sin depender de #889 ni #850. Todo marcado para reemplazo por #849.
3. **Revisor de expresiones nuevo** (`algebra.js`): suma de monomios exacta, varias letras,
   exponentes enteros negativos, división entre monomios. Compara por equivalencia y luego
   la forma: sin paréntesis, reducida (sin semejantes sueltos), exponentes positivos.
4. **4^(1/2) sale de «¿Cuánto vale?»** (plan §4) y pasa al repaso: A11 (exponentes
   fraccionarios) va después en el camino (plan §5) y ninguna actividad usa un concepto
   antes de su Aprender.
5. **Paso 6:** objetos de la escena tomados de los ilustrados de Gemini ya revisados
   (`public/gestion-proyectos/ilustrados/`). La hoja de presupuesto, las fichas de álgebra,
   el cuadrado de área y los factores desplegados van a mano: son modelos exactos.
6. **Puntaje con la escala de la casa** (§4 del plan). **A-B-C-D: solo h08** (1 de 10).
7. Conceptos `precalculo/*` nuevos: los crea Erwin (#880); hasta entonces `indexar --revisar`
   avisa que no están en el mapa de bases.

## Casillas (una por Hacer del plan §4)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pc-ea-h01-cuanto-cuesta | A2 | ¿Cuánto cuesta la misión? | Los números caen al hueco con paréntesis; escribir el valor | fácil |
| [x] | pc-ea-h02-receta | A1–A3 | La receta del presupuesto | Tocar y clasificar piezas; sellar polinomio sí/no y grado | fácil |
| [x] | pc-ea-h03-semejantes | A4 | Junta los semejantes | Llevar términos a su bandeja; fichas que se apilan | fácil |
| [x] | pc-ea-h04-resta-presupuestos | A5 | Suma y resta los presupuestos | Escribir el polinomio (revisor por equivalencia) | medio |
| [x] | pc-ea-h05-resta-pasante | A5 | La resta del pasante | Tocar los términos mal restados (E-A5) | medio |
| [x] | pc-ea-h06-cuanto-vale | A8 | ¿Cuánto vale? | El fondo que se duplica, hacia atrás; escribir el número | fácil |
| [x] | pc-ea-h07-libreta-exponentes | A6–A8 | La libreta de exponentes | ¿Bien o error? y corregir; los factores se despliegan | medio |
| [x] | pc-ea-h08-igual-o-distinto | A9 | ¿Igual o distinto? | A-B-C-D con el cuadrado del salón (la única) | medio |
| [x] | pc-ea-h09-simplifica | A10 | Simplifica el informe | Ejemplo que se retira + escribir con exponentes positivos | difícil |
| [x] | pc-ea-h10-repaso | A1–A11 + T1 | Repaso del informe de misión | Escribir, tipos mezclados (Saber Pro) | medio |

## h01 · ¿Cuánto cuesta la misión? (spec)

- **Ingenio:** Costo = 850·d + 1 200·p + 3 000. El analista toca «Poner los números» y cada
  número cae en su hueco con paréntesis (el movimiento de A2), del color de su letra; luego
  escribe el costo. Parte 2: la hoja de cálculo de Teo con x negativo (E-A2).
  Respaldo: recuperación (se escribe) y señalización (Mayer).
- **Contexto (23):** «Cada misión cuesta 850 por día, 1 200 por persona y 3 000 fijos (miles de
  pesos, cifras inventadas). d = días, p = personas.» **Rol:** analista de presupuestos.
- **Reto (10):** «Pon los números en los huecos y calcula el costo.» · En juego: «¿Cuánto cuesta
  la misión?» (5) · «¿Qué número muestra la celda?» (6).
- **Visual:** portada con Teo (170 px) entre la maleta y la calculadora ilustradas; en juego,
  panel con Teo (112 px) y los datos d, p (color + texto), la hoja de presupuesto rayada con
  los huecos punteados que se llenan.
- **Ítems:** c1 d=4,p=3 → 10 000 · c2 d=2,p=5 → 10 700 · c3 d=10,p=1 → 12 700 · e1 2x², x=5 → 50 ·
  e2 −x², x=−3 → −9 (E-A2) · e3 −x²+2x, x=−3 → −15. Retro propia por error típico (olvidar los
  fijos, cambiar d y p, elevar 2·5, el menos de afuera).
- **Puntaje:** fácil, 10 FP × % al primer intento.

## h02 · La receta del presupuesto (spec)

- **Ingenio:** la receta se desarma en piezas; tocar una pieza y luego su bandeja
  (coeficiente / variable / constante) la hace volar ahí. Ronda 2: 4x² − x + 7 (el −1 escondido).
  Parte 2: sellar tarjetas para la carpeta «Polinomios» y, si lo son, tocar su grado.
  Respaldo: conceptos por ejemplos y contraejemplos; retro inmediata por toque.
- **Contexto (17):** «Teo archiva las fórmulas de costos. Antes, hay que saber de qué piezas
  está hecha cada una.» **Rol:** analista de presupuestos.
- **Reto (9):** «Lleva cada pieza de la fórmula a su bandeja.» · «Toca una pieza y luego su
  bandeja.» (8) · «¿Va a la carpeta «Polinomios»?» (5) · «¿De qué grado es?» (4)
- **Visual:** portada con Teo entre la carpeta y el sello de goma ilustrados; hoja de la receta;
  tres bandejas grandes con nombre y pista escrita; tarjeta de papel que recibe el sello
  («POLINOMIO» / «NO ES POLINOMIO», texto, no solo color).
- **Ítems:** k1 850d + 1 200p + 3 000 · k2 4x² − x + 7 · p1 5x² (2) · p2 x⁻¹ + 2 (no) · p3 x⁵ + 2x (5;
  trampa «2 términos») · p4 √x + 1 (no) · p5 2x⁴ − x + 9 (4) · p6 3/x (no). Retro propia por bandeja
  y por grado equivocado, sin regalar el número.
- **Puntaje:** fácil, 10 FP × % de ítems sin error.

## h03 · Junta los semejantes (spec)

- **Ingenio:** cada término trae sus fichas de álgebra (x² cuadrado violeta, x tira cian,
  1 cuadrito ámbar, y tira vertical rosa; forma + color + rótulo). Tocar un término y su bandeja
  (bandeja de madera ilustrada): las fichas caen y se apilan; la bandeja muestra el total.
  Luego se escribe la fórmula corta. Ronda 3: la nota del pasante «3x + 2x² = 5x³», el analista
  decide y el gato prueba con x = 2 (14 ≠ 40). Respaldo: de lo concreto a lo simbólico
  (Fyfe et al., 2014) y refutación con contraejemplo.
- **Contexto (24):** «Teo pegó dos fórmulas de costo en una y quedó larga. Cada término trae sus
  fichas: x² cuadrado, x tira, 1 cuadrito.» **Rol:** analista de presupuestos.
- **Reto (9):** «Junta los términos semejantes y escribe la fórmula corta.» · «Toca un término y
  luego su bandeja.» (8) · «Escribe la fórmula corta.» (4) · «¿Vale lo que escribió el pasante?» (6)
- **Ítems:** s1 2x² + 3x + 1 + x² + 2x + 4 → 3x² + 5x + 5 · s2 2x + 3y + 4x + y → 6x + 4y (E-A3: 10xy) ·
  s3 3x + 2x² = 5x³ → no vale (E-A4). Retro propia por bandeja equivocada y por típico escrito.
- **Puntaje:** fácil, 10 FP × % de rondas sin error.

## h04 · Suma y resta los presupuestos (spec)

- **Ingenio:** fórmulas en columnas alineadas por término (formato de A5; sin «fichas negativas»).
  Sumar: columna por columna. Restar: cada signo de la fila de abajo se voltea, uno por uno,
  con el término viejo tachado encima. Ejemplo que se retira (M4): en r2 el analista toca
  «Repartir el menos» y lo ve; en r3 y r4 lo hace solo y la animación confirma. Respaldo:
  ejemplo resuelto con retirada (Renkl y Atkinson, 2003); contigüidad espacial (Mayer).
- **Contexto (23):** «Llegan cotizaciones en fórmulas (cientos de miles, cifras inventadas). Para
  compararlas, se escriben en columnas: cada término bajo su semejante.» **Rol:** analista.
- **Reto (8):** «Suma o resta las fórmulas, columna por columna.» · «¿Cuál es la fórmula del costo
  total?» (7) · «¿Cuánto más cobra A que B?» (6) · «Escribe A − B, ya reducida.» (5)
- **Visual:** Teo (110 px) con el título del caso; hoja de columnas con encabezado de color + letra
  (d / p / FIJO; x² / x / FIJO); fila de resultado con huecos que se llenan.
- **Ítems:** r1 viáticos + transporte → 16d + 17p + 48 · r2 A − B → 2d + 7p + 12 (guiado) ·
  r3 (4x² − 3x + 5) − (x² + 2x − 7) → 3x² − 5x + 12 · r4 (2x² + x − 6) − (−x² + 4x − 6) → 3x² − 3x.
  Típicos con retro propia: E-A5 (solo cambia el primero), constante sin voltear, d y p juntos.
- **Puntaje:** medio, 25 FP × % al primer intento.

## h05 · La resta del pasante (spec)

- **Ingenio:** encontrar el error (M2). Hoja de cuaderno del pasante con A, −B y su resultado en
  columnas; el analista toca las casillas malas (una o varias) y «Revisar», o «No hay error».
  Se revela casilla por casilla (✓ bien / ✗ mal, con texto) y aparece la fila correcta.
  Respaldo: ejemplos con errores + autoexplicación (Große y Renkl, 2007).
- **Contexto (19):** «El pasante restó cuatro pares de cotizaciones en columnas. Antes de mandarlas
  a Teo, tú revisas su hoja.» **Rol:** analista de presupuestos.
- **Reto (9):** «Toca las casillas del resultado que están mal.» · En juego (6): «Toca las casillas
  que están mal.»
- **Visual:** portada con el conejo (pasante), la libreta anillada ilustrada y el gato; en juego,
  el conejo (104 px, se entristece si hubo error) y la hoja rayada con margen.
- **Ítems:** t1 (5x²+3x−2)−(2x²−4x+1), él 3x² − x − 1 → malas x y fijo (E-A5) · t2 (6d+8p+40)−(2d+3p+15),
  él 4d + 11p + 55 → malas p y fijo (E-A5) · t3 (x²+5x+4)−(x²−2x+4), él 7x → sin error ·
  t4 (3x²−2x+6)−(x²−2x−3), él 2x² + 3 → mala la constante. Retro propia por hoja (acierto y fallo).
- **Puntaje:** medio, 25 FP × % de hojas con la selección exacta.

## h06 · ¿Cuánto vale? (spec)

- **Ingenio:** un fondo que se multiplica por b cada año y hoy vale 1 millón vale bᵗ en el año t.
  Un año atrás es ÷ b: 2⁰ = 1 es «hoy», 2⁻³ es «hace 3 años» = ⅛ (nunca negativo, E-A9). Fila de
  años con la bolsa ilustrada que encoge con su valor (lado ∝ √valor), el valor exacto escrito,
  «hoy» enmarcado y el año pedido con «?». Respaldo: recuperación + patrón con su porqué
  (Rittle-Johnson et al., 2015).
- **Contexto (22):** «El fondo de becas se duplica cada año; hoy (año 0) tiene 1 millón. Para el
  informe, Teo pide cuánto había antes.» **Rol:** analista de presupuestos.
- **Reto (7):** «Escribe cuánto valía el fondo ese año.» · En juego (3): «¿Cuánto vale bᵗ?»
- **Ítems:** v1 2⁰ = 1 · v2 2⁻¹ = ½ · v3 2⁻³ = ⅛ (E-A9) · v4 3⁻² = 1/9 (fondo que se triplica) · v5 5⁰ = 1
  (x⁰ = 0) · v6 10⁻² = 1/100. Retro propia por típico (−8, −6, 1/6, 0…), sin regalar el número.
- **Decisión:** 4^(1/2) del plan §4 pasa a h10 (A11 va después en el camino).
- **Puntaje:** fácil, 10 FP × % al primer intento.

## h07 · La libreta de exponentes (spec)

- **Ingenio:** encontrar el error (M2) con despliegue. Cada línea de la libreta del pasante se
  juzga «Está bien / Tiene error» (sello ✓ BIEN / ✗ ERROR, texto). Si tiene error, se abre el
  despliegue en factores (el SIM de A6: x²·x³ → x·x · x·x·x; en la división, factores tachados
  arriba y abajo) y se escribe el lado derecho correcto. Plan §6: la escena es el despliegue;
  conejo en la cabecera, conejo + gato en la portada. Respaldo: ejemplos con errores
  (Große y Renkl, 2007) y la regla con su porqué.
- **Contexto (22):** «Para el informe de crecimiento del fondo, el pasante simplificó potencias en
  su libreta. Algunas líneas tienen error; otras no.» **Rol:** analista de presupuestos.
- **Reto (8):** «Revisa cada línea: ¿está bien o tiene error?» · En juego (8): «¿Esta línea está bien
  o tiene error?» · «Escribe la línea correcta (lado derecho).» (6)
- **Ítems:** l1 x²·x³ = x⁶ → x⁵ (E-A6) · l2 2³·2⁴ = 4⁷ → 2⁷ (E-A7) · l3 x⁵·x = x⁶ (bien) · l4 (x²)³ = x⁵ → x⁶ ·
  l5 (2x)³ = 2x³ → 8x³ (E-A8) · l6 x⁶ ÷ x² = x³ → x⁴. Retro propia por juicio y por típico escrito.
- **Puntaje:** medio, 25 FP × % de líneas con juicio y corrección al primer intento.

## h08 · ¿Igual o distinto? (spec) — la única A-B-C-D

- **Ingenio:** el salón cuadrado pasa de lado x a x + y; el pasante cree que el piso mide x² + y².
  Cuadrado a escala (área fiel, todo positivo): al responder se pintan x², y² y las dos franjas xy
  punteadas que faltaban (color + rótulo + trazo). Con números (3 + 2, baldosas de 1 m²), luego en
  letras, y al final √(x² + 9) ≠ x + 3 refutado por el gato con x = 4. Respaldo: refutación con
  contraejemplo y modelo de área (Mayer).
- **Contexto (20):** «La oficina amplía su salón cuadrado y hay que comprar baldosas. El pasante
  hizo la cuenta del piso nuevo.» **Rol:** analista de presupuestos.
- **Reto (7):** «Revisa la cuenta del pasante antes de comprar.» · Preguntas: «¿Cuántas baldosas de
  1 m² cubren el piso nuevo?» (9) · «¿Cuántas baldosas le faltan?» (4) · «¿Cuánto mide el piso
  nuevo?» (5) · «¿Vale lo que escribió el pasante?» (6)
- **Ítems:** i1 25 (13, 20, 10) · i2 12 (6, 0, 5) · i3 x² + 2xy + y² (x² + y², x² + xy + y², 2x + 2y) ·
  i4 «No: da 5 y 7». Retro propia por opción; opciones barajadas en cada intento.
- **Puntaje:** medio, 25 FP × % al primer intento.

## h09 · Simplifica el informe (spec)

- **Ingenio:** ejemplos que se retiran (M4). s1 ejemplo resuelto: en cada paso el analista toca
  qué ley se usó (autoexplicación; cuatro leyes barajadas). s2 a medias: escribe el último paso.
  s3–s5 solos. Al acertar, el gato pone x = 2 (y = 3) en la original y en la respuesta: dan igual
  (prueba de equivalencia, plan §1). Respaldo: Renkl y Atkinson (2003); autoexplicación (Chi et al., 1994).
- **Contexto (21):** «El informe técnico del fondo trae fórmulas largas. Teo las quiere cortas y sin
  exponentes negativos antes de enviarlo.» **Rol:** analista de presupuestos.
- **Reto (7):** «Simplifica y deja todos los exponentes positivos.» · «¿Qué ley se usó en este paso?» (7) ·
  «Escribe el último paso, con exponente positivo.» (7) · «Simplifica con exponentes positivos.» (4)
- **Ítems:** s1 (x³y⁻²)²·x⁻¹ = x⁵/y⁴ (tres leyes) · s2 x³·x⁻⁵ → 1/x² · s3 (2x²)³ → 8x⁶ · s4 x⁷y²/(x³y⁵) → x⁴/y³ ·
  s5 (x⁻²y)³·x⁸ → x²y³. Típicos de valor con retro propia; los de forma (x⁻², y⁻³) por el revisor
  («da lo mismo, pero deja los exponentes positivos»).
- **Puntaje:** difícil, 50 FP × % al primer intento.

## h10 · Repaso del informe de misión (spec)

- **Ingenio:** práctica mezclada (M3): el informe de cierre tiene ocho casillas de T1 y T2
  intercaladas; cada una dice su subtema (texto, no solo color) y la tira del informe se llena
  con ✓ / ✗. Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007).
- **Contexto (20):** «La misión terminó. El informe de cierre tiene ocho casillas con cuentas de los
  temas 1 y 2, mezcladas.» **Rol:** analista de presupuestos.
- **Reto (8):** «Llena las ocho casillas del informe de cierre.» · Preguntas de 2 a 7 palabras.
- **Ítems:** m1 −2² + 3 = −1 · m2 ½ + ⅓ = 5/6 · m3 3x² − x, x = −2 → 14 · m4 4x − (x − 5) → 3x + 5 ·
  m5 2⁻² = ¼ · m6 x⁴·x² → x⁶ · m7 9^(1/2) = 3 · m8 8^(2/3) = 4. Retro propia por típico.
- **Puntaje:** medio, 25 FP × % al primer intento. Va después de A11 en el camino.

## Pasada de alineación con los Aprender (expresiones-algebraicas.alinear)

Hecha el 13-dic con A1–A10 en main y A11 en el PR #986 de Noether. Solo texto: ids, puntajes,
ítems y respuestas intactos.

- [x] **h09:** los nombres de las leyes son ahora los del tablero de A10, tal cual: «Producto de
  igual base», «Cociente de igual base», «Potencia de un producto», «Exponente negativo». Antes
  el paso (x³y⁻²)² → x⁶y⁻⁴ decía «Potencia de una potencia (y de un producto)»; A10 llama a ese
  mismo paso «Potencia de un producto». Además, los cuatro botones quedan del mismo largo (con
  la coletilla, el bueno ocupaba dos renglones a 320 px y se delataba).
- [x] **h04:** «Repartir el menos» → «El menos de afuera cambia cada signo de abajo» y botón
  «Cambiar los signos», con las palabras de A5 («el menos de afuera es un −1…, cada signo cambia»).
- [x] **h05:** «signo volteado» → «signo cambiado» (misma razón).
- [x] Vocabulario que ya coincidía y no se toca: coeficiente / variable / constante (A1), grado
  y polinomio (A3), términos semejantes (A4), cadena de factores (A6, h07), escalera ÷ base
  (A8, h06), franjas del cuadrado y «no reparte sobre una suma» (A9, h08).
- [x] Personaje: en los Aprender Teo es «el zorro que lleva las cuentas de la oficina», igual que
  el tesorero de los Hacer. Que Teo se equivoque en A6–A9 no choca: en los Hacer el que deja
  errores escritos es el conejo pasante.
- [x] Números distintos de los ejemplos resueltos de A1–A11 (recuperación, no copia); A11 los
  eligió distintos de h10 a propósito.
- [x] Orden del camino: h10 usa 9^(1/2) y 8^(2/3), de A11. Debe ir **después de A11** (ya anotado
  en la decisión 4; recordatorio para Erwin al integrar).

Evidencia a 320 y 375 px de h04, h05 y h09 en la carpeta del proyecto
`precalculo-expresiones-algebraicas/gen-hacer/alinear/`: sin errores de consola ni desborde.
