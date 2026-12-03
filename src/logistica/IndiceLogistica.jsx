/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA · EL ÍNDICE DE LA MATERIA
 *
 * Encargo de Mateo (1-dic-2026): crear el espacio de la materia con su propia
 * temática para que los agentes empiecen a llenarlo.
 *
 * DOS ESTADOS, SIN TOCAR CÓDIGO ENTRE UNO Y OTRO
 *   · Sin nada publicado (hoy): «la ruta del producto» como portada de la
 *     materia y los siete módulos como tarjetas «Próximamente». Son tarjetas
 *     quietas y sin botón: no prometen un clic que no lleva a ninguna parte.
 *   · Con la primera pieza en PUBLICADAS (catalogo.js): la plantilla de índice
 *     de siempre (TopicIndexView), igual que Macroeconomía y Proyectos, con el
 *     tono y el dibujo de cada módulo (IDENTIDAD en TarjetaTema.jsx).
 *
 * Sin animaciones propias: la página entra quieta. Lo único que se mueve es lo
 * que ya traía la plantilla compartida.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { useContext } from "react";
import { ChevronLeft, Factory, Warehouse, Truck, House, Route } from "lucide-react";
import { FAE } from "../theme.js";
import { SUBJECTS } from "../data/subjects.js";
import { NavigationContext } from "../navigation.js";
import TopicIndexView from "../components/TopicIndexView.jsx";
import Logo from "../components/Logo.jsx";
import { identidadDeTema } from "../components/shared/TarjetaTema.jsx";
import { CapaFondoLogistica, FONDO_LOGISTICA } from "./comun/FondoLogistica.jsx";
import { LEMA, MATERIA, MODULOS, NOMBRE_MATERIA } from "./estructura.js";
/* El pool del Repaso Diario, para que su banner (TopicIndexView) lo encuentre: ver repaso/alta.js. */
import "./repaso/pool.js";

const AMBAR = "#E9C46A";
const TENUE = "rgba(248,249,250,0.74)";

/* Las cuatro paradas del viaje de un producto: la idea que une toda la materia. */
const PARADAS = [
  { Icono: Factory, nombre: "Proveedor" },
  { Icono: Warehouse, nombre: "Bodega" },
  { Icono: Truck, nombre: "Transporte" },
  { Icono: House, nombre: "Cliente" },
];

