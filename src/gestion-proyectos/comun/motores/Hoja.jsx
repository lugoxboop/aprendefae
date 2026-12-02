/*
 * ═══════════════════════════════════════════════════════════════════════════
 * MOTOR «HOJA» (Logística, 2-dic-2026): llenar una columna de una hoja de
 * cálculo, como en Excel.
 *
 * Pedido del profesor de Logística: que los estudiantes «sepan hacer los
 * números» y reproduzcan en Excel el ejemplo largo de cada libro. Este motor
 * pone esa hoja en el celular: la tabla del libro con sus columnas (letras A,
 * B, C… como en Excel), los datos ya puestos y UNA columna vacía que el
 * estudiante llena celda por celda. Encima de la columna va su fórmula de
 * Excel («= B × 50») cuando la pieza la muestra; si no, la fórmula aparece al
 * fallar.
 *
 * El paso:
 *   { tipo: "hoja", id, subtemas, contexto?, columnas: [{ id, nombre, formula? }],
 *     filas: [{ id, nombre, v: { <col>: número | texto } }],
 *     llenar: <col>,            la columna que se llena en este paso
 *     ocultas?: [<col>],        columnas que aún no se muestran («…»)
 *     ejemplo?: true,           la primera fila llega resuelta (el ejemplo)
 *     formulaVisible?: true,    la fórmula de la columna se ve desde el inicio
 *     tolerancia?, retro, trampas?: [{ valor, fila?, retro }],
 *     total?: { nombre, clave, tolerancia?, formula? }   una celda de total aparte
 *   }
 *
 * Puntaje: un ítem por celda que se llena (y uno por el total), bien al
 * primer «Comprobar». Error: coral SOLO en las celdas que fallan, la retro y
 * la fórmula; segundo intento sin puntaje; si vuelve a fallar se muestran los
 * valores del libro y se sigue con «Seguir». El detalle manda un ítem por
 * celda: «<paso>:<fila>».
 *
 * Celular (320 px): la tabla se desliza de lado dentro de su caja con la
 * primera columna fija (position: sticky, Baseline amplio); las celdas para
 * escribir miden 48 px de alto y abren el teclado numérico (inputMode).
 * Coral solo para error; el acierto va con ✓ y borde, no solo color.
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { useEffect, useRef, useState } from "react";
import { Boton, Retro } from "../../../macro2026/comun/ui.jsx";
import { Personaje } from "../elenco.jsx";
import { Objeto } from "../objetos.jsx";
import { numeroHoja, mostrar, celdasDeHoja, valorDe, cerca, filaEjemplo } from "./hoja-calc.js";

export { numeroHoja, mostrar, celdasDeHoja, itemsDeHoja } from "./hoja-calc.js";

const ESPERA_BIEN = 1100;
const LETRAS = "ABCDEFGHIJKLMNOP";

const CSS = `
.hj { margin-top: 12px; }
.hj-caja { position: relative; overflow-x: auto; -webkit-overflow-scrolling: touch; overscroll-behavior-x: contain; border-radius: 12px; border: 2px solid #c9d3df; background: #fbfcfd; box-shadow: 0 8px 20px rgba(0,0,0,.35); }
.hj-tabla { border-collapse: separate; border-spacing: 0; min-width: 100%; color: #15202e; font: 600 14px/1.2 var(--planck-font-sans, system-ui, sans-serif); }
.hj-tabla th, .hj-tabla td { padding: 0; border-right: 1px solid #d5dde7; border-bottom: 1px solid #d5dde7; text-align: center; white-space: nowrap; }
.hj-tabla thead th { position: sticky; top: 0; background: #e9eef4; color: #4a5a6e; font: 700 11px/16px var(--planck-font-mono, ui-monospace, monospace); padding: 2px 6px; }
.hj-tabla thead tr.hj-nombres th { background: #1f6f63; color: #fff; font: 700 12px/1.2 var(--planck-font-sans, system-ui, sans-serif); white-space: normal; min-width: 64px; max-width: 104px; padding: 6px 6px; vertical-align: bottom; }
.hj-tabla thead tr.hj-nombres th[data-llenar="1"] { background: #f2c14e; color: #15202e; }
.hj-tabla thead tr.hj-formulas th { background: #fff8e1; color: #5b4a12; font: 700 11px/14px var(--planck-font-mono, ui-monospace, monospace); white-space: normal; padding: 3px 4px; }
.hj-tabla .hj-fija { position: sticky; left: 0; z-index: 1; background: #e9eef4; color: #4a5a6e; text-align: left; padding: 0 8px; font: 700 13px/1.2 var(--planck-font-sans, system-ui, sans-serif); min-width: 56px; }
.hj-tabla thead .hj-fija { z-index: 2; }
.hj-tabla td.hj-dato { padding: 10px 8px; font: 600 15px/1 var(--planck-font-mono, ui-monospace, monospace); color: #15202e; }
.hj-tabla td.hj-oculta { padding: 10px 8px; color: #9aa6b4; }
.hj-tabla td.hj-celda { padding: 3px; background: #fffdf3; }
.hj-tabla td.hj-celda input { width: 72px; min-height: 42px; padding: 4px 6px; border-radius: 8px; border: 2px solid #8ea0b6; background: #fff; color: #15202e;
  font: 700 16px/1 var(--planck-font-mono, ui-monospace, monospace); text-align: right; }
.hj-tabla td.hj-celda input:focus-visible { outline: 3px solid #1f6f63; outline-offset: 1px; }
.hj-tabla td.hj-celda[data-estado="mal"] input { border-color: #E76F51; background: #fff1ec; }
.hj-tabla td.hj-celda[data-estado="bien"] input { border-color: #1f6f63; background: #eaf6f2; }
.hj-tabla td.hj-celda[data-estado="bien"]::after { content: "✓"; display: block; font: 700 11px/12px var(--planck-font-sans, system-ui, sans-serif); color: #1f6f63; }
.hj-tabla td.hj-ejemplo { background: #eaf6f2; padding: 10px 8px; font: 700 15px/1 var(--planck-font-mono, ui-monospace, monospace); color: #1f6f63; }
.hj-tabla tbody tr:nth-child(even) td.hj-dato { background: #f4f7fa; }
.hj-desliza { margin: 6px 2px 0; font-size: 12px; color: #c5ccd6; }
.hj-total { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 10px; padding: 8px 10px; border-radius: 12px; border: 2px solid rgba(244,245,247,.45); background: rgba(8,16,30,.72); }
.hj-total[data-estado="mal"] { border-color: #E76F51; }
.hj-total[data-estado="bien"] { border-color: #f4f5f7; }
.hj-total label { font: 700 14px/1.25 var(--planck-font-sans, system-ui, sans-serif); color: #f4f5f7; }
.hj-total input { width: 110px; min-height: 48px; padding: 4px 8px; border-radius: 10px; border: 2px solid #f4f5f7; background: #fbf7ee; color: #121418; font: 700 18px/1 var(--planck-font-mono, ui-monospace, monospace); text-align: right; }
.hj-formula { margin: 8px 0 0; padding: 8px 10px; border-radius: 10px; background: rgba(8,16,30,.85); font: 600 14px/1.4 var(--planck-font-mono, ui-monospace, monospace); color: #f4f5f7; }
.hj-formula b { color: #f2c14e; }
@media (prefers-reduced-motion: reduce) { .hj * { transition: none !important; } }
`;

export default function Hoja({ paso, escena = {}, alTerminar }) {
  const celdas = celdasDeHoja(paso);
  const [valores, setValores] = useState(() => Object.fromEntries(celdas.map((f) => [f.id, ""])));
  const [total, setTotal] = useState("");
  const [intento, setIntento] = useState(1);
  const [malas, setMalas] = useState(new Set());
  const [retro, setRetro] = useState(null);
  const [golpes, setGolpes] = useState(0);
  const [resuelto, setResuelto] = useState(null);
  const [listo, setListo] = useState(null);
  const detalle = useRef([]);
  const reloj = useRef(null);
  const primera = useRef(null);
  useEffect(() => () => clearTimeout(reloj.current), []);

  const col = paso.columnas.find((c) => c.id === paso.llenar);
  const ocultas = new Set(paso.ocultas ?? []);
  const tol = paso.tolerancia ?? col?.tolerancia ?? 0;
  /* Una columna con negativos abre el teclado completo: el numérico del iPhone no trae «−». */
  const conSigno = celdas.some((f) => Number(valorDe(f, paso.llenar)) < 0);
  const lleno = celdas.every((f) => String(valores[f.id] ?? "").trim() !== "") && (!paso.total || total.trim() !== "");
  const poner = (id, v) => { if (resuelto) return; setValores((x) => ({ ...x, [id]: v })); setMalas(new Set()); };

  const comprobar = () => {
    const fallan = celdas.filter((f) => !cerca(numeroHoja(valores[f.id]), valorDe(f, paso.llenar), tol)).map((f) => f.id);
    const totalMal = paso.total && !cerca(numeroHoja(total), paso.total.clave, paso.total.tolerancia ?? 0);
    if (totalMal) fallan.push("__total");
    const ok = fallan.length === 0;
    if (intento === 1) {
      detalle.current = [
        ...celdas.map((f) => {
          const bien = !fallan.includes(f.id);
          return { item: `${paso.id}:${f.id}`, ok: bien, subtemas: paso.subtemas ?? null, ...(bien ? {} : { respuesta: String(valores[f.id] ?? "") }) };
        }),
        ...(paso.total ? [{ item: `${paso.id}:total`, ok: !totalMal, subtemas: paso.subtemas ?? null, ...(totalMal ? { respuesta: total } : {}) }] : []),
      ];
    }
    const puntos = intento === 1 ? detalle.current.filter((d) => d.ok).length : 0;
    if (ok) {
      setRetro(null);
      setMalas(new Set());
      setResuelto("bien");
      const res = { detalle: detalle.current, puntos, destino: "bien" };
      if (paso.despues) { setListo(res); return; }
      reloj.current = setTimeout(() => alTerminar(res), ESPERA_BIEN);
      return;
    }
    /* La trampa que cayó (el error típico) manda sobre la retro general. */
    const trampa = (paso.trampas ?? []).find((t) => celdas.some((f) => (!t.fila || t.fila === f.id) && fallan.includes(f.id) && cerca(numeroHoja(valores[f.id]), t.valor, tol)));
    setRetro(trampa?.retro ?? (totalMal && fallan.length === 1 ? paso.total.retro ?? paso.retro : paso.retro) ?? "Revisa las celdas en coral.");
    setMalas(new Set(fallan));
    setGolpes((g) => g + 1);
    if (intento === 1) {
      setIntento(2);
      requestAnimationFrame(() => primera.current?.querySelector?.('[data-estado="mal"] input')?.focus?.());
      return;
    }
    setResuelto("visto");
    setValores(Object.fromEntries(celdas.map((f) => [f.id, mostrar(valorDe(f, paso.llenar))])));
    if (paso.total) setTotal(mostrar(paso.total.clave));
    setListo({ detalle: detalle.current, puntos: detalle.current.filter((d) => d.ok).length, destino: "visto" });
  };

  const verFormula = paso.formulaVisible || intento > 1 || resuelto;
  const quien = escena.mesa === false ? null : paso.mesa ?? escena.mesa ?? null;
  const obj = paso.objeto ? { id: paso.objeto } : escena.objeto ?? null;
  const colsVisibles = paso.columnas;
  const estado = { paso, valores, revelado: Boolean(resuelto), intento };

  return (
    <div data-paso-id={paso.id} data-motor="hoja" className="hj">
      <style>{CSS}</style>
      <div className="gp-visual" data-visual={escena.nombre ?? "hoja"} style={{ "--gp-a": escena.fondo?.[0], "--gp-b": escena.fondo?.[1], "--gp-acento": escena.acento, "--gp-luz": escena.luz }}>
        {escena.antes?.(estado)}
        {(quien || paso.contexto || obj) && (
          <div className="gp-mesa" style={{ minHeight: quien ? 150 : 0 }}>
            {quien && <Personaje quien={quien} alto={124} animo={resuelto === "bien" && intento === 1 ? "feliz" : "quieta"} />}
            <div className="gp-centro">
              {paso.contexto && <p className="gp-contexto" data-contexto-paso>{paso.contexto}</p>}
              {obj?.id && <div className="gp-protagonista"><Objeto id={obj.id} alto={obj.alto ?? 84} /></div>}
            </div>
          </div>
        )}
        <div className="hj-caja" ref={primera} role="region" aria-label="Hoja de cálculo" tabIndex={0} data-hoja={paso.id}>
          <table className="hj-tabla">
            <thead>
              <tr>
                <th className="hj-fija" aria-hidden="true" />
                {colsVisibles.map((c, k) => <th key={c.id} aria-hidden="true">{LETRAS[k + 1]}</th>)}
              </tr>
              <tr className="hj-nombres">
                <th className="hj-fija" scope="col">{paso.cabezaFila ?? "Mes"}</th>
                {colsVisibles.map((c) => (
                  <th key={c.id} scope="col" data-llenar={c.id === paso.llenar ? "1" : undefined} data-col={c.id}>{c.nombre}</th>
                ))}
              </tr>
              {col?.formula && verFormula && (
                <tr className="hj-formulas">
                  <th className="hj-fija" aria-hidden="true">fx</th>
                  {colsVisibles.map((c) => <th key={c.id} data-formula-col={c.id}>{c.id === paso.llenar ? c.formula : ""}</th>)}
                </tr>
              )}
            </thead>
            <tbody>
              {paso.filas.map((f, k) => (
                <tr key={f.id} data-fila={f.id}>
                  <th className="hj-fija" scope="row">{f.nombre}</th>
                  {colsVisibles.map((c) => {
                    if (ocultas.has(c.id)) return <td key={c.id} className="hj-oculta">…</td>;
                    const v = valorDe(f, c.id);
                    if (c.id !== paso.llenar) return <td key={c.id} className="hj-dato" data-celda={`${f.id}-${c.id}`}>{mostrar(v)}</td>;
                    if (v == null) return <td key={c.id} className="hj-dato" />;
                    if (f.id === filaEjemplo(paso)) return <td key={c.id} className="hj-ejemplo" data-ejemplo>{mostrar(v)}</td>;
                    const est = malas.has(f.id) ? "mal" : resuelto === "bien" ? "bien" : undefined;
                    return (
                      <td key={c.id} className="hj-celda" data-estado={est}>
                        <input
                          data-celda-hoja={f.id}
                          aria-label={`${c.nombre}, ${f.nombre}`}
                          inputMode={conSigno ? "text" : "decimal"}
                          autoComplete="off"
                          enterKeyHint="next"
                          value={valores[f.id] ?? ""}
                          disabled={Boolean(resuelto)}
                          aria-invalid={malas.has(f.id) || undefined}
                          onChange={(ev) => poner(f.id, ev.target.value)}
                          onKeyDown={(ev) => { if (ev.key === "Enter" && lleno && !resuelto) comprobar(); }}
                        />
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {colsVisibles.length > 3 && <p className="hj-desliza" aria-hidden="true">Desliza la hoja de lado para ver todas las columnas.</p>}
        {paso.total && (
          <div className="hj-total" data-estado={malas.has("__total") ? "mal" : resuelto === "bien" ? "bien" : undefined}>
            <label htmlFor={`${paso.id}-total`}>{paso.total.nombre}</label>
            <input id={`${paso.id}-total`} data-total-hoja inputMode="decimal" autoComplete="off" value={total} disabled={Boolean(resuelto)}
              onChange={(ev) => { if (!resuelto) { setTotal(ev.target.value); setMalas(new Set()); } }}
              onKeyDown={(ev) => { if (ev.key === "Enter" && lleno && !resuelto) comprobar(); }} />
          </div>
        )}
        {escena.despues?.(estado)}
      </div>
      <Retro estado="mal" key={`r${golpes}`}>{retro}</Retro>
      {retro && (col?.formula || paso.total?.formula) && (
        <p className="hj-formula" data-formula>
          {col?.formula && <><b>{col.nombre}:</b> {col.formula}</>}
          {col?.formula && paso.total?.formula && <br />}
          {paso.total?.formula && <><b>{paso.total.nombre}:</b> {paso.total.formula}</>}
        </p>
      )}
      {resuelto === "visto" && <p className="da26-retro da26-entra" data-estado="info" data-valores-libro>Estos son los valores del libro. Compáralos con los tuyos.</p>}
      {!resuelto && (
        <div className="gp-pie"><Boton primario onClick={comprobar} disabled={!lleno} data-comprobar-hoja>Comprobar</Boton></div>
      )}
      {listo && (
        <>
          {paso.despues && resuelto === "bien" && <p className="da26-retro da26-entra" data-estado="bien" data-despues>{paso.despues}</p>}
          <div className="gp-pie"><Boton primario onClick={() => alTerminar(listo)} data-seguir>Seguir</Boton></div>
        </>
      )}
    </div>
  );
}
