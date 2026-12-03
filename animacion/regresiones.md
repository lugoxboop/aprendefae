# Regresiones de animación

Cada vez que Mateo devuelve o corrige un video, la corrección entra aquí antes del siguiente
render. Ninguna se arregla solo en un video: cada una baja a la **skill** (lo que se lee), al
**motor** (lo que se hace solo) o al **revisor** (lo que se mide y bloquea).

Formato fijo: **qué pasó → regla → cómo se comprueba**. Columna «Va a»: dónde tiene que vivir
para que no vuelva a pasar.

> Primera tanda: todas las correcciones de Mateo a Nino (Instagram, planck.ed) del 26-nov al
> 3-dic-2026, juntadas en una sola lectura del chat del proyecto, sus hilos y la memoria.
> La armó Nino el 3-dic-2026 (14:42 Bogotá). Jane lidera lo compartido: puede reordenar, fusionar
> con las suyas o mover cada regla a su sitio en `animacion/motor/` y en el revisor.

## Lo que encontré al juntarlas: la causa de que se repitan

Tres de las correcciones que más molestaron a Mateo vuelven porque **la skill dice lo contrario**
de lo que él pidió. Un agente nuevo lee la skill, no el chat, y repite el error:

| Lo que dice hoy `animacion-instagram` | Lo que pidió Mateo | Dónde |
|---|---|---|
| «Últimos 2 segundos: … el logo de AprendeFAE y una línea de invitación». El ejemplo cierra con «AprendeFAE, link en la bio». | Solo «planck». Lo repitió varias veces (2-dic: «ya estoy chato de repetirte esto»). | skill §4.6 y §5 (en `main`) |
| «Estética Cuaderno, obligatoria en todo Reel nuevo». | Desde el 2-dic en la noche, Cuaderno es **una opción más**. | skill §4.6 |
| «Una sola voz para la marca: Brian» (en la rama de producción). En `main` dice «según tendencia». | La voz varía (26-nov). | skill §2 regla 5 y §4.3: **hay dos versiones de la skill** en ramas distintas |

**Regla madre (R00):** la skill, el motor y el revisor son la única fuente. Una corrección que
solo queda en el chat o en la memoria de un agente **no existe**. El revisor rechaza una pieza si
la versión de `regresiones.md` con la que pasó es más vieja que la vigente.

## Tabla

