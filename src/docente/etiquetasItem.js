/*
 * LAS REGLAS DE MACROECONOMÍA SE QUEDAN AUNQUE LA MATERIA SE RETIRÓ
 * (22-nov-2026, 0258). fp_detalle guarda las respuestas de estudiantes reales
 * a esas preguntas, y el panel docente tiene que seguir leyéndolas. Sus bancos
 * viven en src/data/retiradas/macro-2025/, un archivo que solo importa este
 * módulo: no vuelven al catálogo ni a las rutas.
 */
import {
  RONDAS_GANADORES, BANCO_CORRIENTE, ESCENARIOS_EXPLICA, CASOS_CRISIS, NOMBRES_RANURA,
} from "../data/retiradas/macro-2025/juegosPolitica2.js";
import { CASILLAS, CASOS_CADENA, TITULARES, BRECHAS, PREGUNTA_BRECHA } from "../data/retiradas/macro-2025/juegosPolitica.js";
import {
  BLIPS_RADAR, PREGUNTA_RESCATE, FRAGMENTOS_TRANSMISION, CORRIENTE,
  HIPOTESIS_TRIBUNAL, PREGUNTA_CRITERIO_TRIBUNAL,
} from "../data/icebergActividades.js";
import { CITAS_EXPEDIENTE, NIVELES, DECISIONES, PREGUNTA_DILUVIO } from "../data/arca.js";
import {
  COMUNICADOS, MEDIDAS_LINEA, MEDIDAS_INCIDENCIA, ESCENARIOS,
} from "../data/retiradas/macro-2025/nova.js";
import { FUERZAS, CASOS as CASOS_ASEDIO } from "../data/asedio.js";
import {
  TERMINOS_ECG, FRAGMENTOS_ECG, REACCIONES, PASOS_TRANSFUSION,
  CASOS_BIOPSIA, CASOS_TRIAGE, CASOS_CIRUGIA, ALERTAS_MONITOR,
} from "../data/retiradas/macro-2025/demandaAgregadaHacer.js";
import { TEXTO as TEXTO_NODOS } from "../components/mecanicas/MapaCausal.jsx";
import {
  CLASIFICADOR, IMPUESTOS_SELLO, MEDIDAS_FLUJO, PREGUNTA_MULTIPLICADOR, PREGUNTA_AGUJERO,
  CASOS_EXPANSIVA, CASILLAS_PRESUPUESTO, BANCO_DEFICIT,
} from "../data/retiradas/macro-2025/politicaFiscal.js";
import { MEMORAMAS, CLASIFICACIONES } from "../data/retiradas/macro-2025/cimientos.js";
import { ESLABONES_ARTERIA, PREGUNTAS_DOS_ENTRADAS } from "../data/retiradas/macro-2025/monetariaRepaso.js";
import { hechoDeItemCreaOCambia, casillaDeItemEscalera } from "../data/retiradas/macro-2025/pmFabricaDelDinero.js";
import { etiquetaDeInstrumento } from "../data/retiradas/macro-2025/pmInstrumentos.js";
import { EN_QUE_TALLA_VA, QUE_TOCO_EL_BANCO } from "../data/retiradas/macro-2025/pmAgregados.js";
import {
  CAMBIOS_ACERCA, CASO_GABINETE, CASO_CONSEJO, RONDAS_AUGE, RONDAS_AJUSTE,
  EXPLICA_PACIENTE, EXPLICA_CONTRIBUYENTE, SALA_ESPERA, COMITE_PRESUPUESTO,
} from "../data/retiradas/macro-2025/bloquesAvanzados.js";
import {
  MEMORAMA_BANCO_CENTRAL, QUIEN_DECIDE, VOLANTE_DE_LA_TASA, CAJA_DE_HERRAMIENTAS, A_QUIEN_LE_PEGA,
  CADENAS_TRANSMISION, EXPLICA_DEUDOR, CORRIENTE_DECISIONES, EL_REZAGO, DILEMA_BANQUERO,
  DUELO_INSTRUMENTOS, DISENA_RESPUESTA, CASILLAS_RESPUESTA,
} from "../data/retiradas/macro-2025/politicaMonetaria.js";
import {
  BANCO_IZQUIERDA_O_DERECHA, BANCO_DE_QUE_FAMILIA, BANCO_CUADRO_DINAMICAS,
  BANCO_DEBITA_O_ACREDITA, BANCO_CORRIENTE_DE_CUENTAS,
} from "../contabilidad/bancos.js";
import { SALDO_DE_LA_CUENTA, SIMPLE_O_COMPUESTO, ARMA_EL_ASIENTO, ASIENTO_COMPUESTO, CUADRA_O_NO, balanceDelAsiento, MAYORIZACION, ERROR_ESCONDIDO } from "../data/contabilidadActividades.js";
import { transaccionDe } from "../components/mecanicas/libros/ArmaElAsiento.jsx";
import { transaccionDe as transaccionCompuesta } from "../components/mecanicas/libros/ElAsientoCompuesto.jsx";
import { REGLAS_MACRO2026 } from "../macro2026/etiquetas.js";
import { REGLAS_GP } from "../gestion-proyectos/etiquetas.js";
import { ETIQUETA_PLANTILLA } from "../macro2026/repaso/pool.js";
import { LAVADO_DE_AUTOS, CALEJA, pesos as pesosContables } from "../data/contabilidad.js";
import { BALANCES as BALANCES_DE_A2, cuentaHistorica } from "../contabilidad/armaElBalance.js";
import { FILAS as FILAS_DE_A3 } from "../contabilidad/cuadroDinamicas.js";
import { transaccionDe as transaccionDeA4 } from "../contabilidad/debitaOAcredita.js";
import { cuentaDeItemDocente } from "../contabilidad/saldoDeLaCuenta.js";
import { textoDeItem as textoDeItemA6 } from "../contabilidad/armaElAsiento.js";
import { textoDeItem as textoDeItemA7 } from "../contabilidad/asientoCompuesto.js";
import { hechoDeItem as hechoDeAct1T3 } from "../contabilidad/ingresoOCobro.js";
import { hechoDeItem as hechoDeGastoOPago } from "../contabilidad/gastoOPago.js";
import { fichaDeItem as fichaDeResultadoCaja } from "../contabilidad/resultadoCaja.js";
import { hechoDeItem as hechoDeAct2T3, hechoDeItemRetirado as hechoRetiradoAct2T3 } from "../contabilidad/cuandoSeCausa.js";
import { hechoDeItemAct4 as hechoDeAct4T3, hechoDeItemAct5 as hechoDeAct5T3 } from "../contabilidad/armaElAjuste.js";
import { hechoDeParte as hechoDeParteT3 } from "../contabilidad/elCierreCompleto.js";
import { CASOS_ACT7 } from "../data/contabilidadTema3Act7.js";
import { hechoDeItem as hechoDeAct6T3 } from "../contabilidad/queLeToca.js";
import { fichaDeItemT5Act1 } from "../contabilidad/t5Act1.js";
import { fichaDeItemT6Act1 } from "../contabilidad/t6Act1.js";
import { parteDeItemT5Act2 } from "../contabilidad/t5Act2.js";
import { PARTES_T5_ACT2 } from "../data/contabilidadT5Act2.js";
import { parteDeItem as parteDeItemMesa } from "../contabilidad/cierreConMesa.js";
import { PASOS_T6_ACT2 } from "../data/contabilidadT6Act2.js";
import { PARTES_T6_ACT3 } from "../data/contabilidadT6Act3.js";
import { hechoDeItemT6Act4 } from "../contabilidad/t6Act4.js";
import { PARTES_T6_ACT6 } from "../data/contabilidadT6Act6.js";
import { hechoDePar as hechoDeAct3T3 } from "../contabilidad/mismoHecho.js";
import { hechoDeItemH1 } from "../contabilidad/t7H1.js";
import { unidadDeH2 } from "../contabilidad/t7H2.js";
import { unidadDeH3 } from "../contabilidad/t7H3.js";
import { unidadDeH4 } from "../contabilidad/t7H4.js";
import { unidadDeH5 } from "../contabilidad/t7H5.js";
import { unidadDeH6 } from "../contabilidad/t7H6.js";
import { unidadDeH7 } from "../contabilidad/t7H7.js";
import { hechoDeItemH1 as hechoDeItemT72H1 } from "../contabilidad/t7_2H1.js";
import { unidadDeH2 as unidadDeT72H2 } from "../contabilidad/t7_2H2.js";
import { unidadDeH3 as unidadDeT72H3 } from "../contabilidad/t7_2H3.js";
import { unidadDeH4 as unidadDeT72H4 } from "../contabilidad/t7_2H4.js";
import { unidadDeH5 as unidadDeT72H5 } from "../contabilidad/t7_2H5.js";
import { unidadDeH1 as unidadDeT73H1 } from "../contabilidad/t7_3H1.js";
import { unidadDeH2 as unidadDeT73H2 } from "../contabilidad/t7_3H2.js";
import { unidadDeH3 as unidadDeT73H3 } from "../contabilidad/t7_3H3.js";
import { unidadDeH4 as unidadDeT73H4 } from "../contabilidad/t7_3H4.js";
import { unidadDeH5 as unidadDeT73H5 } from "../contabilidad/t7_3H5.js";
import { unidadDeH6 as unidadDeT73H6 } from "../contabilidad/t7_3H6.js";
import { unidadDeH7 as unidadDeT73H7 } from "../contabilidad/t7_3H7.js";
import { unidadDeR5_1 } from "../data/repasoCap5Cruzado.js";
import { unidadDeN1 as unidadDeT5N1 } from "../contabilidad/t5N1.js";
import { unidadDeN3 as unidadDeT5N3 } from "../contabilidad/t5N3.js";
import { unidadDeN4 as unidadDeT5N4 } from "../contabilidad/t5N4.js";
import { hechoDeItemH1 as hechoDeItemT4H1 } from "../data/contabilidadT4H1.js";
import { operacionDeItemH3 as operacionDeItemT4H3 } from "../data/contabilidadT4H3.js";
import { preguntaDeItemH4 as preguntaDeItemT4H4 } from "../data/contabilidadT4H4.js";
import { partidaDeItemH7 as partidaDeItemT4H7 } from "../data/contabilidadT4H7.js";
import { itemDeH8 as itemDeT4H8 } from "../data/contabilidadT4H8.js";
import { unidadDeN5 as unidadDeT5N5 } from "../contabilidad/t5N5.js";
import { unidadDeN7 as unidadDeT5N7 } from "../contabilidad/t5N7.js";
import { unidadDeR5_2 } from "../data/repasoCap5ToroNegroJuego.js";
import { unidadDeR5_3 } from "../data/repasoCap5MateJuego.js";
import { unidadDeR5_4 } from "../data/repasoCap5BarranquillaJuego.js";
import { unidadDeR5_5 } from "../data/repasoCap5PermanenteJuego.js";
import {
  preguntaDeUsuario, empresaDeItem, hechoDeItem, conceptoDeItem, flechaDeItem, situacionDeItem,
} from "../contabilidad/tema1.js";
import { preguntaH1, fichaH2, enunciadoH2 } from "../contabilidad/tema1Hacer2.js";

