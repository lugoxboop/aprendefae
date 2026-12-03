/*
 * Piel «Cuaderno vivo» — el trazo (Nino, 3-dic-2026).
 *
 * Lo que la diferencia del Cuaderno de stickers: aquí nada está pegado, todo se DIBUJA.
 *  1. La línea es de grafito y tiembla («hierve») a 12 dibujos por segundo, como la
 *     animación a mano. El temblor cambia de semilla 12 veces por segundo, no 30.
 *  2. Todo entra dibujándose: primero el contorno (el lápiz recorre el trazo), luego el color.
 *  3. El color es de lápiz de color: grano de papel, rayado diagonal y un poco corrido del
 *     contorno, como cuando uno colorea rápido.
 *
 * Solo estilo. El movimiento (cuándo, cuánto, con qué curva) viene del motor (puente-motor.js).
 */
import { clamp01 } from "./puente-motor.js";

export const GRAFITO = "#2E3038";
/* el temblor: 4 semillas que se turnan 12 veces por segundo */
export const hierve = (t, fuerte = false) => `url(#cv-hierve${fuerte ? "F" : ""}${Math.floor(t * 12) % 4})`;

/* Filtros de la piel. Se montan una vez por video. */
export function FiltrosVivos() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        {[0, 1, 2, 3].map((k) =>
          [["", 3.2], ["F", 5.5]].map(([suf, esc]) => (
            <filter key={k + suf} id={`cv-hierve${suf}${k}`} x="-10%" y="-10%" width="120%" height="120%">
              <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="2" seed={k * 17 + 3} result="ruido" />
              <feDisplacementMap in="SourceGraphic" in2="ruido" scale={esc} xChannelSelector="R" yChannelSelector="G" result="movido" />
              {/* grano del grafito: la línea no es tinta lisa */}
              <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed={k + 40} result="grano" />
              <feColorMatrix in="grano" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.55" result="mascara" />
              <feComposite in="movido" in2="mascara" operator="in" />
            </filter>
          ))
        )}
        {/* lápiz de color: grano fuerte (el papel se asoma entre el color) */}
        <filter id="cv-lapiz" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="9" result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.05" result="m" />
          <feComposite in="SourceGraphic" in2="m" operator="in" />
        </filter>
        {/* rayado del lápiz de color: diagonal, un tono más oscuro */}
        <pattern id="cv-rayado" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
          <line x1="0" y1="5" x2="11" y2="5" stroke="#000" strokeWidth="2.4" strokeOpacity=".16" />
        </pattern>
        <pattern id="cv-rayado-fino" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(52)">
          <line x1="0" y1="3" x2="7" y2="3" stroke="#000" strokeWidth="1.6" strokeOpacity=".22" />
        </pattern>
      </defs>
    </svg>
  );
}

/*
 * Garabato de coloreado: un zigzag que barre la caja [x, y, w, h]. Con pathLength=1 y
 * dashoffset se usa como máscara: el color aparece por donde «pasa el lápiz».
 */
export function zigzag([x, y, w, h], paso = 46, inclina = 0.35) {
  const n = Math.ceil(w / paso) + 2;
  let d = `M${x - paso} ${y + h}`;
  for (let k = 0; k <= n; k++) {
    const xx = x + k * paso;
    d += ` L${(xx + h * inclina).toFixed(1)} ${y} L${(xx + paso * 0.5).toFixed(1)} ${y + h}`;
  }
  return d;
}

/* mezcla un color con el papel (k = 0 color puro, 1 papel) */
export const aclara = (hex, k = 0.3) => {
  const n = parseInt(hex.slice(1), 16), P = [251, 247, 236];
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v, i) => Math.round(v + (P[i] - v) * k));
  return `rgb(${c.join(",")})`;
};

/* Un trazo que se dibuja solo y tiembla. p = cuánto va dibujado (0-1). */
export function Trazo({ t, d, p = 1, color = GRAFITO, ancho = 7, op = 1, fuerte = false, relleno = "none" }) {
  if (p <= 0) return null;
  return (
    <g filter={hierve(t, fuerte)} opacity={op}>
      <path d={d} pathLength="1" fill={relleno} stroke={color} strokeWidth={ancho} strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)} />
    </g>
  );
}

