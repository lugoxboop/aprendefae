/*
 * Escenas de Cálculo 1 (Noether).
 * La MÁQUINA de entrada y salida (Stewart, fig. 1.1.2): metáfora fiel de una
 * función. Entra x (cian), sale f(x) (violeta). Para la composición, dos
 * máquinas en cadena: la salida de la primera es la entrada de la segunda.
 */

const fmt = (v) => (typeof v === "string" ? v : v == null ? "" : Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100).replace(".", ",")).replace("-", "−");

/**
 * <Maquina regla="2x + 1" entrada={3} salida={7} fase="dentro|fuera|quieta" />
 * fase anima la bola: entra (cian) → la máquina trabaja → sale (violeta).
 */
export function Maquina({ regla, nombre = "f", entrada, salida, fase = "quieta", alto = 150 }) {
  const W = 320;
  const xIn = fase === "quieta" ? 34 : 150;
  const xOut = fase === "fuera" ? 290 : 190;
  return (
    <svg className="c1-svg" viewBox={`0 0 ${W} ${alto}`} role="img" aria-label={`Máquina ${nombre}: entra ${fmt(entrada)}${fase === "fuera" ? `, sale ${fmt(salida)}` : ""}`}>
      <rect x="95" y="28" width="130" height="94" rx="16" fill="var(--c1-s2)" stroke="var(--c1-borde)" strokeWidth="2" />
      <rect x="95" y="28" width="130" height="26" rx="12" fill="color-mix(in srgb, var(--c1-ink) 6%, var(--c1-s2))" />
      <text x="160" y="47" textAnchor="middle" fontSize="15" fontWeight="700" style={{ fill: "var(--c1-ink)" }}>{nombre}</text>
      <text x="160" y="92" textAnchor="middle" fontSize="17" fontStyle="italic" style={{ fill: "var(--c1-ink)" }}>{regla}</text>
      <path d="M60 75 H95" stroke="var(--t-lin)" strokeWidth="3" strokeDasharray="4 5" />
      <path d="M225 75 H262" stroke="var(--t-cuad)" strokeWidth="3" strokeDasharray="4 5" />
      <text x="30" y="20" fontSize="13" style={{ fill: "var(--t-lin)" }}>entrada</text>
      <text x="262" y="20" fontSize="13" style={{ fill: "var(--t-cuad)" }}>salida</text>
      {fase !== "fuera" && entrada != null && (
        <g className="c1-mueve" style={{ transform: `translateX(${xIn}px)`, opacity: fase === "dentro" ? 0 : 1 }}>
          <circle cx="0" cy="75" r="22" fill="var(--t-lin)" />
          <text x="0" y="81" textAnchor="middle" fontSize="16" fontWeight="700" style={{ fill: "var(--c1-bg)" }}>{fmt(entrada)}</text>
        </g>
      )}
      {fase !== "quieta" && salida != null && (
        <g className="c1-mueve" style={{ transform: `translateX(${xOut}px)`, opacity: fase === "fuera" ? 1 : 0 }}>
          <circle cx="0" cy="75" r="22" fill="var(--t-cuad)" />
          <text x="0" y="81" textAnchor="middle" fontSize={String(fmt(salida)).length > 3 ? 13 : 16} fontWeight="700" style={{ fill: "var(--c1-bg)" }}>{fmt(salida)}</text>
        </g>
      )}
    </svg>
  );
}

/** Dos máquinas en cadena: x → g → g(x) → f → f(g(x)). */
export function Cadena({ g, f, entrada, medio, salida, fase = 0 }) {
  const W = 320; const H = 140;
  const caja = (x, nombre, regla) => (
    <g>
      <rect x={x} y="40" width="88" height="62" rx="12" fill="var(--c1-s2)" stroke="var(--c1-borde)" strokeWidth="2" />
      <text x={x + 44} y="62" textAnchor="middle" fontSize="14" fontWeight="700" style={{ fill: "var(--c1-ink)" }}>{nombre}</text>
      <text x={x + 44} y="86" textAnchor="middle" fontSize="14" fontStyle="italic" style={{ fill: "var(--c1-ink)" }}>{regla}</text>
    </g>
  );
  const bola = (x, v, color, visible) => (
    <g className="c1-mueve" style={{ transform: `translateX(${x}px)`, opacity: visible ? 1 : 0 }}>
      <circle cx="0" cy="71" r="17" fill={color} />
      <text x="0" y="76" textAnchor="middle" fontSize="14" fontWeight="700" style={{ fill: "var(--c1-bg)" }}>{fmt(v)}</text>
    </g>
  );
  return (
    <svg className="c1-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Primero ${g.nombre}, luego ${f.nombre}`}>
      <path d="M20 71 H300" stroke="var(--c1-borde)" strokeWidth="2" strokeDasharray="4 5" />
      {caja(56, g.nombre, g.regla)}
      {caja(176, f.nombre, f.regla)}
      <text x="20" y="128" fontSize="12">primero {g.nombre}</text>
      <text x="300" y="128" textAnchor="end" fontSize="12">luego {f.nombre}</text>
      {bola(fase >= 1 ? 100 : 24, entrada, "var(--t-lin)", fase < 1)}
      {bola(fase >= 2 ? 220 : 160, medio, "var(--t-fac)", fase >= 1 && fase < 2)}
      {bola(fase >= 2 ? 298 : 220, salida, "var(--t-cuad)", fase >= 2)}
    </svg>
  );
}
