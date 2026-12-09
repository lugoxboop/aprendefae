---
id: preguntas-claras-jane-lote-1
titulo: Jane · lote 1 de preguntas claras (antes y después)
procedencia: medido
---

# Jane · lote 1: antes y después (9-dic-2026)

Orden de Mateo del 9-dic (`orquestador/conocimiento/preguntas-claras.md`). Para **Gen**, que consolida, y para la **parada de Mateo**: nada de esto llega a estudiantes hasta que Mateo apruebe el lote en bloque.

## Qué se revisó

| Pieza de Jane | Revisadas | Reescritas (solo texto) | Prueba en frío |
|---|---|---|---|
| Preguntas dentro de los 101 microvideos (GP 68, Macro 9, Logística 24) | 157 | 0 por ahora (9 fallan: van con voz nueva, ver abajo) | 148 pasan, 9 fallan |
| Simulador «Arma tu acta» (GP): saludo + 12 consignas + mensaje de reintento | 14 | 14 | 12 de 12 pasan tras la 2.ª vuelta |
| Títulos de los 68 Aprender de GP (lo que ve el estudiante en el camino) | 68 | 12 | — (no son preguntas) |
| **Total** | **239** | **26** | **160 de 169 preguntas pasan** |

Fuera de este lote, porque no son mías: las lecciones de Logística (`lecciones-*.js`), los títulos y textos de las pantallas de Macro (spec de Gen) y todos los Hacer. «El mango de Toby» ya estaba retirado.

**Prueba en frío:** un agente nuevo, que solo leyó las transcripciones de los videos y el simulador, respondió por cada pregunta: ¿qué me piden?, ¿tengo los datos?, ¿cuál es la respuesta? Falla si duda, aunque acierte.

**Ids, puntajes y datos de estudiantes: intactos.** Cambian solo `nombre` en `src/gestion-proyectos/catalogo.js` y los textos `q`, `ok`, `SALUDO` y el reintento en `src/gestion-proyectos/simulador/acta.js`.

## 1. «Arma tu acta»: antes → después

Cada consigna arranca ahora con el **nombre exacto del componente** de la Guía (4.1.3.1) y pide **una sola tarea**: escribir ese componente.

| Componente | Antes | Después |
|---|---|---|
| Saludo | Empecemos: ¿cómo se llama tu proyecto y para qué existe? | Si aún no tienes uno, inventa uno pequeño: una venta, una fiesta, un viaje. Empecemos por el propósito del proyecto. Escribe su nombre, un punto, y en una frase qué problema resuelve y a quién beneficia. Ejemplo: «Segunda sede. La fila de los domingos deja a los vecinos sin pan.» |
| Propósito | ¿Para qué existe tu proyecto? Cuéntame el problema o la oportunidad que atiende y para quién. | Propósito del proyecto: escribe en una frase qué problema resuelve y a quién beneficia. |
| Objetivos | ¿Cómo vas a saber que funcionó? Dame al menos un objetivo con número y fecha. | Objetivos medibles: escribe un objetivo con una cifra y una fecha límite. |
| Requisitos | ¿Qué tiene que cumplir tu proyecto sí o sí? Nombra dos o tres condiciones. | Requisitos de alto nivel: escribe dos condiciones que tu proyecto debe cumplir sí o sí. |
| Entregables | ¿Qué vas a entregar al final, y qué queda por fuera del proyecto? | Entregables clave: escribe qué entregas al final y una cosa que el proyecto no incluye. |
| Riesgo | ¿Qué podría tumbar tu proyecto? Piensa en lo más grave. | Riesgo general del proyecto: escribe lo más grave que podría tumbarlo. |
| Hitos | ¿Cuándo empieza, qué pasa en el medio y cuándo termina? Ponle fechas o semanas. | Cronograma de hitos: escribe el inicio, un momento clave y el final, cada uno con su fecha o semana. |
| Presupuesto | ¿Cuánta plata tienes aprobada para el proyecto? | Recursos financieros preaprobados: ¿cuánta plata ya tienes aprobada para el proyecto? |
| Interesados | ¿A quién afecta tu proyecto, o quién puede frenarlo? Nombra al menos tres. | Interesados clave: nombra tres personas o grupos que tu proyecto afecta o que pueden afectarlo. |
| Aprobación | ¿Quién decide si el proyecto salió bien, y quién firma la aprobación? | Requisitos de aprobación: escribe qué cuenta como éxito y quién lo aprueba con su firma. |
| Salida | ¿Qué tiene que pasar para dar por cerrado el proyecto? ¿Y en qué caso lo cancelarías? | Criterios de salida: escribe cuándo se cierra el proyecto y en qué caso se cancela. |
| Director | ¿Quién dirige el proyecto, de qué responde y qué puede decidir sin pedir permiso? | Director del proyecto: escribe quién es, de qué responde y qué puede decidir sin consultar. |
| Patrocinador | Por último: ¿quién autoriza el proyecto y pone los recursos? ¿Por qué tiene esa autoridad? | Por último, el patrocinador: escribe quién autoriza el proyecto y por qué tiene esa autoridad. |
| Reintento | Te falta precisar: dice por qué existe el proyecto… ¿Me lo completas? | A «Propósito del proyecto» le falta esto: qué problema resuelve y a quién beneficia. Agrégalo, por favor. |

Prueba en frío: en la 1.ª vuelta fallaron el propósito (el saludo y la consigna pedían cosas distintas) y la aprobación (tres preguntas, «quién decide» y «quién firma» se confundían). Se reescribieron como arriba.