/* El nombre de cada caso, para desambiguar cuentas que se llaman igual. */
const EMPRESAS = { lavado: LAVADO_DE_AUTOS.empresa, caleja: CALEJA.empresa };

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * DE UN item_id AL ENUNCIADO QUE VIO EL ESTUDIANTE.
 *
 * El panel docente recibe del servidor ids internos —`et2:Evento`, `r3:cRD`,
 * `a:b-vs-c`— y a un profesor eso no le dice nada. Aquí se convierten en el
 * texto de la pregunta.
 *
 * ═══════════ ES LECTURA, NO TRADUCCIÓN ═══════════
 *
 * NO HAY NI UNA COPIA DE NINGÚN ENUNCIADO EN ESTE ARCHIVO. Cada regla busca en
 * el mismo banco del que salió el id y devuelve la cadena que el estudiante vio
 * en pantalla. Si alguien edita `BANCO_CORRIENTE[p1].texto`, el panel cambia en
 * el siguiente render sin que nadie toque nada aquí.
 *
 * Un catálogo de traducciones —un texto corto por ítem, aunque estuviera al
 * lado del banco— habría sido una segunda copia esperando a desincronizarse:
 * nada falla, y el panel enseña un enunciado que ya no existe. Es la misma
 * forma del error del «×100» y de las reglas de alerta muertas.
 *
 * Lo único que estas reglas aportan es la GRAMÁTICA del id: saber que en
 * "quien-gana-quien-pierde" el segmento de antes es la ronda y el de después el
 * personaje. Eso ya lo sabe el id; la regla solo lo deshace.
 *
 * ═══════════ LA TERCERA COPIA DE LA GRAMÁTICA, Y CUÁL ES EL FINAL ═══════════
 *
 * Esa gramática vive hoy en TRES sitios: el componente que construye el id,
 * detalle-ids.test.mjs que lo reconstruye a propósito para que el otro extremo
 * falle si divergen, y este archivo. Tres es una más de las que debería haber,
 * y conviene decirlo en vez de descubrirlo.
 *
 * EL FINAL CORRECTO es que cada mecánica exporte, sobre su propio banco, las
 * dos caras de la misma moneda:
 *
 *     export const idDe = (ronda, personaje) => `${ronda.id}:${personaje.id}`;
 *     export const etiquetaDe = (id) => ...;
 *
 * y que el componente use la primera en vez de construir la plantilla a mano.
 * Entonces la gramática vive una sola vez y esto se queda en un índice de
 * `etiquetaDe` por actividad. Son veintiuna mecánicas y se puede hacer una a
 * una, sin día de corte. No se hizo aquí a propósito: mezclarlo con esto habría
 * puesto un refactor de veintiún archivos dentro de una tarea de panel.
 *
 * ═══════════ LO QUE ESTO NO PUEDE ATRAPAR ═══════════
 *
 * Las dos pruebas de etiquetas-item.test.mjs derivan de los mismos bancos que
 * estas reglas, así que demuestran COHERENCIA, no corrección: si la gramática
 * de un componente se separa de la del test Y de la de aquí a la vez, ninguna
 * prueba lo ve. Lo único que mira la verdad —los ids reales que devuelve el
 * servidor— es el canario de la vista, que enseña el id crudo y lo cuenta en
 * voz alta en vez de dejar un hueco.
 * ═══════════════════════════════════════════════════════════════════════════
 */

