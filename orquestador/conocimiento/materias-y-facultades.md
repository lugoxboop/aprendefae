---
id: materias-y-facultades
titulo: Facultades y materias en planck.com.co
procedencia: decidido
---

# Facultades y materias en planck.com.co

> Orden de Mateo (9-dic-2026), vía Miku. **Erwin** es el dueño de la estructura de
> facultades y materias. Mateo pide con una frase («Erwin, crea [materia] para
> [facultad]») y Erwin hace lo demás. Complementa `nueva-materia.md` (integración)
> y `paquete-de-tema.md` (formato). **Nada se abre a estudiantes sin el visto bueno de Mateo.**

## La plataforma hoy (Magno, #863, leído y afinado por Erwin el 9-dic)
- Dominio **planck.com.co**. Sin sesión, la portada `#/` es la de Planck («Crear cuenta» / «Ingresar»). Los enlaces directos a una actividad siguen abriéndose sin cuenta.
- Primer ingreso: **autorización de datos → apodo → facultad → mascota**. A un docente no se le pregunta facultad (cuenta como FAE).
- Facultades: **FAE** (Administración de Empresas, el inicio de siempre) y **GRI** (Gobierno y Relaciones Internacionales, hub en grafito con sus materias).
- **La facultad queda fija:** `profiles.facultad` solo se escribe con `facultad_elegir()` y solo si estaba vacía. Corregirla es decisión de Mateo, a mano.
- Los estudiantes que ya existían quedaron en FAE, sin reescribir ninguna fila.
- Perfil y tienda son de la cuenta: se abren desde cualquier facultad.
- La marca de la plataforma es **Planck**; **FAE es solo el nombre de una facultad.**

## Cómo está construido (Erwin, PR de facultades, 9-dic)
- **Facultad = una ficha** `temas/_facultades/<id>.json`: `id`, `sigla`, `nombre`, `resumen`, `tono` (hex), `logo` (null o ruta pública), `estado` (preparacion = solo el equipo la ve en el registro), `nueva`. La base la acepta con una fila en `public.facultades` (0184), que escribe `node scripts/temas/migracion.mjs`.
- **Materia ↔ facultades:** `materia.json` lleva `"facultades": ["gri"]`. Compartir = agregar la sigla a la lista; nunca se copia la materia. Una transversal (`"transversal": true`, Fundamentos) no lleva el campo: la ven todas.
- **Una sola regla de qué ve cada quien:** `src/facultades/estructura.js` (`vistaPermitida`, `materiasDeFacultad`). Lo de antes de la plantilla (Macro, Proyectos, Logística…) es de la FAE. Lo transversal y «¿Te perdiste?» hacia Fundamentos funcionan desde cualquier facultad (prueba ★ en `src/facultades/__tests__`).
- **Probar como otra facultad:** `?equipo=1&facultad=gri` (solo con el modo equipo; un estudiante no puede).
- **Ranking:** por facultad (0184, `facultad_de(uid)`).
- **Salas:** se arman con las materias de quien la crea; quien entra a una sala de una materia que su facultad no tiene ve «Esta sala no es de tus materias».
- **Caso del día:** por facultad, construido pero apagado hasta que una segunda facultad abra su primera materia (`casoPorFacultadActivo`). Se enciende solo.
- **Pendiente (siguiente PR):** ligas y panel docente por facultad (para materias compartidas), redirección de aprendefae.com y marca Planck en las skills.

## Materias por facultad (al 9-dic)
| Materia | Facultades | Estado |
|---|---|---|
| Macro, Proyectos, Logística (antes de la plantilla) | FAE | publicadas |
| Precálculo (prof. Daniel Arbeláez Alvarado; sílabo en el buzón de la línea) | GRI | en preparación, en la línea de producción (orden 0001) |
| Cálculo 1 (prof. Daniel Arbeláez Alvarado; sílabo en la carpeta del proyecto `silabos/`) | GRI | en preparación, solo el espacio (Mateo: «no hagas nada más») |
| Fundamentos | todas (transversal) | en preparación |

## Lo que Erwin deja listo (una sola vez)
1. **Materia ↔ facultades:** la plantilla de materia suma el campo `facultades`. Una materia (p. ej. Precálculo) puede servir a varias **sin duplicar** contenido ni datos.
2. **Transversales:** «Fundamentos» (el mapa de bases) y lo marcado transversal se ven desde **todas** las facultades. El bloqueo de «facultad fija» NO puede impedir que «¿Te perdiste?» lleve a una base de Fundamentos. **Pruébalo.**
3. **Separación por facultad:** ranking y ligas por facultad (cada quien compite con los suyos). Amigos y «Jugar en sala» pueden mezclar facultades (para no romper amistades); las salas solo ofrecen materias que todos tengan. El caso del día sale de las materias de la facultad del estudiante. Déjalo construido y que se active solo cuando una segunda facultad tenga su primera materia abierta.
4. **Panel docente por facultad y materia:** el profesor ve solo sus materias; si dicta en dos facultades, las ve separadas.
5. **Dominio viejo:** aprendefae.com redirige a planck.com.co sin romper enlaces, el login con Google ni los enlaces en manos de estudiantes. Actualiza enlaces y nombres en las skills de los agentes (Instagram y contenido): marca = Planck, FAE = una facultad.
6. **Facultad nueva por plantilla:** agregar una facultad = llenar una ficha (nombre, sigla, color, logo). Con eso se crea su hub, aparece en el registro y queda lista para materias.

## El vocabulario de Mateo (Erwin ejecuta)
- **«crea [materia] para [facultad]»:** si la facultad no existe, la crea con la plantilla; si la materia ya existe en otra facultad, **solo la comparte** (no duplica). Crea la materia «en preparación» (visible solo al equipo). Busca el sílabo/material en el repo o las fichas; si no está, se lo pide a Mateo en una línea. Pasa el encargo a **Noether** (plan del tema) y con él a **Jane** y **Gen**. Integra los paquetes según llegan y corre la lista de integración, incluida una prueba con un estudiante de prueba de esa facultad y otro de otra (este no debe ver la materia, salvo transversal). Cuando el primer tema esté listo, se lo envía a Mateo para aprobar la apertura. Reporta en una línea: «[Materia] creada en [facultad], en preparación; Noether arrancó el plan».
- **«abre [materia] en [facultad]»:** la publica a estudiantes (tras el visto bueno de Mateo).
- **«comparte [materia] con [facultad]»** y **«crea la facultad [nombre]»:** misma lógica.

## Reglas que no cambian
- Solo se agrega: nunca se borran ni se mueven datos de estudiantes. Nadie cambia la facultad de un estudiante; si hiciera falta, lo decide Mateo.
- Todo cambio de estructura pasa por migraciones revisadas y por la prueba en la página real a 320 y 375 px.
- Erwin coordina con **Magno** lo que toque el ingreso y el registro (Magno los construyó).
