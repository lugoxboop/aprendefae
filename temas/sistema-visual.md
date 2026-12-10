# Sistema visual común — Jane, Noether y Gen

> Lo mantiene **Noether** (arquitecto). Revisan **Jane** y **Gen** en una pasada.
> Creado: 2026-12-09 12:20 (Bogotá). Aplica a las materias nuevas de matemáticas
> (piloto: Precálculo · factorización) y, en lo que tenga sentido, a las demás.
> No reemplaza la marca: la aterriza. Fuente de la marca:
> `orquestador/conocimiento/marca-planck.md`, `src/theme.planck.js`, `src/styles/planck.css`.

La regla madre: **el estudiante no debe notar quién hizo la pieza.** Un video de
Jane, un Aprender de Noether y un Hacer de Gen del mismo tema se ven como tres
pantallas de una misma app y nombran el concepto con las mismas palabras.

---

## 1. Fondo, superficies y forma

| Elemento | Valor (oscuro, por defecto) | Claro | Nota |
|---|---|---|---|
| Fondo de pantalla | `--surface-0` #121418 | #FFFFFF | El sitio es oscuro: se diseña primero en oscuro |
| Tarjeta / pizarra | `--surface-1` #1B1E24 | #F1F2F4 | Donde viven fórmulas y escenas |
| Hundido (huecos, casillas) | `--surface-2` #262A32 | #E4E6EA | Hueco del ejemplo que se retira |
| Borde | `--border` #3A3F49 | #D3D7DE | 1 px |
| Esquinas | 12 px tarjeta · 8 px casilla · 22 px panel inferior | — | Escala `--radius-*`; cuadrados puros solo para la cuadrícula |
| Cuadrícula de la pizarra | líneas al 6 % de `--ink` cada 24 px | igual | Solo en escenas de baldosas y gráficas |

## 2. Colores con significado (fijos para los tres)

| Uso | Token | Oscuro | Claro | Regla |
|---|---|---|---|---|
| Acción (botón, selección, foco) | `--accent` | #6F86FF | #2747F5 | Nunca colorea un término matemático |
| Correcto | `--success` | #4FC2B2 | #1F7A6E | Solo en la banda de devolución, con ícono ✓ |
| Error | `--error` (coral) | #F28B6A | #B8471F | **Solo para error.** Siempre con ícono y texto |
| Texto | `--ink` / `--ink-2` | #F4F5F7 / #B6BBC5 | #121418 / #565C66 | — |

## 3. Tipografía

- **Interfaz (texto, botones, rótulos): Geist** en las materias de matemáticas
  (títulos 700, −0,035 em; texto 400/500; botones 600; rótulos Geist Mono 12 px
  mayúsculas). Una pieza entera es Geist: no se mezcla con Sora/Inter.
- **Fórmulas: KaTeX** (su propia familia matemática). Es la única excepción a
  «una familia por pieza», porque la notación matemática necesita su tipo.
- Suelos de la casa: texto ≥ 12 px, nada por debajo de 10,5 px; cuerpo 16 px.

## 4. El código de colores de matemáticas (cada término, su color fijo)

Principio de **señalización** de Mayer: el mismo término lleva el **mismo color**
en la escena concreta (baldosas, mascota), en el dibujo (área, gráfica) y en los
símbolos (KaTeX). El estudiante sigue el color con los ojos y no tiene que
buscar qué parte del dibujo es qué parte de la fórmula.

