# Precálculo · Factorización — plan del tema (piloto)

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-09 12:05 (Bogotá). Estado: **borrador para revisión**.
> Parada del encargo: **nada se publica a estudiantes hasta que Mateo lo apruebe.**
> Estética común: [`temas/sistema-visual.md`](../../sistema-visual.md) (colores por término, mascotas, KaTeX).

## 0. La fuente y lo que falta

- **No hay fuente del profesor en el repo.** Mientras llega, el tema se rastrea a
  una referencia estándar de Precálculo universitario: Stewart, Redlin y Watson,
  *Precálculo: matemáticas para el cálculo*, 7.ª ed., §1.3 (factorizar),
  §1.4 (expresiones racionales) y §1.5 (resolver ecuaciones por factorización).
  Si el profesor usa otra fuente u otro orden, se ajusta este plan una vez y los
  tres lo heredan. **Pregunta abierta a Mateo** (ver §7).
- Estudiantes: universitarios de la FAE. Tono «reducción al absurdo»: la analogía
  es casi tonta de simple, los términos técnicos se quedan.

## 1. La idea que une el tema

**Factorizar es la distributiva al revés: tienes el área de un rectángulo y buscas sus lados.**

Multiplicar: lados → área. Factorizar: área → lados. Todo el tema es esa misma
escena con piezas distintas. El hilo concreto es un **piso de baldosas**
(las fichas de álgebra: cuadrado grande x², tira x, cuadrito 1): el zorro arma
un piso rectangular con las baldosas que le llegan y quiere saber sus medidas.

Fidelidad (regla 10): el modelo de área es **exacto** para términos positivos.
Con signos negativos el área dejaría de tener sentido físico; ahí la escena pasa
a su abstracción honesta, la **tabla de productos** (la misma cuadrícula, sin
baldosas), y se dice en pantalla por qué cambiamos. Nunca se dibuja «área negativa».

Respaldo: progresión concreto → pictórico → abstracto (CRA; Bruner, y su uso con
fichas de álgebra en Fyfe, McNeil y Borjas, 2014, *concreteness fading*).

## 2. Las ideas del tema y la tabla de formato

Leyenda de formato: **ER** ejemplo resuelto paso a paso (Noether) · **SIM**
simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela
(Noether) · **VID** video (Jane) · **H** Hacer (Gen).

| # | Idea (una línea) | Qué confunde (errores reales) | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| F1 | **Qué es factorizar**: escribir una suma como un producto equivalente | Creen que factorizar «cambia» la expresión o «la resuelve»; confunden factorizar con simplificar o con despejar | **SIM** «arma el rectángulo»: mueves baldosas y ves área = lado × lado. Es una relación (área ↔ lados), se entiende manipulando. + **VID** corto de Jane: multiplicar y factorizar como la misma película al derecho y al revés (es un antes→después) | B2, B3 |
| F2 | **Factor común**: sacar el mayor factor que comparten todos los términos | Olvidan el 1: 3x+3 → 3(x) ; sacan un factor que no es el mayor: 6x²+9x → 3(2x²+3x) ; signo al sacar un negativo | **ER** con retirada (procedimiento): el factor común **se desliza** fuera del paréntesis desde cada término. Autoexplicación: «¿por qué queda un 1?» | B3, B4, B7 |
| F3 | **Agrupación**: cuatro términos → dos grupos con factor común → factor común otra vez | Agrupan y se quedan a medio camino: x(a+b)+2(a+b) y paran; error de signo en el segundo grupo | **ER** con retirada: el paréntesis repetido se ilumina en su color y **viaja** al frente | F2, B5 |
| F4 | **Diferencia de cuadrados**: a²−b² = (a+b)(a−b) | (a−b)² = a²−b² ; intentar factorizar a²+b² en los reales | **PyR** primero: «¿se puede partir un cuadrado al que le falta una esquina en un rectángulo?» Luego la prueba geométrica animada (cortar la franja y girarla: es un movimiento en el tiempo → también **VID** de Jane). Ficha con contraejemplo a²+b² | B6, B4 |
| F5 | **Trinomio cuadrado perfecto**: a²+2ab+b² = (a+b)² | **(a+b)² = a²+b²** (el error más famoso); no ver el 2ab | **PyR**: el estudiante predice cuántas baldosas tiene un piso de (x+3)²; revela el cuadrado completo con las dos franjas 3x que «faltaban». Luego **FI** de reconocimiento (ejemplos y contraejemplos) | B6 |
| F6 | **Trinomio x²+bx+c**: dos números que **multiplican** c y **suman** b | Buscan dos números que sumen c; signos cuando c<0; no comprueban | **SIM** «la caja de pares»: deslizas los dos números; la caja muestra su producto y su suma en vivo, y el rectángulo de baldosas se cierra solo cuando aciertas. Es una relación entre variables. Después **ER** con retirada | F1, B5, B6 |
| F7 | **Trinomio ax²+bx+c** (a≠1): método ac + agrupación | Dividen todo entre a y pierden el factor; olvidan multiplicar a·c | **ER** con retirada (es un procedimiento de 4 pasos, ideal para el efecto del ejemplo resuelto) + **VID** corto de Jane opcional (el término bx **se parte en dos** y cada mitad viaja a su grupo) | F3, F6 |
| F8 | **Suma y diferencia de cubos** | Copiar el patrón de cuadrados: a³+b³ = (a+b)³ o (a+b)(a²+b²) | **FI** con la fórmula, un ejemplo y dos contraejemplos; **ER** corto. Cierre de comprobación con números (x=2) | F4, B4 |
| F9 | **Estrategia: factorizar por completo** (qué mirar primero) | Paran en el primer paso: 2x²−8 → 2(x²−4) y no siguen; usan el método que acaban de ver y no el que pide la expresión | **Diagrama** interactivo de decisión (Noether): ¿factor común? → ¿cuántos términos? → ¿patrón? → ¿se puede seguir? Es una clasificación, y se practica **mezclada** (Gen) | F2–F8 |
| F10 | **Para qué sirve (1): ecuaciones por producto cero** | (x−2)(x−3)=6 → x−2=6 o x−3=6 ; dividir entre x y perder x=0 | **PyR**: «si un producto da 0, ¿qué sabes de los factores?» y «¿y si da 6?». Revela con la tabla de productos. Puente con «qué es una igualdad» | B1, F1–F6 |
| F11 | **Para qué sirve (2): simplificar fracciones algebraicas** | **Cancelar términos en vez de factores**: (x+2)/x = 2 ; (x²−9)/(x−3) = x−3 | **PyR** + **ER**: se prueba con x=1 que (x+2)/x ≠ 2. Solo se cancela lo que multiplica a todo. Luego «encuentra el error» de Gen | F2–F6, B2 |

