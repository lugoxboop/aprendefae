/*
 * c1-reg-h04 · AFUERA Y ADENTRO (Gen) — G6 regla de la cadena. Medio, 25 FP.
 *
 * Ingenio: las métricas compuestas de la campaña son DOS MÁQUINAS EN CADENA (las de T4, X7): lo
 * que sale de la de ADENTRO entra a la de AFUERA. El analista escribe la derivada con un paso
 * dado (afuera ya derivado). Al acertar, la bola recorre las dos máquinas con un número y DOS
 * VELOCÍMETROS marcan cuánto gira cada una en ese punto: adentro g′(x) y afuera f′(g(x)). El
 * total es su PRODUCTO, como los engranajes del video de Jane (3 vueltas por 2 = 6): las razones
 * de cambio en cadena se multiplican. Así se ve por qué falta el «· g′» si se olvida.
 * Ejemplo que se retira (M4): c1 y c2 traen afuera ya derivado («3(2x + 5)² · ?»); c3 solo dice
 * qué es afuera y qué adentro; c4 nada.
 * Errores del plan: E-G3, olvidar g′ (c1: 3(2x + 5)²; c2: e^(4x); c3: 1/(2√(x² + 9)); c4:
 * 5(x² − 3x)⁴); derivar adentro y afuera a la vez (c3: 1/(2√(2x)); c4: 5(2x − 3)⁴); E-G4 en
 * c2 (4x·e^(4x − 1)).
 * Progresión: potencia de una recta → exponencial → raíz de un polinomio → potencia de un
 * polinomio con resultado negativo.
 * Respaldo: desvanecimiento de ejemplos resueltos (Renkl y Atkinson, 2003); metáfora concreta y
 * fiel que ya conocen (máquinas de T4) y doble codificación con los dos velocímetros (Mayer);
 * respuesta abierta con revisor por equivalencia (M1).
 * Fidelidad (Stewart §3.4): (f∘g)′(x) = f′(g(x))·g′(x); dy/dx = dy/du · du/dx.
 * Fórmulas distintas de las de G6 ((3x + 1)⁴ y los engranajes 3 y 2).
 */
