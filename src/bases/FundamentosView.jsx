/*
 * FUNDAMENTOS — vista previa interna (#/fundamentos). Célula A, 9-dic-2026.
 *
 * La materia transversal (igualdad, ecuación, operaciones, fracciones,
 * potencias, porcentajes, leer una gráfica) y el mapa del piloto de
 * factorización, leídos del mapa de bases (mapa.js). Solo por dirección:
 * nada la enlaza y no sale en la portada hasta el visto bueno de Mateo.
 *
 * Trae una PIEZA DE PRUEBA con progreso (pasos y respuestas) que declara su
 * concepto: sirve para ver y grabar que «¿Te perdiste?» abre encima sin que
 * la pieza pierda nada. Abrir esta vista enciende la previa del botón en
 * esta pestaña (interruptor.js).
 */
import { useState } from "react";
import { ChevronLeft, Check } from "lucide-react";
import { FAE } from "../theme.js";
import Formula from "../mate/Formula.jsx";
import { CONCEPTOS, MATERIAS_BASE } from "./mapa.js";
import { concepto as buscar } from "./grafo.js";
import { activarPrevia } from "./interruptor.js";
import { useConceptoDePieza } from "./pieza.js";
import TePerdiste from "./TePerdiste.jsx";

const AMBAR = FAE.ambar;
const SUAVE = "#B9C6D8";

const CSS = `
.fae-fun { min-height: 100vh; background: ${FAE.bg}; color: ${FAE.text}; font-family: Inter, sans-serif; padding: 16px 16px 160px; }
.fae-fun-col { max-width: 760px; margin: 0 auto; }
.fae-fun-volver { display: inline-flex; align-items: center; gap: 4px; min-height: 44px; padding: 0 12px 0 6px; border-radius: 999px; border: 0; background: rgba(255,255,255,0.06); color: ${FAE.text}; font: 700 14px/1 Sora, sans-serif; cursor: pointer; }
.fae-fun-ceja { margin: 22px 0 0; font: 800 10.5px/1.3 Sora, sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: ${AMBAR}; }
.fae-fun h1 { margin: 6px 0 0; font: 800 32px/1.1 Sora, sans-serif; letter-spacing: -0.02em; }
.fae-fun h2 { margin: 36px 0 4px; font: 700 20px/1.2 Sora, sans-serif; }
.fae-fun-p { margin: 8px 0 0; font-size: 15px; line-height: 1.5; color: ${SUAVE}; }
.fae-fun-rejilla { display: grid; grid-template-columns: 1fr; gap: 12px; margin-top: 14px; }
@media (min-width: 640px) { .fae-fun-rejilla { grid-template-columns: 1fr 1fr; } }
.fae-fun-tarjeta { padding: 14px; border-radius: 18px; background: #13243D; border: 1px solid rgba(203,220,242,0.12); min-width: 0; }
.fae-fun-tarjeta h3 { margin: 0; font: 700 16px/1.25 Sora, sans-serif; }
.fae-fun-tarjeta p { margin: 6px 0 0; font-size: 14px; line-height: 1.45; color: ${SUAVE}; }
.fae-fun-ej { margin-top: 10px; padding: 10px 8px; border-radius: 12px; background: ${FAE.text}; color: ${FAE.navy}; }
.fae-fun-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.fae-fun-chip { padding: 3px 9px; border-radius: 999px; font: 600 12px/1.5 Inter, sans-serif; background: rgba(203,220,242,0.1); color: ${FAE.node}; }
.fae-fun-chip--f { background: rgba(233,196,106,0.14); color: ${AMBAR}; }
.fae-fun-estado { display: inline-block; margin-top: 8px; font: 700 11px/1.3 Inter, sans-serif; color: ${SUAVE}; }

.fae-fun-pieza { margin-top: 14px; padding: 18px 16px; border-radius: 20px; background: #182C48; border: 1px solid rgba(203,220,242,0.16); }
.fae-fun-pasos { display: flex; gap: 6px; }
.fae-fun-pasos span { flex: 1; height: 6px; border-radius: 999px; background: rgba(203,220,242,0.16); }
.fae-fun-pasos span[data-hecho="1"] { background: ${FAE.teal}; }
.fae-fun-cab { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 10px; }
.fae-fun-cab .fae-fun-cuenta { margin: 0; }
.fae-fun-cuenta { margin: 10px 0 0; font: 800 10.5px/1.3 Sora, sans-serif; letter-spacing: 0.12em; text-transform: uppercase; color: ${SUAVE}; }
.fae-fun-consigna { margin: 6px 0 0; font: 700 18px/1.35 Sora, sans-serif; }
.fae-fun-expr { margin-top: 12px; padding: 12px 8px; border-radius: 14px; background: ${FAE.text}; color: ${FAE.navy}; font-size: 20px; }
.fae-fun-opciones { display: grid; gap: 10px; margin-top: 14px; }
.fae-fun-op { min-height: 52px; padding: 8px 14px; border-radius: 14px; border: 1.5px solid rgba(203,220,242,0.22); background: rgba(255,255,255,0.04); color: ${FAE.text}; font: 600 16px/1.3 Inter, sans-serif; cursor: pointer; text-align: left; }
.fae-fun-op[data-estado="bien"] { border-color: ${FAE.teal}; background: rgba(42,157,143,0.16); }
.fae-fun-op[data-estado="mal"] { border-color: ${FAE.coral}; background: rgba(231,111,81,0.12); }
.fae-fun-retro { margin: 12px 0 0; min-height: 42px; font-size: 14.5px; line-height: 1.45; }
.fae-fun-sig { margin-top: 6px; width: 100%; min-height: 52px; border: 0; border-radius: 14px; background: ${FAE.teal}; color: #fff; font: 800 15px/1 Sora, sans-serif; cursor: pointer; }
.fae-fun-sig:disabled { opacity: 0.4; cursor: default; }
`;