const CSS = `
.lg { position: relative; min-height: 100vh; background: ${FONDO_LOGISTICA}; background-size: auto, 260px 180px, auto; color: ${FAE.text}; font-family: Inter, system-ui, sans-serif; -webkit-text-size-adjust: 100%; overflow-x: clip; }
.lg *, .lg *::before, .lg *::after { box-sizing: border-box; }
.lg-hoja { max-width: 800px; margin: 0 auto; padding: clamp(18px, 3vh, 30px) 16px 64px; }
.lg-cabecera { display: flex; align-items: center; gap: 12px; }
.lg-inicio { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 16px 0 10px; border-radius: 999px; cursor: pointer; font: 600 14px/1 Sora, Inter, sans-serif; color: ${FAE.text}; background: rgba(248,249,250,0.08); border: 1px solid rgba(248,249,250,0.18); }
.lg-inicio:focus-visible { outline: 2px solid ${AMBAR}; outline-offset: 3px; }
.lg-cabecera h1 { margin: 0; font: 700 17px/1 Sora, Inter, sans-serif; letter-spacing: -0.02em; }
.lg-marca { margin-left: auto; display: inline-flex; }

.lg-portada { position: relative; margin-top: clamp(22px, 4vh, 40px); padding: clamp(20px, 4vw, 32px); border-radius: 24px; overflow: hidden;
  background: linear-gradient(155deg, rgba(233,196,106,0.20), rgba(29,53,87,0.55) 55%, rgba(14,27,46,0.7));
  border: 1px solid rgba(233,196,106,0.38); box-shadow: 0 18px 48px rgba(5,10,20,0.45), inset 0 1px 0 rgba(255,255,255,0.08); }
.lg-portada::after { content: ""; position: absolute; inset: 0; pointer-events: none;
  background: repeating-linear-gradient(-45deg, rgba(233,196,106,0.10) 0 10px, transparent 10px 20px);
  -webkit-mask-image: linear-gradient(to bottom, #000 0, #000 8px, transparent 8px); mask-image: linear-gradient(to bottom, #000 0, #000 8px, transparent 8px); }
.lg-estado { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; font: 700 12px/1.2 Inter, sans-serif; letter-spacing: 0.02em; color: #1B1608; background: ${AMBAR}; }
.lg-titulo { margin: 14px 0 8px; font: 800 clamp(34px, 9vw, 56px)/1.02 Sora, Inter, sans-serif; letter-spacing: -0.035em; }
.lg-lema { margin: 0; max-width: 34ch; font-size: clamp(15px, 2.2vw, 17px); line-height: 1.5; color: ${TENUE}; }

.lg-ruta { position: relative; list-style: none; margin: clamp(24px, 4vh, 34px) 0 4px; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.lg-ruta::before { content: ""; position: absolute; left: 12.5%; right: 12.5%; top: 27px; border-top: 3px dashed rgba(233,196,106,0.55); }
.lg-parada { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; min-width: 0; }
.lg-parada__circulo { width: 56px; height: 56px; border-radius: 50%; display: grid; place-items: center; color: #fff;
  background: radial-gradient(circle at 35% 30%, #F4DC9C, ${AMBAR} 45%, #B8933A); box-shadow: 0 0 0 5px rgba(14,27,46,0.9), 0 0 0 6px rgba(233,196,106,0.45), 0 10px 22px rgba(0,0,0,0.35); }
.lg-parada__circulo svg { color: #2A2108; }
.lg-parada span { font: 600 12.5px/1.25 Inter, sans-serif; color: ${FAE.text}; }

.lg-h2 { margin: clamp(30px, 5vh, 44px) 0 6px; font: 700 20px/1.25 Sora, Inter, sans-serif; }
.lg-sub { margin: 0 0 16px; font-size: 14.5px; line-height: 1.5; color: ${TENUE}; }
.lg-modulos { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr)); gap: 14px; }
.lg-modulo { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 10px; min-height: 172px; padding: 18px; border-radius: 18px;
  background: rgba(248,249,250,0.055); border: 1px solid rgba(248,249,250,0.14); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.lg-modulo::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 4px; background: var(--tono); opacity: 0.85; }
.lg-modulo__agua { position: absolute; right: -18px; bottom: -22px; color: var(--tono); opacity: 0.10; pointer-events: none; }
.lg-modulo__fila { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.lg-modulo__pastilla { width: 46px; height: 46px; border-radius: 14px; display: grid; place-items: center; color: #fff; background: var(--tono); box-shadow: 0 6px 16px rgba(var(--tono-rgb), 0.35); flex-shrink: 0; }
.lg-modulo__pronto { font: 700 11px/1.2 Inter, sans-serif; padding: 4px 9px; border-radius: 999px; color: var(--tono-claro); border: 1px solid rgba(var(--tono-rgb), 0.5); background: rgba(var(--tono-rgb), 0.10); white-space: nowrap; }
.lg-modulo__num { margin: 4px 0 0; font: 600 12.5px/1.2 Inter, sans-serif; color: var(--tono-claro); }
.lg-modulo h3 { margin: 0; font: 700 18px/1.25 Sora, Inter, sans-serif; overflow-wrap: anywhere; }
.lg-modulo p.lg-modulo__resumen { position: relative; margin: 0; font-size: 14px; line-height: 1.45; color: ${TENUE}; }
.lg-pie { margin: 28px auto 0; max-width: 46ch; text-align: center; font-size: 14px; line-height: 1.5; color: ${TENUE}; }
@media (max-width: 359px) { .lg-inicio { width: 44px; padding: 0; justify-content: center; } .lg-inicio__texto { display: none; } .lg-portada { padding: 18px 14px; } .lg-parada__circulo { width: 44px; height: 44px; box-shadow: 0 0 0 4px rgba(14,27,46,0.9), 0 0 0 5px rgba(233,196,106,0.45), 0 8px 18px rgba(0,0,0,0.35); } .lg-parada__circulo svg { width: 20px; height: 20px; } .lg-parada span { font-size: 11px; letter-spacing: -0.01em; } .lg-ruta::before { top: 21px; } }
`;