| Papel del término | Clase CSS | Oscuro | Claro | Contraste medido (sobre fondo / tarjeta) |
|---|---|---|---|---|
| **Término con x²** (el cuadrado grande; lo de mayor grado) | `.t-cuad` | #B9A4FF violeta | #5B3FC4 | 8,62 / 7,81 · claro 7,11 / 6,35 |
| **Término con x** (la tira) | `.t-lin` | #4FC9E0 cian | #0B6E80 | 9,45 / 8,56 · claro 5,91 / 5,27 |
| **Constante** (el cuadrito 1; los números sueltos) | `.t-cte` | #F2C14E ámbar | #8A5A00 | 10,99 / 9,95 · claro 5,93 / 5,29 |
| **Factor común** (lo que sale del paréntesis) | `.t-fac` | #F592CF rosa | #A3236F | 8,69 / 7,87 · claro 6,94 / 6,19 |
| Resto de la expresión (signos, paréntesis, =) | — | `--ink` | `--ink` | — |

Contrastes medidos con la fórmula WCAG (script en el PR del plan); todos ≥ 4,5:1.

Reglas:
1. **El color va por papel, no por letra.** En x²+5x+6: x² violeta, 5x cian, 6 ámbar.
   Al factorizar (x+2)(x+3), las x quedan cian y los números ámbar: el
   estudiante ve que los 2 y 3 «vienen» del 6 y del 5.
2. **Una pantalla, máximo 4 colores de término.** Si el ejemplo necesita más, se parte.
3. **El color nunca es la única pista** (daltonismo y pantallas malas): cada
   término también se distingue por su **posición** (siempre en el mismo lugar del
   rectángulo) y, en baldosas, por su **forma** (cuadrado grande, tira, cuadrito).
4. El **azul de acción** y el **coral** no se usan nunca en términos.
5. En un **tema que no es de factorización** (p. ej. funciones), el tema define sus
   papeles en su `plan.md` con estos mismos cuatro colores (p. ej. entrada / salida /
   parámetro / constante) y no inventa colores nuevos.

## 5. Fórmulas con KaTeX (legibles a 320 px)

- Motor: KaTeX (lo monta la Célula A como componente común `<Formula>`). Mientras
  tanto, cada pieza usa una versión mínima aislada con la misma interfaz:
  `<Formula tex="..." bloque />`.
- **Color por término** con `\htmlClass{t-cuad}{x^2}` (KaTeX con `trust` solo para
  `\htmlClass`), nunca `\color{#...}`: así el color cambia solo entre oscuro y claro.
- **Tamaños:** fórmula en bloque **22 px**; en línea **18 px** mínimo. Con eso el
  exponente queda ≥ 12,6 px (KaTeX lo pinta al 70 %), sobre el suelo de 12 px.
- **Sin desbordar a 320 px** (ancho útil ≈ 280 px): una expresión que no cabe se
  parte **en el signo =** y los pasos se apilan alineados al =; nunca barra horizontal.
- Cada `<Formula>` lleva su lectura en `aria-label` en español
  («equis al cuadrado más cinco equis más seis»); KaTeX además emite MathML.

## 6. Movimiento (estilo Manim, y Baseline)

- **El término se mueve, no cambia de golpe.** Cada transformación anima el término
  desde su sitio al nuevo (técnica FLIP: se mide antes y después y se anima solo
  `transform` y `opacity` con `Element.animate`, ampliamente disponible). View
  Transitions solo como mejora, nunca como base (aún no es «ampliamente disponible»).
- Curva de la casa `cubic-bezier(.3,.9,.4,1)`; **280 ms** para un término,
  hasta **600 ms** para una cadena (los términos salen escalonados 80 ms).
- Lo que **nace** (un término nuevo) entra con opacidad desde su origen; lo que se
  **cancela** se tacha con una línea y se desvanece; nada aparece de la nada.
- Nada en bucle. Nada que parpadee más de 3 veces por segundo.
- **Movimiento reducido** (`prefers-reduced-motion: reduce`): no hay viaje; el término
  cambia en su sitio con un fundido de 150 ms y un **halo de su color** de 600 ms,
  para que se siga viendo qué cambió. Los videos de Jane llevan su versión con cortes.

## 7. Mascotas

- Elenco y marionetas de la casa (`<Mascota especie=… puestos=… animo=…/>`; las 7
  especies). En videos, el motor común de animación (`animacion/motor/`).
