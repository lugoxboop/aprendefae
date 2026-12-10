# Precálculo · T11 Geometría: áreas y volúmenes — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-10 09:15 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuente: sílabo FIGO201I (prof. Daniel Arbeláez Alvarado), sesión 42: «círculos, paralelogramos,
> esferas, paralelepípedos rectos, cilindros»; mapa en [`../plan-curso.md`](../plan-curso.md).
> Texto guía: Stewart, Redlin y Watson, *Precálculo* (repaso de fórmulas geométricas en las guardas y
> el apéndice). Estética: `temas/sistema-visual.md` (PR #853). **Nada se publica a estudiantes sin
> Mateo.**

## 1. La idea que une el tema

**Área es cuántos cuadritos de 1 × 1 caben; volumen, cuántos cubitos de 1 × 1 × 1.** Toda fórmula
del tema sale de esa idea: el paralelogramo es un rectángulo con un pedazo cambiado de lado, el
círculo es un paralelogramo hecho de tajadas, y el paralelepípedo y el cilindro son «la base apilada
tantas veces como la altura». La esfera es la única cuya fórmula se acepta y se usa, con su porqué
contado sin cálculo (Arquímedes y el cilindro).

Hilo concreto: **la oficina de la delegación** prepara la cumbre: la alfombra de la mesa redonda,
el salón con forma de paralelogramo, las cajas de las memorias (paralelepípedos), los termos de café
(cilindros) y los globos terráqueos de regalo (esferas). Cifras inventadas y dichas como tales. Las
unidades (m², m³, litros) se enlazan con T7 P12–P13.

Fidelidad (regla 10): recortar el triángulo del paralelogramo y pegarlo al otro lado es exacto. Las
tajadas del círculo que se reordenan en un «casi paralelogramo» son exactas en el límite y así se
dice («cuantas más tajadas, más se parece»). Apilar bases es exacto para prismas y cilindros rectos.

## 2. Ideas, qué confunde y formato

Leyenda: **ER** ejemplo resuelto que se retira · **SIM** simulador · **FI** ficha · **PyR** predice y
revela · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| G1 | **Área y perímetro**: área cuenta cuadritos, perímetro mide el borde; unidades m² y m | Sumar lados para el área; creer que a más perímetro, más área | **PyR** (problema antes): dos rectángulos de 20 m de perímetro, ¿cuál cubre más? + **SIM**: estiras el rectángulo con perímetro fijo y el área cambia | T1 N4, T7 P13 | `precalculo/area-perimetro` |
| G2 | **Paralelogramo**: A = b · h, con h la altura perpendicular, no el lado inclinado | Multiplicar los dos lados | **SIM**: el triángulo de un extremo **se recorta y se desliza** al otro (regla 7); queda un rectángulo b × h. Problema antes: «¿base por lado?» | G1 | `precalculo/paralelogramo` |
| G3 | **Círculo**: longitud C = 2πr, área A = πr²; el porqué del área | Usar el diámetro como radio; confundir 2πr con πr²; unidades | **VID** de Jane (movimiento: el círculo se corta en tajadas y se reordena en un casi paralelogramo de base πr y altura r) + **FI** con las dos fórmulas, ejemplos y contraejemplos | G2, T1 N12 (π) | `precalculo/circulo` |
| G4 | **Volumen de prismas**: V = (área de la base) · altura; paralelepípedo recto V = l · a · h | Sumar dimensiones; confundir volumen con área de superficie | **SIM**: la base se apila capa por capa hasta la altura; el contador de cubitos sube | G1, T7 P13 | `precalculo/paralelepipedo` |
| G5 | **Cilindro**: V = πr²h; área lateral 2πrh (el rectángulo que se desenrolla) | Usar 2πr en el volumen; olvidar las dos tapas en el área total | **SIM**: los círculos se apilan (volumen) y la etiqueta del termo se desenrolla en un rectángulo 2πr × h (área lateral) | G3, G4 | `precalculo/cilindro` |
| G6 | **Esfera**: V = (4/3)πr³, A = 4πr² | Elevar al cuadrado en el volumen; usar el diámetro | **FI** con su porqué contado (Arquímedes: la esfera ocupa 2/3 del cilindro que la contiene) + **PyR** «si el radio se duplica, ¿el volumen se duplica?» → se multiplica por 8 | G5, T1 N3 | `precalculo/esfera` |
| G7 | **Escala**: duplicar las longitudes multiplica el área por 4 y el volumen por 8 | Creer que todo se duplica | **PyR** + **SIM** con un cubo de lado k: la cara crece k², el volumen k³ | G4, G6, T7 P13 | `precalculo/escala-area-volumen` |
| G8 | **Problemas con unidades**: litros, m³, cm³ (1 L = 1 000 cm³) | No convertir; mezclar cm y m | **ER que se retira** con factores unitarios (T7 P12) en el contexto (¿cuántos litros caben en el termo?), respuesta en palabras | G5, T7 P12–P13 | `precalculo/problemas-geometria` |
| G9 | **Elegir la fórmula**: ¿área, perímetro o volumen?, ¿qué figura? | Aplicar la fórmula de la figura equivocada o la magnitud equivocada | **Diagrama** de decisión (la pregunta dice la unidad: m, m² o m³) + práctica **mezclada** (Rohrer y Taylor, 2007) | G1–G8 | `precalculo/elegir-geometria` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-G1 | Área de un paralelogramo de lados 6 y 4 (altura 3) = 24 | G2 |
| E-G2 | Círculo de diámetro 10: A = π · 10² | G3 |
| E-G3 | Longitud de la circunferencia = πr² | G3 |
| E-G4 | Volumen del cilindro = 2πr · h | G5 |
| E-G5 | Área total del cilindro sin las dos tapas | G5 |
| E-G6 | Radio doble → volumen de la esfera doble | G6, G7 |
| E-G7 | 2 m³ = 200 L | G8 |

## 3. Bases (mapa de bases)

- Del tema 1: jerarquía de operaciones (N4), potencias (N3), π como irracional (N12).
- Del tema 7: conversión con factores unitarios (P12), unidades de área y volumen (P13).
- Del tema 6: despejar de una fórmula (Q5), para «¿qué radio necesita el termo para 1 L?».
- Nodos **nuevos** (los crea Erwin; pedido en #880): los 9 de «Etiqueta».
- **Subtemas**: una sola sesión (42): `areas` (G1–G3) · `volumenes` (G4–G8); G9 cierra el tema.

## 4. Actividades de Gen (propuesta; Gen decide la mecánica final)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| G1 | ¿Área o perímetro? | Clasificar situaciones (alfombra, cinta, pintura) | facil | 10 |
| G2–G3 | Calcula el área | Escribir el número con unidades | medio | 25 |
| G2–G3 | Encuentra el error (E-G1, E-G2, E-G3) | Tocar y corregir | medio | 25 |
| G4–G5 | ¿Cuántas cajas caben? | Escribir el número entero | medio | 25 |
| G5–G6 | ¿Qué fórmula es? | A-B-C-D (la única del tema) | facil | 10 |
| G7 | Si se duplica el radio… | Escribir el factor | medio | 25 |
| G8 | ¿Cuántos litros caben en el termo? | Escribir con conversión | dificil | 50 |
| G9 | Problema tipo Saber Pro (mezclado) | Decidir y escribir | dificil | 50 |
| Repaso | Práctica mezclada T7, T9–T11 | Mezcla | medio | 25 |

Tope de A-B-C-D: 1 de 9.

## 5. Orden en el camino

G1 → H «¿Área o perímetro?» → G2 → G3 (+ VID) → H «Calcula el área» → H «Encuentra el error» →
G4 → G5 → H «¿Cuántas cajas?» → G6 → H «¿Qué fórmula?» → G7 → H «Si se duplica» → G8 →
H «¿Cuántos litros?» → G9 → H «Saber Pro» → repaso.

## 6. Colores de este tema (tokens de `sistema-visual.md`)

| Papel | Clase | Color oscuro | Dónde |
|---|---|---|---|
| Longitudes (lados, radio, la base b) | `.t-lin` | cian #4FC9E0 | todo el tema |
| Áreas (la base pintada, r²) | `.t-cuad` | violeta #B9A4FF | todo el tema |
| La altura h | `.t-fac` | rosa #F592CF | G2, G4–G5 |
| Las constantes (π, 4/3) y los resultados | `.t-cte` | ámbar #F2C14E | todo el tema |

Coherente con el piloto (lineal cian, cuadrado violeta). Máximo 4 colores; coral solo para error.
Mascota: el zorro de la delegación en los problemas (G1, G8, G9); en las figuras, sin mascota.

## 7. Las cuatro preguntas

**Noether.** Idea: área y volumen cuentan cuadritos y cubitos; cada fórmula sale de recortar,
reordenar o apilar. Confunde: área con perímetro, lado inclinado con altura, diámetro con radio,
2πr con πr², que el volumen crece como las longitudes y las unidades. Formatos: PyR donde la
intuición falla (G1, G6, G7); SIM donde la figura se transforma (G2, G4, G5); VID para el círculo
(hay movimiento); FI para la esfera; ER que se retira con unidades (G8); diagrama + práctica
mezclada (G9). Respaldo: problema antes de la explicación (Kapur, 2014); representaciones
enlazadas (Ainsworth, 2006); ejemplo resuelto que se retira (Renkl y Atkinson, 2003); práctica
intercalada (Rohrer y Taylor, 2007). Confusión área-perímetro documentada en Chappell y Thompson
(1999).
**Jane.** _(pendiente: G3, el círculo en tajadas, 20–30 s)_ · **Gen.** _(pendiente)_

## 8. Decisiones (reversibles, anotadas en la orden)

1. **Solo las figuras que nombra el sílabo** (círculo, paralelogramo y sus casos rectángulo y
   cuadrado, esfera, paralelepípedo recto, cilindro). Triángulo y trapecio entran solo como paso
   (el triángulo recortado de G2); conos y pirámides no entran.
2. **Área de superficie**: entra para el cilindro (lateral y total) y la esfera; la del
   paralelepípedo se ve como «suma de seis rectángulos» dentro de G4, sin ficha propia.
3. **La fórmula de la esfera no se deduce** (necesita cálculo); se da con el porqué de Arquímedes.
