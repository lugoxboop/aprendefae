/*
 * LOGÍSTICA · EL FONDO DE LA MATERIA (índice y temas).
 * Azul de noche con una trama tenue de mapa de rutas: caminos punteados que
 * unen paradas, cajas y un pin de destino, en el ámbar de la materia.
 * Estático: no compite con el texto de las piezas.
 */
const TRAMA = encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="260" height="180" viewBox="0 0 260 180" fill="none" stroke="#E9C46A" stroke-opacity=".09" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="M14 150C60 150 58 96 108 96S160 40 214 40" stroke-dasharray="2 9"/>'
  + '<circle cx="14" cy="150" r="5"/><circle cx="108" cy="96" r="5"/>'
  + '<path d="M214 22c-8 0-13 6-13 12 0 9 13 20 13 20s13-11 13-20c0-6-5-12-13-12Z"/><circle cx="214" cy="34" r="3.5"/>'
  + '<rect x="150" y="118" width="26" height="22" rx="3"/><path d="M150 126h26M163 118v8"/>'
  + '<rect x="40" y="28" width="20" height="17" rx="3"/><path d="M40 34h20M50 28v6"/>'
  + '<path d="M196 150h40" stroke-dasharray="2 9"/></svg>',
);

export const FONDO_LOGISTICA = `radial-gradient(120% 60% at 50% -10%, rgba(233,196,106,.14), transparent 70%), url("data:image/svg+xml,${TRAMA}") repeat, #0E1B2E`;

export default function FondoLogistica({ children, style = null, ...resto }) {
  return (
    <div data-fondo-logistica style={{ minHeight: "100vh", background: FONDO_LOGISTICA, backgroundSize: "auto, 260px 180px, auto", ...style }} {...resto}>
      {children}
    </div>
  );
}

/* Para el índice de temas (TopicIndexView pinta su fondo en una capa propia). */
export function CapaFondoLogistica() {
  return <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: FONDO_LOGISTICA, backgroundSize: "auto, 260px 180px, auto", opacity: 0.9 }} />;
}
