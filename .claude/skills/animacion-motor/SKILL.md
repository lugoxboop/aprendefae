---
name: animacion-motor
description: El motor común de animación de AprendeFAE (Jane y Nino) en animacion/motor — rig de mascotas por articulaciones, 12 principios integrados, pieles chibi y «Cuaderno vivo», render con mezcla y el revisor PASA/NO PASA. Cárgala antes de animar cualquier video, Reel o microvideo con mascotas.
---

# Motor común de animación

Todo video con mascotas (Aprender de Jane, Reels de Nino) se hace con **`animacion/motor/`**.
No se dibuja una mascota ni se anima un movimiento fuera de él: el motor trae puestos los
12 principios y **rechaza** lo que Mateo ya corrigió, así ningún error vuelve.

- Reglas con su historia: `animacion/regresiones.md` (R-01 a R-32: qué pasó → regla → cómo se comprueba).
- Vara de calidad: el **video patrón** aprobado por Mateo es el piso; las referencias medidas están en `animacion/referencias.md`.
- Láminas del elenco: `animacion/elenco/` (12 poses, 8 expresiones, 6 bocas por mascota).
- Ejemplos de 3 s de cada pieza: `/mnt/project-files/animacion/ejemplos/`.

## Lo que no se negocia

1. **Nada visible a estudiantes sin que Mateo apruebe ese archivo exacto** (R-01). `node herramientas/aprobado.mjs video.mp4` tiene que salir 0 antes de publicar o fusionar.
2. **El revisor dice PASA** antes de mostrarle nada a Mateo. Si dice NO PASA, se arregla la causa, no el número.
3. **Nada lineal en personajes** (R-11/12): el motor lanza error. Si algo «necesita» ir lineal, es un objeto (`trayecto(..., { personaje: false })`), nunca una mascota.
4. **Cada acción con su sonido**, uno cada 3 s como mucho (R-06). **Cada corte de plano, pose o cámara cada 2-3 s** (R-05).
5. **Voz Brian de ElevenLabs** pedida por `pedido.json` (R-03); la música de `sonido/musica/`.
6. **Formato «Felicidades, has creado [término exacto]»** para los Aprender (R-22), con fuente citada (R-23).
7. Corrección nueva de Mateo → línea nueva en `regresiones.md` + regla aquí + arreglo en el motor o una prueba del revisor. Nunca se arregla solo en un video.

## Cómo se hace un video (orden)

1. **Guion** con historia: mascota con nombre y objetivo, gancho, piezas con nombre, tropiezo, «Felicidades…», para qué sirve. 20-75 s.
2. **Voz**: agrega la narración a `orquestador/conocimiento/jane/microvideos/macro/sonido/pedido.json` (y los efectos que falten), empuja a tu rama `claude/**`, espera el commit del bot con `narraciones/<id>.mp3` y `<id>.palabras.json`. Quita tu cambio de `pedido.json` antes del PR.
3. **Carpeta del video** `src/videos/<id>/` con:
   - `preparar-voz.sh`: acelera (≤ ×1,15) y mete el silencio del reto; escribe `voz.palabras.json`.
   - `escena.js` **puro** (sin JSX): `crearEscena(palabras)` devuelve personajes, cámara, objetos, `sfx`, `capas`, `reto`, `frases`, `posSubtitulo`, `zonaSegura`; exporta `FPS`, `DURACION`, `MUSICA`, `VOZ`, `TERMINO`, `FUENTE`. Toda acción se ancla a una palabra: `V.w("vitrina", 2)`.
   - `Video.jsx`: solo dibuja lo que dice la escena, con `<Capa>`, `<Personaje>`, `<Cosa>`, efectos de cómic, `<Reto>`, `<Subtitulos>`, `<Luz>`.
   - Regístralo en `src/Raiz.jsx` y en `VIDEOS` de `herramientas/render.mjs`.
