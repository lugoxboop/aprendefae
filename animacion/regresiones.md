# Regresiones de animación

Cada corrección que Mateo ha hecho a un video, una sola vez y para siempre:
**qué pasó → regla → cómo se comprueba**. Ninguna corrección se arregla solo en un video:
la regla vive en la skill `animacion-motor` y la comprobación en el motor (lanza error), en las
pruebas (`npm run prueba`) o en el revisor (`revisor/revisar.py`, PASA / NO PASA).

Reunidas el 3-dic-2026 de todos los hilos del proyecto (encargo «Miku 1.0»).

| # | Qué pasó | Regla | Cómo se comprueba |
|---|---|---|---|
| R-01 | Se publicó el primer video (PR 760) sin que Mateo lo viera; y quedó publicado un video de prueba (el mango de Toby). | Nada visible a estudiantes sin que Mateo apruebe **ese archivo exacto**. Cualquier cambio después (voz, render, un cuadro) se le vuelve a mostrar. Las piezas de prueba no se publican. | `node herramientas/aprobado.mjs video.mp4` compara la huella sha256 con `animacion/aprobados.json`; sin huella, no se publica ni se fusiona. |
| R-02 | Videos sin fondo: mascota sobre color plano. | Fondo en capas con profundidad: mínimo 3 a distinta velocidad. | Revisor «capas» (≥ 3 profundidades distintas declaradas en la escena y dibujadas con `<Capa p>`). |
| R-03 | Voz robótica (Kokoro). Además, la voz del plan gratis no daba licencia comercial. | Solo voz humana de ElevenLabs (Brian, `eleven_v3`), pedida por `pedido.json` y anotada en `registro-eleven.md`. Una sola voz para la plataforma. | Revisor «voz»: el id de la voz existe en `sonido/narraciones/` y en el registro. |
| R-04 | Videos sin historia ni situación concreta. | Mascota con nombre y objetivo, gancho, complicación (tropiezo) y el concepto nombrado **después**. | Revisor «felicidades»: «Felicidades» una vez y el término exacto nombrado después. La historia va escrita en la cabecera de `escena.js`. |
| R-05 | Videos aburridos: personajes tiesos, cuadros quietos. | Ningún personaje quieto más de 0,5 s (respira, se balancea, parpadea solo). Cambio de plano, pose o cámara cada 2-3 s. | Prueba `R-05` (el rig siempre se mueve) + revisor «quieto» (píxel propio de la mascota descontando la cámara, y rig) y «cambios» (hueco ≤ 3 s). |
| R-06 | Videos sin sonido o con pocos efectos. | Un efecto propio por acción; al menos uno cada 3 s. | Revisor «sonido»: arranques medidos en la pista de efectos, hueco ≤ 3 s. |
| R-07 | Las orejas giraban desde la punta, se balanceaban de más y se despegaban de la cabeza. | Toda pieza gira desde su articulación (orejas desde la base) y el muelle tiene tope por especie. | Prueba `R-07` (pivote en la base, ángulo ≤ base + tope) + lámina de poses. |
| R-08 | Los ojos se deslizaban al parpadear (se escalaban desde el lugar equivocado). | El parpadeo no escala ni mueve el ojo: lo tapa un párpado recortado a la forma del ojo. | Así está dibujado en `pieles/Personaje.jsx`; se ve en el ejemplo `secundario`. |
| R-09 | GP-08 a GP-68 parecían diapositivas: tarjetas y una mascota pequeña y quieta. | La mascota ocupa al menos ¼ del alto y actúa. | Revisor «tamaño» (≥ 90 % de los cuadros con la mascota ≥ 480 px de alto). |
| R-10 | Fondo borroso y fijo detrás de tarjetas. | El fondo se mueve con la cámara en parallax; nada de fondo fijo. | Revisor «capas» + cámara del motor (`crearCamara`, deriva suave siempre). |
| R-11 | Movimiento mecánico, a velocidad constante. | Prohibido el movimiento lineal en personajes; la curva por omisión es «rebote». | El motor **lanza** `MovimientoLineal` al construir el canal (prueba `R-11`) + revisor «lineal» (0 usos de `lineal`, `interpolate(` o `linear` en el video). |
| R-12 | Desplazamientos en línea recta, como fichas. | Los personajes se mueven en arcos. | El motor pone arco solo y **lanza** `TrayectoRecto` si alguien pide `arco: 0` (prueba `R-12`). |
| R-13 | Los personajes salían disparados sin preparar el movimiento. | Anticipación antes de cada desplazamiento. | El motor la agrega sola (prueba `R-13`); las poses de una vez (saltar, caer, sorprenderse) la traen adentro. |
| R-14 | Faltaba sombra en el piso. | Sombra para cada personaje y objeto, que se achica al subir. | Automática en `<Personaje>` y `<Cosa>`: no hay forma de dibujar uno sin sombra salvo `sombra={false}` explícito. |
| R-15 | Videos que arrancaban con intro o logo. | Gancho en el primer segundo: la imagen o el dilema más fuerte. | Revisor «gancho» (movimiento > 0,4 en el primer segundo y efecto antes de 0,6 s). |
| R-16 | Cuadros estáticos de más de 2 s. | Ningún cuadro completo quieto más de 2 s. | Revisor «estático». |
| R-17 | Faltaba que el video retara al estudiante. | Pausa que reta: «¿A o B?» con cuenta regresiva corta y la música callada. | Revisor «reto» + `<Reto>` del motor. |
| R-18 | Finales que se cortaban sin cierre. | Final en bucle: el último cuadro empalma con el primero. | Revisor «bucle» (diferencia entre primer y último cuadro ≤ 14 niveles). |
| R-19 | Efectos más fuertes que la voz. | Voz a -18 LUFS, mezcla final a -16; efectos ≥ 6 dB bajo la voz; música -21 dB bajo la voz y -12 en pausas. | `audio/mezcla.py` lo aplica; revisor «lufs» y «fondo» lo miden. |
| R-20 | Subtítulos pequeños o tapados por la interfaz de Reels/TikTok. | Subtítulos grandes dentro de la zona segura y sin tapar la cara de la mascota. | Revisor «subtítulos». |
| R-21 | Audio de origen dudoso. | Solo audio libre de derechos o generado por nosotros (ElevenLabs), con su origen anotado. | `audio/pista_fx.py` solo busca en `sonido/efectos/` y `public/sfx/`; la música sale de `sonido/musica/` (CC0, registrada). |
| R-22 | Formato «Felicidades» mal aplicado. | Problema → «haces esto» → «y esto otro» (cada pieza con nombre y sonido) → tropiezo → «Felicidades, has creado [término exacto]» → para qué sirve. | Revisor «felicidades». |
| R-23 | Videos sin fuente. | Cada video cita libro y sección o páginas. | Revisor «fuente» (`FUENTE` en `escena.js`). |
| R-24 | Videos que no respondían a las actividades. | Cada video se ata a su Hacer (la actividad de Gen). | Proceso: el enlace va en la cabecera de `escena.js` y en el PR. |
| R-25 | Contenido de Instagram (Nino) mezclado con el de Aprender. | Instagram enseña a animar y vende la marca; los Aprender enseñan el tema. Mismo motor, distinto contenido. | Proceso; cada uno con su skill (`animacion-instagram` y `jane-aprender-animaciones`) sobre `animacion-motor`. |
| R-26 | Una tarjeta salió en la primera vez que se dijo una palabra repetida, no en la que tocaba. | Una palabra repetida se ancla diciendo **cuál** (`V.w("vitrina", 2)`). | El motor **lanza** `PalabraAmbigua` (prueba `R-26`). |
| R-27 | La voz se cortaba al final. | La última palabra termina al menos 0,15 s antes del final. | Revisor «cola». |
| R-28 | Los mp4 quedaban solo en el contenedor y se perdían. | Todo render se copia a `/mnt/project-files/animacion/<video>/`. | `herramientas/render.mjs` lo hace siempre. |
| R-29 | Muchos videos simples en vez de pocos muy trabajados. | Calidad antes que cantidad: el patrón aprobado es el piso. | Revisor completo en PASA + mirar la hoja de contactos antes de mostrar nada. |
| R-30 | Escenas que se repetían igual de un video a otro. | El motor se comparte, la puesta en escena no: cada video tiene su historia, su fondo y sus acciones. | Proceso (revisión de la hoja de contactos). |
| R-31 | Dos efectos de ElevenLabs («sello» y «etiqueta») llegaron casi mudos (-47 y -51 dB) y los golpes no se oían. | Un efecto que no suena no cuenta como efecto. | `audio/pista_fx.py` salta los archivos con pico < -30 dBFS y avisa; el revisor mide los golpes en la pista. |
| R-32 | Parpadeos raros o ausentes. | Parpadeo cada 2 a 5 s (pedido de Mateo), a veces doble, y uno extra al cambiar de expresión o de mirada. | Prueba «parpadeo» + revisor «parpadeo». |
