/*
 * PATRÓN 01 · «Felicidades, has creado un paquete de trabajo» (piel chibi, ~30 s)
 *
 * Toda la puesta en escena es DATOS puros: el render (Video.jsx) la dibuja y el revisor
 * (herramientas/metricas.mjs) la muestrea desde Node para medirla. Cada acción se ancla
 * a una palabra de la voz (V.w), nunca a un segundo escrito a mano.
 *
 * Historia: a Pía (hámster) le cae encima la caja de un carrito de comidas para armar.
 * ¿Por dónde lo agarra? La parte en pedazos (estructura, toldo, vitrina); la vitrina sigue
 * grande y la vuelve a partir. ¿Hasta cuándo? Si parte hasta que no se pueda más, queda
 * enterrada en tornillos (tropiezo). Se parte hasta saber cuánto cuesta y cuánto tarda.
 * Felicidades: has creado un PAQUETE DE TRABAJO (PMBOK 6, glosario: el nivel más bajo de
 * la EDT para el cual se puede estimar y gestionar el costo y la duración).
 * Final en bucle: le cae la siguiente caja, como al principio.
 */
import { voz } from "../../nucleo/tiempo.js";
import { trayecto } from "../../nucleo/canal.js";
import { crearPersonaje } from "../../rig/personaje.js";
import { crearCamara } from "../../escena/camara.js";

export const FPS = 30;
export const DURACION = 30.0;
export const PISO = 1600; // donde pisa Pía
export const PISO_COSAS = 1470; // donde quedan las piezas (más atrás)
export const CAPAS = [
  { nombre: "cielo", p: 0.08 },
  { nombre: "lejos", p: 0.3 },
  { nombre: "mercado", p: 0.6 },
  { nombre: "calle y personajes", p: 1 },
  { nombre: "primer plano", p: 1.35 },
];
export const MUSICA = "ukelele-sol";
export const VOZ = "patron-01-paquete"; // sonido/narraciones/<VOZ>.mp3 (ElevenLabs, Brian)
export const TERMINO = "paquete de trabajo"; // lo que se nombra después de «Felicidades, has creado…»
export const FUENTE = "PMBOK® Guide 6.ª ed. (PMI, 2017), glosario «Paquete de trabajo» y §5.4 Crear la EDT";

