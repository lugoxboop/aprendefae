# Precálculo · T7 Razones, proporciones y porcentajes — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-09 23:20 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuente: sílabo FIGO201I (prof. Daniel Arbeláez Alvarado), sesiones 30 (razones y proporciones),
> 31 (regla de tres), 32 (porcentajes) y 33 (conversión de unidades); mapa en
> [`../plan-curso.md`](../plan-curso.md). Texto guía: Stewart, Redlin y Watson, *Precálculo* 6.ª ed.,
> §1.6 («Modelado con ecuaciones»: problemas de porcentaje e interés) y la sección de variación
> directa e inversa del capítulo 1. Regla de tres y porcentajes de cambio se rastrean a Haeussler y
> Paul, *Matemáticas para Administración y Economía* (apoyo del sílabo).
> Estética: `temas/sistema-visual.md` (PR #853). **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**Comparar por cociente, no por diferencia.** Una razón dice «cuántas veces» cabe una cantidad en
otra; una proporción dice que dos comparaciones son la misma; un porcentaje es una razón con
denominador 100; convertir unidades es multiplicar por 1 escrito de otra forma. Todo el tema es
**pensar multiplicativo**: el error de fondo (y el más estudiado) es razonar aditivo — «si a 2 le
sumo 2 da 4, a 6 le sumo 2 da 8» (Lamon, 2007; Tourniaire y Pulos, 1985).

Hilo concreto: **la oficina de una delegación que viaja a una cumbre**: el presupuesto en pesos y en
dólares, cuántos días alcanza la comida si llegan más delegados, el IVA del hotel, el desempleo que
«subió 2 puntos», kilómetros y litros. Cifras inventadas y dichas como tales; el IVA de 19 % de
Colombia es real y se dice. El sílabo pide estilo Saber Pro: datos en tablas, plantear y concluir en
el contexto.

Fidelidad (regla 10): la **barra de cintas** (tape diagram) es exacta para razones de enteros
positivos y para porcentajes; la **tabla de razones** es exacta para proporcionalidad directa. Para la
inversa no se usa la tabla con flechas iguales (implicaría algo falso): se usa el **rectángulo de área
fija** (lados x e y, área k), que sí es fiel a x · y = k.

## 2. Ideas, qué confunde y formato

Leyenda: **ER** ejemplo resuelto que se retira · **SIM** simulador · **FI** ficha · **PyR** predice y
revela · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| P1 | **Razón**: comparar dos cantidades por cociente, a : b = a/b; el orden importa; parte : parte no es parte : todo | Delegación 3 : 2 (hombres : mujeres) → «3/2 son hombres»; invertir el orden | **FI** con ejemplos y contraejemplos + **barra de cintas** que se parte en 3 + 2 = 5 cintas iguales: se **ve** que hombres son 3/5 del total | T1 N8 | `precalculo/razon` |
| P2 | **Proporción**: igualdad de dos razones; **productos cruzados** con su porqué (multiplicar ambos lados por b · d) | Pensar aditivo: 4/6 = 6/8 «porque se sumó 2 arriba y abajo» | **PyR** (problema antes de la explicación): «2 mesas para 6 delegados; ¿cuántos delegados para 6 mesas?»; quien suma 4 ve la tabla romperse; luego la tabla de razones (× 3 en las dos columnas) | P1, T6 Q2 | `precalculo/proporcion` |
| P3 | **Magnitudes directamente proporcionales**: y / x = k constante; tabla, recta **por el origen** | Creer que todo lo que crece junto es proporcional (taxi con banderazo) | **SIM**: deslizas x y la constante k; la tabla y la gráfica cambian en vivo; un interruptor agrega un «cargo fijo» y la recta deja de pasar por 0 → ya no es proporcional | P2 | `precalculo/proporcionalidad-directa` |
| P4 | **Magnitudes inversamente proporcionales**: x · y = k constante | «Más personas, más días de comida»; aplicar la directa por costumbre | **PyR** + **SIM** rectángulo de área fija: si un lado se duplica, el otro se parte a la mitad, el área (la comida total) no cambia | P2 | `precalculo/proporcionalidad-inversa` |
| P5 | **Regla de tres simple directa**: armar la proporción y despejar | Poner los datos cruzados en el lugar equivocado; multiplicar los que no son | **ER que se retira** (procedimiento); antes de cada caso, la pregunta **«¿si una sube, la otra sube o baja?»** (autoexplicación) | P3, T6 Q2 | `precalculo/regla-de-tres-directa` |
| P6 | **Regla de tres simple inversa**: el producto se conserva | Resolverla como directa | **ER que se retira**, en paralelo con P5 (mismo enunciado con una palabra cambiada): comparar soluciones lado a lado (Rittle-Johnson y Star, 2007) | P4, P5 | `precalculo/regla-de-tres-inversa` |
| P7 | **Regla de tres compuesta**: tres o más magnitudes; cada una se compara con la incógnita por separado | Comparar las magnitudes entre sí y no con la incógnita | **ER** con tabla de flechas (↑ directa, ↓ inversa), una magnitud a la vez | P5, P6 | `precalculo/regla-de-tres-compuesta` |
| P8 | **Porcentaje**: p % = p / 100; las tres preguntas (el p % de A; qué % es B de A; B es el p % de cuánto) | Confundir la base: «15 es el 30 % de…» → 30 % de 15 | **FI** + **barra de cintas de 100** con las tres preguntas como la misma proporción p/100 = B/A, cambiando cuál es la incógnita | P2, T1 N10 | `precalculo/porcentaje` |
| P9 | **Aumentos y descuentos con multiplicador**: subir p % es × (1 + p/100); bajar, × (1 − p/100); los sucesivos se **multiplican** | Subir 20 % y bajar 20 % «vuelve al precio»; 10 % + 10 % = 20 % | **PyR** «¿vuelve a 100?» → revela 96 + **VID** de Jane: el precio del pasaje mes a mes (algo que pasa en el tiempo) | P8 | `precalculo/aumento-descuento` |
| P10 | **Cambio porcentual y puntos porcentuales**: (nuevo − anterior) / anterior; 10 % → 12 % es +2 puntos y +20 % | Dividir entre el valor nuevo; decir «subió 2 %» | **PyR** con el desempleo (cifras inventadas) + **FI** «punto porcentual» con contraejemplos | P8 | `precalculo/cambio-porcentual` |
| P11 | **Porcentaje al revés**: quitar el IVA; base = total / 1,19 | Restar el 19 % del total con IVA | **PyR** «¿cuánto valía sin IVA?» → la cinta muestra que el 19 % se calculó sobre la base, no sobre el total | P9 | `precalculo/porcentaje-inverso` |
| P12 | **Conversión de unidades con factores unitarios**: multiplicar por 1 (1000 m / 1 km); las unidades se cancelan como factores | Multiplicar cuando hay que dividir (pesos → dólares) | **ER que se retira**: la unidad **se mueve** y se tacha arriba y abajo (regla 7); incluye tasa de cambio COP/USD inventada y km/h → m/s | T1 N10 | `precalculo/conversion-unidades` |
| P13 | **Unidades de área y volumen**: 1 m² = 10 000 cm², no 100 | Usar el factor lineal | **PyR** con un cuadrado de 1 m partido en cuadritos de 1 cm (100 × 100); prepara el tema 11 | P12 | `precalculo/conversion-area-volumen` |
| P14 | **Elegir la herramienta**: ¿razón, directa, inversa, porcentaje o conversión? | Usar siempre regla de tres directa | **Diagrama** de decisión (como F9 del piloto) + práctica **mezclada** (Rohrer y Taylor, 2007) | P1–P13 | `precalculo/elegir-herramienta-proporcion` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-P1 | Razón 3 : 2 → «3/2 de la delegación son hombres» | P1 |
| E-P2 | 2 → 6 entonces 6 → 10 (razonamiento aditivo) | P2 |
| E-P3 | Tarifa con cargo fijo tratada como proporcional | P3 |
| E-P4 | Más delegados → más días de comida (inversa como directa) | P4, P6 |
| E-P5 | Regla de tres con los datos cruzados mal | P5 |
| E-P6 | +20 % y −20 % vuelve al valor inicial | P9 |
| E-P7 | Dos descuentos de 10 % = 20 % | P9 |
| E-P8 | 10 % → 12 %: «subió 2 %» | P10 |
| E-P9 | Precio sin IVA = total − 19 % del total | P11 |
| E-P10 | Pesos a dólares multiplicando por la tasa | P12 |
| E-P11 | 3 m² = 300 cm² | P13 |

## 3. Bases (mapa de bases)

- Del tema 1: `precalculo/racionales`, `precalculo/producto-fracciones`, `precalculo/mcd-mcm`
  (simplificar razones).
- Del tema 6: `precalculo/ecuacion-lineal`, `precalculo/despejar-formula`.
- De Fundamentos: `fundamentos/fraccion`, `fundamentos/porcentaje` si existen en el mapa; si no, se
  enlaza a los nodos del tema 1.
- Prepara: tema 9 (`funciones-lineales`, P3 es y = kx) y tema 11 (`geometria`, P13).
- Nodos **nuevos** (los crea Erwin; pedido en #880): los 14 de «Etiqueta».
- **Subtemas**: `razones-y-proporciones` (P1–P4, sesión 30) · `regla-de-tres` (P5–P7, sesión 31) ·
  `porcentajes` (P8–P11, sesión 32) · `conversion-de-unidades` (P12–P13, sesión 33); P14 cierra el tema.

## 4. Actividades de Gen (propuesta; Gen decide la mecánica final)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| P1 | Arma la delegación | Partir la barra de cintas y escribir la fracción | facil | 10 |
| P2 | Completa la tabla de razones | Escribir números | facil | 10 |
| P3–P4 | ¿Directa, inversa o ninguna? | Clasificar arrastrando (tres cajas) | medio | 25 |
| P5–P6 | ¿Cuántos días alcanza? | Escribir el número | medio | 25 |
| P2–P6 | Encuentra el error (E-P2, E-P4, E-P5) | Tocar el paso malo y corregir | medio | 25 |
| P7 | La comisión que crece | Tabla de flechas + escribir el número | dificil | 50 |
| P8 | Las tres preguntas del porcentaje | Escribir el número | facil | 10 |
| P9–P11 | Encuentra el error (E-P6, E-P8, E-P9) | Tocar y corregir | medio | 25 |
| P10 | ¿Puntos o por ciento? | A-B-C-D (la única del tema) | medio | 25 |
| P12–P13 | Cambia la unidad | Escribir el número con su unidad | medio | 25 |
| P14 | Problema tipo Saber Pro (mezclado) | Decidir la herramienta y escribir | dificil | 50 |
| Repaso | Práctica mezclada T6–T7 | Mezcla | medio | 25 |

Tope de A-B-C-D: 1 de 12.

## 5. Orden en el camino

P1 → H «Arma la delegación» → P2 → H «Completa la tabla» → P3 → P4 → H «¿Directa, inversa o
ninguna?» → P5 → P6 → H «¿Cuántos días alcanza?» → H «Encuentra el error» → P7 → H «La comisión» →
P8 → H «Las tres preguntas» → P9 (+ VID) → P10 → H «¿Puntos o por ciento?» → P11 →
H «Encuentra el error» → P12 → P13 → H «Cambia la unidad» → P14 → H «Saber Pro» → repaso.

## 6. Colores de este tema (tokens de `sistema-visual.md`)

| Papel | Clase | Color oscuro | Dónde |
|---|---|---|---|
| Primera magnitud (x, la base, la unidad de partida) | `.t-lin` | cian #4FC9E0 | todo el tema |
| Segunda magnitud (y, la parte, la unidad de llegada) | `.t-cuad` | violeta #B9A4FF | todo el tema |
| La constante: k, el multiplicador (1 + p/100), el factor unitario | `.t-cte` | ámbar #F2C14E | todo el tema |
| La operación que se aplica a las dos columnas (× 3, ÷ 2) | `.t-fac` | rosa #F592CF | P2, P5–P7: aparece **igual** en las dos columnas de la tabla |

Máximo 4 colores. Mascota: el zorro de la delegación en los problemas (P2, P4, P5–P7, P14), fiel porque
solo es el personaje que pregunta; en la barra de cintas, la tabla y las conversiones, **sin mascota**
(la gráfica sola).

## 7. Las cuatro preguntas

**Noether.** Idea: comparar por cociente y conservar esa comparación (proporción), con el porcentaje y
la conversión como dos casos de lo mismo. Confunde: el razonamiento aditivo, la directa contra la
inversa, la base del porcentaje (sobre qué se calcula) y la dirección de la conversión. Formatos: PyR
donde la intuición falla (P2, P4, P9–P11, P13), SIM donde hay relación entre variables (P3, P4), ER que
se retira en los procedimientos (P5–P7, P12), FI en las definiciones (P1, P8, P10), diagrama + práctica
mezclada para elegir (P14). Respaldo: problema antes de la explicación (Kapur, 2014); ejemplo resuelto
que se retira (Renkl y Atkinson, 2003); comparar métodos lado a lado (Rittle-Johnson y Star, 2007);
diagramas de barras para razones (Ng y Lee, 2009); práctica intercalada (Rohrer y Taylor, 2007).
**Jane.** _(pendiente: P9, el precio del pasaje mes a mes)_ · **Gen.** _(pendiente)_

## 8. Decisiones (reversibles, anotadas en la orden)

1. **Regla de tres compuesta (P7) entra**: el sílabo dice «regla de tres» sin limitar, y aparece en
   preguntas tipo Saber Pro. Si Mateo o el profesor dicen que no, se quita P7 y su Hacer sin tocar nada más.
2. **Puntos porcentuales (P10) y porcentaje al revés (P11) entran**: son los porcentajes que un
   estudiante de Finanzas y RRII lee en noticias e informes (desempleo, inflación, IVA).
3. **Interés simple no se repite aquí**: ya está en T6 Q5; P9 lo enlaza como base cuando haga falta.
4. **Variación con potencias** (y = k x², y = k / x²) **no** entra: el sílabo no la nombra.
