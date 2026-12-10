/* Sustituye al botón oficial de Google en el banco: entra sin salir a la red. */
export default function GoogleSignInButton() {
  return (
    <button type="button" data-google-falso onClick={() => window.__entrarConGoogle?.()}
      style={{ minHeight: 44, padding: "0 20px", borderRadius: 999, border: "1px solid #dadce0", background: "#fff", color: "#3c4043", font: "500 14px Inter, sans-serif", cursor: "pointer" }}>
      Continuar con Google
    </button>
  );
}
