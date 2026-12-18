# Cálculo 1 · T16 Optimización — plan del tema

> Arquitecta en esta materia: **Jane** (Noether no está disponible; orden de Mateo, 9-dic-2026 22:54).
> Sigue la skill `noether-aprender-interactivos`. Revisan en una pasada: **Gen** (Hacer) y **Noether** cuando vuelva.
> Estado: **borrador**. Parada: nada se publica a estudiantes hasta que Mateo apruebe la materia completa (una sola aprobación al final).
> Fuente: programa FI302I, sesión 47 (11 nov), Stewart Cálculo 7.ª, 4.7 (ejercicios 57-62). No hay libros: se cita el programa (sesión y sección), sin página.
> Mapa de la materia: [`../mapa.md`](../mapa.md). Colores: función cian, entrada violeta, salida ámbar, derivada rosa, error coral.

## 1. La idea que une el tema

**Elegir la mejor cantidad: modelar, derivar, igualar a 0 y comprobar.**

**Contexto de Gobierno y RI:** curva de Laffer como **modelo**: recaudo = tarifa × base que se encoge; dónde está el pico se discute (ilustrativo).

## 2. Las ideas del tema y la tabla de formato

Leyenda: **VID** video (Jane) · **ER** ejemplo resuelto que se retira (Noether) · **SIM** simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela (Noether) · **H** Hacer (Gen).

| # | Idea | Qué confunde | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| O1 | Modelar: escribir la función objetivo | Optimizar la variable equivocada | **ER** con retirada | T3 |
| O2 | El punto óptimo (derivar e igualar a 0) | Olvidar comprobar que es máximo | **VID** («Felicidades», Laffer) + **SIM** (deslizador de tarifa) | O1, T14 |
| O3 | Ingreso, costo y utilidad marginal | Maximizar ingreso cuando se pide utilidad | **ER** | O2, T13 |

## 3. Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Señal para evitarlo |
|---|---|---|
| E-1 | Más tarifa = más recaudo siempre | La base se encoge: mira la derivada |
| E-2 | No comprobar el máximo | Segunda derivada o signo de f' |

## 4. Lo que ya está hecho (videos de Jane)

- **c117 «Felicidades, has creado el punto óptimo»** (concepto, despacho, Ramiro; Laffer como modelo). Fuente: `macro/src/videos/c117/`.

## 5. Hacer de Gen (propuesta)

- Encuentra la tarifa que maximiza el recaudo del modelo (abierta).
- ¿Sube o baja el recaudo si…? (2 opciones).
- Encuentra el error: no comprobar (E-2).

## 6. Orden en el camino

O1 (ER) → práctica → O2 (**c117** + SIM) → práctica → O3 → repaso final mezclado de todo el curso.

## 7. Las cuatro preguntas (regla para los tres)

- **¿Cuál es la idea?** la mejor cantidad.
- **¿Qué confunde?** modelar y comprobar.
- **¿Mejor formato y por qué?** concepto → video; tarifa como variable → simulador.
- **¿Qué bases necesita?** T13, T14.
