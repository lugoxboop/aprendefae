# Prospectiva · T6 Variables estratégicas · los Hacer de Gen — casillas

> Etapa `variables-estrategicas.actividades` de la orden `0005-prospectiva-fae`.
> Plan: `temas/prospectiva/variables-estrategicas/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo, fidelidad) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Mismo hilo que T1–T5**: Altomira (inventada) hace su análisis estructural; el estudiante es su
   analista de prospectiva. La gerente encarga, el pasante se equivoca, el gato comprueba. Variables
   de juguete (plan §1), dichas así: formación, lluvias, calidad, ingreso, precio, prima, secado,
   relevo y feria.
2. **Apilado sobre el PR de T5 (#983)**: lo reutilizable de T6 va al común
   `temas/prospectiva/comun/hacer.jsx` (`VARIABLES`, `Matriz`, `PlanoMicmac` + `ZONAS_MICMAC` +
   `zonaDe`, `CSS_PH7`). T7 (MACTOR) puede reutilizar el plano con otros rótulos.
3. **Nodos del mapa de bases**: VE1–VE7 se agregan a `src/bases/mapa.js` como `provisional`
   (`prospectiva/analisis-estructural` … `prospectiva/limites-micmac`), como en T1–T5.
4. **Imágenes:** este turno no tiene generador de Gemini; se usan ilustrados del catálogo ya
   revisados. Matriz, flechas y plano llevan datos exactos y van con código (plan §6), montados en
   la escena del taller con las mascotas.
5. **Difícil = 50 FP** (Kit de Puntajes) en h05, no 40 como en el plan §4.
6. **A-B-C-D principal: solo h05** (1 de 7). El repaso h07 mezcla seis mecánicas (cajones, número,
   plano, IGO, cajones del estado del arte, encuentra el error).
7. **h06 se arma con fichas**, no con respuesta abierta: no hay revisor de palabras clave. Si Erwin lo
   construye, la pieza puede pasar a texto libre sin cambiar sus datos.
8. **VE1 y VE7 sin Hacer propio** (el plan no les da): E-VE1 entra en h04 (variable sin definir) y
   E-VE7 en h07 (conclusiones). h04 además repite E-VE3.
9. **h05 usa matriz binaria** (1 = hay influencia), como el MICMAC original, para contar caminos
   (plan §8.3: sin álgebra de matrices).
10. **Orden en el camino** (`orden` en piezas.json): plan §5, con huecos para los Aprender de Noether.

## Casillas (una por Hacer)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pro-ve-h01-directa-o-indirecta | VE2 (E-VE2) | ¿Directa o indirecta? | Clasificar seis relaciones; cada respuesta llena su casilla de la matriz | facil |
| [x] | pro-ve-h02-suma-la-matriz | VE3 (E-VE3) | Suma la matriz | Ejemplo que se retira: sumar filas y columnas | medio |
| [x] | pro-ve-h03-en-que-zona | VE4 | ¿En qué zona cae? | Tocar la zona del plano donde cae cada variable | medio |
| [x] | pro-ve-h04-encuentra-error | VE4 (E-VE4, E-VE3, E-VE7) | Encuentra el error | Tocar el eje mal puesto y los renglones errados del informe | medio |
| [x] | pro-ve-h05-quien-sube | VE5 (E-VE5) | ¿Quién sube? | Predecir quién sube con lo indirecto (A-B-C-D, la única) y contar caminos | dificil |
| [x] | pro-ve-h06-escribe-el-reto | VE6 (E-VE6) | Escribe el reto | Ejemplo que se retira: armar el reto con fichas | medio |
| [x] | pro-ve-h07-repaso | T4–T6 | Repaso mezclado T4–T6 | 6 microdesafíos con mecánicas mezcladas | medio |

## Pasada de alineación con los Aprender

- [ ] Cuando estén los Aprender de Noether del tema: alinear términos y textos (etapa `variables-estrategicas.alinear`).
