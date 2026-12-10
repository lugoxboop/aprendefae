/*
 * pc-po-h01 · REPARTE EL MONOMIO (Gen) — P1 y P2. Fácil.
 *
 * Ingenio: Teo arma la tarima del evento. Primero dos productos de monomios
 * (P1): al responder, los factores SE DESPLIEGAN (coeficientes por un lado,
 * x por otro) y se cuentan. Luego el monomio rosa REPARTE (P2): en m3 el
 * analista toca cada casilla de la tabla y ve salir cada producto (ejemplo);
 * en m4 y m5 escribe primero y la tabla confirma (se retira el ejemplo, M4).
 * m3 y m4 tienen todos los términos positivos: la tabla es el área de la
 * tarima. m5 tiene signos: tabla sin áreas, y lo dice (fidelidad, plan §1).
 * Respaldo: concreto → símbolo (Fyfe et al., 2014); ejemplo resuelto que se
 * retira (Renkl y Atkinson, 2003); señalización por color + texto (Mayer).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { CSS_OF, Ilustrado, Portada, Progreso, Teo } from "./comun/oficina.jsx";
import { BotonSeguir, CSS_EA, PreguntaExpresion, useRonda } from "./comun/presupuesto.jsx";
import { COL_GRADO, CSS_EV, TablaProductos, texP } from "./comun/evento.jsx";

export const ITEMS = [
  { id: "m1", tipo: "mono", titulo: "La hoja de cálculo de Teo", tex: "3x^2\\cdot 4x^3", coef: ["3", "4"], xs: [2, 3],
    pedida: "12x^5", retro: "12x⁵: 3 · 4 = 12 y los exponentes se suman, 2 + 3.",
    tipicos: [{ resp: "12x^6", retro: "Los exponentes se suman: x²·x³ son cinco factores x." }, { resp: "7x^5", retro: "Los coeficientes se multiplican: 3 · 4 = 12." }, { resp: "7x^6", retro: "Coeficientes se multiplican (12); exponentes se suman (5)." }] },
  { id: "m2", tipo: "mono", titulo: "La hoja de cálculo de Teo", tex: "(-2x)\\cdot 5x^4", coef: ["−2", "5"], xs: [1, 4],
    pedida: "-10x^5", retro: "−10x⁵: −2 · 5 = −10 y x¹ · x⁴ = x⁵.",
    tipicos: [{ resp: "10x^5", retro: "Menos por más da menos: −2 · 5 = −10." }, { resp: "-10x^4", retro: "x es x¹: 1 + 4 = 5 factores x." }, { resp: "3x^5", retro: "Los coeficientes se multiplican: −2 · 5 = −10." }] },
  { id: "m3", tipo: "reparte", titulo: "El piso de la tarima", fila: [[2, 1]], cols: [[1, 1], [3, 0]], guia: true,
    texto: "Fondo 2x, frente x + 3. Toca cada casilla.", pedida: "2x^2+6x", retro: "2x² + 6x: el 2x multiplicó a x y también a 3.",
    tipicos: [{ resp: "2x^2+3", retro: "El 2x también multiplica al 3: 2x · 3 = 6x." }, { resp: "2x^2+6", retro: "2x · 3 = 6x: la x se queda." }, { resp: "2x+6x", retro: "2x · x = 2x²: x · x es x²." }] },
  { id: "m4", tipo: "reparte", titulo: "La tarima con la pasarela", fila: [[3, 1]], cols: [[1, 2], [2, 1], [4, 0]], guia: false,
    texto: "Ahora sin destapar: escribe y la tabla comprueba.", pedida: "3x^3+6x^2+12x", retro: "3x³ + 6x² + 12x: tres términos, tres productos.",
    tipicos: [{ resp: "3x^3+2x+4", retro: "Solo multiplicaste el primero: 3x va a los tres términos." }, { resp: "3x^2+6x+12", retro: "Cada término gana una x: 3x · x² = 3x³." }, { resp: "3x^3+6x^2+12", retro: "3x · 4 = 12x: la x se queda." }] },
  { id: "m5", tipo: "reparte", titulo: "El ajuste de la pasarela", fila: [[-4, 1]], cols: [[1, 2], [-2, 1], [1, 0]], guia: false,
    texto: "Con signos ya no hay áreas: cada signo viaja con su término.", pedida: "-4x^3+8x^2-4x", retro: "−4x³ + 8x² − 4x: −4x · (−2x) = +8x².",
    tipicos: [{ resp: "-4x^3-8x^2-4x", retro: "−4x · (−2x) = +8x²: menos por menos da más." }, { resp: "-4x^3+8x^2+1", retro: "El 1 también se multiplica: −4x · 1 = −4x." }, { resp: "-4x^3+8x^2+4x", retro: "−4x · 1 = −4x: menos por más da menos." }] },
];

const CSS = `
.h01-desp { display: grid; gap: 8px; padding: 12px 10px; border-radius: 14px; background: #1B1E24; border: 1px solid #3A3F49; text-align: center; }
.h01-fila { display: flex; flex-wrap: wrap; gap: 5px; justify-content: center; align-items: center; font: 700 16px/1 "Geist Mono", monospace; }
.h01-f { display: grid; place-items: center; min-width: 30px; height: 30px; padding: 0 5px; border-radius: 8px; border: 1.5px solid; color: #F4F5F7; }
.h01-grande { padding: 14px 10px; border-radius: 14px; background: #F6F1E7; color: #121418; font-size: 24px; text-align: center; box-shadow: 0 10px 24px rgba(0,0,0,.35); }
.h01-grande .katex { color: #121418; }
`;

function Despliegue({ it }) {
  const total = it.xs[0] + it.xs[1];
  return (
    <div className="h01-desp of-cae" data-escena aria-label={`Desplegado: ${it.coef.join(" por ")} y ${total} factores x`}>
      <p className="of-rotulo">Desplegado en factores</p>
      <div className="h01-fila">
        {it.coef.map((c, k) => <span key={k} className="h01-f" style={{ borderColor: COL_GRADO(0), background: "rgba(242,193,78,.14)" }}>{c}</span>)}
        <span style={{ color: "#B6BBC5" }}>→ coeficientes se multiplican</span>
      </div>
      <div className="h01-fila">
        {it.xs.map((n, g) => (
          <span key={g} style={{ display: "inline-flex", gap: 3, padding: 3, borderRadius: 9, border: "1.5px dashed #F592CF" }}>
            {Array.from({ length: n }, (_, k) => <span key={k} className="h01-f of-cae" style={{ borderColor: COL_GRADO(1), background: "rgba(79,201,224,.14)", animationDelay: `${(g * 3 + k) * 80}ms` }}>x</span>)}
          </span>
        ))}
        <span style={{ color: "#B6BBC5" }}>→ {total} factores x</span>
      </div>
    </div>
  );
}

export default function H01Reparte({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const id = pieza?.id ?? "pc-po-h01-reparte";
  const [vistas, setVistas] = useState(() => new Set());

  if (!empezado) {
    return (
      <Portada id={id} css={CSS_EA + CSS_EV + CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="tarima-armando" alto={92} style={{ flex: "none", marginBottom: 22 }} />
            <Teo tamano={170} style={{ flex: "none", margin: "0 -8px" }} />
            <Ilustrado id="regla-madera" alto={70} style={{ flex: "none", marginBottom: 24 }} />
          </div>
        }
        papel="analista de presupuestos de la oficina de cooperación"
        contexto="Teo arma la tarima del evento. Cada medida es una fórmula en x (metros, cifras inventadas) y hay que multiplicarlas."
        reto="Multiplica: el monomio va a cada término." />
    );
  }

  const it = ITEMS[ronda.paso];
  const total = it.tipo === "reparte" ? it.cols.length : 0;
  const todas = it.tipo !== "reparte" || !it.guia || vistas.size === total;
  const visibles = it.tipo === "reparte" ? (ronda.resuelto ? null : it.guia ? vistas : new Set()) : null;
  function tocar(i, j) { setVistas((v) => new Set(v).add(`${i}-${j}`)); }
  function seguir() { setVistas(new Set()); ronda.seguir(); }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS_EA}{CSS_EV}{CSS}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="of-escena" data-escena style={{ display: "flex", alignItems: "flex-end", gap: 4, padding: "8px 10px 0" }}>
        <Teo tamano={104} animo={ronda.resuelto ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div style={{ paddingBottom: 12 }}>
          <p className="of-rotulo">{it.titulo}</p>
          <p className="of-texto" style={{ fontSize: 15, marginTop: 4 }}>{it.tipo === "mono" ? "Coeficientes por coeficientes; exponentes de x se suman." : it.texto}</p>
        </div>
      </div>
      {it.tipo === "mono" ? (
        <>
          <div className="h01-grande" key={it.id}><Formula tex={it.tex} /></div>
          {ronda.resuelto && <Despliegue it={it} />}
        </>
      ) : (
        <>
          <div className="h01-grande" key={it.id} style={{ fontSize: 22 }}><Formula tex={`${texP(it.fila)}\\,(${texP(it.cols)})`} /></div>
          <TablaProductos key={"t" + it.id} filas={it.fila} cols={it.cols} visibles={visibles} onTocar={it.guia ? tocar : null} reparte
            etiqueta={`El monomio ${texP(it.fila)} reparte a cada término`} />
          {it.guia && !todas && <p className="of-caso">Toca las {total} casillas: el monomio llega a cada término. ({vistas.size} de {total})</p>}
        </>
      )}
      {todas && (
        <>
          <h2 className="of-consigna">{it.tipo === "mono" ? "Escribe el producto." : "Escribe el producto, ya sin paréntesis."}</h2>
          <PreguntaExpresion key={"q" + it.id} pedida={it.pedida} mostrar={it.pedida}
            tipicos={it.tipicos} retroBien={it.retro} teclas={["x", "²", "^", "+", "−", "⌫"]} etiqueta="Producto"
            onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
        </>
      )}
      <BotonSeguir ronda={{ ...ronda, seguir }} />
    </div>
  );
}
