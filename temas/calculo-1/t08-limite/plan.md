# Cálculo 1 · T8 Límite — plan del tema

> Arquitecta en esta materia: **Jane** (Noether no está disponible; orden de Mateo, 9-dic-2026 22:54).
> Sigue la skill `noether-aprender-interactivos`. Revisan en una pasada: **Gen** (Hacer) y **Noether** cuando vuelva.
> Estado: **borrador**. Parada: nada se publica a estudiantes hasta que Mateo apruebe la materia completa (una sola aprobación al final).
> Fuente: programa FI302I, sesiones 21-22 (4-7 sep), Stewart Cálculo 7.ª, 2.2 y 2.3. No hay libros: se cita el programa (sesión y sección), sin página.
> Mapa de la materia: [`../mapa.md`](../mapa.md). Colores: función cian, entrada violeta, salida ámbar, derivada rosa, error coral.

## 1. La idea que une el tema

**El límite mira a dónde se acerca la salida, no lo que pasa en el punto.**

**Contexto de Gobierno y RI:** una hoja de cálculo que dice #¡DIV/0! en x = 3 aunque la respuesta existe.

## 2. Las ideas del tema y la tabla de formato

Leyenda: **VID** video (Jane) · **ER** ejemplo resuelto que se retira (Noether) · **SIM** simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela (Noether) · **H** Hacer (Gen).

| # | Idea | Qué confunde | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| L1 | Idea de límite (numérica y gráfica) | Creer que el límite es f(a) | **VID** («Felicidades») + **SIM** (te acercas desde los dos lados) | T3 |
| L2 | Límites laterales y cuándo no existe | Mirar un solo lado | **PyR** con un salto | L1 |
| L3 | Leyes de los límites | Aplicarlas cuando el denominador va a 0 | **FI** | L1 |
| L4 | Quitar el 0/0 factorizando | Concluir «no existe» al ver 0/0 | **ER** con retirada; el factor se **cancela** animado | L3, factorización |

## 3. Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Señal para evitarlo |
|---|---|---|
| E-1 | 0/0 → el límite no existe | 0/0 dice «falta trabajo»: factoriza o simplifica |
| E-2 | lím = f(a) siempre | Solo si la función es continua ahí |

## 4. Lo que ya está hecho (videos de Jane)

- **c109 «Felicidades, has creado el límite»** (concepto, despacho, Sofía). Fuente: `macro/src/videos/c109/`.

## 5. Hacer de Gen (propuesta)

- Completa la tabla de acercamiento (abierta).
- ¿Existe el límite? (gráficas con salto, 2 opciones).
- Encuentra el error: 0/0 = no existe (E-1).

## 6. Orden en el camino

L1 (**c109** + SIM) → práctica → L2 → L3 → L4 (ER) → repaso mezclado.

## 7. Las cuatro preguntas (regla para los tres)

- **¿Cuál es la idea?** acercarse sin llegar.
- **¿Qué confunde?** límite vs valor en el punto.
- **¿Mejor formato y por qué?** concepto → video; acercarse es una relación → simulador.
- **¿Qué bases necesita?** T3, factorización.
