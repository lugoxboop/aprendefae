import { useEffect } from "react";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist/700.css";
import "@fontsource/geist-mono/500.css";
import { X } from "lucide-react";
import { useAuth } from "../../auth/AuthProvider.jsx";
import { useAccesoDocente } from "../../docente/useAccesoDocente.js";
import IngresoPaso from "./IngresoPaso.jsx";
import AutorizacionPaso from "./AutorizacionPaso.jsx";
import NicknameStep from "./NicknameStep.jsx";
import MascotaStep from "./MascotaStep.jsx";
import FacultadPaso from "./FacultadPaso.jsx";

/*
 * Diálogo de cuenta. Aparece solo cuando algo necesita guardarse o mirar datos
 * propios, nunca al cargar el sitio.
 *
 * Tiene dos estados: pedir el login, y —si es el primer ingreso— pedir el
 * apodo. El paso de apodo no se puede cerrar: mientras no haya perfil, la
 * cuenta está a medio crear.
 */
export default function AuthDialog() {
  const { motivoLogin, necesitaAutorizacion, necesitaApodo, necesitaFacultad, necesitaMascota, cerrarDialogo } = useAuth();
  const acceso = useAccesoDocente();

  /*
   * La mascota es cosa de estudiantes: a un docente no se le fuerza a crear una.
   * Mientras no se sabe si lo es (`pendiente`) tampoco se muestra —el mismo
   * defecto seguro que usa el atajo del panel: ante la duda, nada—.
   */
  /*
   * La facultad (0182) va antes que la mascota, con el mismo resguardo: un
   * docente no es de una facultad de estudiantes y no se le pregunta.
   */
  const pedirFacultad = Boolean(necesitaFacultad) && !acceso.esDocente && !acceso.pendiente;
  const pedirMascota = necesitaMascota && !pedirFacultad && !acceso.esDocente && !acceso.pendiente;
  /* La autorización de datos (Ley 1581) va antes que todo, docentes incluidos. */
  const pedirAutorizacion = Boolean(necesitaAutorizacion);

  const abierto = pedirAutorizacion || necesitaApodo || pedirFacultad || pedirMascota || motivoLogin !== null;
  /* Ni el apodo ni la mascota se pueden cerrar: la cuenta está a medio crear. */
  const puedeCerrar = !pedirAutorizacion && !necesitaApodo && !pedirFacultad && !pedirMascota;

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e) => { if (e.key === "Escape" && puedeCerrar) cerrarDialogo(); };
    window.addEventListener("keydown", onKey);
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previo;
    };
  }, [abierto, puedeCerrar, cerrarDialogo]);

  if (!abierto) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-mv-velo
      aria-label={pedirAutorizacion ? "Política de privacidad" : necesitaApodo ? "Elige tu apodo" : pedirFacultad ? "Elige tu facultad" : pedirMascota ? "Elige tu mascota" : "Iniciar sesión"}
      onClick={() => puedeCerrar && cerrarDialogo()}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        /*
         * EL VELO SE DESPLAZA (3-dic, «no es posible ingresar»).
         *
         * Antes centraba la tarjeta con align-items: center y sin overflow: si
         * la tarjeta era más alta que la pantalla (el paso de la mascota mide
         * más de 1.000 px), se cortaba por arriba Y por abajo, el cuerpo tiene
         * overflow: hidden mientras el diálogo está abierto, y el botón
         * «Crear mi mascota» quedaba inalcanzable a 320, 375 y 1280x720.
         * Ahora el velo es el que se desplaza y la tarjeta se centra con
         * margin: auto, que centra si cabe y, si no, arranca arriba.
         */
        display: "flex",
        overflowY: "auto",
        overscrollBehavior: "contain",
        WebkitOverflowScrolling: "touch",
        padding: "clamp(12px, 4vw, 24px)",
        /* Planck (9-dic, Mateo: «toda la entrada con la estética nueva»): grafito, no marino. */
        background: "rgba(10,12,16,0.8)",
        backdropFilter: "blur(6px)",
        WebkitBackdropFilter: "blur(6px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        /* Se abre con anticipación y lo de adentro llega en fila (movimiento.css, «Ventanas»). */
        data-mv-ventana
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "420px",
          margin: "auto",
          flexShrink: 0,
          boxSizing: "border-box",
          borderRadius: "20px",
          background: "#1B1E24",
          border: "1px solid #3A3F49",
          padding: "clamp(22px, 4vw, 30px)",
          fontFamily: "Geist, Inter, system-ui, sans-serif",
          WebkitFontSmoothing: "antialiased",
          boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
        }}
      >
        {puedeCerrar && (
          <button
            type="button"
            onClick={cerrarDialogo}
            aria-label="Cerrar"
            /* El blanco de toque sube a 44 px sin agrandar el dibujo (global.css). */
            className="fae-logo-boton"
            style={{
              position: "absolute", top: "14px", right: "14px",
              display: "flex", alignItems: "center", justifyContent: "center",
              width: "30px", height: "30px", borderRadius: "999px",
              background: "rgba(248,249,250,0.06)", border: "none", cursor: "pointer",
            }}
          >
            <X size={16} color="rgba(248,249,250,0.6)" />
          </button>
        )}

        {pedirAutorizacion ? (
          <AutorizacionPaso />
        ) : necesitaApodo ? (
          <NicknameStep />
        ) : pedirFacultad ? (
          <FacultadPaso />
        ) : pedirMascota ? (
          <MascotaStep />
        ) : (
          <IngresoPaso motivo={motivoLogin} puedeCerrar={puedeCerrar} />
        )}
      </div>
    </div>
  );
}
