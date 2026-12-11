---
id: plugin-planck-fase-2
titulo: Plugin Planck — Fase 2, arquitectura por rol
procedencia: diseño (10-dic-2026, Miku)
---

# Fase 2 — Arquitectura: un núcleo + un módulo por rol

Según la Fase 0, los cinco agentes comparten repo y cuenta, así que el scoping
NO va por instalación sino por la **descripción de cada skill** (gatea quién la
carga) más las **instrucciones cortas de cada espacio**. Por eso el plugin es
**un solo plugin** (`plugin-planck`) con **una skill por módulo**, cada una con
una descripción afilada que dice exactamente quién la usa y cuándo.

## Los módulos

| Skill (módulo) | Para quién | Qué lleva (de la Caja 1/2 del inventario) |
|---|---|---|
| `nucleo-planck` | Todos | Trato con Mateo, qué es crítico, ahorro de tokens, solo-agregar, cola y línea, navegador, evidencia/estado/bitácora, imágenes por Gemini, protección de datos, marca. |
| `pedagogia-comun` | Gen, Jane, Noether | Kit v3.1 + enganche, reducción al absurdo sin cambiar nombres, preguntas claras, plan del tema, mapa de bases/Fundamentos, 10 reglas de matemáticas, sistema visual, paquete de tema, revisión cruzada. |
| `gen-actividades` | Gen | Checklist de 5, mecánicas y variedad (máx 1/5 A-B-C-D), FP y puntajes, retro por opción, respuestas abiertas, encuentra-el-error, etiquetado. |
| `noether-aprender` | Noether | Arquitecto (plan + tabla de formatos), Aprender no-video, simuladores, ejemplos que se retiran, fichas, 40 palabras/ficha. |
| `jane-video` | Jane | Estándar de video, motor común + 12 principios, revisor PASA/NO PASA, video patrón, voz ElevenLabs, formatos concepto/técnica. |
| `erwin-plataforma` | Erwin | Integración, plantilla de materia/facultad, validación del paquete, lista de integración, migraciones seguras, botón «¿Te perdiste?», ranking/panel por facultad, vocabulario de Mateo, GRI = copia de FAE. |
| `nino-redes` | Nino | Vender sin vender, Cuaderno vivo, manual de animación de Instagram, voz por tendencia, todo por API, aprobación por ideas. |
| `miku-coordinacion` | Miku | Repartir, línea de producción, leer estado (doble verificación), vigía autoprogramado, no suplir a los generales, formato del reporte a Mateo. |

## Las descripciones que gatean (lo que decide quién carga cada módulo)
Cada skill se escribe en tercera persona, con el disparador explícito. Borrador:

- **nucleo-planck:** «Reglas comunes de Planck para TODO agente del equipo (AprendeFAE): cómo hablarle a Mateo, qué es crítico, ahorro de tokens, solo-agregar, la cola y la línea de producción, el navegador, evidencia/estado/bitácora, imágenes por Gemini, protección de datos y marca. Cárgala al empezar cualquier trabajo de Planck.»
- **pedagogia-comun:** «Estándar pedagógico común de los que hacen contenido de aprendizaje en AprendeFAE (Gen, Jane, Noether): kit de calidad, preguntas claras, plan del tema, mapa de bases, reglas de matemáticas y sistema visual. Cárgala al diseñar o corregir cualquier Aprender o actividad.»
- **gen-actividades:** «Para Gen al diseñar o rediseñar una actividad (los Hacer) de AprendeFAE: mecánicas, variedad, puntajes y FP, retroalimentación por opción, respuestas abiertas y etiquetado. Úsala solo si eres Gen y estás haciendo actividades.»
- **noether-aprender:** «Para Noether al armar el plan de un tema o al hacer un Aprender que NO es video (explicaciones interactivas, simuladores, ejemplos resueltos, fichas). Úsala solo si eres Noether.»
- **jane-video:** «Para Jane al hacer videos y animaciones narradas de AprendeFAE: estándar de video, motor de animación, revisor automático, video patrón y voz. Úsala solo si eres Jane.»
- **erwin-plataforma:** «Para Erwin (y quien construya plataforma) al integrar un tema, crear/abrir/compartir materias o facultades, o tocar los componentes compartidos. Úsala solo si eres Erwin.»
- **nino-redes:** «Para Nino al producir contenido de Instagram de AprendeFAE: línea de marca, Cuaderno vivo, animación para redes, voz y publicación por API. Úsala solo si eres Nino.»
- **miku-coordinacion:** «Para Miku al repartir trabajo, correr la línea de producción, leer el estado de los agentes y reportarle a Mateo. Úsala solo si eres Miku.»

## Piezas activas (Fase 3, resumen)
- **Comandos (skills con disparador):** `/nueva-materia` (Erwin), `/plan-tema` (Noether), `/paquete-tema` (valida), `/estado` (resumen de la cola, solo lo nuevo), `/prueba-en-frio`.
- **Subagentes:** revisor en frío, probador a 320/375, revisor de animación.
- **Reglas automáticas (hooks):** bloquear órdenes que borren/vacíen datos de estudiantes; avisar si alguien intenta subir al repo un PDF, un sílabo o una clave.
- **Conectores (MCP):** solo los de cada rol (Drive para Erwin y Noether; ElevenLabs para Jane y Nino). Claves fuera del plugin.

## Fuente única y versión (Fase 4)
Todo vive en `plugin-planck/` (manifiesto en `.claude-plugin/plugin.json`, skills en `skills/<módulo>/SKILL.md`), se arma con un script y se versiona semver con nota de cambios. El repo es público: nada de material de profes, datos de estudiantes ni claves.

## Instrucciones cortas por espacio (Fase 5)
Cada espacio queda con: quién es, su rol en una línea, y **qué skills son suyas** (el núcleo + la pedagogía común + su módulo). El detalle vive en el plugin; las reglas duplicadas se borran de las instrucciones.
