/*
 * Registro de materias, temas y actividades realmente disponibles.
 * Esta es la única fuente de verdad de qué existe: si algo no está aquí,
 * no se muestra. Nada de temas de relleno ni fechas inventadas.
 *
 * ---------------------------------------------------------------------------
 * CLASIFICACIÓN DE ACTIVIDADES
 *
 * La clasificación la define Gen (pedagogía), no el código. Aquí solo se
 * transcribe, y la interfaz la refleja sola:
 *
 *   { tipo: APRENDER }  material explicativo. No otorga FP nunca.
 *   { tipo: HACER, modalidad, dificultad, fpBase }  juego que otorga FP.
 *
 * Una actividad SIN `clasificacion` es una que Gen todavía no ha clasificado:
 * no lleva insignia y no se conecta a FP. Es un estado válido y deliberado,
 * no un olvido — por eso se representa con la ausencia del dato y no con un
 * caso especial en el código.
 *
 * Para añadir una actividad nueva basta con agregarla a esta lista con su
 * clasificación: no hay que tocar componentes.
 * ---------------------------------------------------------------------------
 */

import { materiaParaRegistro } from "../gestion-proyectos/catalogo.js";
import { materiaParaRegistro as materiaLogistica } from "../logistica/catalogo.js";
import { materiasPlantilla, materiaParaRegistro as materiaDePlantilla } from "../materias/registro.js";

export const APRENDER = "aprender";
export const HACER = "hacer";

export const ETIQUETAS = {
  [APRENDER]: "Aprender",
  [HACER]: "Hacer",
};

