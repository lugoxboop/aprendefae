# Cálculo 1 · T10 Derivada — plan del tema

> Arquitecta en esta materia: **Jane** (Noether no está disponible; orden de Mateo, 9-dic-2026 22:54).
> Sigue la skill `noether-aprender-interactivos`. Revisan en una pasada: **Gen** (Hacer) y **Noether** cuando vuelva.
> Estado: **borrador**. Parada: nada se publica a estudiantes hasta que Mateo apruebe la materia completa (una sola aprobación al final).
> Fuente: programa FI302I, sesión 25 (14 sep), Stewart Cálculo 7.ª, 2.7 y 2.8. No hay libros: se cita el programa (sesión y sección), sin página.
> Mapa de la materia: [`../mapa.md`](../mapa.md). Colores: función cian, entrada violeta, salida ámbar, derivada rosa, error coral.

## 1. La idea que une el tema

**La derivada es la pendiente en un instante: la secante que se encoge hasta volverse tangente.**

**Contexto de Gobierno y RI:** aprobación de un gobierno: no cuánto bajó en el mes, sino qué tan rápido baja hoy (modelo ilustrativo).

## 2. Las ideas del tema y la tabla de formato

Leyenda: **VID** video (Jane) · **ER** ejemplo resuelto que se retira (Noether) · **SIM** simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela (Noether) · **H** Hacer (Gen).

| # | Idea | Qué confunde | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| DV1 | Tasa de cambio promedio (secante) | Confundir promedio con instantánea | **SIM**: arrastras el segundo punto | T2 |
| DV2 | Derivada como límite de secantes | Calcular f(a+h) − f(a) mal | **VID** («Felicidades») + **ER** | DV1, T8 |
| DV3 | Derivada como función f'(x) | Creer que la derivada es un número fijo | **SIM** (la pendiente se dibuja como otra curva) | DV2 |
| DV4 | Leer el signo y las unidades | Decir el número sin unidades | **FI** + **PyR** | DV2 |

## 3. Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Señal para evitarlo |
|---|---|---|
| E-1 | f(a + h) = f(a) + h | Reemplaza x por a + h en toda la fórmula |
| E-2 | Derivada sin unidades | Unidades de salida por unidad de entrada |

## 4. Lo que ya está hecho (videos de Jane)

- **c111 «Felicidades, has creado la derivada»** (concepto, despacho, Ramiro). Fuente: `macro/src/videos/c111/`.

## 5. Hacer de Gen (propuesta)

- Di en palabras qué significa A'(30) = −0,5 (abierta guiada).
- ¿Sube o baja hoy? (signo de la derivada).
- Encuentra el error: f(a + h) (E-1).

## 6. Orden en el camino

DV1 (SIM) → práctica → DV2 (**c111** + ER) → práctica → DV3 → DV4 → repaso.

## 7. Las cuatro preguntas (regla para los tres)

- **¿Cuál es la idea?** pendiente en un instante.
- **¿Qué confunde?** promedio vs instante; unidades.
- **¿Mejor formato y por qué?** concepto → video; secante que se mueve → simulador.
- **¿Qué bases necesita?** T2, T8.
