import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import { EntradaMate, Enunciado, Ficha, M, Q, Stepper, pegar } from "../comun/piezas.jsx";
import { Banda } from "./N1Enteros.jsx";
import { AlaVista, Prediccion } from "./N4Jerarquia.jsx";
import "./numeros-reales.css";

/*
 * N5 · Divisibilidad y números primos   concepto: precalculo/divisibilidad   id: pc-nre-a05-divisibilidad
 * Plan: temas/precalculo/numeros-reales/plan.md (N5). Subtema: divisibilidad.
 * Lo que confunde: «1 es primo» (E-N6); «51 es primo» porque no es par ni termina en 5;
 * leer «divisible por» y «divide a» al revés.
 * Formato: FICHA de clasificación (primo / compuesto / ni lo uno ni lo otro) con ejemplos
 * y contraejemplos, precedida de un simulador corto (sentar 12 delegados en mesas iguales),
 * un predice y revela (51) y los criterios del 2, 5, 10 y 3 CON SU PORQUÉ (regla 1).
 * Concreto (delegados de la oficina sentados en mesas iguales, la misma historia del Hacer
 * h05 de Gen) → dibujo (una mesa por fila) → símbolos (12 = 3 · 4). El divisor que se prueba va en rosa (.t-fac, plan §6:
 * «factor primo / divisor»); los delegados, en cian. Lo que sobra va en ámbar con borde
 * punteado (no coral: sobrar no es un error, es la respuesta «no»).
 * Los delegados VIAJAN a su mesa cuando cambia el número de mesas (regla 7).
 * El porqué de los criterios: 10 = 2 · 5, así que toda decena se reparte exacto en
 * grupos de 2, de 5 y de 10 y solo decide la cifra de las unidades; 10 = 9 + 1, así que
 * cada decena deja 1 al quitarle grupos de 3 y lo que queda es la suma de las cifras.
 * Respaldo: problema antes de la explicación (Kapur, 2014); conceptos por ejemplos y
 * contraejemplos (Tennyson y Cocchiarella, 1986); refutación de la intuición falsa
 * (Kowalski y Taylor, 2009); la confusión entre «divisor» y «múltiplo» y «1 es primo»
 * están documentadas (Zazkis y Campbell, 1996).
 * Fidelidad: los dibujos están a escala (un cuadro = un delegado, una unidad). Fuente: Gobran,
 * Álgebra elemental, cap. de divisibilidad (sílabo FIGO201I); Stewart no lo trata.
 */

const divisores = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);

/* ── Los delegados en mesas: una mesa por fila; lo que sobra, aparte y punteado ── */
export function Kits({ n, grupos, ancho = 280, alto = 190, rotulos = true, titulo, paso: pasoFijo }) {
  const q = Math.floor(n / grupos), r = n % grupos;
  const izq = rotulos ? 30 : 0, arriba = rotulos ? 18 : 0;
  const filasVis = grupos + (r ? 1.6 : 0);
  const paso = pasoFijo ?? Math.max(4, Math.min(24, Math.floor((ancho - izq) / Math.max(q, r, 1)), Math.floor((alto - arriba) / filasVis)));
  const G = paso >= 10 ? 2 : 1, s = paso - G;
  const contenido = izq + Math.max(q * paso, r ? r * paso + 64 : 0, rotulos ? 92 : 0);
  if (pasoFijo) ancho = contenido;
  const ox = Math.max(0, (ancho - contenido) / 2); /* el reparto, centrado */
  const pos = (i) => {
    if (i < q * grupos) { const f = Math.floor(i / q), c = i % q; return [ox + izq + c * (s + G), arriba + f * (s + G)]; }
    const k = i - q * grupos; return [ox + izq + k * (s + G), arriba + grupos * (s + G) + s * 0.6];
  };
  const H = arriba + filasVis * (s + G) + 4;
  return (
    <svg className="nr-recta nr-kits" viewBox={`0 0 ${ancho} ${Math.max(H, rotulos ? alto : H)}`} style={pasoFijo ? { width: ancho, maxWidth: "100%" } : undefined} role="img"
      aria-label={titulo ?? (r ? `${n} delegados en ${grupos} mesas de ${q}; sobran ${r}` : `${n} delegados en ${grupos} mesas de ${q}, sin que sobre ninguno`)}>
      <g aria-hidden="true">
        {rotulos && <text x={ox + izq} y={12} className="nr-lado-txt nr-ink">{q} por mesa</text>}
        {rotulos && Array.from({ length: grupos }, (_, f) => (
          <rect key={"g" + f} x={ox + 20} y={arriba + f * (s + G) + 1} width={6} height={s - 2} rx="2" className="nr-fac" />
        ))}
        {rotulos && grupos > 0 && <text x={ox + 9} y={arriba + (grupos * (s + G)) / 2 + 5} textAnchor="middle" className="nr-lado-txt nr-fac" transform={`rotate(-90 ${ox + 9} ${arriba + (grupos * (s + G)) / 2})`}>{grupos > 2 ? `${grupos} mesas` : grupos}</text>}
        {Array.from({ length: n }, (_, i) => {
          const [x, y] = pos(i); const sobra = i >= q * grupos;
          return (
            <g key={i} className="nr-tesela" style={{ transform: `translate(${x}px, ${y}px)` }}>
              <rect width={s} height={s} rx={Math.min(3, s / 4)} className={sobra ? "nr-sobra" : "nr-kit"} />
            </g>
          );
        })}
        {r > 0 && rotulos && <text x={ox + izq + r * (s + G) + 6} y={arriba + grupos * (s + G) + s * 0.6 + s / 2 + 5} className="nr-lado-txt nr-cte">sobran {r}</text>}
      </g>
    </svg>
  );
}