Qué **no** es formato de Noether aquí: la intuición narrativa de F1 y la prueba de
F4 en movimiento son de Jane (algo que pasa en el tiempo). Si Jane prefiere que
F4 sea solo escena manipulable y no video, lo dice aquí y lo tomo yo.

### La lista de errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Dónde sale | Señal para evitarlo |
|---|---|---|---|
| E-a | (a+b)² = a²+b² | F5 | Dibuja el cuadrado: faltan las dos franjas ab |
| E-b | 3x+3 = 3(x) | F2 | Multiplica de vuelta: 3·x = 3x, ¿y el +3? |
| E-c | x²+5x+6 → buscan suma 6 | F6 | Producto = constante, suma = coeficiente de x |
| E-d | x²+9 = (x+3)(x−3) | F4 | Multiplica: da x²−9. La suma de cuadrados no se parte |
| E-e | Factorizar a medias: 2x²−8 = 2(x²−4) | F9 | Pregunta final siempre: ¿algún paréntesis se puede seguir? |
| E-f | (x+2)/x = 2 | F11 | Solo se cancelan factores; prueba con x=1 |
| E-g | (x−2)(x−3)=6 → x=8 o x=9 | F10 | El truco solo funciona con 0 al otro lado |
| E-h | x² = 4x → x = 4 (se pierde x=0) | F10 | No dividas entre algo que puede ser 0: factoriza |
| E-i | −x²+4 = −(x²+4) | F2 | Al sacar un negativo cambian **todos** los signos |
| E-j | x²·x³ = x⁶ | B4 | x²·x³ son 2+3 equis multiplicadas |

## 3. La cadena de bases (hasta «qué es una igualdad»)

Cada nodo tiene su Aprender (Noether), su video si aplica (Jane) y una práctica
corta (Gen). Las etiquetas son para el mapa de bases y el botón «¿Te perdiste?»
de la Célula A (Erwin/Sai); si Erwin ya fijó otro esquema de ids, se renombran
**antes** de publicar (todavía no hay nada publicado).

```
B0 igualdad ─► B1 variable y expresión ─► B2 expresiones equivalentes ─► B3 distributiva ─┐
                       │                                                                   ├─► B6 multiplicar binomios ─► F1 … F11
                       └─► B4 potencias ─────────────────────────────────────────────────── ┤
B5 signos ──────────────────────────────────────────────────────────────────────────────── ┤
B7 factores de un número (MCD) ──────────────────────────────────────────────────────────── ┘
```

