/*
 * pc-num-h12 · EL INFORME ANUAL (Gen) — repaso mezclado N1–N14, estilo Saber Pro. Medio.
 *
 * Ingenio: el cierre del hilo. Teo arma el informe anual de la oficina y cada
 * página trae una cifra que falta, de un tipo distinto y SIN aviso de cuál
 * (saldo, jerarquía, m. c. m., fracciones, primos, conjuntos…). El analista
 * decide el método y escribe el número. Al acertar, la página se archiva y el
 * informe crece (la pila de páginas a la derecha).
 * Respaldo: práctica intercalada (Rohrer y Taylor, 2007: mezclar obliga a elegir
 * el método) + recuperación (Roediger y Karpicke, 2006). La plataforma lo vuelve a
 * ofrecer a los 2 y 7 días (repaso espaciado), como el h12 de factorización.
 */
import { useRef, useState } from "react";
import BarraAccion from "../../../../src/materias/BarraAccion.jsx";
import { CSS_OF, Gato, Ilustrado, Portada, PreguntaNumero, Progreso, Teo } from "./comun/oficina.jsx";

export const PAGINAS = [
  { id: "q1", idea: "N1", ilu: "libro-contable", caso: "Saldos de cierre de cinco proyectos: −12, 5, −3, 0 y 8 millones.", pregunta: "¿Cuál es el saldo menor?", res: -12,
    tipicos: [{ resp: "-3", retro: "−3 está más cerca de 0: debe menos que −12." }, { resp: "0", retro: "Los negativos van antes que el 0." }], bien: "−12: el más a la izquierda en la recta." },
  { id: "q2", idea: "N2", ilu: "factura", caso: "El saldo de Radio era −6 millones. Llega un abono de 10 y luego se paga un taller de 7.", pregunta: "¿Cuál es el saldo final?", res: -3,
    tipicos: [{ resp: "3", retro: "−6 + 10 = 4, y 4 − 7 = −3: queda negativo." }, { resp: "-23", retro: "El abono sube el saldo: −6 + 10." }], bien: "−6 + 10 − 7 = −3." },
  { id: "q3", idea: "N4", ilu: "calculadora", caso: "La cuota de cada país, en millones, es 30 − 4 · 2².", pregunta: "¿Cuánto es la cuota?", res: 14,
    tipicos: [{ resp: "104", retro: "Restaste antes: primero 2² = 4 y 4 · 4 = 16." }, { resp: "-34", retro: "4 · 2² es 4 · 4 = 16, no 64." }], bien: "30 − 4 · 4 = 30 − 16 = 14." },
  { id: "q4", idea: "N7", ilu: "calendario-pared", caso: "La revista de la oficina sale cada 9 semanas y el boletín cada 12. Hoy salieron juntos.", pregunta: "¿En cuántas semanas vuelven a coincidir?", res: 36,
    tipicos: [{ resp: "3", retro: "3 es el M. C. D.; aquí coinciden ciclos: m. c. m." }, { resp: "108", retro: "En 108 coinciden, pero antes ya: el menor es 36." }], bien: "m. c. m.(9, 12) = 36 semanas." },
  { id: "q5", idea: "N5–N6", ilu: "sobre-carta", caso: "Hay 91 sobres para repartir en paquetes iguales: más de un paquete y más de un sobre por paquete.", pregunta: "¿Cuál es el menor número de paquetes?", res: 7,
    tipicos: [{ resp: "13", retro: "13 paquetes sirven, pero 7 son menos: 91 = 7 · 13." }, { resp: "1", retro: "Debe haber más de un paquete." }, { resp: "91", retro: "Debe haber más de un sobre por paquete." }], bien: "91 = 7 · 13: no es primo. 7 paquetes de 13." },
  { id: "q6", idea: "N9", ilu: "bolsa-dinero", caso: "Del fondo anual, Becas recibió 2/5 y Agua 1/4. Lo demás va a otros proyectos.", pregunta: "¿Qué fracción del fondo queda?", res: "7/20", simplificada: true,
    tipicos: [{ resp: "2/3", retro: "Sumaste arriba con arriba: 2/5 + 1/4 = 13/20, no 3/9." }, { resp: "13/20", retro: "Eso es lo que ya recibieron. Falta: 1 − 13/20." }], bien: "1 − (8/20 + 5/20) = 7/20." },
  { id: "q7", idea: "N10", ilu: "reloj-pared", caso: "La jornada de la cumbre dura 2/3 de día y cada turno de traducción dura 1/6 de día.", pregunta: "¿Cuántos turnos caben en la jornada?", res: 4,
    tipicos: [{ resp: "1/9", retro: "Eso es multiplicar. ¿Cuántos 1/6 caben en 2/3?" }, { resp: "1/4", retro: "Invertiste la primera: es 2/3 · 6/1." }], bien: "2/3 ÷ 1/6 = 2/3 · 6 = 4 turnos." },
  { id: "q8", idea: "N11", ilu: "maleta", caso: "Cada delegado gasta (1/2 + 1/4) · 2/3 de su viático en hotel.", pregunta: "¿Qué fracción del viático es el hotel?", res: "1/2", simplificada: true,
    tipicos: [{ resp: "2/3", retro: "Primero el paréntesis: 1/2 + 1/4 = 3/4." }, { resp: "2/18", retro: "Sumaste arriba con arriba en el paréntesis: es 3/4." }], bien: "(3/4) · (2/3) = 6/12 = 1/2." },
  { id: "q9", idea: "N12–N13", ilu: "archivador-cajones", caso: "En el informe aparecen: −5, 0,5, √16, π, 2/3 y √3.", pregunta: "¿Cuántos de esos números son irracionales?", res: 2,
    tipicos: [{ resp: "3", retro: "√16 = 4 exacto: es natural, no irracional." }, { resp: "1", retro: "√3 tampoco es exacta: π y √3 son irracionales." }], bien: "Solo π y √3: dos irracionales." },
];