const PASOS = [
  {
    consigna: "¿Qué dos números multiplicados dan 6 y sumados dan 5?",
    tex: "x^2 + 5x + 6",
    opciones: ["1 y 6", "2 y 3", "−2 y −3"],
    correcta: 1,
    bien: "Eso: 2 · 3 = 6 y 2 + 3 = 5.",
    mal: "Revisa la suma: tienen que sumar 5.",
  },
  {
    consigna: "Entonces, ¿cómo queda factorizado?",
    tex: "x^2 + 5x + 6",
    opciones: ["(x + 2)(x + 3)", "(x + 1)(x + 6)", "x(x + 5) + 6"],
    correcta: 0,
    bien: "Exacto: multiplica los paréntesis y vuelves a x² + 5x + 6.",
    mal: "Usa los dos números del paso anterior.",
  },
  {
    consigna: "Comprueba: ¿(x + 2)(x + 3) da lo mismo que x² + 5x + 6 cuando x = 1?",
    tex: "(1+2)(1+3) \\;\\overset{?}{=}\\; 1 + 5 + 6",
    opciones: ["Sí, las dos dan 12", "No, una da 12 y la otra 7"],
    correcta: 0,
    bien: "Las dos dan 12: son expresiones equivalentes.",
    mal: "Calcula otra vez: 3 · 4 = 12 y 1 + 5 + 6 = 12.",
  },
];

