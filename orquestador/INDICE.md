# Índice del canon — AprendeFAE

Mapa corto de TODO el material del repositorio: dónde está cada cosa, qué
contiene y cuándo leerla. **No es un resumen**: es la primera parada para no
abrir archivos a ciegas.

**Orden de lectura (regla k del protocolo): primero este índice → luego el
buscador (`node scripts/canon.mjs "<término>"`) → y solo al final abrir el
archivo, y solo si vas a editarlo.** Quien cree, mueva o renombre un documento
**actualiza su línea aquí en el mismo cambio**.

Última actualización: 2026-12-10 (Erwin).

---

## Núcleo que se carga solo
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `CLAUDE.md` (raíz) | Índice para agentes: quién eres, qué cargar, células, reglas que no se negocian, dónde está cada cosa | Se carga solo en toda sesión; no hay que abrirlo aparte |
| `README.md` (raíz) | Presentación del repositorio | Primera vez en el repo |

## Protocolos y reglas
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/conocimiento/protocolo-de-eficiencia.md` | Reglas a–p de ahorro de tokens, interfaz, herramientas y evidencia visual (buscar antes de abrir, una pasada, estado en el repo, índice y bitácora, ingeniería de contexto, guía web moderna, herramientas oficiales, y nada de «listo» en lo visual sin video a 320/375) | Antes de empezar a trabajar; es la vara de cómo se gasta |
| `orquestador/conocimiento/decisiones.md` | Decisiones ya cerradas, para no reabrirlas | Antes de proponer algo que suene a ya decidido |
| `orquestador/conocimiento/nocturno.md` | Trabajo nocturno y «mapa de choques»: quién toca qué archivo, rangos y ramas | Antes de tocar un archivo compartido |
| `orquestador/conocimiento/cola-de-tareas.md` | La cola de tareas de Mateo (Issues con `cola-mateo`, prioridad y estado) y el turno automático cada 5 h: cómo se anota una orden, cómo la toma el turno, qué es irreversible | Al anotar una orden de Mateo o al correr el turno |

## Calidad y enganche
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/conocimiento/kit-de-calidad.md` | Kit de Estándar de Calidad, texto literal (D1–D9) | El auditor, al dar nivel |
| `orquestador/conocimiento/kit.md` · `kit.md` (raíz) | Kit resumido | Consulta rápida de una dimensión |
| `orquestador/conocimiento/enganche.md` | La barra de enganche (E1–E12): qué hace que una pieza enganche | Diseño y pedagógico, al crear una pieza |
| `orquestador/conocimiento/preguntas-claras.md` | Cómo se redacta una pregunta/explicación que se entienda (nombres nunca se cambian, toda pregunta es del tema, plantilla rol→situación→datos→pregunta, prueba en frío) | Gen, Jane y Noether, al escribir o corregir preguntas |
| `orquestador/conocimiento/calidad/` | Notas de calidad puntuales (b5, c7) | Solo si se nombran |

## Marca y diseño
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/conocimiento/marca-planck.md` | Kit de marca Planck (color, tipografía, logo) | Diseño, landing, UI |
| `orquestador/conocimiento/guia-estilo-imagenes.md` | Flujo + guía de estilo fija para las imágenes que Gen y los generales (Miku, Erwin, Magno) piden a Gemini (paleta, trazo, fondo; mascotas por partes; descripción bloqueada por personaje) | Antes de pedirle una imagen a Gemini |

## Contenido de Contabilidad (la materia)
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/conocimiento/fuente.md` | La fuente de Contabilidad (el libro): de dónde sale el contenido | Pedagógico, al escribir una actividad |
| `orquestador/conocimiento/vocabulario/contabilidad.md` | Los términos de contabilidad | Al redactar o corregir términos |
| `orquestador/conocimiento/mapas/` | Mapas por tema (t3 ingresos-gastos, t4 efectivo, t5 activos financieros, t7 inventarios, e5 banco) | Al planear un tema |
| `orquestador/conocimiento/registro-cifras-construidas-*.md` | Cifras ya medidas (PM instrumentos, T7): no recalcular | Antes de volver a calcular una cifra |

## Gestión de Proyectos (la materia, PMBOK V6)
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/conocimiento/gestion-proyectos/plan.md` | Plan con casillas, dónde vive cada cosa (esqueleto, espacios, vista previa) y cómo se publica | Jane, Gen o quien construya, antes de tocar la materia |

## Logística (la materia, desde el 1-dic-2026)
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/conocimiento/logistica/plan.md` | Brief de arranque: dónde vive cada cosa, los 7 módulos, la estética fija (ámbar, «la ruta del producto») y las casillas | Gen, Jane o quien construya, antes de tocar la materia |

