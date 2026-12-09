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
| Preguntas dentro de los 101 microvideos (GP 68, Macro 9, Logística 24) | 157 | 9 (voz nueva, ver punto 3) | 148 pasan; las 9 que fallaban, regrabadas: 8 de 8 pasan |
| Simulador «Arma tu acta» (GP): saludo + 12 consignas + mensaje de reintento | 14 | 14 | 12 de 12 pasan tras la 2.ª vuelta |
| Títulos de los 68 Aprender de GP (lo que ve el estudiante en el camino) | 68 | 12 | — (no son preguntas) |
| **Total** | **239** | **35** | **todas las preguntas pasan** |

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

## 3. Las 9 líneas de voz que fallaban: regrabadas (Mateo eligió «Sí, renarrar las 9», 9-dic)

Solo se regrabó la última frase de cada video, con la misma voz (Brian, ElevenLabs), y se empalmó a la narración original con el volumen igualado. Cada cierre ahora nombra la tarea de la actividad que sigue. Los videos se volvieron a renderizar completos, con la mezcla a −16 LUFS como los publicados.

| Video | Antes | Después | Actividad a la que apunta |
|---|---|---|---|
| GP-04 | Ahora clasifica: ¿en qué categoría cae cada empujón? | Ahora te toca: en la actividad, lee cada caso y ponle el sello de su categoría. | H03 El sello del porqué |
| GP-06 | Ahora te toca: ¿cada caso es un proyecto, un programa o un portafolio? | Ahora te toca: en la actividad, ubica cada iniciativa. ¿Es un proyecto, un programa o un portafolio? | H05 Arma el mapa de Altamira |
| GP-07 | Ahora te toca: estás en el punto de revisión. ¿Qué decides? | Ahora te toca: en la actividad, llegas a cada punto de revisión de fase y decides qué hacer. | H07 La puerta de fase |
| GP-09 | Ahora te toca: ¿a qué área pertenece cada problema de la boda? | Ahora te toca: en la actividad, conecta cada problema con su área de conocimiento. | H09 La central de la obra |
| GP-10 | Ahora te toca: ¿esto es un dato, información o un informe? | Ahora te toca: en la actividad, decide si cada pieza es un dato, información o un informe. | H10 Del grano a la taza |
| GP-15 | Ahora te toca: ¿esto es un factor interno, un factor externo o un activo de la organización? | Ahora te toca: en la actividad, decide si cada caso es un factor ambiental de la empresa o un activo de los procesos de la organización. | H15 ¿Lo controlas o te controla? |
| GP-16 | Ahora te toca: en tu organización, ¿cuánto manda el director del proyecto? | Ahora te toca: en la actividad, gira el dial y mira cuánto manda el director del proyecto en cada estructura. | H17 El dial de la autoridad |
| GP-18 | Ahora te toca: ¿qué habilidad le falta a cada director? | Ahora te toca: en la actividad, pon cada conducta en la habilidad del triángulo que fortalece. | C03-H03 El taburete de tres patas |
| LG-02 | Ninguna palanca es gratis: cada una tiene su costo. ¿Cuál moverías primero? | Ninguna palanca es gratis: cada una tiene su costo. En los próximos videos, Tomás compara esos costos con números. | (los videos LG-05 a LG-07 y LG-12 comparan los costos) |

En GP-18 el cartel del cierre pasa de «¿qué le falta?» a «¿qué fortalece?», para que diga lo mismo que la voz. LG-02 ya no pregunta: la pregunta pedía elegir por costo sin dar costos.

**Prueba en frío de los cierres nuevos:** 8 de 8 preguntas pasan. LG-02 ya no es una pregunta: el verificador lo marcó porque no pide nada, que es justo lo que se buscaba.

**Revisión cuadro por cuadro:** hojas de contactos del cierre de los 9 videos. Los subtítulos dicen lo mismo que la voz, y los carteles y el «?» entran con sus palabras. El final de cada video se alarga entre 2 y 4 s.

Los videos finales están en la carpeta del proyecto `jane/microvideos/preguntas-claras/`. En el PR quedan las copias 720×1280 y las transcripciones nuevas, que solo llegan a estudiantes cuando se fusione.

## La causa (para `preguntas-claras.md`)
- Jane: los cierres «Ahora te toca» se escribieron pensando en la actividad que venía después, y por eso dicen «esto» o «cada caso» sin mostrarlos; el video tiene que cerrar con la tarea dicha completa. En el simulador, cada consigna juntaba dos o tres preguntas en vez de nombrar el componente y pedir una tarea.
