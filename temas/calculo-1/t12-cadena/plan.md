# Cálculo 1 · T12 Regla de la cadena, derivación implícita y logarítmica — plan del tema

> Arquitecta en esta materia: **Jane** (Noether no está disponible; orden de Mateo, 9-dic-2026 22:54).
> Sigue la skill `noether-aprender-interactivos`. Revisan en una pasada: **Gen** (Hacer) y **Noether** cuando vuelva.
> Estado: **borrador**. Parada: nada se publica a estudiantes hasta que Mateo apruebe la materia completa (una sola aprobación al final).
> Fuente: programa FI302I, sesiones 32-33 y 36-37 (30 sep-19 oct), Stewart Cálculo 7.ª, 3.4, 3.5 y 3.6. No hay libros: se cita el programa (sesión y sección), sin página.
> Mapa de la materia: [`../mapa.md`](../mapa.md). Colores: función cian, entrada violeta, salida ámbar, derivada rosa, error coral.

## 1. La idea que une el tema

**Cuando una cosa depende de otra que depende de otra, las tasas se multiplican.**

**Contexto de Gobierno y RI:** el dólar sube 40 pesos por semana y cada peso suma 3 millones de recaudo por aranceles (ilustrativo).

## 2. Las ideas del tema y la tabla de formato

Leyenda: **VID** video (Jane) · **ER** ejemplo resuelto que se retira (Noether) · **SIM** simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela (Noether) · **H** Hacer (Gen).

| # | Idea | Qué confunde | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| C1 | Regla de la cadena | Olvidar multiplicar por la de adentro | **VID** («Felicidades», engranajes) + **ER** | T11 |
| C2 | Derivación implícita | Olvidar dy/dx al derivar y | **ER** con retirada | C1 |
| C3 | Derivada del logaritmo y derivación logarítmica | (ln x)' = 1/x sin cadena en ln(g) | **FI** + **ER** | C1, T6 |

## 3. Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Señal para evitarlo |
|---|---|---|
| E-1 | (f(g(x)))' = f'(g'(x)) | La de afuera evaluada en la de adentro, por la de adentro |
| E-2 | d/dx (y²) = 2y | y depende de x: 2y·y' |

## 4. Lo que ya está hecho (videos de Jane)

- **c113 «Felicidades, has creado la regla de la cadena»** (concepto, despacho, Sofía). Fuente: `macro/src/videos/c113/`.

## 5. Hacer de Gen (propuesta)

- Arma la cadena y multiplica (abierta).
- Deriva implícitamente (abierta).
- Encuentra el error: falta la de adentro (E-1).

## 6. Orden en el camino

C1 (**c113** + ER) → práctica → C2 (ER) → práctica → C3 → repaso mezclado con T11.

## 7. Las cuatro preguntas (regla para los tres)

- **¿Cuál es la idea?** las tasas en cadena se multiplican.
- **¿Qué confunde?** olvidar la derivada de adentro.
- **¿Mejor formato y por qué?** concepto → video; implícita y logarítmica → ER.
- **¿Qué bases necesita?** T11, T6.
