/*
 * Logística · LG-03 «¿Perseguir o nivelar?» (lg03-perseguir-nivelar).
 * Una idea: las dos estrategias puras y la mixta. Render 2014, cap. 13, pp. 525-526:
 * persecución = tasas de producción iguales al pronóstico de cada periodo (contratando o
 * despidiendo, tiempo extra, ocio, tiempo parcial, subcontratación); nivelación = producción
 * diaria uniforme, el inventario sube o baja para amortiguar; ninguna ha probado ser ideal para
 * la mayoría de empresas; estrategia mixta = dos o más variables controlables. Las barras usan
 * la demanda diaria del ejemplo 1 (41, 39, 38, 57, 68, 55; promedio 50).
 */
import { CREMA, MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, TEJA, ROJO3, VERDE3, AZUL3 } from "../../comun/v3.jsx";
import { Actor, Pizarron, Barras, Bodega, Cuadrilla, Plan, DIARIA, MESES, clamp01, lerp, sale, rampa, rebote, pulso } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2, 0.2] });
const { S, E, W } = T;
const M = {
  dos: W(1, "Dos", 0.05), una: W(1, "Una", 0.5), nunca: W(1, "nunca.", 0.95),
  persigue: W(2, "persigue", 0.3), justo: W(2, "justo", 0.7),
  suben: W(3, "suben,", 0.15), contrata: W(3, "contrata", 0.3), bajan: W(3, "bajan,", 0.6), despide: W(3, "despide", 0.75),
  persecucion: W(4, "persecución:", 0.3), inventario4: W(4, "inventario", 0.55), mueve: W(4, "mueve", 0.8),
  segunda: W(5, "segunda", 0.1), mismo: W(5, "mismo", 0.35), nivelacion: W(5, "nivelación.", 0.9),
  flojos: W(6, "flojos", 0.2), llena: W(6, "llena.", 0.45), pico: W(6, "pico,", 0.7), vacia: W(6, "vacía.", 0.95),
  estable: W(7, "estable,", 0.3), cuesta: W(7, "cuesta.", 0.9),
  cual: W(8, "¿Cuál", 0.1),
  depende: W(9, "Depende", 0.1), costos: W(9, "costos.", 0.35), pura: W(9, "pura.", 0.95),
  combinan: W(10, "combinan:", 0.2), mixta: W(10, "mixta", 0.5), palancas: W(10, "palancas", 0.85),
  siguientes: W(11, "siguientes", 0.1), tres: W(11, "tres", 0.6), reales: W(11, "reales.", 0.95),
};
const RETO = { t0: E(8) + 0.2, a: "Perseguir", b: "Nivelar", gana: "¡depende de los costos!", y: 470 };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.persecucion - 0.1, f: 0.6 }, { t: M.nivelacion - 0.2, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.mixta, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "dos", desde: 0 },
  { tipo: "persigue", desde: S(2) - 0.3, entra: "barrido" },
  { tipo: "nivela", desde: S(5) - 0.3, entra: "barrido-izq" },
  { tipo: "mixta", desde: RETO.t0 + RETO_S + 0.1, entra: "zoom" },
  { tipo: "cierre", desde: S(11) - 0.3, entra: "barrido" },
];

/* mini planta: una máquina con ritmo (golpes por segundo) */
function Ritmo({ x, y, t, vel, color, rotulo, p = 1 }) {
  const fase = (t * vel) % 1;
  return (
    <div style={{ position: "absolute", left: x - 200, top: y, width: 400, height: 560, opacity: Math.min(1, p * 3), transform: `scale(${rebote(Math.min(1, p))})` }}>
      <div style={{ position: "absolute", left: 60, top: 80, width: 280, height: 380, background: color, border: `9px solid ${TINTA}`, borderRadius: 24 }} />
      <div style={{ position: "absolute", left: 90, top: 270 + 60 * Math.pow(Math.sin(fase * Math.PI), 2), width: 220, height: 50, background: "#B9C6CC", border: `6px solid ${TINTA}`, borderRadius: 10 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 480, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 56, color: TINTA }}>{rotulo}</div>
    </div>
  );
}