/* ── P1 · Repartir exacto (simulador; problema antes de la definición) ── */
function P1Repartir({ listo }) {
  const q = Q("n5-q1");
  const [g, setG] = useState(5);
  const [hallados, setHallados] = useState(() => new Set());
  const exacto = 12 % g === 0;
  const todos = hallados.size === 6;
  const cambiar = (v) => {
    setG(v);
    if (12 % v === 0) {
      const h = new Set(hallados); h.add(v); setHallados(h);
      if (h.size === 6) listo();
    }
  };
  return (
    <>
      <Enunciado q={q}>
        <div className="pc-pizarra nr-escena"><Kits n={12} grupos={g} alto={128} /></div>
      </Enunciado>
      <p className="pc-texto-2 pc-dato">Mesas que sirven ({hallados.size} de 6): <span className="t-fac">{[...hallados].sort((a, b) => a - b).join(", ") || "—"}</span></p>
      <Stepper nombre="mesas" etiqueta={<span className="t-fac">Mesas</span>} valor={g} min={1} max={12} onCambio={cambiar} />
      {exacto
        ? <Banda tipo="bien"><M t={`12 = \\htmlClass{t-fac}{${g}} \\cdot ${12 / g}`} />: el <span className="t-fac">{g}</span> cabe exacto. 12 es divisible por {g}.</Banda>
        : <Banda tipo="casi">Con {g} mesas sobran {12 % g}: 12 no es divisible por {g}.</Banda>}
      {todos && (
        <AlaVista>
          <Banda tipo="bien">Esos seis son los divisores de 12: los números que lo dividen sin que sobre nada.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── P2 · Las dos frases (divisible por / divide a) ─────────────────── */
function P2Frases({ listo }) {
  const q = Q("n5-q2");
  const [elegida, setElegida] = useState(false);
  return (
    <>
      <Enunciado q={q}>
        <div className="pc-pizarra nr-escena"><Kits n={12} grupos={3} alto={110} /></div>
      </Enunciado>
      <Prediccion q={q} onElegir={(o) => { setElegida(true); if (o.bien) listo(); }} />
      {elegida && (
        <AlaVista>
          <div className="pc-pizarra nr-comparar">
            <div><M t="12 \text{ es divisible por } \htmlClass{t-fac}{3}" /></div>
            <div><M t="\htmlClass{t-fac}{3} \text{ divide a } 12" /></div>
          </div>
          <p className="pc-texto-2">Las dos dicen lo mismo: 12 = 3 · 4. El que divide es el que cabe exacto, el <span className="t-fac">3</span>.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P3 · Primo, compuesto o ninguno (ficha de clasificación) ───────── */
const NUMEROS = [7, 12, 1, 13, 9, 2];
function clase(n) {
  const d = divisores(n).length;
  if (d === 1) return { nombre: "ni primo ni compuesto", txt: "Tiene un solo divisor. Un primo necesita exactamente dos: el 1 y él mismo." };
  if (d === 2) return { nombre: "primo", txt: "Exactamente dos divisores, 1 y él mismo: solo se sienta en una mesa (o en mesas de 1)." };
  return { nombre: "compuesto", txt: `${d} divisores: se sienta de más de una forma.` };
}

function P3Clasificar({ listo }) {
  const q = Q("n5-q3");
  const [n, setN] = useState(null);
  const [vistos, setVistos] = useState(() => new Set());
  const elegir = (v) => {
    setN(v);
    const s = new Set(vistos); s.add(v); setVistos(s);
    if (s.has(1) && s.size >= 3) listo();
  };
  const formas = n ? divisores(n).filter((d) => d * d <= n) : [];
  const c = n ? clase(n) : null;
  return (
    <>
      <Enunciado q={q} />
      <div className="nr-fichas nr-fichas-3" role="group" aria-label="Números por clasificar">
        {NUMEROS.map((v) => (
          <button key={v} type="button" className="pc-opcion nr-ficha" aria-pressed={n === v} onClick={() => elegir(v)}>{v}</button>
        ))}
      </div>
      {n != null && (
        <AlaVista key={n}>
          <div className="pc-pizarra nr-escena" aria-live="polite">
            <p className="nr-cuenta">Divisores de {n}: <strong className="t-fac">{divisores(n).join(", ")}</strong></p>
            <div className="nr-formas">
              {formas.map((d) => (
                <figure key={d} className="nr-forma">
                  <Kits n={n} grupos={d} rotulos={false} paso={16} titulo={`${n} en ${d} mesa${d > 1 ? "s" : ""} de ${n / d}`} />
                  <figcaption><M t={`${n} = \\htmlClass{t-fac}{${d}} \\cdot ${n / d}`} /></figcaption>
                </figure>
              ))}
            </div>
            <p className="nr-cuenta"><strong>{n}: {c.nombre}.</strong> {c.txt}</p>
          </div>
        </AlaVista>
      )}
      {vistos.has(1) && vistos.size >= 3 && (
        <Ficha titulo="Números primos y compuestos"
          definicion={<>Un entero <i>a</i> es divisible por <i>b</i> <span className="nr-nowrap">(b ≠ 0)</span> si <i>a</i> = <i>b</i> · <i>k</i> para algún entero <i>k</i>; se dice que <i>b</i> divide a <i>a</i>. Un número primo es un entero mayor que 1 cuyos únicos divisores positivos son 1 y él mismo. Un compuesto es un entero mayor que 1 que no es primo. El 1 no es ni primo ni compuesto.</>}
          ejemplos={[
            { tex: "7: \\; 1, 7", nota: "Primo: exactamente dos divisores." },
            { tex: "2: \\; 1, 2", nota: "Primo, y el único primo par." },
            { tex: "12 = 3 \\cdot 4", nota: "Compuesto: tiene divisores distintos de 1 y 12." },
          ]}
          contraejemplos={[
            { tex: "1", nota: "No es primo: tiene un solo divisor." },
            { tex: "9 = 3 \\cdot 3", nota: "No es primo aunque sea impar." },
            { tex: "51 = 3 \\cdot 17", nota: "No es primo aunque no sea par ni termine en 5." },
          ]} />
      )}
    </>
  );
}

/* ── P4 · ¿51 es primo? (predice y revela) ──────────────────────────── */
function P4Cincuenta({ listo }) {
  const q = Q("n5-q4");
  const [elegida, setElegida] = useState(false);
  const [armado, setArmado] = useState(false);
  return (
    <>
      <Enunciado q={q} />
      <Prediccion q={q} onElegir={() => setElegida(true)} />
      {elegida && (
        <AlaVista>
          <div className="pc-pizarra nr-escena">
            <Kits n={51} grupos={armado ? 3 : 1} rotulos={armado} alto={armado ? 90 : 40} titulo={armado ? "51 delegados en 3 mesas de 17, sin que sobre ninguno" : "51 delegados en una sola mesa"} />
            {!armado && <p className="nr-cuenta">51 delegados en una sola mesa</p>}
            {armado && <div className="pc-expr nr-potencia"><M t="51 = \htmlClass{t-fac}{3} \cdot 17" /></div>}
          </div>
          {!armado && <button type="button" className="pc-boton pc-boton-chico" onClick={() => { setArmado(true); setTimeout(listo, 900); }}>Probar con 3 mesas</button>}
        </AlaVista>
      )}
      {armado && (
        <AlaVista>
          <Banda tipo="bien">51 = 3 · 17: es compuesto. No ser par ni terminar en 5 solo descarta el 2 y el 5. ¿Cómo se ve rápido lo del 3? En las dos pantallas que siguen.</Banda>
        </AlaVista>
      )}
    </>
  );
}

/* ── Decenas y unidades: columnas de 10 + unidades sueltas ── */
const C = 11, P = 1.5; /* lado de un cuadro y separación */
function Decenas({ n, d, tres = false, juntar = false }) {
  const t = Math.floor(n / 10), u = n % 10;
  const X0 = 6, Y0 = 6, col = C + 7;
  const xs = (k) => X0 + k * col;
  const yC = (j) => Y0 + (9 - j) * (C + P); /* j = 0 abajo … 9 arriba */
  const xU = xs(t) + 10;
  /* criterio del 3: lo que sobra (1 por decena + las unidades) baja a una fila */
  const sobras = t + u;
  const filaY = Y0 + 10 * (C + P) + 26;
  const enFila = (k) => [X0 + k * (C + P) + Math.floor(k / 3) * 5, filaY];
  const W = Math.max(xU + C + 50, X0 + sobras * (C + P) + Math.floor(sobras / 3) * 5 + 10, 200);
  const Hh = tres ? filaY + C + 22 : Y0 + 10 * (C + P) + 22;
  const cortes = [];
  if (!tres) for (let k = 0; k < t; k++) for (let j = d; j < 10; j += d) cortes.push(<line key={`c${k}-${j}`} x1={xs(k) - 2} x2={xs(k) + C + 2} y1={yC(j - 1) - P / 2} y2={yC(j - 1) - P / 2} className="nr-corte" />);
  if (tres) for (let k = 0; k < t; k++) for (let j = 3; j < 9; j += 3) cortes.push(<line key={`c${k}-${j}`} x1={xs(k) - 2} x2={xs(k) + C + 2} y1={yC(j - 1) - P / 2} y2={yC(j - 1) - P / 2} className="nr-corte" />);
  const uSobra = tres ? 0 : u % d;
  const celdas = [];
  for (let k = 0; k < t; k++) for (let j = 0; j < 10; j++) {
    const esUno = tres && j === 9;
    const k2 = k; /* la sobra de la decena k va al puesto k de la fila */
    const [x, y] = esUno && juntar ? enFila(k2) : [xs(k), yC(j)];
    celdas.push(<g key={`d${k}-${j}`} className="nr-tesela" style={{ transform: `translate(${x}px, ${y}px)` }}><rect width={C} height={C} rx="2" className={esUno ? "nr-uno" : "nr-kit"} /></g>);
  }
  for (let j = 0; j < u; j++) {
    const sobra = tres || j >= u - uSobra;
    const [x, y] = tres && juntar ? enFila(t + j) : [xU, yC(j) - (tres ? 0 : Math.floor(j / d) * 3)];
    celdas.push(<g key={`u${j}`} className="nr-tesela" style={{ transform: `translate(${x}px, ${y}px)` }}><rect width={C} height={C} rx="2" className={sobra ? (tres ? "nr-uno" : "nr-sobra") : "nr-kit"} /></g>);
  }
  return (
    <svg className="nr-recta nr-decenas" viewBox={`0 0 ${W} ${Hh}`} style={{ maxWidth: Math.round(W * 1.15) }} role="img"
      aria-label={tres ? `${n}: ${t} decenas y ${u} unidades; a cada decena le sobra 1 al quitarle grupos de 3` : `${n}: ${t} decenas, cada una partida en grupos de ${d}, y ${u} unidades`}>
      <g aria-hidden="true">
        {cortes}
        {celdas}
        <text x={xs(0)} y={Y0 + 10 * (C + P) + 14} className="nr-lado-txt nr-lin">{t} decenas</text>
        {u > 0 && !(tres && juntar) && <text x={xU + C + 4} y={yC(0) + C - 1} className="nr-lado-txt nr-ink">{u}</text>}
        {tres && juntar && <text x={X0} y={filaY + C + 16} className="nr-lado-txt nr-cte">sobran {t} + {u} = {sobras}</text>}
      </g>
    </svg>
  );
}

/* ── P5 · Criterios del 2, del 5 y del 10 (con su porqué) ───────────── */
const N_P5 = [74, 85, 90];
function P5Criterios({ listo }) {
  const q = Q("n5-q5");
  const [n, setN] = useState(74);
  const [d, setD] = useState(2);
  const [vistos, setVistos] = useState(() => new Set(["74-2"]));
  const ver = (nn, dd) => { setN(nn); setD(dd); const s = new Set(vistos); s.add(`${nn}-${dd}`); setVistos(s); if (s.size >= 3) listo(); };
  const u = n % 10, sobra = u % d;
  return (
    <>
      <Enunciado q={q} />
      <div className="nr-dos-controles">
        <div className="nr-fichas nr-fichas-3" role="group" aria-label="Número">
          {N_P5.map((v) => <button key={v} type="button" className="pc-opcion nr-ficha" aria-pressed={n === v} onClick={() => ver(v, d)}>{v}</button>)}
        </div>
        <div className="nr-fichas nr-fichas-3" role="group" aria-label="Grupos de">
          {[2, 5, 10].map((v) => <button key={v} type="button" className="pc-opcion nr-ficha nr-ficha-fac" aria-pressed={d === v} aria-label={`Grupos de ${v}`} onClick={() => ver(n, v)}>÷ {v}</button>)}
        </div>
      </div>
      <div className="pc-pizarra nr-escena"><Decenas n={n} d={d} /></div>
      <Banda tipo={sobra ? "casi" : "bien"}>
        {`Cada decena se parte exacto en grupos de ${d}. ${u ? `Solo deciden las ${u} unidades` : "No hay unidades sueltas"}: ${sobra ? `sobran ${sobra}, así que ${n} no es divisible por ${d}` : `no sobra nada, así que ${n} es divisible por ${d}`}.`}
      </Banda>
      {vistos.size >= 3 && (
        <AlaVista>
          <div className="pc-pizarra nr-comparar nr-reglas">
            <div><strong className="t-fac">÷ 2</strong> si la última cifra es 0, 2, 4, 6 u 8.</div>
            <div><strong className="t-fac">÷ 5</strong> si la última cifra es 0 o 5.</div>
            <div><strong className="t-fac">÷ 10</strong> si la última cifra es 0.</div>
          </div>
          <p className="pc-texto-2">El porqué: 10 = 2 · 5. Toda decena se reparte exacto en grupos de 2, de 5 y de 10.</p>
        </AlaVista>
      )}
    </>
  );
}

/* ── P6 · Criterio del 3 (con su porqué: 10 = 9 + 1) ─────────────────── */
const N_P6 = [74, 51, 87];
function P6Tres({ listo }) {
  const q = Q("n5-q6");
  const [n, setN] = useState(74);
  const [juntado, setJuntado] = useState(false);
  const [vistos, setVistos] = useState(() => new Set());
  const t = Math.floor(n / 10), u = n % 10, s = t + u;
  const juntar = () => { setJuntado(true); const v = new Set(vistos); v.add(n); setVistos(v); if (v.size >= 2) setTimeout(listo, 700); };
  return (
    <>
      <Enunciado q={q} />
      <div className="nr-fichas nr-fichas-3" role="group" aria-label="Número">
        {N_P6.map((v) => <button key={v} type="button" className="pc-opcion nr-ficha" aria-pressed={n === v} onClick={() => { setN(v); setJuntado(false); }}>{v}</button>)}
      </div>
      <div className="pc-pizarra nr-escena">
        <p className="nr-cuenta"><M t={`10 = 9 + \\htmlClass{t-cte}{1}`} />: el <span className="t-cte">1</span> de cada decena sobra.</p>
        <Decenas n={n} d={3} tres juntar={juntado} />
      </div>
      {!juntado && <button type="button" className="pc-boton pc-boton-chico" onClick={juntar}>Juntar lo que sobra</button>}
      {juntado && (
        <AlaVista>
          <Banda tipo={s % 3 ? "casi" : "bien"}>
            {`Sobran ${t} + ${u} = ${s}: justo la suma de las cifras. ${s % 3 ? `${s} no es divisible por 3, y ${n} tampoco.` : `${s} es divisible por 3, así que ${n} también.`}`}
          </Banda>
          {vistos.size >= 2 && <p className="pc-texto-2">{pegar("Criterio del 3: un número es divisible por 3 si la suma de sus cifras lo es. Con centenas pasa igual: 100 = 99 + 1.")}</p>}
        </AlaVista>
      )}
    </>
  );
}

/* ── P7 · Ahora tú: el menor divisor de 87 ───────────────────────────── */
const SOLO = {
  respuesta: "3", pideFactorizada: false, sinOperar: "[+*/^()]|.-", mensajeSinOperar: "Escribe un solo número.",
  errores: [
    { expresion: "1", codigo: "E-N5a", mensaje: "El 1 divide a todos los números; por eso se pide el menor divisor mayor que 1." },
    { expresion: "87", codigo: "E-N5a", mensaje: "87 se divide a sí mismo, pero buscas el menor mayor que 1. Prueba primero los criterios." },
    { expresion: "29", codigo: "E-N5b", mensaje: "29 sí divide a 87 (87 = 3 · 29), pero hay uno más pequeño. Suma las cifras: 8 + 7 = 15." },
    { expresion: "2", codigo: "E-N5c", mensaje: "87 termina en 7, que es impar: no es divisible por 2." },
    { expresion: "5", codigo: "E-N5c", mensaje: "87 termina en 7, no en 0 ni en 5: no es divisible por 5." },
  ],
  alAcertar: "Bien: 8 + 7 = 15, divisible por 3. 87 = 3 · 29: 87 es compuesto.",
};

function P7Solo({ listo }) {
  const q = Q("n5-q7");
  const [bien, setBien] = useState(false);
  return (
    <>
      <EntradaMate q={q} ejercicio={SOLO} teclas={false} etiqueta="El divisor" placeholder="Un número" onBien={() => { setBien(true); listo(); }} />
      {bien && (
        <AlaVista>
          <Ficha titulo="Criterios de divisibilidad"
            definicion={<>Un número es divisible por 2 si su última cifra es par; por 5 si termina en 0 o 5; por 10 si termina en 0 (porque 10 = 2 · 5). Es divisible por 3 si la suma de sus cifras es divisible por 3 (porque 10 = 9 + 1).</>}
            ejemplos={[
              { tex: "74: \\text{ termina en } 4", nota: "Divisible por 2: 74 = 2 · 37." },
              { tex: "51: \\; 5 + 1 = 6", nota: "Divisible por 3: 51 = 3 · 17." },
              { tex: "87: \\; 8 + 7 = 15", nota: "Divisible por 3: 87 = 3 · 29." },
            ]}
            contraejemplos={[
              { tex: "74: \\; 7 + 4 = 11", nota: "11 no es divisible por 3: 74 tampoco." },
              { tex: "85: \\text{ termina en } 5", nota: "No es divisible por 2 ni por 10, aunque sí por 5." },
              { tex: "1", nota: "No es primo: tiene un solo divisor." },
            ]} />
        </AlaVista>
      )}
    </>
  );
}

export const N5 = {
  id: "pc-nre-a05-divisibilidad",
  etiqueta: "precalculo/divisibilidad",
  titulo: "Divisibilidad y números primos",
  pantallas: [
    { C: P1Repartir, titulo: "Repartir sin que sobre" },
    { C: P2Frases, titulo: "Dos formas de decirlo" },
    { C: P3Clasificar, titulo: "Primo, compuesto o ninguno" },
    { C: P4Cincuenta, titulo: "¿51 es primo?" },
    { C: P5Criterios, titulo: "Criterios del 2, del 5 y del 10" },
    { C: P6Tres, titulo: "Criterio del 3" },
    { C: P7Solo, titulo: "Ahora tú solo" },
  ],
};

export default function N5Divisibilidad(props) {
  return <Aprender rotulo="Números reales · N5" titulo={N5.titulo} etiqueta={N5.etiqueta} pantallas={N5.pantallas} {...props} />;
}