4. **Mirar antes de renderizar**: `node herramientas/cuadros.mjs <Comp> 0,90,300 chibi /tmp/c` (cuadros sueltos).
5. **Render**: `node herramientas/render.mjs <id>` → telemetría, video, pista de efectos, mezcla (-16 LUFS) y copia a `/mnt/project-files/animacion/<id>/`.
6. **Revisor**: `python3 revisor/revisar.py salida/<id> --duracion 20-75 --fuente src/videos/<id>` → `informe.md` y `hoja-contactos.png`. Mira la hoja entera: el revisor mide, tú juzgas si cuenta bien la historia.
7. Mostrar a Mateo el mp4 + la hoja. Si aprueba: `node herramientas/aprobado.mjs <mp4> --anotar "Mateo, fecha, hilo"`.

## Las piezas del motor

| Pieza | Archivo | Qué hace solo |
|---|---|---|
| Curvas | `nucleo/curvas.js` | suave, entra, sale, **rebote** (por omisión), anticipa, aterriza, elastico, corte |
| Canales y trayectos | `nucleo/canal.js` | pose a pose; arcos automáticos (15 % de la distancia); anticipación antes de salir; error si es lineal o recto |
| Movimiento secundario | `nucleo/secundario.js` | respira, se balancea, parpadea cada 2-5 s, muelles para orejas y cola, aplastar/estirar con volumen constante |
| Tiempo de la voz | `nucleo/tiempo.js` | `voz(palabras)`: `w`, `fin`, `frases`; error si una palabra repetida no dice cuál |
| Elenco | `rig/especies.js` | 7 especies (hámster, zorro, conejo, gato, hurón, panda, perro) + variantes con accesorio (`hamster-gorra`, `zorro-corbata`…); cada pieza con su pivote |
| Poses | `rig/poses.js` | caminar, correr, saltar, pensar, celebrar, frustrarse, señalar (`senalar`), caer, dormir, comer, sorprenderse, estudiar (+ parado). Mezcla con retrasos: cuerpo → cabeza → brazos (superposición) |
| Caras | `rig/expresiones.js` | 8 expresiones (tranquila, feliz, risa, triste, sorpresa, enojo, susto, pensativa) + dormida; 6 bocas (sonrisa, abierta, grande, triste, o, apretada) + chueca; boca que habla con `habla` |
| Personaje | `rig/personaje.js` | `crearPersonaje({ id, variante, camino, poses, caras, miradas, mira, impactos, habla })` → `estado(t)` |
| Cámara | `escena/camara.js` | claves de encuadre, sacudida en impactos, deriva de cámara en mano; `transformaCapa` para parallax |
| Escena | `escena/componentes.jsx` | `Capa`, `Luz` (foco, viñeta, grano), `Cosa` (objeto con sombra y aplastar), `Subtitulos` (zona segura), `Reto` (¿A o B? con cuenta), `Golpe`, `Signo`, `Polvo`, `Velocidad`, `Zz`, `Destello`, `Emanata`, `Confeti` |
| Fondos | `escena/fondos/` | «Mercado al atardecer» en 5 capas (reutilizable) |
| Pieles | `pieles/` | `chibi` (contorno grueso por unión, colores planos) y `cuaderno` (hoja rayada, grafito que tiembla, lápiz de color con trama, trazos que se dibujan solos con `dibuja`, movimiento a 12 cps). Mismo movimiento, se elige con `<Piel.Provider value={{ nombre }}>` |

Actuar bien con el motor: mira primero (`miradas`), después gira la cabeza (`vuelta`), después el cuerpo (pose). Cambia de expresión con la acción (el motor pone el parpadeo). Usa `impactos` cuando algo cae. Un efecto de cómic por golpe fuerte, no más.

## Para Nino (Instagram)

Monta su piel y sus Reels **encima** de este motor, sin copiarlo: importa de `animacion/motor/src/...`. Para «Cuaderno vivo» usa `piel="cuaderno"` (ver ejemplo `cuaderno`). Su contenido enseña a animar; el de Jane enseña el tema (R-25). Si necesita algo nuevo en el motor (una pose, un efecto), lo agrega al motor con su prueba, no en su video.
