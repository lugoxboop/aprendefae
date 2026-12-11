# Prospectiva · T9 Escenarios — plan del tema

> Arquitecto: **Noether** (dorado). Revisan en una pasada: **Jane** (video) y **Gen** (Hacer).
> Creado: 2026-12-11 (Bogotá). Estado: **plan listo** (borrador para revisión de Jane y Gen).
> Fuentes (material de la profesora; leídas **una vez**, no se reabren):
> - **Presentación base**: paso 5 «Escenarios» → análisis morfológico · análisis multicriterio · ejes de
>   Peter Schwartz · escenarios (posibles, probables, tendenciales, plausibles) · escenario apuesta;
>   paso 6 «Plan vigía» → SMIC · probabilidad de los escenarios; tabla de herramientas (morfológico:
>   «evolución de las variables para formular hipótesis de futuro», alto; SMIC: «define un escenario
>   probable y varios con menor opción de ocurrencia», muy alto; ejes de Schwartz: «señala cuatro
>   espacios de futuro», mediano). En [`../plan-curso.md`](../plan-curso.md) §2–§4.
> - **Godet (2000)**: ficha 1 (método de escenarios, cinco condiciones), ficha 8 (morfológico), ficha 11
>   (SMIC-Prob-Expert) y los tipos de escenarios. En [`../plan-curso.md`](../plan-curso.md) §4 y §6.
> - **Bitar (2014)** (T4): acontecimientos inesperados para escenarios contrastados.
> Estética: `temas/sistema-visual.md`. **Nada se publica a estudiantes sin Mateo.**

## 1. La idea que une el tema

**Un escenario no es el futuro: es una forma de representarlo para decidir hoy.** Godet: «un
escenario no es una realidad futura, sino un medio de representarla con el objetivo de esclarecer la
acción presente a la luz de los futuros posibles y deseables». El tema recorre el embudo final del
modelo: de las variables clave salen **hipótesis**; combinarlas da el **campo de los posibles**
(morfológico, o los cuatro cuadrantes de Schwartz); los expertos estiman cuáles son **probables**
(SMIC); y entre todos se **elige** uno para construir: el **escenario apuesta**.

Caso guía: Altomira 2035 (de juguete y dicho así). Ejemplos reales de Godet: el espacio morfológico
de 2.916 combinaciones y la probabilización de la siderurgia francesa al 2005.

Fidelidad (regla 10): el espacio morfológico se dibuja como una **tabla de componentes × configuraciones**
donde un escenario es un camino que toca una casilla por fila; nunca como un árbol de decisiones. Las
probabilidades del SMIC son **subjetivas** (de expertos) y se dicen así. El escenario apuesta no se
pinta como «el ganador» de las probabilidades.

## 2. Ideas, qué confunde y formato

Leyenda: **FI** ficha · **SIM** simulador · **ER** ejemplo resuelto que se retira · **PyR** predice y
revela · **DIA** diagrama · **VID** video de Jane · **H** Hacer de Gen.

