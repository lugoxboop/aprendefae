import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FAE } from "../../theme.js";
import { useAuth } from "../../auth/AuthProvider.jsx";
import Mascota from "../Mascota.jsx";
import { ESPECIES, NOMBRE_MAX, razasDe } from "../../mascota/mascotas.js";

/*
 * El último paso del primer ingreso (0160): la mascota. Como el apodo, es
 * parte del login y no se puede saltar: mientras el perfil no tenga mascota,
 * este paso sigue en pantalla. Sale a:
 *   · los estudiantes nuevos, apenas crean su perfil;
 *   · los que ya estaban activos antes de la mascota, la próxima vez que entren.
 *
 * «PASO A PASO» (dirección B que eligió Mateo el 3-dic). Tres pantallas
 * cortas —animal, color, nombre— en vez de un formulario largo: cada una cabe
 * sin bajar a 320x568, y la mascota se ve en grande mientras se elige. El
 * fondo toma el color del animal. Las tres cosas llegan juntas a
 * mascota_elegir(), igual que antes: los pasos son solo la forma de pedirlas.
 *
 * La barra de arriba es la de toda la cadena del primer ingreso, acordada con
 * el hilo de la SIC: autorización → apodo → mascota. Aquí las dos primeras ya
 * están hechas y el tercer tramo se llena con los tres sub-pasos.
 *
 * Los tonos son oscuros a propósito: el título y los textos van en blanco
 * encima, y el claro (c1) solo es el halo detrás de la mascota.
 */
const TONO = {
  perro: { claro: "#F4A261", oscuro: "#5E3815" },
  gato: { claro: "#8EA8FF", oscuro: "#25306A" },
  hamster: { claro: "#FFB4A2", oscuro: "#6A2E22" },
  huron: { claro: "#C3A6FF", oscuro: "#3D2A72" },
  zorro: { claro: "#FF8A50", oscuro: "#6A250C" },
  conejo: { claro: "#7ED8C3", oscuro: "#164F45" },
  panda: { claro: "#9BE07A", oscuro: "#24491A" },
};
/* La cadena entera (9-dic: entró «Facultad» antes de la mascota). */
/* «Política» y no «Autorización»: con cuatro tramos, a 320 la palabra larga se cortaba en «AUTORIZA…». */
const TRAMOS = ["Política", "Apodo", "Facultad", "Mascota"];
const TITULOS = ["¿Quién te va a acompañar?", "Elige su color", "¿Cómo se va a llamar?"];

/* El mismo relleno que el diálogo (AuthDialog): el paso pinta la tarjeta entera. */
const RELLENO = "clamp(22px, 4vw, 30px)";

const ESTILO = `
.fae-msc{transition:background-color .35s ease}
.fae-msc-flota{animation:fae-msc-flota 2.6s ease-in-out infinite}
@keyframes fae-msc-flota{50%{transform:translateY(-6px)}}
.fae-msc-flecha:focus-visible,.fae-msc-punto:focus-visible,.fae-msc-sw:focus-visible,.fae-msc-boton:focus-visible{outline:3px solid #fff;outline-offset:2px}
@media (prefers-reduced-motion: reduce){
  .fae-msc,.fae-msc-flota{animation:none;transition:none}
  .fae-msc-flota > div{transition:none !important}
}
`;

/* Pantallas bajas (320x568 y parecidas): la mascota baja de tamaño para que todo quepa sin bajar. */
function useBaja() {
  const consulta = "(max-height: 700px)";
  const [baja, setBaja] = useState(() => typeof window !== "undefined" && window.matchMedia?.(consulta).matches);
  useEffect(() => {
    const m = window.matchMedia?.(consulta);
    if (!m) return undefined;
    const al = () => setBaja(m.matches);
    m.addEventListener?.("change", al);
    return () => m.removeEventListener?.("change", al);
  }, []);
  return baja;
}

