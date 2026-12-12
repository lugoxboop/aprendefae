# Precálculo · T1 Números reales — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-09 21:05 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuente: sílabo FIGO201I del prof. Daniel Arbeláez Alvarado, sesiones 2 a 6 (mapa en
> [`../plan-curso.md`](../plan-curso.md)); texto guía Stewart, Redlin y Watson, *Precálculo* 6.ª ed.,
> §1.1 («Números reales») y §1.2 (exponentes y radicales, solo el significado). Divisibilidad, primos,
> M. C. D. y m. c. m., que Stewart no trae, se rastrean a Gobran, *Álgebra elemental* (también del sílabo).
> Estética: `temas/sistema-visual.md` (PR #853); los colores propios de este tema, en §6.
> **Nada se publica a estudiantes sin el visto bueno de Mateo.**

## 1. La idea que une el tema

**Cada conjunto de números nace porque el anterior no alcanzaba para una cuenta.** Con los naturales
no puedes restar 3 − 5 → enteros. Con los enteros no puedes repartir 3 entre 4 → racionales. Con los
racionales no puedes medir la diagonal de un cuadrado de lado 1 → irracionales. Todos juntos: los reales,
la recta sin huecos.

Hilo concreto: **la cuenta de una oficina de cooperación** (saldo, deudas, repartos, reuniones que
coinciden). Cifras inventadas y dichas como tales. Es del mundo de Finanzas y Relaciones Internacionales
y, como pide el sílabo, del estilo de las preguntas Saber Pro (situación real, datos completos).

Fidelidad (regla 10): el **saldo** es fiel para sumar y restar enteros, **no** para multiplicarlos
(«una deuda por una deuda» no significa nada). Para el signo del producto se usa el **patrón** de la
tabla (3·2, 3·1, 3·0, 3·(−1)…), que sí es una razón matemática, y se dice en pantalla por qué cambiamos de
escena.

## 2. Ideas, qué confunde y formato

Leyenda: **ER** ejemplo resuelto que se retira · **SIM** simulador · **FI** ficha (ejemplos y
contraejemplos) · **PyR** predice y revela · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| N1 | **Números enteros y la recta numérica**: el signo dice el lado; más a la izquierda es menor | −8 > −2 «porque 8 es más grande»; valor absoluto como «quitar el signo» sin sentido de distancia | **SIM** recta con el saldo de la oficina: arrastras el saldo y ves orden y distancia al 0 (relación entre variables) | fundamentos/operaciones | `precalculo/enteros` |
| N2 | **Operaciones con signos**: sumar es moverse; restar es sumar el opuesto; el signo del producto sale del patrón | 5 − (−3) = 2; −3 · −2 = −6; «menos por menos es más» como regla sin porqué | **SIM** de movimientos en la recta (suma y resta) + **PyR** del producto con el patrón de la tabla. Regla con su porqué (regla 1) | N1 | `precalculo/operaciones-con-signos` |
| N3 | **Potenciación y radicación**: potencia = multiplicación repetida; raíz = la operación que la deshace | 2³ = 6; −3² = 9; √(9 + 16) = 3 + 4 | **FI** con ejemplos y contraejemplos + **PyR** de √(9+16): 5, no 7 (intuición falsa) | N2, fundamentos/potencias | `precalculo/potencias-y-raices` |
| N4 | **Jerarquía de las operaciones**: paréntesis → potencias y raíces → multiplicación y división (de izquierda a derecha) → suma y resta (de izquierda a derecha) | 12 ÷ 3 · 2 = 2 («multiplicar antes que dividir»); 8 − 3 + 2 = 3; −3² con (−3)² | **ER que se retira** (procedimiento): la operación que toca se enmarca y **se mueve** a su resultado; uno completo → falta un paso → faltan dos → solo. + **VID** corto de Jane si el movimiento ayuda | N2, N3 | `precalculo/jerarquia-operaciones` |
| N5 | **Divisibilidad y números primos**: a es divisible por b si b cabe exacto; primo = solo dos divisores | 1 es primo; 51 es primo (51 = 3 · 17); «divisible» con «divide a» al revés | **FI** de clasificación (primo / compuesto / ni lo uno ni lo otro: 1) + criterios del 2, 3, 5 y 10 con su porqué | N4 | `precalculo/divisibilidad` |
| N6 | **Descomposición en factores primos**: todo entero mayor que 1 se escribe como producto de primos, de una sola forma | Dejar factores compuestos (60 = 4 · 15); creer que el árbol cambia el resultado | **ER que se retira** con el árbol de factores: dos árboles distintos para 60 terminan en los mismos primos | N5 | `precalculo/factores-primos` |
| N7 | **M. C. D. y m. c. m.**: el máximo común divisor reparte en grupos iguales lo más grandes posible; el mínimo común múltiplo hace coincidir ciclos | No saber cuál usar; tomar los primos comunes con el exponente mayor para el M. C. D. | **SIM** doble: rectángulo 24 × 36 que se enlosa con el cuadrado más grande (M. C. D.) y dos reuniones cada 6 y 8 meses que coinciden (m. c. m.) + **ER** con factores primos. **PyR** «¿cuál uso?» antes de la regla (problema antes de la explicación) | N6 | `precalculo/mcd-mcm` |
| N8 | **Números racionales**: a/b con b ≠ 0 es una división; fracciones equivalentes; simplificar con el M. C. D.; decimal finito o periódico | 1/4 > 1/3 «porque 4 > 3»; 0,333… no es una fracción; dividir entre 0 | **SIM** barra y recta: mueves numerador y denominador y ves el punto en la recta y su decimal | N7 | `precalculo/racionales` |
| N9 | **Suma y resta de fracciones**: solo se suman partes del mismo tamaño → común denominador (el m. c. m.) | a/b + c/d = (a + c)/(b + d) | **PyR** «½ + ⅓ = 2/5?» → la barra muestra que 2/5 < ½ (imposible) + **ER que se retira** | N7, N8 | `precalculo/suma-fracciones` |
| N10 | **Multiplicación y división de fracciones**: multiplicar es «parte de una parte» (área); dividir es «cuántas caben» → por el recíproco | Buscar común denominador para multiplicar; invertir la primera fracción | **SIM** de área (⅔ de ¾ como rectángulo) + **ER** de la división con su porqué | N8 | `precalculo/producto-fracciones` |
| N11 | **Operaciones combinadas con fracciones** (incluye fracción de fracciones) | Aplicar la jerarquía a medias; simplificar sumandos («tachar» en una suma) | **ER que se retira** (procedimiento largo), con autoexplicación en cada paso | N4, N9, N10 | `precalculo/fracciones-combinadas` |
| N12 | **Números irracionales**: decimal infinito **no** periódico; √2 no es una fracción | π = 3,14 o 22/7; √4 es irracional; todo decimal largo es irracional | **FI** (ejemplos y contraejemplos) + **VID** de Jane: la historia de la diagonal del cuadrado (causa → efecto) | N8, N3 | `precalculo/irracionales` |
| N13 | **Los reales y sus conjuntos**: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ; ℚ e I no se cruzan; pertenencia (∈), unión e intersección | Creer que un entero no es racional; ℚ ∩ I ≠ ∅ | **SIM** clasificador: sueltas un número y cae en su anillo del diagrama (diagrama de conjuntos anidados) + **FI** de la notación | N1, N8, N12 | `precalculo/conjuntos-numericos` |
| N14 | **Propiedades de los reales**: conmutativa, asociativa y **distributiva** (la que sostiene factorización) | −(a − b) = −a − b; 2(3 · 4) = 6 · 8 | **FI** con contraejemplos (la resta no es conmutativa) + **PyR** del signo que reparte | N2 | `precalculo/propiedades-reales` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-N1 | −8 > −2 | N1 |
| E-N2 | 5 − (−3) = 2 | N2 |
| E-N3 | −3² = 9 | N3, N4 |
| E-N4 | √(9 + 16) = 7 | N3 |
| E-N5 | 12 ÷ 3 · 2 = 2 | N4 |
| E-N6 | 1 es primo | N5 |
| E-N7 | Usar el m. c. m. donde va el M. C. D. (y al revés) | N7 |
| E-N8 | ½ + ⅓ = 2/5 | N9 |
| E-N9 | (3 + 6)/3 = 1 + 6 («tachar» en una suma) | N11 |
| E-N10 | π = 22/7 | N12 |
| E-N11 | −(a − b) = −a − b | N14 |

## 3. Bases (mapa de bases)

- De **Fundamentos** (ya existen en `src/bases/mapa.js`): `fundamentos/operaciones`, `fundamentos/potencias`,
  `fundamentos/fracciones`, `fundamentos/igualdad`.
- Nodos **nuevos** que pide este tema (los crea Erwin; pedido en el issue #880): los 14 de la columna
  «Etiqueta». `precalculo/propiedades-reales` debe quedar como base de `precalculo/distributiva`
  (factorización), y `precalculo/mcd-mcm` como base de `precalculo/factor-comun` y de fracciones algebraicas.
- **Subtemas** (uno por sesión del sílabo): `enteros-y-jerarquia` (N1–N4) · `divisibilidad` (N5–N7) ·
  `racionales` (N8–N10) · `fracciones-combinadas` (N11) · `irracionales-y-reales` (N12–N14).

## 4. Actividades de Gen (propuesta; Gen decide la mecánica final)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| N1 | Ordena los saldos | Arrastrar a la recta | facil | 10 |
| N2 | El saldo final | Escribir el número | facil | 10 |
| N3–N4 | Encuentra el error (E-N3, E-N5) | Tocar el paso malo y corregir | medio | 25 |
| N4 | Calcula sin calculadora | Escribir el número (revisor acepta equivalentes) | medio | 25 |
| N5–N6 | ¿Primo o compuesto? / Completa el árbol | Clasificar / escribir | facil | 10 |
| N7 | La cumbre y las reuniones (¿M. C. D. o m. c. m.?) | Decidir y escribir el número | medio | 25 |
| N8 | ¿Cuál es mayor? | Arrastrar fracciones a la recta | facil | 10 |
| N9–N10 | Encuentra el error (E-N8) + opera | Tocar y corregir / escribir | medio | 25 |
| N11 | Operación combinada del parcial | Escribir el resultado simplificado | dificil | 50 |
| N12–N13 | ¿En qué conjunto cae? | Clasificar (A-B-C-D, la única del tema) | facil | 10 |
| N14 | Encuentra el error (E-N11) | Tocar y corregir | medio | 25 |
| Repaso | Práctica mezclada N1–N14 (estilo Saber Pro) | Mezcla de las anteriores | medio | 25 |

Tope de A-B-C-D: 1 de 12 piezas (cumple 1 de cada 5).

## 5. Orden en el camino

N1 → N2 → H «El saldo final» → N3 → N4 → H «Encuentra el error» → H «Calcula» → N5 → N6 → H «¿Primo?» →
N7 → H «La cumbre» → N8 → H «¿Cuál es mayor?» → N9 → N10 → H «Opera» → N11 → H «Combinada» → N12 →
N13 → H «¿En qué conjunto?» → N14 → H «Encuentra el error» → repaso mezclado.

Aprender → práctica corta → siguiente idea (nunca todos los Aprender juntos): recuperación espaciada
(Roediger y Karpicke, 2006); el repaso mezclado obliga a decidir el método (Rohrer y Taylor, 2007).

## 6. Colores de este tema (se suman a `sistema-visual.md`; mismos tokens y contrastes ya medidos)

| Papel | Clase | Color oscuro | Dónde |
|---|---|---|---|
| Positivo / a favor | `.t-lin` | cian #4FC9E0 | N1, N2: lado derecho de la recta, abonos |
| Negativo / en contra | `.t-cuad` | violeta #B9A4FF | N1, N2: lado izquierdo, deudas. **Nunca coral** (coral es solo error) |
| Numerador | `.t-lin` | cian | N8–N11 (en pantallas de fracciones no hay signos que choquen) |
| Denominador | `.t-cte` | ámbar #F2C14E | N8–N11: el tamaño de la parte |
| Factor primo / divisor común | `.t-fac` | rosa #F592CF | N5–N7, simplificar en N8: el mismo rosa que «factor común» en factorización, a propósito |
| Base / lado del cuadrado | `.t-lin` | cian | N3: la base de la potencia y el lado (la raíz) |
| Exponente | `.t-cte` | ámbar | N3: cuenta los factores; el menos de −3 sigue en violeta |
| Número irracional | `.t-cuad` | violeta #B9A4FF | N12: √2, π y el sendero d (no hay signos en pantalla que choquen) |
| La operación que toca ahora (jerarquía) | marco `--border` grueso + se mueve | — | N4, N11: posición y movimiento, no color (el azul de acción no colorea términos) |

Máximo 4 colores de término por pantalla. Mascotas: el zorro del piloto lleva la cuenta de la oficina en
N1–N2 y reparte en N7; en N12–N14 (abstractos) **sin mascota**: la recta y el diagrama solos.

## 7. Las cuatro preguntas (cada uno responde antes de producir)

**Noether.** Idea: cada conjunto de números resuelve una cuenta que el anterior no podía. Lo que más
confunde: el signo (−3², restar negativos), la jerarquía de izquierda a derecha, cuándo M. C. D. y cuándo
m. c. m., y sumar fracciones «arriba con arriba». Formatos: SIM donde hay relación (recta, áreas, ciclos),
ER que se retira en los procedimientos (jerarquía, factores primos, fracciones combinadas: efecto del
ejemplo resuelto, Sweller y Cooper, 1985; retirada gradual, Renkl y Atkinson, 2003), PyR en las intuiciones
falsas (½ + ⅓, √(9+16), producto de signos: refutación, Kowalski y Taylor, 2009), FI en las clasificaciones
(primos, irracionales, conjuntos). Bases: Fundamentos (operaciones, potencias, fracciones).
Tres representaciones con el mismo color (concreto → dibujo → símbolo; Fyfe, McNeil y Borjas, 2014).
**Jane.** _(pendiente: N4 corto si ayuda; N12 historia de la diagonal)_ · **Gen.** _(pendiente)_

## 8. Decisiones (reversibles, anotadas en la orden)

0. **Lo que ya existe en el piloto #853 no se rehace, se reutiliza.** Las bases B0–B7 de factorización
   tocan ideas de este tema: B5 (por qué menos por menos da más) es la mitad del PyR de N2; B7 (factores
   de un número, rectángulos con 12 baldosas) es el arranque de N6 y N7; B3 (distributiva como rectángulo
   partido) es la escena de N14. Al construir, se parte de esos componentes y se amplían; Erwin decide en la
   integración si B5, B7 y B3 quedan como piezas propias o se funden con N2, N7 y N14.

1. Divisibilidad, primos, M. C. D. y m. c. m. se rastrean a Gobran (Stewart no los trata); notación del
   profesor «M. C. D.» y «m. c. m.».
2. Leyes de los exponentes **no** entran aquí (son del tema 2, sesión 8): N3 solo da el significado de
   potencia y raíz y evalúa con números.
3. «Conjuntos» se limita a lo que necesitan los reales y, después, los intervalos (tema 8): pertenencia,
   contención, unión e intersección. Sin álgebra de conjuntos aparte.