function Dos({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: T.DURACION_S, s: 1.05, x: 540, y: 940 }])
    : mover(t, { s: 1.05, x: 540, y: 940 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }]);
  const velA = 0.6 + 1.6 * (0.5 + 0.5 * Math.sin(t * 1.3));
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Ritmo x={290} y={420} t={t} vel={velA} color={ROJO3} rotulo="A" p={cierre ? 1 : rampa(t, -0.05, 0.2)} />
      <Ritmo x={790} y={420} t={t} vel={1.1} color={AZUL3} rotulo="B" p={cierre ? 1 : rampa(t, M.una - 0.2, 0.3)} />
      <Rotulo x={290} y={340} txt="cambia cada mes 📈📉" p={cierre ? 0 : rampa(t, M.una - 0.1, 0.3)} tam={36} fondo="#FFE1D8" />
      <Rotulo x={790} y={340} txt="nunca cambia ➖" p={cierre ? 0 : rampa(t, M.nunca - 0.4, 0.3)} tam={36} fondo="#DDE3FF" />
      {cierre && ["Plan 1", "Plan 2", "Plan 3"].map((p, k) => <Rotulo key={k} x={220 + k * 320} y={320} txt={`📄 ${p} · $ ?`} p={rampa(t, M.tres - 0.3 + k * 0.15, 0.3)} tam={40} fondo={CREMA} giro={[-4, 2, 5][k]} />)}
      <Actor esp="zorro-corbata" x={540} t={t} alto={380} cara={cierre ? "guino" : "feliz"} cab={8 * Math.sin(t * 2.5)} semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 2–4 · Persecución ═════ */
function Persigue({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(3), s: 1.03, x: 540, y: 990 }, { a: S(4), b: E(4), s: 1.0, x: 540, y: 968 }]);
  const mes = Math.min(5, Math.floor(clamp01((t - M.suben + 0.6) / (E(3) - M.suben + 0.6)) * 6));
  const gente = [8.2, 7.8, 7.6, 11.4, 13.6, 11][mes];
  const sube = mes >= 3 && mes <= 4;
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={230} w={980} h={560} p={rampa(t, S(2) - 0.2, 0.4)} titulo="producción = demanda de cada mes">
        <Barras w={980} h={560} vals={DIARIA} max={75} pB={(k) => rampa(t, M.persigue - 0.2 + k * 0.1, 0.4)} color={() => ROJO3} txt={(v) => v} marca={t > M.suben - 0.5 && t < E(3) ? mes : -1} top={120} />
      </Pizarron>
      {t > M.suben - 0.6 && t < S(4) - 0.2 && <Cuadrilla x={200} y={1300} n={gente} t={t} alto={150} sep={78} col={9} />}
      {t > M.suben - 0.6 && t < S(4) - 0.2 && <Rotulo x={540} y={930} txt={mes === 0 ? `${MESES[mes]}: arranca con su gente` : sube ? `${MESES[mes]}: contrata ➕` : `${MESES[mes]}: despide ➖`} p={1} tam={40} fondo={mes === 0 ? CREMA : sube ? "#E3F6EC" : "#FFE1D8"} />}
      <Cifra x={540} y={960} txt="PERSECUCIÓN" p={rampa(t, M.persecucion - 0.2, 0.3)} tam={110} color={ROJO3} giro={-3} />
      <Rotulo x={540} y={1110} txt="inventario de más: 0" p={rampa(t, M.inventario4 - 0.3, 0.3)} tam={44} fondo="#E3F6EC" />
      <Rotulo x={540} y={1220} txt="movimiento de personal: mucho 👥↕" p={rampa(t, M.mueve - 0.3, 0.3)} tam={40} fondo="#FFE1D8" />
      {t > S(4) - 0.3 && <Actor esp="zorro-corbata" x={160} t={t} alto={300} cara="tranquila" semilla={2} />}
    </EscenaV3>
  );
}

/* ═════ 5–7 · Nivelación ═════ */
function Nivela({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(6), b: E(6), s: 1.03, x: 560, y: 980 }, { a: S(7), b: E(7), s: 1.0, x: 540, y: 968 }]);
  const inv = [200, 400, 650, 500, 100, 0];
  const q = clamp01((t - M.flojos + 0.3) / (M.vacia - M.flojos + 0.5)) * 6;
  const k = Math.min(5, Math.floor(q));
  const nivel = q <= 0 ? 0 : lerp(k ? inv[k - 1] : 0, inv[k], sale(q - k));
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Pizarron x={540} y={230} w={980} h={520} p={rampa(t, S(5) - 0.2, 0.4)} titulo="producción pareja: 50 al día">
        <Barras w={980} h={520} vals={[50, 50, 50, 50, 50, 50]} max={75} pB={(j) => rampa(t, S(5) - 0.1 + j * 0.08, 0.3)} color={() => AZUL3} txt={(v) => v} top={120} marca={q > 0 && q < 6 ? k : -1} />
      </Pizarron>
      <Cifra x={540} y={850} txt="NIVELACIÓN" p={rampa(t, M.nivelacion - 0.3, 0.3) * (1 - rampa(t, M.flojos - 0.4, 0.3))} tam={110} color={AZUL3} giro={-3} />
      {t > M.flojos - 0.5 && <Bodega x={780} y={1440} w={380} h={500} nivel={nivel} max={700} />}
      {t > M.flojos - 0.5 && <Rotulo x={780} y={820} txt={k < 3 ? "bodega se llena ⬆" : "bodega se vacía ⬇"} p={1} tam={40} fondo={k < 3 ? "#DDE3FF" : "#FFE1D8"} />}
      {t > M.estable - 0.5 && <Cuadrilla x={120} y={1300} n={4} t={t} alto={140} sep={90} />}
      <Rotulo x={260} y={1050} txt="👥 gente estable" p={rampa(t, M.estable - 0.4, 0.3)} tam={40} fondo="#E3F6EC" />
      <Rotulo x={780} y={1500} txt="💲 guardar cuesta" p={rampa(t, M.cuesta - 0.4, 0.3)} tam={42} fondo="#FFF1C4" />
      <Actor esp="zorro-corbata" x={420} t={t} alto={280} cara="feliz" semilla={2} />
    </EscenaV3>
  );
}