/*
 * ═══════════ LOS DUELOS Y EL PREFIJO COMPARTIDO ═══════════
 *
 * Salió al mirar el panel, no al diseñarlo. Las tres hipótesis del tribunal
 * empiezan por «El dueño cree que», así que recortar a cuarenta caracteres
 * daba «El dueño cree que basta con que la… vs El dueño cree que su…»: dos
 * veces la misma frase y ni una palabra que distinga un duelo de otro.
 *
 * La solución sale del propio banco: se calcula el arranque que TODAS las
 * opciones comparten y se quita antes de recortar. Si mañana alguien reescribe
 * las hipótesis, el prefijo se recalcula solo; si no comparten nada, esto no
 * hace nada. Cero prosa escrita a mano, que es la regla de todo el módulo.
 *
 * Se exige que el prefijo valga la pena —diez caracteres— porque quitar «El »
 * no aclara nada y sí puede dejar una frase empezando en minúscula.
 */
const MINIMO_PREFIJO = 10;

export function prefijoComun(textos) {
  const lista = textos.filter((t) => typeof t === "string" && t.length > 0);
  if (lista.length < 2) return "";
  let p = lista[0];
  for (const t of lista.slice(1)) {
    let i = 0;
    while (i < p.length && i < t.length && p[i] === t[i]) i++;
    p = p.slice(0, i);
    if (!p) return "";
  }
  /* Hasta el último espacio: cortar a mitad de palabra sería peor que no cortar. */
  const j = p.lastIndexOf(" ");
  if (j <= 0) return "";
  const limpio = p.slice(0, j + 1);
  return limpio.length >= MINIMO_PREFIJO ? limpio : "";
}

/* Quita el arranque compartido, si lo hay y si deja algo detrás. */
function sinPrefijo(texto, prefijo) {
  if (!prefijo || !texto.startsWith(prefijo)) return texto;
  const resto = texto.slice(prefijo.length).trim();
  return resto.length > 0 ? resto : texto;
}

/* Índice id -> campo, para los bancos que son una lista plana. */
const porId = (lista, campo) => Object.fromEntries(lista.map((x) => [x.id, x[campo]]));

/*
 * Los fragmentos de "Explica la política" viven dentro de cada escenario. Se
 * aplanan una vez, al cargar el módulo, y no en cada llamada.
 */
const FRAGMENTOS_EXPLICA = Object.fromEntries(
  ESCENARIOS_EXPLICA.flatMap((e) => (e.fragmentos ?? e.banco ?? []).map((f) => [f.id, f.texto]))
);

/*
 * ═══════════ LAS REGLAS ═══════════
 *
 * Una por actividad, con el mismo contrato: recibe el item_id tal como llegó
 * del servidor y devuelve una cadena, o null si no lo reconoce. Null no es un
 * fallo silencioso: es lo que dispara el canario.
 *
 * Cuando el registro tiene varios campos legibles se elige EL MÁS CORTO QUE
 * IDENTIFIQUE —`nombre` antes que `texto`—, porque esto se lee en una fila de
 * tabla y no en un párrafo.
 */
