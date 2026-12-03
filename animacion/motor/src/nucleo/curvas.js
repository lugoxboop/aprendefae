/*
 * Curvas de tiempo (entrada y salida lentas). Principio 6 de Disney: nada visible
 * se mueve a velocidad constante. Todas reciben p en [0,1] y devuelven [0,1] (las
 * que se pasan, como `rebote`, salen un poco de 1 y vuelven: eso es el sobrepaso).
 *
 * `lineal` existe SOLO para cosas mecánicas que de verdad van a velocidad fija
 * (una banda transportadora, el segundero). Un canal de personaje que la pida
 * se rechaza al construirlo (ver canal.js): es la regresión R-11.
 */
export const clamp01 = (v) => Math.max(0, Math.min(1, v));
export const lerp = (a, b, p) => a + (b - a) * p;

export const CURVAS = {
  lineal: (p) => clamp01(p),
  suave: (p) => { p = clamp01(p); return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; },
  entra: (p) => { p = clamp01(p); return p * p * p; },
  sale: (p) => { p = clamp01(p); return 1 - Math.pow(1 - p, 3); },
  /* sale y se pasa un poco antes de asentarse (sobrepaso ~10 %) */
  rebote: (p) => { p = clamp01(p); const s = 1.70158 * 1.25; return 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); },
  /* retrocede antes de salir: anticipación incluida en la curva */
  anticipa: (p) => { p = clamp01(p); const s = 1.70158; return p * p * ((s + 1) * p - s); },
  /* cae con gravedad y rebota en el piso (botes decrecientes) */
  aterriza: (p) => {
    p = clamp01(p); const n = 7.5625, d = 2.75;
    if (p < 1 / d) return n * p * p;
    if (p < 2 / d) return n * (p -= 1.5 / d) * p + 0.75;
    if (p < 2.5 / d) return n * (p -= 2.25 / d) * p + 0.9375;
    return n * (p -= 2.625 / d) * p + 0.984375;
  },
  /* resorte que oscila y se asienta */
  elastico: (p) => { p = clamp01(p); if (p === 0 || p === 1) return p; return Math.pow(2, -10 * p) * Math.sin((p * 10 - 0.75) * (2 * Math.PI / 3)) + 1; },
  /* sostiene el valor y salta al final (para cortes) */
  corte: (p) => (p >= 1 ? 1 : 0),
};

export const CURVAS_PERSONAJE = Object.keys(CURVAS).filter((c) => c !== "lineal");

export const curva = (nombre) => {
  const f = CURVAS[nombre];
  if (!f) throw new Error(`Curva desconocida «${nombre}». Usa una de: ${Object.keys(CURVAS).join(", ")}.`);
  return f;
};

/* pulso 0→1→0 en [t0, t0+d] con forma de campana */
export const pulso = (t, t0, d) => { const p = (t - t0) / d; return p <= 0 || p >= 1 ? 0 : Math.sin(p * Math.PI); };
/* rampa con curva (nunca lineal por omisión) */
export const rampa = (t, t0, d, nombre = "suave") => curva(nombre)((t - t0) / d);
/* oscilación amortiguada después de un golpe en t0: 1 al golpe, se asienta en 0 */
export const amortigua = (t, t0, { frec = 9, decae = 7 } = {}) => {
  const d = t - t0; if (d < 0) return 0;
  return Math.exp(-decae * d) * Math.cos(frec * d);
};
