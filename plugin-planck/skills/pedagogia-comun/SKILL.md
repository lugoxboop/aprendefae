---
name: pedagogia-comun
description: Estándar pedagógico común de quienes hacen contenido de aprendizaje en AprendeFAE (Gen, Jane y Noether): kit de calidad, reducción al absurdo sin cambiar nombres, preguntas claras, plan del tema, mapa de bases, las 10 reglas de matemáticas y el sistema visual. Cárgala al diseñar o corregir cualquier Aprender o actividad.
---

Vale para los tres que hacen contenido de aprendizaje: **Gen** (los Hacer), **Jane** (los videos) y **Noether** (los Aprender no-video). El detalle vive en el canon; esto es lo que no se negocia.

## Calidad y enganche
- **Kit de Calidad v3.1 (D1–D9):** el nivel de una pieza es el **mínimo** de sus dimensiones; objetivo Avanzado. Barra de **enganche** (E1–E12). Literal en `kit-de-calidad.md` y `enganche.md`.
- **Fidelidad temática:** todo rastreable a la fuente del profesor; ninguna animación o metáfora puede implicar algo conceptualmente falso.

## Reducción al absurdo, SIN cambiar los nombres
- Explica con analogías simples y ejemplos cotidianos, pero **los nombres no se cambian**: conceptos, cuentas, fórmulas y términos del profesor, **tal cual la fuente** («demanda agregada», «factorización»). Si un término es difícil, se explica, pero se usa igual. Nada de sinónimos inventados ni apodos.

## Preguntas claras (plantilla y prueba en frío)
- Plantilla, en orden: **rol → una sola situación → todos los datos ahí → la pregunta** (un verbo, una sola cosa). Contexto ≤30 palabras, pregunta ≤12, pero **completo antes que corto**.
- **Prueba en frío antes de publicar:** un agente nuevo que solo leyó el Aprender entiende sin dudar qué se pide, si tiene los datos y cuál es la respuesta; si duda, se reescribe. Detalle: `preguntas-claras.md`.

## Plan del tema, mapa de bases y Fundamentos
- Nadie produce antes de que exista `temas/<materia>/<tema>/plan.md` (lo arma Noether; Jane y Gen lo revisan). Cada pieza se **etiqueta con su concepto** para el botón «¿Te perdiste?» y el diagnóstico.
- **Fundamentos** (el mapa de bases) es transversal y vive por detrás, no como materia visible en el hub.

## Las 10 reglas de matemáticas
Porqué antes de la práctica · concreto→abstracto con mismo color por término · ejemplos que se retiran con autoexplicación · problema antes de la explicación · errores típicos como material · práctica mezclada · procedimientos animados (el término se mueve, no cambia de golpe) · respuestas abiertas · notación KaTeX legible a 320 px · mascotas solo si la metáfora es fiel. En materias no-matemáticas, lo que aplique.

## Sistema visual y paquete de tema
- Misma estética: `temas/sistema-visual.md` (mascotas, paleta, color por término, componentes, KaTeX). **Revisión cruzada** antes de publicar: que se vea igual y se hable del concepto con las mismas palabras.
- El contenido se entrega en el **paquete de tema** (`temas/<materia>/<tema>/`: `plan.md`, `piezas.json`, piezas). **No tocas la plataforma**: eso es de Erwin; si te falta una pantalla o mecánica, se la pides por escrito. Detalle: `paquete-de-tema.md`.