export const REGLAS = {
  /* ── Ids que ya son clave directa de un banco ── */
  "corriente-titulares": (id) => porId(BANCO_CORRIENTE, "texto")[id] ?? null,
  "corriente-cruzada": (id) => porId(CORRIENTE, "texto")[id] ?? null,
  "radar-profundidad": (id) => porId(BLIPS_RADAR, "texto")[id] ?? null,
  "sala-monitores": (id) => porId(ALERTAS_MONITOR, "texto")[id] ?? null,
  "termometro-reacciones": (id) => porId(REACCIONES, "cambio")[id] ?? null,
  "transmision-superficie": (id) => porId(FRAGMENTOS_TRANSMISION, "texto")[id] ?? null,
  "explica-la-politica": (id) => FRAGMENTOS_EXPLICA[id] ?? null,

  /*
   * En estas dos el id ES el texto: la cámara registra el término preguntado y
   * el arquitecto el nivel del iceberg. No hay nada que buscar, y comprobar que
   * pertenece al banco evita devolver como etiqueta un id que ya no existe.
   */
  "camara-presion": (id) => (typeof id === "string" && id.length > 0 ? id : null),
  "camara-presion-experto": (id) => (typeof id === "string" && id.length > 0 ? id : null),
  "arquitecto-profundidades": (id) => (NIVELES.includes(id) ? id : null),

  /* ── Ids compuestos: contexto + clave ── */
  "quien-gana-quien-pierde": (id) => {
    const [ronda, quien] = String(id).split(":");
    const r = RONDAS_GANADORES.find((x) => x.id === ronda);
    if (!r) return null;
    /* La etapa 2 de cada ronda: si la medida actúa directo o por rebote. */
    if (quien === "directo") return `¿Directo o indirecto? — ${r.medida}`;
    return r.personajes.find((x) => x.id === quien)?.nombre ?? null;
  },

  "arma-grupo-logico": (id) => {
    const [caso, casilla] = String(id).split(":");
    const c = CASOS_CADENA.find((x) => x.id === caso);
    const k = CASILLAS.find((x) => x.id === casilla);
    return c && k ? `${k.nombre} — caso ${c.titulo}` : null;
  },

  "simulador-de-crisis": (id) => {
    const [caso, ranura] = String(id).split(":");
    const c = CASOS_CRISIS.find((x) => x.id === caso);
    const nombre = NOMBRES_RANURA[ranura];
    return c && nombre ? `${nombre} — ${c.titulo ?? c.problema ?? caso}` : null;
  },

  "asedio-estrategico": (id) => {
    const [caso, fuerza] = String(id).split(":");
    const c = CASOS_ASEDIO.find((x) => x.id === caso);
    const f = FUERZAS.find((x) => x.id === fuerza);
    return c && f ? `${f.nombre ?? f.id} — ${c.titulo ?? c.nombre ?? caso}` : null;
  },

  "constructor-mapa-causal": (id) => {
    /* `ref:N0->N1` y `extra:N3->N7`. El prefijo dice si la flecha es del mapa. */
    const [clase, flecha] = String(id).split(":");
    if (!flecha) return null;
    const [de, a] = flecha.split("->");
    const td = TEXTO_NODOS[de];
    const ta = TEXTO_NODOS[a];
    if (!td || !ta) return null;
    return `${td} → ${ta}${clase === "extra" ? " (flecha añadida)" : ""}`;
  },

  "tribunal-profundidad": (id) => {
    if (id === "criterio") return PREGUNTA_CRITERIO_TRIBUNAL;
    const [, par] = String(id).split(":");
    const [a, b] = String(par ?? "").split("-");
    const ha = HIPOTESIS_TRIBUNAL.find((x) => x.id === a);
    const hb = HIPOTESIS_TRIBUNAL.find((x) => x.id === b);
    if (!ha || !hb) return null;
    /*
     * Dos hipótesis enteras en una fila no se leen. Se corta cada lado por su
     * cuenta, y antes se le quita el arranque que las tres comparten: sin eso,
     * los tres duelos salían con el mismo texto.
     */
    const p = prefijoComun(HIPOTESIS_TRIBUNAL.map((h) => h.texto));
    return `${recortar(sinPrefijo(ha.texto, p), 40)} vs ${recortar(sinPrefijo(hb.texto, p), 40)}`;
  },

  "diagnostico-en-vivo": (id) => {
    if (id === "brecha") return PREGUNTA_BRECHA;
    return porId(TITULARES, "texto")[id] ?? null;
  },

  "expediente-rescate": (id) => (id === "diagnostico" ? PREGUNTA_RESCATE : null),

  "proyecto-arca": (id) => {
    /* `etN:` delante, y el resto puede llevar sus propios dos puntos. */
    const [etapa, ...resto] = String(id).split(":");
    const clave = resto.join(":");
    if (etapa === "et1") return porId(CITAS_EXPEDIENTE, "texto")[clave] ?? null;
    if (etapa === "et2") return NIVELES.includes(clave) ? clave : null;
    if (etapa === "et3") {
      const [a, b] = String(clave.replace(/^par:/, "")).split("-");
      const da = DECISIONES.find((x) => x.id === a);
      const db = DECISIONES.find((x) => x.id === b);
      if (!da || !db) return null;
      /* Mismo tratamiento que el tribunal; hoy no comparten arranque y no hace nada. */
      const pd = prefijoComun(DECISIONES.map((x) => x.texto));
      return `${recortar(sinPrefijo(da.texto, pd), 40)} vs ${recortar(sinPrefijo(db.texto, pd), 40)}`;
    }
    if (etapa === "et4") return clave === "momento" ? PREGUNTA_DILUVIO : null;
    return null;
  },

  /*
   * El Comité de NOVA, el segundo desafío. Mismo prefijo `etN:` y misma razón:
   * son cuatro juegos dentro de una actividad, y sin él el panel no sabría de
   * qué etapa viene una fila.
   */
  "comite-nova": (id) => {
    const [etapa, ...resto] = String(id).split(":");
    const clave = resto.join(":");
    if (etapa === "et1") return porId(COMUNICADOS, "texto")[clave] ?? null;
    if (etapa === "et2") return porId(MEDIDAS_LINEA, "texto")[clave] ?? null;
    if (etapa === "et3") {
      /* `m1:gira` — la medida y cuál de sus dos preguntas. */
      const [medidaId, fase] = clave.split(":");
      const medida = MEDIDAS_INCIDENCIA.find((m) => m.id === medidaId);
      if (!medida) return null;
      return `${recortar(medida.titulo, 46)} · ${fase === "gira" ? "quién gira" : "quién lo soporta"}`;
    }
    if (etapa === "et4") {
      /* `a:a1` — el escenario y su decisión. */
      const [escenarioId, decisionId] = clave.split(":");
      const escenario = ESCENARIOS.find((e) => e.id === escenarioId);
      const decision = escenario?.decisiones.find((d) => d.id === decisionId);
      if (!decision) return null;
      return `${escenario.titulo} · ${recortar(decision.pregunta, 46)}`;
    }
    return null;
  },

  /* ── Demanda Agregada ── */
  "electrocardiograma": (id) => {
    const [tipo, resto] = String(id).split(":");
    if (tipo === "def") return porId(TERMINOS_ECG, "nombre")[resto] ?? null;
    if (tipo === "frag") return porId(FRAGMENTOS_ECG, "fragmento")[resto] ?? null;
    return null;
  },

  "banco-transfusiones": (id) => {
    const [ronda, paso] = String(id).split(":");
    const p = PASOS_TRANSFUSION.find((x) => x.id === paso);
    if (!p) return null;
    const ayuda = ronda === "r2" ? "con fórmula" : ronda === "r3" ? "sin ayuda" : null;
    return ayuda ? `${p.rotulo} — ${ayuda}` : null;
  },

  "biopsia-economica": (id) => {
    const [, caso] = String(id).split(":");
    return CASOS_BIOPSIA.find((x) => x.id === caso)?.caso ?? null;
  },

  "triage-emergencias": (id) => {
    const [caso, duelo] = String(id).split(":");
    const c = CASOS_TRIAGE.find((x) => x.id === caso);
    const d = c?.duelos.find((x) => x.id === duelo);
    return c && d ? `${c.medidas[d.par[0]]} vs ${c.medidas[d.par[1]]}` : null;
  },

  "cirugia-reconstruccion": (id) => {
    const [caso, papel] = String(id).split(":");
    const c = CASOS_CIRUGIA.find((x) => x.id === caso);
    if (!c || (papel !== "primero" && papel !== "segundo")) return null;
    const orden = papel === "primero" ? "Primer orden" : "Segundo orden";
    return `${orden} — ${c.caso}`;
  },

  /* ── Política Fiscal ── */
  "clasificador-tesoro": (id) => porId(CLASIFICADOR, "concepto")[id] ?? null,
  "directos-indirectos": (id) => porId(IMPUESTOS_SELLO, "concepto")[id] ?? null,
  "deficit-vs-deuda": (id) => porId(BANCO_DEFICIT, "texto")[id] ?? null,

  "flujo-de-caja": (id) => {
    /* `canal:<medida>` en la etapa 1; `multiplicador`, la etapa 2. */
    if (id === "multiplicador") return PREGUNTA_MULTIPLICADOR;
    const [etapa, medida] = String(id).split(":");
    return etapa === "canal" ? porId(MEDIDAS_FLUJO, "medida")[medida] ?? null : null;
  },

  "agujero-fiscal": (id) => (id === "por-que-renta" ? PREGUNTA_AGUJERO : null),

  "expansiva-contractiva": (id) => {
    const [caso, duelo] = String(id).split(":");
    const c = CASOS_EXPANSIVA.find((x) => x.id === caso);
    const d = c?.duelos.find((x) => x.id === duelo);
    if (!c || !d) return null;
    /* Mismo tratamiento que los otros duelos: cada lado por su cuenta. */
    const [a, b] = d.par.map((letra) => c.medidas[letra]);
    const p = prefijoComun([a, b]);
    return `${recortar(sinPrefijo(a, p), 33)} vs ${recortar(sinPrefijo(b, p), 33)}`;
  },

  "disena-presupuesto": (id) => CASILLAS_PRESUPUESTO.find((x) => x.id === id)?.ayuda ?? null,

  /* ── Los quince de la 0030 ── */
  /* Memorama: el ítem es la pareja, y la pareja se lee como término y definición. */
  "memorama-tesoro": (id) => pareja("memorama-tesoro", id),
  "memorama-corazon": (id) => pareja("memorama-corazon", id),
  "memorama-tesoreria": (id) => pareja("memorama-tesoreria", id),

  "que-rama-es": (id) => porId(CLASIFICACIONES["que-rama-es"].items, "texto")[id] ?? null,
  "cual-componente": (id) => porId(CLASIFICACIONES["cual-componente"].items, "texto")[id] ?? null,
  "cobra-gasta-o-pide": (id) => porId(CLASIFICACIONES["cobra-gasta-o-pide"].items, "texto")[id] ?? null,

  "se-acerca-o-se-aleja": (id) => {
    const f = CAMBIOS_ACERCA.find((x) => x.id === id);
    /* El cambio recortado deja sitio al objetivo: sin él, la fila no dice la pregunta. */
    return f ? `${recortar(f.cambio, 36)} → ${f.objetivo}` : null;
  },

  "expediente-gabinete": (id) => (id === CASO_GABINETE.id ? CASO_GABINETE.pregunta : null),

  "consejo-ministros": (id) => {
    const d = CASO_CONSEJO.duelos.find((x) => x.id === id);
    if (!d) return null;
    const [a, b] = d.par.map((letra) => CASO_CONSEJO.medidas[letra]);
    const p = prefijoComun([a, b]);
    return `${recortar(sinPrefijo(a, p), 33)} vs ${recortar(sinPrefijo(b, p), 33)}`;
  },

  /* El reparto de actores: `<ronda>:<personaje>`, como ¿Quién gana, quién pierde? */
  "quien-beneficia-auge": (id) => actorDe(RONDAS_AUGE, id),
  "quien-afecta-ajuste": (id) => actorDe(RONDAS_AJUSTE, id),

  "explica-paciente": (id) => porId(EXPLICA_PACIENTE.fragmentos, "texto")[id] ?? null,
  "explica-contribuyente": (id) => porId(EXPLICA_CONTRIBUYENTE.fragmentos, "texto")[id] ?? null,

  /* La frontera: cada uno de los catorce datos, relevante o señuelo. */
  "sala-espera-llena": (id) => porId([...SALA_ESPERA.relevantes, ...SALA_ESPERA.senuelos], "texto")[id] ?? null,
  "comite-presupuesto": (id) => porId([...COMITE_PRESUPUESTO.relevantes, ...COMITE_PRESUPUESTO.senuelos], "texto")[id] ?? null,
};

