/*
 * LOGÍSTICA · LA ESCENA DE CADA HACER (fondo, objeto ilustrado protagonista,
 * quién está en la mesa y los objetos de los destinos). Todos los objetos
 * son ilustrados (public/gestion-proyectos/ilustrados y public/macro2026/
 * ilustrados): nunca un rectángulo a mano como protagonista (paso 6).
 * Las formas y claves las leen los motores de Gestión de Proyectos.
 */

/* Paletas por tema: planta (acero y ámbar), demanda (azul noche), bodega (verde). */
const PLANTA = { fondo: ["#2b3a4a", "#121c28"], acento: "#f2c14e", luz: "rgba(242,193,78,.2)" };
const DEMANDA = { fondo: ["#1f2f57", "#0c1530"], acento: "#8fd3f2", luz: "rgba(143,211,242,.2)" };
const BODEGA = { fondo: ["#1f3b35", "#0b1a17"], acento: "#86e0c3", luz: "rgba(134,224,195,.2)" };

/* Repaso: violeta de cierre de curso. */
const REPASO = { fondo: ["#33264f", "#140d24"], acento: "#c7a6ff", luz: "rgba(199,166,255,.2)" };

export const PALETA_TEMA = { "log-planeacion": PLANTA, "log-pronosticos": DEMANDA, "log-inventarios": BODEGA, "log-repaso": REPASO };

const e = (paleta, extra) => ({ ...paleta, ...extra });