| # | Qué pasó | Regla | Cómo se comprueba | Va a |
|---|---|---|---|---|
| R01 | Los cierres decían «AprendeFAE», «AprendeFAE es de planck» o un eslogan. Mateo lo corrigió varias veces (1 y 2-dic). | El cierre muestra **solo el logo planck**: «p» blanca con el cuadrito azul #6F86FF sobre grafito #121418. Sin texto, sin eslogan, sin «link en la bio». | El cierre es un componente único del motor sin prop de texto. El revisor busca `AprendeFAE`, `link en la bio` y cualquier texto en los últimos 2,5 s del código de la pieza y en el último cuadro de la hoja de contacto. | skill §4.6 y §5 · motor (`Cierre`) · revisor |
| R02 | El audio «se traba, repite cositas» (1-dic). Causa: `recorta` en `tiempo.js` metía el arranque de la frase siguiente cuando el hueco era < 0,2 s. | Ningún tramo de voz se solapa con el vecino: el corte nunca pasa de la mitad del hueco entre frases. | Revisor: para todo `i`, `TRAMOS[i].a1 ≤ TRAMOS[i+1].a0`. Además, la transcripción del render no repite ningún trigrama que el guion no repita. | motor (`crearTiempo`) · revisor |
| R03 | La narración salió sin la última pregunta (heredado de Jane). | La voz completa se compara con el guion antes de animar. | `voz.mjs` compara transcripción y guion; si falta una frase, falla. El revisor lo repite sobre el render final. | revisor |
| R04 | Tono infantil (1-dic): caras de estrellitas, «¡ÑAM!», corazones, frases de cuento. «Aunque usemos perritos, no es un público de 10 años». | Tono joven-adulto, con humor de creador universitario. Prohibidos: estrellas en los ojos, corazones, onomatopeyas aniñadas, diminutivos de cuento. | Revisor: lista negra en guion y pie (`ñam`, `yupi`, `wiii`, diminutivos de una lista) y en los assets que importa la pieza (`fiesta/corazon*`, `fiesta/estrella*`). La revisión a ciegas puntúa el tono. | skill §2 · revisor |
| R05 | Se publicó dos veces «¿Cuánto cuesta faltar a clase?» (2-dic). Solo se revisó la cola de Metricool, no lo ya publicado. | Antes de programar: lo publicado de 14 días **y** lo programado. Nunca dos veces la misma pieza, el mismo archivo o el mismo pie. | `contenido/scripts/ya-publicado.mjs <pieza> "<pie>"` bloquea (archivo, título, hash). Toda pieza publicada queda en `contenido/publicados.json`. | skill `contenido-instagram` · script |
| R06 | «La regla del 72» salió aún en Cuaderno y sin las mejoras que Mateo había pedido esa misma noche (2-dic). «Pareciera que no me escuchaste». | Una corrección nueva aplica también a lo que está en cola: antes de salir, cada pieza programada vuelve a pasar el revisor vigente. | El revisor guarda en el registro de la pieza la versión de `regresiones.md` con la que pasó. Si es más vieja que la vigente, la pieza no sale hasta volver a pasar. | revisor · skill `contenido-instagram` |
| R07 | Los videos de plantilla se veían planos y simples (1-dic). «Mejor uno trabajadísimo que cinco simples». | Piso de calidad: el nivel de «Las 12 cuotas de Toby» o mejor. Profundidad (3 planos o más con paralaje), sombras de contacto y proyectadas, cámara que se mueve, un efecto de sonido en cada acción. | Revisor: cuenta capas con paralaje, verifica al menos un efecto por escena y movimiento de cámara en cada plano. La revisión a ciegas exige 8/10. | motor · revisor |
| R08 | Mateo mandó la lista de 20 principios (2-dic) y el video siguiente no los aplicó. | En cada video, los 12 principios de animación que apliquen y las leyes de UI llevadas a video: una idea por pantalla (Hick), 7 elementos como mucho (Miller), algo nuevo cada 0,4 s o menos en los primeros 3 s (Doherty), entradas de 0,2 a 0,3 s, lo repetido (logo, subtítulos) se anima poco. | Motor: los principios son funciones del motor, no de cada pieza (`estira`, `anticipa`, `sigue`, `entraSale`, `arco`, pose a pose). Revisor: mide el cambio entre cuadros cada 0,4 s en 0–3 s y la duración de cada entrada. | motor · revisor |
| R09 | Para explicar conceptos funcionaba el «desmenuzado» y Mateo pidió mantenerlo (2-dic). | Conceptos con el formato **problema → pasos simples → «Felicidades, has creado X» → para qué sirve y cómo se llama cada parte**. | Revisor de guion: si la pieza explica un concepto, el guion tiene la frase «Felicidades» y una escena posterior que nombra las partes. | skill §4.1 |
| R10 | Los efectos de papel (paso de hoja) molestaban (2-dic). | La voz manda, la música acompaña y los efectos van por debajo. | Revisor con ffmpeg: voz entre −16 y −12 LUFS a corto plazo; cada efecto con su pico al menos 6 dB por debajo de la voz; la música baja 8 dB o más mientras hay voz. | motor (ganancias por defecto) · revisor |
| R11 | Cuaderno pasó a obligatoria (1-dic, 22:28 Bogotá) y luego a opción (2-dic, 20:56). La skill quedó con la versión vieja. | Las estéticas son **pieles** sobre el mismo motor. Ninguna es obligatoria; se varían. | La skill lista las pieles disponibles sin marcar ninguna como única. | skill §4.6 |
| R12 | Un freno inventado: el coordinador detuvo un Reel anime por una «regla» que Mateo no había dicho (1-dic). | Referencias y personajes de anime y cultura pop están permitidos (Saiyajin, «más de 9.000»). Nadie inventa reglas que Mateo no dijo. | Ninguna (es de criterio). Queda escrito en la skill para que el revisor no lo marque como falla. | skill §2 |
| R13 | La voz fija de Brian (26-nov): Mateo pidió variar entre voces en tendencia, con voces de mujer. | La voz varía por pieza entre las de confianza (`contenido/voz.json`), siempre del plan Creator, y se anota cuál usó. | `voz.mjs` rota la voz; el registro de la pieza la anota. | skill §2 y §4.3 (unificar las dos versiones) |
| R14 | Cierres con «comenta PALABRA» y «escríbenos CAPACITACIÓN» (29-nov): Instagram los castiga y por ahora no vendemos. | Cierres permitidos: «Mándaselo a…», una pregunta abierta, «Guárdalo», «Parte 2 mañana» (solo en series). | Revisor: lista negra en guion y pie (`comenta`, `escríbenos`, `por DM`, `link en la bio`). | skill §3 y §4.1 · revisor |
| R15 | «Cuando el perrito cierra los ojos… falta cosas» (26-nov). | Las mascotas están vivas: parpadean cada 2,5 a 4 s, respiran, cambian de expresión por escena y mueven la boca con la voz. | Revisor: en el registro de la pieza, cada mascota en cuadro tiene parpadeo y su boca cambia mientras hay voz. | motor (personaje) · revisor |
| R16 | El 33-43 % se iba en los primeros 3 s (29-nov, primer corte de métricas). | Gancho en el segundo 1: pregunta, contradicción o imagen rara, a la vez en voz, subtítulo e imagen. Nada de fundido de entrada ni logo al inicio. | Revisor: el cuadro 0 ya tiene texto y movimiento; la voz empieza antes de 0,3 s. | skill §3 · revisor |
| R17 | Las orejas giraban desde el centro y se despegaban de la cabeza (heredado de Jane). | Cada pieza gira desde su unión: orejas desde la base, con tope de 5° (8° en el perro). | Motor: el pivote es parte de la definición del personaje, no de cada pieza. | motor |
| R18 | El primer intento fueron personajes flotando sobre la nada con voz de máquina (heredado de Jane). | Siempre un mundo con piso, sombra y profundidad; voz humana del plan Creator. | Revisor: toda mascota tiene sombra de contacto; la revisión a ciegas lo puntúa. | motor · revisor |
| R19 | La interfaz de Instagram tapa los bordes. | Subtítulos, cifras y caras dentro de la zona segura de 1080×1920: 250 px arriba, 420 abajo, 140 a la derecha. | Revisor: cuadros con la plantilla de zonas (`ZONAS=1 node cuadros.mjs`). | revisor |
| R20 | El 2-dic no salió ningún video: no había un turno diario programado. | Toda producción diaria depende de una tarea programada que existe y se comprueba cada mañana. | Revisión de la tarea programada al empezar el turno. | skill `contenido-instagram` (no es de animación) |

## Fuera de la animación (quedan en `contenido-instagram`)

- **No sacar conclusiones con pocos videos** (1-dic): exploración hasta 100 videos o más, guiándose
  por lo que funciona a otros creadores. No concentrarse en dilemas A/B.
- **5 videos diarios sin bajar el nivel** (1-dic) y publicar apenas estén listos.
- **Meta actual: seguidores**, no ventas (29-nov). Colabs en pausa.

## Cómo se agrega una regresión

1. Mateo devuelve o corrige algo.
2. Se escribe aquí la fila nueva con su número, en el mismo turno.
3. Se baja a donde dice «Va a» (skill, motor o revisor) **antes** del siguiente render.
4. Las piezas en cola vuelven a pasar el revisor (R06).
