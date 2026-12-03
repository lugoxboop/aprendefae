# Para Nino: cómo montar «Cuaderno vivo» sobre el motor común

1. No copies el motor: importa de `animacion/motor/src/…` (o trabaja dentro de `animacion/motor/src/videos/<tu-reel>/`).
2. Tu piel ya existe: `piel="cuaderno"`. Hoja rayada con margen, trazo de grafito que «hierve» 12 veces por segundo, relleno de lápiz de color con trama y movimiento muestreado a 12 cps. Mira el ejemplo `cuaderno` (`/mnt/project-files/animacion/ejemplos/cuaderno.mp4`).
3. Para que un trazo se dibuje solo: `<Personaje estado={e} dibuja={p} />` con `p` de 0 a 1 (primero el contorno, luego el color). `<Pieza dibuja>` hace lo mismo con cualquier forma.
4. Tu escena es igual a la de Jane: `escena.js` puro + `Video.jsx`. El patrón 01 sale en tu piel con `node herramientas/render.mjs patron01 --piel cuaderno`.
5. Antes de mostrarle algo a Mateo: `python3 revisor/revisar.py salida/<id> --fuente src/videos/<id>` tiene que decir PASA.
6. Si te falta algo (una pose, un efecto, un fondo), agrégalo al motor con su prueba en `pruebas/`, no dentro de tu Reel: así Jane también lo tiene.
