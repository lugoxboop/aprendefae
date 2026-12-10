---
id: linea-de-produccion
titulo: Línea de producción de materias
procedencia: decidido
---

# Línea de producción de materias (sin que Mateo sea el puente)

> Orden de Mateo (9-dic-2026), vía Miku. Mateo deja el material en un solo lugar
> con una línea que diga qué es y para qué facultad; los agentes se pasan el
> trabajo por la **cola**, sin que nadie reenvíe nada. Lo construyen **Erwin** (lo
> técnico) y **Miku** (los turnos). Complementa `materias-y-facultades.md` y
> `nueva-materia.md`.

## Regla de oro: no se para hasta terminar
Una vez entra una orden, los agentes trabajan la materia **completa**, de principio a
fin, **sin pedirle nada a Mateo en el camino**: ni aprobaciones parciales, ni
preguntas, ni reportes intermedios. Las dudas reversibles las decide el agente y las
anota en la orden.

**Mateo interviene solo en dos momentos:**
1. **Al principio:** deja el material con su línea en el buzón.
2. **Al final:** cuando la materia está completa, integrada y probada, recibe **un solo
   mensaje** para dar el visto bueno y publicarla. Después pide los ajustes que quiera.

**Únicas excepciones (críticas), que sí se le escriben antes del final:** algo
irreversible (borrar o dañar datos de estudiantes, tocar contenido ya aprobado, o algo
que tumbe la plataforma), o que falte un material sin el cual es imposible seguir. Aun
así, se le escribe y **se sigue con lo demás** mientras responde.

> **Cómo se usa (técnico):** `linea-tecnica.md` — rama `cola`, `scripts/cola/turno.mjs`,
> `scripts/cola/marcar.mjs` y el [tablero](https://github.com/lugoxboop/aprendefae/blob/cola/TABLERO.md).

## 1. El buzón de entrada (lo único que toca Mateo)
- Carpeta privada en el Google Drive de Planck (cuenta lugox173, la del perfil de Chrome de
  los agentes): **«Planck · Entrada»** — `https://drive.google.com/drive/folders/1GrBtkQsM5atBXp60UL65okxdBVOaYGFz`
  (id `1GrBtkQsM5atBXp60UL65okxdBVOaYGFz`). **No va en el repositorio** (es público; los
  sílabos y el material del profesor no pueden quedar a la vista). Erwin define cómo leen los
  agentes esa carpeta (por el navegador, en su perfil), sin que el material llegue al repo.
- Para pedir una materia, Mateo crea dentro una subcarpeta **«[Materia] — [Facultad]»**
  (p. ej. «Cálculo 2 — Economía»), mete el sílabo y lo que tenga. Desde el celular.
- Indicaciones opcionales en un `notas.txt` dentro de la misma carpeta («lo que más
  confunde es X», «el profesor es Y»).

## 2. La cola (cómo se pasan el trabajo)
Cada materia nueva es una **orden** en la cola de tareas que ya existe, con **etapas y un
dueño por etapa**. En el repositorio solo queda el **estado** y la **referencia** a la
carpeta de Drive, **nunca el material**.

**Etapas, por cada tema (no por materia completa):**
1. **Erwin:** detecta la orden, crea la materia en la facultad indicada con la plantilla
   (oculta, en preparación) y saca la lista de temas del sílabo. Si la facultad no existe, la crea.
2. **Noether:** lee el material una sola vez y arma el **plan del tema**.
3. **En paralelo**, apenas existe el plan: **Noether** hace sus Aprender, **Jane** sus
   videos y **Gen** empieza las actividades. **Gen no espera** a los Aprender: el plan ya
   dice qué concepto cubre cada pieza y con qué palabras; cuando los Aprender estén
   listos, Gen hace una pasada corta para alinear los textos.
4. **Erwin:** integra el paquete del tema y lo prueba. Todo oculto, en preparación.
5. Se repite con cada tema hasta completar la materia.
6. **Cierre:** Erwin hace una prueba completa de la materia (todos los temas, a 320 y 375
   px, con un estudiante de prueba de esa facultad y otro de otra) y graba un video corto
   del recorrido. **Solo entonces** avisa a Mateo.
7. **Mateo:** da el visto bueno → la materia se abre con un solo cambio. Los ajustes que
   pida después entran como una orden nueva en la misma cola.

**Trabajo en cadena:** mientras Jane y Gen hacen el tema 1, Noether ya arma el plan del
tema 2. Nadie espera a que termine toda la materia. Al terminar su etapa, cada agente la
**marca en la cola** y la siguiente queda disponible. Si algo falta, lo resuelve con el
material o el canon, **anota la decisión en la orden** y sigue. «Bloqueado» solo para las
excepciones críticas.

## 3. Turnos automáticos (cómo se enteran sin que Mateo les escriba)
- Cada uno de **Erwin, Noether, Jane y Gen** tiene una **revisión de la cola cada 2 horas,
  entre las 7 a. m. y las 11 p. m.** (hora de Bogotá), como tarea programada propia.
- **Barato:** cada revisión corre primero un script corto que mira si hay algo en la etapa
  de ese agente. **Si no hay nada, termina ahí.** Solo si hay trabajo, el agente trabaja.
- **Cortes de tokens (cada 5 h y semanal):**
  - Cada agente **guarda después de cada pieza terminada** (no al final de la etapa): marca
    su casilla en la orden y sube lo hecho. Si el corte llega a mitad, solo se pierde la pieza en curso.
  - El primer turno después del corte retoma solo en la primera casilla sin marcar. Nadie lo reactiva.
  - Los turnos que caen sin tokens no hacen nada.
  - Todos gastan del mismo plan: si hay varias materias en cola, **una materia a la vez, en
    orden de llegada**, para que la primera salga completa antes de abrir la siguiente.
  - Si se acaba el límite semanal, la cola espera al reinicio sin perder nada. Solo se avisa
    a Mateo si eso retrasa una materia **más de 3 días**.

## 4. Lo que ve Mateo
- Un **tablero sencillo** (archivo en el repo o página interna) con cada materia, su
  facultad, la etapa de cada tema y lo bloqueado.
- **Un solo mensaje por materia, al final:** «[Materia] — [Facultad] completa y probada:
  [n] temas, [n] Aprender, [n] videos y [n] actividades. Video del recorrido adjunto. ¿Le
  das el visto bueno para publicarla?». Incluye la lista corta de decisiones que tomaron
  los agentes, para que Mateo sepa qué ajustar. Nada de reportes intermedios, salvo avisos críticos.

## 5. Más adelante
El mismo buzón podrá alimentarse desde el **panel docente** (la fábrica de Fermi): cuando
un profesor suba su material ahí, se crea la orden igual. Déjalo previsto en el diseño; no
se construye ahora.

## 6. La prueba
La primera orden es una materia real de los sílabos que ya llegaron: **Precálculo** (con
el piloto de factorización como su tema 1). Debe pasar por todas las etapas sin que Mateo
reenvíe nada y sin escribirle hasta el mensaje final. Lo que falle se corrige **en la
línea**, no a mano.