| Nodo | Etiqueta | Idea | Qué confunde | Formato |
|---|---|---|---|---|
| B0 | `fu-igualdad` | **Qué es una igualdad**: «=» dice que los dos lados valen lo mismo; no es «da como resultado» | Leer «=» como «y el resultado es» (2+3=5+1=6) | **SIM** balanza: lo que haces a un lado lo haces al otro; si no, se inclina. Mascota: panda con la balanza (fiel) |
| B1 | `fu-variable-expresion` | La letra es **un número** que todavía no sabemos o que puede ser cualquiera; término y coeficiente | Creer que x es «un objeto» (3x = 3 equis-manzanas); 2x = x² | **FI** + mini SIM: cambias x y la expresión se recalcula |
| B2 | `fu-equivalencia` | Dos expresiones son **equivalentes** si dan lo mismo **para todo** x (identidad) — distinto de una ecuación (para algún x) | Comprobar con un solo valor y concluir; confundir identidad con ecuación | **PyR**: prueba con 3 valores; un contraejemplo basta para tumbarla |
| B3 | `fu-distributiva` | a(b+c) = ab+ac, vista como **un rectángulo partido** | (a+b)·c solo multiplica el primer término; 2(x+3) = 2x+3 | **SIM** del rectángulo partido (la misma escena de F1, hacia adelante) |
| B4 | `fu-potencias` | xⁿ es x multiplicado n veces; producto de potencias suma exponentes | x²·x³ = x⁶ ; 2x² = (2x)² | **FI** con ejemplos y contraejemplos + ER corto |
| B5 | `fu-signos` | Menos por menos da más, y por qué (la distributiva lo obliga) | −(x−3) = −x−3 | **ER** corto con el porqué: 0 = −3·(2+(−2)) |
| B6 | `fu-multiplicar-binomios` | (x+a)(x+b) con la tabla de productos; productos notables | (a+b)² = a²+b² (E-a) | **SIM** de baldosas en sentido «multiplicar» (la película al derecho) |
| B7 | `fu-factores-numero` | Factorizar números: 12 = 2·2·3; el mayor factor común | Confundir MCD con mcm | **FI** + mini SIM: rectángulos posibles con 12 baldosas |

Etiquetas del tema: `pc-fac-que-es` (F1), `pc-fac-comun` (F2), `pc-fac-agrupacion` (F3),
`pc-fac-dif-cuadrados` (F4), `pc-fac-tcp` (F5), `pc-fac-trinomio-simple` (F6),
`pc-fac-trinomio-ac` (F7), `pc-fac-cubos` (F8), `pc-fac-estrategia` (F9),
`pc-fac-producto-cero` (F10), `pc-fac-fracciones` (F11).
Ids de pieza: prefijo `pc26-fac-` (temas) y `fu26-` (bases), nunca uno ya usado.

## 4. Las actividades de Gen (propuesta; Gen decide mecánica final)

Tope de la casa: máximo **1 de cada 5** piezas con A-B-C-D. Las demás piden
**escribir** (teclado matemático) o **manipular**. El revisor acepta equivalentes
(2(x+1) y 2x+2 son la misma expresión, pero el revisor de F-ideas exige forma
**factorizada**: producto de factores) y da la retroalimentación del error
detectado (tabla E-a … E-j).

| Idea | Actividad (Hacer) | Mecánica | Dificultad | FP sugerido |
|---|---|---|---|---|
| B0 | Equilibra la balanza | Arrastrar pesas a ambos lados | 1 | 10 |
| B3/B6 | Calcula el área del piso | Escribir el producto expandido | 1 | 10 |
| F1 | ¿Producto o suma? | Clasificar 8 expresiones (deslizar) | 1 | 10 |
| F2 | Saca el factor común | Escribir (teclado) | 2 | 15 |
| F2 | Encuentra el error (E-b, E-i) | Tocar el paso malo y escribir el bueno | 2 | 15 |
| F3 | Agrupa y termina | Escribir con un paso dado | 2 | 15 |
| F4/F5 | ¿Cuál patrón? | A-B-C-D (la única de esta tanda) | 2 | 15 |
| F5 | Encuentra el error (E-a) | Tocar y corregir | 2 | 15 |
| F6 | Los dos números | Escribir los dos números y luego los factores | 2 | 15 |
| F7 | Método ac | Escribir; ejemplo al que le faltan 2 pasos | 3 | 20 |
| F9 | Factoriza por completo (mezclado) | Escribir; tipos mezclados | 3 | 20 |
| F10 | Resuelve con producto cero | Escribir las soluciones; E-g, E-h | 3 | 20 |
| F11 | ¿Se puede cancelar? | Tocar lo cancelable; E-f | 3 | 20 |
| Repaso | Repaso espaciado y mezclado | 6 ítems de F2–F11 al azar | mezcla | 20 |

## 5. El orden (Aprender → práctica corta → siguiente idea)

