# Cálculo 1 · T15 Formas indeterminadas y regla de L'Hôpital — plan del tema

> Arquitecta en esta materia: **Jane** (Noether no está disponible; orden de Mateo, 9-dic-2026 22:54).
> Sigue la skill `noether-aprender-interactivos`. Revisan en una pasada: **Gen** (Hacer) y **Noether** cuando vuelva.
> Estado: **borrador**. Parada: nada se publica a estudiantes hasta que Mateo apruebe la materia completa (una sola aprobación al final).
> Fuente: programa FI302I, sesión 45 (6 nov), Stewart Cálculo 7.ª, 4.4. No hay libros: se cita el programa (sesión y sección), sin página.
> Mapa de la materia: [`../mapa.md`](../mapa.md). Colores: función cian, entrada violeta, salida ámbar, derivada rosa, error coral.

## 1. La idea que une el tema

**Con 0/0, decide qué tan rápido va cada uno a cero: deriva arriba y abajo por separado.**

**Contexto de Gobierno y RI:** carrera de dos cantidades que se apagan a la vez (abstracto; sin mascota forzada en la metáfora).

## 2. Las ideas del tema y la tabla de formato

Leyenda: **VID** video (Jane) · **ER** ejemplo resuelto que se retira (Noether) · **SIM** simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela (Noether) · **H** Hacer (Gen).

| # | Idea | Qué confunde | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| H1 | Formas indeterminadas 0/0 e ∞/∞ | 0/0 = 0 o = 1 | **PyR** | T8 |
| H2 | Regla de L'Hôpital | Usar la regla del cociente | **VID** (técnica) + **ER** | H1, T11 |
| H3 | Cuándo no se puede | Aplicarla sin 0/0 ni ∞/∞ | **PyR** con un contraejemplo | H2 |
| H4 | Otras formas (0·∞, ∞ − ∞) llevándolas a cociente | No reescribir antes | **ER** con retirada | H2 |

## 3. Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Señal para evitarlo |
|---|---|---|
| E-1 | Derivar con la regla del cociente | Arriba y abajo por separado |
| E-2 | Aplicarla con límite 1/0 | Revisa la forma primero |

## 4. Lo que ya está hecho (videos de Jane)

- **c116 «Regla de L'Hôpital»** (técnica, cancillería, Sofía). Fuente: `macro/src/videos/c116/`.

## 5. Hacer de Gen (propuesta)

- Revisa la forma: ¿se puede aplicar? (2 opciones).
- Calcula el límite (abierta).
- Encuentra el error: regla del cociente (E-1).

## 6. Orden en el camino

H1 (PyR) → H2 (**c116** + ER) → práctica → H3 → H4 → repaso mezclado con T8.

## 7. Las cuatro preguntas (regla para los tres)

- **¿Cuál es la idea?** comparar rapideces.
- **¿Qué confunde?** cociente y condición.
- **¿Mejor formato y por qué?** procedimiento → ER + video.
- **¿Qué bases necesita?** T8, T11.