- **Solo si la metáfora es fiel** (regla 10). En factorización:

| Mascota | Papel en Precálculo | Dónde sí | Dónde no |
|---|---|---|---|
| Zorro con gorra, **Teo** (`puestos={["gorra"]}`; nombre de Jane) | Arma pisos con baldosas (modelo de área) | F1, F4, F5, F6, B3, B6, B7 | Con términos negativos (no hay área negativa) |
| Gato con gafas (`["gafas"]`) | Comprueba con números («probemos x = 2») | B2, F8, F11, comprobaciones | Como fuente de la regla: comprueba, no demuestra |
| Panda | Sostiene la balanza de la igualdad | B0, F10 | Fuera de igualdades |

- Tamaño: ≥ 120 px; si protagoniza, ≥ 180 px (checklist de actividad). En un
  ejemplo resuelto la mascota **no** acompaña cada paso: aparece en el problema
  y en la comprobación, para no competir con la fórmula (coherencia, Mayer).
- Imágenes nuevas: guía `guia-estilo-imagenes.md`; accesorios en la paleta de §2,
  nunca coral.

## 8. Componentes compartidos (Noether y Gen construyen con los mismos)

| Componente | Qué es | Quién lo usa | Estado |
|---|---|---|---|
| `Formula` | KaTeX con color por papel y `aria-label` | los tres | Célula A (motor); versión mínima en el piloto |
| `Pizarra` | Tarjeta `--surface-1` con cuadrícula; aloja escena + fórmula | Noether, Gen | Piloto |
| `Baldosas` | Fichas x², x, 1 arrastrables, que forman el rectángulo | Noether (SIM), Gen (Hacer) | Piloto |
| `PasoAPaso` | Ejemplo resuelto: un paso por toque, el término viaja, pregunta de autoexplicación, huecos para la versión que se retira | Noether; Gen en «completa el paso» | Piloto |
| `Ficha` | Definición formal que se abre y cierra (hoja inferior), con ejemplo y contraejemplo | Noether; Gen la enlaza | Piloto |
| `PrediceRevela` | Pregunta → el estudiante se compromete → revela con animación | Noether | Piloto |
| `EntradaMate` | Campo con teclado matemático y revisor de equivalencia | Gen, Noether | Célula A (teclado); versión mínima en el piloto |
| `PanelPerdido` | Botón «¿Te perdiste?» → la base que falta | los tres (por etiqueta) | Célula A |

Cada pieza declara su **etiqueta de concepto** (`pc-fac-*`, `fu-*`) en su
cabecera de datos: es lo que lee el botón «¿Te perdiste?» y el diagnóstico.

## 9. Las mismas palabras (vocabulario del tema)

| Se dice | No se dice | Por qué |
|---|---|---|
| **factorizar** | «descomponer», «sacar» a secas | Un solo verbo para una sola operación |
| **factor** / **término** | usar uno por el otro | Factor multiplica; término suma. Es la clave de F11 |
| **factor común** | «el número de afuera» | — |
| **expresión equivalente** | «es lo mismo» | Equivalente = igual para todo x (B2) |
| **forma factorizada** / **forma desarrollada** | «forma simple» | Ninguna es «más simple»: sirven para cosas distintas |
| **comprobar** (multiplicando o con un número) | «verificar si está bien» | — |
| **igualdad** | «la ecuación» cuando es una identidad | B0/B2 |

## 10. Pantalla (320 y 375 px)

- Una idea por pantalla. Texto de justificación ≤ 40 palabras.
- Zona de toque ≥ 44 × 44 px. Botón principal abajo, al alcance del pulgar.
- Orden vertical fijo: **escena** (arriba) → **fórmula** (centro) → **texto y botón** (abajo).
- Todo se comprueba a 320 y 375 px con el texto más largo real, en video.