export const ESCENAS = {
  /* ── Tema 1 · Planeación agregada ── */
  "log26-pla-h01-relojes": e(PLANTA, {
    nombre: "relojes", portada: "calendario-pared", mesa: "log-planta", objeto: { id: "fabrica", alto: 92 },
    destinos: { largo: { objeto: "calendario-pared", alto: 46 }, mediano: { objeto: "reloj-pared", alto: 46 }, corto: { objeto: "reloj-arena", alto: 46 } },
  }),
  "log26-pla-h02-palancas": e(PLANTA, {
    nombre: "palancas", portada: "palanca-hierro", mesa: "log-ventas", objeto: { id: "fabrica", alto: 88 },
    destinos: { capacidad: { objeto: "fabrica", alto: 48 }, demanda: { objeto: "carrito-mercado", alto: 48 } },
  }),
  "log26-pla-h03-estrategias": e(PLANTA, {
    nombre: "estrategias", portada: "cinta-transportadora", mesa: "log-planta", objeto: { id: "cinta-transportadora", alto: 80 },
    destinos: { persecucion: { objeto: "montacargas", alto: 44 }, nivelacion: { objeto: "estiba-cajas", alto: 44 }, mixta: { objeto: "caja-herramientas", alto: 44 } },
  }),
  "log26-pla-h04-demanda-dia": e(PLANTA, { nombre: "demanda-dia", portada: "calendario-pared", mesa: "log-ventas", objeto: { id: "calendario-pared", alto: 80 } }),
  "log26-pla-h05-plan-nivelar": e(PLANTA, { nombre: "plan-1", portada: "bodega-repleta", mesa: "log-bodega", objeto: { id: "bodega-repleta", alto: 84 } }),
  "log26-pla-h06-plan-subcontratar": e(PLANTA, { nombre: "plan-2", portada: "camion-cafe", mesa: "log-finanzas", objeto: { id: "camion-cafe", alto: 80 } }),
  "log26-pla-h07-plan-perseguir": e(PLANTA, { nombre: "plan-3", portada: "casco-obra", mesa: "log-planta", objeto: { id: "casco-obra", alto: 72 } }),
  "log26-pla-h08-plan-extra": e(PLANTA, { nombre: "plan-4", portada: "reloj-pared", mesa: "log-planta", objeto: { id: "reloj-pared", alto: 76 } }),
  "log26-pla-h09-que-plan-gana": e(PLANTA, {
    nombre: "que-plan-gana", portada: "balanza-brazo", mesa: "log-finanzas", objeto: { id: "balanza-brazo", alto: 84 },
    objetos: null,
  }),
  "log26-pla-h10-requerimiento": e(PLANTA, { nombre: "caj", portada: "estiba-cajas", mesa: "log-bodega", objeto: { id: "estiba-cajas", alto: 80 } }),
  "log26-pla-h11-memorando": e(PLANTA, { nombre: "memorando", portada: "memorando-clip", mesa: "log-practicante", enLaMano: "memorando-clip", autor: "log-practicante", revisor: "log-plan" }),

  /* ── Tema 2 · Pronósticos (la marca de cafeteras) ── */
  "log26-pro-h01-horizonte": e(DEMANDA, {
    nombre: "horizonte", portada: "telescopio", mesa: "log-ventas", objeto: { id: "telescopio", alto: 88 },
    destinos: { tactico: { objeto: "lupa", alto: 46 }, estrategico: { objeto: "telescopio", alto: 46 } },
  }),
  "log26-pro-h02-componentes": e(DEMANDA, {
    nombre: "componentes", portada: "papel-milimetrado", mesa: "log-ventas", objeto: { id: "papel-milimetrado", alto: 84 },
    destinos: {
      promedio: { objeto: "regla-madera", alto: 40 }, tendencia: { objeto: "escalera", alto: 40 }, estacional: { objeto: "termometro-pared", alto: 40 },
      ciclico: { objeto: "noria", alto: 40 }, aleatorio: { objeto: "nube-tormenta", alto: 40 }, auto: { objeto: "cadena-gancho", alto: 40 },
    },
  }),
  "log26-pro-h03-pms3": e(DEMANDA, { nombre: "pms3", portada: "cafetera-goteo", mesa: "log-compras", objeto: { id: "cafetera-goteo", alto: 84 } }),
  "log26-pro-h04-pms5": e(DEMANDA, { nombre: "pms5", portada: "caja-paquete", mesa: "log-compras", objeto: { id: "caja-paquete", alto: 80 } }),
  "log26-pro-h05-ponderado": e(DEMANDA, { nombre: "ponderado", portada: "balanza-viga", mesa: "log-ventas", objeto: { id: "balanza-viga", alto: 84 } }),
  "log26-pro-h06-suavizamiento": e(DEMANDA, { nombre: "suavizamiento", portada: "taza-cafe", mesa: "log-compras", objeto: { id: "taza-cafe", alto: 76 } }),
  "log26-pro-h07-tendencia": e(DEMANDA, { nombre: "tendencia", portada: "escalera", mesa: "log-practicante", objeto: { id: "escalera", alto: 84 } }),
  "log26-pro-h08-senal": e(DEMANDA, { nombre: "senal", portada: "semaforo", mesa: "log-finanzas", objeto: { id: "semaforo", alto: 86 } }),
  "log26-pro-h09-que-metodo": e(DEMANDA, { nombre: "que-metodo", portada: "marcador-estadio", mesa: "log-finanzas", objeto: { id: "marcador-estadio", alto: 80 } }),
  "log26-pro-h10-regresion": e(DEMANDA, { nombre: "regresion", portada: "plano-cuadriculado", mesa: "log-practicante", objeto: { id: "plano-cuadriculado", alto: 80 } }),
  "log26-pro-h11-cualitativas": e(DEMANDA, {
    nombre: "cualitativas", portada: "mesa-conferencias", mesa: "log-ventas", objeto: { id: "mesa-conferencias", alto: 84 },
    destinos: {
      mercado: { objeto: "portapapeles", alto: 40 }, consenso: { objeto: "mesa-redonda", alto: 40 }, analogia: { objeto: "album-fotos", alto: 40 },
      delphi: { objeto: "sobre-carta", alto: 40 }, cpfr: { objeto: "apreton-manos", alto: 40 },
    },
  }),
  "log26-pro-h12-memorando": e(DEMANDA, { nombre: "memorando-pro", portada: "memorando-clip", mesa: "log-practicante", enLaMano: "memorando-clip", autor: "log-practicante", revisor: "log-pron" }),

  /* ── Tema 3 · Inventarios (la distribuidora) ── */
  "log26-inv-h01-tipos": e(BODEGA, {
    nombre: "tipos", portada: "estante-metalico", mesa: "log-bodega", objeto: { id: "estante-metalico", alto: 88 },
    destinos: { mp: { objeto: "pila-ladrillos", alto: 44 }, wip: { objeto: "cinta-transportadora", alto: 44 }, mro: { objeto: "caja-herramientas", alto: 44 }, pt: { objeto: "caja-paquete", alto: 44 } },
  }),
  "log26-inv-h02-abc": e(BODEGA, {
    nombre: "abc", portada: "caja-fuerte", mesa: "log-compras", objeto: { id: "caja-fuerte", alto: 84 },
    destinos: { A: { objeto: "caja-fuerte", alto: 44 }, B: { objeto: "archivador-metalico", alto: 44 }, C: { objeto: "canasta", alto: 44 } },
  }),
  "log26-inv-h03-conteo": e(BODEGA, { nombre: "conteo", portada: "portapapeles", mesa: "log-bodega", objeto: { id: "portapapeles", alto: 80 } }),
  "log26-inv-h04-eoq": e(BODEGA, { nombre: "eoq", portada: "estiba-cajas", mesa: "log-compras", objeto: { id: "estiba-cajas", alto: 84 } }),
  "log26-inv-h05-robusto": e(BODEGA, { nombre: "robusto", portada: "balanza-columna", mesa: "log-finanzas", objeto: { id: "balanza-columna", alto: 84 } }),
  "log26-inv-h06-reorden": e(BODEGA, { nombre: "reorden", portada: "camion-seguro", mesa: "log-compras", objeto: { id: "camion-seguro", alto: 78 } }),
  "log26-inv-h07-producir": e(BODEGA, { nombre: "producir", portada: "cinta-transportadora", mesa: "log-planta", objeto: { id: "cinta-transportadora", alto: 80 } }),
  "log26-inv-h08-descuentos": e(BODEGA, { nombre: "descuentos", portada: "gondola", mesa: "log-compras", objeto: { id: "gondola", alto: 84 } }),
  "log26-inv-h09-seguridad": e(BODEGA, { nombre: "seguridad", portada: "saco-arena", mesa: "log-finanzas", objeto: { id: "saco-arena", alto: 78 } }),
  "log26-inv-h10-z": e(BODEGA, { nombre: "z", portada: "tablero-galton", mesa: "log-compras", objeto: { id: "tablero-galton", alto: 86 } }),
  "log26-inv-h11-un-periodo": e(BODEGA, { nombre: "un-periodo", portada: "nevera-barra", mesa: "log-ventas", objeto: { id: "nevera-barra", alto: 84 } }),
  "log26-inv-h12-q-p": e(BODEGA, {
    nombre: "q-p", portada: "calendario-pared", mesa: "log-bodega", objeto: { id: "bodega-repleta", alto: 84 },
    destinos: { Q: { objeto: "estiba-cajas", alto: 46 }, P: { objeto: "calendario-pared", alto: 46 } },
  }),
  "log26-inv-h13-memorando": e(BODEGA, { nombre: "memorando-inv", portada: "memorando-clip", mesa: "log-practicante", enLaMano: "memorando-clip", autor: "log-practicante", revisor: "log-inv" }),

  /* ── Tema 4 · Repaso de todo el curso ── */
  "log26-rep-h01-caso-completo": e(REPASO, { nombre: "caso-completo", portada: "cafetera-goteo", mesa: "log-ventas", objeto: { id: "cafetera-goteo", alto: 84 } }),
  "log26-rep-h02-herramientas": e(REPASO, {
    nombre: "herramientas", portada: "caja-herramientas", mesa: "log-practicante", objeto: { id: "caja-herramientas", alto: 84 },
    destinos: {
      pms: { objeto: "regla-madera", alto: 40 }, se: { objeto: "taza-cafe", alto: 40 }, reg: { objeto: "escalera", alto: 40 },
      plan: { objeto: "calendario-pared", alto: 40 }, eoq: { objeto: "estiba-cajas", alto: 40 }, seg: { objeto: "saco-arena", alto: 40 },
    },
    enLaMano: "memorando-clip", autor: "log-practicante", revisor: "log-analista",
  }),
};

export const escenaDe = (id) => ESCENAS[id] ?? null;
