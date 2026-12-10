import { Aprender, T, F, E, S, P, K, Respuesta, Enunciado, PasoAPaso, Ficha, Dice } from "../../comun/base.jsx";
import { TX, TQ } from "./teclas.js";

/* G4 · Regla del cociente (f/g)′ = (f′g − fg′)/g². El orden de arriba importa. */

function P1({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <div className="c1-pizarra"><F t={`\\left(\\dfrac{f}{g}\\right)' = \\dfrac{f'g - fg'}{g^2}`} bloque /></div>
      <Dice quien="zorro">«Abajo por la derivada de arriba, menos arriba por la derivada de abajo, todo sobre abajo al cuadrado».</Dice>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `\\left(\\dfrac{${x}}{${x} + 1}\\right)'`, porque: "f = x, g = x + 1." },
        { tex: `= \\dfrac{1\\cdot(${x} + 1) - ${x}\\cdot 1}{(${x} + 1)^2}`, porque: "f′g − fg′ arriba; g² abajo.",
          pregunta: { texto: "¿Importa el orden de la resta de arriba?", opciones: [
            { texto: "Sí: al revés sale el signo contrario.", bien: true, devolucion: "Exacto. La resta no es conmutativa: primero f′g." },
            { texto: "No: es una suma de productos.", bien: false, devolucion: "Es una resta: fg′ − f′g da el signo contrario." },
          ] } },
        { tex: `= \\dfrac{1}{(${x} + 1)^2}`, porque: "Arriba: x + 1 − x = 1." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  const x = E("x");
  return (
    <>
      <T>Te toca el último paso de <F t={`\\left(\\dfrac{2${x}}{${x}^2 + 1}\\right)'`} />.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `f = 2${x},\\ \\ f' = 2`, porque: "Arriba." },
        { tex: `g = ${x}^2 + 1,\\ \\ g' = 2${x}`, porque: "Abajo." },
        { tex: `\\dfrac{2(${x}^2 + 1) - 2${x}\\cdot 2${x}}{(${x}^2 + 1)^2}`, hueco: { tipo: "expresion", teclas: TX, pide: "escribe la derivada completa (puedes dejarla sin simplificar).", correcta: "(2(x^2+1)-4x^2)/(x^2+1)^2",
          tipicos: [{ resp: "2/(2x)", mensaje: "Eso es f′/g′. La regla del cociente es (f′g − fg′)/g²." }, { resp: "(4x^2-2(x^2+1))/(x^2+1)^2", mensaje: "El orden de arriba está al revés: primero f′g." }], alAcertar: "Bien: (2 − 2x²)/(x² + 1)²." } },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres analista de un programa social." situacion="El costo promedio por beneficiario es C̄(q) = (500 + 2q)/q, en millones, con q beneficiarios (en miles)."
        datos={`\\bar C(${E("q")}) = \\dfrac{500 + 2${E("q")}}{${E("q")}}`} pregunta="Escribe C̄′(q)." />
      <Respuesta tipo="expresion" teclas={TQ} correcta="-500/q^2" onBien={listo} onFallo={onFallo} alAcertar="Exacto: (2q − (500 + 2q))/q² = −500/q². El costo promedio baja al atender a más gente."
        tipicos={[{ resp: "2", mensaje: "Eso es f′/g′ = 2/1. Usa (f′g − fg′)/g²." }, { resp: "500/q^2", mensaje: "Revisa el orden de la resta: f′g − fg′ = 2q − (500 + 2q)." }]} />
      <Ficha titulo="Regla del cociente" definicion={<>Si f y g son derivables y g ≠ 0: <F t="\left(\tfrac{f}{g}\right)' = \tfrac{f'g - fg'}{g^2}" />.</>}
        ejemplos={[{ tex: "\\left(\\tfrac{x}{x+1}\\right)' = \\tfrac{1}{(x+1)^2}", nota: "" }]}
        contraejemplos={[{ tex: "\\left(\\tfrac{f}{g}\\right)' = \\tfrac{f'}{g'}", nota: "falso" }]} />
    </>
  );
}

export default function G4Cociente({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Reglas · G4" titulo="Regla del cociente" etiqueta="calculo-1/regla-cociente" terminar={terminar} onFallo={onFallo}
      pantallas={[{ titulo: "Paso a paso", C: P1 }, { titulo: "Te falta uno", C: P2 }, { titulo: "Ahora tú", C: P3 }]} />
  );
}
