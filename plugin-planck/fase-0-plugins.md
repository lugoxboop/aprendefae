---
id: plugin-planck-fase-0
titulo: Plugin Planck — Fase 0, cómo funcionan los plugins
procedencia: investigado (docs oficiales + skill cowork-plugin, 10-dic-2026)
---

# Fase 0 — Cómo funcionan los plugins (antes de diseñar)

Respuestas a las cuatro preguntas del encargo. Fuentes: documentación oficial
(`code.claude.com/docs/en/plugins/install` y `/loading`) y la skill `cowork-plugin`.
**No se asumió nada: el diseño de la Fase 2 se apoya en esto.**

## 1. ¿Un plugin es para toda la cuenta o se activa por espacio/proyecto?
**Las dos cosas existen, pero para NUESTRO caso el scoping real es por descripción, no por instalación.** Un plugin se puede instalar con tres alcances: para el usuario (todos sus proyectos), para el proyecto (se comparte por el repositorio, en `.claude/settings.json`) o local (solo ese repo). Además, los plugins que se encienden en la cuenta de claude.ai se **sincronizan solos** a todas las sesiones (nube, Cowork, terminal).

El punto clave: **nuestros cinco agentes son proyectos distintos pero comparten UN solo repositorio y UNA sola cuenta.** Por eso no se les puede dar un juego de skills distinto por instalación —lo que se instala en el repo o en la cuenta lo ven todos—. La forma de que cada agente cargue **solo lo suyo** es:
- **La descripción de cada skill**, que decide cuándo y para quién se carga (p. ej. «Úsala solo si eres Gen y estás diseñando una actividad»). Una skill cuya descripción no encaja no se carga.
- **Las instrucciones de cada espacio**, que dicen en una línea qué skills son suyas.

Es exactamente la opción «de toda la cuenta» que el encargo previó. El repositorio ya funciona así hoy (los agentes cargan las skills de `.claude/skills/` y la descripción gatea). El plugin lo formaliza, lo versiona y lo limpia; no cambia ese mecanismo.

## 2. ¿Cuánto cuesta tener una skill instalada aunque no se use?
**Solo su descripción, en cada turno.** El cuerpo de la skill (SKILL.md completo + sus `references/`) se carga **únicamente cuando se invoca**. La propia herramienta lo mide en dos cifras: «cada turno» (lo que suma la descripción, siempre) y «al invocarse» (lo que suma el cuerpo, solo al cargarse). Conclusión de diseño: **tener muchas skills instaladas es barato** si las descripciones son cortas y precisas; lo caro es un cuerpo gordo que se cargue sin hacer falta. Por eso conviene: descripciones afiladas (gatean bien) y cuerpos con lo justo, el detalle en `references/`.

## 3. ¿Qué piezas admite un plugin en Cowork y cuáles solo en código?
- **Skills:** cargan en todas partes; son la pieza principal en Cowork. Van en `skills/<nombre>/SKILL.md`.
- **Conectores (MCP):** cargan en Cowork y en código (`.mcp.json`). Claves fuera del plugin.
- **Subagentes (agents):** poco usados en Cowork; en sesiones de código sí cargan (`agents/*.md`).
- **Comandos (legacy):** un `commands/*.md` por atajo; hoy se prefieren skills (la UI los muestra igual). Un comando = una skill con su disparador.
- **Hooks (reglas automáticas):** raros en Cowork; en sesiones de código sí corren (`hooks/hooks.json`).
Nuestros agentes son sesiones de código en la nube, así que **cargan skills, conectores, subagentes y hooks** (las sincronizadas bajan al arrancar la sesión). En Cowork puro, apuntar sobre todo a skills + conectores.

## 4. ¿Cómo se versiona y se actualiza?
Semver en el manifiesto (`"version": "MAJOR.MINOR.PATCH"`, se empieza en `0.1.0`). Si se fija la versión, todos se quedan en la copia hasta que el autor la suba; si se deja sin fijar, sigue los commits. Se actualiza cambiando los archivos, subiendo la versión y recargando (`/reload-plugins`) o al reiniciar la sesión. Cada versión lleva una **nota corta de cambios**. Como el contenido vive en el repo (`plugin-planck/`), cambiar una regla = cambiar un archivo, rearmar y subir de versión.

## Lo que esto implica para el diseño (Fase 2)
1. **Un solo cuerpo de skills por módulo de rol, con descripciones que gateen quién las usa**, más instrucciones cortas por espacio. No se intenta «instalar distinto» por agente, porque comparten repo y cuenta.
2. **Descripciones afiladas y cuerpos magros** (detalle en `references/`), porque lo que se paga siempre es la descripción.
3. **Fuente única en `plugin-planck/`** y versionado semver con nota de cambios.
4. Se puede empaquetar como `.plugin` (para versión/portabilidad) y, a la vez, el repo sigue siendo el que distribuye a los agentes. Nada de material de profes, datos de estudiantes ni claves dentro del plugin (el repo es público).