## Privacidad y datos personales
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/conocimiento/privacidad/cookies-sic.md` | Inventario de cookies/almacenamiento, brechas ante la SIC (Ley 1581) y plan | Antes de tocar cookies, autorización de datos, política o analítica |

## Matemáticas: lo compartido (Célula A, desde el 9-dic-2026)
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/conocimiento/bases/mapa-de-bases.md` | Mapa de bases (prerrequisitos en datos), Fundamentos, botón «¿Te perdiste?», forma de un nodo y cómo se etiqueta una pieza | Noether, Gen o Jane antes de etiquetar una pieza de matemáticas o tocar el mapa |
| `orquestador/conocimiento/paquete-de-tema.md` | El paquete de tema (`temas/<materia>/<tema>/`: plan.md, piezas.json, piezas/) y la materia por plantilla (materia.json): campos, reglas del revisor, contrato de una pieza con código, «en preparación» | Jane, Gen o Noether antes de entregar un tema; quien integre |
| `orquestador/conocimiento/nueva-materia.md` | Checklist de integración de una materia o tema nuevo (revisor, inicio, camino, FP, panel, caso del día, sala, «¿Te perdiste?», video a 320/375) | Erwin, en cada integración |
| `orquestador/conocimiento/materias-y-facultades.md` | Estructura de facultades y materias en planck.com.co: facultad fija, materia ↔ varias facultades, transversales (Fundamentos), ranking/ligas por facultad, y el vocabulario de Mateo («crea/abre/comparte [materia] para/en/con [facultad]») | Erwin, al crear/abrir/compartir una materia o facultad |
| `orquestador/conocimiento/linea-de-produccion.md` | La línea de producción de materias: buzón en Drive, cola con etapas por tema (Erwin→Noether→Jane+Gen→Erwin), turnos cada 2 h, cortes de tokens, tablero y el único mensaje final a Mateo | Al montar o correr la línea de producción; los 4 agentes y Erwin |
| `orquestador/conocimiento/linea-tecnica.md` | Cómo funciona por dentro: buzón por el conector de Drive, rama `cola` (estado por etapa y pieza), `scripts/cola/turno.mjs` (NADA/TRABAJO), `marcar.mjs` (guardado por pieza), tablero, plantilla de las tareas programadas y lo previsto del panel docente | Cada turno de la línea (Erwin, Noether, Jane, Gen) y al tocar `scripts/cola/` |

## Temas de matemáticas (arquitecto: Noether)
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `temas/sistema-visual.md` | Estética común de Jane, Noether y Gen: colores con significado, **color fijo por término** (medido), KaTeX a 320 px, movimiento estilo Manim, mascotas fieles, componentes compartidos y vocabulario | Antes de producir cualquier pieza de un tema de matemáticas |
| `src/precalculo/` · `/piloto-precalculo/` | Los 19 Aprender del piloto (F1–F11 y bases B0–B7) y sus piezas comunes (fórmula KaTeX, expresión animada, paso a paso, respuesta abierta, ficha, baldosas, balanza). Vista previa solo en desarrollo; `catalogo.js` trae id y etiqueta de cada pieza; recorrido medido en `scripts/precalculo/recorrido.cjs` | Al construir o revisar un Aprender de matemáticas |
| `temas/precalculo/factorizacion/plan.md` | Plan del tema piloto: ideas F1–F11, qué confunde, formato por idea, errores típicos, cadena de bases B0–B7 hasta «qué es una igualdad», actividades de Gen y orden | Jane, Gen o Noether, antes de producir algo de factorización |

