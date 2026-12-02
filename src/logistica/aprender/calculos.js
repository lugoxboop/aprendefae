/*
 * LOGÍSTICA · las cuentas de las lecciones y simuladores (puras, sin React).
 * Cada una reproduce un ejemplo del libro; las pruebas comprueban que dan
 * las cifras de las fichas (orquestador/conocimiento/logistica/fichas.md).
 */
import { DEMANDA, DIAS, POR_DIA } from "../textos-planeacion.js";

/* ─── Planeación agregada: el simulador «Arma tu plan» (Render, ej. 2-4 y PR 13.1) ─── */
export const COSTOS_JUAREZ = { inventario: 5, sub: 20, salarioDia: 80, extraHora: 17, horasUnidad: 1.6, porTrabajador: 5, subir: 300, bajar: 600 };

/*
 * `estrategia`: "inventario" (nivelar: lo que falta queda sin atender),
 * "sub" (subcontratar lo que falte), "extra" (tiempo extra para lo que falte)
 * o "perseguir" (producir exactamente la demanda; la tasa sigue a la demanda
 * desde 41 en diciembre).
 */
export function planJuarez(trabajadores, estrategia) {
  const C = COSTOS_JUAREZ;
  const meses = [];
  if (estrategia === "perseguir") {
    let antes = 41;
    let subir = 0;
    let bajar = 0;
    DEMANDA.forEach((d, k) => {
      const tasa = POR_DIA[k];
      if (tasa > antes) subir += tasa - antes; else bajar += antes - tasa;
      antes = tasa;
      meses.push({ demanda: d, regular: d, extra: 0, sub: 0, final: 0, falta: 0 });
    });
    const basico = DEMANDA.reduce((s, d) => s + d * C.horasUnidad * 10, 0);
    return { meses, costos: { regular: basico, inventario: 0, extra: 0, sub: 0, cambios: subir * C.subir + bajar * C.bajar }, total: basico + subir * C.subir + bajar * C.bajar, unidadesInv: 0, falta: 0 };
  }
  let inv = 0;
  let unidadesInv = 0;
  let extra = 0;
  let sub = 0;
  let falta = 0;
  DEMANDA.forEach((d, k) => {
    const regular = Math.round(trabajadores * C.porTrabajador * DIAS[k]);
    const hay = inv + regular;
    let ex = 0;
    let su = 0;
    let fa = 0;
    if (hay < d) {
      if (estrategia === "extra") ex = d - hay;
      else if (estrategia === "sub") su = d - hay;
      else fa = d - hay;
    }
    const final = Math.max(0, hay + ex + su - d);
    inv = final;
    unidadesInv += final;
    extra += ex;
    sub += su;
    falta += fa;
    meses.push({ demanda: d, regular, extra: ex, sub: su, final, falta: fa });
  });
  const costos = {
    regular: trabajadores * C.salarioDia * DIAS.reduce((s, x) => s + x, 0),
    inventario: unidadesInv * C.inventario,
    extra: extra * C.horasUnidad * C.extraHora,
    sub: sub * C.sub,
    cambios: 0,
  };
  const total = Math.round((costos.regular + costos.inventario + costos.extra + costos.sub) * 100) / 100;
  return { meses, costos, total, unidadesInv, falta };
}

/* ─── Pronósticos: el taller de las cafeteras (Jacobs 18, ejercicio de análisis) ─── */
/* Semanas −5 a −1 y luego 1 a 13. */
export const CAFETERAS = {
  Atlanta: [45, 38, 30, 58, 37, 33, 45, 37, 38, 55, 30, 18, 58, 47, 37, 23, 55, 40],
  Boston: [62, 18, 48, 40, 35, 26, 35, 41, 40, 46, 48, 55, 18, 62, 44, 30, 45, 50],
  Chicago: [62, 22, 72, 44, 48, 44, 34, 22, 55, 48, 72, 62, 28, 27, 95, 35, 45, 47],
  Dallas: [42, 35, 40, 64, 43, 27, 42, 35, 40, 40, 64, 70, 65, 55, 43, 38, 47, 42],
  LA: [43, 40, 54, 46, 35, 32, 43, 54, 40, 40, 74, 40, 35, 45, 38, 48, 56, 50],
};
export const ANTES = 5;

/* Pronóstico de cada semana 1..13 con promedio móvil simple de n semanas. */
export function pms(serie, n) {
  return serie.slice(ANTES).map((_, k) => {
    const t = ANTES + k;
    const ventana = serie.slice(t - n, t);
    return ventana.reduce((s, x) => s + x, 0) / n;
  });
}

/* Suavizamiento exponencial; inicial = promedio de las `inicio` semanas previas. */
export function se(serie, alfa, inicio = 3) {
  const previas = serie.slice(ANTES - inicio, ANTES);
  let f = previas.reduce((s, x) => s + x, 0) / inicio;
  const out = [];
  for (let k = 0; k < serie.length - ANTES; k += 1) {
    out.push(f);
    const real = serie[ANTES + k];
    f += alfa * (real - f);
  }
  return out;
}

/* DMA, EPMA (%), suma de errores (SCEP) y señal de rastreo de un pronóstico. */
export function errores(reales, pron) {
  const n = reales.length;
  let abs = 0;
  let pct = 0;
  let suma = 0;
  reales.forEach((a, k) => {
    const e = a - pron[k];
    abs += Math.abs(e);
    pct += Math.abs(e) / a;
    suma += e;
  });
  const dma = abs / n;
  return { dma, epma: (100 * pct) / n, scep: suma, sr: suma / dma };
}

/* ─── Inventarios: la EOQ de Sharp, Inc. (Render 12, ej. 3 a 5) ─── */
export const SHARP = { D: 1000, S: 10, H: 0.5, dias: 250 };
export const eoq = (D, S, H) => Math.sqrt((2 * D * S) / H);
export function costoInventario(Q, { D, S, H } = SHARP) {
  const ordenar = (D / Q) * S;
  const mantener = (Q / 2) * H;
  return { ordenar, mantener, total: ordenar + mantener };
}

/* Valores Z que usa el libro (Render, apéndice I) para cada nivel de servicio. */
export const Z_LIBRO = [
  { nivel: 80, z: 0.84 }, { nivel: 85, z: 1.04 }, { nivel: 90, z: 1.28 }, { nivel: 95, z: 1.65 },
  { nivel: 97, z: 1.88 }, { nivel: 98, z: 2.055 }, { nivel: 99, z: 2.33 },
];

/* ─── ABC de Silicon Chips (Render 12, ej. 1) ─── */
export const SILICON = [
  { id: "#10286", unidades: 1000, costo: 90 },
  { id: "#11526", unidades: 500, costo: 154 },
  { id: "#12760", unidades: 1550, costo: 17 },
  { id: "#10867", unidades: 350, costo: 42.86 },
  { id: "#10500", unidades: 1000, costo: 12.5 },
  { id: "#12572", unidades: 600, costo: 14.17 },
  { id: "#14075", unidades: 2000, costo: 0.6 },
  { id: "#01036", unidades: 100, costo: 8.5 },
  { id: "#01307", unidades: 1200, costo: 0.42 },
  { id: "#10572", unidades: 250, costo: 0.6 },
];
export const CLASE_SILICON = ["A", "A", "B", "B", "B", "C", "C", "C", "C", "C"];