export const SUBJECTS = {
  /*
   * ═══════════════════════ MACROECONOMÍA — EN CONSTRUCCIÓN ═══════════════════════
   *
   * Sin temas desde el 22-nov-2026, por orden de Mateo: todo el material de
   * Demanda Agregada, Política Económica, Política Fiscal y Política Monetaria
   * se retiró para rehacerlo desde cero con material nuevo. La materia sigue
   * en la portada con su tarjeta y su índice, y el índice, al no tener temas,
   * dice EMPTY_TOPICS_MESSAGE.
   *
   * LO QUE SE RETIRÓ NO SE BORRÓ DEL SERVIDOR. Las 59 actividades con fila
   * quedaron como lápida (`retirada = true`) en la 0258, y el FP que los
   * estudiantes ganaron con ellas sigue entero en fp_history. Sus nombres
   * viven en src/data/retiradas.js para que el panel docente no enseñe ids
   * crudos. La tabla completa y el commit que guarda el código viejo están en
   * orquestador/conocimiento/macro-2026/respaldo-retiro.md.
   *
   * EL MATERIAL NUEVO ENTRA CON IDS NUEVOS. Reusar un id retirado haría que el
   * historial viejo contara como si fuera de la pieza nueva, y que la lápida
   * tuviera que «resucitar» —catalogo.test.mjs no deja ofrecer una retirada—.
   */
  macroeconomia: {
    id: "macroeconomia",
    name: "Macroeconomía",
    topics: [
      /*
       * MACRO 2026 · T1 DEMANDA AGREGADA, PUBLICADA POR PARTES (Mateo, 22-nov).
       * Lote 1: las seis Aprender. Lote 2: las seis Hacer. Son las piezas anotadas en PUBLICADAS_T1
       * (src/macro2026/demanda-agregada/catalogo.js), con su mismo id y nombre;
       * t1-modelo-y-bancos.test.mjs exige que las dos listas coincidan. Las
       * Hacer entran después, cada una con su fila en supabase/migrations.
       *
       * El id del tema es el de siempre; los de las actividades son nuevos
       * (da26-*): ninguno reusa un id retirado en la 0258.
       */
      {
        id: "demanda-agregada",
        title: "Demanda agregada",
        actividades: [
          /* El microvideo A0 (lote 3, 25-nov) se retiró el 29-nov-2026: era de prueba (Mateo).
             Los avances que ya guardaron los estudiantes con ese id no se tocan. */
          { id: "da26-a1-carrito", nombre: "El carrito de la economía", clasificacion: { tipo: APRENDER } },
          { id: "da26-a2-vaso-renta", nombre: "El vaso de la renta", clasificacion: { tipo: APRENDER } },
          { id: "da26-a3-columpio-tasa", nombre: "El columpio de la tasa", clasificacion: { tipo: APRENDER } },
          { id: "da26-a4-no-miran-renta", nombre: "Los que no miran la renta", clasificacion: { tipo: APRENDER } },
          { id: "da26-a5-bisagra-ascensor", nombre: "Bisagra y ascensor", clasificacion: { tipo: APRENDER } },
          { id: "da26-a6-eco-multiplicador", nombre: "El eco del multiplicador", clasificacion: { tipo: APRENDER } },
          /*
           * Lote 2: las seis Hacer, en el orden del camino, con la misma
           * clasificación que su fila de la 0270 (catalogo.test.mjs y el
           * guardián lo vigilan) y que src/macro2026/demanda-agregada/catalogo.js.
           */
          { id: "da26-h1-llena-carrito", nombre: "Llena el carrito", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "facil", fpBase: 10 } },
          { id: "da26-h4-empresario", nombre: "Lo que oyó el empresario", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "dificil", fpBase: 50 } },
          { id: "da26-h3-gira-o-sube", nombre: "¿Gira o sube?", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
          { id: "da26-h2-arma-formula", nombre: "Arma la fórmula", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25, etapas: 3 } },
          { id: "da26-h5-libreta", nombre: "La libreta de la analista", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "dificil", fpBase: 50 } },
          { id: "da26-h6-meta", nombre: "Lleva la economía a la meta", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25, etapas: 3 } },
        ],
      },
      /*
       * MACRO 2026 · T2 POLÍTICA ECONÓMICA (lote 2): las cinco Aprender de
       * PUBLICADAS_T2 (src/macro2026/politica-economica/catalogo.js), con su
       * mismo id y nombre; t2-textos-y-bancos.test.mjs exige que coincidan.
       * Las Hacer entraron en el lote 3, cada una con su fila en la 0271.
       * El id del tema es el de siempre; los de las actividades son nuevos
       * (pe26-*): ninguno reusa un id retirado en la 0258.
       */
      {
        id: "politica-economica",
        title: "Política económica",
        actividades: [
          { id: "pe26-a1-mecanico", nombre: "¿Mecánico o te arreglas solo?", clasificacion: { tipo: APRENDER } },
          { id: "pe26-a2-fiebre", nombre: "La economía con fiebre", clasificacion: { tipo: APRENDER } },
          { id: "pe26-a3-problema-resuelto", nombre: "El problema, resuelto", clasificacion: { tipo: APRENDER } },
          { id: "pe26-a4-perillas", nombre: "Las perillas de la demanda", clasificacion: { tipo: APRENDER } },
          { id: "pe26-a5-escalera", nombre: "La escalera de la política", clasificacion: { tipo: APRENDER } },
          /*
           * Lote 3: las cinco Hacer, en el orden del camino. Cada una con la
           * misma clasificación que su fila de la 0271 (catalogo.test.mjs y el
           * guardián lo vigilan) y que src/macro2026/politica-economica/catalogo.js.
           */
          { id: "pe26-h3-cables", nombre: "Conecta los cables", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
          { id: "pe26-h1-seis-cajones", nombre: "Seis peldaños", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
          { id: "pe26-h2-grupo-logico", nombre: "Arma el grupo lógico", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "dificil", fpBase: 50, etapas: 3 } },
          { id: "pe26-h4-expediente", nombre: "El peldaño que no encaja", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "dificil", fpBase: 50 } },
          { id: "pe26-h5-dos-fiebres", nombre: "Un paciente, dos fiebres", clasificacion: { tipo: HACER, modalidad: "exploratoria", dificultad: "medio", fpBase: 25 } },
        ],
      },
      /*
       * MACRO 2026 · T3 POLÍTICA FISCAL (lote 4): las once piezas de
       * PUBLICADAS_T3 (src/macro2026/politica-fiscal/catalogo.js), con su
       * mismo id y nombre, en el orden del camino; t3-textos-y-bancos.test.mjs
       * exige que coincidan. Cada Hacer con la misma clasificación que su fila
       * de la 0272 (catalogo.test.mjs y el guardián lo vigilan). El id del
       * tema es el de siempre; los de las actividades son nuevos (pf26-*):
       * ninguno reusa un id retirado en la 0258.
       */
      {
        id: "politica-fiscal",
        title: "Política fiscal",
        actividades: [
          { id: "pf26-a1-lupa", nombre: "La lupa de seis caras", clasificacion: { tipo: APRENDER } },
          { id: "pf26-a2-buzones", nombre: "Tres buzones", clasificacion: { tipo: APRENDER } },
          { id: "pf26-a3-cajeros", nombre: "Dos cajeros", clasificacion: { tipo: APRENDER } },
          { id: "pf26-a4-tanque", nombre: "El tanque del Estado", clasificacion: { tipo: APRENDER } },
          { id: "pf26-a5-balanza", nombre: "La balanza fiscal", clasificacion: { tipo: APRENDER } },
          { id: "pf26-h1-moneda", nombre: "Echa la moneda", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "facil", fpBase: 10 } },
          { id: "pf26-h2-cajero", nombre: "¿Qué cajero te cobra?", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "facil", fpBase: 10 } },
          { id: "pf26-h3-factura", nombre: "La factura con lupa", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25, etapas: 3 } },
          { id: "pf26-h5-montanas", nombre: "Las dos montañas", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
          { id: "pf26-h4-expande", nombre: "¿Expande o contrae?", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
          { id: "pf26-h6-memo", nombre: "El memo de la gerencia", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "dificil", fpBase: 50 } },
        ],
      },
      /*
       * MACRO 2026 · T4 POLÍTICA MONETARIA (lote 5, publicado al terminar,
       * como pidió Mateo): las trece piezas de PUBLICADAS_T4
       * (src/macro2026/politica-monetaria/catalogo.js), con su mismo id y
       * nombre, en el orden del camino; t4-textos-y-bancos.test.mjs exige que
       * coincidan. Cada Hacer con la misma clasificación que su fila de la
       * 0273 (catalogo.test.mjs y el guardián lo vigilan). El id del tema es
       * el de siempre; los de las actividades son nuevos (pm26-*): ninguno
       * reusa un id retirado en la 0258.
       */
      {
        id: "politica-monetaria",
        title: "Política monetaria",
        actividades: [
          { id: "pm26-a1-billetera", nombre: "Lo que llevas en la billetera", clasificacion: { tipo: APRENDER } },
          { id: "pm26-a2-ventanilla", nombre: "La ventanilla del BanRep", clasificacion: { tipo: APRENDER } },
          { id: "pm26-a3-cascada", nombre: "La cascada de vasos", clasificacion: { tipo: APRENDER } },
          { id: "pm26-a4-cajas", nombre: "Bóveda y cajas", clasificacion: { tipo: APRENDER } },
          { id: "pm26-a5-precio-dinero", nombre: "El precio del dinero", clasificacion: { tipo: APRENDER } },
          { id: "pm26-a6-palancas", nombre: "Tres palancas", clasificacion: { tipo: APRENDER } },
          { id: "pm26-a7-termostato", nombre: "El termostato", clasificacion: { tipo: APRENDER } },
          { id: "pm26-h1-entra-sale", nombre: "¿Entra o sale dinero?", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
          { id: "pm26-h2-cascada-meta", nombre: "Ajusta la cascada", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "facil", fpBase: 10, etapas: 3 } },
          { id: "pm26-h3-cajas", nombre: "Cada depósito a su caja", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
          { id: "pm26-h4-mueve-tasa", nombre: "Mueve la curva, mira la tasa", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
          { id: "pm26-h6-domino", nombre: "El dominó de la tasa", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
          { id: "pm26-h5-junta", nombre: "La Junta decide", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "dificil", fpBase: 50 } },
        ],
      },
      /*
       * MACRO 2026 · T5 POLÍTICA CAMBIARIA (lote 6, publicado al terminar,
       * como pidió Mateo): las trece piezas de PUBLICADAS_T5
       * (src/macro2026/politica-cambiaria/catalogo.js), con su mismo id y
       * nombre, en el orden del camino; t5-textos-y-bancos.test.mjs exige que
       * coincidan. Cada Hacer con la misma clasificación que su fila de la
       * 0274 (catalogo.test.mjs y el guardián lo vigilan). El tema es nuevo;
       * los ids de las actividades también (pc26-*).
       */
      {
        id: "politica-cambiaria",
        title: "Política cambiaria",
        actividades: [
          { id: "pc26-a1-balanza", nombre: "La balanza del dólar", clasificacion: { tipo: APRENDER } },
          { id: "pc26-a2-subasta", nombre: "La subasta de dólares", clasificacion: { tipo: APRENDER } },
          { id: "pc26-a3-nominal-real", nombre: "Nominal no es real", clasificacion: { tipo: APRENDER } },
          { id: "pc26-a4-banano", nombre: "La tonelada de banano", clasificacion: { tipo: APRENDER } },
          { id: "pc26-a5-tuberias", nombre: "Dos tuberías", clasificacion: { tipo: APRENDER } },
          { id: "pc26-a6-imanes", nombre: "Imanes de capital", clasificacion: { tipo: APRENDER } },
          { id: "pc26-a7-correa", nombre: "La correa del dólar", clasificacion: { tipo: APRENDER } },
          { id: "pc26-h1-quien-aprecia", nombre: "¿Quién se apreció?", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "facil", fpBase: 10 } },
          { id: "pc26-h2-empuja-curva", nombre: "Empuja la curva", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
          { id: "pc26-h3-aguja", nombre: "La aguja del real", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "dificil", fpBase: 50 } },
          { id: "pc26-h4-a-quien-sirve", nombre: "¿A quién le sirve?", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
          { id: "pc26-h5-donde-ahorro", nombre: "¿Aquí o afuera?", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "dificil", fpBase: 50 } },
          { id: "pc26-h6-correa", nombre: "Cada hecho a su correa", clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 } },
        ],
      },
    ],
  },
  /*
   * ═══════════════════════ CONTABILIDAD — RETIRADA ═══════════════════════
   *
   * Salió de la plataforma el 28-nov-2026 por orden de Mateo: la materia
   * entera, con sus diez temas y su Repaso Diario. No hay nada aquí a
   * propósito: todo lo que recorre SUBJECTS (portada, medallas, panel
   * docente, Repaso, Clase en vivo, salas) deja de verla sin una excepción
   * por sitio.
   *
   * LO QUE SE RETIRÓ NO SE BORRÓ DEL SERVIDOR. Sus 64 actividades con fila
   * quedan como lápida (`retirada = true`) en la 0284, y el FP que los
   * estudiantes ganaron con ellas sigue entero en fp_history. Sus nombres
   * viven en src/data/retiradas.js. El código entero, el commit que lo
   * guarda y la tabla de ids están en
   * orquestador/conocimiento/contabilidad-retiro/respaldo-retiro.md.
   */
  "pensamiento-estrategico": {
    id: "pensamiento-estrategico",
    name: "Pensamiento Estratégico",
    topics: [
      {
        id: "pensamiento-sistemico",
        title: "Pensamiento Sistémico",
        actividades: [
          {
            id: "comparador-cadena-red",
            nombre: "Comparador cadena/red",
            clasificacion: { tipo: APRENDER },
          },
          {
            id: "constructor-mapa-causal",
            nombre: "Constructor de mapa causal",
            clasificacion: {
              tipo: HACER,
              modalidad: "evaluativa",
              dificultad: "dificil",
              fpBase: 50,
            },
          },
        ],
      },
      {
        id: "modelo-iceberg",
        title: "Modelo del Iceberg",
        actividades: [
          {
            id: "buceo-progresivo",
            nombre: "Buceo progresivo",
            clasificacion: { tipo: APRENDER },
          },
          {
            /*
             * Recordar. La dificultad que se declara aquí es la del modo fácil;
             * el modo experto la sube a "dificil" al completar, porque pide
             * sacar el término de memoria en vez de reconocerlo entre cuatro.
             */
            id: "camara-presion",
            nombre: "Cámara de presión",
            clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 },
          },
          {
            /* Aplicar: clasificar frases de un caso nuevo, con trampas. */
            id: "radar-profundidad",
            nombre: "Radar de profundidad",
            clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 25 },
          },
          {
            /* Analizar: el caso Blockbuster entero, y dónde valía intervenir. */
            id: "expediente-rescate",
            nombre: "Expediente de rescate",
            clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "dificil", fpBase: 50 },
          },
          {
            /*
             * Evaluar: tres explicaciones que funcionan, ordenadas por cuánto
             * explican. Experto como el arquitecto, y por lo mismo: no hay
             * respuesta que se vea mal a simple vista.
             *
             * Va ANTES del arquitecto porque este orden es el que dibuja el
             * camino, y en Bloom evaluar viene antes que crear.
             */
            id: "tribunal-profundidad",
            nombre: "Tribunal de profundidad",
            clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "experto", fpBase: 90 },
          },
          {
            /* Crear: armar un iceberg desde cero, con un banco lleno de ruido. */
            id: "arquitecto-profundidades",
            nombre: "Arquitecto de las profundidades",
            clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "experto", fpBase: 90 },
          },
          {
            /*
             * Efecto protégé: explicárselo a alguien que baja por primera vez.
             * Se pidió "media-alta" y las gradas del motor son cuatro
             * —facil/medio/dificil/experto—, así que no hay un escalón entre
             * medio y difícil. Va a difícil: elegir cinco frases de once y
             * ordenarlas está más cerca de eso que de reconocer un término.
             */
            id: "transmision-superficie",
            nombre: "Transmisión a la superficie",
            clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "dificil", fpBase: 50 },
          },
          {
            /* Práctica intercalada: los cuatro casos mezclados, nunca agrupados. */
            id: "corriente-cruzada",
            nombre: "Corriente cruzada",
            clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "dificil", fpBase: 50 },
          },
          {
            /*
             * EL DESAFÍO DEL TEMA, y no una octava actividad.
             *
             * `desafio: true` lo saca de actividadesDeTipo(), que es lo que
             * dibuja el camino y lo que cuenta para "tema completo" y para las
             * medallas. Si contara, un desafío opcional de cuatro etapas se
             * volvería obligatorio para cerrar el tema, que es justo lo que no
             * queremos: está al lado del camino, no dentro.
             *
             * `etapas: 4` es lo que dispara la regla del Kit para desafíos
             * compuestos: base × etapas = 90 × 4 = 360. La multiplicación la
             * hace el servidor; aquí solo se declara, y catalogo.test.mjs
             * comprueba que los dos digan lo mismo.
             */
            id: "proyecto-arca",
            nombre: "El Proyecto del Arca",
            clasificacion: {
              tipo: HACER,
              modalidad: "evaluativa",
              dificultad: "experto",
              fpBase: 90,
              etapas: 4,
              desafio: true,
            },
          },
        ],
      },
      {
        id: "fuerzas-porter",
        title: "Fuerzas de Porter",
        actividades: [
          {
            id: "batalla-industrias",
            nombre: "Batalla de industrias",
            clasificacion: { tipo: APRENDER },
          },
          {
            /*
             * Material, no juego: el termómetro promedia los pesos fijos de las
             * opciones que el estudiante elige y pinta el resultado. No hay un
             * perfil del gimnasio contra el cual validar, así que no existe
             * respuesta incorrecta que puntuar.
             */
            id: "termometro-fuerza",
            nombre: "Termómetro por fuerza",
            clasificacion: { tipo: APRENDER },
          },
          {
            id: "asedio-estrategico",
            nombre: "Asedio Estratégico — Defiende tu Margen",
            clasificacion: {
              tipo: HACER,
              modalidad: "evaluativa",
              dificultad: "dificil",
              fpBase: 50,
            },
          },
        ],
      },
    ],
  },
  /*
   * GESTIÓN DE PROYECTOS (27-nov-2026), sobre la Guía del PMBOK 6.ª ed. La
   * entrada sale de src/gestion-proyectos/catalogo.js (materiaParaRegistro):
   * los módulos de estructura.js como temas y, en cada uno, solo lo que está
   * en PUBLICADAS. Hoy: gp-fundamentos con GP-01 (Jane) y las 18 Hacer de los
   * caps. 1-2 (Gen), cuyas filas del servidor están en la 0276. Un solo sitio
   * donde se anota cada pieza: no hay copia que se pueda separar.
   */
  "gestion-proyectos": materiaParaRegistro(),
  /*
   * LOGÍSTICA (2-dic-2026), curso del profesor Andrés Botero: planeación
   * agregada, pronósticos e inventarios. Sale de src/logistica/catalogo.js;
   * las filas de sus Hacer están en la 0285.
   */
  logistica: materiaLogistica(),
  /*
   * LAS MATERIAS DE LA PLANTILLA (9-dic-2026, Erwin): cada una entra por su
   * temas/<materia>/materia.json y sus paquetes de tema, sin tocar este
   * archivo. Sus Hacer tienen fila en el catálogo del rango 0300-0499.
   */
  ...Object.fromEntries(materiasPlantilla().map((m) => [m.id, materiaDePlantilla(m)])),
};