/* Macro 2026: las reglas viven junto a sus bancos (src/macro2026/etiquetas.js). */
Object.assign(REGLAS, REGLAS_MACRO2026);

/* Gestión de Proyectos: las reglas salen de los textos de cada pieza (src/gestion-proyectos/etiquetas.js). */
Object.assign(REGLAS, REGLAS_GP);

/* ── Política Monetaria (0031) ── */
Object.assign(REGLAS, {
  "memorama-banco-central": (id) => {
    const p = MEMORAMA_BANCO_CENTRAL.pares.find((x) => x.id === id);
    return p ? `${p.termino} — ${p.definicion}` : null;
  },
  "quien-decide-esto": (id) => porId(QUIEN_DECIDE.items, "texto")[id] ?? null,
  "volante-de-la-tasa": (id) => porId(VOLANTE_DE_LA_TASA.escenarios, "texto")[id] ?? null,
  "caja-de-herramientas": (id) => porId(CAJA_DE_HERRAMIENTAS.items, "texto")[id] ?? null,
  "a-quien-le-pega-la-tasa": (id) => actorDe(A_QUIEN_LE_PEGA.rondas, id),
  /* `<cadena>:eslabon-N`: el eslabón que va en esa casilla de esa cadena. */
  "cadena-de-transmision": (id) => {
    const [cadena, casilla] = String(id).split(":");
    const c = CADENAS_TRANSMISION.cadenas.find((x) => x.id === cadena);
    const n = Number(/^eslabon-(\d)$/.exec(casilla ?? "")?.[1]);
    return c && n >= 2 && n <= c.eslabones.length ? c.eslabones[n - 1].texto : null;
  },
  "explicaselo-a-un-deudor": (id) => porId(EXPLICA_DEUDOR.escenarios.flatMap((e) => e.fragmentos), "texto")[id] ?? null,
  "corriente-de-decisiones": (id) => porId(CORRIENTE_DECISIONES.items, "texto")[id] ?? null,
  /* Las dos nuevas: cada ítem es su eslabón o su pregunta, por id. */
  "por-cual-arteria-entra": (id) => porId(ESLABONES_ARTERIA, "texto")[id] ?? null,
  "las-dos-entradas": (id) => porId(PREGUNTAS_DOS_ENTRADAS, "texto")[id] ?? null,
  "crea-o-cambia-de-manos": (id) => hechoDeItemCreaOCambia(id),
  "la-escalera-del-encaje": (id) => casillaDeItemEscalera(id),
  /*
   * Los tres instrumentos (Célula A). El id es «caso:decision», y la etiqueta,
   * el caso y el rótulo corto de la decisión: sin el caso, las tres lecturas
   * de Aurora y Sierra se leerían igual en la tabla del profesor.
   */
  "la-tasa-que-muerde": (id) => etiquetaDeInstrumento("la-tasa-que-muerde", id),
  "repo-o-definitiva": (id) => etiquetaDeInstrumento("repo-o-definitiva", id),
  "el-freno-del-encaje": (id) => etiquetaDeInstrumento("el-freno-del-encaje", id),
  "en-que-talla-va": (id) => porId(EN_QUE_TALLA_VA.items, "texto")[id] ?? null,
  "que-toco-el-banco": (id) => porId(QUE_TOCO_EL_BANCO.items, "texto")[id] ?? null,
  "el-rezago": (id) => {
    if (id === "cierre") return EL_REZAGO.cierre.pregunta;
    const [caso, hecho] = String(id).split(":");
    return EL_REZAGO.casos.find((x) => x.id === caso)?.hechos.find((h) => h.id === hecho)?.texto ?? null;
  },
  "dilema-banquero-central": (id) => (id === DILEMA_BANQUERO.id ? DILEMA_BANQUERO.pregunta : null),
  "duelo-de-instrumentos": (id) => {
    const [caso, duelo] = String(id).split(":");
    const c = DUELO_INSTRUMENTOS.casos.find((x) => x.id === caso);
    const d = c?.duelos.find((x) => x.id === duelo);
    if (!c || !d) return null;
    const [a, b] = d.par.map((letra) => c.medidas[letra]);
    const p = prefijoComun([a, b]);
    return `${recortar(sinPrefijo(a, p), 33)} vs ${recortar(sinPrefijo(b, p), 33)}`;
  },
  "disena-respuesta-monetaria": (id) => {
    const [caso, casilla] = String(id).split(":");
    const c = DISENA_RESPUESTA.casos.find((x) => x.id === caso);
    const k = CASILLAS_RESPUESTA.find((x) => x.id === casilla);
    return c && k ? `${k.rotulo} — ${c.caso}` : null;
  },

  /*
   * ═══════════ CONTABILIDAD · LAS CUENTAS, EL DEBE Y EL HABER ═══════════
   *
   * Las cinco que ya se juegan. Leen del mismo banco adaptado del que salió el
   * id, así que si mañana cambia un enunciado el panel lo enseña cambiado sin
   * tocar nada aquí.
   *
   * Las otras siete del tema y el desafío todavía no tienen mecánica: están
   * marcadas `pendiente: true` en subjects.js y no pueden emitir ni un ítem.
   * Sus reglas entran con su mecánica, porque es la mecánica la que decide la
   * gramática del id — escribirlas ahora sería adivinarla.
   */
  "cu-izquierda-o-derecha": (id) => porId(BANCO_IZQUIERDA_O_DERECHA.items, "texto")[id] ?? null,
  /*
   * A2 cambió de mecánica: era una lista de doce cuentas sueltas y ahora son
   * dos balances. Los ítems nuevos se llaman `cu2-<banco>-<cuenta>`.
   *
   * LOS VIEJOS SE SIGUEN LEYENDO. Sus filas están en el servidor y el panel
   * tiene que poder decir qué contestó cada estudiante; por eso el contenido
   * conserva la tabla de qué cuenta era cada id antiguo. Sin ella, el docente
   * vería «cu2-05» crudo en las respuestas que ya existen.
   */
  "cu-de-que-familia": (id) => {
    const nueva = BALANCES_DE_A2.flatMap((b) => b.cuentas).find((c) => c.id === id);
    if (nueva) return `${nueva.cuenta} — ${pesosContables(nueva.valor)}`;
    return cuentaHistorica(id);
  },
  /*
   * El cuadro pasó de doce combinaciones sueltas a seis filas, una por
   * familia. Los ids nuevos son las filas; los doce viejos —que ya jugaron
   * estudiantes— se siguen leyendo del banco anterior, igual que en A2.
   */
  "cu-cuadro-dinamicas": (id) => {
    const fila = FILAS_DE_A3.find((f) => f.id === id);
    if (fila) return `${fila.nombre}: ¿qué le hace un débito?`;
    return porId(BANCO_CUADRO_DINAMICAS.items, "texto")[id] ?? null;
  },
  /*
   * Los diez ids son los mismos de siempre —misma transacción, misma cuenta
   * preguntada—, así que las respuestas que ya existen se siguen leyendo. Lo
   * que cambia es que ahora la etiqueta dice también por qué cuenta se
   * preguntó: sin eso, «Compra de contado de una maquinaria» no distingue si
   * la pregunta era por Caja o por Maquinaria.
   */
  "cu-debita-o-acredita": (id) => transaccionDeA4(id) ?? porId(BANCO_DEBITA_O_ACREDITA.items, "texto")[id] ?? null,
  "cu-corriente-de-cuentas": (id) => porId(BANCO_CORRIENTE_DE_CUENTAS.items, "texto")[id] ?? null,

  /*
   * `<cuenta>:saldo` y `<cuenta>:lado`: las dos preguntas de cada cuenta.
   *
   * LA EMPRESA VA EN LA ETIQUETA Y NO SOBRA. Tres ítems del banco son la
   * cuenta «Caja» —la de Lavado de Autos, la de Caleja y la del ejemplo del
   * capítulo— y sin decir de cuál empresa, el profesor vería tres preguntas
   * distintas escritas exactamente igual.
   */
  "cu-saldo-de-la-cuenta": (id) => {
    const que = String(id).split(":")[1];
    if (que !== "saldo" && que !== "lado") return null;
    /*
     * Las dos cuentas que salieron del banco —Letras por pagar del lavado y
     * Equipo de computación de Caleja— se siguen traduciendo: sus respuestas
     * están en el servidor y el profesor tiene que poder leerlas.
     */
    const c = cuentaDeItemDocente(id);
    if (!c) return null;
    return `${que === "saldo" ? "Cuánto es el saldo" : "De qué lado va"}: ${c.cuenta} (${c.empresa})`;
  },

  /*
   * El id es el del ítem y la etiqueta, la transacción que el estudiante tenía
   * delante. Se lee del caso o de las sueltas, según de dónde venga.
   */
  /*
   * Los once ids son los mismos de antes; el que salió del banco —el de los
   * $1.000 con asiento de $2.000— se sigue traduciendo, porque las respuestas
   * que ya recibió están en el servidor.
   */
  /* Tema 1: la pregunta que le tocó, y la empresa con su par entrada-salida. */
  "t1-desde-donde-preguntan": (id) => preguntaDeUsuario(id),
  "t1-que-entro-y-que-salio": (id) => empresaDeItem(id),
  /* T1-8: la situación que había que leer, tal cual la vio el estudiante. */
  "t1-donde-se-rompio": (id) => situacionDeItem(id),
  /*
   * Las cuatro que salieron del cajón cuando llegaron las piezas 2, 3 y 4 del
   * Aprender. T1-4 y T1-5 comparten el banco de Caleja, así que el ítem es la
   * transacción y se lee igual en las dos.
   */
  "t1-que-le-pasa-a-cada-uno": (id) => hechoDeItem(id),
  "t1-la-ecuacion-en-movimiento": (id) => hechoDeItem(id),
  "t1-en-cual-estado-aparece": (id) => conceptoDeItem(id),
  "t1-la-articulacion": (id) => flechaDeItem(id),
  /* Lote 5 (Célula B): la pregunta de H1 y el propósito de H2, dichos en palabras. */
  "t1-un-dia-o-un-ano": (id) => preguntaH1(id)?.texto ?? null,
  "t1-quien-pregunta-esto": (id) => { const f = fichaH2(id); return f ? enunciadoH2(f) : null; },

  /*
   * Tema 3 · act. 1. El ítem es el hecho, con su empresa delante: dos hechos
   * de San Calixto se distinguen solo por la fecha y el cliente.
   */
  "t3-ingreso-o-cobro": (id) => hechoDeAct1T3(id),
  /* «¿Gasto o pago?»: el hecho de las dos versiones (A y B), sin la marca «Escenario simulado.» que todos llevan. */
  "t3-gasto-o-pago": (id) => hechoDeGastoOPago(id),
  /* «Del resultado a la caja»: la ficha con su empresa y su monto, de la versión A o la B. */
  "t3-del-resultado-a-la-caja": (id) => fichaDeResultadoCaja(id),
  /* Act. 2: también los ítems retirados del banco (t3a2-pago-60-dias, #439), que ya jugaron estudiantes. */
  "t3-cuando-se-causa": (id) => hechoDeAct2T3(id) ?? hechoRetiradoAct2T3(id),
  "t3-ajuste-acumulado": (id) => hechoDeAct4T3(id),
  "t3-ajuste-diferido": (id) => hechoDeAct5T3(id),
  "t3-mismo-hecho": (id) => hechoDeAct3T3(id),
  "t3-que-le-toca": (id) => hechoDeAct6T3(id),
  "t3-cierre-completo": (id) => hechoDeParteT3(CASOS_ACT7)(id),

  /* Temas 5 y 6 · act. 1 (Célula B). El ítem es la ficha, y se lee por su texto, como T1-6. */
  "b5-t5-a1": (id) => fichaDeItemT5Act1(id),
  "b5-t6-a1": (id) => fichaDeItemT6Act1(id),
  /* Tema 5 · act. 2 y Tema 6 · acts. 2 y 3. El ítem es la parte, y se lee por su rótulo y su instrucción. */
  "b5-t5-a2": (id) => parteDeItemT5Act2(PARTES_T5_ACT2)(id),
  /* Desde el lote 6b, los cinco pasos: los dos asientos y las tres preguntas (las casillas de a5, que se fundió aquí). */
  "b5-t6-a2": (id) => parteDeItemMesa(PASOS_T6_ACT2)(id),
  "b5-t6-a3": (id) => parteDeItemMesa(PARTES_T6_ACT3)(id),
  /* T5 · N1 (Célula C). Cada ítem, por su caso o su pregunta. */
  "t5-temporal-o-largo-plazo": (id) => unidadDeT5N1(id),
  /* T5 · N3 (Célula C). Cada ítem, por su caso. */
  "t5-revision-que-falta": (id) => unidadDeT5N3(id),
  /* T5 · N4 (Célula C). Una elección, por su pregunta; una línea, por su cuenta y su valor. */
  "t5-el-interes-del-periodo": (id) => unidadDeT5N4(id),
  /* Tema 6 · acts. 4 a 6: el hecho o la casilla (por su enunciado). b5-t6-a7 se retiró en el lote 4. */
  "b5-t6-a4": (id) => hechoDeItemT6Act4(id),
  "b5-t6-a6": (id) => PARTES_T6_ACT6.flatMap((p) => p.casillas).find((c) => c.id === id)?.enunciado ?? null,
  /* T5 · N5 (Célula C). Una elección, por su pregunta; una línea, por su cuenta y su valor. */
  "t5-gano-o-perdio": (id) => unidadDeT5N5(id),
  /* T5 · N7 (Célula C). La casilla, por su pregunta; una línea, por su hecho, su cuenta y su valor. */
  "t5-a-que-cuenta-va": (id) => unidadDeT5N7(id),

  "cu-arma-el-asiento": (id) => textoDeItemA6(id),

  /*
   * `<asiento>:juicio` y `<asiento>:cifra`. El asiento no tiene enunciado —es
   * el propio asiento lo que se juzga—, así que la etiqueta lo resume.
   *
   * LOS TOTALES VAN DELANTE Y NO SOBRAN. Dos asientos del banco tocan las
   * mismas cuentas y solo se diferencian en una cifra: uno cuadra y el otro
   * no, que es exactamente el par que la actividad quiere contrastar. Con solo
   * los nombres de las cuentas, el profesor vería dos preguntas distintas
   * escritas igual — y encima el recorte a 70 caracteres se come lo que viene
   * después.
   */
  "cu-cuadra-o-no": (id) => {
    const [item, que] = String(id).split(":");
    const a = CUADRA_O_NO.asientos.find((x) => x.id === item);
    if (!a || (que !== "juicio" && que !== "cifra")) return null;
    const b = balanceDelAsiento(a);
    const cuentas = [...a.debe, ...a.haber].map(([c]) => c).join(" / ");
    const pregunta = que === "juicio" ? "Cuadra o no" : "La diferencia";
    return `${pregunta} · ${pesosContables(b.debe)} contra ${pesosContables(b.haber)}: ${cuentas}`;
  },

  /*
   * Dos gramaticas: `<transaccion>:<cuenta>:cuenta|lado` al mayorizar, y
   * `saldo:<cuenta>:cifra|lado` en la segunda fase. El primer trozo distingue
   * las dos sin ambiguedad porque ninguna transaccion se llama "saldo".
   */
  "cu-mayorizacion": (id) => {
    const trozos = String(id).split(":");
    if (trozos.length !== 3) return null;
    const [uno, cuenta, que] = trozos;
    if (uno === "saldo") {
      if (que !== "cifra" && que !== "lado") return null;
      return `${que === "cifra" ? "Cuanto es el saldo" : "De que lado va el saldo"}: ${cuenta}`;
    }
    if (que !== "cuenta" && que !== "lado") return null;
    const t = [...LAVADO_DE_AUTOS.transacciones, ...CALEJA.transacciones].find((x) => x.id === uno);
    if (!t) return null;
    return `${que === "cuenta" ? "A que cuenta va" : "De que lado va"} ${cuenta} — ${t.texto}`;
  },

  /* Igual que CU-6: el id es el del item y la etiqueta, su transaccion. */
  "cu-asiento-compuesto": (id) => textoDeItemA7(id),

  /*
   * `<transaccion>:clase` y `<transaccion>:cuentas`.
   *
   * LA PREGUNTA VA DELANTE DEL ENUNCIADO, y no es cuestión de estilo: los
   * enunciados de este banco pasan de los 70 caracteres del recorte, así que
   * con la pregunta al final las dos etiquetas del mismo ítem se cortaban en
   * el mismo sitio y el profesor veía dos filas idénticas.
   */
  "cu-simple-o-compuesto": (id) => {
    const [item, que] = String(id).split(":");
    const i = SIMPLE_O_COMPUESTO.items.find((x) => x.id === item);
    if (!i || (que !== "clase" && que !== "cuentas")) return null;
    return `${que === "clase" ? "Simple o compuesto" : "Cuántas cuentas"}: ${i.enunciado}`;
  },

  /*
   * `<caso>:cuenta` y `<caso>:tipo`.
   *
   * LA CUENTA SEMBRADA NO VA EN LA ETIQUETA, aunque cabría. El profesor lee
   * estas filas para saber qué falló, no para resolver el caso; escribir ahí
   * «Hipoteca por pagar» convertiría el panel en la hoja de respuestas de una
   * actividad que sus estudiantes todavía tienen que jugar. Lo que sí va es la
   * transacción, que es de dónde sale el caso y lo identifica sin resolverlo.
   */
  /*
   * El desafío, con el prefijo de etapa que pone el orquestador:
   *
   *   et1:<transaccion>            armar el asiento
   *   et2:<transaccion>:<cuenta>:<lado>   mayorizar un valor
   *   et3:saldo:<cuenta>:cifra|lado       el saldo y su lado
   *   et4:esf:<cuenta>                    dónde va en el estado
   *
   * La etapa va delante en el texto porque el profesor lee estas filas para
   * saber en qué parte del ciclo se le cayó el estudiante, que es la pregunta
   * que el desafío contesta y las doce actividades no.
   */
  "ciclo-completo": (id) => {
    const [etapa, ...resto] = String(id).split(":");
    const clave = resto.join(":");
    const transaccion = (x) => LAVADO_DE_AUTOS.transacciones.find((t) => t.id === x);

    if (etapa === "et1") {
      const t = transaccion(clave);
      return t ? `Diario · ${t.texto}` : null;
    }
    if (etapa === "et2") {
      const [idTransaccion, cuenta, lado] = clave.split(":");
      const t = transaccion(idTransaccion);
      if (!t || !cuenta || !lado) return null;
      return `Mayorizar · ${cuenta} al ${lado} — ${t.texto}`;
    }
    if (etapa === "et3") {
      const [uno, cuenta, que] = clave.split(":");
      if (uno !== "saldo" || (que !== "cifra" && que !== "lado")) return null;
      return `Saldo · ${que === "cifra" ? "cuánto es" : "de qué lado va"}: ${cuenta}`;
    }
    if (etapa === "et4") {
      const [uno, cuenta] = clave.split(":");
      if (uno !== "esf" || !cuenta) return null;
      return `Estado de situación · dónde va ${cuenta}`;
    }
    return null;
  },

  "cu-error-escondido": (id) => {
    const [item, que] = String(id).split(":");
    const c = ERROR_ESCONDIDO.casos.find((x) => x.id === item);
    if (!c || (que !== "cuenta" && que !== "tipo")) return null;
    const t = LAVADO_DE_AUTOS.transacciones.find((x) => x.id === c.transaccion);
    const pregunta = que === "cuenta" ? "Cuál cuenta no cuadra" : "Qué error tiene";
    return `${pregunta} — ${t ? t.texto : c.transaccion}`;
  },
});

