# Cálculo 1 · T6 Exponencial y logaritmo — plan del tema

> Arquitecta en esta materia: **Jane** (Noether no está disponible; orden de Mateo, 9-dic-2026 22:54).
> Sigue la skill `noether-aprender-interactivos`. Revisan en una pasada: **Gen** (Hacer) y **Noether** cuando vuelva.
> Estado: **borrador**. Parada: nada se publica a estudiantes hasta que Mateo apruebe la materia completa (una sola aprobación al final).
> Fuente: programa FI302I, sesiones 16-18 (24-28 ago), Stewart Precálculo 6.ª, 4.5 y secciones de exponenciales y logaritmos. No hay libros: se cita el programa (sesión y sección), sin página.
> Mapa de la materia: [`../mapa.md`](../mapa.md). Colores: función cian, entrada violeta, salida ámbar, derivada rosa, error coral.

## 1. La idea que une el tema

**Exponencial = multiplicar por lo mismo cada periodo. Logaritmo = la pregunta al revés: ¿cuántos periodos para llegar?**

**Contexto de Gobierno y RI:** deuda de 100 mil millones de US$ al 10 % anual: ¿en cuántos años se duplica?

## 2. Las ideas del tema y la tabla de formato

Leyenda: **VID** video (Jane) · **ER** ejemplo resuelto que se retira (Noether) · **SIM** simulador (Noether) · **FI** ficha (Noether) · **PyR** predice y revela (Noether) · **H** Hacer (Gen).

| # | Idea | Qué confunde | Mejor formato y por qué | Bases |
|---|---|---|---|---|
| X1 | Función exponencial: la variable en el exponente | Confundir con potencia (x²) | **VID** («Felicidades») + **SIM** lineal vs exponencial | T3 |
| X2 | Funciones inversas | f⁻¹ = 1/f | **FI** + **PyR** | T3 |
| X3 | Logaritmo: a qué potencia elevo la base | log(a + b) = log a + log b | **FI** con ejemplos con base 10 | X1, X2 |
| X4 | Leyes de los logaritmos | Tacharlos en una fracción | **ER**; la potencia **baja** animada | X3 |
| X5 | Resolver ecuaciones exponenciales | Despejar sin aislar la potencia | **VID** (técnica) + **ER** con retirada | X3, X4 |

## 3. Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Señal para evitarlo |
|---|---|---|
| E-1 | log 2 / log 1,1 = 2 / 1,1 | Los log no se tachan: calcula cada uno |
| E-2 | Crecer 10 % anual = +10 fijo | Compara la tabla: suma vs multiplica |
| E-3 | f⁻¹(x) = 1/f(x) | La inversa deshace la regla, no la divide |

## 4. Lo que ya está hecho (videos de Jane)

- **c106 «Felicidades, has creado una función exponencial»** (concepto, cancillería, Inés).
- **c107 «Despejar un exponente con logaritmos»** (técnica, cancillería, Inés). Fuentes: `macro/src/videos/c106/`, `c107/`.

## 5. Hacer de Gen (propuesta)

- ¿Qué tabla suma y cuál multiplica? (2 opciones).
- Escribe en cuántos años se duplica (abierta, acepta 7,3 y 7,27).
- Encuentra el error: tachar logaritmos (E-1).

## 6. Orden en el camino

X1 (**c106** + SIM) → práctica → X2 → X3 (FI) → práctica → X4 → X5 (**c107** + ER) → repaso mezclado.

## 7. Las cuatro preguntas (regla para los tres)

- **¿Cuál es la idea?** multiplicar por lo mismo y su pregunta inversa.
- **¿Qué confunde?** suma vs multiplicación; leyes de log.
- **¿Mejor formato y por qué?** concepto → video «Felicidades»; despeje → ejemplo resuelto.
- **¿Qué bases necesita?** T3, potencias.