function PiezaDePrueba() {
  useConceptoDePieza("precalculo/trinomio-x2-bx-c", { pieza: "prueba-fundamentos", materia: "precalculo" });
  const [paso, setPaso] = useState(0);
  const [elegidas, setElegidas] = useState({});
  const terminado = paso >= PASOS.length;
  const p = PASOS[Math.min(paso, PASOS.length - 1)];
  const elegida = elegidas[paso];
  const acerto = elegida === p.correcta;

  return (
    <div className="fae-fun-pieza" data-pieza-prueba>
      <div className="fae-fun-pasos" aria-hidden="true">
        {PASOS.map((_, i) => <span key={i} data-hecho={i < paso || (i === paso && acerto) ? "1" : "0"} />)}
      </div>
      {terminado ? (
        <>
          <p className="fae-fun-cuenta">Pieza de prueba · terminada</p>
          <p className="fae-fun-consigna">¡Lo lograste! Factorizaste un trinomio.</p>
          <button type="button" className="fae-fun-sig" onClick={() => { setPaso(0); setElegidas({}); }}>Empezar otra vez</button>
        </>
      ) : (
        <>
          <div className="fae-fun-cab">
            <p className="fae-fun-cuenta">Paso {paso + 1} de {PASOS.length}</p>
            <TePerdiste />
          </div>
          <p className="fae-fun-consigna">{p.consigna}</p>
          <div className="fae-fun-expr"><Formula tex={p.tex} bloque /></div>
          <div className="fae-fun-opciones">
            {p.opciones.map((o, i) => (
              <button key={o} type="button" className="fae-fun-op"
                data-estado={elegida === i ? (i === p.correcta ? "bien" : "mal") : ""}
                onClick={() => setElegidas((e) => ({ ...e, [paso]: i }))}>
                {o}
              </button>
            ))}
          </div>
          <p className="fae-fun-retro" aria-live="polite" style={{ color: elegida === undefined ? SUAVE : acerto ? "#7FD3C8" : "#F4A28C" }}>
            {elegida === undefined ? "Elige una opción." : acerto ? p.bien : p.mal}
          </p>
          <button type="button" className="fae-fun-sig" disabled={!acerto} onClick={() => setPaso((n) => n + 1)}>
            {paso === PASOS.length - 1 ? "Terminar" : "Siguiente"}
          </button>
        </>
      )}
    </div>
  );
}

function Chip({ id }) {
  const b = buscar(id);
  return <span className={`fae-fun-chip ${b?.materia === "fundamentos" ? "fae-fun-chip--f" : ""}`}>{b?.nombre ?? id}</span>;
}

export default function FundamentosView({ onBack }) {
  useState(() => { activarPrevia(); return true; });
  const fundamentos = CONCEPTOS.filter((c) => c.materia === "fundamentos");
  const piloto = CONCEPTOS.filter((c) => c.materia === "precalculo");

  return (
    <div className="fae-fun">
      <style>{CSS}</style>
      <div className="fae-fun-col">
        <button type="button" className="fae-fun-volver" onClick={onBack}><ChevronLeft size={20} aria-hidden="true" /> Inicio</button>
        <p className="fae-fun-ceja">Vista previa interna · oculta a estudiantes</p>
        <h1>{MATERIAS_BASE.fundamentos.nombre}</h1>
        <p className="fae-fun-p">{MATERIAS_BASE.fundamentos.descripcion} Cada concepto es un nodo con sus bases enlazadas: el botón «¿Te perdiste?» y el diagnóstico los leen de aquí.</p>

        <h2>Pieza de prueba</h2>
        <p className="fae-fun-p">Avanza un paso y luego toca «¿Te perdiste?», arriba de la pieza: el panel se abre encima y, al cerrarlo, la pieza sigue donde ibas.</p>
        <PiezaDePrueba />

        <h2>Las {fundamentos.length} bases de Fundamentos</h2>
        <div className="fae-fun-rejilla">
          {fundamentos.map((c) => (
            <article key={c.id} className="fae-fun-tarjeta">
              <h3>{c.nombre}</h3>
              <p>{c.ficha.idea}</p>
              <div className="fae-fun-ej"><Formula tex={c.ficha.ejemplos[0]} bloque /></div>
              {c.bases.length > 0 && <div className="fae-fun-chips">{c.bases.map((b) => <Chip key={b} id={b} />)}</div>}
              <span className="fae-fun-estado">{c.estado === "confirmado" ? <><Check size={12} aria-hidden="true" /> Confirmado</> : "Borrador · lo confirma Noether"}</span>
            </article>
          ))}
        </div>

        <h2>Mapa del piloto · Factorización</h2>
        <p className="fae-fun-p">Provisional hasta el plan del tema. Cada concepto muestra en qué se apoya; las bases en ámbar son de Fundamentos.</p>
        <div className="fae-fun-rejilla">
          {piloto.map((c) => (
            <article key={c.id} className="fae-fun-tarjeta">
              <h3>{c.nombre}</h3>
              <div className="fae-fun-ej"><Formula tex={c.ficha.ejemplos[0]} bloque /></div>
              <p>Se apoya en:</p>
              <div className="fae-fun-chips">{c.bases.map((b) => <Chip key={b} id={b} />)}</div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
