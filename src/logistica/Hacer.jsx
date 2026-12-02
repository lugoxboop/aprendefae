/*
 * ═══════════════════════════════════════════════════════════════════════════
 * LOGÍSTICA · LAS HACER: cada reto en #/logistica/hacer/<id>
 *
 * Mismo flujo de cierre que Gestión de Proyectos (src/gestion-proyectos/
 * Hacer.jsx): la clasificación sale de subjects.js (= catalogo.js =
 * actividad_catalogo, migración 0285), registrarActividadCompletada registra
 * el intento y otorga el FP (una sola vez por actividad) y abre la pantalla
 * de resumen común. Cada pieza es una Partida de GP con sus textos y su
 * escena: no hace falta un componente por pieza. Arriba, «Repasar» abre el
 * microvideo de Jane que explica el reto (microvideos.js, pedido 2-dic-2026).
 * ═══════════════════════════════════════════════════════════════════════════
 */
import { useEffect, useMemo, useState } from "react";
import { HACER, clasificacionDe } from "../data/subjects.js";
import PantallaResumen, { ContextoResumen, useResumenDePartida, caeAlCierreDeSiempre } from "../components/shared/PantallaResumen.jsx";
import { useRecompensa } from "../components/shared/RecompensaCierre.jsx";
import { registrarActividadCompletada } from "../fp/registrarActividad.js";
import { useAuth } from "../auth/AuthProvider.jsx";
import { Raiz, Boton } from "../macro2026/comun/ui.jsx";
import { INK } from "../macro2026/comun/colores-da.js";
import FondoGP from "../gestion-proyectos/comun/FondoGP.jsx";
import Partida from "../gestion-proyectos/comun/Partida.jsx";
import { MATERIA } from "./estructura.js";
import { PIEZAS, estaPublicada, todasLasPiezas } from "./catalogo.js";
import { TEXTOS_LOG } from "./textos.js";
import { escenaDe } from "./escenas.js";
import { videoDeRepaso } from "./microvideos.js";
import { ProveedorRepaso, ChipRepasar, TarjetaRepasar } from "../components/shared/repaso/Repaso.jsx";

/* Las Hacer que se ven de un tema: publicadas y con textos, en el orden del camino. */
export const hacerVisibles = (temaId) =>
  (PIEZAS[temaId] ?? []).filter((pz) => pz.tipo === HACER && estaPublicada(pz.id) && TEXTOS_LOG[pz.id]);

function Reto({ pieza, onVolver }) {
  const { id, moduloId } = pieza;
  const video = useMemo(() => videoDeRepaso(id), [id]);
  const { pedirCuenta } = useAuth();
  const [recompensa, celebrar, celebrando] = useRecompensa();
  const resumen = useResumenDePartida(MATERIA, celebrando);
  const [intento, setIntento] = useState(0);
  const [cerrada, setCerrada] = useState(null);
  const volver = () => { resumen.limpiar(); onVolver(); };
  const ctx = resumen.contexto(id, volver);
  const repetir = () => { resumen.limpiar(); setCerrada(null); setIntento((n) => n + 1); };

  const completar = async ({ pct, detalle, duracionMs }) => {
    setCerrada({ pct });
    const clas = clasificacionDe(MATERIA, moduloId, id);
    celebrar(clas?.dificultad, id);
    const res = await resumen.registrar({ actividadId: id, clasificacion: clas, pct, detalle }, () =>
      registrarActividadCompletada(clas, {
        materiaId: MATERIA, temaId: moduloId, actividadId: id, porcentajeAciertos: pct, duracionMs, detalle,
      }));
    if (res?.motivo === "sin-sesion") pedirCuenta("guardar tus FP");
  };

  let cuerpo;
  if (!cerrada) {
    cuerpo = <Partida key={intento} pieza={TEXTOS_LOG[id]} escena={escenaDe(id) ?? {}} onTerminar={completar} />;
  } else if (!ctx.activa || caeAlCierreDeSiempre(ctx)) {
    cuerpo = (
      <div className="da26-tarjeta" data-cierre-log={id}>
        <p style={{ margin: "0 0 4px", fontSize: 16 }}>Terminaste «{pieza.nombre}».</p>
        <p className="da26-mono" style={{ margin: "0 0 12px", fontSize: 20 }}>{cerrada.pct} %</p>
        <div className="da26-nav">
          <Boton onClick={repetir}>Repetir</Boton>
          <Boton primario onClick={volver}>Volver a los retos</Boton>
        </div>
        <TarjetaRepasar pct={cerrada.pct} />
      </div>
    );
  } else {
    cuerpo = (
      <div className="da26-tarjeta" data-cierre-log={id}>
        <ContextoResumen.Provider value={ctx}>
          <PantallaResumen onRepetir={repetir} />
        </ContextoResumen.Provider>
        <TarjetaRepasar pct={cerrada.pct} />
      </div>
    );
  }

  /* «Repasar»: el microvideo de Jane que explica el reto, encima del reto (microvideos.js). */
  return (
    <ProveedorRepaso video={video}>
      <div className="fae-cabecera-titulo" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, maxWidth: 640, margin: "0 auto 12px" }}>
        <Boton onClick={volver} data-volver-camino>‹ Retos</Boton>
        <ChipRepasar />
      </div>
      {recompensa}
      {cuerpo}
    </ProveedorRepaso>
  );
}

/* #/logistica/hacer/<id>. Un id que no está publicado vuelve a la materia. */
export default function HacerLogistica({ extra = null, onBack }) {
  const id = extra ? String(extra).split("?")[0] : null;
  const pieza = todasLasPiezas().find((pz) => pz.id === id && pz.tipo === HACER && estaPublicada(pz.id) && TEXTOS_LOG[pz.id]);
  useEffect(() => { if (!pieza) onBack?.(); }, [pieza, onBack]);
  if (!pieza) return null;
  return (
    <FondoGP style={{ color: INK }}>
      <Raiz data-log-hacer={pieza.id}>
        <div style={{ padding: "16px 16px 56px", maxWidth: 672, margin: "0 auto" }}>
          <Reto key={pieza.id} pieza={pieza} onVolver={() => onBack?.({ moduloId: pieza.moduloId })} />
        </div>
      </Raiz>
    </FondoGP>
  );
}
