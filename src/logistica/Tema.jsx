/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA · UN TEMA CON SUS DOS MITADES (como Gestión de Proyectos)
 *
 * #/<tema>/aprender[/<id>] y #/<tema>/hacer. Arriba, el selector Aprender |
 * Hacer. APRENDER: la cartelera común (CarteleraAprender) con las lecciones
 * interactivas del tema; al abrir una, la lección (aprender/Leccion.jsx) y,
 * al terminar, queda «Vista» en este dispositivo y se pasa a la siguiente.
 * HACER: el camino de retos (CaminoHacer); cada reto se abre en
 * #/logistica/hacer/<id> (Hacer.jsx). Cada lección abre con su microvideo de
 * Jane (aprender/VideosLeccion.jsx, cruce en microvideos.js).
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { useMemo } from "react";
import { useCompletadas, nodosDe } from "../hacer/completadas.js";
import CaminoHacer from "../components/shared/CaminoHacer.jsx";
import { Raiz, Boton } from "../macro2026/comun/ui.jsx";
import { BORDE, INK, INK_2, SUPERFICIE, TINTA_SOBRE_COLOR } from "../macro2026/comun/colores-da.js";
import FondoGP from "../gestion-proyectos/comun/FondoGP.jsx";
import CarteleraAprender, { guardarVista } from "../macro2026/comun/CarteleraAprender.jsx";
import { fuenteObjeto } from "../gestion-proyectos/comun/objetos.jsx";
import { NOMBRE_MATERIA, temaDe } from "./estructura.js";
import { PIEZAS, estaPublicada } from "./catalogo.js";
import { hacerVisibles } from "./Hacer.jsx";
import { LECCIONES } from "./lecciones.js";
import { PALETA_TEMA } from "./escenas.js";
import Leccion from "./aprender/Leccion.jsx";
import VideosLeccion from "./aprender/VideosLeccion.jsx";

export const ACENTO_LOG = { "log-planeacion": "#F8C595", "log-pronosticos": "#8FD3F2", "log-inventarios": "#86E0C3", "log-repaso": "#C7A6FF" };
const FONDO_TEMA = { "log-planeacion": "/macro2026/fondos/plaza.webp", "log-pronosticos": "/macro2026/fondos/despacho.webp", "log-inventarios": "/macro2026/fondos/puerto.webp", "log-repaso": "/macro2026/fondos/plaza.webp" };
const CLAVE_VISTAS = "fae-log-aprender-vistas";

const CSS = `
.lgt { --lgt-acento: #F8C595; display: grid; gap: 14px; }
.lgt-cabeza { display: grid; gap: 6px; padding: 2px 2px 0; }
.lgt-ceja { margin: 0; font: 600 12px/16px var(--planck-font-mono, ui-monospace, monospace); letter-spacing: .1em; color: var(--lgt-acento); }
.lgt-titulo { margin: 0; font: 800 28px/32px var(--planck-font-sans, system-ui, sans-serif); letter-spacing: -.02em; color: ${INK}; overflow-wrap: anywhere; }
.lgt-resumen { margin: 0; font-size: 14px; line-height: 20px; color: ${INK_2}; }
.lgt-mitades { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; border-radius: 999px; background: ${SUPERFICIE}; border: 1px solid ${BORDE}; }
.lgt .lgt-mitad { display: flex; align-items: center; justify-content: center; min-height: 44px; border-radius: 999px; border: 0; background: transparent; color: ${INK_2}; font: 700 14px/18px var(--planck-font-sans, system-ui, sans-serif); cursor: pointer; touch-action: manipulation; }
.lgt .lgt-mitad[aria-pressed="true"] { background: ${INK}; color: ${TINTA_SOBRE_COLOR}; }
.lgt-mitad span { font: 600 12px/16px var(--planck-font-mono, ui-monospace, monospace); opacity: .75; margin-left: 4px; }
.lgt .lgt-mitad:focus-visible { outline: 2px solid ${INK}; outline-offset: 3px; }
`;

/* La imagen de una lección en la cartelera: el objeto ilustrado de su escena. */
const arte = (lec) => {
  const f = lec?.escena?.objeto ? fuenteObjeto(lec.escena.objeto) : null;
  return f?.src ?? null;
};

export const aprenderDe = (temaId) => (PIEZAS[temaId] ?? []).filter((pz) => pz.tipo === "aprender" && estaPublicada(pz.id) && LECCIONES[pz.id]);

