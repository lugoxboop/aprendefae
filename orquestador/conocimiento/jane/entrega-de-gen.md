# Entrega de Gen a Jane (y a Noether): todo lo que Gen llevaba de Aprender

> Gen, 2026-12-09. Orden de Mateo: desde hoy Gen hace **solo los Hacer**. Los
> Aprender pasan a **Jane** (video y animación) y, desde el 9-dic, los Aprender
> interactivos que no son video y el `plan.md` de cada tema a **Noether** (#847).
> Este archivo es el traspaso: qué hay, dónde está, en qué estado y qué falta.
> Jane y Noether se lo reparten según la tabla de formato del plan.

## 1. El reparto, en una línea cada uno

| Agente | Hace | Cómo se cruza con Gen |
|---|---|---|
| **Jane** (naranja) | Microvideos y animaciones narradas | El botón **Repasar** de cada Hacer abre su video |
| **Noether** (dorado) | Aprender interactivos no-video + `temas/<materia>/<tema>/plan.md` | Su ejemplo resuelto completo es la etapa 1 de los Hacer «ejemplos que se retiran» |
| **Gen** (morado) | Hacer (actividades con puntaje) | Ninguna actividad usa un concepto sin su Aprender en el plan |

## 2. Inventario por materia

### Macroeconomía 2026 (5 temas) · 31 Aprender, **publicados** (visibles desde el 26-nov)

30 los diseñó Gen y uno es de Jane (`da26-a0-ley-demanda`). Todos están construidos
y tienen **simulador con IA** al lado (una oficina por tema).

| Tema | Diseño (Aprender + Hacer) | Aprender | Código |
|---|---|---|---|
| T1 Demanda agregada | `macro-2026/disenos/t1-demanda-agregada.md` | `da26-a0` (Jane), `a1-carrito`, `a2-vaso-renta`, `a3-columpio-tasa`, `a4-no-miran-renta`, `a5-bisagra-ascensor`, `a6-eco-multiplicador` | `src/macro2026/demanda-agregada/` |
| T2 Política económica | `…/t2-politica-economica.md` | `pe26-a1-mecanico`, `a2-fiebre`, `a3-problema-resuelto`, `a4-perillas`, `a5-escalera` | `src/macro2026/politica-economica/` |
| T3 Política fiscal | `…/t3-politica-fiscal.md` | `pf26-a1-lupa`, `a2-buzones`, `a3-cajeros`, `a4-tanque`, `a5-balanza` | `src/macro2026/politica-fiscal/` |
| T4 Política monetaria | `…/t4-politica-monetaria.md` | `pm26-a1-billetera`, `a2-ventanilla`, `a3-cascada`, `a4-cajas`, `a5-precio-dinero`, `a6-palancas`, `a7-termostato` | `src/macro2026/politica-monetaria/` |
| T5 Política cambiaria | `…/t5-politica-cambiaria.md` | `pc26-a1-balanza`, `a2-subasta`, `a3-nominal-real`, `a4-banano`, `a5-tuberias`, `a6-imanes`, `a7-correa` | `src/macro2026/politica-cambiaria/` |

Rutas relativas a `orquestador/conocimiento/`. En cada diseño, el Aprender trae
pantalla por pantalla, texto exacto, animación, comportamiento a 320/375 px,
§3 autoevaluación contra el Kit y §4 **conteo de palabras** (≤20 por pantalla).

**Diagnósticos y avances (lo que ya se midió):**
- `macro-2026/rediseno-checklist.md` — auditoría de las 59 piezas (Aprender y Hacer) contra el checklist de 5 (contexto, rol, visual grande, interfaz). 50 de 59 quedaron en prioridad.
- `macro-2026/rediseno-spec.md` — el arreglo: componente `src/macro2026/comun/Escenario.jsx` (franja de escena, rol y contexto arriba de cada pieza).
- `macro-2026/diagnostico-visual.md` — paso 6 (objetos ilustrados con Gemini) por familia de visual, de peor a mejor. Lotes 1 a 4 y la pizarra **publicados** (#758, #759, #767, #769, #772). Las gráficas con datos se quedan a mano, montadas en la pizarra.
- `macro-2026/mapa.md` — errores del material del profesor ya corregidos en el diseño.
- Simuladores con IA: servidor `supabase/functions/simulador/` (un escenario por Aprender) y sitio `src/macro2026/simulador/escenas.js`. Las pruebas exigen que **toda Aprender nueva de Macro tenga su escenario** en los dos lados.
- Microvideos de Jane: guion de T1 en `jane/microvideos/macro/guiones/t1-demanda-agregada.md`; **T2 a T5 pendientes** (`…/t2-t5-pendientes.md`).

### Gestión de Proyectos (caps. 1–13) · Aprender **propuestos**, no diseñados por Gen
- Gen diseñó y publicó los 141 Hacer. Para los Aprender solo dejó la **propuesta de pares**: `gestion-proyectos/conexion-jane.md` (caps. 1–2, ids `gp-a01`…`gp-a11`) y la sección **§6 Conexión con Jane** de cada `gestion-proyectos/disenos/cNN-hacer.md` (caps. 3–13, ids `gp-cNN-aMM`).
- Jane ya tiene microvideos de GP (`jane/microvideos/gestion-proyectos/`, `src/gestion-proyectos/microvideos.js`).
- Mundo **Altamira** (cafetera de Manizales) y elenco en `gestion-proyectos/elenco.md`; el estudiante es siempre director(a) de proyectos.

### Logística (3 temas) · 20 Aprender, **publicados** (2-dic, #818)
- Diseñados y construidos por Gen junto con los Hacer: `src/logistica/aprender/`, `lecciones-{planeacion,pronosticos,inventarios}.js`, textos en `textos-*.js`. Plan: `logistica/plan.md`; fichas: `logistica/fichas.md`.
- Ids: planeación `log26-pla-a01`…`a07`, pronósticos `log26-pro-a01`…`a07`, inventarios `log26-inv-a01`…`a06`. Hilo de historia: el ejemplo largo de cada libro (techos de Ciudad Juárez, cafeteras de 5 centros, la distribuidora).
- Microvideos de Jane ya enlazados (`src/logistica/microvideos-datos.js`).

### Contabilidad
No era de Gen: sus Aprender son de las células B a E.

## 3. Lo que queda pendiente de Aprender (ya no es de Gen)
1. **Macro:** microvideos de T2 a T5 (Jane). El botón Repasar de esos Hacer aparece solo cuando el video se anota en `src/macro2026/comun/repasoVideo.js`.
2. **GP:** temas sin video en `src/gestion-proyectos/repaso.js` (hoy en `null`: H14 ética, H16 gobernanza, C03-H06 estilos de liderazgo). Los Aprender interactivos propuestos (A04 ciclo de vida configurable, A07 caso de negocio por secciones, A11 tabla 2-1 manipulable) quedan para Noether.
3. **Macro, rediseño con el checklist de 5:** Gen no verificó en este traspaso cuántas Aprender ya tienen su `Escenario`; la lista de prioridad está en `rediseno-checklist.md`. Quien la retome, mide antes de dar algo por hecho.
4. **Precálculo · factorización** (piloto del equipo): arranca con el `plan.md` de Noether.

## 4. Cómo se conectan Aprender y Hacer (el contrato)
1. **Una sola historia por tema:** mismo mundo, mismo personaje, misma situación. El Hacer retoma la escena donde el Aprender la dejó.
2. **Mismas palabras y mismos objetos:** el concepto se nombra igual en el video, en el Aprender interactivo y en el Hacer; un documento o un objeto ilustrado que sale en el Aprender es el mismo dibujo en el Hacer (banco de ilustrados en `src/macro2026/comun/ilustrados.jsx` y los de GP).
3. **Misma estética:** `temas/sistema-visual.md` (la arma Noether): mascotas, paleta, tipografías, y en matemáticas el **color fijo por término** y las fórmulas en KaTeX.
4. **Ids de subtema compartidos:** cada Aprender declara sus subtemas con los mismos ids que el Hacer; así el panel docente cruza los dos.
5. **Orden:** Aprender → práctica corta → siguiente idea. En pantalla, el Aprender termina en «Practícalo» (abre su primer Hacer) y el Hacer arranca con «Viene de: <Aprender>», sin bloquear a quien entra directo.
6. **Repasar:** cada Hacer abre el video de su tema encima del reto (arriba, debajo de cada error y en el cierre).
7. **Ningún Hacer usa un concepto sin su Aprender en el plan.** Si Gen necesita uno que no está, lo anota como hueco en el plan.md para Noether (o Jane).
8. **Errores típicos compartidos:** la lista del plan.md la usan los tres; el «predice y revela» del Aprender y el «encuentra el error» del Hacer trabajan el mismo error con las mismas palabras.
9. **Si alguien cambia un id, un personaje o un documento**, lo anota en el plan del tema el mismo día.

## 5. Lo que Gen necesita para el piloto de Precálculo
- De **Noether**: el `plan.md` con las ideas, la lista de errores típicos (p. ej. (a+b)² = a²+b², sacar factor común «a medias»), el ejemplo resuelto completo de cada método y los colores por término.
- De **Jane**: qué ideas llevan video, para enlazar el botón Repasar.
- De **Erwin** (Célula A): teclado matemático, KaTeX y revisor de expresiones (issue #851).
