# Cálculo 1 · T1 Desigualdades — plan del tema

> Arquitecta en esta materia: **Jane** (Noether no está disponible; orden de Mateo, 9-dic-2026 22:54).
> Sigue la skill `noether-aprender-interactivos`. Revisan en una pasada: **Gen** (Hacer) y **Noether** cuando vuelva.
> Estado: **borrador**. Parada: nada se publica a estudiantes hasta que Mateo apruebe la materia completa (una sola aprobación al final).
> Fuente: programa FI302I, sesiones 2-4 (22-27 jul), Stewart Cálculo 7.ª, Apéndice A. No hay libros: se cita el programa (sesión y sección), sin página.
> Mapa de la materia: [`../mapa.md`](../mapa.md). Colores: función cian, entrada violeta, salida ámbar, derivada rosa, error coral.

## 1. La idea que une el tema

**Una desigualdad no pide un número: pide una zona de la recta.** Resolverla es encontrar dónde cambia el signo y probar cada tramo.

**Contexto de Gobierno y RI:** recaudo de un peaje R(x) = x(10 − x): ¿con qué precio el recaudo supera 21 millones? Umbral electoral y techo de gasto (ilustrativos).

## 2. Las ideas del tema y la tabla de formato

Leyenda: **VID** video (Jane) · **ER** ejemplo resuelto que se retira (Noether) · **SIM** simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela (Noether) · **H** Hacer (Gen).

| # | Idea | Qué confunde | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| D1 | Qué es la solución de una desigualdad: un intervalo, no un número | Dan un solo número; confunden < con ≤ en los extremos | **PyR**: «¿qué precios sirven?» y se pintan sobre la recta. Notación de intervalos en **FI** | álgebra, recta real |
| D2 | Lineales: despejar igual que una ecuación, salvo al multiplicar por negativo | No voltear el signo | **ER** con retirada; el signo **gira** en pantalla al multiplicar por −1 | D1 |
| D3 | Cuadráticas: pasar todo a un lado, factorizar, tabla de signos | Resolver (x−3)(x−7)<0 como x<3 y x<7 | **VID** (técnica) + **ER** con retirada. Tabla de signos manipulable (**SIM**): arrastras un punto de prueba y ves el signo de cada factor | D2, factorización (Precálculo) |
| D4 | Racionales y con valor absoluto | Multiplicar por un denominador que puede ser negativo | **ER**; el denominador entra a la tabla de signos como un factor más | D3 |

## 3. Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Señal para evitarlo |
|---|---|---|
| E-1 | No voltear al multiplicar por negativo | Prueba un número de la zona en la desigualdad original |
| E-2 | Juntar las soluciones de cada factor | Usa la tabla de signos: el producto manda, no cada factor |
| E-3 | Multiplicar por x sin saber su signo | Lleva todo a un lado con 0 y usa la tabla |

## 4. Lo que ya está hecho (videos de Jane)

- **c101 «Resolver una desigualdad cuadrática con tabla de signos»** (técnica, despacho, Sofía): peaje x(10 − x) > 21 → 3 < x < 7, con el error de no voltear. Fuente: `macro/src/videos/c101/`.

## 5. Hacer de Gen (propuesta)

- Arrastra la zona: marca en la recta dónde se cumple (D1, fácil).
- Escribe el intervalo de una cuadrática con contexto (D3, media, respuesta abierta).
- Encuentra el error: signo sin voltear (E-1).

## 6. Orden en el camino

D1 (PyR) → práctica → D2 (ER) → práctica → **c101** → D3 (ER + SIM) → práctica → D4 → repaso mezclado.

## 7. Las cuatro preguntas (regla para los tres)

- **¿Cuál es la idea?** la solución es una zona; se encuentra con la tabla de signos.
- **¿Qué confunde?** voltear el signo y combinar factores.
- **¿Mejor formato y por qué?** procedimiento → ER que se retira; el video muestra el movimiento del signo y la prueba por tramos.
- **¿Qué bases necesita?** factorización (piloto de Precálculo) y recta real.
