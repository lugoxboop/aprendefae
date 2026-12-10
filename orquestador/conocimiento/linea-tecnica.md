---
id: linea-tecnica
titulo: Línea de producción de materias — cómo funciona por dentro
procedencia: decidido
---

# Línea de producción: la parte técnica (Erwin, 10-dic-2026)

El porqué y las reglas están en `linea-de-produccion.md`. Aquí, **cómo se usa**:
buzón, cola, script de turno, guardado por pieza, tablero y las tareas
programadas. Lo construyó Erwin; los turnos de Noether, Jane y Gen los programa Miku
con las plantillas del final.

## 0. Las piezas, de un vistazo

| Pieza | Dónde | Quién escribe |
|---|---|---|
| Buzón (material) | Drive privado «Planck · Entrada» (`1GrBtkQsM5atBXp60UL65okxdBVOaYGFz`) | Mateo (y luego el panel docente) |
| Cola (estado) | rama **`cola`** del repo: `ordenes/<orden>/orden.json` + `etapas/<clave>.json` | solo `scripts/cola/marcar.mjs` |
| Tablero | `TABLERO.md` en la rama `cola` — <https://github.com/lugoxboop/aprendefae/blob/cola/TABLERO.md> | se regenera solo en cada marca |
| Tarjeta de la orden | Issue con `cola-mateo` (la cola de siempre) que enlaza el tablero | Erwin |
| Modelo (etapas, dependencias) | `src/cola/linea.js` (+ pruebas) | Erwin |
| Script de turno | `node scripts/cola/turno.mjs <agente>` | — |

**Por qué una rama aparte:** guardar por pieza no puede depender de un PR con CI
(minutos y tokens por casilla). La rama `cola` es huérfana, pesa KB, no dispara
CI ni despliegue y **solo** guarda estado. Cada etapa es un archivo con un solo
dueño, así que dos agentes nunca chocan; si dos suben a la vez, `marcar.mjs`
reintenta solo.

## 1. El buzón: cómo se lee sin que el material llegue al repo

- **Primero el conector de Google Drive** (funciona en las tareas programadas en la
  nube, sin el computador de Mateo): `search_files` con
  `parentId = '<carpeta>'`, y `read_file_content` (PDF, Word, Docs, txt) para leer.
  Por eso las tareas programadas de la línea se crean **con el conector «Google
  Drive»**.
- **Si el conector falla:** el navegador de los agentes (Claude in Chrome, perfil de
  la cuenta lugox173) en la URL de la carpeta. Reintentar 2 veces; si sigue, el
  turno termina y lo intenta el siguiente (no se marca nada).
- **Prohibido** copiar el material al repo (es público), a un PR, a un issue o a la
  rama `cola`. Si hace falta un archivo local (convertir un .docx), va a `/tmp` y se
  borra al terminar. Lo que sí sube: el **plan** con palabras propias, citando la
  carpeta por su id.
- Mateo pide una materia creando **«[Materia] — [Facultad]»** dentro del buzón (la
  facultad por nombre o sigla: «FAE», «Gobierno», «GRI»…), con el sílabo y, si
  quiere, `notas.txt`. Llega escrito como sale del celular («Precalculo- gobierno y
  relaciones»): `node scripts/cola/carpeta.mjs "<nombre>"` lo lee (último guion,
  sin tildes, facultad por id, sigla o comienzo del nombre) y `marcar.mjs nueva
  --titulo "<nombre>" --carpeta <id> --llegada <createdTime>` lo usa. Se registran en
  el orden en que se crearon las carpetas.

## 2. Las etapas y sus dueños (por tema)

| Etapa (clave) | Dueño | Se abre cuando… |
|---|---|---|
| `_materia.alta` | Erwin | llega la orden |
| `<tema>.plan` | Noether | alta hecha y el plan del tema anterior hecho |
| `<tema>.aprender` | Noether | su plan y el plan del **siguiente** tema hechos (cadena) |
| `<tema>.videos` | Jane | su plan hecho |
| `<tema>.actividades` | Gen | su plan hecho (**no** espera los Aprender) |
| `<tema>.alinear` | Gen | sus actividades y los Aprender del tema hechos |
| `<tema>.integrar` | Erwin | aprender + videos + alinear del tema hechos |
| `_materia.cierre` | Erwin | todos los temas integrados |
| `_materia.aviso` | Erwin | cierre hecho → el **único** mensaje a Mateo |

Una sola orden ocupa la línea: la activa más antigua (`nueva` o `en-curso`). Las
demás esperan aunque un agente esté libre. Al mandar el aviso, la orden pasa a
`esperando-visto-bueno` y la siguiente entra sola.

## 3. El turno de cada agente (barato)

```sh
node scripts/cola/turno.mjs <erwin|noether|jane|gen>
```

- `NADA …` (código 0): **termina el turno ahí**, sin leer nada más.
- `TRABAJO …` (código 10): lista de etapas tuyas, en orden, con la pieza donde
  retomar («retoma en «F4» (3/11)»).
- `ERROR …` (código 1): sin red o sin rama; termina, lo reintenta el siguiente turno.
- Erwin recibe además `BUZON …`: hace **una** consulta al buzón (carpetas hijas) y
  compara con las ya registradas.
- **Órdenes en paralelo y etapas en pausa** (Mateo, 10-dic): la línea trabaja la
  orden más antigua, y además las que Erwin marca con
  `marcar.mjs orden <id> --paralela si`. Con `--pausa videos` nadie toma esa etapa
  en esa orden e `integrar` no la espera (se completa al quitar la pausa con
  `--pausa ninguna`). Un `TRABAJO` puede traer varias órdenes: empieza por la primera.