const CSS = `
.h12-mesa { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px; align-items: end; }
.h12-pagina { position: relative; padding: 14px 14px 16px; border-radius: 6px; background: #FBF8F0; color: #121418; box-shadow: 0 10px 22px rgba(0,0,0,.35); display: grid; gap: 8px; }
.h12-pagina p { margin: 0; font: 500 16px/1.45 Geist, Inter, sans-serif; }
.h12-pagina .h12-q { font: 700 17px/1.35 Geist, Inter, sans-serif; }
.h12-cab { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
.h12-pila { display: grid; justify-items: center; gap: 4px; width: 64px; }
.h12-hoja { width: 52px; height: 6px; border-radius: 2px; background: #FBF8F0; box-shadow: 0 1px 0 #c9c1ad; }
`;

export default function H12Repaso({ pieza, terminar, onFallo }) {
  const [empezado, setEmpezado] = useState(false);
  const [i, setI] = useState(0);
  const [hecho, setHecho] = useState(false);
  const [resultados, setResultados] = useState([]);
  const detalle = useRef([]);
  const inicio = useRef(Date.now());
  const id = pieza?.id ?? "pc-num-h12-repaso";

  if (!empezado) {
    return (
      <Portada id={id} css={CSS} onEmpezar={() => setEmpezado(true)}
        escena={
          <div className="of-escena of-escena--piso" data-escena style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", padding: "12px 6px 0", minHeight: 210 }}>
            <Ilustrado id="monton-hojas" alto={90} style={{ flex: "none", marginBottom: 18 }} />
            <Teo tamano={165} style={{ flex: "none", margin: "0 -6px" }} />
            <Gato tamano={110} style={{ flex: "none" }} />
          </div>
        }
        papel="analista de la oficina de cooperación"
        contexto="Cierre del año: Teo arma el informe anual. A cada página le falta una cifra, y cada una pide un cálculo distinto."
        reto="Completa la cifra que falta en cada página." />
    );
  }

  const p = PAGINAS[i];
  function resolver({ ok, respuesta }) {
    setResultados((r) => [...r, ok]);
    detalle.current.push({ item: p.id, ok, respuesta, orden: i + 1 });
    setHecho(true);
  }
  function seguir() {
    if (i + 1 < PAGINAS.length) { setI(i + 1); setHecho(false); return; }
    const aciertos = resultados.filter(Boolean).length;
    terminar?.({ pct: Math.round((aciertos / PAGINAS.length) * 100), duracionMs: Date.now() - inicio.current, detalle: detalle.current });
  }

  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_OF}{CSS}</style>
      <Progreso total={PAGINAS.length} resultados={resultados} etiqueta={`Página ${i + 1} de ${PAGINAS.length}`} />
      <div className="of-escena" style={{ display: "flex", alignItems: "flex-end", gap: 6, padding: "8px 10px 0" }}>
        <Teo tamano={100} animo={hecho ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <p className="of-texto of-texto--2" style={{ paddingBottom: 12, fontSize: 14 }}>Informe anual · página {i + 1} de {PAGINAS.length}</p>
      </div>
      <div className="h12-mesa" data-escena>
        <div className="h12-pagina of-cae" key={p.id}>
          <div className="h12-cab">
            <span className="of-rotulo" style={{ color: "#565C66" }}>Página {i + 1}</span>
            <Ilustrado id={p.ilu} alto={44} />
          </div>
          <p>{p.caso}</p>
          <p className="h12-q">{p.pregunta}</p>
        </div>
        <div className="h12-pila" aria-label={`${resultados.length} páginas archivadas`} role="img">
          {resultados.map((_, k) => <span key={k} className="h12-hoja of-cae" />)}
          <span className="of-rotulo" style={{ fontSize: 10 }}>{resultados.length} listas</span>
        </div>
      </div>
      <PreguntaNumero key={"q" + p.id} pedida={p.res} simplificada={!!p.simplificada} tipicos={p.tipicos} retroBien={p.bien} etiqueta="La cifra que falta"
        retroDistinto="Relee el caso: ¿qué operación pide? Luego, paso a paso." onResuelta={resolver} onFallo={() => onFallo?.({ item: p.id })} />
      {hecho && <BarraAccion><button type="button" className="of-boton of-boton--primario" onClick={seguir} data-siguiente>{i + 1 < PAGINAS.length ? "Siguiente página" : "Terminar el informe"}</button></BarraAccion>}
    </div>
  );
}