/*
 * Las actividades de un tema que son de un tipo (APRENDER u HACER).
 *
 * LOS DESAFÍOS NO SALEN POR AQUÍ. Un nodo de desafío es contenido del tema,
 * pero no forma parte de su recorrido: no se numera en el camino, no cuenta
 * para "tema completo" ni para las medallas de materia, y no suma en el
 * contador de la tarjeta partida. Todo eso cuelga de esta función, así que
 * excluirlos aquí es excluirlos de las cinco cosas a la vez.
 *
 * Si contaran, un desafío opcional se volvería requisito para cerrar el tema,
 * que es exactamente el bloqueo encubierto que el camino evita por diseño.
 */
export function actividadesDeTipo(topic, tipo) {
  return (topic?.actividades ?? []).filter(
    (a) => a.clasificacion?.tipo === tipo && !a.clasificacion?.desafio
  );
}

/*
 * TEMAS OCULTOS AL ESTUDIANTE: los que existen en el registro pero el índice
 * no ofrece. Hoy ninguno. Los seis que se ocultaron el 23-oct-2026 eran de
 * Contabilidad y salieron con la materia el 28-nov-2026 (ver su bloque arriba).
 * La función se queda porque la vista la usa y ocultar un tema sigue siendo
 * asunto de la vista, no del registro: se añade el id y listo.
 */
