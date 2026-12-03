import { useEffect } from "react";
import { X } from "lucide-react";
import { FAE } from "../../theme.js";
import { useAuth } from "../../auth/AuthProvider.jsx";
import { useAccesoDocente } from "../../docente/useAccesoDocente.js";
import GoogleSignInButton from "./GoogleSignInButton.jsx";
import NicknameStep from "./NicknameStep.jsx";
import MascotaStep from "./MascotaStep.jsx";

/*
 * Diálogo de cuenta. Aparece solo cuando algo necesita guardarse o mirar datos
 * propios, nunca al cargar el sitio.
 *
 * Tiene dos estados: pedir el login, y —si es el primer ingreso— pedir el
 * apodo. El paso de apodo no se puede cerrar: mientras no haya perfil, la
 * cuenta está a medio crear.
 */
export default function AuthDialog() {
  const { motivoLogin, necesitaApodo, necesitaMascota, cerrarDialogo } = useAuth();
  const acceso = useAccesoDocente();

  /*
   * La mascota es cosa de estudiantes: a un docente no se le fuerza a crear una.
   * Mientras no se sabe si lo es (`pendiente`) tampoco se muestra —el mismo
   * defecto seguro que usa el atajo del panel: ante la duda, nada—.
   */
  const pedirMascota = necesitaMascota && !acceso.esDocente && !acceso.pendiente;

  const abierto = necesitaApodo || pedirMascota || motivoLogin !== null;
  /* Ni el apodo ni la mascota se pueden cerrar: la cuenta está a medio crear. */
  const puedeCerrar = !necesitaApodo && !pedirMascota;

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
      aria-label={necesitaApodo ? "Elige tu apodo" : pedirMascota ? "Elige tu mascota" : "Iniciar sesión"}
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
        background: "rgba(10,20,34,0.78)",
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
          background: "#16233A",
          border: "1px solid rgba(248,249,250,0.14)",
          padding: "clamp(22px, 4vw, 30px)",
          fontFamily: "Inter, sans-serif",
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

        {necesitaApodo ? (
          <NicknameStep />
        ) : pedirMascota ? (
          <MascotaStep />
        ) : (
          <>
            <h2
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 700,
                fontSize: "22px",
                letterSpacing: "-0.025em",
                margin: "0 0 8px",
                color: FAE.text,
                /*
                 * EL HUECO DE LA X, RESERVADO.
                 *
                 * El botón de cerrar flota en `absolute` sobre la esquina, así
                 * que no empuja al título: lo tapa. Medido a 320 px, el
                 * diálogo deja 276 px útiles y «Entra para guardar tus FP»
                 * ocupa 256 — se metía 24 px por debajo de la X. Con el hueco
                 * reservado, el título parte antes de llegar.
                 *
                 * Solo cuando hay X: sin ella, reservar el hueco dejaría el
                 * título descolgado sin razón.
                 */
                paddingRight: puedeCerrar ? "44px" : undefined,
              }}
            >
              Entra para {motivoLogin}
            </h2>
            <p style={{ fontSize: "14.5px", lineHeight: 1.55, color: "rgba(248,249,250,0.65)", margin: "0 0 22px" }}>
              Puedes seguir explorando sin cuenta. La necesitas solo para que tu progreso quede guardado.
            </p>

            <div style={{ display: "flex", justifyContent: "center" }}>
              <GoogleSignInButton />
            </div>

            <p style={{ fontSize: "12px", lineHeight: 1.5, color: "rgba(248,249,250,0.4)", margin: "20px 0 0", textAlign: "center" }}>
              Al entrar aceptas nuestra{" "}
              <a href="/privacidad" style={{ color: "rgba(248,249,250,0.6)" }}>política de privacidad</a>.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
