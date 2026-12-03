import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Check, Clock, Lock, Share2, Users, Zap } from "lucide-react";
import { FAE } from "../../theme.js";
import CasoPregunta from "../entreno/CasoPregunta.jsx";
import { Opciones, Reloj } from "../vivo/piezas.jsx";
import MascotaFestejo from "../shared/MascotaFestejo.jsx";
import { Escenario } from "../social/amigos-comun.jsx";
import { estadoCaso, empezarCaso, responderCaso, rankingCaso, materiaJuego, mensajeJuego, textoCompartir } from "../../juego/datos.js";
import { Fila, Podio, miles, useFalta } from "./piezas-juego.jsx";

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * EL CASO DEL DÍA (#/jugar/caso-<materia>) — pedido de Mateo, 3-dic-2026.
 *
 *   antes    las reglas en una tarjeta: 3 decisiones, un intento, cuenta
 *            desde que lo abres. Un botón: «Abrir el caso».
 *   jugando  una decisión por pantalla con el caso de su actividad, la barra
 *            del bono de rapidez y las opciones. Al tocar, la base dice si
 *            acertó y cuántos puntos; se ve la correcta y se sigue.
 *   final    la mascota festeja, los puntos en grande, los cuadritos para
 *            compartir y el ranking del día con su podio.
 *
 * El tiempo del bono lo mide la base; la barra de aquí solo lo enseña.
 * ═══════════════════════════════════════════════════════════════════════════
 */

const BONO_S = 60;

export default function CasoDelDia({ materia, yo }) {
  const m = materiaJuego(materia);
  const [estado, setEstado] = useState(null);
  const [error, setError] = useState(null);
  const [abriendo, setAbriendo] = useState(false);

  useEffect(() => {
    let vivo = true;
    estadoCaso(materia).then(({ data, error: e }) => { if (vivo) { if (e) setError(mensajeJuego(e)); else setEstado(data); } });
    return () => { vivo = false; };
  }, [materia]);

  const intento = estado?.intento;
  const fase = !estado ? "cargando" : !intento ? "antes" : intento.estado === "terminado" ? "final" : "jugando";
  useLayoutEffect(() => { window.scrollTo(0, 0); }, [fase]);

  const abrir = async () => {
    setAbriendo(true);
    const { data, error: e } = await empezarCaso(materia);
    setAbriendo(false);
    if (e) { setError(mensajeJuego(e)); return; }
    setEstado(data);
  };

  if (error) return <p role="alert" className="jg-nota" style={{ color: "#FFB4A2" }}>{error}</p>;
  if (fase === "cargando") return <div className="jg-tarjeta" style={{ minHeight: 320, opacity: 0.5 }} aria-busy="true" />;
  if (fase === "antes") return <Antes m={m} estado={estado} yo={yo} onAbrir={abrir} abriendo={abriendo} />;
  if (fase === "jugando") return <Jugando key="jugando" materia={materia} estado={estado} onEstado={setEstado} />;
  return <Final materia={materia} estado={estado} yo={yo} />;
}

function Antes({ m, estado, yo, onAbrir, abriendo }) {
  const falta = useFalta(estado.cierra);
  const reglas = [
    { icono: <Check size={18} />, t: "3 decisiones", d: "De un mismo caso de tus actividades." },
    { icono: <Lock size={18} />, t: "Un solo intento", d: "Cuenta desde que lo abres, aunque cierres la app." },
    { icono: <Zap size={18} />, t: "Rápido suma más", d: "100 por acierto y hasta 50 más por rapidez." },
  ];
  return (
    <section className="jg-tarjeta jg-hoy-tarjeta jg-entra" style={{ "--m": m?.color }} data-jg-fase="antes">
      <div style={{ display: "grid", gap: "18px", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <p className="jg-cejilla">Caso del Día · {m?.corto}</p>
          <h2 className="jg-h1 jg-hoy">Hoy</h2>
          <div className="jg-pastillas">
            {falta && <span className="jg-pastilla"><Clock size={14} aria-hidden="true" /> Cierra en {falta}</span>}
            <span className="jg-pastilla"><Users size={14} aria-hidden="true" /> {estado.jugaron} {estado.jugaron === 1 ? "jugó" : "jugaron"}</span>
          </div>
          <ul style={{ listStyle: "none", margin: "4px 0 0", padding: 0, display: "grid", gap: "10px" }}>
            {reglas.map((r) => (
              <li key={r.t} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                <span aria-hidden="true" style={{ display: "grid", placeItems: "center", width: 36, height: 36, borderRadius: 12, flexShrink: 0, background: `rgba(${m?.color}, .22)`, color: `rgb(${m?.color})` }}>{r.icono}</span>
                <span><b style={{ fontFamily: "Sora, sans-serif", fontSize: 15 }}>{r.t}</b><br /><span className="jg-nota" style={{ fontSize: 13.5 }}>{r.d}</span></span>
              </li>
            ))}
          </ul>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px" }}>
          {yo && <Escenario perfil={yo} tamano={150} animo="saluda" foco titulo="Tu mascota" />}
          <button type="button" className="jg-boton jg-boton--ancho" onClick={onAbrir} disabled={abriendo} data-jg-abrir style={{ maxWidth: 340 }}>
            {abriendo ? "Abriendo…" : <>Abrir el caso <ArrowRight size={19} /></>}
          </button>
        </div>
      </div>
    </section>
  );
}

function Jugando({ materia, estado, onEstado }) {
  const respondidas = estado.intento?.respondidas ?? 0;
  const [indice, setIndice] = useState(respondidas);
  const [resultado, setResultado] = useState(null); // { elegida, correcta, puntos, acerto }
  const [enviando, setEnviando] = useState(false);
  const [aviso, setAviso] = useState(null);
  const [restante, setRestante] = useState(BONO_S * 1000);
  const inicio = useRef(Date.now());
  const pregunta = estado.preguntas?.[indice];
  const total = estado.total || 3;
  const respuestas = estado.intento?.respuestas ?? [];

  useLayoutEffect(() => { window.scrollTo(0, 0); }, [indice]);
  useEffect(() => {
    if (resultado) return undefined;
    inicio.current = Date.now();
    setRestante(BONO_S * 1000);
    const t = setInterval(() => setRestante(Math.max(0, BONO_S * 1000 - (Date.now() - inicio.current))), 250);
    return () => clearInterval(t);
  }, [indice, resultado]);

  const elegir = async (opcion) => {
    if (enviando || resultado) return;
    setEnviando(true);
    const { data, error } = await responderCaso(materia, indice, opcion);
    setEnviando(false);
    if (error) { setAviso(mensajeJuego(error)); return; }
    setAviso(null);
    setResultado({ elegida: opcion, correcta: data.correcta, puntos: data.puntos, acerto: data.acerto, fin: data.fin, siguiente: data.estado });
  };
  const seguir = () => {
    if (resultado.fin) { onEstado(resultado.siguiente); return; }
    onEstado({ ...resultado.siguiente, preguntas: estado.preguntas });
    setResultado(null);
    setIndice((k) => k + 1);
  };

  return (
    <section key={indice} className="jg-entra" style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "760px", width: "100%", margin: "0 auto" }} data-jg-fase="jugando" data-jg-indice={indice}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <span className="jg-pastilla">Decisión {indice + 1} de {total}</span>
        <div className="jg-progreso" style={{ flex: 1 }} aria-hidden="true">
          {Array.from({ length: total }, (_, k) => {
            const r = k < respuestas.length ? respuestas[k] : k === indice && resultado ? { acerto: resultado.acerto } : null;
            return <span key={k} data-e={r ? (r.acerto ? "bien" : "mal") : k === indice ? "actual" : "falta"} />;
          })}
        </div>
      </div>
      {/* El reloj se queda quieto al responder (quitarlo hacía saltar la pantalla). */}
      <div style={{ opacity: resultado ? 0.45 : 1, transition: "opacity .2s ease" }}>
        <p className="jg-nota" style={{ fontSize: 12.5, marginBottom: 4 }}>Bono de rapidez</p>
        <Reloj restante={restante} duracion={BONO_S} />
      </div>
      <CasoPregunta pregunta={pregunta} compacta={indice > 0} />
      <Opciones pregunta={pregunta} alElegir={resultado ? null : elegir} elegida={resultado?.elegida ?? null} correcta={resultado?.correcta ?? null} bloqueadas={Boolean(resultado) || enviando} />
      {aviso && <p role="alert" className="jg-nota" style={{ color: "#FFB4A2" }}>{aviso}</p>}
      {resultado && (
        <div className="jg-tarjeta jg-entra" style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap", padding: "14px 16px",
          borderColor: resultado.acerto ? "rgba(91,211,195,.6)" : "rgba(231,111,81,.6)" }} data-jg-resultado={resultado.acerto ? "bien" : "mal"}>
          <span className="jg-sube-pts" style={{ color: resultado.acerto ? "#5BD3C3" : "#FFB4A2" }}>{resultado.acerto ? `+${resultado.puntos}` : "+0"}</span>
          <p className="jg-nota" style={{ flex: "1 1 160px", color: FAE.text }}>
            <b>{resultado.acerto ? "¡Bien decidido!" : "Esta vez no."}</b> {resultado.acerto ? (resultado.puntos > 100 ? `Incluye ${resultado.puntos - 100} de rapidez.` : "Sin bono de rapidez.") : "Mira cuál era la correcta."}
          </p>
          <button type="button" className="jg-boton jg-boton--teal jg-boton--chico" onClick={seguir} data-jg-seguir>
            {resultado.fin ? "Ver mi resultado" : "Siguiente"} <ArrowRight size={17} />
          </button>
        </div>
      )}
    </section>
  );
}