/*
 * Una forma coloreada a lápiz, con su contorno que se dibuja antes.
 * caja = [x, y, w, h] de la forma (para el garabato del color). id único por instancia.
 * dibuja: 0-0.55 contorno, 0.45-1 color.
 */
export function FormaViva({ t, id, d, caja, color, dibuja = 1, ancho = 7, linea = GRAFITO, rayado = true }) {
  if (dibuja <= 0) return null;
  const pl = clamp01(dibuja / 0.55), pc = clamp01((dibuja - 0.45) / 0.55);
  return (
    <g>
      {pc > 0 && (
        <>
          <defs>
            <mask id={`m-${id}`} maskUnits="userSpaceOnUse">
              <path d={zigzag(caja)} pathLength="1" fill="none" stroke="#fff" strokeWidth={Math.max(60, caja[3] * 0.5)} strokeLinecap="round"
                strokeDasharray="1 1" strokeDashoffset={1 - pc} />
            </mask>
          </defs>
          <g mask={pc < 1 ? `url(#m-${id})` : undefined} transform="translate(3 4)">
            <path d={d} fill={aclara(color, 0.32)} />
            <path d={d} fill={color} filter="url(#cv-lapiz)" />
            {rayado && <path d={d} fill="url(#cv-rayado)" />}
          </g>
        </>
      )}
      <Trazo t={t} d={d} p={pl} color={linea} ancho={ancho} />
    </g>
  );
}

/* Texto a mano dentro de un SVG: entra de izquierda a derecha y tiembla. */
export function Letra({ t, x, y, p = 1, tam = 110, color = GRAFITO, children, ancla = "start", giro = -2, peso = 700 }) {
  if (p <= 0) return null;
  const id = `l-${Math.round(x)}-${Math.round(y)}-${tam}`;
  const w = String(children).length * tam * 0.46; // ancho aproximado de Caveat
  const x0 = ancla === "middle" ? x - w / 2 : ancla === "end" ? x - w : x;
  return (
    <g transform={`rotate(${giro} ${x} ${y})`} filter={hierve(t)}>
      <defs>
        <clipPath id={id}>
          <rect x={x0 - 30} y={y - tam * 1.2} width={(w + 60) * clamp01(p)} height={tam * 1.8} />
        </clipPath>
      </defs>
      <text x={x} y={y} fontFamily="Caveat" fontWeight={peso} fontSize={tam} fill={color} textAnchor={ancla} clipPath={`url(#${id})`}>{children}</text>
    </g>
  );
}

/*
 * Un miembro (brazo, pierna, cola) como tubo: contorno de grafito con puntas redondas y el
 * color de lápiz encima. d = línea central (A → B → C). r = medio grosor.
 */
export function TuboViva({ t, id, d, caja, color, r, dibuja = 1, ancho = 7, linea = GRAFITO }) {
  if (dibuja <= 0) return null;
  const pl = clamp01(dibuja / 0.55), pc = clamp01((dibuja - 0.45) / 0.55);
  return (
    <g>
      <Trazo t={t} d={d} p={pl} color={linea} ancho={2 * r + 2 * ancho} />
      {pc > 0 && (
        <>
          <defs>
            <mask id={`m-${id}`} maskUnits="userSpaceOnUse">
              <path d={d} pathLength="1" fill="none" stroke="#fff" strokeWidth={2 * r + 4} strokeLinecap="round" strokeDasharray="1 1" strokeDashoffset={1 - pc} />
            </mask>
          </defs>
          <g mask={pc < 1 ? `url(#m-${id})` : undefined} transform="translate(2 3)">
            <path d={d} fill="none" stroke={aclara(color, 0.32)} strokeWidth={2 * r} strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} fill="none" stroke={color} strokeWidth={2 * r} strokeLinecap="round" strokeLinejoin="round" filter="url(#cv-lapiz)" />
            <path d={d} fill="none" stroke="url(#cv-rayado)" strokeWidth={2 * r} strokeLinecap="round" />
          </g>
        </>
      )}
    </g>
  );
}