export const TEMAS_OCULTOS = new Set([]);

/** Los temas de una materia que el estudiante ve en el índice, en su orden. */
export function temasVisibles(materia) {
  return (materia?.topics ?? []).filter((t) => !TEMAS_OCULTOS.has(t.id));
}

/* El desafío de un tema, si tiene. Hoy hay como mucho uno por tema. */
export function desafioDe(topic) {
  return (topic?.actividades ?? []).find((a) => a.clasificacion?.desafio) ?? null;
}

/*
 * Si un tema tiene contenido de ese tipo. Es lo que decide si la opción se
 * ofrece o se muestra como "aún no disponible": la respuesta sale del dato, no
 * de una lista de excepciones por tema.
 */
export function tieneContenidoDe(topic, tipo) {
  return actividadesDeTipo(topic, tipo).length > 0;
}

/* Busca la clasificación de una actividad concreta dentro de un tema. */
export function clasificacionDe(subjectId, topicId, actividadId) {
  const topic = SUBJECTS[subjectId]?.topics.find((t) => t.id === topicId);
  return topic?.actividades?.find((a) => a.id === actividadId)?.clasificacion ?? null;
}

/*
 * Tipos distintos presentes en un tema, en orden estable.
 * Un tema con actividades de los dos tipos muestra las dos insignias.
 */