export function crearEscena(palabras) {
  const V = voz(palabras);
  const w = V.w, fin = V.fin;

  // ── tiempos clave (todos salen de la voz) ──
  const T = {
    cae: 0.42,
    carrito: w("carrito"),
    agarra: w("agarra?"),
    partes: w("partes", 1),
    pedazos: w("pedazos:"),
    estructura: w("estructura,"),
    toldo: w("toldo"),
    vitrina: w("vitrina", 1),
    vitrina2: w("vitrina", 2),
    grande: w("grande?"),
    partir: w("partir."),
    hastaCuando: w("¿Hasta", 1),
    noSePueda: w("pueda"),
    mas: w("más"),
    oHasta: w("o"),
    cuesta: w("cuesta", 1),
    tarda: w("tarda", 1),
    finPregunta: fin("tarda", 1),
    respuesta: w("hasta", 4),
    cuesta2: w("cuesta", 2),
    tarda2: w("tarda", 2),
    felicidades: w("Felicidades,"),
    paquete: w("paquete"),
    ahora: w("ahora"),
    pia2: w("Pía", 2),
    empezar: w("empezar."),
  };
  T.retoIni = T.finPregunta + 0.25;
  T.recoge = T.ahora + 0.35;
  T.vuelve = T.ahora + 0.7;
  T.retoFin = T.respuesta - 0.15;

  // ── Pía ──
  const pia = crearPersonaje({
    id: "pia", variante: "hamster-gorra", semilla: 3, escala: 0.56,
    camino: [
      { t: 0, x: 360, y: PISO },
      { t: T.agarra - 0.35, x: 360, y: PISO },
      { t: T.agarra + 0.45, x: 455, y: PISO },
      { t: T.partes + 0.2, x: 455, y: PISO },
      { t: T.pedazos + 0.35, x: 560, y: PISO + 40, arco: 120 }, // la explosión la empuja
      { t: T.vitrina2 + 0.1, x: 560, y: PISO + 40 },
      { t: T.grande - 0.1, x: 600, y: PISO + 40 },
      { t: T.mas - 0.05, x: 600, y: PISO + 40 },
      { t: T.mas + 0.45, x: 470, y: PISO + 40, arco: 70 }, // la avalancha de tornillos la empuja
      { t: T.ahora - 0.05, x: 470, y: PISO + 40 },
      { t: T.recoge, x: 600, y: PISO + 10 },
      { t: T.vuelve, x: 600, y: PISO + 10 },
      { t: T.empezar + 0.05, x: 360, y: PISO },
    ],
    mira: [{ t: 0, lado: 1 }, { t: T.vuelve, lado: -1 }, { t: T.empezar + 0.12, lado: 1 }],
    poses: [
      { t: 0, pose: "parado" },
      { t: T.cae, pose: "sorprenderse", trans: 0.08 },
      { t: T.carrito - 0.1, pose: "pensar" },
      { t: T.agarra - 0.35, pose: "caminar", trans: 0.15 },
      { t: T.agarra + 0.45, pose: "frustrarse", trans: 0.2 },
      { t: T.partes + 0.15, pose: "saltar", trans: 0.1 },
      { t: T.estructura - 0.1, pose: "senalar" },
      { t: T.vitrina2 + 0.1, pose: "caminar", trans: 0.15 },
      { t: T.grande - 0.05, pose: "sorprenderse", trans: 0.08 },
      { t: T.partir + 0.15, pose: "celebrar" },
      { t: T.hastaCuando, pose: "pensar" },
      { t: T.mas - 0.05, pose: "caer", trans: 0.08 },
      { t: T.oHasta + 0.05, pose: "parado" },
      { t: T.cuesta - 0.1, pose: "senalar" },
      { t: T.retoIni, pose: "pensar" },
      { t: T.respuesta + 0.02, pose: "senalar", trans: 0.12 }, // señala la tarjeta B (sin saltar: deja ver el subtítulo)
      { t: T.cuesta2 - 0.1, pose: "senalar" },
      { t: T.felicidades, pose: "celebrar", trans: 0.12 },
      { t: T.ahora - 0.05, pose: "caminar", trans: 0.15 },
      { t: T.recoge, pose: "estudiar", trans: 0.12, objeto: "paquete" }, // recoge el paquete con las dos manos
      { t: T.vuelve, pose: "caminar", trans: 0.12, objeto: "paquete" },
      { t: T.empezar + 0.05, pose: "parado", trans: 0.2, objeto: null },
    ],
    caras: [
      { t: 0, exp: "sorpresa" },
      { t: T.cae + 0.02, exp: "susto" },
      { t: T.carrito - 0.1, exp: "feliz" },
      { t: T.agarra + 0.45, exp: "enojo" },
      { t: T.estructura - 0.1, exp: "feliz" },
      { t: T.grande - 0.05, exp: "sorpresa" },
      { t: T.partir + 0.15, exp: "risa" },
      { t: T.hastaCuando, exp: "pensativa" },
      { t: T.mas - 0.05, exp: "susto" },
      { t: T.oHasta + 0.05, exp: "tranquila" },
      { t: T.cuesta - 0.1, exp: "feliz" },
      { t: T.retoIni, exp: "pensativa" },
      { t: T.respuesta + 0.02, exp: "risa" },
      { t: T.cuesta2 - 0.1, exp: "feliz" },
      { t: T.felicidades, exp: "risa" },
      { t: T.ahora - 0.05, exp: "feliz" },
      { t: T.empezar + 0.3, exp: "sorpresa" },
    ],
    miradas: [
      { t: 0, x: 0.2, y: -0.9 },
      { t: T.cae + 0.3, x: 0.4, y: -0.2 },
      { t: T.estructura, x: -0.9, y: -0.1 },
      { t: T.toldo, x: 0, y: -0.6 },
      { t: T.vitrina, x: 0.9, y: -0.2 },
      { t: T.retoIni + 0.25, x: -0.8, y: -0.6 }, // actuación: mira A…
      { t: T.retoIni + 0.85, x: 0.8, y: -0.6 }, // …mira B…
      { t: T.retoIni + 1.45, x: -0.5, y: -0.7 }, // …duda otra vez
      { t: T.respuesta + 0.02, x: 0.8, y: -0.9 }, // mira la respuesta
      { t: T.cuesta2 - 0.1, x: 0.3, y: -0.2 },
      { t: T.empezar + 0.3, x: 0.2, y: -0.9 }, // mira arriba: la próxima caja (bucle)
    ],
    impactos: [{ t: T.pedazos + 0.35, f: 1 }, { t: T.mas + 0.25, f: 0.8 }],
  });

  // ── objetos (trayectos sin personaje: pueden ir en línea recta, pero se les da arco) ──
  const caja = trayecto([{ t: 0, x: 600, y: 560, curva: "suave" }, { t: T.cae, x: 600, y: PISO_COSAS, curva: "entra" }], { personaje: false, nombre: "caja" });
  const caja2 = trayecto([{ t: DURACION, x: 600, y: 560 }, { t: DURACION + T.cae, x: 600, y: PISO_COSAS, curva: "entra" }], { personaje: false, nombre: "caja2" });
  const salta = (t0, t1, x0, x1, arco = 360) => trayecto([{ t: t0, x: x0, y: PISO_COSAS - 200 }, { t: t1, x: x1, y: PISO_COSAS, arco, curva: "sale" }], { personaje: false });
  const piezas = {
    estructura: { tr: salta(T.pedazos, T.estructura, 600, 215), cae: T.estructura, etiqueta: "estructura" },
    toldo: { tr: salta(T.pedazos + 0.15, T.toldo, 600, 520, 520), cae: T.toldo, etiqueta: "toldo" },
    vitrina: { tr: salta(T.pedazos + 0.3, T.vitrina, 600, 860, 420), cae: T.vitrina, etiqueta: "vitrina" },
  };
  const parte = (dx, dt, nombre) => ({ tr: trayecto([{ t: T.partir, x: 860, y: PISO_COSAS - 60 }, { t: T.partir + 0.45 + dt, x: 860 + dx, y: PISO_COSAS, arco: 220, curva: "sale" }], { personaje: false }), cae: T.partir + 0.45 + dt, etiqueta: nombre });
  const subpiezas = { vidrio: parte(-150, 0, "vidrio"), repisas: parte(0, 0.08, "repisas"), puerta: parte(140, 0.16, "puerta") };

  // ── cámara: cambia de encuadre cada 2-3 s como mucho ──
  const cam = crearCamara([
    { t: 0, x: 520, y: 1050, zoom: 1.12 },
    { t: T.cae + 0.1, x: 540, y: 1120, zoom: 1.0 },
    { t: T.carrito + 0.5, x: 470, y: 1060, zoom: 1.18 },
    { t: T.agarra, x: 520, y: 1150, zoom: 1.05 },
    { t: T.partes + 0.2, x: 540, y: 1120, zoom: 1.0, curva: "corte" },
    { t: T.vitrina, x: 560, y: 1140, zoom: 0.98 },
    { t: T.vitrina2 + 0.4, x: 760, y: 1180, zoom: 1.45 },
    { t: T.partir + 0.5, x: 700, y: 1160, zoom: 1.2 },
    { t: T.hastaCuando + 0.3, x: 560, y: 1140, zoom: 1.0 },
    { t: T.oHasta, x: 660, y: 1180, zoom: 1.3, curva: "corte" },
    { t: T.retoIni, x: 640, y: 1200, zoom: 1.12 },
    { t: T.respuesta + 0.4, x: 560, y: 1260, zoom: 1.0 },
    { t: T.felicidades, x: 640, y: 1250, zoom: 1.22 },
    { t: T.paquete + 0.6, x: 600, y: 1240, zoom: 1.1 },
    { t: T.empezar - 0.6, x: 520, y: 1050, zoom: 1.12 },
  ], { golpes: [{ t: T.cae, f: 1.2 }, { t: T.pedazos + 0.05, f: 0.9 }, { t: T.mas + 0.25, f: 1 }, { t: T.felicidades, f: 0.5 }, { t: T.paquete, f: 0.6 }] });

  // ── sonido: un efecto por acción (regla v3: al menos uno cada 3 s) ──
  const sfx = [
    { t: 0.02, id: "whoosh" }, { t: T.cae - 0.03, id: "caja-pesada" },
    { t: T.carrito, id: "burbuja" }, { t: T.agarra - 0.3, id: "pasitos" }, { t: T.agarra + 0.5, id: "esfuerzo-crujido" },
    { t: T.pedazos - 0.05, id: "puf" }, { t: T.pedazos, id: "crujido-carton" },
    { t: T.estructura, id: "madera-cae" }, { t: T.estructura + 0.18, id: "pop-suave" },
    { t: T.toldo, id: "tela" }, { t: T.toldo + 0.18, id: "pop-suave" },
    { t: T.vitrina, id: "encaje" }, { t: T.vitrina + 0.18, id: "pop-suave" },
    { t: T.vitrina2 + 0.1, id: "boing" }, { t: T.grande, id: "sorpresa" },
    { t: T.partir, id: "crujido-carton" }, { t: T.partir + 0.45, id: "toc" },
    { t: T.hastaCuando + 0.25, id: "pop" },
    { t: T.noSePueda - 0.2, id: "crujido" }, { t: T.mas - 0.1, id: "papeles-caen" }, { t: T.mas + 0.25, id: "golpe-comico" },
    { t: T.oHasta - 0.05, id: "whoosh" }, { t: T.cuesta, id: "monedas" }, { t: T.tarda - 0.1, id: "tictac", dur: 0.8 },
    { t: T.retoIni, id: "tic-cuenta" }, { t: T.retoIni + 1, id: "tic-cuenta" }, { t: T.retoIni + 2, id: "tic-cuenta" },
    { t: T.respuesta, id: "correcto" }, { t: T.cuesta2, id: "sello" }, { t: T.tarda2, id: "sello" },
    { t: T.felicidades, id: "tada" }, { t: T.paquete, id: "golpe-comico" }, { t: T.paquete + 0.6, id: "pop-suave" },
    { t: T.ahora - 0.1, id: "puf" }, { t: T.recoge + 0.05, id: "pop" }, { t: T.vuelve + 0.05, id: "pasitos" }, { t: T.empezar + 0.05, id: "whoosh" },
    { t: DURACION - 0.4, id: "whoosh" },
  ];

  const frases = V.frases(4);
  // al final Pía lanza el paquete por encima del hombro (sale del cuadro: el bucle empalma limpio)
  const lanzado = trayecto([{ t: T.empezar + 0.05, x: 330, y: PISO - 260 }, { t: T.empezar + 0.75, x: -260, y: PISO - 500, arco: 380, curva: "sale" }], { personaje: false, nombre: "lanzado" });
  // subtítulos arriba (el cielo da contraste y no tapan a Pía); bajan si hay reto o título
  const posSubtitulo = (t) => (t > T.retoIni - 0.3 && t < T.respuesta + 2.2 ? 615 : 190);
  return {
    lanzado, posSubtitulo, zonaSegura: { x0: 64, x1: 940, y0: 150, y1: 1500 },
    V, T, pia, caja, caja2, piezas, subpiezas, cam, sfx, frases,
    personajes: [pia],
    capas: CAPAS,
    silencioMusica: [[T.retoIni - 0.1, T.respuesta + 0.1]],
    reto: { ini: T.retoIni, fin: T.retoFin, revela: T.respuesta, a: "Hasta que no se pueda partir más", b: "Hasta saber cuánto cuesta y cuánto tarda", correcta: "B" },
  };
}