| # | Idea | Qué confunde | Formato y por qué | Bases | Etiqueta |
|---|---|---|---|---|---|
| EC1 | **Qué es un escenario y sus cinco condiciones**: descripción de una situación futura + el **camino** de acontecimientos desde hoy; las hipótesis deben ser **pertinentes, coherentes, verosímiles, importantes y transparentes** | Creer que un escenario es solo la imagen final (sin camino); llamar escenario a cualquier juego de hipótesis | **FI** con un escenario de Altomira bien hecho y uno que falla cada condición (contraejemplos) + **PyR** «¿este es un escenario?» | T3 `prospectiva/escenario-apuesta`, T1 `prospectiva/exploratoria-normativa` | `prospectiva/escenario` |
| EC2 | **Tipos de escenarios**: posibles, probables, tendenciales, plausibles (presentación); exploratorios vs. normativos y tendenciales vs. contrastados (Godet) | Creer que «tendencial» = «el que queremos»; confundir posible con probable | **FI de clasificación** con un **DIA** de conos anidados (posibles ⊃ plausibles ⊃ probables; el tendencial como la línea que prolonga) + PyR con cuatro escenarios de Altomira | EC1, T4 `prospectiva/proyectivo-prospectivo` | `prospectiva/tipos-escenarios` |
| EC3 | **Análisis morfológico**: descomponer el sistema en componentes (lo más independientes posible), cada uno con configuraciones; un escenario = una configuración por componente; el número de escenarios es el **producto** de las configuraciones (Godet: 3⁶ × 4 = 2.916); se reduce con exclusiones y preferencias | Sumar en vez de multiplicar; creer que todas las combinaciones son coherentes | **SIM**: tabla de Altomira (4 componentes × 3 configuraciones); el estudiante agrega una configuración y ve el contador **multiplicarse**; marca una exclusión («precio bajo» + «expansión agresiva») y ve cuántas desaparecen. Predicción antes: «si agrego una opción a un componente, ¿cuántos escenarios más?». Matemática: producto (enlazar con Precálculo si existe el nodo de conteo) | EC1, T6 `prospectiva/retos` | `prospectiva/analisis-morfologico` |
| EC4 | **Ejes de Peter Schwartz**: dos incertidumbres críticas (muy importantes y muy inciertas) como ejes cruzados → **cuatro espacios de futuro**, cada uno con nombre y relato | Elegir como eje algo que no es incierto (una tendencia firme); elegir dos ejes que dependen entre sí | **SIM**: el estudiante elige dos de cinco incertidumbres de Altomira y ve armarse los cuatro cuadrantes; si elige dos dependientes o una tendencia firme, el plano lo muestra (cuadrantes vacíos o imposibles). Luego **ER** corto: nombrar un cuadrante | EC2, T4 `prospectiva/imponderables` | `prospectiva/ejes-schwartz` |
| EC5 | **SMIC-Prob-Expert**: expertos dan probabilidad simple (1 muy débil … 5 muy probable) y **condicional** de 5–6 hipótesis; el programa las vuelve coherentes y asigna probabilidad a las **2ᴺ** imágenes; se eligen 3–4 escenarios (uno **de referencia** muy probable y otros **contrastados**) que cubran 7 u 8 de cada 10 probabilidades | Creer que el SMIC dice qué va a pasar; creer que basta el más probable; olvidar que una hipótesis cambia la probabilidad de otra | **PyR** + **SIM**: tres hipótesis de Altomira (2³ = 8 imágenes); el estudiante mueve la probabilidad de una y ve cambiar la de las combinaciones; un medidor muestra cuánto del campo cubren los escenarios elegidos (meta 70–80 %). Caso real: la siderurgia francesa | EC3, T8 `prospectiva/delphi` | `prospectiva/smic` |
| EC6 | **El escenario apuesta**: el futuro **deseable y factible** que la organización elige construir, entre los posibles; el plan vigía mide qué tan probable se va volviendo. Multicriterio y ábaco ayudan a escogerlo | Elegir el más probable; elegir el más deseable aunque sea imposible | **PyR**: cuatro escenarios de Altomira con su probabilidad SMIC y su deseabilidad; «¿cuál apuestas?» → revela por qué no es el de mayor probabilidad ni el más soñado. Cierra el hilo de T3 MV6 | EC5, T3 `prospectiva/escenario-apuesta` | `prospectiva/escenario-apuesta-elegir` |

### Errores típicos (material de «encuentra el error» de Gen)

| Código | Error | Idea |
|---|---|---|
| E-EC1 | Escenario sin camino (solo la imagen final) | EC1 |
| E-EC2 | Tendencial = deseado | EC2 |
| E-EC3 | Sumar configuraciones en vez de multiplicar | EC3 |
| E-EC4 | Usar una tendencia firme como eje de Schwartz | EC4 |
| E-EC5 | «El SMIC dice que pasará X» | EC5 |
| E-EC6 | Escenario apuesta = el más probable | EC6 |

## 3. Bases y subtemas