export function tiposDeTema(topic) {
  const vistos = [];
  for (const act of topic.actividades ?? []) {
    const tipo = act.clasificacion?.tipo;
    if (tipo && !vistos.includes(tipo)) vistos.push(tipo);
  }
  return vistos;
}

/*
 * El nombre legible de una actividad, buscado por id en todas las materias.
 *
 * Existe para el panel docente: fp_history guarda ids y un profesor no tiene
 * por qué leer "arma-grupo-logico". Devuelve null si el id no está en el
 * catálogo —una actividad retirada, por ejemplo— y quien llama decide qué
 * enseñar entonces; devolver el id disfrazado de nombre sería peor.
 */
const NOMBRES_POR_ID = new Map();
/*
 * Y dónde vive cada actividad. Se llena en el mismo recorrido: separarlo en un
 * segundo bucle sobre lo mismo sería una segunda oportunidad de que uno se
 * quedara desactualizado respecto al otro.
 */
const UBICACION_POR_ID = new Map();
for (const materia of Object.values(SUBJECTS)) {
  for (const tema of materia.topics ?? []) {
    for (const a of tema.actividades ?? []) {
      if (a.id && a.nombre) NOMBRES_POR_ID.set(a.id, a.nombre);
      if (a.id) UBICACION_POR_ID.set(a.id, { materiaId: materia.id, temaId: tema.id });
    }
  }
}