function Final({ materia, estado, yo }) {
  const [ranking, setRanking] = useState(null);
  const [copiado, setCopiado] = useState(false);
  const i = estado.intento;
  useEffect(() => { rankingCaso(materia).then(({ data }) => setRanking(Array.isArray(data) ? data : [])); }, [materia]);
  const franja = i.aciertos === 3 ? "alta" : i.aciertos === 2 ? "media" : "baja";
  const texto = textoCompartir({ materia, fecha: estado.fecha, respuestas: i.respuestas, puntos: i.puntos, puesto: i.puesto });
  const compartir = async () => {
    try {
      if (navigator.share) { await navigator.share({ text: texto }); return; }
      await navigator.clipboard.writeText(texto);
      setCopiado(true); setTimeout(() => setCopiado(false), 2200);
    } catch { /* cancelado */ }
  };
  const top = (ranking ?? []).slice(0, 3);
  const resto = (ranking ?? []).slice(3);
  return (
    <div className="jg-rejilla" data-jg-fase="final">
      <section className="jg-tarjeta jg-hoy-tarjeta jg-entra" style={{ "--m": materiaJuego(materia)?.color, display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", textAlign: "center" }}>
        <p className="jg-cejilla">Tu caso de hoy</p>
        <MascotaFestejo franja={franja} perfil={yo} tamano={140} />
        <span className="jg-puntos-grandes" data-jg-puntos>{miles(i.puntos)}</span>
        <p className="jg-nota" style={{ marginTop: -4 }}>puntos · {i.aciertos} de {estado.total} aciertos</p>
        <div className="jg-cuadros" aria-label={`${i.aciertos} aciertos de ${estado.total}`}>{(i.respuestas ?? []).map((r) => (r.acerto ? "🟩" : "🟥")).join("")}</div>
        {i.puesto && <span className="jg-pastilla jg-pastilla--oro" data-jg-puesto>Puesto {i.puesto} de {estado.jugaron}</span>}
        <button type="button" className="jg-boton jg-boton--teal jg-boton--ancho" onClick={compartir} style={{ maxWidth: 320, marginTop: 6 }} data-jg-compartir>
          <Share2 size={18} /> {copiado ? "¡Copiado!" : "Compartir con mi parche"}
        </button>
        <p className="jg-nota" style={{ fontSize: 12.5 }}>Mañana sale otro caso. Las respuestas no se comparten.</p>
      </section>
      <section className="jg-tarjeta" style={{ display: "flex", flexDirection: "column", gap: "14px" }} aria-label="Ranking del día">
        <div>
          <p className="jg-cejilla">Ranking de hoy · {materiaJuego(materia)?.corto}</p>
          <h2 className="jg-h2" style={{ marginTop: 4 }}>¿Quién decidió mejor?</h2>
        </div>
        {ranking === null ? <div style={{ minHeight: 200, opacity: 0.4 }} aria-busy="true" /> : (
          <>
            <Podio filas={top} />
            {resto.length > 0 && <ol className="jg-filas">{resto.map((f) => <Fila key={`${f.puesto}-${f.apodo}`} fila={f} detalle={`${f.aciertos} de 3 aciertos`} />)}</ol>}
          </>
        )}
      </section>
    </div>
  );
}
