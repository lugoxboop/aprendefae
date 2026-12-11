# Precálculo · T12 Trigonometría y algunas identidades — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-10 09:15 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuente: sílabo FIGO201I (prof. Daniel Arbeláez Alvarado), sesiones 45–46: «trigonometría» y
> «algunas identidades»; mapa en [`../plan-curso.md`](../plan-curso.md). Texto guía: Stewart, Redlin
> y Watson, *Precálculo* (trigonometría del triángulo rectángulo y medida de ángulos, cap. 6 de la
> 7.ª ed.; identidades, cap. 7). Estética: `temas/sistema-visual.md` (PR #853).
> **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**En triángulos rectángulos con el mismo ángulo, las razones entre los lados son siempre las
mismas.** Esa es toda la trigonometría del curso: seno, coseno y tangente son nombres para esas
razones (T7: una razón no cambia al agrandar), y sirven para hallar un lado o un ángulo que no se
puede medir. Las identidades salen del teorema de Pitágoras dividido entre la hipotenusa.

Hilo concreto: **la delegación** en la cumbre: la rampa de acceso (¿cumple la inclinación
máxima?), la altura del asta de las banderas medida con su sombra, la distancia de una ciudad a otra
por un rodeo. Cifras inventadas y dichas como tales.

Fidelidad (regla 10): los triángulos semejantes que se agrandan con la razón fija son exactos. La
circunferencia unitaria se usa solo para ángulos de 0° a 360° y como dibujo de sen²θ + cos²θ = 1
(Pitágoras), lo que es exacto.

## 2. Ideas, qué confunde y formato

Leyenda: **ER** ejemplo resuelto que se retira · **SIM** simulador · **FI** ficha · **PyR** predice y
revela · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| R1 | **Ángulos en grados y radianes**: 180° = π rad; convertir | Creer que el radián es «otro grado»; multiplicar por el factor al revés | **SIM**: el radio se dobla sobre la circunferencia (1 radián = el arco del largo del radio) + **ER** de conversión con factor unitario (T7 P12) | T1 N12 (π), T7 P12, T11 G3 | `precalculo/grados-radianes` |
| R2 | **Teorema de Pitágoras**: a² + b² = c², c la hipotenusa | Sumar los catetos sin elevar; tomar como c un cateto | **PyR** (problema antes): «¿3 + 4 = 5?» + **SIM** de los cuadrados sobre los lados que se reacomodan (prueba visual exacta) | T1 N3, T11 G1 | `precalculo/pitagoras` |
| R3 | **Razones trigonométricas**: sen θ = opuesto/hipotenusa, cos θ = adyacente/hipotenusa, tan θ = opuesto/adyacente | Cambiar opuesto y adyacente al cambiar de ángulo; creer que la razón depende del tamaño del triángulo | **SIM** (relación entre variables): agrandas el triángulo con el ángulo fijo: los lados cambian, las razones no; cambias el ángulo: las razones cambian. **FI** con los tres nombres | R2, T7 P1–P2 | `precalculo/razones-trigonometricas` |
| R4 | **Ángulos notables**: 30°, 45°, 60° salen de medio cuadrado y medio triángulo equilátero | Memorizar la tabla sin saber de dónde sale | **ER** que corta el cuadrado por la diagonal y el equilátero por la altura, con Pitágoras | R2, R3 | `precalculo/angulos-notables` |
| R5 | **Resolver triángulos rectángulos**: hallar un lado con una razón; hallar un ángulo con la inversa (sen⁻¹) | Elegir la razón que no tiene los datos; la calculadora en radianes | **ER que se retira**: marcar qué se tiene y qué se busca → elegir la razón → despejar (T6 Q5) | R3, T6 Q5 | `precalculo/resolver-triangulo` |
| R6 | **Aplicaciones**: ángulo de elevación y depresión, inclinación de una rampa | Poner el ángulo en el vértice equivocado; no dibujar | **VID** de Jane (historia: medir el asta con su sombra) + **ER** en el contexto, respuesta en palabras | R5 | `precalculo/aplicaciones-trigonometria` |
| R7 | **Circunferencia unitaria**: sen θ y cos θ como coordenadas del punto; signos por cuadrante | Creer que el seno no puede ser negativo; confundir cuál es x y cuál y | **SIM**: arrastras el punto por la circunferencia; las coordenadas (cos θ, sen θ) cambian en vivo con su color | R3, T9 L4 | `precalculo/circunferencia-unitaria` |
| R8 | **Identidad pitagórica** sen²θ + cos²θ = 1 y las que salen de ella; tan θ = sen θ / cos θ | Escribir sen θ² por sen²θ; creer que sen θ + cos θ = 1 | **ER** con su porqué: Pitágoras en la circunferencia unitaria (R2 + R7) + **PyR** «¿sen 30° + cos 30° = 1?» (no: 1,37) | R2, R7 | `precalculo/identidad-pitagorica` |
| R9 | **Comprobar una identidad sencilla**: transformar un lado hasta llegar al otro | Operar los dos lados a la vez como en una ecuación; «comprobar» con un solo ángulo | **ER que se retira** con autoexplicación en cada paso («¿qué identidad usé?»); **FI** con la lista corta de identidades del curso | R8, T5 (fracciones algebraicas) | `precalculo/comprobar-identidad` |
| R10 | **Elegir el camino**: Pitágoras, razón o inversa | Usar una razón cuando faltan dos datos y bastaba Pitágoras | **Diagrama** de decisión + práctica **mezclada** (Rohrer y Taylor, 2007) | R1–R9 | `precalculo/elegir-trigonometria` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-R1 | 90° = 90π rad | R1 |
| E-R2 | Catetos 3 y 4 → hipotenusa 7 | R2 |
| E-R3 | sen θ = adyacente/hipotenusa | R3 |
| E-R4 | «El triángulo grande tiene un seno mayor» | R3 |
| E-R5 | sen 30° = −0,988 (calculadora en radianes) | R5 |
| E-R6 | sen θ + cos θ = 1 | R8 |
| E-R7 | Comprobar la identidad con θ = 45° y darla por demostrada | R9 |

## 3. Bases (mapa de bases)

- Del tema 1: potencias y raíces (N3), irracionales (N12, π y √2).
- Del tema 5: fracciones algebraicas (para R9).
- Del tema 6: despejar de una fórmula (Q5).
- Del tema 7: razón y proporción (P1–P2), conversión con factores unitarios (P12).
- Del tema 9: gráfica y función (para R7).
- Del tema 11: área (G1), círculo y π (G3).
- Nodos **nuevos** (los crea Erwin; pedido en #880): los 10 de «Etiqueta».
- **Subtemas**: `trigonometria` (R1–R7, sesión 45) · `identidades` (R8–R9, sesión 46); R10 cierra
  el tema y la materia.

## 4. Actividades de Gen (propuesta; Gen decide la mecánica final)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| R1 | Grados ↔ radianes | Escribir la conversión | facil | 10 |
| R2 | ¿Cuánto mide la hipotenusa? | Escribir el número | facil | 10 |
| R3 | Opuesto, adyacente, hipotenusa | Tocar cada lado según el ángulo marcado | facil | 10 |
| R3–R4 | ¿Qué razón es? | A-B-C-D (la única del tema) | facil | 10 |
| R5 | Resuelve el triángulo | Escribir el lado o el ángulo | medio | 25 |
| R3–R5 | Encuentra el error (E-R3, E-R4, E-R5) | Tocar y corregir | medio | 25 |
| R6 | ¿Cumple la rampa? | Plantear, calcular el ángulo y responder | dificil | 50 |
| R7 | ¿En qué cuadrante es negativo? | Arrastrar el punto y marcar signos | medio | 25 |
| R8–R9 | Encuentra el error (E-R6, E-R7) | Tocar y corregir | dificil | 50 |
| R9 | Completa la identidad | Escribir el paso que falta | dificil | 50 |
| R10 | Problema tipo Saber Pro (mezclado) | Decidir y escribir | dificil | 50 |
| Repaso | Práctica mezclada de toda la materia | Mezcla | medio | 25 |

Tope de A-B-C-D: 1 de 12.

## 5. Orden en el camino

R1 → H «Grados ↔ radianes» → R2 → H «¿Hipotenusa?» → R3 → H «Opuesto, adyacente» → R4 →
H «¿Qué razón?» → R5 → H «Resuelve» → H «Encuentra el error» → R6 (+ VID) → H «¿Cumple la rampa?» →
R7 → H «¿Qué cuadrante?» → R8 → R9 → H «Encuentra el error» → H «Completa» → R10 → H «Saber Pro» →
repaso de la materia.

## 6. Colores de este tema (tokens de `sistema-visual.md`)

| Papel | Clase | Color oscuro | Dónde |
|---|---|---|---|
| Cateto opuesto (y sen θ) | `.t-cuad` | violeta #B9A4FF | todo el tema |
| Cateto adyacente (y cos θ) | `.t-lin` | cian #4FC9E0 | todo el tema |
| Hipotenusa (y el radio 1) | `.t-cte` | ámbar #F2C14E | todo el tema |
| El ángulo θ | `.t-fac` | rosa #F592CF | todo el tema |

El opuesto y el adyacente cambian de color cuando se cambia de ángulo: así se ve que dependen del
ángulo elegido (E-R3). Máximo 4 colores; coral solo para error. Mascota: el zorro en los problemas
(R6, R10); en los triángulos y la circunferencia, sin mascota.

## 7. Las cuatro preguntas

**Noether.** Idea: en triángulos rectángulos con el mismo ángulo las razones entre lados no
cambian; seno, coseno y tangente las nombran, y Pitágoras da la identidad sen²θ + cos²θ = 1.
Confunde: opuesto contra adyacente, creer que la razón depende del tamaño, la calculadora en
radianes, sen θ + cos θ = 1 y comprobar una identidad con un solo ángulo. Formatos: SIM donde hay
relación entre variables (R1, R3, R7); PyR donde la intuición falla (R2, R8); ER que se retira en
los procedimientos (R5, R9); VID para la historia del asta (R6); FI para las definiciones; diagrama
+ práctica mezclada (R10). Respaldo: problema antes de la explicación (Kapur, 2014); ejemplo resuelto
que se retira (Renkl y Atkinson, 2003); representaciones enlazadas (Ainsworth, 2006); práctica
intercalada (Rohrer y Taylor, 2007). Dificultades con las razones trigonométricas documentadas en
Weber (2005).
**Jane.** _(pendiente: R6, el asta y su sombra, 20–30 s)_ · **Gen.** 12 Hacer en `gen-hacer.md`. Mecánicas: escribir con unidad tocada (R1, R2, R5), tocar lados y vértices en el triángulo exacto (R3, R6), arrastrar el punto de la noria (R7), libretas del pasante (E-R3 a E-R7), fichas para las identidades (R9, sin teclado aún: #849) y práctica mezclada (R10, repaso). Solo h04 es A-B-C-D. Respaldo en la cabecera de cada pieza.

## 8. Decisiones (reversibles, anotadas en la orden)

1. **Trigonometría del triángulo rectángulo + circunferencia unitaria**; gráficas de seno y
   coseno, ley de senos y ley de cosenos **no entran** (el sílabo dice «trigonometría» en una
   sesión; si el profesor las pide, entran como R11–R12 sin tocar nada más).
2. **«Algunas identidades»** = la pitagórica, tan = sen/cos y las recíprocas (sec, csc, cot) en la
   ficha de R9; suma de ángulos y ángulo doble no entran.
3. **Radianes entran** (Stewart los usa desde el principio y la calculadora los trae); se insiste
   en el modo de la calculadora (E-R5).
