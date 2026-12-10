# Cálculo 1 · T4 Transformaciones — plan del tema

> Arquitecta en esta materia: **Jane** (Noether no está disponible; orden de Mateo, 9-dic-2026 22:54).
> Sigue la skill `noether-aprender-interactivos`. Revisan en una pasada: **Gen** (Hacer) y **Noether** cuando vuelva.
> Estado: **borrador**. Parada: nada se publica a estudiantes hasta que Mateo apruebe la materia completa (una sola aprobación al final).
> Fuente: programa FI302I, sesiones 8, 10 y 11 (5-12 ago), Stewart Cálculo 7.ª, 1.3. No hay libros: se cita el programa (sesión y sección), sin página.
> Mapa de la materia: [`../mapa.md`](../mapa.md). Colores: función cian, entrada violeta, salida ámbar, derivada rosa, error coral.

## 1. La idea que une el tema

**Cambiar la fórmula mueve el dibujo, y se puede predecir cómo.** Lo de afuera mueve en vertical; lo de adentro, en horizontal y al revés.

**Contexto de Gobierno y RI:** índice de una medida de gobierno que se aplaza 3 años: f(x − 3) (ilustrativo).

## 2. Las ideas del tema y la tabla de formato

Leyenda: **VID** video (Jane) · **ER** ejemplo resuelto que se retira (Noether) · **SIM** simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela (Noether) · **H** Hacer (Gen).

| # | Idea | Qué confunde | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| TR1 | Desplazamientos: f(x) + c y f(x − c) | f(x + 3) va a la derecha | **VID** (técnica: predecir antes de graficar) + **SIM** con deslizadores h y k | T3 |
| TR2 | Reflexiones: −f(x) y f(−x) | Confundir cuál refleja sobre qué eje | **PyR** | TR1 |
| TR3 | Estiramientos y contracciones: c·f(x) y f(cx) | f(2x) se estira (en realidad se comprime) | **SIM** + **PyR** | TR1 |
| TR4 | Combinar varias en orden | El orden de aplicación | **ER** con retirada | TR1-TR3 |

## 3. Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Señal para evitarlo |
|---|---|---|
| E-1 | f(x + 3) = 3 a la derecha | Pregunta: ¿qué x da lo mismo que antes daba 0? x = −3 |
| E-2 | f(2x) se estira | Llega al doble de rápido: se comprime |

## 4. Lo que ya está hecho (videos de Jane)

- **c104 «Predice el desplazamiento antes de graficar»** (técnica, despacho, Sofía). Fuente: `macro/src/videos/c104/`.

## 5. Hacer de Gen (propuesta)

- Arrastra la curva a donde va f(x − 2) + 1.
- Escribe la fórmula de una gráfica movida (abierta).
- Encuentra el error: dirección del desplazamiento (E-1).

## 6. Orden en el camino

TR1 (**c104** + SIM) → práctica → TR2 → TR3 → práctica → TR4 (ER) → repaso mezclado.

## 7. Las cuatro preguntas (regla para los tres)

- **¿Cuál es la idea?** la fórmula predice el movimiento.
- **¿Qué confunde?** el «adentro» va al revés.
- **¿Mejor formato y por qué?** relación entre parámetro y dibujo → simulador; la regla de predecir → video corto.
- **¿Qué bases necesita?** T3.