/*
 * ═══════════ CONTABILIDAD · T7 «INVENTARIOS» (Célula C) ═══════════
 *
 * Las actividades de Hacer de T7, cada una con su regla. Como las del Tema 3,
 * LEEN el texto de los datos de su actividad —el mismo del que sale el id que
 * guarda la mecánica—, no lo copian: si mañana cambia un enunciado, el panel
 * lo enseña cambiado sin tocar nada aquí.
 */
Object.assign(REGLAS, {
  /* T7-1 · H1. El ítem es el hecho, y se lee por su texto. */
  "t7-1-que-cuenta-se-mueve": (id) => hechoDeItemH1(id),
  /* T7-1 · H2. Un cálculo se lee por su pregunta; una línea del asiento, por su cuenta y su valor. */
  "t7-1-arma-la-factura": (id) => unidadDeH2(id),
  /* T7-1 · H3 a H7, de la Célula C. Cada ítem se lee por su pregunta o por su línea del asiento. */
  "t7-1-cuanto-vale-lo-que-sobro": (id) => unidadDeH3(id),
  "t7-1-cierra-el-mes": (id) => unidadDeH4(id),
  "t7-1-costo-o-gasto": (id) => unidadDeH5(id),
  "t7-1-devolucion-dos-libros": (id) => unidadDeH6(id),
  "t7-1-que-control-falta": (id) => unidadDeH7(id),
  /* T7-2 · H1. El ítem es el hecho, y se lee por su texto. */
  "t7-2-debe-o-haber": (id) => hechoDeItemT72H1(id),
  /* T7-2 · H2. Un cálculo, por su pregunta; una línea, por su cuenta y su valor. */
  "t7-2-dos-asientos": (id) => unidadDeT72H2(id),
  /* T7-2 · H3. Una casilla, por su método y su pregunta (la pregunta se repite entre métodos); la comparación, por su pregunta. */
  "t7-2-llena-el-kardex": (id) => unidadDeT72H3(id),
  /* T7-2 · H4. Por su subtema y su pregunta (la de los ítems 3 y 5 es la misma). */
  "t7-2-periodico-o-permanente": (id) => unidadDeT72H4(id),
  /* T7-2 · H5. Una elección, por su hecho y su pregunta; una línea, por su cuenta y su valor. */
  "t7-2-flete-y-devolucion": (id) => unidadDeT72H5(id),
  /* T7-3 · H1. Un cálculo, por su pregunta; una línea, por su cuenta y su valor. */
  "t7-3-descuento-en-factura": (id) => unidadDeT73H1(id),
  /* T7-3 · H2. Cada ítem, por su pregunta. */
  "t7-3-cadena-de-descuentos": (id) => unidadDeT73H2(id),
  /* T7-3 · H3. Cada ítem, por su caso o su pregunta. */
  "t7-3-comercial-o-condicionado": (id) => unidadDeT73H3(id),
  /* T7-3 · H4. Una elección, por su pregunta; una línea, por su libro, su cuenta y su valor. */
  "t7-3-pago-a-tiempo": (id) => unidadDeT73H4(id),
  /* T7-3 · H5. Una elección, por su caso y su pregunta; una línea, por su caso, su cuenta y su valor. */
  "t7-3-ajuste-por-conteo": (id) => unidadDeT73H5(id),
  /* T7-3 · H6. Cada cosa, por su texto. */
  "t7-3-que-entra-al-costo": (id) => unidadDeT73H6(id),
  /* T7-3 · H7. Cada pregunta, por su caso (la pregunta se repite entre casos). */
  "t7-3-costo-o-vnr": (id) => unidadDeT73H7(id),
  /* ── T4 «Efectivo, caja menor y bancos» (Célula D) ── */
  /* T4 · H1. El ítem es el hecho, y se lee por su texto. */
  "t4-entra-o-sale-de-caja": (id) => hechoDeItemT4H1(id),
  /* T4 · H3. El ítem es la operación (de cualquiera de las dos series), y se lee por su enunciado. */
  "t4-se-mueve-la-caja-menor": (id) => operacionDeItemT4H3(id),
  /* T4 · H4 «El arqueo de caja menor», con H5 dentro. El ítem es «ronda:pregunta» (h5-1:cuenta), y se lee por la ronda y la pregunta. H2, H5 y H6 salieron del catálogo (retiro blando, migración 0208). */
  "t4-el-arqueo-de-rosa": (id) => preguntaDeItemT4H4(id),
  /* T4 · H7. El ítem es la partida de su serie, o uno de los dos saldos. */
  "t4-concilia-la-cuenta": (id) => partidaDeItemT4H7(id),
  /* T4 · H8. El ítem es la partida (etapa 1), su asiento (etapa 2) o el saldo del mayor (etapa 3). */
  "t4-se-asienta-o-no": (id) => itemDeT4H8(id),
  /* ── Repaso del capítulo 5 (Célula E) ── */
  /* r5-1. Cada pantalla, por su subtema (Inversiones, Cartera, Inventarios) y su enunciado. */
  "r5-1": (id) => unidadDeR5_1(id),
  /* r5-2. Cada ítem, por su etapa (31 DIC, MARZO, MAYO) y su enunciado. */
  "r5-2": (id) => unidadDeR5_2(id),
  /* r5-3. Cada asiento, por su fecha y su operación. */
  "r5-3": (id) => unidadDeR5_3(id),
  /* r5-4. Cada asiento, por su fecha y su nombre corto. */
  "r5-4": (id) => unidadDeR5_4(id),
  /* r5-5. Cada pantalla, por su número y su título. */
  "r5-5": (id) => unidadDeR5_5(id),
});