import { useEffect, useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { Cadena, CSS_TR } from "../../transformaciones/piezas/comun-hacer.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RD, Escena, Gato, PAPEL, Portada, PreguntaFuncion, Progreso, Teo, Velocimetro, n, teclas, texMate, useRonda } from "./comun-hacer.jsx";

const E = Math.exp;
const TECLAS = teclas(["x", "^", "+", "−", "·", "/", "(", ")", "√", "eˣ"]);
const t = (v) => n(v).replace(",", "{,}");

export const ITEMS = [
  { id: "c1", ilustrado: "pendon", dato: "Gasto en pendones: (2x + 5)³. Adentro, 2x + 5; afuera, «al cubo».", ftex: "h(x) = (2x + 5)^{3}",
    adentro: "2x + 5", afuera: "u^{3}", gx: (x) => 2 * x + 5, dg: () => 2, df: (u) => 3 * u * u, x0: 0,
    paso: "3(2x + 5)^{2}\\cdot\\;?", ayuda: "afuera",
    g: (x) => 6 * (2 * x + 5) ** 2, mostrar: "6(2x + 5)^2",
    tipicos: [{ g: (x) => 3 * (2 * x + 5) ** 2, retro: "Falta multiplicar por la derivada de adentro: (2x + 5)′ = 2." }, { g: (x) => 6 * (2 * x + 5) ** 3, retro: "Afuera, el exponente baja y queda 2: (2x + 5)²." }],
    bien: "3(2x + 5)²·2 = 6(2x + 5)². Adentro gira 2, afuera 75: total 150." },
  { id: "c2", ilustrado: "celular", dato: "Las vistas de un video: e^(4x). Adentro, 4x; afuera, e elevado a eso.", ftex: "h(x) = e^{4x}",
    adentro: "4x", afuera: "e^{u}", gx: (x) => 4 * x, dg: () => 4, df: (u) => E(u), x0: 0,
    paso: "e^{4x}\\cdot\\;?", ayuda: "afuera",
    g: (x) => 4 * E(4 * x), mostrar: "4e^(4x)",
    tipicos: [{ g: (x) => E(4 * x), retro: "eᵘ deriva en eᵘ, sí; falta por la de adentro: (4x)′ = 4." }, { g: (x) => 4 * x * E(4 * x - 1), retro: "eᵘ no es potencia: no se baja el exponente. (eᵘ)′ = eᵘ." }],
    bien: "e^(4x)·4. Adentro gira 4, afuera 1: total 4." },
  { id: "c3", ilustrado: "antena", dato: "La señal de la antena: √(x² + 9). Afuera √; adentro, x² + 9.", ftex: "h(x) = \\sqrt{x^{2} + 9}",
    adentro: "x^{2} + 9", afuera: "\\sqrt{u}", gx: (x) => x * x + 9, dg: (x) => 2 * x, df: (u) => 1 / (2 * Math.sqrt(u)), x0: 4,
    paso: null, ayuda: "nombres",
    g: (x) => x / Math.sqrt(x * x + 9), mostrar: "2x/(2√(x^2 + 9))",
    tipicos: [{ g: (x) => 1 / (2 * Math.sqrt(x * x + 9)), retro: "Afuera está bien; falta por la de adentro: (x² + 9)′ = 2x." }, { g: (x) => 1 / (2 * Math.sqrt(2 * x)), retro: "Derivaste adentro y afuera a la vez. Adentro se deja igual, luego ·2x." }],
    bien: "2x/(2√(x² + 9)) = x/√(x² + 9). Adentro 8, afuera 0,1: total 0,8." },
  { id: "c4", ilustrado: "bloc-cuadriculado", dato: "Una de práctica, sin pistas:", ftex: "h(x) = (x^{2} - 3x)^{5}",
    adentro: "x^{2} - 3x", afuera: "u^{5}", gx: (x) => x * x - 3 * x, dg: (x) => 2 * x - 3, df: (u) => 5 * u ** 4, x0: 1,
    paso: null, ayuda: "nada",
    g: (x) => 5 * (x * x - 3 * x) ** 4 * (2 * x - 3), mostrar: "5(x^2 − 3x)^4(2x − 3)",
    tipicos: [{ g: (x) => 5 * (x * x - 3 * x) ** 4, retro: "Falta por la de adentro: (x² − 3x)′ = 2x − 3." }, { g: (x) => 5 * (2 * x - 3) ** 4, retro: "Derivaste adentro y afuera a la vez. Adentro se deja igual, luego ·(2x − 3)." }],
    bien: "5(x² − 3x)⁴(2x − 3). Adentro −1, afuera 80: total −80, baja." },
];

export default function H04AfueraAdentro({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-reg-h04-afuera-adentro";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const [fase, setFase] = useState("quieta");
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_TR + CSS_RD + CSS_H04;

  useEffect(() => { setFase("quieta"); }, [ronda.paso]);
  useEffect(() => {
    if (!listo) return undefined;
    const ts = [setTimeout(() => setFase("g"), 150), setTimeout(() => setFase("f"), 900), setTimeout(() => setFase("fin"), 1650)];
    return () => ts.forEach(clearTimeout);
  }, [listo]);

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "sumadora", alto: 86 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "moneda-engranaje", alto: 80 }} alto={216} />}
        papel={PAPEL}
        contexto="Algunas métricas son dos máquinas en cadena: lo que sale de la de adentro entra a la de afuera. Teo necesita su derivada. Fórmulas de ejemplo."
        reto="Deriva afuera, y multiplica por la derivada de adentro." />
    );
  }

  const u = it.gx(it.x0); const ga = it.dg(it.x0); const fa = it.df(u); const tot = ga * fa;
  const rango = (v) => { const r = Math.max(5, Math.ceil(Math.abs(v) / 5) * 5); return [-r, r]; };
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="eo-dato of-cae" key={it.id}>
        <Teo tamano={60} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Métrica {ronda.paso + 1} de {ITEMS.length}</p>
          <p className="eo-frase">{it.dato}</p>
        </div>
      </div>
      <div className="rd-modelo"><Formula tex={it.ftex} /></div>
      <div className="h04-maquinas" aria-label="Las dos máquinas en cadena">
        <Cadena g={it.ayuda === "nada" && !listo ? "?" : it.adentro} f={it.ayuda === "nada" && !listo ? "?" : it.afuera} ng="adentro" nf="afuera"
          entrada={listo ? it.x0 : "x"} medio={listo ? u : null} salida={listo ? n(hval(it)) : null} fase={listo ? fase : "quieta"} />
      </div>
      {!listo && it.paso && (
        <div className="h04-paso"><p className="of-rotulo h04-rot">Paso dado: afuera ya derivado</p><Formula tex={`h'(x) = ${it.paso}`} /></div>
      )}
      {listo && (
        <div className="h04-velos of-cae" data-gato>
          <p className="of-rotulo h04-rot2">En x = {it.x0}, cuánto gira cada máquina</p>
          <div className="h04-par">
            <Velocimetro valor={ga} min={rango(ga)[0]} max={rango(ga)[1]} unidad="adentro" rotulo={`adentro: g′(${it.x0})`} tamano={124} />
            <span className="h04-por" aria-hidden="true">×</span>
            <Velocimetro valor={fa} min={rango(fa)[0]} max={rango(fa)[1]} unidad="afuera" rotulo={`afuera: f′(${n(u)})`} tamano={124} />
          </div>
          <div className="h04-total"><Gato tamano={52} animo="feliz" /><Formula tex={`h'(${it.x0}) = ${t(ga)}\\cdot ${t(fa)} = ${t(tot)}`} /></div>
        </div>
      )}
      {!listo && <h2 className="of-consigna">Escribe h′(x).</h2>}
      <PreguntaFuncion key={it.id + "q"} g={it.g} mostrar={it.mostrar} tipicos={it.tipicos} retroBien={it.bien}
        prefijo="h′(x) =" etiqueta="La derivada h′(x)" placeholder="usa el teclado" teclas={TECLAS} aTex={texMate}
        retroOtro="Esa no es. Deriva afuera dejando adentro igual, y multiplica por la derivada de adentro."
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

