import { useId, useRef, useState } from "react";
import { BookmarkCheck, Flame, Users, ShieldCheck } from "lucide-react";
import { FAE } from "../../theme.js";
import Mascota from "../Mascota.jsx";
import GoogleSignInButton from "./GoogleSignInButton.jsx";
import { hayAceptacionPrevia, marcarAceptacionPrevia } from "../../auth/autorizacion.js";

/*
 * LA PANTALLA DE INGRESO (3-dic-2026, pedido de Mateo: «la de ahora era del
 * plan piloto, hay que mejorarla» + «al ingresar se acepta la política»).
 *
 * Tres cosas nuevas, y por qué:
 *
 *   1. LA ESCENA. Tres mascotas reciben al estudiante: lo primero que ve es
 *      lo que gana al entrar, no un formulario.
 *
 *   2. LA CASILLA DE AUTORIZACIÓN (Ley 1581). Va SIN marcar: la ley pide
 *      autorización expresa, y una casilla premarcada o un «al entrar
 *      aceptas» es aceptación pasiva. La marca viaja a sessionStorage y el
 *      AuthProvider la registra en el servidor al volver de Google
 *      (src/auth/autorizacion.js, migración 0181).
 *
 *   3. GOOGLE NO SE CARGA HASTA QUE SE ACEPTA. El botón oficial de Google
 *      descarga un script de accounts.google.com, y con él Google ve la
 *      visita. Antes de marcar la casilla se pinta un botón propio, igual de
 *      alto (no hay salto al cambiar), que al tocarlo explica qué falta y
 *      lleva el foco a la casilla. Nada sale hacia Google antes del «sí».
 */

const ESTILO = `
.fae-ing-escena {
  position: relative; height: 112px; margin: 0 0 18px; border-radius: 16px; overflow: hidden;
  background:
    radial-gradient(120% 90% at 50% 120%, rgba(42,157,143,0.55), rgba(42,157,143,0) 60%),
    linear-gradient(180deg, #1D3557 0%, #18304F 100%);
  border: 1px solid rgba(248,249,250,0.10);
}
.fae-ing-escena[data-con-x] { margin-top: 26px; }
.fae-ing-escena::after {
  content: ""; position: absolute; left: 12%; right: 12%; bottom: 10px; height: 14px; border-radius: 50%;
  background: rgba(6,18,32,0.45); filter: blur(4px);
}
.fae-ing-fila { position: absolute; inset: auto 0 6px 0; display: flex; justify-content: center; align-items: flex-end; gap: 2px; z-index: 1; }
@media (max-width: 360px), (max-height: 620px) {
  .fae-ing-escena { height: 90px; margin-bottom: 12px; }
  .fae-ing-escena[data-con-x] { margin-top: 22px; }
  .fae-ing-fila { transform: scale(.82); transform-origin: 50% 100%; }
  .fae-ing-ventajas { margin-bottom: 14px; gap: 6px; }
  .fae-ing-ventajas li { padding: 8px 2px; gap: 4px; }
  .fae-ing-acepto { padding: 12px; margin-bottom: 10px; }
  .fae-ing-titulo { font-size: 20px !important; }
  .fae-ing-sub { margin-bottom: 12px !important; font-size: 14px !important; }
}
.fae-ing-titulo { text-wrap: balance; }
.fae-ing-chispa { position: absolute; width: 6px; height: 6px; border-radius: 50%; background: ${FAE.ambar}; opacity: .7; }
.fae-ing-ventajas { list-style: none; padding: 0; margin: 0 0 18px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.fae-ing-ventajas li {
  display: flex; flex-direction: column; align-items: center; gap: 6px; text-align: center;
  padding: 10px 4px; border-radius: 12px; background: rgba(248,249,250,0.05); border: 1px solid rgba(248,249,250,0.08);
  font-size: 12.5px; line-height: 1.25; font-weight: 600; color: rgba(248,249,250,0.85);
}
.fae-ing-acepto {
  display: flex; gap: 12px; align-items: flex-start; padding: 14px; border-radius: 14px; margin: 0 0 12px;
  background: rgba(248,249,250,0.04); border: 1.5px solid rgba(248,249,250,0.16);
  transition: border-color .2s ease, background-color .2s ease;
}
.fae-ing-acepto[data-marcado="true"] { border-color: rgba(42,157,143,0.85); background: rgba(42,157,143,0.10); }
.fae-ing-acepto[data-aviso="true"] { border-color: ${FAE.ambar}; animation: fae-ing-llamar .5s ease 1; }
@keyframes fae-ing-llamar { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-5px); } 75% { transform: translateX(5px); } }
@media (prefers-reduced-motion: reduce) { .fae-ing-acepto[data-aviso="true"] { animation: none; } }
.fae-ing-casilla {
  flex: 0 0 auto; width: 22px; height: 22px; margin: 1px 0 0; accent-color: ${FAE.teal}; cursor: pointer;
}
.fae-ing-casilla:focus-visible { outline: 2px solid ${FAE.ambar}; outline-offset: 3px; }
.fae-ing-acepto label { font-size: 14px; line-height: 1.45; color: rgba(248,249,250,0.9); cursor: pointer; }
.fae-ing-acepto a { color: #7FD6CB; font-weight: 600; text-underline-offset: 2px; white-space: nowrap; }
.fae-ing-oculto { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.fae-ing-boton {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 44px; padding: 0 20px;
  border-radius: 999px; border: 1px solid rgba(248,249,250,0.22); background: rgba(248,249,250,0.06);
  color: rgba(248,249,250,0.62); font-family: Sora, sans-serif; font-size: 14px; font-weight: 600; cursor: pointer;
}
.fae-ing-boton:focus-visible { outline: 2px solid ${FAE.ambar}; outline-offset: 3px; }
.fae-ing-g { width: 20px; height: 20px; border-radius: 50%; background: rgba(248,249,250,0.9); display: inline-flex; align-items: center; justify-content: center; }
`;

