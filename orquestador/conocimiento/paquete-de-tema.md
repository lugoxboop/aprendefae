# El paquete de tema y la plantilla de materia

Erwin (integrador), 9-dic-2026, encargo de Mateo. Lo leen **Jane, Gen y
Noether** antes de entregar un tema, y quien integre una materia nueva.
El revisor que aplica estas reglas es `src/materias/esquema.js`.

## La regla de fondo

Jane, Gen y Noether **entregan paquetes**; no tocan la plataforma (inicio,
tarjeta de materia, camino, ranking y ligas, panel docente, caso del día,
«Jugar en sala», navegación, «¿Te perdiste?», base de datos ni migraciones).
Si una pieza necesita una pantalla o mecánica que no existe, se le pide a
Erwin **por escrito** (issue con etiqueta `miku`): qué, para qué pieza y cómo
se comporta. Erwin la construye para todas las materias.

## Matemáticas reutilizables (Mateo, 10-dic-2026)

Precálculo, Fundamentos y Cálculo 1 sirven para otras materias y facultades
(fracciones, ecuaciones, trigonometría, figuras, funciones…). Se construyen una
vez, como piezas de Lego, para enchufarlas después sin rehacerlas:

1. **Una idea, un concepto, un dueño.** Antes de planear una idea, búscala en el
   mapa de bases (`grep -n '"<palabra>' src/bases/mapa.js`). Si ya existe en
   Fundamentos, Precálculo o Cálculo 1, **se enlaza** (`bases` o `concepto`), no
   se rehace. Ejemplo: las desigualdades de Cálculo 1 y las de Precálculo T8 son
   la misma idea; la segunda materia la enlaza.
2. **La matemática separada del cuento.** El componente hace la matemática
   (la recta, el paso a paso, el revisor); el contexto de la materia (la
   oficina de cooperación, la campaña) entra por props o por un archivo
   `contexto` del tema. Así Administración usa la misma pieza con su historia.
3. **Lo común no se copia.** Álgebra, revisor de expresiones, `Expresion`,
   `Formula`, `PasoAPaso` y gráficas se importan de donde ya están
   (`src/precalculo/comun/`, `temas/calculo-1/comun/`). Si necesitas copiar un
   archivo común a tu tema, no lo copies: pídeselo a Erwin y él lo sube a una
   casa común de matemáticas para todas las materias.
4. **Sin números de la materia dentro del componente** (fechas del curso,
   sesión del profesor, nombre de la facultad): van en `piezas.json` o en el
   texto del tema.
5. **Imágenes de Gemini, no a mano** (Mateo, 11-dic): mascotas, objetos y escenas se le piden a Gemini con
   `guia-estilo-imagenes.md` y se descargan; a mano o con código solo gráficas con datos exactos, fórmulas y tablas.

## 1. La materia: `temas/<materia>/materia.json`

Una materia nueva es **un archivo**, no código:

```json
{
  "id": "precalculo",            // igual que la carpeta, minúsculas-con-guiones
  "nombre": "Precálculo",        // ≤ 60
  "descripcion": "Una frase.",   // ≤ 200
  "tono": "violeta",             // violeta cielo ambar menta rosa indigo lima durazno
  "icono": "Sigma",              // Sigma Calculator FunctionSquare Shapes Ruler LineChart Atom BookOpen Blocks Scale
  "profesor": "Por confirmar",
  "prefijo": "pc-",              // comienzo de TODOS los ids de pieza de la materia
  "estado": "preparacion",       // preparacion | publicado
  "transversal": false,          // true solo para las que usan todas (Fundamentos)
  "facultades": ["fae"],         // a qué facultades sirve (temas/_facultades); compartir = agregar otra. Una transversal no lo lleva
  "temas": [ { "id": "factorizacion", "nombre": "Factorización", "resumen": "Una frase." } ]
}
```

Con eso la plataforma crea sola: la tarjeta en el inicio, el índice con sus
temas en orden, el camino de cada tema, el fondo de la tarjeta de resumen, la
entrada en SUBJECTS (FP, ranking y ligas, panel docente) y las etiquetas de
ítem del panel. Un tema de la lista sin paquete sale como «Próximamente».

## 2. El paquete: `temas/<materia>/<tema>/`

| Archivo | Quién | Qué |
|---|---|---|
| `plan.md` | Noether | El plan del tema (obligatorio) |
| `piezas.json` | los tres | La lista de piezas, con el formato de abajo |
| `piezas/<nombre>.jsx` | Jane, Gen, Noether | El código de la pieza que lo necesite |