/*
 * El Repaso Diario guarda cada ítem con su clave entera —`<actividad>:<item_id>`—,
 * así que su etiqueta es la de la actividad de origen: se parte por el primer
 * «:» y se le pregunta a esa regla. Sin texto propio.
 */
REGLAS["repaso-diario"] = (id) => {
  const texto = String(id);
  const corte = texto.indexOf(":");
  if (corte <= 0) return null;
  const origen = texto.slice(0, corte);
  if (origen === "repaso-diario" || origen === "repaso-diario-contabilidad" || origen === "repaso-diario-gestion-proyectos" || !REGLAS[origen]) return null;
  return REGLAS[origen](texto.slice(corte + 1));
};

/* El de Contabilidad (0152) guarda su detalle igual: la misma lectura. */
REGLAS["repaso-diario-contabilidad"] = REGLAS["repaso-diario"];
/* El de Gestión de Proyectos (0283) también: `<hacer>:<ítem>`, la regla de esa Hacer. */
REGLAS["repaso-diario-gestion-proyectos"] = REGLAS["repaso-diario"];

/*
 * El de Macro 2026 (0275) es distinto: cada ítem es una plantilla cuyas cifras
 * cambian en cada intento, y se guarda solo con su id (`rd-da-curva`). La
 * etiqueta nombra la situación (pool.js · ETIQUETA_PLANTILLA).
 */