/**
 * En qué materia y tema vive una actividad, o null si no es una del catálogo.
 *
 * Lo necesitan las dos direcciones del enlace de rendimiento: el enlace que sale
 * de una actividad tiene que saber su materia para preguntar si el docente está
 * autorizado EN ELLA, y el panel tiene que saberla para abrirse en la materia
 * correcta cuando llega con una actividad en la URL.
 */
export function ubicacionDeActividad(activityId) {
  return UBICACION_POR_ID.get(activityId) ?? null;
}

/*
 * Y los ids que el servidor conoce pero no son una entrada del catálogo del
 * cliente. Hoy solo uno: el modo experto de la cámara se registra con id
 * propio porque paga distinto, pero no es otra actividad en el camino. La
 * excepción ya está documentada en catalogo.test.mjs; aquí solo se le pone
 * nombre para que el panel no enseñe un id crudo.
 */
const ALIAS = { "camara-presion-experto": "Cámara de presión · modo experto" };

/*
 * ═══════════ ACTIVIDADES TRANSVERSALES ═══════════
 *
 * Actividades que dan FP pero NO pertenecen al camino de ningún tema: no están
 * dentro de `topics`, así que ningún camino ni bloque las pinta, y las
 * medallas de "materia completa" no las cuentan.
 *
 * El Repaso Diario es la primera. Su entrada es el banner que va sobre la
 * rejilla de temas. `indice` dice bajo qué índice aparece esa entrada, y NADA
 * MÁS: qué materias alimentan su pool se decide en src/repaso/repaso.js,
 * aparte, para que moverla de índice el día que entre Pensamiento Estratégico
 * no toque ni el banner ni el motor de selección.
 *
 * EL REPASO DIARIO DE MACRO (`repaso-diario`, 0033) SALIÓ EL 22-NOV-2026 con
 * todo Macroeconomía: su pool eran los juegos retirados y se quedó sin un solo
 * ítem. Su fila es lápida desde la 0258 y su nombre está en retiradas.js. El
 * Macro nuevo entró el 25-nov-2026 con id nuevo: `repaso-diario-macro`.
 */