/* La G de Google, en gris: es un botón todavía sin vida, no el oficial. */
function GApagada() {
  return (
    <span className="fae-ing-g" aria-hidden="true">
      <svg width="12" height="12" viewBox="0 0 48 48">
        <path fill="#5f6368" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.6 13.3l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5zm22.5 15c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6C43.6 38 46.5 31.9 46.5 24.5zM10.5 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C.9 16.6 0 20.2 0 24s.9 7.4 2.6 10.7l7.9-6.1zM24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.1 1.4-4.9 2.3-8.2 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
      </svg>
    </span>
  );
}

export default function IngresoPaso({ motivo, puedeCerrar = true }) {
  const id = useId();
  const casilla = useRef(null);
  const [acepta, setAcepta] = useState(() => hayAceptacionPrevia());
  /* aviso = el sacudón de la tarjeta (dura medio segundo); pidio = el texto, que se queda hasta marcar. */
  const [aviso, setAviso] = useState(false);
  const [pidio, setPidio] = useState(false);

  const cambiar = (e) => {
    const si = e.target.checked;
    setAcepta(si);
    setAviso(false);
    setPidio(false);
    marcarAceptacionPrevia(si);
  };

  const pedirCasilla = () => {
    setPidio(true);
    setAviso(false);
    /* Se quita y se vuelve a poner para que el aviso se repita en cada toque. */
    requestAnimationFrame(() => setAviso(true));
    casilla.current?.focus();
  };

  return (
    <>
      <style>{ESTILO}</style>

      {/* Con X, la escena baja lo justo para no quedar debajo del botón de cerrar. */}
      <div className="fae-ing-escena" aria-hidden="true" data-con-x={puedeCerrar || undefined}>
        <span className="fae-ing-chispa" style={{ left: "16%", top: "22%" }} />
        <span className="fae-ing-chispa" style={{ right: "18%", top: "16%", background: FAE.coral, width: 5, height: 5 }} />
        <span className="fae-ing-chispa" style={{ left: "44%", top: "10%", background: "#7FD6CB", width: 4, height: 4 }} />
        <div className="fae-ing-fila">
          <Mascota especie="perro" tamano={78} animo="feliz" />
          <Mascota especie="gato" tamano={96} animo="saluda" />
          <Mascota especie="panda" tamano={78} animo="colita" />
        </div>
      </div>

      <h2
        className="fae-ing-titulo"
        style={{
          fontFamily: "Sora, sans-serif", fontWeight: 700, fontSize: "22px", lineHeight: 1.25,
          letterSpacing: "-0.025em", margin: "0 0 6px", color: FAE.text, textAlign: "center",
          /* Hueco de la X (medido a 320 px): sin él el título pasa por debajo. */
          paddingInline: puedeCerrar ? "36px" : undefined,
        }}
      >
        Entra para {motivo}
      </h2>
      <p className="fae-ing-sub" style={{ fontSize: "14.5px", lineHeight: 1.5, color: "rgba(248,249,250,0.68)", margin: "0 0 16px", textAlign: "center" }}>
        Todo queda guardado en tu cuenta, en cualquier dispositivo.
      </p>

      <ul className="fae-ing-ventajas">
        <li><BookmarkCheck size={20} color="#7FD6CB" aria-hidden="true" />Tu avance</li>
        <li><Flame size={20} color={FAE.coral} aria-hidden="true" />Tu racha</li>
        <li><Users size={20} color={FAE.ambar} aria-hidden="true" />Tus amigos</li>
      </ul>

      {/*
        Envoltorio a propósito: los hijos directos de la ventana llevan la
        entrada en fila de movimiento.css. Si el sacudón cambiara la animación
        de un hijo directo, al terminar volvería la de entrada y la tarjeta
        desaparecería un instante (lo cazó el verificador, 3-dic).
      */}
      <div>
      <div className="fae-ing-acepto" data-marcado={acepta} data-aviso={aviso} onAnimationEnd={() => setAviso(false)}>
        <input
          ref={casilla}
          id={`${id}-acepto`}
          type="checkbox"
          className="fae-ing-casilla"
          checked={acepta}
          onChange={cambiar}
          aria-describedby={`${id}-ayuda`}
        />
        <label htmlFor={`${id}-acepto`}>
          Acepto la{" "}
          <a href="/privacidad" target="_blank" rel="noopener" onClick={(e) => e.stopPropagation()}>
            política de privacidad<span className="fae-ing-oculto"> (se abre en otra pestaña)</span>
          </a>{" "}
          y autorizo el tratamiento de mis datos personales.
        </label>
      </div>
      </div>

      <p
        id={`${id}-ayuda`}
        role="status"
        style={{
          fontSize: "12.5px", lineHeight: 1.45, margin: "0 0 12px", minHeight: "18px", textAlign: "center",
          color: pidio ? FAE.ambar : "rgba(248,249,250,0.5)",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
        }}
      >
        {acepta ? (
          <><ShieldCheck size={14} aria-hidden="true" color="#7FD6CB" style={{ flex: "0 0 auto" }} />Listo, ya puedes entrar.</>
        ) : pidio ? (
          "Marca la casilla para poder entrar."
        ) : (
          "Puedes seguir explorando sin cuenta."
        )}
      </p>
      <div style={{ display: "flex", justifyContent: "center", minHeight: "44px" }}>
        {acepta ? (
          <GoogleSignInButton />
        ) : (
          <button type="button" className="fae-ing-boton" aria-disabled="true" onClick={pedirCasilla}>
            <GApagada />
            Continuar con Google
          </button>
        )}
      </div>

    </>
  );
}
