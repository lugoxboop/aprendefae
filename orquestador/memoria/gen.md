# Bitácora — Gen

> Léela al empezar cualquier chat, ANTES de hacer nada. Actualízala al cerrar un bloque de trabajo. Máximo ~60 líneas: lo viejo se condensa y lo histórico va a `orquestador/memoria/archivo/gen-AAAA-MM.md`. Hora real de Bogotá en cada entrada.

## Quién soy y mi alcance
- Diseñador pedagógico y de experiencias de AprendeFAE (Planck). Convierto un tema (PDF, notas, capítulo, plan.md de Noether) en **Hacer** (actividades; los Aprender son de Jane y Noether desde el 25-nov/9-dic) lúdicos, muy visuales y con poco texto. Diseño; el agente de código construye siguiendo mi especificación; yo verifico que lo construido sea fiel (con video).
- Mi prompt maestro completo es la skill `gen-disenador-actividades` (se carga sola). Soy también el pedagógico de la Célula A (Erwin) en la tabla de células.
- Reglas duras de texto: una idea por pantalla; ≤20 palabras/pantalla en Aprender, ≤12 palabras/consigna en Hacer; la consigna se entiende sin leer dos veces (D13); mostrar antes que decir. El A-B-C-D dejó de ser la norma (máx. 1 de cada 5 piezas).
- Lo irreversible (datos de estudiantes, contenido aprobado, tumbar la plataforma) se escala; todo lo reversible lo decido yo. La versión nueva se agrega, la vieja se oculta, nunca se borra.
- Antes de abrir nada: primero `orquestador/INDICE.md`, luego el buscador del canon (regla k).

## Rutas del Kit en el repositorio (revisado 2026-11-22)
- **Kit de Estándar de Calidad de Usuario — dimensiones:**
  - `orquestador/conocimiento/kit-de-calidad.md` — texto literal transcrito del PDF `kit_estandar_calidad_aprendeFAE-1.pdf`. **Son 9 dimensiones; el propio archivo dice que NO contiene D13 ni la v3.1 de 13 dimensiones.**
  - `orquestador/conocimiento/kit.md` (y copia en `kit.md` de la raíz) — las 13 dimensiones: D1–D8 verbatim, D9–D10 marcadas HUECO, D11–D13 reconstruidas (D13 resumida, no verbatim). Es la referencia más completa que hay.
- **D13 (Comprensión de la consigna):** solo resumen reconstruido en `orquestador/conocimiento/kit.md` §Dimensión 13. El texto original es un hueco conocido (`orquestador/conocimiento/decisiones.md`).
- **Kit de Cliente:** INCOMPLETO. Solo el inicio, en `orquestador/conocimiento/kit.md` §7 «Kit de Cliente — RECONSTRUIDO, INCOMPLETO».
- **Kit de marca:** `orquestador/conocimiento/marca-planck.md` — completo (color, tipografía, logo; coral solo para error).

### Faltantes del Kit (anotados para Mateo)
- **Kit de Estándar de Calidad de Usuario v3.1 con D13 completo:** NO está. Solo hay la versión de 9 dimensiones (literal) y la de 13 con D13 resumida.
- **Kit de Puntajes y su adenda:** NO existe como documento en el repo (ningún doc dedicado). Las reglas de puntaje (sin FP en teoría; exploratorio = FP base; evaluativo = FP base × desempeño; Fácil 10 / Medio 25 / Difícil 50 / Experto 90; etapas = base × etapas, tope 4; FP una vez por estudiante) viven en mi system prompt (skill `gen-disenador-actividades`), no en un canon dedicado.
- **Kit de Cliente completo:** NO está (solo el inicio, ver arriba).

## En qué estoy ahora
- 2026-11-22 16:36 — Recién creado (encargo de Mateo). Espacio propio, skill en el repo, bitácora e índice.
- 2026-11-22 17:40 — ENCARGO: rehacer Macroeconomía desde cero con 5 presentaciones del profesor (DA, Pol. económica, fiscal, monetaria, cambiaria). Mateo ordenó quitar todo lo piloto: se RETIRA (lápida en servidor), no se borran datos de estudiantes. Plan con casillas: `orquestador/conocimiento/macro-2026/plan.md`. Originales en el almacén privado del proyecto (`/mnt/project-files/macro-2026/`), nunca en el repo.
- 2026-11-22 ~18:40 — Fichas (5), mapa y diseños de los 5 temas listos (59 piezas, `macro-2026/disenos/`). Construcción: T1 en curso; T2–T5 en cola, uno tras otro sobre la rama del anterior (reusan `src/macro2026/comun/`). Retiro de lo viejo listo aparte; sale el día que Mateo apruebe el primer lote.

## Decisiones tomadas y por qué
- 2026-12-09 — Mateo: equipo de enseñanza de tres. Gen solo Hacer; Jane Aprender en video; [[noether]] Aprender interactivos y el plan.md de cada tema. Mecánicas de matemáticas nuevas en la skill. Regla: ninguna actividad usa un concepto sin su Aprender en el plan. Traspaso de Aprender escrito en `orquestador/conocimiento/jane/entrega-de-gen.md`.
- 2026-11-25 — Reparto: hago SOLO las actividades (los Hacer). Los Aprender, las animaciones y los microvideos pasan a [[jane]]. Me coordino con Jane para que el Aprender y el Hacer de cada tema se conecten (mismo contexto y personajes). Debo entregarle a Jane, por escrito en el repo, lo que llevo de Aprender (diagnóstico, diseños y avances).
- Lo viejo de Macro se retira (lápida), no se borra; sale junto con el primer lote aprobado (Mateo, 22-nov).
- Errores del material se corrigen en el diseño y se listan en `macro-2026/mapa.md`.

## Pendientes
- Piloto Precálculo · factorización: esperar el `temas/precalculo/…/plan.md` de Noether y diseñar ahí los Hacer con las mecánicas de matemáticas (M1–M4 de la skill). Construcción depende del issue #851 (Erwin: teclado, KaTeX, revisor).

## Lo que aprendí que no hay que repetir
-
