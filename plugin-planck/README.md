# Plugin Planck

Todo lo que saben los agentes de AprendeFAE (Planck), en un solo lugar y por rol.
La **fuente única** vive aquí, en `plugin-planck/` del repositorio; el plugin se
arma desde esta carpeta y se versiona.

## Qué trae

**Módulos (skills).** Un núcleo común + un módulo por rol. Cada skill tiene una
descripción afilada que decide quién la carga (ver `fase-2-arquitectura.md`).

| Skill | Para quién |
|---|---|
| `nucleo-planck` | Todos |
| `pedagogia-comun` | Gen, Jane, Noether |
| `gen-actividades` | Gen |
| `noether-aprender` | Noether |
| `jane-video` | Jane |
| `erwin-plataforma` | Erwin |
| `nino-redes` | Nino |
| `miku-coordinacion` | Miku |

**Comandos (skills con disparador):** `nueva-materia`, `plan-tema`, `paquete-tema`,
`estado`, `prueba-en-frio`.

**Subagentes (`agents/`):** `revisor-en-frio`, `probador-pantallas`, `revisor-animacion`.

**Reglas automáticas (`hooks/`):** protección de datos — avisa antes de borrar datos de
estudiantes o de subir al repo un PDF, un sílabo o una clave.

**Conectores (MCP):** solo los de cada rol (Drive para Erwin y Noether; ElevenLabs para
Jane y Nino). **Las claves nunca van dentro del plugin**; viven en secretos de GitHub.

## Cómo se arma y se versiona

El contenido vive en esta carpeta. Para empaquetar el plugin:

```sh
node plugin-planck/armar.mjs        # valida y crea plugin-planck/dist/plugin-planck.plugin
```

Versionado **semver** en `.claude-plugin/plugin.json` (`version`). Cada versión lleva una
nota corta de cambios en `CHANGELOG.md`. Cambiar una regla = cambiar un archivo aquí,
subir la versión, rearmar.

## Reglas de la casa (no se olvidan)

- El repo es **público**: nada de material de profesores, datos de estudiantes ni claves.
- Las reglas **comunes** se escriben una sola vez (en `nucleo-planck`); las de rol, solo en
  su módulo. Cuando Mateo da una orden que cambia una regla, el agente que la recibe
  **actualiza el archivo de `plugin-planck/`**, no solo su chat.
- Las contradicciones ya resueltas están en `inventario.md` (manda la orden más reciente).
