import { SelectorFacultadEnPagina } from "./SelectorFacultad.jsx";
import { ArrowRight } from "lucide-react";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist/700.css";
import "@fontsource/geist-mono/500.css";
import { useAuth } from "../../auth/AuthProvider.jsx";
import { facultadesDelRegistro } from "../../facultades/facultades.js";
import { equipoVe } from "../../materias/registro.js";

/*
 * LA PORTADA DE PLANCK (9-dic-2026, pedido de Mateo; dirección A · Cuanto).
 *
 * Es lo primero que ve en planck.com.co quien no ha entrado: la marca, una
 * frase y dos caminos —Crear cuenta e Ingresar—. Los dos abren el mismo
 * ingreso con Google (con la casilla de la política, IngresoPaso); la
 * diferencia es solo de palabras: quien crea cuenta sigue luego con apodo,
 * FACULTAD y mascota, y quien ya tenía cuenta entra directo a su hub.
 *
 * Pantalla entera en Planck: Geist sobre grafito, el azul solo en la acción
 * y en el cuanto (marca-planck.md). Movimiento: una sola entrada, la de la
 * cuadrícula del logo, casilla por casilla; nada en bucle, y con «reducir
 * movimiento» aparece quieta.
 */
const ESTILO = `
.pl-ent { min-height: 100vh; min-height: 100dvh; background: #121418; color: #F4F5F7; position: relative; overflow: hidden;
  display: flex; flex-direction: column; font-family: Geist, Inter, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.pl-ent-trama { position: absolute; inset: 0; pointer-events: none;
  background-image: linear-gradient(#1B1E24 1px, transparent 1px), linear-gradient(90deg, #1B1E24 1px, transparent 1px);
  background-size: 44px 44px;
  -webkit-mask-image: radial-gradient(70% 60% at 50% 40%, #000 20%, transparent 75%);
  mask-image: radial-gradient(70% 60% at 50% 40%, #000 20%, transparent 75%); }
.pl-ent-cab { position: relative; display: flex; justify-content: space-between; align-items: center; padding: 20px clamp(20px, 5vw, 48px); }
.pl-ent-logo { height: clamp(24px, 6.5vw, 30px); width: auto; display: block; }
.pl-mono { font-family: "Geist Mono", ui-monospace, monospace; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; }
.pl-ent-main { position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center;
  text-align: center; padding: 8px 20px 28px; }
.pl-ent-cuad { display: grid; grid-template-columns: repeat(3, var(--t)); gap: var(--g); --t: clamp(20px, 6vw, 30px); --g: clamp(6px, 1.9vw, 9px); }
.pl-ent-cuad span { width: var(--t); height: var(--t); border-radius: 3px; background: #F4F5F7;
  animation: pl-ent-casilla .28s cubic-bezier(.3,.9,.4,1) both; animation-delay: calc(var(--i) * 45ms + 120ms); }
.pl-ent-cuad span[data-fila="1"] { background: #262A32; }
.pl-ent-cuad span[data-cuanto] { background: #6F86FF; animation-delay: 620ms; }
@keyframes pl-ent-casilla { from { opacity: 0; transform: scale(.6); } to { opacity: 1; transform: none; } }
.pl-ent-sube { animation: pl-ent-sube .28s cubic-bezier(.3,.9,.4,1) both; }
@keyframes pl-ent-sube { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.pl-ent-h1 { font-weight: 700; letter-spacing: -0.045em; line-height: 1.02; margin: 0; font-size: clamp(34px, 10.6vw, 76px); max-width: 760px; text-wrap: balance; }
.pl-ent-sub { font-size: clamp(15.5px, 4.2vw, 19px); line-height: 1.5; color: #B6BBC5; max-width: 520px; margin: 18px 0 30px; text-wrap: pretty; }
.pl-ent-acciones { display: flex; flex-direction: column; gap: 12px; width: 100%; max-width: 360px; }
.pl-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 0 24px; width: 100%;
  border-radius: 12px; font: 600 16px Geist, Inter, sans-serif; cursor: pointer; border: none;
  transition: background-color .2s ease, border-color .2s ease, transform .2s cubic-bezier(.3,.9,.4,1); }
.pl-btn:active { transform: scale(.98); }
.pl-btn:focus-visible { outline: 2px solid #F4F5F7; outline-offset: 3px; }
.pl-btn-pri { background: #6F86FF; color: #121418; }
.pl-btn-pri:hover { background: #8A9CFF; }
.pl-btn-sec { background: transparent; color: #F4F5F7; border: 1px solid #3A3F49; }
.pl-btn-sec:hover { border-color: #6B7280; }
.pl-g { width: 22px; height: 22px; border-radius: 50%; background: #fff; display: inline-flex; align-items: center; justify-content: center; flex: 0 0 auto; }
.pl-ent-facs { margin-top: 30px; display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; list-style: none; padding: 0; }
.pl-ent-facs li { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; border-radius: 999px; border: 1px solid #3A3F49; font-size: 13px; color: #B6BBC5; }
.pl-ent-pie { position: relative; padding: 0 20px 22px; text-align: center; font-size: 12.5px; color: #8E94A0; }
.pl-ent-pie a { color: #B6BBC5; text-underline-offset: 2px; }
@media (min-width: 720px) {
  .pl-ent-cab { padding-top: 28px; }
  .pl-ent-main { padding: 0 48px 48px; }
  .pl-ent-sub { margin: 24px 0 40px; }
  .pl-ent-acciones { flex-direction: row; max-width: 520px; }
  .pl-ent-facs { margin-top: 46px; }
}
@media (max-height: 620px) and (max-width: 719px) {
  .pl-ent-cab { padding-top: 14px; padding-bottom: 6px; }
  .pl-ent-sub { margin: 12px 0 20px; }
  .pl-ent-facs { margin-top: 20px; }
  .pl-mono.pl-ent-ceja { margin: 16px 0 10px !important; }
}
@media (prefers-reduced-motion: reduce) {
  .pl-ent-cuad span, .pl-ent-sube { animation: none; }
  .pl-btn { transition: none; }
}
`;

