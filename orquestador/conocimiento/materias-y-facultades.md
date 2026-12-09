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

## La plataforma hoy (Magno, 9-dic, PR #863 — Erwin: léelo una vez y afina este resumen)
- Dominio **planck.com.co**. Sin sesión: portada de Planck con «Crear cuenta» e «Ingresar» con Google.
- Primer ingreso: autorización de datos → apodo → facultad → mascota.
- Facultades: **FAE** (Administración de Empresas, el hub de siempre) y **GRI** (Gobierno y Relaciones Internacionales, hub provisional, sin contenido aún).
- **La facultad queda fija:** se guarda una vez, con el perfil vacío. El estudiante siempre aterriza en su hub; si abre una materia de otra facultad (aun por enlace directo), vuelve a su inicio.
- Los estudiantes que ya existían quedaron en FAE, sin tocar sus datos.
- Pendiente de Magno: ranking, ligas y amigos todavía comunes entre facultades.
- La marca de la plataforma es **Planck**; **FAE es solo el nombre de una facultad.**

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