REGLAS["repaso-diario-macro"] = (id) => ETIQUETA_PLANTILLA[String(id)] ?? null;

function pareja(memorama, id) {
  const p = MEMORAMAS[memorama].pares.find((x) => x.id === id);
  return p ? `${p.termino} — ${p.definicion}` : null;
}

function actorDe(rondas, id) {
  const [ronda, quien] = String(id).split(":");
  return rondas.find((r) => r.id === ronda)?.personajes.find((p) => p.id === quien)?.nombre ?? null;
}

/** Corta por palabras, sin partir una a la mitad. */
export function recortar(texto, tope = 70) {
  if (typeof texto !== "string") return "";
  const t = texto.trim();
  if (t.length <= tope) return t;
  const corte = t.slice(0, tope - 1);
  const espacio = corte.lastIndexOf(" ");
  return (espacio > tope * 0.6 ? corte.slice(0, espacio) : corte).trimEnd() + "…";
}

/**
 * El enunciado de un ítem, o null si no se puede nombrar.
 *
 * Null es una respuesta legítima y el que llama TIENE que tratarla: es lo que
 * pasa con una actividad sin regla todavía, o con un id de un banco que cambió.
 * La vista enseña el id crudo y lo cuenta; lo que no hace nunca es dejar el
 * hueco en blanco.
 */
export function etiquetaDeItem(activityId, itemId, tope = 70) {
  const regla = REGLAS[activityId];
  if (!regla || itemId === null || itemId === undefined) return null;
  let texto = null;
  try {
    texto = regla(itemId);
  } catch {
    /* Un banco a medio migrar no puede tumbar el panel entero. */
    return null;
  }
  if (typeof texto !== "string" || texto.trim() === "") return null;
  return recortar(texto, tope);
}

/** ¿Hay regla para esta actividad? Lo usa la prueba de cobertura. */
export function hayReglaPara(activityId) {
  return Object.prototype.hasOwnProperty.call(REGLAS, activityId);
}