**Los videos y audios nunca van al repositorio** (el revisor rechaza
.mp4/.webm/.mov/.mp3/.wav…): van a YouTube o al almacenamiento del proyecto,
y `piezas.json` solo trae el enlace.

```json
{
  "materia": "precalculo", "tema": "factorizacion", "estado": "preparacion",
  "subtemas": [ { "id": "factor-comun", "nombre": "Factor común" } ],
  "piezas": [ … ]
}
```

### Campos de cada pieza

| Campo | Todas | Regla |
|---|---|---|
| `id` | sí | empieza por el prefijo de la materia; único en TODA la plataforma; nunca se reutiliza. Convención: `pc-fac-a01-nombre` (a = Aprender, v = video, h = Hacer) |
| `tipo` | sí | `aprender`, `video` o `hacer` |
| `formato` | sí | aprender: `ficha` (la ficha del concepto del mapa, sin código) o `componente`; video: `youtube` o `almacenamiento`; hacer: `preguntas` (sin código) o `componente` |
| `nombre` | sí | ≤ 80 |
| `concepto` | sí | `materia/concepto` que exista en el mapa de bases (`src/bases/mapa.js`). Si falta, pídeselo a Erwin con el plan.md |
| `subtema` | sí | uno de `subtemas` |
| `orden` | sí | entero desde 1; su lugar en el camino; no se repite dentro de su mitad (Aprender y video juntos; Hacer aparte) |
| `bases` | sí | lista de conceptos que la pieza da por sabidos (puede ir vacía) |
| `casoDelDia`, `sala` | sí | `true`/`false`. Solo un Hacer puede ir en `true` |
| `archivo` | componente | `piezas/<nombre>.jsx`, que exista |
| `youtube` / `url` | video | id de 11 caracteres / enlace https |
| `dificultad`, `fp` | hacer | `facil` 10, `medio` 25, `dificil` 50 (la escala de la casa) |
| `items` | hacer componente | `{ "idDelItem": "texto que lee el profe" }` por cada ítem que mande al panel |
| `etapas` | hacer, opcional | 1 a 5 |
| `preguntas` | formato preguntas, o casoDelDia/sala | ≥ 3, cada una `{consigna, opciones (2 a 4), correcta (índice), retro}` |

## 3. El contrato de una pieza con código

`piezas/x.jsx` exporta por defecto un componente que recibe
`{ pieza, terminar, onFallo }`:

- `pieza`: su fila de `piezas.json`.
- `terminar({ pct, duracionMs, detalle })` al acabar. En un Aprender basta
  `terminar()`. `detalle` es `[{ item, ok, respuesta, orden }]` con los ids de
  `items`: es lo que lee el panel docente. Los FP y la pantalla de cierre los
  pone la plataforma; la pieza **no** suma FP.
- `onFallo({ item })` cada vez que el estudiante falla un ítem: alimenta el
  diagnóstico de bases.
- La cabecera, «¿Te perdiste?», Bruno y la barra inferior del botón principal
  los pone la plataforma. Para el botón principal usa
  `src/materias/BarraAccion.jsx` (deja el hueco de Bruno).
- Fórmulas: `src/mate/Formula.jsx` (KaTeX, legible a 320 px). Botones y fondo:
  `src/macro2026/comun/ui.jsx`. Nada de dependencias nuevas.
- Se comprueba a 320 y 375 px y sigue el checklist de 5 por actividad.

## 4. Revisar e integrar (lo corre Erwin)

```sh
node scripts/temas/indexar.mjs --revisar   # solo revisa: campo por campo, con la causa
node scripts/temas/indexar.mjs             # revisa y regenera src/materias/paquetes.generado.js
node scripts/temas/migracion.mjs <materia> # fila de cada Hacer en actividad_catalogo (rango 0300–0499)
npm test                                    # la prueba de la plantilla falla si algo quedó desincronizado
```

## 5. «En preparación»

Mientras `estado` sea `preparacion` (en la materia o en el paquete), solo lo
ve el equipo, entrando con `?equipo=1`. Un estudiante no ve la tarjeta y, si
escribe la dirección, vuelve al inicio. **Abrirla es un solo cambio**:
`"estado": "publicado"`, con el visto bueno de Mateo. Solo se agrega: nunca se
borran piezas con avance de estudiantes ni sus datos.

El piloto en marcha: `temas/fundamentos/` (7 fichas y «La balanza») y
`temas/precalculo/` (factorización, esperando el paquete de Noether).
