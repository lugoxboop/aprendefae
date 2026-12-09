# Cálculo 1 · T7 Interés compuesto — plan del tema

> Arquitecta en esta materia: **Jane** (Noether no está disponible; orden de Mateo, 9-dic-2026 22:54).
> Sigue la skill `noether-aprender-interactivos`. Revisan en una pasada: **Gen** (Hacer) y **Noether** cuando vuelva.
> Estado: **borrador**. Parada: nada se publica a estudiantes hasta que Mateo apruebe la materia completa (una sola aprobación al final).
> Fuente: programa FI302I, sesión 20 (2 sep), Stewart Precálculo 6.ª, 4.5 (ejercicios 75-80). No hay libros: se cita el programa (sesión y sección), sin página.
> Mapa de la materia: [`../mapa.md`](../mapa.md). Colores: función cian, entrada violeta, salida ámbar, derivada rosa, error coral.

## 1. La idea que une el tema

**El interés que gana interés.** Pagar más seguido da un poco más, pero hay un tope: el número e.

**Contexto de Gobierno y RI:** fondo del Estado de 1000 millones al 12 % anual; créditos y bonos (TES) de forma ilustrativa.

## 2. Las ideas del tema y la tabla de formato

Leyenda: **VID** video (Jane) · **ER** ejemplo resuelto que se retira (Noether) · **SIM** simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela (Noether) · **H** Hacer (Gen).

| # | Idea | Qué confunde | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| I1 | Interés compuesto A = P(1 + r/n)^{nt} | Usar r en vez de r/n; usar t en vez de nt | **VID** («Felicidades») + **SIM** con deslizador de n | T6 |
| I2 | Capitalización continua A = Pe^{rt} | Creer que con n → ∞ crece sin límite | **PyR** (¿sin límite o con tope?) | I1, T8 |
| I3 | Comparar tasas efectivas | Comparar tasas nominales con distinta capitalización | **ER** | I1 |

## 3. Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Señal para evitarlo |
|---|---|---|
| E-1 | (1 + 0,12)^{12} | Si pagan cada mes, la tasa del mes es 0,12/12 |
| E-2 | Con más pagos crece sin fin | Se acerca a P·e^{r} |

## 4. Lo que ya está hecho (videos de Jane)

- **c108 «Felicidades, has creado el interés compuesto»** (concepto, despacho, Ramiro). Fuente: `macro/src/videos/c108/`.

## 5. Hacer de Gen (propuesta)

- Compara pago anual, mensual y diario (abierta).
- ¿Qué crédito cobra más? (2 opciones).
- Encuentra el error: tasa sin dividir (E-1).

## 6. Orden en el camino

I1 (**c108** + SIM) → práctica → I2 (PyR) → I3 (ER) → repaso.

## 7. Las cuatro preguntas (regla para los tres)

- **¿Cuál es la idea?** interés sobre interés y su tope.
- **¿Qué confunde?** r/n y nt.
- **¿Mejor formato y por qué?** concepto → video; n como variable → simulador.
- **¿Qué bases necesita?** T6.