## 4. Guardado por pieza (contra los cortes de tokens)

Al abrir una etapa, el dueño la parte en **piezas** (un Aprender, un video, una
actividad, una sección del plan…). Después de **cada** pieza:

1. Sube lo hecho a su rama de trabajo `linea/<orden>/<tema>-<etapa>` (commit + push).
2. Marca la casilla: `node scripts/cola/marcar.mjs pieza <agente> <orden> <clave> <pieza> --ref "<rama>@<sha>"`.

Si el corte llega a mitad, solo se pierde la pieza en curso; el turno siguiente ve
«retoma en …» y sigue ahí. Al marcar la última, `terminar` cierra la etapa (y abre
las siguientes para los demás). La etapa se entrega como **PR a `main`** en
`temas/<materia>/<tema>/` (formato de `paquete-de-tema.md`), «sin publicar»; Erwin
lo fusiona en `integrar`.

```sh
node scripts/cola/marcar.mjs empezar  noether 0001-precalculo-fae racionales.plan --piezas "ideas|Ideas y qué confunde;errores|Errores típicos;orden|Orden y formatos"
node scripts/cola/marcar.mjs pieza    noether 0001-precalculo-fae racionales.plan ideas --ref "linea/0001-precalculo-fae/racionales-plan@a1b2c3d"
node scripts/cola/marcar.mjs decision noether 0001-precalculo-fae racionales.plan "sin ejemplos del profesor: tomo Stewart §1.4"
node scripts/cola/marcar.mjs terminar noether 0001-precalculo-fae racionales.plan
```

**Dudas:** lo reversible se decide y se anota con `decision` (sale en el tablero y
en el mensaje final). **`bloquear` solo para lo crítico** (irreversible, o un
material sin el cual es imposible seguir); en ese caso el agente sigue con lo demás
y Erwin le escribe a Mateo una línea.

## 5. Lo que hace Erwin en cada etapa suya

- **Detectar:** carpeta nueva en el buzón → `marcar.mjs nueva --materia <id> --nombre … --facultad <id> --carpeta <idDrive> --titulo "<nombre de la carpeta>"`,
  tarjeta `cola-mateo` (enlace al tablero, sin material) y `marcar.mjs orden <orden> --issue <n> --estado en-curso`.
- **Alta:** lee el sílabo; crea o comparte la materia en la facultad (`materias-y-facultades.md`; si la facultad no existe, la crea) **en preparación**, con la lista de temas en `materia.json`; `marcar.mjs temas …`; PR a `main` y fusión con CI verde (es reversible: no se ve).
- **Integrar:** la lista de `nueva-materia.md`, con video a 320/375 y verificador distinto.
- **Cierre:** recorrido completo a 320 y 375 px con `?equipo=1&facultad=<la suya>` y con `?equipo=1&facultad=<otra>` (y, si el ingreso de Magno ya da cuentas de prueba por facultad, con esas), video del recorrido, verificador: PASA.
- **Aviso:** el mensaje único de `linea-de-produccion.md` §4, con la lista de decisiones del tablero; la orden pasa a `esperando-visto-bueno`. Con el sí de Mateo: «abre [materia] en [facultad]» y `--estado publicada`.
- **Retraso:** si el límite semanal frena una materia más de 3 días, una línea a Mateo.

## 6. Las tareas programadas (cada 2 h, 7 a. m.–11 p. m. Bogotá)

Expresión: `CRON_TZ=America/Bogota 7 7-23/2 * * *` (7:07, 9:07 … 23:07), cada una
**persistente** (tarea programada del proyecto, no un cron de sesión) y con el
conector **Google Drive**. La de Erwin ya existe. Plantilla para Noether, Jane y Gen
(Miku cambia el nombre y la skill):

> Turno de la línea de producción de materias — **<Agente>** (skill `<skill>`).
> Repo lugoxboop/aprendefae (público: nunca subir material del Drive). 1) Corre
> `node scripts/cola/turno.mjs <agente>`. Si imprime NADA o ERROR, termina sin hacer
> nada más y sin escribirle a nadie. 2) Si imprime TRABAJO: lee tu bitácora
> (`orquestador/memoria/<agente>.md`) y `orquestador/conocimiento/linea-tecnica.md`;
> toma la PRIMERA etapa de la lista y retoma en la pieza indicada. Lee el material
> de la carpeta de Drive con el conector de Google Drive. Después de CADA pieza:
> push a tu rama `linea/<orden>/<tema>-<etapa>` y `node scripts/cola/marcar.mjs pieza …`.
> Dudas reversibles: decide y anota con `marcar.mjs decision`. No le escribas a Mateo.
> Al cerrar la etapa: PR a main en `temas/<materia>/<tema>/` (sin publicar) y
> `marcar.mjs terminar`. Sigue con la siguiente etapa de la lista mientras haya
> presupuesto.

## 7. Previsto, sin construir: el buzón desde el panel docente (la fábrica de Fermi)

La orden ya guarda su procedencia en `origen.tipo` (`drive` hoy; `canon` para una
materia sin sílabo, como Precálculo). Cuando el panel docente reciba material de un
profesor: lo guarda en almacenamiento **privado** (Supabase Storage, carpeta por
envío) con una fila `buzon_envios` (materia, facultad, profesor, notas, estado), y el
turno de Erwin añade esa consulta junto a la del Drive. La orden nace con
`origen: { tipo: "panel-docente", envio: <id> }` y desde ahí sigue exactamente
igual. Nada de esto cambia la cola ni las etapas.
