/*
 * QUÉ CONCEPTO ESTÁ EN PANTALLA. Cada Aprender o Hacer de matemáticas declara
 * su concepto con una línea:
 *
 *   useConceptoDePieza("precalculo/factor-comun", { pieza: "pc-fac-h1", materia: "precalculo" });
 *
 * y pone <TePerdiste /> en su cabecera: el botón lee de aquí el concepto y
 * sabe adónde llevar; el diagnóstico también. Al salir de la pieza se borra.
 */
import { useEffect } from "react";

let actual = null;
const oyentes = new Set();

export function fijarPieza(p) {
  actual = p;
  for (const f of oyentes) f();
}

export function piezaActual() {
  return actual;
}

export function suscribirPieza(f) {
  oyentes.add(f);
  return () => oyentes.delete(f);
}

export function useConceptoDePieza(concepto, { pieza = null, materia = null } = {}) {
  useEffect(() => {
    if (!concepto) return undefined;
    const p = { concepto, pieza, materia };
    fijarPieza(p);
    return () => { if (actual === p) fijarPieza(null); };
  }, [concepto, pieza, materia]);
}
