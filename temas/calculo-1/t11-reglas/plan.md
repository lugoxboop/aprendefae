# Cálculo 1 · T11 Reglas de derivación — plan del tema

> Arquitecta en esta materia: **Jane** (Noether no está disponible; orden de Mateo, 9-dic-2026 22:54).
> Sigue la skill `noether-aprender-interactivos`. Revisan en una pasada: **Gen** (Hacer) y **Noether** cuando vuelva.
> Estado: **borrador**. Parada: nada se publica a estudiantes hasta que Mateo apruebe la materia completa (una sola aprobación al final).
> Fuente: programa FI302I, sesiones 28 y 31 (21-28 sep), Stewart Cálculo 7.ª, 3.1 y 3.2. No hay libros: se cita el programa (sesión y sección), sin página.
> Mapa de la materia: [`../mapa.md`](../mapa.md). Colores: función cian, entrada violeta, salida ámbar, derivada rosa, error coral.

## 1. La idea que une el tema

**Atajos que dan lo mismo que el límite, sin hacerlo cada vez.** El producto no se deriva multiplicando derivadas.

**Contexto de Gobierno y RI:** ingreso por exportación de café = precio × toneladas, con precio que sube y toneladas que bajan (ilustrativo).

## 2. Las ideas del tema y la tabla de formato

Leyenda: **VID** video (Jane) · **ER** ejemplo resuelto que se retira (Noether) · **SIM** simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela (Noether) · **H** Hacer (Gen).

| # | Idea | Qué confunde | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| RG1 | Potencia, constante y suma | Bajar el exponente y no restarle 1 | **ER** con retirada (el exponente **baja** animado) | T10 |
| RG2 | Derivada de e^x | Escribir x·e^{x−1} | **FI** | RG1, T6 |
| RG3 | Regla del producto | (fg)' = f'g' | **VID** (técnica, área del rectángulo) + **ER** | RG1 |
| RG4 | Regla del cociente | Orden de la resta; olvidar g² | **ER** con retirada | RG3 |
| RG5 | Trigonométricas (si el profesor las evalúa) | Signo de la derivada del coseno | **FI** | RG1 |

## 3. Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Señal para evitarlo |
|---|---|---|
| E-1 | (fg)' = f'g' | Dibuja el rectángulo: cambian dos franjas |
| E-2 | (e^x)' = x·e^{x−1} | e^x no es una potencia de x |
| E-3 | Cociente: f g' − f' g | Primero el de arriba derivado |

## 4. Lo que ya está hecho (videos de Jane)

- **c112 «Regla del producto»** (técnica, despacho, Ramiro). Fuente: `macro/src/videos/c112/`.

## 5. Hacer de Gen (propuesta)

- Deriva (respuesta abierta con teclado matemático).
- ¿Sube o baja el ingreso? (con datos).
- Encuentra el error: producto de derivadas (E-1).

## 6. Orden en el camino

RG1 (ER) → práctica → RG2 → RG3 (**c112** + ER) → práctica → RG4 → RG5 → repaso mezclado.

## 7. Las cuatro preguntas (regla para los tres)

- **¿Cuál es la idea?** atajos fieles al límite.
- **¿Qué confunde?** producto y cociente.
- **¿Mejor formato y por qué?** procedimientos → ER; el porqué del producto → video con el área.
- **¿Qué bases necesita?** T10.
