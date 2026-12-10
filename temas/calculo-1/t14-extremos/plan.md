# Cálculo 1 · T14 Máximos, mínimos y forma de la gráfica — plan del tema

> Arquitecta en esta materia: **Jane** (Noether no está disponible; orden de Mateo, 9-dic-2026 22:54).
> Sigue la skill `noether-aprender-interactivos`. Revisan en una pasada: **Gen** (Hacer) y **Noether** cuando vuelva.
> Estado: **borrador**. Parada: nada se publica a estudiantes hasta que Mateo apruebe la materia completa (una sola aprobación al final).
> Fuente: programa FI302I, sesiones 40, 44 y 46 (26 oct-9 nov), Stewart Cálculo 7.ª, 4.1, 4.3 y 4.5. No hay libros: se cita el programa (sesión y sección), sin página.
> Mapa de la materia: [`../mapa.md`](../mapa.md). Colores: función cian, entrada violeta, salida ámbar, derivada rosa, error coral.

## 1. La idea que une el tema

**Donde la pendiente es 0 la gráfica puede girar; la segunda derivada dice hacia dónde se curva.**

**Contexto de Gobierno y RI:** índice de tensión entre dos países I(t) = t³ − 6t² + 9t + 10 (ilustrativo).

## 2. Las ideas del tema y la tabla de formato

Leyenda: **VID** video (Jane) · **ER** ejemplo resuelto que se retira (Noether) · **SIM** simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela (Noether) · **H** Hacer (Gen).

| # | Idea | Qué confunde | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| E1 | Puntos críticos | Olvidar donde f' no existe | **VID** (técnica) + **ER** | T11 |
| E2 | Prueba de la primera derivada | Leer el signo de f y no de f' | **SIM** (signo de f' por tramos) | E1, T1 |
| E3 | Concavidad y segunda derivada | f'' < 0 = mínimo | **PyR** + **FI** | E1 |
| E4 | Extremos absolutos en un intervalo cerrado | No evaluar los extremos del intervalo | **ER** con retirada | E1 |
| E5 | Trazado de curvas (resumen) | Mezclar el orden de pasos | **ER** + diagrama de decisión | E1-E4 |

## 3. Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Señal para evitarlo |
|---|---|---|
| E-1 | Todo punto crítico es máximo o mínimo | t³ en 0 no es ninguno |
| E-2 | f'' < 0 → mínimo | Se dobla hacia abajo: techo |
| E-3 | Olvidar los bordes del intervalo | Evalúa también los extremos |

## 4. Lo que ya está hecho (videos de Jane)

- **c115 «Encontrar y clasificar puntos críticos»** (técnica, cancillería, Inés; 83 s, un poco más largo por los pasos). Fuente: `macro/src/videos/c115/`.

## 5. Hacer de Gen (propuesta)

- Encuentra y clasifica (abierta).
- ¿Techo o piso? con f'' (2 opciones).
- Encuentra el error: t³ (E-1).

## 6. Orden en el camino

E1 (**c115** + ER) → práctica → E2 (SIM) → E3 → práctica → E4 → E5 → repaso mezclado.

## 7. Las cuatro preguntas (regla para los tres)

- **¿Cuál es la idea?** pendiente 0 y curvatura.
- **¿Qué confunde?** clasificar con el signo equivocado.
- **¿Mejor formato y por qué?** procedimiento → ER + video; signos → simulador.
- **¿Qué bases necesita?** T11, T1.
