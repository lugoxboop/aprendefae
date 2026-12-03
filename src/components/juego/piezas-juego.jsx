import { useEffect, useState } from "react";
import { Crown } from "lucide-react";
import { Carita, Escenario, perfilDeTarjeta } from "../social/amigos-comun.jsx";
import { faltaPara } from "../../juego/datos.js";
import { ranuraDe } from "../../mascota/accesorios-marioneta.js";

/*
 * Las piezas que comparten la portada del juego, el Caso del Día y los
 * parches: caritas apiladas, el podio de barras, una fila de tabla y los
 * laureles de la temporada.
 */

export const miles = (n) => Number(n ?? 0).toLocaleString("es-CO");

/* Una fila del servidor a perfil de mascota; con la corona puesta si la ganó. */
export function perfilDe(fila, { corona = false } = {}) {
  const p = perfilDeTarjeta({ ...fila, user_id: fila?.apodo });
  if (corona) {
    const sinSombrero = (p.mascota_puestos ?? []).filter((x) => ranuraDe(x) !== "sombrero");
    p.mascota_puestos = [...sinSombrero, "corona"];
  }
  return p;
}

export function Pila({ filas = [], tamano = 34, max = 5 }) {
  const vistas = filas.slice(0, max);
  return (
    <span className="jg-pila" aria-label={vistas.map((f) => f.apodo).join(", ")}>
      {vistas.map((f, k) => <Carita key={`${f.apodo}-${k}`} perfil={perfilDe(f)} tamano={tamano} titulo={`Mascota de ${f.apodo}`} />)}
    </span>
  );
}

/* El reloj de cierre: se refresca cada 30 s. */
export function useFalta(cierra) {
  const [ahora, setAhora] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setAhora(Date.now()), 30000);
    return () => clearInterval(t);
  }, []);
  return cierra ? faltaPara(cierra, ahora) : null;
}

/*
 * El podio de playus, con la marca: barras altas (1.º ámbar en el centro,
 * 2.º plata de la marca, 3.º teal), la mascota de pie encima y los puntos.
 */
export function Podio({ filas = [], unidad = "pts", coronaDe = null, coronaArriba = true }) {
  const [a, b, c] = filas;
  const orden = [b ? [b, 2] : null, a ? [a, 1] : null, c ? [c, 3] : null];
  const alto = { 1: 168, 2: 124, 3: 96 };
  return (
    <div className="jg-podio" data-jg-podio>
      {orden.map((x, k) => (
        <div key={k} className="jg-barra-col">
          {x ? (
            <>
              <div style={{ position: "relative" }}>
                {x[1] === 1 && coronaArriba && <Crown size={22} color="#FFE08A" fill="#E9B949" aria-hidden="true" style={{ position: "absolute", top: -6, left: "50%", transform: "translateX(-50%)", zIndex: 2 }} />}
                <Escenario perfil={perfilDe(x[0], { corona: coronaDe?.(x[0]) })} tamano={x[1] === 1 ? 84 : 68} animo={x[1] === 1 ? "feliz" : "quieta"} titulo={`Mascota de ${x[0].apodo}`} />
              </div>
              <p className="jg-barra-nombre" title={x[0].apodo}>{x[0].soy_yo ? "Tú" : x[0].apodo}</p>
              <span className={`jg-pastilla${x[1] === 1 ? " jg-pastilla--oro" : ""}`}>{miles(x[0].puntos)} {unidad}</span>
              <div className={`jg-barra jg-barra--${x[1]}`} style={{ height: `${alto[x[1]]}px`, animationDelay: `${(3 - x[1]) * 90}ms` }}>
                <b>{x[1]}</b>
              </div>
            </>
          ) : (
            <div className="jg-barra" style={{ height: "40px", background: "rgba(248,249,250,.06)", border: "1px dashed rgba(248,249,250,.2)" }} aria-hidden="true" />
          )}
        </div>
      ))}
    </div>
  );
}

export function Fila({ fila, detalle = null, unidad = "pts", corona = false }) {
  return (
    <li className={`jg-fila${fila.soy_yo ? " jg-fila--yo" : ""}`} data-jg-fila={fila.soy_yo ? "yo" : undefined}>
      <span className="jg-pos">{fila.puesto}</span>
      <span className="jg-fila-cara"><Carita perfil={perfilDe(fila, { corona })} tamano={40} titulo={`Mascota de ${fila.apodo}`} /></span>
      <span className="jg-fila-nombre">
        <b>{fila.apodo}{fila.soy_yo && <span className="jg-yo">TÚ</span>}{corona && <Crown size={14} color="#E9B949" fill="#E9B949" aria-label="Campeón de la temporada pasada" style={{ marginLeft: 6, verticalAlign: -1 }} />}</b>
        {detalle && <span>{detalle}</span>}
      </span>
      <span className="jg-pastilla">{miles(fila.puntos)} {unidad}</span>
    </li>
  );
}

/* Laureles dibujados (no hay ícono de laurel en la casa). */
export function Laurel({ lado = "i", tamano = 34 }) {
  const espejo = lado === "d" ? "scale(-1,1) translate(-40,0)" : undefined;
  return (
    <svg width={tamano} height={tamano * 1.4} viewBox="0 0 40 56" aria-hidden="true">
      <g transform={espejo} fill="#E9B949">
        <path d="M30 54 C 14 46, 8 30, 12 8" fill="none" stroke="#E9B949" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="9" cy="14" rx="4" ry="7.5" transform="rotate(-18 9 14)" />
        <ellipse cx="8" cy="26" rx="4" ry="7.5" transform="rotate(-38 8 26)" />
        <ellipse cx="12" cy="38" rx="4" ry="7.5" transform="rotate(-58 12 38)" />
        <ellipse cx="20" cy="47" rx="3.6" ry="7" transform="rotate(-74 20 47)" />
        <ellipse cx="19" cy="18" rx="3.4" ry="6.4" transform="rotate(26 19 18)" opacity=".75" />
        <ellipse cx="20" cy="31" rx="3.4" ry="6.4" transform="rotate(8 20 31)" opacity=".75" />
      </g>
    </svg>
  );
}

/* Fecha corta en español: «30 nov». */
export function fechaCorta(iso) {
  const [, m, d] = String(iso ?? "").split("-").map(Number);
  const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  return d ? `${d} ${MESES[m - 1]}` : "";
}
