/*
 * El tiempo de un video sale de la VOZ: cada acción se ancla a una palabra dicha.
 *
 *   const V = voz(palabras)              ← [{ w, ini, fin }] de ElevenLabs (scribe)
 *   V.w("vitrina", 2)                    ← inicio de la 2.ª vez que se dice «vitrina»
 *   V.fin("tarda", 2)                    ← cuándo termina esa palabra
 *   V.frases(4)                          ← subtítulos: grupos de ≤4 palabras, cortando en pausas
 *
 * Regla R-26: si una palabra se dice más de una vez y no dices CUÁL, el motor LANZA un
 * error (antes una tarjeta salió en la primera «vitrina» cuando tocaba la segunda).
 */
const limpia = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9ñ]/g, "");

export class PalabraAmbigua extends Error {
  constructor(p, n) {
    super(`La palabra «${p}» se dice ${n} veces: di cuál con V.w("${p}", 1..${n}) (regla R-26).`);
    this.name = "PalabraAmbigua";
  }
}

export function voz(palabras) {
  const P = palabras.map((p, i) => ({ ...p, i, k: limpia(p.w) }));
  const busca = (palabra, vez) => {
    const k = limpia(palabra);
    const hits = P.filter((p) => p.k === k);
    if (!hits.length) throw new Error(`La voz no dice «${palabra}».`);
    if (vez === undefined && hits.length > 1) throw new PalabraAmbigua(palabra, hits.length);
    const h = hits[(vez || 1) - 1];
    if (!h) throw new Error(`«${palabra}» se dice ${hits.length} veces, no ${vez}.`);
    return h;
  };
  return {
    palabras: P,
    w: (palabra, vez) => busca(palabra, vez).ini,
    fin: (palabra, vez) => busca(palabra, vez).fin,
    final: () => P[P.length - 1].fin,
    frases(max = 4, pausa = 0.35, maxLetras = 22) {
      const out = [];
      let cur = [];
      const letras = (ws) => ws.reduce((n, p) => n + p.w.length + 1, 0);
      P.forEach((p, i) => {
        const prev = P[i - 1];
        // corta por número de palabras, por pausa, por puntuación o por largo (una línea en el celular)
        const corta = cur.length >= max || (cur.length > 0 && letras([...cur, p]) > maxLetras) || (prev && (p.ini - prev.fin > pausa || /[.?!:,]$/.test(prev.w)) && cur.length > 0);
        if (corta) { out.push(cur); cur = []; }
        cur.push(p);
      });
      if (cur.length) out.push(cur);
      return out.map((ws) => ({ ini: ws[0].ini, fin: ws[ws.length - 1].fin, palabras: ws }));
    },
  };
}

/* reacomoda los tiempos de la voz: acelerar (×vel) y meter silencios (pausa que reta) */
export function retiempo(palabras, { vel = 1, pausas = [] } = {}) {
  const f = (t) => {
    let x = t / vel;
    for (const p of pausas) if (t >= p.en) x += p.dura;
    return +x.toFixed(3);
  };
  return palabras.map((p) => ({ ...p, ini: f(p.ini), fin: f(p.fin) }));
}
