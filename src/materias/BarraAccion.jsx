/**
 * La barra del botón principal de una pieza de plantilla («Siguiente»,
 * «Terminar», «Listo, ya lo entendí»). 9-dic-2026.
 *
 * POR QUÉ. Bruno flota abajo a la derecha, a 88 px del borde, y en una pieza
 * larga quedaba ENCIMA del botón principal o de la última opción (revisión
 * independiente del 9-dic: «Siguie…» cortado a 320 px). En vez de esquivarlo
 * con desplazamientos, la barra va FIJA abajo (sticky la dejaba a media
 * pantalla en piezas cortas, revisión 2) y le guarda a Bruno su hueco a
 * la derecha: mientras la barra está montada, Bruno baja a esa esquina
 * (variable --fae-bruno-abajo) y ya no hay nada debajo de él. Al salir de la
 * pieza Bruno vuelve a su sitio de siempre.
 *
 * La página deja debajo un colchón del alto de la barra (.mp-hoja--pieza).
 * position: fixed y env(safe-area-inset-bottom) son Baseline ampliamente
 * disponibles.
 */
import { useEffect } from "react";

const CSS = `
.mp-barra { position: fixed; left: 0; right: 0; bottom: 0; z-index: 50;
  padding: 18px 16px calc(14px + env(safe-area-inset-bottom, 0px));
  background: linear-gradient(to top, rgba(13,22,38,.98) 74%, rgba(13,22,38,0)); }
.mp-barra__dentro { max-width: 800px; margin: 0 auto; padding-right: 76px; display: grid; }
.mp-barra__dentro > * { width: 100%; }
/* En pantallas anchas Bruno queda lejos, al borde de la ventana: no hace falta el hueco. */
@media (min-width: 900px) { .mp-barra__dentro { padding-right: 0; } }
`;

let montadas = 0;

export default function BarraAccion({ children }) {
  useEffect(() => {
    montadas += 1;
    document.documentElement.style.setProperty("--fae-bruno-abajo", "16px");
    return () => {
      montadas -= 1;
      if (montadas === 0) document.documentElement.style.removeProperty("--fae-bruno-abajo");
    };
  }, []);
  return (
    <div className="mp-barra" data-barra-accion>
      <style>{CSS}</style>
      <div className="mp-barra__dentro">{children}</div>
    </div>
  );
}
