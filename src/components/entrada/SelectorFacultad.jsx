import { createContext, useContext, useEffect, useState } from "react";
import { Briefcase, Landmark } from "lucide-react";
import { FACULTADES } from "../../facultades/facultades.js";

/*
 * EL SELECTOR DE FACULTAD DEL ADMINISTRADOR (9-dic-2026, pedido de Mateo).
 *
 * Las dos facultades en una píldora: un toque y se ve el hub de la otra.
 * Geist sobre grafito, el azul solo en la opción activa.
 *
 * 10-dic-2026 (Mateo: «quiero el botón, sin tocar la URL»): ya no flota.
 * Fija abajo tapaba el nombre de una materia a 320 px (lo vio el
 * verificador en video), así que va EN LA PÁGINA, arriba de cada inicio
 * (portada FAE, hub de Gobierno y entrada de Planck), y sale para las
 * cuentas de administración y para el modo equipo (?equipo=1). App.jsx lo
 * reparte por contexto; cada inicio pone <SelectorFacultadEnPagina /> donde va.
 */
export const SelectorFacultadContext = createContext(null);
export function SelectorFacultadEnPagina({ style, className }) {
  const v = useContext(SelectorFacultadContext);
  if (!v) return null;
  return <div className={className} style={{ display: "flex", justifyContent: "center", ...style }}><SelectorFacultad actual={v.actual} onCambiar={v.onCambiar} /></div>;
}
const ICONO = { fae: Briefcase, gri: Landmark };
const CORTO = { fae: "Administración", gri: "Gobierno" };

const ESTILO = `
.pl-selfac { position: relative; z-index: 3; max-width: 100%;
  display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: rgba(27,30,36,.94); border: 1px solid #3A3F49;
  font-family: Geist, Inter, system-ui, sans-serif; }
.pl-selfac button { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 12px; border: none; border-radius: 999px;
  background: transparent; color: #B6BBC5; font: 600 13px Geist, Inter, sans-serif; cursor: pointer;
  transition: background-color .2s ease, color .2s ease; }
.pl-selfac button[aria-pressed="true"] { background: #6F86FF; color: #121418; }
.pl-selfac button:focus-visible { outline: 2px solid #F4F5F7; outline-offset: 2px; }
.pl-selfac-en-fae { margin-top: 34px; }
@media (min-width: 720px) { .pl-selfac-en-fae { margin-top: 56px; } }
@media (prefers-reduced-motion: reduce) { .pl-selfac button { transition: none; } }
`;

export default function SelectorFacultad({ actual, onCambiar }) {
  /* El botón cambia en el mismo toque; la pantalla llega con su transición (verificador, 9-dic). */
  const [marcada, setMarcada] = useState(actual);
  useEffect(() => { setMarcada(actual); }, [actual]);
  const elegir = (id) => { setMarcada(id); if (id !== actual) onCambiar(id); };
  return (
    <div className="pl-selfac" role="group" aria-label="Ver la facultad (administración)" data-selector-facultad>
      <style>{ESTILO}</style>
      {FACULTADES.map((f) => {
        const Icono = ICONO[f.id];
        return (
          <button key={f.id} type="button" aria-pressed={marcada === f.id} data-ver-facultad={f.id} title={f.nombre} onClick={() => elegir(f.id)}>
            {Icono && <Icono size={15} aria-hidden="true" />}{CORTO[f.id] ?? f.nombre}
          </button>
        );
      })}
    </div>
  );
}
