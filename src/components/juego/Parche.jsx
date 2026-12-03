import { useEffect, useState } from "react";
import { Copy, Crown, LogOut, MessageCircle, Users } from "lucide-react";
import { tablaParche, salirParche, enlaceParche, mensajeJuego } from "../../juego/datos.js";
import { Fila, Laurel, Podio, fechaCorta, Pila } from "./piezas-juego.jsx";

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * UN PARCHE (#/jugar/parche-<id>) — pedido de Mateo, 3-dic-2026.
 *
 *   Temporada N entre laureles, cuántos días quedan y las fechas.
 *   El podio de barras con los 3 primeros de la temporada.
 *   La tabla completa: puntos del Caso del Día, casos jugados, si ya jugó hoy.
 *   El campeón de la temporada pasada lleva la corona en su mascota.
 *   Invitar: el código en grande, copiar el enlace o mandarlo por WhatsApp.
 * ═══════════════════════════════════════════════════════════════════════════
 */

export default function Parche({ id, onSalir }) {
  const [t, setT] = useState(null);
  const [error, setError] = useState(null);
  const [copiado, setCopiado] = useState(false);
  const [saliendo, setSaliendo] = useState(false);

  useEffect(() => {
    let vivo = true;
    tablaParche(id).then(({ data, error: e }) => { if (!vivo) return; if (e) setError(mensajeJuego(e)); else setT(data); });
    return () => { vivo = false; };
  }, [id]);

  if (error) return <p role="alert" className="jg-nota" style={{ color: "#FFB4A2" }}>No pudimos abrir ese parche. {error}</p>;
  if (!t) return <div className="jg-tarjeta" style={{ minHeight: 360, opacity: 0.5 }} aria-busy="true" />;

  const enlace = enlaceParche(t.codigo);
  const mensaje = `Únete a mi parche «${t.nombre}» en AprendeFAE y compitamos con el Caso del Día: ${enlace} (código ${t.codigo})`;
  const copiar = async () => {
    try { await navigator.clipboard.writeText(enlace); setCopiado(true); setTimeout(() => setCopiado(false), 2200); } catch { /* sin permiso */ }
  };
  const salir = async () => {
    setSaliendo(true);
    await salirParche(t.id);
    onSalir?.();
  };
  const esCampeon = (f) => t.campeon && f.apodo === t.campeon.apodo;
  const m = t.miembros ?? [];
  const tem = t.temporada;

  return (
    <div className="jg-rejilla" data-jg-parche>
      <section className="jg-tarjeta jg-hoy-tarjeta jg-entra" style={{ "--m": "233,185,73", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ textAlign: "center" }}>
          <p className="jg-cejilla">Parche</p>
          <h2 className="jg-h1" style={{ fontSize: "clamp(26px, 6vw, 36px)", marginTop: 4, overflowWrap: "anywhere" }}>{t.nombre}</h2>
        </div>
        <div className="jg-temporada">
          <Laurel lado="i" />
          <div>
            <p style={{ margin: 0, fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: 20, letterSpacing: "-0.01em", textTransform: "uppercase" }}>Temporada {tem.numero}</p>
            <p className="jg-nota" style={{ fontSize: 13 }} data-jg-quedan>{tem.quedan === 1 ? "Último día" : `Quedan ${tem.quedan} días`}</p>
          </div>
          <Laurel lado="d" />
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <span className="jg-pastilla"><Crown size={14} color="#E9B949" aria-hidden="true" /> {fechaCorta(tem.inicio)} – {fechaCorta(tem.fin)}</span>
        </div>
        <Podio filas={m.slice(0, 3)} coronaDe={esCampeon} coronaArriba={false} />
        {t.campeon && (
          <p className="jg-nota" style={{ textAlign: "center", fontSize: 13 }} data-jg-campeon>
            <Crown size={14} color="#E9B949" fill="#E9B949" aria-hidden="true" style={{ verticalAlign: -2 }} /> <b style={{ color: "#FFE08A" }}>{t.campeon.soy_yo ? "Tú" : t.campeon.apodo}</b> ganó la temporada pasada y lleva la corona.
          </p>
        )}
      </section>

      <div className="jg-col">
        <section className="jg-tarjeta" aria-label="Tabla del parche" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <h3 className="jg-h2" style={{ flex: 1 }}>La tabla</h3>
            <span className="jg-pastilla"><Users size={14} aria-hidden="true" /> {m.length}</span>
          </div>
          <ol className="jg-filas">
            {m.map((f) => <Fila key={`${f.puesto}-${f.apodo}`} fila={f} corona={esCampeon(f)} detalle={`${f.casos} ${f.casos === 1 ? "caso" : "casos"}${f.hoy ? " · ya jugó hoy" : ""}`} />)}
          </ol>
          <p className="jg-nota" style={{ fontSize: 12.5 }}>Suman los puntos del Caso del Día de cualquier materia. Al cerrar la temporada, el 1.º se lleva la corona.</p>
        </section>

        <section className="jg-tarjeta" aria-label="Invitar" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 160px" }}>
              <h3 className="jg-h2">Invita a tu parche</h3>
              <p className="jg-nota" style={{ fontSize: 13 }}>Pásales el código o el enlace.</p>
            </div>
            <span className="jg-pastilla" style={{ fontSize: 22, minHeight: 46, padding: "0 16px", letterSpacing: ".16em" }} data-jg-codigo>{t.codigo}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 150px), 1fr))", gap: "10px" }}>
            <a className="jg-boton jg-boton--teal jg-boton--chico" href={`https://wa.me/?text=${encodeURIComponent(mensaje)}`} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} /> WhatsApp
            </a>
            <button type="button" className="jg-boton jg-boton--suave jg-boton--chico" onClick={copiar}><Copy size={16} /> {copiado ? "¡Copiado!" : "Copiar enlace"}</button>
          </div>
          {m.length > 1 && <div style={{ display: "flex", alignItems: "center", gap: 10 }}><Pila filas={m} tamano={30} max={8} /><span className="jg-nota" style={{ fontSize: 12.5 }}>{m.length} en el parche</span></div>}
        </section>

        <button type="button" className="jg-enlace" onClick={salir} disabled={saliendo} style={{ alignSelf: "center", color: "rgba(248,249,250,.55)" }}>
          <LogOut size={15} /> {saliendo ? "Saliendo…" : "Salir del parche"}
        </button>
      </div>
    </div>
  );
}
