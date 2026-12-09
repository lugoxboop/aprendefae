import { useContext } from "react";
import { NavigationContext } from "../navigation.js";

/*
 * Marca Planck (desde el 9-dic-2026 la página entera es Planck; antes era
 * «aprendeFAE»). Dos variantes:
 *  - "full": el logotipo planck tal cual viene del kit (public/planck/), sin
 *    redibujar. Su alto es 0,8 × size para que ocupe lo mismo que el anterior.
 *  - "symbol": la tesela grafito con el cuanto azul, el mismo dibujo del
 *    favicon, con un filo claro para que se lea sobre el fondo oscuro.
 *
 * Siempre es un elemento accionable y siempre lleva al inicio: el destino se
 * resuelve desde NavigationContext para que ningún lugar de uso tenga que
 * volver a cablearlo. `onClick` solo existe para casos que necesiten otra cosa.
 */

const GRAFITO = "#121418";
const CUANTO = "#6F86FF";

export default function Logo({
  variant = "full",
  size = 32,
  theme = "dark",
  onClick,
  label = "Planck — ir al inicio",
}) {
  const nav = useContext(NavigationContext);
  const handleClick = onClick || nav?.goHome;

  const logotipo = theme === "dark" ? "/planck/planck-logo-oscuro.svg" : "/planck/planck-logo-claro.svg";
  const alto = Math.round(size * 0.8);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      /* La zona de toque la agranda global.css; aquí solo va el enganche. */
      className="fae-logo-boton"
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: 0,
        border: "none",
        background: "transparent",
        cursor: "pointer",
        lineHeight: 1,
      }}
    >
      {variant === "full" ? (
        /* 348×94 es la proporción del logotipo del kit. */
        <img
          src={logotipo}
          alt=""
          width={Math.round((alto * 348) / 94)}
          height={alto}
          style={{ display: "block", height: alto, width: "auto" }}
        />
      ) : (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" style={{ display: "block" }}>
          <rect x="0.5" y="0.5" width="31" height="31" rx="7" fill={GRAFITO} stroke={theme === "dark" ? "rgba(248,249,250,0.22)" : GRAFITO} />
          <rect x="10" y="10" width="12" height="12" fill={CUANTO} />
        </svg>
      )}
    </button>
  );
}
