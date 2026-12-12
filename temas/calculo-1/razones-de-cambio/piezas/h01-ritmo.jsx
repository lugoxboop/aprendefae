/*
 * c1-raz-h01 · ¿A QUÉ RITMO CRECE? (Gen) — Z1 razón de cambio en contexto y sus unidades. Medio, 25 FP.
 *
 * Ingenio: el tablero del subsidio tiene cuatro medidores (inscritos, gasto, aprobación, tiempo
 * de viaje). Teo pide qué tan rápido cambia cada uno en un momento dado. El analista deriva,
 * evalúa, escribe el número y toca su unidad. Al acertar, la regla del gato (tangente rosa) se
 * asienta en el punto, el velocímetro gira hasta el número y la TARJETA DE UNIDAD arma la
 * fracción «unidad de la salida / unidad de la entrada» con los rótulos de los dos ejes: de ahí
 * sale la unidad, no se adivina (gancho visual de la pieza).
 * Mismo procedimiento, distinto disfraz (plan Z1: ER que se retira con tres contextos).
 * Errores del plan: E-Z3 dar f′ sin unidades o con la unidad de la salida (fichas «miles de
 * beneficiarios», «millones», «%», «minutos»); leer f(a) en vez de f′(a) (cada ítem); bajar mal el
 * exponente (r1, r2); perder el signo (r3, r4); r4 trae potencia negativa (regla de T9).
 * Progresión: sube (inscritos) → sube con dos términos (gasto) → baja (aprobación) → baja con
 * 72/r (tiempo de viaje).
 * Respaldo: práctica de recuperación con retro por error; variabilidad de contextos con el mismo
 * procedimiento (transferencia, Gick y Holyoak 1983); doble codificación número + aguja + tarjeta
 * de unidades (Mayer).
 * Fidelidad (Stewart §2.7, §3.7): f′(a) es la razón de cambio instantánea, en unidades de la
 * salida por unidad de la entrada. Cifras distintas de las de Z1 (A′(2) = 4, G′(5) = 20, P′(0) = 0,5).
 */
import { useState } from "react";
import Formula from "../../../../src/mate/Formula.jsx";
import { BotonSeguir, CSS_DER, CSS_DG, CSS_EA, CSS_EO, CSS_FL, CSS_OF, CSS_PR, CSS_RZ, Escena, Gato, Ilustrado, PAPEL_T10, Pizarra, Portada, PreguntaTasa, Progreso, Teo, Velocimetro, n, tangenteSeg, useRonda } from "./comun-hacer.jsx";

