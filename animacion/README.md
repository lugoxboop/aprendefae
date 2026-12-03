# Animación de AprendeFAE

Un solo motor para todos los videos con mascotas (Aprender de Jane, Reels de Nino).
La guía de uso es la skill **`animacion-motor`** (`.claude/skills/animacion-motor/SKILL.md`).

| Carpeta / archivo | Qué es |
|---|---|
| `motor/` | El motor: núcleo (curvas, canales sin lineal, arcos, anticipación, movimiento secundario, tiempo de la voz), rig de las 7 especies, pieles chibi y «Cuaderno vivo», escena (cámara con parallax, luz, subtítulos, reto, efectos de cómic), render con mezcla y el revisor. |
| `motor/revisor/revisar.py` | El revisor: mide el video renderizado y dice PASA / NO PASA con números, más una hoja de contactos. |
| `motor/src/videos/patron01/` | El video patrón (Pía y el paquete de trabajo, 30 s). Cuando Mateo lo apruebe, es el piso. |
| `elenco/` | Láminas de cada mascota: 12 poses, 8 expresiones, 6 bocas (las dibuja el motor: `npm run elenco`). |
| `regresiones.md` | Cada corrección de Mateo: qué pasó → regla → cómo se comprueba. |
| `referencias.md` | Las referencias que eligió Miku, medidas con el revisor, y la vara que fijan. |
| `aprobados.json` | Huellas de los videos que Mateo aprobó (R-01). |

```sh
cd animacion/motor && npm install
npm run prueba                                  # reglas del motor
node herramientas/render.mjs patron01           # render + mezcla + copia a project-files
python3 revisor/revisar.py salida/patron01 --duracion 20-30 --fuente src/videos/patron01
node herramientas/ejemplos.mjs                  # ejemplos de 3 s de cada pieza
node herramientas/elenco.mjs                    # láminas del elenco
```
