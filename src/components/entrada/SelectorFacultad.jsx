import { useEffect, useState } from "react";
import { Briefcase, Landmark } from "lucide-react";
import "@fontsource/geist/600.css";
import { FACULTADES } from "../../facultades/facultades.js";

/*
 * EL SELECTOR DE FACULTAD DEL ADMINISTRADOR (9-dic-2026, pedido de Mateo).
 *
 * Una píldora fija abajo a la izquierda (abajo a la derecha está la ayuda)
 * con las dos facultades: un toque y se ve el hub de la otra. Solo lo monta
 * App.jsx para las cuentas de administración (facultades.js, CORREOS_ADMIN).
 * Geist sobre grafito, el azul solo en la opción activa.
 */
const ICONO = { fae: Briefcase, gri: Landmark };
const CORTO = { fae: "Administración", gri: "Gobierno" };

const ESTILO = `
.pl-selfac { position: fixed; left: max(12px, env(safe-area-inset-left)); bottom: max(12px, env(safe-area-inset-bottom)); z-index: 60;
  display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: rgba(27,30,36,.94); border: 1px solid #3A3F49;
  box-shadow: 0 8px 24px rgba(0,0,0,.35); font-family: Geist, Inter, system-ui, sans-serif; }
.pl-selfac button { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 12px; border: none; border-radius: 999px;
  background: transparent; color: #B6BBC5; font: 600 13px Geist, Inter, sans-serif; cursor: pointer;
  transition: background-color .2s ease, color .2s ease; }
.pl-selfac button[aria-pressed="true"] { background: #6F86FF; color: #121418; }
.pl-selfac button:focus-visible { outline: 2px solid #F4F5F7; outline-offset: 2px; }
/* La píldora flota: el final de cada pantalla deja su alto libre para que nada quede debajo sin poder verse. */
html.pl-con-selector body { padding-bottom: 64px; }
@media (prefers-reduced-motion: reduce) { .pl-selfac button { transition: none; } }
`;

export default function SelectorFacultad({ actual, onCambiar }) {
  /* El botón cambia en el mismo toque; la pantalla llega con su transición (verificador, 9-dic). */
  const [marcada, setMarcada] = useState(actual);
  useEffect(() => { setMarcada(actual); }, [actual]);
  useEffect(() => {
    document.documentElement.classList.add("pl-con-selector");
    return () => document.documentElement.classList.remove("pl-con-selector");
  }, []);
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