export const ITEMS = [
  { id: "r1", ilustrado: "turnero", medidor: "Inscritos", f: (t) => 2 * t * t + 10, tex: "N(t) = 2t^2 + 10", pide: "N'(3)", a: 3, m: 12,
    nota: "N: miles de beneficiarios inscritos · t: semanas desde la apertura",
    arriba: "miles de beneficiarios", abajo: "semana", plano: { x: [0, 5], y: [0, 60], marcas: 1, marcasY: 10 }, rotX: "t (semanas)", rotY: "N (miles)", velo: [-20, 20],
    unidades: [{ id: "ok", texto: "miles de beneficiarios por semana" }, { id: "sal", texto: "miles de beneficiarios" }, { id: "ent", texto: "semanas" }, { id: "rev", texto: "semanas por mil beneficiarios" }],
    malas: { sal: "Esa es la unidad de N. La razón es por cada semana.", ent: "Semanas es la entrada. Falta lo que cambia: beneficiarios.", rev: "Al revés: arriba va la salida (beneficiarios), abajo la entrada." },
    tipicos: [{ valor: 28, retro: "28 es N(3), los inscritos. Te piden N′(3): qué tan rápido." }, { valor: 6, retro: "2t² se deriva a 4t, no a 2t: el 2 baja y multiplica." }, { valor: 4, retro: "4t es N′(t). Falta evaluarla en t = 3." }],
    bien: "N′(t) = 4t, N′(3) = 12: entran 12 mil beneficiarios por semana." },
  { id: "r2", ilustrado: "bolsa-dinero", medidor: "Gasto acumulado", f: (t) => 3 * t * t + 20 * t, tex: "G(t) = 3t^2 + 20t", pide: "G'(4)", a: 4, m: 44,
    nota: "G: millones de pesos gastados · t: semanas",
    arriba: "millones", abajo: "semana", plano: { x: [0, 6], y: [0, 240], marcas: 1, marcasY: 40 }, rotX: "t (semanas)", rotY: "G (millones)", velo: [-60, 60],
    unidades: [{ id: "ok", texto: "millones por semana" }, { id: "sal", texto: "millones" }, { id: "ent", texto: "semanas" }, { id: "pct", texto: "% por semana" }],
    malas: { sal: "Millones solos es un monto. El ritmo es millones por cada semana.", ent: "Semanas es la entrada. Falta lo que cambia: el gasto.", pct: "G no está en %: está en millones." },
    tipicos: [{ valor: 128, retro: "128 es G(4), lo gastado. Te piden G′(4): qué tan rápido." }, { valor: 32, retro: "3t² se deriva a 6t: el 2 baja y multiplica." }, { valor: 24, retro: "Falta el 20: la derivada de 20t es 20." }],
    bien: "G′(t) = 6t + 20, G′(4) = 44: se gastan 44 millones por semana." },
  { id: "r3", ilustrado: "urna-vidrio", medidor: "Aprobación del programa", f: (t) => 60 + 4 * t - 0.5 * t * t, tex: "S(t) = 60 + 4t - 0{,}5t^2", pide: "S'(6)", a: 6, m: -2,
    nota: "S: aprobación del subsidio en % · t: meses",
    arriba: "puntos", abajo: "mes", plano: { x: [0, 10], y: [50, 70], marcas: 1, marcasY: 5 }, rotX: "t (meses)", rotY: "S (%)", velo: [-6, 6],
    unidades: [{ id: "ok", texto: "puntos por mes" }, { id: "sal", texto: "%" }, { id: "ent", texto: "meses" }, { id: "rev", texto: "meses por punto" }],
    malas: { sal: "% es la aprobación misma. La razón dice cuánto cambia por mes.", ent: "Meses es la entrada. Falta lo que cambia: los puntos.", rev: "Al revés: arriba van los puntos y abajo los meses." },
    tipicos: [{ valor: 66, retro: "66 es S(6), la aprobación. Te piden S′(6): qué tan rápido." }, { valor: 2, retro: "S′(6) = 4 − 6. El signo menos dice que baja." }, { valor: 10, retro: "−0,5t² se deriva a −t: el signo menos se queda." }],
    bien: "S′(t) = 4 − t, S′(6) = −2: baja 2 puntos por mes." },
  { id: "r4", ilustrado: "tranvia", medidor: "Tiempo de viaje", f: (r) => 72 / r + 20, tex: "T(r) = \\dfrac{72}{r} + 20", pide: "T'(3)", a: 3, m: -8,
    nota: "T: minutos de viaje promedio · r: rutas del subsidio",
    arriba: "minutos", abajo: "ruta", plano: { x: [0, 8], y: [0, 100], marcas: 1, marcasY: 20 }, rotX: "r (rutas)", rotY: "T (min)", velo: [-20, 20],
    unidades: [{ id: "ok", texto: "minutos por ruta" }, { id: "sal", texto: "minutos" }, { id: "ent", texto: "rutas" }, { id: "rev", texto: "rutas por minuto" }],
    malas: { sal: "Minutos solos es el tiempo. La razón es minutos por cada ruta más.", ent: "Rutas es la entrada. Falta lo que cambia: los minutos.", rev: "Al revés: arriba van los minutos y abajo las rutas." },
    tipicos: [{ valor: 44, retro: "44 es T(3), el tiempo. Te piden T′(3): qué tan rápido." }, { valor: 8, retro: "T′(3) = −72/9. El signo menos dice que baja." }, { valor: -24, retro: "72/r = 72r⁻¹ se deriva a −72/r²: falta el cuadrado." }],
    bien: "T′(r) = −72/r², T′(3) = −8: baja a razón de 8 minutos por ruta." },
];

