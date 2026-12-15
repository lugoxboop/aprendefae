import { useEffect, useRef, useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Autoexplicacion, Banda, EntradaMate, Enunciado, Ficha, M, Q, Stepper } from "../comun/piezas.jsx";
import { AlaVista } from "../numeros-reales/N4Jerarquia.jsx";
import { AlaVistaTras } from "../polinomios/P2MonomioPolinomio.jsx";
import { PrediccionVista } from "../expresiones-racionales/R3Multiplicar.jsx";
import { Panda } from "../../../temas/precalculo/ecuaciones/piezas/comun/balanza.jsx";
import { LIN_P, CTE_P } from "../../../temas/precalculo/ecuaciones/piezas/comun/lineal.js";
import { BalanzaLados } from "./Q1Resolver.jsx";
import { CTE, FinTras, LIN, TECLAS_MENOS, suave, verAhora } from "./Q2Lineales.jsx";
import "../numeros-reales/numeros-reales.css";
import "./ecuaciones.css";

/*
 * Q4 · Sin solución e infinitas soluciones   concepto: precalculo/casos-especiales-ecuacion   id: pc-ec-a04-casos-especiales
 * Plan: temas/precalculo/ecuaciones/plan.md (Q4). Subtema: lineales (sesión 24).
 * Bases: ecuaciones lineales (Q2).
 * Idea: al juntar las x en un lado pueden IRSE TODAS. Lo que queda es una igualdad entre números, que
 *   no habla de x: si es falsa (3 = 5) ningún x la arregla → la ecuación NO TIENE SOLUCIÓN; si es
 *   verdadera (−6 = −6) todo x la cumple → INFINITAS SOLUCIONES. Si queda x, hay una sola.
 * Lo que confunde (plan): creer que 3 = 5 es «un error de cuentas»; creer que −6 = −6 (o 0 = 0) da x = 0.
 * Formato (plan): PREDICE Y REVELA con la balanza (la misma de Q1 y de los Hacer de Gen):
 *   P1 problema antes: «¿con qué x se nivela x + 3 = x + 5?»; se tantea x y la balanza nunca se nivela
 *      (la derecha siempre pesa 2 más); al quitar x de los dos platos queda 3 = 5.
 *   P2 predice y revela (ec4-q1): Teo llega a −6 = −6 en 3(x − 2) = 3x − 6 y escribe «x = 0»; se
 *      tantea x y la balanza queda nivelada con CUALQUIER x.
 *   P3 las tres salidas: se juntan las x en tres ecuaciones; lo que queda dice si hay una, ninguna o
 *      infinitas (mismos iconos 1 · 0 · ∞ del Hacer h03 de Gen). Transferencia abierta (ec4-q2):
 *      ¿qué número hace que 6x − 4 = ▢ + 6x la cumpla todo x? (−4: el mismo lado escrito al revés).
 *   P4 Sofía dice «me equivoqué en las cuentas» al llegar a 9 = 2 (ec4-q3) + ficha.
 * Colores (plan §6): x cian, constante ámbar, la operación a los dos lados rosa (con su signo escrito).
 * Mascotas (plan §6, fieles): el panda de la balanza (P1, P2) y el gato que comprueba (P2). Teo y
 *   Sofía son los pasantes de la oficina.
 * Números distintos de los Hacer de Gen (h03: x + 1 = x + 2, 2(x + 3) = 2x + 6, 3x + 1 = x + 7,
 *   4x − 8 = 4(x − 2), 5 − 2x = −2x + 1, 3(x − 1) = 2x − 3).
 * Fidelidad (regla 10): la balanza solo muestra valores enteros de x en un tramo; por eso P1 y P2 cierran
 *   con el argumento algebraico (queda una igualdad sin x), no con «probé muchos».
 * Respaldo: problema antes de la explicación (Kapur, 2008); refutación con predice y revela (Tippett,
 *   2010); comparar casos contrastados lado a lado (Rittle-Johnson y Star, 2007); simulador con
 *   retroalimentación inmediata (de Jong y van Joolingen, 1998).
 * Fuente: Stewart, Redlin y Watson, Precálculo 6.ª ed., §1.5 (ecuaciones lineales; una ecuación puede
 *   no tener solución o tener infinitas); sílabo FIGO201I, sesión 24. Cifras inventadas.
 */

