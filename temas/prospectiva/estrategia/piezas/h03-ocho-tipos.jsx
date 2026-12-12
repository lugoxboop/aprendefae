/*
 * pro-est-h03 · LOS OCHO TIPOS (Gen) — ES4: los ocho tipos de estrategia entre deliberada y
 * emergente (Mintzberg y Waters, 1985, citados en el plan de T2). Difícil, 50 FP
 * (plan §4).
 *
 * Ingenio: la gerente prepara la charla de aniversario de Altomira y quiere contar cómo ha decidido
 * la cooperativa en ocho momentos de su historia. El analista une cada momento con su tipo: toca la
 * tarjeta y luego la ficha del banco, que vuela a su ranura. Dos tandas de cuatro: primero los
 * cuatro tipos más deliberados (planeada, empresarial, ideológica, sombrilla) y luego los cuatro más
 * emergentes (de proceso, desarticulada, de consenso, impuesta). Al cerrar cada tanda, los tipos
 * caen sobre la REGLA del espectro, de lo deliberado a lo emergente (gancho visual: el espectro que
 * se llena; el plan pide espectro, no lista).
 * Progresión: tanda 1 (líderes con intención clara, más fácil) → tanda 2 (la intención se diluye o
 * viene de afuera, más difícil).
 * Respaldo: emparejar descripción y concepto con retroalimentación elaborada (Shute, 2008);
 * comparar casos cercanos para fijar la diferencia (Gentner, Loewenstein y Thompson, 2003).
 * Fidelidad (Mintzberg y Waters, 1985, en palabras propias): planeada = intenciones precisas de un
 * liderazgo central con controles formales; empresarial = visión personal de un líder, adaptable;
 * ideológica = visión colectiva que todos comparten; sombrilla = el liderazgo fija límites y otros
 * deciden dentro; de proceso = el liderazgo controla el proceso (quién y cómo) y otros el contenido;
 * desarticulada = una parte actúa por su cuenta; de consenso = convergencia mutua sin intención
 * central; impuesta = el entorno la dicta. Posiciones en el espectro, en ese orden.
 * Palabras: contexto 27, reto 9; retros ≤ 15 (rasgo ≤ 8 + pista ≤ 6).
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_PF, CSS_PH, CSS_PH3, Escena, Espectro, Gerente, Img, PAPEL_PF, Portada, Progreso, Unir } from "../../comun/hacer.jsx";

export const TIPOS = {
  planeada: { nombre: "Planeada", rasgo: "metas precisas con control formal", pos: 0 },
  empresarial: { nombre: "Empresarial", rasgo: "la visión personal de un líder", pos: 1 / 7 },
  ideologica: { nombre: "Ideológica", rasgo: "una visión que todos comparten", pos: 2 / 7 },
  sombrilla: { nombre: "Sombrilla", rasgo: "límites del líder y libertad adentro", pos: 3 / 7 },
  proceso: { nombre: "De proceso", rasgo: "el líder fija quién decide y cómo", pos: 4 / 7 },
  desarticulada: { nombre: "Desarticulada", rasgo: "una parte que actúa por su cuenta", pos: 5 / 7 },
  consenso: { nombre: "De consenso", rasgo: "coincidir sin que nadie lo ordene", pos: 6 / 7 },
  impuesta: { nombre: "Impuesta", rasgo: "lo que dicta el entorno", pos: 1 },
};

export const TANDAS = [
  { id: "t1", titulo: "Tanda 1 de 2 · Cuando la intención es clara", pares: [
    { id: "s1", va: "planeada", texto: "La gerencia fijó metas exactas para cada finca y revisa cada mes que se cumplan al detalle.", pista: "metas exactas y revisión mensual" },
    { id: "s2", va: "empresarial", texto: "El fundador sabía en su cabeza a dónde llevar la cooperativa y cambiaba de rumbo al ver una oportunidad.", pista: "la idea vive en un líder" },
    { id: "s3", va: "ideologica", texto: "Todos los socios creen en el comercio justo, y esa creencia guía lo que cada uno hace.", pista: "una creencia que todos comparten" },
    { id: "s4", va: "sombrilla", texto: "La gerencia puso un límite: solo café especial. Dentro de eso, cada finca escoge qué variedad sembrar.", pista: "límite arriba, libertad adentro" },
  ] },
  { id: "t2", titulo: "Tanda 2 de 2 · Cuando la intención se diluye", pares: [
    { id: "s5", va: "proceso", texto: "La gerencia no decide qué hacer: decide quién entra al comité y cómo vota. El comité define el resto.", pista: "controla quién decide, no qué" },
    { id: "s6", va: "desarticulada", texto: "Una finca, por su cuenta y sin avisar a la gerencia, empezó a venderle a un cliente propio.", pista: "una finca sola, sin la gerencia" },
    { id: "s7", va: "consenso", texto: "Sin que nadie lo ordenara, los socios fueron coincidiendo, feria tras feria, en vender café tostado.", pista: "coinciden poco a poco, sin orden" },
    { id: "s8", va: "impuesta", texto: "Una norma nueva obliga a registrar el origen de cada lote, y la cooperativa no tiene más opción.", pista: "la norma de afuera obliga" },
  ] },
];

export default function H03OchoTipos({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-est-h03-ocho-tipos";
  const [empezado, setEmpezado] = useState(false);
  const [tanda, setTanda] = useState(0);
  const [resultados, setResultados] = useState([]);
  const [cerrada, setCerrada] = useState(false);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { inicio.current = Date.now(); setEmpezado(true); }}
        escena={<Escena izq={{ id: "pliego-acta", alto: 82 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tarima-atril", alto: 96 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="Altomira cumple 30 años. La gerente contará cómo decidió la cooperativa en ocho momentos, usando los ocho tipos de estrategia de Mintzberg."
        reto="Une cada momento con su tipo de estrategia." />
    );
  }
  const T = TANDAS[tanda];
  const fichas = T.pares.map((p) => ({ id: p.va, ...TIPOS[p.va] }));
  const puestas = TANDAS.slice(0, tanda + (cerrada ? 1 : 0)).flatMap((t, k) => t.pares.map((p) => ({ id: p.va, nombre: TIPOS[p.va].nombre, pos: TIPOS[p.va].pos, nuevo: k === tanda })));
  function seguir() {
    if (tanda + 1 < TANDAS.length) { setTanda(tanda + 1); setCerrada(false); return; }
    const ok = detalle.current.filter((d) => d.ok).length;
    terminar?.({ pct: Math.round((ok / 8) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_PH3 + CSS_H03}</style>
      <Progreso total={8} resultados={resultados} />
      <div className="ph-escena h03-escena">
        <p className="of-rotulo" style={{ color: "#F6EFD9", textAlign: "center" }}>{T.titulo}</p>
        <div className="h03-fila">
          <Gerente tamano={118} animo={cerrada ? "feliz" : "tranquila"} />
          <Img id="tarima-atril" alto={84} />
        </div>
        <Espectro marcas={puestas} />
      </div>
      <h2 className="of-consigna">Toca un momento y luego su tipo.</h2>
      <Unir key={T.id} pares={T.pares} fichas={fichas}
        onPar={({ id: pid, ok, eleccion }) => { setResultados((r) => [...r, ok]); detalle.current.push({ item: pid, ok, respuesta: eleccion, orden: detalle.current.length + 1 }); }}
        onFallo={(x) => onFallo?.(x)}
        onFin={() => setTimeout(() => setCerrada(true), 500)} />
      {cerrada && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{tanda + 1 < TANDAS.length ? "Siguiente tanda" : "Terminar"}</button></BarraAccion>}
    </div>
  );
}

const CSS_H03 = `
.h03-escena { display: grid; gap: 4px; padding: 10px 10px 10px; }
.h03-fila { display: flex; align-items: flex-end; justify-content: center; gap: 8px; }
`;