- Bases: T1 `prospectiva/exploratoria-normativa`; T3 `prospectiva/escenario-apuesta`; T4
  `prospectiva/imponderables`; T6 `prospectiva/retos`; T8 `prospectiva/delphi`. Prepara: T10 (plan
  vigía y estrategias hacia el apuesta).
- Matemática: producto de opciones (conteo) y probabilidad como número entre 0 y 1; buscar los nodos
  en `src/bases/mapa.js` y enlazarlos (matemáticas reutilizables); la probabilidad condicional se
  muestra solo en palabras («si pasa A, B se vuelve más probable»), sin fórmula.
- Subtemas: `escenarios` (EC1–EC2) · `construir` (EC3–EC4) · `probabilizar-elegir` (EC5–EC6).
- Nodos `prospectiva/*` aún no en el mapa: filas en `piezas.borrador.json`.

## 4. Actividades de Gen (propuesta)

| Idea | Hacer | Mecánica | Dificultad | FP |
|---|---|---|---|---|
| EC1 | ¿Cumple las cinco? | Marcar qué condición falla en tres escenarios | medio | 25 |
| EC2 | ¿Qué tipo es? | Clasificar seis escenarios | facil | 10 |
| EC3 | ¿Cuántos futuros? | Respuesta numérica: producto de configuraciones | medio | 25 |
| EC3 | Encuentra el error (E-EC3) | Tocar el paso donde se sumó | medio | 25 |
| EC4 | Elige tus ejes | Escoger dos incertidumbres válidas | dificil | 40 |
| EC6 | ¿Cuál apuestas? | A-B-C-D (la única del tema) | medio | 25 |
| Repaso | Mezclado T6–T9 | Mezcla | medio | 25 |

## 5. Orden en el camino

EC1 → H «¿Cumple las cinco?» → EC2 → H «¿Qué tipo es?» → EC3 → H «¿Cuántos futuros?» →
H «Encuentra el error» → EC4 → H «Elige tus ejes» → EC5 → EC6 → H «¿Cuál apuestas?» → repaso T6–T9.

## 6. Colores, imágenes y mascotas

**Cian** = futuros posibles y exploratorios (los conos, las configuraciones), **violeta** = el
escenario apuesta y lo normativo (acción), **ámbar** = Altomira, **rosa** = combinaciones excluidas e
imponderables negativos. Imágenes de Gemini (Browser 1): cuatro ilustraciones de Altomira en 2035,
una por cuadrante de Schwartz (mismo encuadre, distinta atmósfera). Sin mascotas. Tabla morfológica,
contador, plano y medidor de probabilidad con código.

## 7. Las cuatro preguntas

**Noether.** Idea: representar futuros para decidir hoy y elegir uno para construir. Confunde: escenario
vs. imagen final, tipos, sumar vs. multiplicar, ejes que no son inciertos, probable vs. apuesta.
Formatos: FI con contraejemplos para EC1–EC2; SIM en EC3–EC5 porque son relaciones (opciones →
número de futuros; ejes → cuadrantes; probabilidad de una hipótesis → la de las combinaciones); PyR
al cierre (EC6) donde la intuición falla (Kapur, 2014). **Jane.** _(un viaje por los cuatro futuros
de Altomira, 60–90 s, en pausa)_ · **Gen.** _(pendiente)_

## 8. Decisiones (reversibles)

1. **Ejes de Schwartz no están en Godet**; la presentación solo dice «señala cuatro espacios de
   futuro». La regla de «dos incertidumbres críticas» es paráfrasis de Noether (método de Schwartz,
   *The Art of the Long View*, 1991), marcada así.
2. «Posibles, probables, tendenciales, plausibles» solo se nombran en la presentación; las
   definiciones y el diagrama de conos son paráfrasis de Noether, coherentes con los tipos de Godet.
3. El análisis multicriterio se nombra aquí (presentación) pero se enseña en T10 (Godet lo ubica en las
   estrategias, MULTIPOL); en EC6 solo se menciona como ayuda para elegir.
4. El SMIC se enseña sin el programa (minimización cuadrática): solo la idea de coherencia y 2ᴺ.