function Aprender({ tema, retos, mitades, onAbrir, onRetos }) {
  const piezas = useMemo(() => aprenderDe(tema.id).map((pz) => ({
    id: pz.id, nombre: pz.nombre, tipo: "interactiva", grupo: 0,
    fondo: FONDO_TEMA[tema.id], mascota: arte(LECCIONES[pz.id]), rol: LECCIONES[pz.id].escena?.rol,
    texto: LECCIONES[pz.id].pantallas[0]?.texto, accion: pz.id.includes("simulador") ? "Abrir el simulador" : "Empezar",
  })), [tema.id]);
  return (
    <CarteleraAprender
      temaId={tema.id}
      ceja="LOGÍSTICA · APRENDER"
      titulo={tema.titulo}
      acento={ACENTO_LOG[tema.id]}
      piezas={piezas}
      claveVistas={CLAVE_VISTAS}
      bajoCabeza={mitades}
      onAbrir={(p) => onAbrir(p.id)}
      puente={retos > 0 ? { sub: `${retos} ${retos === 1 ? "reto" : "retos"} de ${tema.titulo}`, onClick: onRetos } : null}
    />
  );
}

function Hacer({ tema, onAbrirReto }) {
  const hechas = useCompletadas();
  const nodos = nodosDe(hacerVisibles(tema.id).map(({ id, nombre, clasificacion }) => ({ id, nombre, clasificacion })), hechas);
  return (
    <div data-camino-log={tema.id}>
      <CaminoHacer nodos={nodos} onAbrir={onAbrirReto} vacio="Este tema todavía no tiene retos." />
    </div>
  );
}

export default function TemaLogistica({ temaId, modo = null, extra = null, onBack, onIr, onAbrirReto }) {
  const tema = temaDe(temaId);
  const id = extra ? String(extra).split("?")[0] : null;
  if (!tema) return null;
  const retos = hacerVisibles(temaId).length;
  const lecciones = aprenderDe(temaId);
  /* El tema de repaso (log-repaso) solo tiene Hacer: va directo al camino y sin selector. */
  const soloHacer = lecciones.length === 0;
  const mitad = modo === "hacer" || soloHacer ? "hacer" : "aprender";
  const abierta = mitad === "aprender" && id ? lecciones.find((pz) => pz.id === id) : null;
  const mitades = (
    <div className="lgt-mitades" role="group" aria-label="Mitad del tema">
      <button type="button" className="lgt-mitad" aria-pressed={mitad === "aprender" ? "true" : "false"} onClick={() => onIr(temaId, "aprender")} data-mitad-btn="aprender">
        Aprender<span>{lecciones.length}</span>
      </button>
      <button type="button" className="lgt-mitad" aria-pressed={mitad === "hacer" ? "true" : "false"} onClick={() => onIr(temaId, "hacer")} data-mitad-btn="hacer">
        Hacer<span>{retos}</span>
      </button>
    </div>
  );
  const terminar = () => {
    guardarVista(CLAVE_VISTAS, abierta.id);
    const k = lecciones.findIndex((pz) => pz.id === abierta.id);
    const sig = lecciones[k + 1];
    if (sig) onIr(temaId, "aprender", sig.id); else onIr(temaId, "hacer");
  };
  return (
    <FondoGP style={{ color: INK }}>
      <Raiz data-log-tema={temaId} data-mitad={mitad}>
        <div style={{ padding: "16px 16px 56px", maxWidth: 672, margin: "0 auto" }}>
          <div className="fae-cabecera-titulo" style={{ display: "flex", alignItems: "center", maxWidth: 640, margin: "0 auto 12px" }}>
            {abierta
              ? <Boton onClick={() => onIr(temaId, "aprender")} data-volver-lista>‹ {tema.titulo}</Boton>
              : <Boton onClick={onBack} data-volver-indice>‹ {NOMBRE_MATERIA}</Boton>}
          </div>
          <div className="lgt" style={{ "--lgt-acento": ACENTO_LOG[temaId] }}>
            <style>{CSS}</style>
            {abierta ? (
              <>
                <header className="lgt-cabeza">
                  <p className="lgt-ceja">{tema.titulo.toUpperCase()} · APRENDER</p>
                  <h1 className="lgt-titulo" style={{ fontSize: 22, lineHeight: "27px" }}>{abierta.nombre}</h1>
                </header>
                <VideosLeccion key={`v-${abierta.id}`} aprenderId={abierta.id} />
                <Leccion key={abierta.id} leccion={LECCIONES[abierta.id]} paleta={PALETA_TEMA[temaId]} onTerminar={terminar} />
              </>
            ) : (
              <>
                {mitad === "hacer" && (
                  <header className="lgt-cabeza">
                    <p className="lgt-ceja">LOGÍSTICA · HACER</p>
                    <h1 className="lgt-titulo">{tema.titulo}</h1>
                    <p className="lgt-resumen" data-resumen>{retos} retos · {tema.libro}. {soloHacer ? tema.resumen : "Reproduce en la hoja los números del libro, celda por celda."}</p>
                  </header>
                )}
                {mitad === "hacer" && !soloHacer && mitades}
                {mitad === "aprender"
                  ? <Aprender tema={tema} retos={retos} mitades={mitades} onAbrir={(pid) => onIr(temaId, "aprender", pid)} onRetos={() => onIr(temaId, "hacer")} />
                  : <Hacer tema={tema} onAbrirReto={onAbrirReto} />}
              </>
            )}
          </div>
        </div>
      </Raiz>
    </FondoGP>
  );
}
