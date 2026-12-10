# Precálculo · T2 Expresiones algebraicas — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-09 21:20 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuente: sílabo FIGO201I (prof. Daniel Arbeláez Alvarado), sesiones 7 («Expresiones algebraicas») y 8
> («Suma y resta de polinomios. Leyes de los exponentes»); mapa en [`../plan-curso.md`](../plan-curso.md).
> Texto guía: Stewart, Redlin y Watson, *Precálculo* 6.ª ed., §1.2 (exponentes y radicales) y §1.3
> (polinomios: definición, grado, suma y resta). Multiplicar polinomios es del tema 3.
> Estética: `temas/sistema-visual.md` (PR #853). **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**Una expresión algebraica es una cuenta con huecos: la letra guarda un número que todavía no sabes.**
Escribirla es armar la receta; evaluarla es poner el número en el hueco; simplificarla es escribir la
misma receta más corta (sale igual para **cualquier** número que pongas).

Hilo concreto: **el presupuesto de una misión** de la oficina de cooperación del tema 1. Costo
= 850·d + 1 200·p + 3 000 (d días, p personas; cifras inventadas y dichas como tales). La misma escena
sirve para evaluar (¿cuánto cuesta una misión de 4 días y 3 personas?) y para sumar (dos misiones →
sumar sus polinomios término a término).

Fidelidad (regla 10): las **fichas de álgebra** del piloto (cuadrado grande x², tira x, cuadrito 1) son
exactas para **agrupar términos semejantes** (solo se juntan piezas de la misma forma). Para restar no se
dibujan «baldosas negativas»: se pasa a columnas alineadas, y se dice por qué.

Prueba de equivalencia (hilo de todo el tema): dos expresiones son la misma si dan lo mismo para todo
número. En cada simplificación, un deslizador de x muestra que la original y la simplificada siguen
iguales; si el estudiante comete el error típico, las dos se separan en pantalla.

## 2. Ideas, qué confunde y formato

Leyenda: **ER** ejemplo resuelto que se retira · **SIM** simulador · **FI** ficha · **PyR** predice y
revela · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| A1 | **Qué es una expresión algebraica**: variable, término, coeficiente, constante | 3x = 3 + x; creer que la letra es «un número fijo escondido» | **FI** con la receta del presupuesto (ejemplos y contraejemplos: «3x + 2 = 11» es una ecuación, no una expresión) | T1 N4 | `precalculo/expresion-algebraica` |
| A2 | **Evaluar**: sustituir la variable **con paréntesis** y seguir la jerarquía | −x² con x = −3 da 9; 2x con x = 5 da 25 | **SIM** con deslizadores de d y p: el número entra al hueco (se mueve, regla 7) y el costo se recalcula | A1, T1 N2, T1 N4 | `precalculo/evaluar-expresion` |
| A3 | **Polinomios**: monomio, binomio, trinomio; grado; ordenar | Grado = número de términos; creer que x⁻¹ + 2 o √x + 1 son polinomios | **FI** de clasificación con contraejemplos | A1 | `precalculo/polinomio` |
| A4 | **Términos semejantes**: misma parte literal con los mismos exponentes; se suman los coeficientes | 3x + 2x² = 5x³; 2x + 3y = 5xy | **PyR** + **SIM** de fichas: solo se apilan piezas de la misma forma; la prueba de equivalencia separa las curvas si se mezclan | A3 | `precalculo/terminos-semejantes` |
| A5 | **Suma y resta de polinomios**: restar es sumar el opuesto de **cada** término | −(x² − 3x + 2) = −x² − 3x + 2 (solo cambia el primero) | **ER que se retira** en columnas alineadas por grado; el signo menos **se mueve** a cada término | A4, T1 N14 | `precalculo/suma-resta-polinomios` |
| A6 | **Producto y cociente de igual base**: se suman o restan exponentes **porque se cuentan factores** | x² · x³ = x⁶; 2³ · 2⁴ = 4⁷; x⁶ ÷ x² = x³ | **SIM** «cuenta los factores»: x² · x³ se despliega en x·x·x·x·x y se vuelve a plegar en x⁵. Regla con su porqué | T1 N3 | `precalculo/leyes-exponentes` |
| A7 | **Potencia de una potencia** y **potencia de un producto o de un cociente** | (x²)³ = x⁵; (2x)³ = 2x³ | **ER** desplegando factores (mismo SIM de A6) | A6 | `precalculo/leyes-exponentes` |
| A8 | **Exponente cero y exponentes negativos** | x⁰ = 0; 2⁻³ = −8 | **PyR** con el patrón: 2³, 2², 2¹, 2⁰, 2⁻¹… cada paso divide entre 2, así 2⁰ = 1 y 2⁻³ = ⅛ | A6 | `precalculo/exponente-cero-negativo` |
| A9 | **La potencia no reparte sobre una suma**: (x + y)² ≠ x² + y² | (x + y)² = x² + y²; √(x² + 9) = x + 3 | **PyR** con el cuadrado de lado x + y (área fiel, todo positivo): faltan los dos rectángulos xy. Puente a productos notables (tema 3) | A7, T1 N3 | `precalculo/potencia-de-suma` |
| A10 | **Simplificar con varias leyes** a la vez y dejar exponentes positivos | Aplicar las leyes en desorden; dejar y⁻² | **ER que se retira** con autoexplicación («¿qué ley se usó aquí?») | A6–A8 | `precalculo/simplificar-exponentes` |
| A11 | **Exponentes fraccionarios y radicales**: a^(1/n) es la raíz n-ésima, por la potencia de una potencia | x^(1/2) = x/2; 8^(2/3) = 16/3 | **FI** con el porqué ((x^(1/2))² = x¹, así que x^(1/2) = √x) | A7, T1 N3 | `precalculo/exponentes-fraccionarios` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-A1 | 3x significa 3 + x | A1 |
| E-A2 | −x² con x = −3 da 9 | A2 |
| E-A3 | 2x + 3y = 5xy | A4 |
| E-A4 | 3x + 2x² = 5x³ | A4 |
| E-A5 | −(x² − 3x + 2) = −x² − 3x + 2 | A5 |
| E-A6 | x² · x³ = x⁶ | A6 |
| E-A7 | 2³ · 2⁴ = 4⁷ | A6 |
| E-A8 | (2x)³ = 2x³ | A7 |
| E-A9 | 2⁻³ = −8; x⁰ = 0 | A8 |
| E-A10 | (x + y)² = x² + y² | A9 |
| E-A11 | x^(1/2) = x/2 | A11 |

## 3. Bases (mapa de bases)

- Del tema 1: `precalculo/operaciones-con-signos`, `precalculo/jerarquia-operaciones`,
  `precalculo/potencias-y-raices`, `precalculo/propiedades-reales` (distributiva), `precalculo/racionales`.
- De Fundamentos: `fundamentos/potencias`, `fundamentos/igualdad`.
- Nodos **nuevos** (los crea Erwin; pedido en #880): los 10 de la columna «Etiqueta» (A6 y A7 comparten
  `precalculo/leyes-exponentes`). `precalculo/terminos-semejantes` y `precalculo/leyes-exponentes` son base
  de todo el tema 3 y de `precalculo/factor-comun`; `precalculo/potencia-de-suma` es base de
  `precalculo/trinomio-cuadrado-perfecto`.
- **Subtemas**: `expresiones` (A1–A3, sesión 7) · `suma-resta-polinomios` (A4–A5, sesión 8) ·
  `leyes-exponentes` (A6–A11, sesión 8).

## 4. Actividades de Gen (propuesta; Gen decide la mecánica final)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| A1–A3 | ¿Coeficiente, variable o constante? / ¿Es polinomio? | Tocar y clasificar | facil | 10 |
| A2 | ¿Cuánto cuesta la misión? | Escribir el número | facil | 10 |
| A4 | Junta los semejantes | Arrastrar términos a su grupo | facil | 10 |
| A5 | Resta los presupuestos | Escribir el polinomio (revisor acepta equivalentes) | medio | 25 |
| A5 | Encuentra el error (E-A5) | Tocar el término malo y corregir | medio | 25 |
| A6–A8 | Encuentra el error (E-A6, E-A8, E-A9) | Tocar y corregir | medio | 25 |
| A8 | ¿Cuánto vale? (2⁻³, 5⁰, 4^(1/2)) | Escribir el número | facil | 10 |
| A9 | ¿Igual o distinto? (x + y)² vs x² + y² | A-B-C-D (la única del tema) | medio | 25 |
| A10 | Simplifica y deja exponentes positivos | Escribir la expresión | dificil | 50 |
| Repaso | Práctica mezclada T1 + T2 (estilo Saber Pro) | Mezcla | medio | 25 |

Tope de A-B-C-D: 1 de 10 (cumple 1 de cada 5). Repaso mezclado con el tema 1 (espaciado).

## 5. Orden en el camino

A1 → A2 → H «¿Cuánto cuesta la misión?» → A3 → H «¿Es polinomio?» → A4 → H «Junta los semejantes» → A5 →
H «Resta» → H «Encuentra el error» → A6 → A7 → A8 → H «¿Cuánto vale?» → H «Encuentra el error» → A9 →
H «¿Igual o distinto?» → A10 → H «Simplifica» → A11 → repaso mezclado T1 + T2.

## 6. Colores de este tema (tokens de `sistema-visual.md`, sin colores nuevos)

| Papel | Clase | Color oscuro | Dónde |
|---|---|---|---|
| Término con x² (mayor grado) | `.t-cuad` | violeta #B9A4FF | A3–A5, A9 (como en factorización) |
| Término con x | `.t-lin` | cian #4FC9E0 | A2–A5, A9 |
| Constante | `.t-cte` | ámbar #F2C14E | A1–A5 |
| Exponente (en las leyes) | `.t-fac` | rosa #F592CF | A6–A11: el exponente es lo que se cuenta y se mueve |
| Base (en las leyes) | `.t-lin` | cian | A6–A11 |

En A6–A11 no aparecen términos con x² como tales, así que el cian de la base no choca. Máximo 4 colores
por pantalla. Mascota: el zorro arma el presupuesto en A1–A2; en las leyes de los exponentes, **sin
mascota** (la escena es el despliegue de factores).

## 7. Las cuatro preguntas

**Noether.** Idea: una expresión es una cuenta con huecos; simplificar es escribir la misma cuenta más
corta, y se comprueba poniendo números. Confunde: juntar lo que no es semejante, el signo menos que no
reparte, sumar exponentes al multiplicar bases distintas, exponentes negativos como números negativos y
(x + y)² = x² + y². Formatos: SIM donde hay relación (evaluar, contar factores), PyR en las intuiciones
falsas (exponente cero y negativo por el patrón; cuadrado de una suma: refutación con área), ER que se
retira en los procedimientos (restar polinomios, simplificar), FI en definiciones y clasificaciones.
Respaldo: efecto del ejemplo resuelto (Sweller y Cooper, 1985) y retirada gradual (Renkl y Atkinson, 2003);
reglas con su porqué (comprensión conceptual antes de la fluidez: Rittle-Johnson, Schneider y Star, 2015);
mismo color en las tres representaciones (señalización, Mayer).
**Jane.** _(pendiente: un video corto de «contar factores» si el movimiento ayuda)_ · **Gen.** _(pendiente)_

## 8. Decisiones (reversibles, anotadas en la orden)

0. **Se reutiliza el piloto #853, no se rehace:** B1 (la letra es un número; término y coeficiente) es la
   base de A1; B2 (expresiones equivalentes, un contraejemplo basta) es la «prueba de equivalencia» de todo
   el tema; B4 (potencias, producto de potencias) es el arranque de A6. Al construir se amplían esos
   componentes; Erwin decide en la integración si quedan como piezas aparte o se funden.

1. **Exponentes fraccionarios (A11) entran** aunque el sílabo solo dice «leyes de los exponentes»: Stewart
   los trata en la misma sección (§1.2) y Cálculo 1 los usa. Es una ficha corta, al final.
2. La multiplicación de polinomios y los productos notables quedan para el tema 3; A9 solo deja la
   advertencia (x + y)² ≠ x² + y² como puente.
3. Contexto: presupuesto de una misión de la oficina de cooperación (cifras inventadas y dichas).
