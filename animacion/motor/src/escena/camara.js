/*
 * Cámara: claves de encuadre { t, x, y, zoom, curva? } (centro de lo que se ve, en px de
 * la escena) y golpes { t, f } que la sacuden un instante (impactos: regla v3).
 * La cámara nunca va lineal: por omisión «suave»; «corte» para cambiar de plano en seco.
 */
import { canal } from "../nucleo/canal.js";
import { ruido } from "../nucleo/azar.js";

export function crearCamara(claves, { golpes = [], ancho = 1080, alto = 1920, deriva = 1 } = {}) {
  const K = claves.length ? claves : [{ t: 0, x: ancho / 2, y: alto / 2, zoom: 1 }];
  const mk = (campo) => canal(K.map((k) => [k.t, k[campo] ?? (campo === "zoom" ? 1 : campo === "x" ? ancho / 2 : alto / 2), k.curva || "suave"]), { nombre: "camara." + campo });
  const cx = mk("x"), cy = mk("y"), cz = mk("zoom");
  const f = (t) => {
    let sx = 0, sy = 0, rot = 0;
    for (const g of golpes) {
      const d = t - g.t;
      if (d >= 0 && d < 0.45) {
        const a = (g.f ?? 1) * 22 * Math.exp(-d * 9);
        sx += a * Math.sin(d * 71); sy += a * Math.cos(d * 53); rot += (g.f ?? 1) * 0.8 * Math.exp(-d * 9) * Math.sin(d * 40);
      }
    }
    // la cámara «respira» un poco aunque esté quieta (cámara en mano muy suave)
    sx += 5 * deriva * ruido(t * 0.3, 41); sy += 4 * deriva * ruido(t * 0.27, 77);
    return { x: cx(t) + sx, y: cy(t) + sy, zoom: cz(t), rot };
  };
  f.claves = K;
  f.golpes = golpes;
  f.ancho = ancho; f.alto = alto;
  return f;
}

/* transformación de una capa con profundidad p (0 = infinito, 1 = plano de los personajes) */
export function transformaCapa(cam, p, ancho = 1080, alto = 1920) {
  const z = 1 + (cam.zoom - 1) * p;
  const ox = ancho / 2 + (cam.x - ancho / 2) * p;
  const oy = alto / 2 + (cam.y - alto / 2) * p;
  return { z, ox, oy, svg: `translate(${ancho / 2} ${alto / 2}) rotate(${(cam.rot * p).toFixed(3)}) scale(${z.toFixed(4)}) translate(${(-ox).toFixed(2)} ${(-oy).toFixed(2)})` };
}
/* un punto de la escena (capa p) a la pantalla */
export function aPantalla(cam, p, [x, y], ancho = 1080, alto = 1920) {
  const { z, ox, oy } = transformaCapa(cam, p, ancho, alto);
  return [ancho / 2 + (x - ox) * z, alto / 2 + (y - oy) * z];
}