/* ═════ 9–10 · Mixta ═════ */
function Mixta({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.02, x: 540, y: 960 }, [{ a: S(10), b: E(10), s: 1.0, x: 540, y: 968 }]);
  const pM = rampa(t, M.combinan - 0.3, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="fabrica" t={t} dx={g.dx} dy={g.dy}>
      <Rotulo x={540} y={260} txt="💲 depende de los costos" p={rampa(t, S(9) - 0.2, 0.3)} tam={50} fondo={MANGO} />
      <Rotulo x={540} y={380} txt="casi nunca gana una pura" p={rampa(t, M.pura - 0.5, 0.3)} tam={42} />
      <Pizarron x={540} y={520} w={980} h={520} p={pM} titulo="mixta: dos o más palancas">
        {DIARIA.map((v, k) => {
          const base = 38, extra = Math.max(0, v - base);
          const x = 90 + k * 140, B = 450, esc = 4.4;
          const q = sale(rampa(t, M.combinan - 0.2 + k * 0.08, 0.4));
          return (
            <div key={k}>
              <div style={{ position: "absolute", left: x, top: B - base * esc * q, width: 100, height: base * esc * q, background: AZUL3, border: `6px solid ${TINTA}`, boxSizing: "border-box" }} />
              {extra > 0 && <div style={{ position: "absolute", left: x, top: B - (base + extra) * esc * q, width: 100, height: extra * esc * q, background: MANGO, border: `6px solid ${TINTA}`, borderBottom: "none", boxSizing: "border-box" }} />}
              <div style={{ position: "absolute", left: x - 10, width: 120, top: B + 10, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 30 }}>{MESES[k]}</div>
            </div>
          );
        })}
      </Pizarron>
      <Rotulo x={540} y={1100} txt="🟦 personal estable" p={rampa(t, M.mixta, 0.3)} tam={38} fondo="#DDE3FF" />
      <Rotulo x={540} y={1190} txt="🟨 + subcontratar lo que falta" p={rampa(t, M.palancas - 0.3, 0.3)} tam={38} fondo="#FFF1C4" />
      <Actor esp="zorro-corbata" x={920} t={t} alto={280} cara="feliz" bi={-50 * pulso(t, M.mixta, 1)} semilla={2} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "dos") return <Dos t={t} />;
  if (p.tipo === "persigue") return <Persigue t={t} />;
  if (p.tipo === "nivela") return <Nivela t={t} />;
  if (p.tipo === "mixta") return <Mixta t={t} />;
  return <Dos t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(M.una - 0.2, "pop", 0.3); fx(M.nunca - 0.4, "toc", 0.3);
fx(S(2) - 0.3, "whoosh", 0.35); [0, 1, 2, 3, 4, 5].forEach((k) => fx(M.justo - 0.4 + k * 0.1, "pop-suave", 0.15)); fx(M.contrata - 0.2, "pasos", 0.3); fx(M.despide - 0.2, "toc-grave", 0.3); fx(M.persecucion - 0.2, "golpe", 0.35);
fx(S(5) - 0.3, "whoosh", 0.35); fx(M.nivelacion - 0.3, "golpe", 0.35); fx(M.llena - 0.3, "caja", 0.3); fx(M.vacia - 0.4, "desliza", 0.3); fx(M.cuesta - 0.4, "monedas", 0.3);
sfxReto(fx, RETO.t0);
fx(M.combinan - 0.3, "pop", 0.3); fx(M.mixta - 0.3, "sello", 0.35);
fx(S(11) - 0.3, "whoosh", 0.35); [0, 1, 2].forEach((k) => fx(M.tres - 0.3 + k * 0.15, "papel", 0.25));

const CLAVE = /^(persigue|persecución:?|nivelación\.?|mixta|costos\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG03 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg03-perseguir-nivelar.mp3", golpes: GOLPES, reto: RETO });