function PortadaEnConstruccion() {
  const nav = useContext(NavigationContext);
  return (
    <div className="lg" data-materia={MATERIA} data-estado="en-construccion">
      <style>{CSS}</style>
      <main className="lg-hoja">
        <header className="lg-cabecera">
          <button type="button" className="lg-inicio" onClick={() => nav?.goHome?.()} aria-label="Volver al inicio">
            <ChevronLeft size={20} aria-hidden="true" />
            <span className="lg-inicio__texto">Inicio</span>
          </button>
          <h1>{NOMBRE_MATERIA}</h1>
          <span className="lg-marca" aria-hidden="true"><Logo variant="symbol" size={28} theme="dark" /></span>
        </header>

        <section className="lg-portada" aria-labelledby="lg-titulo">
          <span className="lg-estado"><Route size={14} strokeWidth={2.6} aria-hidden="true" /> En construcción</span>
          <h2 id="lg-titulo" className="lg-titulo">{NOMBRE_MATERIA}</h2>
          <p className="lg-lema">{LEMA}</p>
          <ol className="lg-ruta" aria-label="La ruta de un producto">
            {PARADAS.map(({ Icono, nombre }) => (
              <li className="lg-parada" key={nombre}>
                <span className="lg-parada__circulo"><Icono size={24} strokeWidth={2.2} aria-hidden="true" /></span>
                <span>{nombre}</span>
              </li>
            ))}
          </ol>
        </section>

        <h2 className="lg-h2">Lo que vas a recorrer</h2>
        <p className="lg-sub">Siete paradas, del proveedor a la puerta del cliente. Cada una tendrá microlecciones y retos de pocos minutos.</p>
        <ul className="lg-modulos">
          {MODULOS.map((m, i) => {
            const { tono, Glifo } = identidadDeTema(MATERIA, m, i);
            return (
              <li
                key={m.id}
                className="lg-modulo"
                data-modulo={m.id}
                style={{ "--tono": tono.base, "--tono-claro": tono.claro, "--tono-rgb": tono.rgb }}
              >
                {Glifo && <span className="lg-modulo__agua" aria-hidden="true"><Glifo size={120} strokeWidth={1.2} focusable="false" /></span>}
                <div className="lg-modulo__fila">
                  <span className="lg-modulo__pastilla" aria-hidden="true">{Glifo && <Glifo size={24} strokeWidth={2.1} focusable="false" />}</span>
                  <span className="lg-modulo__pronto">Próximamente</span>
                </div>
                <div>
                  <p className="lg-modulo__num">Tema {i + 1}</p>
                  <h3>{m.titulo}</h3>
                </div>
                <p className="lg-modulo__resumen">{m.resumen}</p>
              </li>
            );
          })}
        </ul>
        <p className="lg-pie">Estamos preparando las primeras piezas. Cuando estén listas, cada tema se abre aquí mismo.</p>
      </main>
    </div>
  );
}

export default function IndiceLogistica({ onOpenTopic }) {
  const materia = SUBJECTS[MATERIA];
  if (!materia || materia.topics.length === 0) return <PortadaEnConstruccion />;
  return (
    <div data-indice-logistica>
      <TopicIndexView
        subjectId={materia.id}
        name={materia.name}
        accent={AMBAR}
        hoverBg="rgba(233,196,106,0.12)"
        hoverBorder="rgba(233,196,106,0.7)"
        background={<CapaFondoLogistica />}
        topics={materia.topics}
        renderTopicIcon={() => <Truck size={26} strokeWidth={2} aria-hidden="true" />}
        onOpenTopic={onOpenTopic}
      />
    </div>
  );
}
