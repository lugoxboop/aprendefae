# Logística — plan de la materia (2-dic-2026)

Curso del profesor Andrés Botero H. Los estudiantes estudian solos y hacen un
taller en Excel que reproduce el ejemplo largo de cada capítulo. Pide que
entiendan los conceptos y que «sepan hacer los números». Mateo pidió incluir
los seis PDFs del profesor (no solo los dos temas de la reunión).

| Tema | Fuente | Hilo de historia | Aprender | Hacer |
|---|---|---|---|---|
| Planeación agregada | Render 13, Jacobs 19 | la fábrica de techos de Ciudad Juárez y CA&J | 7 | 11 |
| Pronósticos | Jacobs 18 (sesión 6) | la marca de cafeteras y sus 5 centros | 7 | 12 |
| Inventarios | Render 12 | la distribuidora (Silicon Chips, Sharp, Wohl's…) | 6 | 13 |

- Mecánica central: la **hoja** (`motores/Hoja.jsx`), una hoja de cálculo
  que pide reproducir las columnas del libro celda por celda, con la
  fórmula de Excel visible y la primera fila de ejemplo.
- Fichas en palabras propias: `fichas.md`. Los PDFs NO se suben al repo.
- Lo que hay que preguntarle al profesor: `preguntas-profesor.md`.
- Migración 0285 (36 Hacer, 10 por etapas). Pruebas:
  `src/logistica/__tests__/logistica.test.mjs` (números del libro, regla
  maestra medida, objetos ilustrados que existen).
- Paso 6: todos los objetos son ilustrados ya existentes del banco
  (GP y Macro). No se generaron imágenes nuevas con Gemini en este lote.

> **Nota del 2-dic:** el esqueleto provisional de 7 módulos del brief de abajo se reemplazó por el corte del profesor (3 temas, ids `log-*`, piezas `log26-*`), como ese mismo brief preveía al llegar el material. Se conservan la identidad visual de Erwin (fondo de rutas, tarjeta ámbar) y su índice, que pasa solo al estado publicado.

## (1-dic) Logística — brief de arranque y plan con casillas

> Encargo de Mateo, 2026-12-01 19:21 (Bogotá), a Erwin: «crea la materia de logística para
> que los agentes empiecen a trabajar: el espacio, la temática, la estética». Erwin dejó el
> espacio montado (#PR en la bitácora de Erwin). El contenido lo hacen los agentes de
> siempre: **Gen** las Hacer, **Jane** los Aprender; quien construya (Magno o la célula
> que asigne Miku) sigue el contrato de abajo. Solo se agrega.
>
> SI SE CORTA LA SESIÓN: sigue en la primera casilla sin marcar.

### Dónde vive (el contrato común)

| Qué | Dónde | Quién |
|---|---|---|
| Esqueleto: 7 módulos (= temas) y 26 subtemas | `src/logistica/estructura.js` | Erwin; se ajusta con el syllabus |
| Espacios: piezas de cada módulo + interruptor `PUBLICADAS` | `src/logistica/catalogo.js` | Gen y Jane anotan |
| Componentes de cada pieza | `src/logistica/<módulo>/` | quien construye |
| Fichas, mapa, diseños, elenco | `orquestador/conocimiento/logistica/{fichas,disenos}/`, `mapa.md`, `elenco.md` | Gen (Hacer), Jane (Aprender) |
| Índice de la materia | `src/logistica/IndiceLogistica.jsx` → `#/logistica` | — |
| Reglas que se vigilan solas | `src/logistica/__tests__/estructura.test.mjs` | — |

**Ids de pieza:** prefijo `lg26-` (p. ej. `lg26-inv-h01-cuanto-pedir`), nunca uno ya usado.
**Subtemas:** los de `estructura.js` (`lg-fun-*`, `lg-aba-*`, `lg-inv-*`, `lg-alm-*`, `lg-tra-*`,
`lg-ind-*`, `lg-rev-*`). Nadie crea su propia lista de temas: si el syllabus pide otro corte, se
cambia `estructura.js` una vez y todos lo heredan.

**Cómo se enciende:** con la primera pieza en `PUBLICADAS`, la materia entra sola a
`subjects.js` (vía `materiaParaRegistro`) y el índice pasa de «En construcción» a la plantilla
`TopicIndexView`. Falta entonces (lo hace quien publique, igual que Proyectos): la página de
tema (`TemaLogistica.jsx`, copia de `TemaGP.jsx`), los ids de módulo en `src/ruta.js` y en
`App.jsx`, y la fila de cada Hacer en `supabase/migrations` (pedir número a Erwin: rangos).
Mateo pidió en Proyectos publicar cada lote apenas esté construido; se asume igual aquí
salvo que diga otra cosa.

### Los 7 módulos (provisionales hasta el syllabus)

| # | Módulo (id) | Tono · dibujo | Qué cubre |
|---|---|---|---|
| 1 | La cadena de suministro (`lg-fundamentos`) | índigo · red | qué es la logística, eslabones y flujos, actividades, integración |
| 2 | Compras y abastecimiento (`lg-abastecimiento`) | menta · apretón de manos | proceso de compras, proveedores, costo total, Incoterms |
| 3 | Inventarios (`lg-inventarios`) | ámbar · cajas | tipos, ABC, EOQ, punto de reorden y stock de seguridad, pronóstico |
| 4 | Almacenamiento (`lg-almacenamiento`) | cielo · bodega | funciones del CEDI, layout, picking y despacho, cross-docking |
| 5 | Transporte y distribución (`lg-transporte`) | durazno · camión | modos, ruteo y consolidación, redes, última milla |
| 6 | Servicio, costos e indicadores (`lg-servicio-indicadores`) | violeta · indicador | pedido perfecto, costos y compensaciones, KPI |
| 7 | Logística inversa y sostenible (`lg-inversa`) | lima · reciclaje | devoluciones, logística verde, economía circular |

### La estética (fija; no se reinventa por pieza)

- **Tono de la materia: ámbar** `#E9C46A` (claro `#F1D894`): carga, cinta de bodega, señal
  de ruta. Tarjeta de portada con camión en la pastilla y una ruta en marca de agua.
- **Idea que une todo: «la ruta del producto»** — Proveedor → Bodega → Transporte → Cliente,
  cuatro paradas unidas por una línea punteada. Cada pieza puede situarse en esa ruta
  («estás en la bodega»): es el hilo visual y narrativo de la materia.
- **Fondo:** azul de noche con trama tenue de mapa de rutas (caminos punteados, pines, cajas)
  en ámbar al 9 % (`src/logistica/comun/FondoLogistica.jsx`; para las actividades ya está en
  `FondoMateria`, y en la tarjeta para compartir en `resumen/tarjeta.js`).
- **Detalle de marca:** franja diagonal ámbar tipo cinta de bodega, solo como filo superior
  de las tarjetas grandes (nunca de relleno).
- **Íconos:** lucide, trazo 2–2.2, blanco sobre la pastilla del tono del módulo.
- **Ilustraciones con Gemini** (guía `guia-estilo-imagenes.md`): objetos del mundo
  logístico (cajas, estibas, montacargas, contenedor, camión, bodega con estanterías,
  escáner, pin) en el mismo trazo plano de la casa, fondo liso, paleta de marca + ámbar.
  Nada de fotos ni de clichés de gamificación. Antes de dibujar, buscar en la reserva
  (`src/components/decoracion/piezas.jsx`).
- **Tono de los textos:** casos de empresas colombianas reconocibles (una tienda, una
  distribuidora, un e-commerce): decisiones concretas — cuánto pedir, qué camión, dónde
  ubicar —, nunca definiciones sueltas. Gen define el elenco y el «mundo» (como Altamira en
  Proyectos) en `elenco.md`.

### Casillas

### Etapa 0 — Espacio (Erwin) ✓
- [x] Esqueleto de 7 módulos y 26 subtemas, catálogo vacío con interruptor, pruebas
- [x] Tarjeta en la portada «En construcción · 7 temas en camino», índice con la ruta del producto y los 7 temas «Próximamente»
- [x] Identidad: tono ámbar, un tono y un dibujo por módulo, fondo de rutas (índice, actividades y tarjeta de resumen)
- [ ] Syllabus o material del profesor (pedido a Mateo el 1-dic) → recorte final y `CONFIRMADO = true`

### Etapa 1 — Fichas (Gen, con Jane)
- [ ] Elenco y mundo → `elenco.md`
- [ ] Ficha por módulo → `fichas/`
- [ ] Mapa de lo que se repite entre módulos → `mapa.md`

### Etapa 2 — Por módulo: diseño, construcción, video 320/375, verificador
- [ ] Cadena · [ ] Compras · [ ] Inventarios · [ ] Almacenamiento · [ ] Transporte · [ ] Indicadores · [ ] Inversa

### Etapa 3 — Publicar
1. Ids aprobados a `PUBLICADAS` (catalogo.js).
2. `TemaLogistica.jsx` + rutas de los módulos (ruta.js, App.jsx) — la primera vez.
3. Cada Hacer con su fila en `supabase/migrations`, solo agregando.