export default function MascotaStep() {
  const { elegirMascota, cerrarSesion } = useAuth();
  const [paso, setPaso] = useState(0);
  const [indice, setIndice] = useState(0);
  const [color, setColor] = useState("natural");
  const [nombre, setNombre] = useState("");
  const [error, setError] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const toque = useRef(null);
  const campo = useRef(null);
  const baja = useBaja();
  /*
   * EL ALTO NO SALTA. Al pasar de «Animal» a «Color» el contenido es más
   * corto y la tarjeta (centrada en el velo) se encogía y movía 16 px de golpe
   * a 320 px. Se guarda el alto del primer paso como mínimo de los demás.
   */
  const raiz = useRef(null);
  const [minAlto, setMinAlto] = useState(0);
  useLayoutEffect(() => {
    if (paso === 0 && raiz.current) setMinAlto(raiz.current.offsetHeight);
  }, [paso, baja]);

  const especie = ESPECIES[indice];
  const tono = TONO[especie.id] ?? TONO.perro;
  const limpio = nombre.trim();
  const listo = limpio.length >= 1 && limpio.length <= NOMBRE_MAX;
  const razas = razasDe(especie.id, color);
  const raza = razas.find((r) => r.id === color);
  const capas = [
    ...ESPECIES.map((e) => [e.id, "natural"]),
    ...razas.filter((r) => r.id !== "natural").map((r) => [especie.id, r.id]),
  ];

  useEffect(() => {
    if (paso === 2) campo.current?.focus({ preventScroll: true });
  }, [paso]);

  const mover = (delta) => {
    setIndice((i) => (i + delta + ESPECIES.length) % ESPECIES.length);
    setColor("natural");
    setError(null);
  };
  const ir = (i) => {
    if (i === indice) return;
    setIndice(i);
    setColor("natural");
  };

  /* Deslizar con el dedo cambia de animal (solo en el primer paso). */
  const alBajar = (e) => { if (paso === 0) toque.current = e.clientX; };
  const alSubir = (e) => {
    if (toque.current == null) return;
    const dx = e.clientX - toque.current;
    toque.current = null;
    if (Math.abs(dx) > 40) mover(dx < 0 ? 1 : -1);
  };

  const enviar = async () => {
    if (!listo || enviando) return;
    setEnviando(true);
    setError(null);
    const { error: err } = await elegirMascota(especie.id, limpio, color);
    if (err) setError(err);
    setEnviando(false);
  };

  const principal = () => (paso < 2 ? setPaso(paso + 1) : enviar());
  const activo = paso < 2 || (listo && !enviando);
  const textoBoton = paso === 0
    ? `¡Este! Elegir ${especie.nombre.toLowerCase()}`
    : paso === 1
      ? "Seguir"
      : enviando ? "Guardando…" : listo ? `Crear a ${limpio}` : "Crear mi mascota";
  const tamano = baja ? 124 : 176;

  return (
    <div
      ref={raiz}
      className="fae-msc"
      data-paso-mascota={paso + 1}
      style={{
        minHeight: paso === 0 ? undefined : `${minAlto}px`, boxSizing: "border-box",
        margin: `calc(-1 * ${RELLENO})`,
        padding: `${RELLENO} ${RELLENO} calc(${RELLENO} - 6px)`,
        borderRadius: "19px",
        backgroundColor: tono.oscuro,
        backgroundImage: `radial-gradient(85% 55% at 50% 45%, ${tono.claro}8C, transparent 70%)`,
        color: FAE.text,
        display: "flex", flexDirection: "column", gap: baja ? "10px" : "14px",
      }}
    >
      <style>{ESTILO}</style>


      {/* La barra de toda la cadena del primer ingreso; el último tramo avanza con los sub-pasos. */}
      <div aria-label={`Paso 4 de 4: Mascota (${paso + 1} de 3)`} role="img" style={{ display: "flex", gap: "6px" }}>
        {TRAMOS.map((t, k) => {
          const lleno = k < 3 ? 1 : (paso + 1) / 3;
          return (
            <div key={t} style={{ flex: 1, minWidth: 0 }}>
              <div style={{ height: "6px", borderRadius: "9px", background: "rgba(255,255,255,0.25)", overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${lleno * 100}%`, background: "#fff", borderRadius: "9px", transition: "width .3s ease" }} />
              </div>
              <div style={{ fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "clamp(9.5px, 2.9vw, 10.5px)", letterSpacing: ".03em", textTransform: "uppercase", marginTop: "6px", color: k === 3 ? "#fff" : "rgba(255,255,255,0.7)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {t}
              </div>
            </div>
          );
        })}
      </div>

      <h2 style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: baja ? "22px" : "25px", lineHeight: 1.15, letterSpacing: "-0.02em", margin: "2px 0 0", color: "#fff" }}>
        {TITULOS[paso]}
      </h2>

      {/* El escenario: la mascota en grande. En el paso 1 se desliza para cambiar de animal. */}
      <div
        onPointerDown={alBajar}
        onPointerUp={alSubir}
        onPointerCancel={() => { toque.current = null; }}
        /* marginTop: al flotar, la mascota sube por encima de su caja; a 320 rozaba el título (3.ª ronda). */
        style={{ position: "relative", display: "grid", placeItems: "center", height: `${tamano + 22}px`, marginTop: baja ? "14px" : "8px", touchAction: paso === 0 ? "pan-y" : "auto", userSelect: "none" }}
      >
        <div aria-hidden="true" style={{ position: "absolute", width: `${tamano + 34}px`, height: `${tamano + 34}px`, borderRadius: "50%", background: "rgba(255,255,255,0.16)", border: "3px dashed rgba(255,255,255,0.35)" }} />
        {/*
          * CAPAS, NO REEMPLAZO (3.ª técnica, tras dos rondas NO PASA). Cada
          * mascota es un SVG con piezas de imagen: si se cambia en el sitio,
          * el navegador vuelve a decodificar las piezas y queda 1-2 cuadros
          * con el círculo vacío, aun con caché. Aquí todas las que se pueden
          * elegir (los 7 animales y los colores del elegido) quedan montadas
          * una encima de otra y solo cambia la opacidad: la nueva aparece
          * mientras la vieja se va, nunca hay hueco. Las ocultas van quietas.
          */}
        <div className="fae-msc-flota" style={{ position: "relative", width: `${tamano}px`, height: `${Math.round((tamano * 150) / 140)}px` }}>
          {capas.map(([esp, pal]) => {
            const sel = esp === especie.id && pal === color;
            return (
              <div
                key={`${esp}-${pal}`}
                aria-hidden={!sel}
                style={{ position: "absolute", inset: 0, opacity: sel ? 1 : 0, transform: sel ? "none" : "scale(0.94)", transition: "opacity .22s ease, transform .22s ease", pointerEvents: "none" }}
              >
                <Mascota especie={esp} paleta={pal} tamano={tamano} animo={sel ? "feliz" : "quieta"} encuadre="cuerpo" titulo={sel ? especie.nombre : undefined} />
              </div>
            );
          })}
        </div>
        {paso === 0 && [-1, 1].map((d) => (
          <button
            key={d}
            type="button"
            className="fae-msc-flecha"
            onClick={() => mover(d)}
            aria-label={d < 0 ? "Animal anterior" : "Animal siguiente"}
            style={{
              position: "absolute", top: "50%", transform: "translateY(-50%)", [d < 0 ? "left" : "right"]: "0",
              width: "44px", height: "44px", borderRadius: "999px", border: "none", cursor: "pointer",
              background: "#fff", color: tono.oscuro, fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: "26px", lineHeight: 1,
              boxShadow: `0 4px 0 rgba(0,0,0,0.25)`, display: "grid", placeItems: "center", paddingBottom: "3px",
            }}
          >
            {d < 0 ? "‹" : "›"}
          </button>
        ))}
      </div>

      {/* Zona de alto fijo bajo la mascota: así la tarjeta no salta al pasar de un paso a otro.
          El alto cabe las dos filas de colores del animal que más tiene (el perro, 11). */}
      <div style={{ flex: "1 0 auto", minHeight: baja ? "98px" : "126px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "8px" }}>
      {paso === 0 && (
        <>
          <div style={{ textAlign: "center" }} aria-live="polite">
            <div style={{ fontFamily: "Sora, sans-serif", fontWeight: 800, fontSize: "24px", color: "#fff" }}>{especie.nombre}</div>
            <span style={{ display: "inline-block", marginTop: "4px", padding: "4px 12px", borderRadius: "999px", background: "#fff", color: tono.oscuro, fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "13px" }}>
              ✦ {especie.rasgo}
            </span>
          </div>
          <div role="group" aria-label="Animales" style={{ display: "flex", justifyContent: "center", gap: "2px" }}>
            {ESPECIES.map((e, k) => (
              <button
                key={e.id}
                type="button"
                className="fae-msc-punto"
                onClick={() => ir(k)}
                aria-label={e.nombre}
                aria-pressed={k === indice}
                style={{ width: k === indice ? "34px" : "24px", height: "24px", padding: 0, border: "none", background: "transparent", cursor: "pointer", display: "grid", placeItems: "center" }}
              >
                <span style={{ display: "block", width: k === indice ? "22px" : "8px", height: "8px", borderRadius: "9px", background: k === indice ? "#fff" : "rgba(255,255,255,0.45)", transition: "width .2s ease" }} />
              </button>
            ))}
          </div>
        </>
      )}

      {paso === 1 && (
        <div>
          <div style={{ textAlign: "center", fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "16px", color: "#fff", marginBottom: "10px" }} aria-live="polite">
            {raza?.nombre ?? "Natural"}
          </div>
          <div role="radiogroup" aria-label="Color de tu mascota" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: baja ? "6px" : "10px" }}>
            {razas.map((p) => {
              const sel = color === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={sel}
                  aria-label={p.nombre}
                  title={`${p.nombre} · ${p.detalle}`}
                  className="fae-msc-sw"
                  onClick={() => setColor(p.id)}
                  style={{
                    width: baja ? "30px" : "40px", height: baja ? "30px" : "40px", borderRadius: "999px", cursor: "pointer", padding: 0,
                    background: p.muestra,
                    border: sel ? "3px solid #fff" : "3px solid rgba(255,255,255,0.3)",
                    boxShadow: sel ? `0 0 0 3px ${FAE.teal}` : "none",
                  }}
                />
              );
            })}
          </div>
        </div>
      )}

      {paso === 2 && (
        <div>
          <label htmlFor="paso-mascota-nombre" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
            Nombre de tu mascota
          </label>
          <input
            id="paso-mascota-nombre"
            ref={campo}
            value={nombre}
            onChange={(e) => { setNombre(e.target.value); setError(null); }}
            onKeyDown={(e) => e.key === "Enter" && enviar()}
            placeholder="Escribe su nombre"
            maxLength={NOMBRE_MAX}
            autoComplete="off"
            style={{
              width: "100%", boxSizing: "border-box", padding: "13px 14px", borderRadius: "14px",
              background: "#fff", color: tono.oscuro, fontSize: "19px", fontWeight: 800, textAlign: "center",
              fontFamily: "Sora, sans-serif", border: `3px solid ${error ? FAE.coral : "#fff"}`, outline: "none",
            }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", gap: "12px", margin: "7px 4px 0" }}>
            <span role={error ? "alert" : undefined} style={{ fontSize: "12.5px", color: error ? "#FFD2C6" : "rgba(255,255,255,0.75)" }}>
              {error || `Hasta ${NOMBRE_MAX} caracteres.`}
            </span>
            <span style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.75)" }}>{limpio.length}/{NOMBRE_MAX}</span>
          </div>
        </div>
      )}

      </div>

      {/* El botón principal de toda la cadena (acordado con la SIC): píldora teal de 48 px. */}
      <button
        type="button"
        className="fae-msc-boton"
        onClick={principal}
        disabled={!activo}
        style={{
          width: "100%", minHeight: "48px", fontFamily: "Sora, sans-serif", fontSize: "15px", fontWeight: 700,
          padding: "12px 16px", borderRadius: "999px", border: "none", marginTop: "2px",
          cursor: activo ? "pointer" : "default",
          backgroundColor: activo ? FAE.teal : "rgba(255,255,255,0.1)",
          color: activo ? "#06202A" : "rgba(255,255,255,0.45)",
          boxShadow: activo ? "0 4px 0 rgba(0,0,0,0.25)" : "none",
        }}
      >
        {textoBoton}
      </button>

      <div style={{ display: "flex", justifyContent: paso > 0 ? "space-between" : "center", alignItems: "center" }}>
        {paso > 0 && (
          <button
            type="button"
            onClick={() => setPaso(paso - 1)}
            style={{ minHeight: "44px", padding: "0 8px", fontFamily: "Sora, sans-serif", fontWeight: 600, fontSize: "14px", color: "#fff", background: "transparent", border: "none", cursor: "pointer" }}
          >
            ‹ Atrás
          </button>
        )}
        <button
          type="button"
          onClick={cerrarSesion}
          style={{ minHeight: "44px", padding: "0 8px", fontFamily: "Inter, sans-serif", fontSize: "12.5px", color: "rgba(255,255,255,0.7)", background: "transparent", border: "none", cursor: "pointer", textDecoration: "underline" }}
        >
          Cancelar y salir
        </button>
      </div>
    </div>
  );
}