function GoogleG() {
  return (
    <span className="pl-g" aria-hidden="true">
      <svg width="13" height="13" viewBox="0 0 48 48">
        <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6C43.6 38 46.5 31.9 46.5 24.5z" />
        <path fill="#FBBC05" d="M10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.1z" />
        <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.1 1.4-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
      </svg>
    </span>
  );
}

export default function EntradaPlanck() {
  const { pedirCuenta } = useAuth();

  return (
    <div className="pl-ent" data-entrada-planck>
      <style>{ESTILO}</style>
      <div className="pl-ent-trama" aria-hidden="true" />

      <header className="pl-ent-cab">
        <img className="pl-ent-logo" src="/planck/planck-logo-oscuro.svg" alt="planck" width="348" height="94" />
        <span className="pl-mono" style={{ fontSize: 11, color: "#8E94A0" }}>Externado · 2026</span>
      </header>

      <SelectorFacultadEnPagina style={{ position: "relative", padding: "0 20px 8px" }} />
      <main className="pl-ent-main">
        <div className="pl-ent-cuad" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} style={{ "--i": i }} data-fila={Math.floor(i / 3) + 1} data-cuanto={i === 8 ? "" : undefined} />
          ))}
        </div>

        <p className="pl-mono pl-ent-ceja pl-ent-sube" style={{ fontSize: 12, color: "#6F86FF", margin: "26px 0 14px", animationDelay: "200ms" }}>
          Aprende tu carrera
        </p>
        <h1 className="pl-ent-h1 pl-ent-sube" style={{ animationDelay: "260ms" }}>
          Un poco cada día.<br /><span style={{ color: "#8E94A0" }}>Todo el semestre.</span>
        </h1>
        <p className="pl-ent-sub pl-ent-sube" style={{ animationDelay: "320ms" }}>
          Clases cortas, repaso diario y una mascota que te acompaña. Hecho para tu facultad.
        </p>

        <div className="pl-ent-acciones pl-ent-sube" style={{ animationDelay: "380ms" }}>
          <button type="button" className="pl-btn pl-btn-pri" data-accion="crear" onClick={() => pedirCuenta("crear tu cuenta")}>
            Crear cuenta <ArrowRight size={18} aria-hidden="true" />
          </button>
          <button type="button" className="pl-btn pl-btn-sec" data-accion="ingresar" onClick={() => pedirCuenta("seguir donde ibas")}>
            <GoogleG /> Ingresar
          </button>
        </div>

        <ul className="pl-ent-facs pl-ent-sube" aria-label="Facultades" style={{ animationDelay: "440ms" }}>
          {facultadesDelRegistro(equipoVe()).map((f) => (
            <li key={f.id}>
              <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 2, background: f.tono }} /> {f.nombre}
            </li>
          ))}
        </ul>
      </main>

      <footer className="pl-ent-pie">
        <a href="/privacidad">Política de privacidad</a>
      </footer>
    </div>
  );
}