## 2. Títulos de GP: el término exacto de la Guía, delante

La tarjeta parte el título en «concepto: historia», así que el término de la Guía queda como etiqueta y la historia como título.

| Id | Antes | Después |
|---|---|---|
| a04 | Por qué nace un proyecto: La grieta que manda | Factores que conducen a la creación de un proyecto: La grieta que manda |
| a05 | Por qué importa dirigir: La fiesta que se desbordó | La importancia de la dirección de proyectos: La fiesta que se desbordó |
| a09 | Una boda: las diez áreas de conocimiento | Las diez áreas de conocimiento: La boda de Carmen |
| a11 | La guía no es una receta: se adapta | Adaptación: La guía no es una receta |
| a12 | No hacer nada también es una opción | Caso de negocio: No hacer nada también es una opción |
| a13 | Sin este papel, el proyecto no existe | Acta de constitución del proyecto: Sin este papel, el proyecto no existe |
| a14 | A tiempo, en presupuesto… y fracasó | Medidas de éxito del proyecto: A tiempo, en presupuesto… y fracasó |
| a15 | Lo que no controlas y lo que tu organización ya sabe | Factores ambientales de la empresa y activos de los procesos de la organización: La lluvia no está en tu plan |
| a16 | Director sin poder: estructuras y PMO | Tipos de estructura organizacional y PMO: Director sin poder |
| a17 | No toca ningún instrumento y dirige a todos | La esfera de influencia del director del proyecto: No toca ningún instrumento y dirige a todos |
| a18 | Cronograma perfecto, proyecto hundido | El Triángulo de Talentos del PMI: Cronograma perfecto, proyecto hundido |
| a19 | Mandar no es lo mismo que liderar | Comparación entre liderazgo y gestión: Mandar no es lo mismo que liderar |

Los títulos de los capítulos 4 a 13 ya empiezan con el nombre exacto del proceso: no se tocan.

## 3. Las 9 preguntas de video que fallan (necesitan voz nueva)

En los videos, el texto es la voz: la transcripción debe decir exactamente lo que se oye. Cambiar solo el texto la descuadraría. Por eso estas 9 **no se cambian en este lote**: se proponen para renarrar la última línea (o dos) y volver a renderizar, con aprobación de Mateo. Casi todas son el cierre «Ahora te toca», que apunta a la actividad de Gen sin decir qué hay que hacer.

| Video | Antes | Por qué falla | Propuesta |
|---|---|---|---|
| GP-04 La grieta | (l. 4) Pía tiene que bajar costos, o pierde clientes. / (l. 12) Ahora clasifica: ¿en qué categoría cae cada empujón? | «bajar costos» cabe en dos categorías | (l. 4) Pía tiene que cambiar su estrategia para competir, o pierde clientes. / (l. 12) Ahora te toca: en la actividad, pon cada empujón en su categoría. |
| GP-06 Tres sedes | Ahora te toca: ¿cada caso es un proyecto, un programa o un portafolio? | «cada caso» sin casos | Ahora te toca: en la actividad verás varios casos. Decide si cada uno es proyecto, programa o portafolio. |
| GP-07 Cancelar a tiempo | Ahora te toca: estás en el punto de revisión. ¿Qué decides? | no dice de qué proyecto ni qué opciones | Ahora te toca: en la actividad, tú decides en cada punto de revisión de fase: seguir, cambiar o terminar. |
| GP-09 La boda | Ahora te toca: ¿a qué área pertenece cada problema de la boda? | el video muestra tareas, no problemas | Ahora te toca: en la actividad, une cada tarea de la boda con su área de conocimiento. |
| GP-10 Tres millones | Ahora te toca: ¿esto es un dato, información o un informe? | «esto» sin referente | Ahora te toca: en la actividad, clasifica cada frase como dato, información o informe. |
| GP-15 La lluvia | Ahora te toca: ¿esto es un factor interno, un factor externo o un activo de la organización? | «esto» sin referente | Ahora te toca: en la actividad, clasifica cada elemento: factor ambiental interno, externo o activo de los procesos de la organización. |
| GP-16 Director sin poder | Ahora te toca: en tu organización, ¿cuánto manda el director del proyecto? | el estudiante puede no tener organización | Ahora te toca: en la actividad, mira cada organización y di cuánta autoridad tiene su director del proyecto. |
| GP-18 Triángulo | Ahora te toca: ¿qué habilidad le falta a cada director? | solo se vio a Ramón, y le faltan dos | Ahora te toca: en la actividad conocerás a otros directores. Di qué habilidad del Triángulo de Talentos le falta a cada uno. |
| LG-02 Ocho palancas | Ninguna palanca es gratis: cada una tiene su costo. ¿Cuál moverías primero? | pide elegir por costo sin dar costos | Ninguna palanca es gratis: cada una tiene su costo. En los próximos videos, Tomás los compara con números. |

Gen: si alguna propuesta no calza con lo que pide el Hacer de ese tema, corrígela antes de que se renarre.

Nota del verificador sobre LG-15 (suavización con tendencia, «10 + 0,3 × 1 = 10,3»): usa la forma de Jacobs (T = T anterior + δ × error), y sus cifras se verificaron contra el PDF el 2-dic. No se cambia.

## La causa (para `preguntas-claras.md`)
- Jane: los cierres «Ahora te toca» se escribieron pensando en la actividad que venía después, y por eso dicen «esto» o «cada caso» sin mostrarlos; el video tiene que cerrar con la tarea dicha completa. En el simulador, cada consigna juntaba dos o tres preguntas en vez de nombrar el componente y pedir una tarea.
