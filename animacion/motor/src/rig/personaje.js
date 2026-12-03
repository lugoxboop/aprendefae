/*
 * Un personaje del elenco como FUNCIÓN PURA del tiempo: estado(t) devuelve todos los
 * números que una piel necesita para dibujarlo. No sabe nada de React ni de SVG, así que
 * la misma función la usan las dos pieles y el revisor (que la muestrea desde Node).
 *
 *   crearPersonaje({
 *     id, variante: "hamster-gorra", semilla,
 *     camino: [{ t, x, y, curva?, arco? }],   ← trayecto con arcos y anticipación (R-12, R-13)
 *     escala,                                 ← px por 1000 unidades (alto del personaje)
 *     mira: [{ t, lado: 1 | -1 }],            ← hacia dónde mira (gira en 0,14 s, no salta)
 *     poses: [{ t, pose, trans? }],           ← pose a pose; el motor mezcla con retrasos
 *     caras: [{ t, exp, boca? }],             ← expresiones (parpadeo automático en el cambio)
 *     miradas: [{ t, x, y }],                 ← actuación con la mirada (pupilas)
 *     impactos: [{ t, f }],                   ← aterrizajes: aplasta y estira
 *     habla: [{ ini, fin }],                  ← palabras que dice este personaje (boca)
 *     aparece, sale                           ← ventana visible
 *   })
 *
 * Lo que el personaje hace SOLO, sin que nadie lo pida (regla R-05): respira, se balancea,
 * parpadea cada 2-5 s, y orejas y cola siguen al cuerpo con muelle (con tope: R-07).
 */
import { trayecto } from "../nucleo/canal.js";
import { CURVAS, clamp01, lerp } from "../nucleo/curvas.js";
import { respira, balanceo, parpadeo, muelle, aplastaEstira } from "../nucleo/secundario.js";
import { pose as evalPose, RETRASO, NEUTRA } from "./poses.js";
import { expresion, boca as defBoca, mezclaObj } from "./expresiones.js";
import { especie, resuelveVariante } from "./especies.js";

const TRANS_CARA = 0.16;
let INSTANCIAS = 0;
const GIRO_MIRA = 0.14;

function ultimo(keys, t) {
  let i = -1;
  for (let j = 0; j < keys.length; j++) if (keys[j].t <= t) i = j;
  return i;
}