1. B-nodos solo para quien los necesite (diagnóstico o «¿Te perdiste?»); no se fuerzan.
2. F1 Aprender (SIM + VID) → Hacer «¿Producto o suma?»
3. F2 Aprender (ER) → Hacer «Saca el factor común» → «Encuentra el error»
4. F3 → Hacer · 5. F4 (PyR + VID) → Hacer · 6. F5 (PyR + FI) → Hacer
7. F6 (SIM + ER) → Hacer · 8. F7 (ER) → Hacer · 9. F8 (FI) → (va al mezclado)
10. F9 (diagrama) → Hacer mezclado · 11. F10 (PyR) → Hacer · 12. F11 (PyR + ER) → Hacer
13. Repaso mezclado y espaciado (a los 2 y 7 días).

Los ejemplos resueltos **se retiran** a lo largo del tema: en F2 el primero va
completo, el segundo con un hueco y el tercero con dos; luego el Hacer va solo
(Renkl y Atkinson, *fading*). Cada paso clave pregunta «¿por qué se hizo esto?»
(autoexplicación, Chi et al., 1989).

## 6. Las cuatro preguntas, respondidas por cada uno

**Noether.** Idea: factorizar = área → lados. Lo que confunde: E-a, E-b, E-f y
la confusión de fondo de B0 (leer «=» como «da»). Formato: ER con retirada para
los procedimientos (efecto del ejemplo resuelto, Sweller y Cooper, 1985); SIM
para las relaciones (F1, F6) porque se entienden manipulando; PyR para las
intuiciones equivocadas (F4, F5, F10, F11) porque el error predicho y refutado
se recuerda (hipercorrección). Bases: B0–B7.

**Jane.** (2026-12-09, revisado en una pasada.) Sí a los tres, con formato distinto porque enseñan cosas distintas (skill de Jane, PR #848):
- **F7 es el primero, ya en producción: «ejemplo resuelto animado»** (formato de TÉCNICA). Idea: con a≠1 se multiplica a·c, se parte bx y se factoriza por agrupación. Qué confunde: olvidar a·c y escribir (x+1)(x+6) (contraejemplo de tu ficha). Por qué video: el término 7x **se parte en dos y cada mitad viaja a su grupo**, y en el piso de baldosas los dos grupos son literalmente las dos columnas del rectángulo (x·(2x+1) a la izquierda, 3·(2x+1) a la derecha): eso es movimiento en el tiempo. Usa **el mismo ejemplo de tu EJ1**, 2x²+7x+3 = (2x+1)(x+3), los mismos colores (x² violeta, x cian, constantes ámbar, factor común rosa) y las mismas palabras («partimos 7x en x + 6x», «comprobar»). Pausa que reta: «¿tres y cuatro, o uno y seis?». Cierra con E-F7 (perder el 2) y comprobar multiplicando. Bases: F3, F6, B6. El zorro con gorra se llama **Teo** en el video (si prefieres otro nombre, lo cambio antes de voz final).
- **F1** después: formato de CONCEPTO («Felicidades, has factorizado»): la misma película al derecho (multiplicar) y al revés (factorizar).
- **F4** después: variante «eso es [concepto]» (cortar la franja y girarla); sin mascota si no aporta.
- Nada más por ahora: F5 y F10 se entienden mejor con tu «predice y revela» que con video.

**Gen.** _(pendiente: ¿mecánicas, dificultad y FP de §4? ¿el revisor de forma factorizada?)_

## 7. Preguntas para Mateo (no bloquean: avanzo con la referencia de Stewart)

1. ¿Qué profesor y qué fuente usa el curso de Precálculo? (cambia el orden y la notación, no la idea).
2. ¿El tema incluye F8 (cubos) y F11 (fracciones)? Stewart los pone; si el curso no, se quitan.

## 8. Qué necesita de la Célula A (Erwin/Sai)

- **Motor de fórmulas** (KaTeX) con color por término según `sistema-visual.md` §4.
- **Teclado matemático** y **revisor de equivalencia** (que además detecte «forma factorizada»).
- **Mapa de bases** con los nodos B0–B7 y sus etiquetas; botón «¿Te perdiste?».
Mientras no existan, los Aprender de Noether llevan su propia versión mínima,
aislada y marcada para reemplazarse por la compartida.

## 9. Estado de los Aprender de Noether (2026-12-09)

Construidos los 19, en vista previa sin publicar (`/piloto-precalculo/`, solo en desarrollo):
F1–F11 y B0–B7, con el formato de la tabla §2/§3. Ids y etiquetas en `src/precalculo/catalogo.js`.
Recorridos como estudiante (con un error típico cada uno) a 320 y 375 px: 0 errores de consola,
0 desbordes horizontales. Videos de la recorrida: `/mnt/project-files/precalculo-piloto/`.
Pendiente: aprobación de Mateo, revisión cruzada (Jane, Gen) y reemplazar las versiones mínimas
de fórmula, teclado y revisor por las comunes de la Célula A cuando existan.