/* Sobre los platos, x y constantes en tono oscuro (lineal.js, igual que la balanza de Gen). */
/* Pinta cada término: «3(x - 2)» → 3 ámbar, x cian, 2 ámbar (el signo queda fuera del color). */
const pinta = (t, oscuro = false) => t.replace(/\d*x|\d+/g, (m) => `\\color{${m.endsWith("x") ? (oscuro ? LIN_P : LIN) : (oscuro ? CTE_P : CTE)}}{${m}}`);
const plato = (t) => pinta(t, true);
const sinMenos = (v) => String(v).replace(/-/g, "−");
const inclinacion = (iz, de) => (iz === de ? 0 : Math.max(-1, Math.min(1, (iz - de) / 4)));

/* ── P1 · ¿Con qué x se nivela? (problema antes) ─────────────────────── */
function P1Nunca({ listo }) {
  const [x, setX] = useState(0);
  const [probados, setProbados] = useState([0]);
  const [quitada, setQuitada] = useState(false);
  const cierre = useRef(null);
  const iz = x + 3, de = x + 5;
  const mover = (v) => { setX(v); setProbados((p) => (p.includes(v) ? p : [...p, v])); };
  const puede = probados.length >= 4;
  const quitar = useRef(null);
  useEffect(() => { if (puede) { const t = verAhora(quitar.current, "nearest", 120); return () => clearTimeout(t); } return undefined; }, [puede]);
  useEffect(() => { if (quitada) { const t = verAhora(cierre.current, "nearest", suave() ? 900 : 30); return () => clearTimeout(t); } return undefined; }, [quitada]);
  return (
    <>
      <div className="pc-fila-mascota">
        <Panda tamano={80} />
        <p className="pc-globo">Ahora en mi balanza: <span className="ec-sin-corte"><M t={pinta("x + 3 = x + 5")} /></span>. ¿Con qué x se nivela?</p>
      </div>
      <div className="pc-pizarra ec-sim">
        <span className="pc-rotulo">{quitada ? "Sin la x en los platos" : "Prueba valores de x"}</span>
        <BalanzaLados izq={quitada ? plato("3") : plato("x + 3")} der={quitada ? plato("5") : plato("x + 5")} inclina={inclinacion(iz, de)} nivel={false}
          caida={quitada ? { tex: "-\\,x", lados: ["i", "d"], clave: "mx" } : null}
          etiqueta={quitada ? "Se quitó x de los dos platos: queda 3 contra 5 y la balanza sigue inclinada a la derecha." : `Con x = ${sinMenos(x)}: la izquierda vale ${sinMenos(iz)} y la derecha ${sinMenos(de)}. Inclinada.`} />
        {!quitada && (
          <>
            <div className="ec-cuenta" aria-live="polite">
              <p><span className="ec-lado">Izquierda</span><span className="ec-sin-corte"><M t={pinta(`${x < 0 ? `(${x})` : x} + 3 = ${iz}`)} /></span></p>
              <p><span className="ec-lado">Derecha</span><span className="ec-sin-corte"><M t={pinta(`${x < 0 ? `(${x})` : x} + 5 = ${de}`)} /></span></p>
            </div>
            <Stepper etiqueta="Valor de x" nombre="x" valor={x} min={-4} max={8} onCambio={mover} formato={sinMenos} />
            <p className="ec-probados">Probados: {probados.slice().sort((a, b) => a - b).map(sinMenos).join(", ")}</p>
          </>
        )}
        {puede && !quitada && <Banda tipo="casi">Con ningún valor se nivela: la derecha siempre pesa 2 más. Quita x de los dos platos y mira qué queda.</Banda>}
        {puede && !quitada && <button ref={quitar} style={{ scrollMarginBottom: 96 }} type="button" className="pc-boton pc-boton-2 ec-boton-op" onClick={() => setQuitada(true)}>Quitar x de los dos platos</button>}
      </div>
      <div ref={cierre} style={{ scrollMarginBottom: 96 }}>
        {quitada && (
          <div className="pc-pizarra ec-lista">
            <span className="pc-rotulo">Los pasos, a los dos lados</span>
            <ol>
              <li><span className="ec-sin-corte"><M t={pinta("x + 3 = x + 5")} /></span></li>
              <li><span className="ec-sin-corte"><M t={pinta("3 = 5")} /></span><span className="ec-op-chica"><M t="-\,x" /> a los dos</span><span className="ec-falso">falso</span></li>
            </ol>
          </div>
        )}
      </div>
      {quitada && (
        <AlaVistaTras ms={1400}>
          <p className="pc-porque"><M t={pinta("3 = 5")} /> no tiene x: es <strong>falso</strong> con cualquier x. No es un error de cuentas; los pasos están bien. La ecuación <strong>no tiene solución</strong>: ningún número la vuelve verdadera.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P2 · −6 = −6 no dice «x = 0» (predice y revela) ───────────────────── */
function P2Siempre({ listo }) {
  const q = Q("ec4-q1");
  const [op, setOp] = useState(null);
  const [x, setX] = useState(0);
  const [probados, setProbados] = useState([0]);
  const piz = useRef(null);
  const res = useRef(null);
  const iz = 3 * (x - 2), de = 3 * x - 6;
  const mover = (v) => { setX(v); setProbados((p) => (p.includes(v) ? p : [...p, v])); };
  const listos = probados.length >= 3;
  useEffect(() => { if (op) { const t = verAhora(piz.current, "start", suave() ? 1500 : 30); return () => clearTimeout(t); } return undefined; }, [op]);
  useEffect(() => { if (listos) { const t = verAhora(res.current, "nearest", 200); return () => clearTimeout(t); } return undefined; }, [listos]);
  const par = (v) => (v < 0 ? `(${v})` : v);
  return (
    <>
      <Enunciado q={q} datos={false} />
      <PrediccionVista q={q} onElegir={(o) => setOp((e) => e || o)} />
      {op && (
        <div className="pc-pizarra ec-sim" ref={piz} style={{ scrollMarginTop: 12, scrollMarginBottom: 96 }}>
          <span className="pc-rotulo">Pruébalo en la balanza</span>
          <BalanzaLados izq={plato("3(x - 2)")} der={plato("3x - 6")} inclina={inclinacion(iz, de)} nivel
            etiqueta={`Con x = ${sinMenos(x)}: los dos platos valen ${sinMenos(iz)}. Nivelada.`} />
          <div className="ec-cuenta ec-cuenta-larga" aria-live="polite">
            <p><span className="ec-lado">Izquierda</span><span className="ec-sin-corte"><M t={pinta(`3(${x} - 2) = ${iz}`)} /></span></p>
            <p><span className="ec-lado">Derecha</span><span className="ec-sin-corte"><M t={pinta(`3 \\cdot ${par(x)} - 6 = ${de}`)} /></span></p>
          </div>
          <Stepper etiqueta="Valor de x" nombre="x" valor={x} min={-3} max={8} onCambio={mover} formato={sinMenos} />
          <p className="ec-probados">Probados: {probados.slice().sort((a, b) => a - b).map(sinMenos).join(", ")}{!listos && " · prueba al menos tres"}</p>
        </div>
      )}
      <div ref={res} style={{ scrollMarginBottom: 96 }}>
        {listos && (
          <div className="pc-pizarra ec-lista">
            <div className="pc-fila-mascota ec-gato">
              <Mascota especie="gato" puestos={["gafas"]} tamano={56} animo="tranquila" titulo="El gato, que comprueba con números" />
              <p className="ec-nota">Con {probados.length} valores distintos, nivelada siempre. Y al repartir el 3:</p>
            </div>
            <ol>
              <li><span className="ec-sin-corte"><M t={pinta("3(x - 2) = 3x - 6")} /></span></li>
              <li><span className="ec-sin-corte"><M t={pinta("3x - 6 = 3x - 6")} /></span><span className="ec-op-neutra">repartir</span></li>
              <li><span className="ec-sin-corte"><M t={pinta("-6 = -6")} /></span><span className="ec-op-chica"><M t="-\,3x" /> a los dos</span><span className="ec-cierto">verdadero</span></li>
            </ol>
          </div>
        )}
      </div>
      {listos && (
        <AlaVistaTras ms={1400}>
          <p className="pc-porque"><M t={pinta("-6 = -6")} /> no tiene x: es <strong>verdadero</strong> con cualquier x, no solo con 0. Los dos lados son la misma expresión. La ecuación tiene <strong>infinitas soluciones</strong>: todo número real la cumple.</p>
          <FinTras ms={1200} listo={listo} />
        </AlaVistaTras>
      )}
    </>
  );
}

/* ── P3 · Las tres salidas: lo que queda dice cuántas ─────────────────── */
const CASOS = [
  { k: "una", icono: "1", eq: "4x + 1 = 2x + 9", pasos: [["2x + 1 = 9", "-\\,2x"]], queda: "Queda x: se despeja.", veredicto: "Una solución: x = 4" },
  { k: "ninguna", icono: "0", eq: "2x + 7 = 2(x + 1)", pasos: [["2x + 7 = 2x + 2", null], ["7 = 2", "-\\,2x"]], queda: "Sin x, y falso.", veredicto: "Ninguna solución" },
  { k: "infinitas", icono: "∞", eq: "5(x + 1) = 5x + 5", pasos: [["5x + 5 = 5x + 5", null], ["5 = 5", "-\\,5x"]], queda: "Sin x, y verdadero.", veredicto: "Infinitas soluciones" },
];
const P3_RES = {
  respuesta: "-4", pideFactorizada: false,
  alAcertar: "Eso: −4 + 6x es 6x − 4 escrito al revés. Al quitar 6x queda −4 = −4, verdadero con cualquier x.",
  errores: [
    { expresion: "4", codigo: "E-Q2b", mensaje: "Con 4, al quitar 6x queda −4 = 4: falso, ninguna solución. Ojo con el signo: los dos lados deben ser la misma expresión." },
    { expresion: "0", codigo: "E-Q4b", mensaje: "Con 0, al quitar 6x queda −4 = 0: falso, ninguna solución. Se busca que al quitar 6x quede algo verdadero." },
  ],
  mensajes: { error: "Con ese número, al quitar 6x queda −4 igual a otro número: falso, ninguna solución. Busca que los dos lados sean la misma expresión." },
};
function P3Tres({ listo }) {
  const [abiertos, setAbiertos] = useState(0);
  const [bien, setBien] = useState(false);
  const ent = useRef(null);
  const tarjetas = useRef([]);
  useEffect(() => {
    if (!abiertos) return undefined;
    const el = abiertos < CASOS.length ? tarjetas.current[abiertos] : ent.current;
    const t = verAhora(el, "nearest", suave() ? 1300 : 30);
    return () => clearTimeout(t);
  }, [abiertos]);
  return (
    <>
      <p className="pc-contexto">Junta las x en un lado. Lo que queda dice <strong>cuántas soluciones</strong> hay.</p>
      {CASOS.map((c, i) => (
        <div key={c.k} ref={(el) => { tarjetas.current[i] = el; }} className="pc-pizarra ec-lista ec-caso" data-caso={c.k} style={{ scrollMarginBottom: 96 }} hidden={i > abiertos}>
          <ol>
            <li><span className="ec-sin-corte"><M t={pinta(c.eq)} /></span></li>
            {i < abiertos && c.pasos.map(([t, op]) => (
              <li key={t} className="ec-entra"><span className="ec-sin-corte"><M t={pinta(t)} /></span>{op ? <span className="ec-op-chica"><M t={op} /> a los dos</span> : <span className="ec-op-neutra">repartir</span>}</li>
            ))}
          </ol>
          {i < abiertos && (
            <p className="ec-veredicto ec-entra" data-caso={c.k}><i aria-hidden="true">{c.icono}</i><span>{c.queda} <strong>{c.veredicto}</strong></span></p>
          )}
          {i === abiertos && <button type="button" className="pc-boton pc-boton-2 ec-boton-op" onClick={() => setAbiertos(i + 1)}>Juntar las x</button>}
        </div>
      ))}
      <div ref={ent} style={{ scrollMarginBottom: 96 }}>
        {abiertos === CASOS.length && (
          <AlaVistaTras ms={1500}>
            <div className="pc-pizarra ec-sim">
              <span className="pc-rotulo">La tarea</span>
              <p className="ec-centro ec-grande"><span className="ec-sin-corte"><M t={`${pinta("6x - 4 =")}\\;\\boxed{\\phantom{00}} + ${pinta("6x")}`} /></span></p>
            </div>
            <EntradaMate q={Q("ec4-q2")} etiqueta="Tu respuesta" teclas={TECLAS_MENOS} placeholder="Un número" ejercicio={P3_RES} onBien={() => { setBien(true); listo(); }} />
          </AlaVistaTras>
        )}
      </div>
      {bien && (
        <AlaVista>
          <p className="pc-porque">Una ecuación con <strong>infinitas soluciones</strong> tiene los dos lados iguales, escritos tal vez de otra forma. Una <strong>sin solución</strong> tiene las mismas x a los dos lados, pero distinto número suelto.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P4 · «Me equivoqué en las cuentas» + ficha ─────────────────────── */
function P4Concluir({ listo }) {
  const [bien, setBien] = useState(false);
  return (
    <>
      <div className="pc-pizarra ec-lista">
        <span className="pc-rotulo">La hoja de Sofía</span>
        <ol>
          <li><span className="ec-sin-corte"><M t={pinta("4x + 9 = 4x + 2")} /></span></li>
          <li><span className="ec-sin-corte"><M t={pinta("9 = 2")} /></span><span className="ec-op-chica"><M t="-\,4x" /> a los dos</span></li>
        </ol>
      </div>
      <Autoexplicacion q={Q("ec4-q3")} onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Ecuaciones sin solución y con infinitas soluciones" boton="Ver la ficha: una, ninguna o infinitas"
            definicion={<>Al juntar las x en un lado de una ecuación lineal pasa una de tres cosas:
              <span className="ec-tres">
                <span><M t="ax = b" /> con <M t="a \neq 0" />: <strong>una solución</strong>.</span>
                <span><M t="0 = b" /> con <M t="b \neq 0" /> (falso): <strong>ninguna</strong>.</span>
                <span><M t="0 = 0" /> (verdadero): <strong>infinitas</strong>.</span>
              </span>
              Una igualdad sin x no se «arregla»: si es falsa, <strong>no hay solución</strong>; si es verdadera, <strong>todo número real</strong> es solución.</>}
            ejemplos={[
              { tex: "x + 3 = x + 5", nota: "Queda 3 = 5, falso: no tiene solución." },
              { tex: "3(x - 2) = 3x - 6", nota: "Queda −6 = −6, verdadero: infinitas soluciones." },
              { tex: "4x + 1 = 2x + 9", nota: "Queda 2x = 8: una sola, x = 4." },
            ]}
            contraejemplos={[
              { tex: "-6 = -6 \\to x = 0", nota: "Mal: −6 = −6 no habla de x. Toda x sirve, no solo 0." },
              { tex: "9 = 2 \\to \\text{repetir}", nota: "Mal: si los pasos están bien, 9 = 2 dice que no hay solución." },
              { tex: "3x = 0 \\to \\text{ninguna}", nota: "Mal: queda x, así que hay una solución: x = 0." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const Q4 = {
  id: "pc-ec-a04-casos-especiales",
  etiqueta: "precalculo/casos-especiales-ecuacion",
  titulo: "Sin solución e infinitas soluciones",
  pantallas: [
    { C: P1Nunca, titulo: "¿Con qué x se nivela?" },
    { C: P2Siempre, titulo: "Teo llegó a −6 = −6" },
    { C: P3Tres, titulo: "Una, ninguna o infinitas" },
    { C: P4Concluir, titulo: "¿Error de cuentas?" },
  ],
};

export default function Q4CasosEspeciales(props) {
  return <Aprender rotulo="Ecuaciones · Q4" titulo={Q4.titulo} etiqueta={Q4.etiqueta} pantallas={Q4.pantallas} {...props} />;
}