export function crearPersonaje(cfg) {
  const {
    id, variante = "hamster-gorra", semilla = 1, escala = 0.5, z = 0,
    camino = [{ t: 0, x: 540, y: 1500 }], mira = [{ t: 0, lado: 1 }],
    poses = [{ t: 0, pose: "parado" }], caras = [{ t: 0, exp: "tranquila" }],
    miradas = [], impactos = [], habla = [], aparece = -Infinity, sale = Infinity,
  } = cfg;
  if (!id) throw new Error("Cada personaje necesita un id (el revisor lo sigue por su id).");
  const instancia = ++INSTANCIAS; // los muelles de dos personajes con el mismo id no se mezclan
  const { esp, accesorio } = resuelveVariante(variante);
  const def = especie(esp);
  const tr = trayecto(camino.length > 1 ? camino : [...camino, { ...camino[0], t: camino[0].t + 0.001 }], { personaje: true, nombre: `${id}.camino` });
  const P = [...poses].sort((a, b) => a.t - b.t);
  const M = [...mira].sort((a, b) => a.t - b.t);
  const G = [...miradas].sort((a, b) => a.t - b.t);
  const posesConCara = P.map((k) => ({ t: k.t, exp: evalPose(k.pose, 0).exp, pose: true })).filter((k) => k.exp);
  const C = [...caras.map((k) => ({ ...k })), ...posesConCara].sort((a, b) => a.t - b.t);
  const cambiosCara = C.slice(1).map((k) => k.t);
  C.forEach((k) => expresion(k.exp));

  /* pose de un grupo en el tiempo tg, mezclando con la anterior */
  function poseEn(tg) {
    const i = ultimo(P, tg);
    if (i < 0) return { ...evalPose(P[0].pose, 0), _clave: -1 };
    const k = P[i];
    const actual = evalPose(k.pose, tg - k.t);
    if (k.objeto !== undefined) actual.objeto = k.objeto; // la escena manda qué sostiene
    if (i === 0) return { ...actual, _clave: i };
    const prev = P[i - 1];
    const trans = k.trans ?? 0.28;
    const p = clamp01((tg - k.t) / trans);
    const q = CURVAS.rebote(p);
    const anterior = evalPose(prev.pose, tg - prev.t);
    if (prev.objeto !== undefined) anterior.objeto = prev.objeto;
    return { ...mezclaObj(anterior, actual, q), exp: actual.exp, boca: actual.boca, objeto: p > 0.5 ? actual.objeto : anterior.objeto, _clave: i };
  }

  /* las articulaciones con superposición: cada grupo llega con su retraso */
  function articulaciones(t) {
    const pc = poseEn(t - RETRASO.cuerpo);
    const ph = poseEn(t - RETRASO.cabeza);
    const pb = poseEn(t - RETRASO.brazos);
    const pp = poseEn(t - RETRASO.piernas);
    return {
      cuerpo: pc.cuerpo, cola: pc.cola,
      cabeza: ph.cabeza, mirada: ph.mirada, orejas: ph.orejas,
      brazoI: pb.brazoI, brazoD: pb.brazoD, manoI: pb.manoI, manoD: pb.manoD,
      piernaI: pp.piernaI, piernaD: pp.piernaD, pieI: pp.pieI, pieD: pp.pieD,
      exp: pc.exp, boca: pc.boca, objeto: pb.objeto, claveCuerpo: pc._clave,
    };
  }

  function ladoEn(t) {
    const i = ultimo(M, t);
    if (i <= 0) return (M[0] || { lado: 1 }).lado;
    const p = clamp01((t - M[i].t) / GIRO_MIRA);
    return lerp(M[i - 1].lado, M[i].lado, CURVAS.suave(p));
  }

  /* ángulo «absoluto» de la cabeza y altura del cuerpo: lo que arrastra a orejas y cola */
  const fuenteCabeza = (t) => {
    const a = articulaciones(t);
    return a.cabeza.giro + a.cuerpo.giro + balanceo(t, semilla).cabeza;
  };
  const fuenteAltura = (t) => articulaciones(t).cuerpo.y + tr(t).y;

  function cara(t, a) {
    const i = ultimo(C, t);
    const k = C[Math.max(0, i)];
    let e = expresion(k.exp);
    let bocaNombre = k.boca || e.boca;
    if (i > 0) {
      const prev = C[i - 1];
      const ep = expresion(prev.exp);
      const q = CURVAS.suave(clamp01((t - k.t) / TRANS_CARA));
      e = mezclaObj(ep, e, q);
      if (q < 0.5) bocaNombre = prev.boca || ep.boca;
    }
    // la pose manda la boca si es la orden más nueva (masticar, por ejemplo)
    const iP = ultimo(P, t);
    if (a.boca && iP >= 0 && P[iP].t >= (k.t ?? -Infinity)) bocaNombre = a.boca;
    const b = { ...defBoca(bocaNombre), nombre: bocaNombre };
    // hablar: la boca se abre con cada palabra
    let abre = 0;
    for (const w of habla) {
      if (t >= w.ini && t <= w.fin) {
        const p = (t - w.ini) / Math.max(0.05, w.fin - w.ini);
        abre = Math.max(abre, 0.35 + 0.55 * Math.abs(Math.sin(p * Math.PI * Math.max(1, Math.round((w.fin - w.ini) / 0.14)))));
      }
    }
    if (abre > 0) b.abre = Math.max(b.abre, abre);
    // mirada: la de la escena si es la orden más nueva, si no la de la pose
    const iG = ultimo(G, t);
    let mirada = a.mirada;
    if (iG >= 0 && (iP < 0 || G[iG].t >= P[iP].t)) {
      const g = G[iG];
      const prevG = iG > 0 ? [G[iG - 1].x, G[iG - 1].y] : a.mirada;
      const q = CURVAS.sale(clamp01((t - g.t) / 0.12)); // las pupilas saltan rápido (sácada)
      mirada = [lerp(prevG[0], g.x, q), lerp(prevG[1], g.y, q)];
    }
    const cambiosMirada = G.map((g) => g.t);
    const parp = e.ojo.forma === "cerrado" ? 0 : parpadeo(t, semilla, [...cambiosCara, ...cambiosMirada.filter((_, j) => j % 2 === 1)]);
    return { ojo: e.ojo, cejas: e.cejas, rubor: e.rubor, extras: e.extras, boca: b, mirada, parpadeo: parp, exp: k.exp };
  }

  const tope = (v, m) => Math.max(-m, Math.min(m, v));

  function estado(t) {
    const visible = t >= aparece && t <= sale;
    const pos = tr(t);
    const a = articulaciones(t);
    const r = respira(t, semilla, a.exp === "dormida" ? 0.55 : 1);
    const bal = balanceo(t, semilla, pos.fase === "viaja" ? 0.4 : 1);
    const ae = aplastaEstira(camino.length > 1 ? tr : null, t, impactos);
    const lado = ladoEn(t);

    // muelles con tope: orejas y cola siguen a la cabeza/cuerpo con retraso
    const clave = `${id}#${instancia}`;
    const absCab = fuenteCabeza(t);
    const sigue = muelle(fuenteCabeza, t, { k: 70, c: 8, clave: clave + ".oreja" });
    const yAbs = fuenteAltura(t);
    const yMuelle = muelle(fuenteAltura, t, { k: 60, c: 7, clave: clave + ".altura" });
    const topeOreja = (def.orejas && def.orejas.I.tope) || 9;
    const dinOreja = tope((sigue - absCab) * 0.9 + (yMuelle - yAbs) * 0.05, topeOreja);
    const baseOreja = tope(a.orejas, 20);
    const orejaI = baseOreja + dinOreja;
    const orejaD = baseOreja - dinOreja * 0.8; // la otra oreja va un poco desfasada
    const cola = tope(a.cola, 30) + tope((sigue - absCab) * 1.6 + (yMuelle - yAbs) * 0.12, 22);

    const c = cara(t, a);
    const temblor = c.extras.includes("temblor") ? 3 * Math.sin(t * 90) : 0;

    const cuerpo = {
      ...a.cuerpo,
      x: a.cuerpo.x + bal.x,
      giro: a.cuerpo.giro + bal.giro,
      escX: a.cuerpo.escX * ae.sx * (2 - r.escY),
      escY: a.cuerpo.escY * ae.sy * r.escY,
    };
    const cabeza = { ...a.cabeza, giro: a.cabeza.giro + bal.cabeza, y: a.cabeza.y + r.pecho, x: a.cabeza.x + temblor };

    const s = escala;
    const alto = 1080 * s * cuerpo.escY;
    const ancho = 700 * s * cuerpo.escX;
    const cx = pos.x + (cuerpo.x * s);
    const pieY = pos.y + Math.min(0, cuerpo.y) * s;
    const bbox = [cx - ancho / 2, pieY - alto + cuerpo.y * s * 0, cx + ancho / 2, pos.y + 10 * s];

    return {
      id, esp, accesorio, def, visible, z,
      x: pos.x, y: pos.y, fase: pos.fase, escala: s, lado,
      cuerpo, cabeza,
      brazoI: a.brazoI, brazoD: a.brazoD, manoI: a.manoI, manoD: a.manoD,
      piernaI: a.piernaI, piernaD: a.piernaD, pieI: a.pieI, pieD: a.pieD,
      orejaI, orejaD, cola, objeto: a.objeto, cara: c,
      vivo: { respira: r.escY, parpadeo: c.parpadeo },
      bbox,
    };
  }
  estado.id = id;
  estado.trayecto = tr;
  estado.poses = P;
  estado.caras = C;
  return estado;
}
export { NEUTRA };