/* El valor de la métrica en x0 (lo que sale de la máquina de afuera). */
function hval(it) {
  const u = it.gx(it.x0);
  if (it.afuera === "u^{3}") return u ** 3;
  if (it.afuera === "u^{5}") return u ** 5;
  if (it.afuera === "e^{u}") return E(u);
  return Math.sqrt(u);
}

const CSS_H04 = `
.h04-maquinas { display: grid; gap: 4px; padding: 10px 8px; border-radius: 16px; background: radial-gradient(120% 100% at 50% 0%, #26304a, #161b26); border: 2px solid #3a4560; overflow-x: auto; }
.h04-nombres { display: flex; justify-content: space-around; font: 800 13px/1 Geist, sans-serif; color: #C9CDD4; text-transform: uppercase; letter-spacing: .06em; }
.h04-paso { display: grid; justify-items: center; gap: 4px; padding: 8px 12px; border-radius: 14px; background: #FBF7EE; color: #1c2a5c; box-shadow: 0 8px 18px rgba(0,0,0,.4); font-size: 20px; }
.h04-rot { color: #565C66 !important; margin: 0 !important; }
.h04-velos { display: grid; gap: 8px; justify-items: center; padding: 10px 8px; border-radius: 16px; border: 2px dashed #4FC2B2; background: #141925; }
.h04-rot2 { margin: 0 !important; text-align: center; }
.h04-par { display: flex; align-items: center; justify-content: center; gap: 4px; flex-wrap: nowrap; }
.h04-por { font: 800 26px/1 Geist, sans-serif; color: #F2C14E; }
.h04-total { display: flex; align-items: center; gap: 8px; font-size: 20px; color: #F4F5F7; }
@media (max-width: 340px) { .h04-par .dv-velo { padding: 4px; } .h04-par svg { width: 112px; height: 67px; } }
`;
