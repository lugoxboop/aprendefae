# Prospectiva · T2 Estrategia y prospectiva · los Hacer de Gen — casillas

> Etapa `estrategia.actividades` de la orden `0005-prospectiva-fae`.
> Plan: `temas/prospectiva/estrategia/plan.md` (Noether, en main), §4 «Actividades de Gen».
> **Se marca cada casilla al subir su pieza**; el turno siguiente retoma en la primera sin marcar.
> Nada visible a estudiantes: el paquete va en `estado: "preparacion"`.
> La spec completa de cada pieza (ingenio, contexto, rol, reto, ítems con su retro, visual,
> respaldo, fidelidad) está en la cabecera y en los datos de su archivo `piezas/hNN-*.jsx`.

## Decisiones de Gen (reversibles, anotadas también en la orden)

1. **Mismo hilo que T1**: la Cooperativa Cafetera Altomira (inventada) y el estudiante como
   analista de prospectiva. El plan §6 dice «sin mascotas» porque ninguna metáfora animal es fiel a
   las cinco P; Gen lo cumple así: **ningún animal representa una P**. La gerente, el gato y el
   pasante solo aparecen como personas de la cooperativa que traen el encargo (regla maestra:
   visual con las mascotas en la acción), nunca como símbolo del concepto.
2. **Apilado sobre el PR de T1 (#971)**: usa `temas/prospectiva/comun/hacer.jsx`, que aún no está
   en main. Lo nuevo y reutilizable de T2 (las cinco lentes, el diagrama de Mintzberg, el
   espectro, `Unir`, `Ordenar`) va al mismo común.
3. **Nueve Hacer, no ocho**: el plan §5 pide «¿Qué P es?» en dos momentos (parte 1 tras ES2 y
   completo tras ES7). La parte 1 se vuelve un Hacer propio, **h01 ¿Plan o pauta?**, que además
   cubre ES2 (la intención detrás de la acción visible, E-ES2), que no tenía Hacer.
4. **A-B-C-D: solo h08** (1 de 9), como dice el plan.
5. **Imágenes:** este turno no tiene el generador de Gemini; se usan ilustrados del catálogo ya
   revisados (Gestión de Proyectos y Macro). Cada P lleva un objeto y su nombre escrito (plan §6:
   «cinco lentes con un ícono cada una»). **Pendiente**: lentes propias de Gemini cuando haya
   generador.
6. **Los ocho tipos (h03)**: el plan solo trae los nombres; las descripciones son las de Mintzberg
   y Waters (1985), en palabras propias y con situaciones de la cooperativa. Si la profesora no los
   evalúa, se quita h03 (plan §8.2).
7. **Orden en el camino** (`orden` en piezas.json): se sigue el plan §5 dejando huecos para los
   Aprender de Noether; Erwin lo ajusta al integrar.

## Casillas (una por Hacer)

| | Id | Idea | Nombre | Mecánica | Dific. |
|---|---|---|---|---|---|
| [x] | pro-est-h01-plan-o-pauta | ES1–ES2 (E-ES2) | ¿Plan o pauta? | Clasificar anuncios: plan o maniobra; se levanta la intención real | facil |
| [x] | pro-est-h02-deliberada-o-emergente | ES3–ES4 (E-ES1, E-ES3) | ¿Deliberada o emergente? | Llevar cada caso a su salida en el diagrama de Mintzberg | medio |
| [x] | pro-est-h03-ocho-tipos | ES4 | Los ocho tipos | Unir situación con tipo (líneas) y verlos en el espectro | dificil |
| [x] | pro-est-h04-posicion-o-perspectiva | ES5–ES6 (E-ES4) | ¿Posición o perspectiva? | Dos cajas; la ficha se mueve en el mapa de mercado o cambian las gafas | medio |
| [ ] | pro-est-h05-que-p-es | ES1–ES7 | ¿Qué P es? | Clasificar 10 situaciones en las cinco lentes | medio |
| [ ] | pro-est-h06-encuentra-error | ES1–ES7 (E-ES1, E-ES3, E-ES5) | Encuentra el error | Tocar el renglón malo del borrador y elegir el arreglo | medio |
| [ ] | pro-est-h07-ordena-q0-q4 | ES8 (E-ES6) | Ordena Q0–Q4 | Subir la escalera de preguntas en orden; luego hallar la que falta | facil |
| [ ] | pro-est-h08-que-estrategia | ES9–ES10 (E-ES7, E-ES8) | ¿Arriesgada, robusta o flexible? | A-B-C-D (la única) con el medidor de incertidumbre | medio |
| [ ] | pro-est-h09-repaso | T1 + T2 | Repaso mezclado T1–T2 | 6 microdesafíos mezclados | medio |

## Pasada de alineación con los Aprender

- [ ] Cuando estén los Aprender de Noether del tema: alinear términos y textos (etapa `estrategia.alinear`).