## Material pesado (buscar, casi nunca abrir entero)
| Carpeta | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/conocimiento/paquetes/` (214) | Paquetes de material por actividad | Solo el que te toca, vía buscador con `--todo` |
| `orquestador/conocimiento/fichas/` (20) | Fichas de actividades ya exprimidas | La de tu pieza |
| `orquestador/conocimiento/revisiones/` | Revisiones con capturas (decoración, panel docente, t3, t4, volumen, sidebar-cuenta, tienda-rpg) | Solo la revisión nombrada |

## Prompts maestros y roles
| Carpeta | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/conocimiento/prompts/` (7) | Prompts maestros v1 (construcción, auditores, pedagógicos, diseñadores, panel docente, aprender-secuencia, logitos) | Fuente de las skills; normalmente la skill se carga sola |
| `orquestador/conocimiento/roles/` (5) | Definiciones de rol (células, compilación, gen, levi, xeno) | Al capacitar o revisar un rol |
| `.claude/skills/gen-disenador-actividades/` | Skill de **Gen**, el diseñador de **actividades (los Hacer)**: convierte un tema en actividades lúdicas y muy visuales; incluye las mecánicas de matemáticas (respuesta abierta, encuentra el error, práctica mezclada, ejemplos que se retiran) | Al diseñar o rediseñar actividades |
| `orquestador/conocimiento/jane/entrega-de-gen.md` | Traspaso de Gen a Jane y Noether (9-dic): todos los Aprender que llevaba Gen (Macro, GP, Logística), su estado y el contrato Aprender ↔ Hacer | Jane o Noether, antes de tocar un Aprender de esas materias |
| `.claude/skills/jane-aprender-animaciones/` | Skill de **Jane**, directora de **Aprender y animación**: microvideos con narrador y mascotas que actúan, escenas interactivas (Remotion/Manim), con la guía de estilo | Al hacer Aprender, animaciones o microvideos |
| `.claude/skills/noether-aprender-interactivos/` | Skill de **Noether** (dorado), director de los **Aprender que NO son video** (explicaciones interactivas, simuladores, ejemplos resueltos, fichas) y **arquitecto de cada tema** (arma el `plan.md`); trae las 10 reglas de matemáticas | Al llegar un tema nuevo, un Aprender interactivo o un simulador |
| `.claude/skills/erwin-integrador/` | Skill de **Erwin**: coordinador de la Célula A, dueño de lo compartido e **integrador y dueño de la estructura de facultades y materias**; mete a la página el contenido de Jane, Gen y Noether | Al integrar un tema, o crear/abrir/compartir materias o facultades |
| `.claude/skills/contenido-instagram/` | Skill de **Nino**, el **agente de contenido de Instagram** (marca): investiga tendencias, propone ideas, produce y publica Reels/carruseles/historias con las mascotas, todo por API | Al trabajar el contenido o las redes de AprendeFAE |
| `.claude/skills/animacion-instagram/` | Manual técnico de animación para Instagram (lo escribió Jane): formatos, zonas seguras, guion, voz Brian por API, Remotion, sonido, render y mascotas | Al producir cualquier pieza de Instagram (la usa Nino) |
| `orquestador/conocimiento/herramientas.md` | Las herramientas y sondas de la casa (qué mide cada una) | Antes de medir |
| `orquestador/conocimiento/herramientas-de-sesion.md` | Cómo instalar Graphify (mapa del código) y los complementos (Agent Skills, Ponytail) en una sesión de código | Un agente de código, una vez; y para consultar el mapa del código |

## El orquestador (código)
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/README.md` | Qué automatiza el orquestador (Gen → Levi → Xeno → compilación) | Al tocar ese flujo |
| `orquestador/src/` (14) | Código del orquestador (clave, conocimiento, herramientas, intérprete, registro, roles) | Al editarlo |

## Estado y memoria de los agentes
| Carpeta | Qué contiene | Cuándo leerlo |
|---|---|---|
| `orquestador/estado/<general>.md` | Estado por general: una línea por encargo (terminado / en curso / bloqueado). Hora real de Bogotá | Miku, para saber si un general se detuvo |
| `orquestador/traspasos/<agente>.md` | Traspaso al cambiar de chat | Al retomar en un chat nuevo |
| `orquestador/memoria/<agente>.md` | **Bitácora** (regla l): quién soy, en qué estoy, decisiones, pendientes y lo aprendido que no hay que repetir | **El agente, al empezar cualquier chat, antes de hacer nada** |

---

### Cómo mantener este índice
- Un documento nuevo, movido o renombrado: actualiza su línea **en el mismo
  commit**. Si un archivo quedó sin uso o duplicado, no lo borres: márcalo
  `(obsoleto)` aquí.
- Es un índice, no un resumen: una línea por archivo o por carpeta. Si crece de
  ~150 líneas, agrupa carpetas en vez de listar archivo por archivo.

## Cálculo 1 · GRI (arquitecto: Noether)
| Archivo | Qué contiene | Cuándo leerlo |
|---|---|---|
| `temas/calculo-1/plan-curso.md` | Plan del curso del profesor Arbeláez (FI302I): 11 temas en su orden, fuente (Stewart), colores de cálculo (entrada/salida/pendiente/constante), mascotas fieles, cadena de bases, lotes y preguntas a Mateo | Jane, Gen, Noether o Erwin antes de producir o integrar algo de Cálculo 1 |
| `temas/calculo-1/<tema>/plan.md` | Plan de cada tema: ideas, qué confunde, formato, errores típicos, bases, Hacer de Gen y orden | Antes de producir una pieza de ese tema |
