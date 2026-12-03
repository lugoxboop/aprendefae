# Catálogo de animaciones para los Reels de planck.ed

Mateo (2-dic-2026) va a pasar una lista de animaciones posibles. Va aquí, una por línea,
con dónde está hecha en el código cuando exista. Nino la lee antes de animar cada Reel
y usa varias distintas por video.

## Reglas vigentes (Mateo, 2-dic)
- La estética Cuaderno (`comun/cuaderno.jsx`) es **una opción más**, no la única. Variar estilos.
- Subir siempre la calidad: sombras (`SombraPro`), efectos de sonido (bajos, sin molestar),
  animaciones ricas (`comun/pro.jsx`, piezas del episodio anime en `piezas/empanada-saiyajin`).
- Explicar conceptos con el formato **«problema → pasos simples → ¡Felicidades, has creado X!
  → para qué sirve y sus partes»**. Ejemplo: «4 patas + una tabla encima. Felicidades,
  has creado una mesa».

## Lista de Mateo (2-dic-2026) y cómo se aplica en un Reel

Principios de animación (en cada video, todos los que apliquen):
1. **Squash & stretch**: lo que cae o golpea se aplasta y se estira. `estira(t, t0)` en `comun/pro.jsx`.
2. **Anticipation wind-up**: un pequeño retroceso antes del gesto grande. `anticipa(t, t0)`.
3. **Staging the focus**: una sola cosa en foco a la vez. Lo demás se atenúa o desenfoca.
4. **Pose to pose**: definir las poses clave y dejar que la interpolación haga el resto.
5. **Follow through**: orejas, cola, papeles, cintas siguen moviéndose y se asientan. `sigue(t, t0)`.
6. **Slow in & slow out**: nunca velocidad constante. `entraSale(p)`, `sale`, `suave`.
7. **Moving in arcs**: trayectorias curvas, no rectas. `arco(p, a, b, alto)`.
8. **Secondary action**: un detalle pequeño que acompaña la acción principal (polvo, chispas, sudor).
9. **Snappy timing**: entradas de texto y elementos de 0,2 a 0,3 s; nada se arrastra.
10. **Exaggerated feedback**: exagerar el momento clave (impacto, sello, número) para que pegue.
11. **Solid drawing in 3D**: profundidad y volumen: `SombraPro`, `Texto3D`, capas con paralaje.
12. **Overall appeal**: revisar cada cuadro con cariño antes de subir.

Leyes de UI llevadas a video:
- **Fitts / hit areas** → lo importante, grande y en el centro de la zona segura.
- **Hick** → una sola pregunta y pocas opciones por pantalla (máx. 3 en una pausa).
- **Miller** → máximo ~7 elementos en pantalla; partir la información en trozos.
- **Doherty** → algo nuevo pasa cada 0,4 s como mucho en los primeros 3 s; ritmo ágil.
- **Postel** → aceptar ideas complejas y devolverlas en limpio, en pasos simples.
- **Jakob** → usar lenguajes visuales que el público ya conoce (memes, anime, apps, chats).
- **Frequency of use** → lo que se repite en todos los videos (logo, subtítulos) se anima poco.

## Ya disponibles en el código
- Acabado (luz, viñeta y grano), SombraPro, Polvo, Texto3D, Destello: `comun/pro.jsx`
- Líneas de velocidad, aura, HUD, cuadro de impacto en negativo, onomatopeyas, franja de técnica: `piezas/empanada-saiyajin/Video.jsx`
- Escritura a mano, resaltador, stickers, post-it, sello, firma de planck: `comun/cuaderno.jsx`
- Temblor de cámara, paralaje, pausa con cuenta 3-2-1, avión de papel, bucle final: `piezas/cuotas-toby/Video.jsx`