export default function H01Ritmo({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "c1-raz-h01-ritmo";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const it = ITEMS[ronda.paso];
  const listo = ronda.resuelto;
  const css = CSS_OF + CSS_EA + CSS_PR + CSS_DG + CSS_FL + CSS_EO + CSS_DER + CSS_RZ + CSS_H01;

  if (!empezado) {
    return (
      <Portada id={id} css={css} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "turnero", alto: 92 }} mascota={<Teo tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "tranvia", alto: 80 }} alto={216} />}
        papel={PAPEL_T10}
        contexto="El tablero del subsidio tiene cuatro medidores. Teo necesita saber qué tan rápido cambia cada uno, justo ahora. Cifras de ejemplo."
        reto="Escribe a qué ritmo cambia cada medidor, con su unidad." />
    );
  }

  const L = it.f(it.a);
  return (
    <div className="of" data-pieza={id}>
      <style>{css}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="rz-tablero of-cae" key={it.id}>
        <Ilustrado id={it.ilustrado} alto={56} style={{ flex: "none" }} />
        <div style={{ minWidth: 0 }}>
          <p className="of-rotulo">Medidor {ronda.paso + 1} de {ITEMS.length}: {it.medidor}</p>
          <div className="rz-dato"><Formula tex={it.tex} /></div>
          <p className="h01-nota">{it.nota}</p>
        </div>
      </div>
      <div className="dv-fila">
        <Pizarra {...it.plano} alto={210} rotuloX={it.rotX} rotuloY={it.rotY} margenIzq={it.plano.y[1] >= 100 ? 36 : undefined}
          titulo={`Curva del medidor ${it.medidor}. En ${it.a}: ${n(L)}.${listo ? ` Tangente de pendiente ${n(it.m)}.` : ""}`}
          curvas={[{ f: it.f, color: "s", ancho: 3.5, desde: it.id === "r4" ? 0.8 : it.plano.x[0] }]}
          segmentos={listo ? [tangenteSeg(it.f, it.m, it.a, { medio: it.id === "r4" ? 1.2 : (it.plano.x[1] - it.plano.x[0]) / 5 })] : []}
          puntos={[{ id: "a", x: it.a, y: L, color: "k", etiqueta: `${it.pide.replace("'", "")} = ${n(L)}`, dx: 10, dy: it.m < 0 ? -14 : 22 }]}
          leyenda={listo ? [{ texto: `tangente: pendiente ${n(it.m)}`, color: "#F592CF" }] : null} />
        {listo && (
          <div className="h01-lado of-cae" data-gato>
            <Velocimetro valor={it.m} min={it.velo[0]} max={it.velo[1]} unidad="" rotulo={it.medidor} tamano={118} />
            <div className="h01-unidad" aria-label={`Unidad: ${it.arriba} por ${it.abajo}`} data-tarjeta-unidad>
              <span className="h01-arriba">{it.arriba}</span>
              <span className="h01-raya" aria-hidden="true" />
              <span className="h01-abajo">{it.abajo}</span>
              <small>salida ÷ entrada</small>
            </div>
          </div>
        )}
      </div>
      {listo && <p className="eo-gato of-cae" style={{ margin: 0 }}><Gato tamano={52} animo="feliz" /><span className="of-texto" style={{ fontSize: 15 }}>La unidad sale de los ejes: <b>{it.arriba}</b> (arriba) por <b>{it.abajo}</b> (abajo).</span></p>}
      {!listo && <h2 className="of-consigna">¿Cuánto vale <Formula tex={it.pide} /> y en qué unidad?</h2>}
      <PreguntaTasa key={it.id + "q"} pedida={it.m} tol={0.01} mostrar={n(it.m)} unidades={it.unidades} unidad="ok" malasUnidades={it.malas}
        tipicos={it.tipicos} retroBien={it.bien} etiqueta={`Valor de ${it.pide}`} retroOtro="Ese no es. Deriva, y evalúa la derivada en el punto."
        onResuelta={({ ok, respuesta }) => ronda.anotar(it.id, ok, respuesta)} onFallo={() => onFallo?.({ item: it.id })} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H01 = `
.h01-nota { margin: 4px 0 0 !important; font: 600 13px/1.3 Geist, sans-serif; color: #C9CDD4; }
.h01-lado { display: grid; gap: 8px; justify-items: center; }
.h01-unidad { display: grid; justify-items: center; gap: 3px; min-width: 120px; padding: 8px 10px; border-radius: 12px; background: #F6F1E7; color: #1c2a5c;
  box-shadow: 0 6px 14px rgba(0,0,0,.35); text-align: center; }
.h01-arriba { font: 800 14px/1.2 Geist, sans-serif; color: #5b3fc4; }
.h01-abajo { font: 800 14px/1.2 Geist, sans-serif; color: #0b7d93; }
.h01-raya { width: 100%; height: 3px; border-radius: 2px; background: #1c2a5c; }
.h01-unidad small { font: 600 11px/1.2 Geist, sans-serif; color: #555c6b; }
@media (max-width: 360px) { .h01-lado { grid-template-columns: auto auto; align-items: center; } }
`;