export const ACTIVIDADES_TRANSVERSALES = [
  /*
   * El Repaso Diario de Macroeconomía 2026, «la ronda del economista» (orden
   * de Mateo del 24-nov-2026; visto bueno el 25-nov). Id nuevo porque el viejo
   * es lápida. Diez consultas de los cinco temas; las cifras cambian en cada
   * intento (src/macro2026/repaso/). Misma clasificación que el de
   * Contabilidad (hoy retirado): 60 FP × % de aciertos, renovable cada día. Su fila del
   * servidor es la migración 0275.
   */
  {
    id: "repaso-diario-macro",
    nombre: "El Repaso Diario",
    materiaId: "macroeconomia",
    temaId: "repaso-diario-macro",
    indice: "macroeconomia",
    clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 60, renovableDiario: true },
  },
  /*
   * El Repaso Diario de Gestión de Proyectos (orden de Mateo del 29-nov-2026).
   * El motor de Contabilidad, con un pool que sale de los pasos «decidir» de
   * las Hacer publicadas (src/gestion-proyectos/repaso/pool.js) y la regla de
   * Mateo: SOLO pregunta ítems que el estudiante ya respondió en su Hacer
   * (repasos.js · soloVistos). Misma clasificación que los otros dos. Su fila
   * del servidor es la migración 0283.
   */
  {
    id: "repaso-diario-gestion-proyectos",
    nombre: "El Repaso Diario",
    materiaId: "gestion-proyectos",
    temaId: "repaso-diario-gestion-proyectos",
    indice: "gestion-proyectos",
    clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 60, renovableDiario: true },
  },
  /*
   * El Repaso Diario de Logística (orden de Mateo del 3-dic-2026). El mismo
   * motor y la misma regla que el de GP: solo pregunta los pasos «decidir»
   * que el estudiante ya respondió en sus Hacer (src/logistica/repaso/pool.js).
   * Misma clasificación que los otros. Su fila del servidor es la 0286.
   */
  {
    id: "repaso-diario-logistica",
    nombre: "El Repaso Diario",
    materiaId: "logistica",
    temaId: "repaso-diario-logistica",
    indice: "logistica",
    clasificacion: { tipo: HACER, modalidad: "evaluativa", dificultad: "medio", fpBase: 60, renovableDiario: true },
  },
];

for (const a of ACTIVIDADES_TRANSVERSALES) {
  NOMBRES_POR_ID.set(a.id, a.nombre);
  UBICACION_POR_ID.set(a.id, { materiaId: a.materiaId, temaId: a.temaId });
}

export function nombreDeActividad(activityId) {
  return NOMBRES_POR_ID.get(activityId) ?? ALIAS[activityId] ?? null;
}

export const EMPTY_TOPICS_MESSAGE = "Los temas de esta materia están en construcción.";

/*
 * El nombre legible de un tema, buscado por id en todas las materias.
 *
 * Lo necesita el banner del Repaso para decir «Hoy entran: …» con los nombres
 * que el estudiante ve en la rejilla, no con los ids. Devuelve el id si no
 * está en el catálogo: un nombre feo se ve y se arregla; un hueco en blanco en
 * mitad de una frase parece un error del sitio.
 */
const NOMBRE_DE_TEMA = new Map();
for (const materia of Object.values(SUBJECTS)) {
  for (const tema of materia.topics ?? []) NOMBRE_DE_TEMA.set(tema.id, tema.title);
}

export const nombreDeTema = (temaId) => NOMBRE_DE_TEMA.get(temaId) ?? String(temaId ?? "");
