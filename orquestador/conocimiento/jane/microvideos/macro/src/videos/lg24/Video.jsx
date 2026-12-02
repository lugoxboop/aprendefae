/*
 * Logística · LG-24 «Sistema Q, sistema P y un solo periodo» (lg24-sistemas-q-p).
 * Ideas de las actividades de cierre del tema: Q (cantidad fija, se pide en el ROP, inventario perpetuo) frente
 * a P (periodo fijo, se pide hasta la meta, más inventario de seguridad), y el modelo de un solo periodo.
 * Render 2014, cap. 12, «Sistemas de cantidad fija (Q) y de periodo fijo (P)» y ejemplo 15 (Chris: venta 1,25 $,
 * costo 0,70 $, recuperación 0,30 $ → Cs 0,55, Co 0,40, nivel 0,55/0,95 = 0,579 → Z 0,20; media 120, σ 15 →
 * 123). Las gráficas de las escenas 2-3 son ilustrativas. Actividades de Gen log26-inv-h11 y h12.
 */
import { MANGO, TINTA } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Cifra, Rotulo, sfxReto, RETO_S, ROJO3, VERDE3, AZUL3, TEJA } from "../../comun/v3.jsx";
import { Actor, Pizarron, Calculo, Tarjeta, rampa, pulso, sale, lerp, clamp01 } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, 0.2, RETO_S + 0.4, 0.2] });
const { S, E, W } = T;
const M = {
  baja: W(1, "baja", 0.2), semanas: W(1, "semanas,", 0.45), pase: W(1, "pase", 0.6), colchon: W(1, "colchón?", 0.95),
  q: W(2, "Q,", 0.1), fija: W(2, "fija:", 0.2), d200: W(2, "200,", 0.35), toca: W(2, "toca", 0.5), vigilar: W(2, "vigilar", 0.85),
  p: W(3, "P,", 0.1), periodo: W(3, "periodo", 0.2), revisa: W(3, "revisa", 0.55), meta: W(3, "meta.", 0.95),
  nadie: W(4, "nadie", 0.2), mas: W(4, "más", 0.7), seg: W(4, "seguridad.", 0.95),
  dia: W(5, "día:", 0.4), chris: W(5, "Chris.", 0.95),
  v125: W(6, "1,25,", 0.2), c70: W(6, "70", 0.5), r30: W(6, "30.", 0.95),
  faltar: W(7, "Faltar", 0.05), c55: W(7, "55", 0.4), sobrar: W(7, "Sobrar,", 0.75), c40: W(7, "40.", 0.95),
  nivel: W(8, "Nivel", 0.05), n579: W(8, "0,579.", 0.95),
  vende: W(9, "Vende", 0.05), m120: W(9, "120", 0.3),
  poco: W(10, "poco", 0.1), z: W(10, "Z", 0.25), r123: W(10, "123.", 0.95),
  ahora: W(11, "Ahora", 0.05), qp: W(11, "Q", 0.7),
};
const RETO = { t0: E(9) + 0.2, a: "Más de 120", b: "Menos de 120", gana: "a", y: 440, pregunta: "Nivel de servicio 0,579…" };
const GOLPES = [{ t: 0.1, f: 1 }, { t: M.seg, f: 0.6 }, { t: M.n579, f: 0.6 }, { t: RETO.t0 + RETO_S, f: 0.8 }, { t: M.r123, f: 0.6 }];
const im = golpe(GOLPES);

/* gráficas ilustrativas: Q (pide 200 cada vez que toca el ROP) y P (revisa cada 2 semanas y pide hasta la meta) */
const GW = 1000, GH = 460, X0 = 70, X1 = 950, Y0 = 380, YT = 90;
const gx = (d) => X0 + (d * (X1 - X0)) / 28;
const gy = (v) => Y0 - ((Y0 - YT) * v) / 300;
const USO = [14, 9, 12, 17, 10, 13, 8, 15, 11, 16, 12, 9, 14, 10, 13, 18, 9, 12, 15, 11, 10, 14, 12, 16, 9, 13, 11, 15];
function trazoQ() { const pts = []; let v = 240; for (let d = 0; d < 28; d++) { pts.push([gx(d), gy(v)]); v -= USO[d]; if (v <= 80) { pts.push([gx(d + 1), gy(v)]); v += 200; } } return pts; }
function trazoP() { const pts = []; let v = 250; for (let d = 0; d < 28; d++) { pts.push([gx(d), gy(v)]); v -= USO[d]; if ((d + 1) % 14 === 0) { pts.push([gx(d + 1), gy(v)]); v = 280; } } return pts; }
const PQ = trazoQ(), PP = trazoP();
const camino = (pts) => pts.map((q, i) => `${i ? "L" : "M"}${q[0]},${q[1]}`).join(" ");
function Grafica({ pts, p, color, linea, txtLinea, pL, marcas = [] }) {
  return (
    <svg width={GW} height={GH} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <line x1={X0} x2={X1} y1={Y0} y2={Y0} stroke={TINTA} strokeWidth={6} />
      {pL > 0 && <><line x1={X0} x2={X0 + (X1 - X0) * sale(pL)} y1={gy(linea)} y2={gy(linea)} stroke={VERDE3} strokeWidth={6} strokeDasharray="18 12" />
        <text x={X1} y={gy(linea) - 14} textAnchor="end" fontFamily="Sora" fontWeight={800} fontSize={34} fill={VERDE3} opacity={pL}>{txtLinea}</text></>}
      {marcas.map((d) => <line key={d} x1={gx(d)} x2={gx(d)} y1={YT - 20} y2={Y0} stroke={AZUL3} strokeWidth={5} strokeDasharray="8 8" opacity={pL} />)}
      <path d={camino(pts)} fill="none" stroke={color} strokeWidth={8} strokeLinejoin="round" pathLength="1" strokeDasharray="1 1" strokeDashoffset={1 - clamp01(p)} />
    </svg>
  );
}

const PLANOS = [
  { tipo: "gancho", desde: 0 },
  { tipo: "sistemas", desde: S(2) - 0.3, entra: "barrido" },
  { tipo: "chris", desde: S(5) - 0.3, entra: "barrido-izq" },
  { tipo: "final", desde: S(11) - 0.3, entra: "zoom" },
  { tipo: "cierre", desde: E(11) - 0.9, entra: "fundido" },
];

/* ═════ 1 · Dos bodegas ═════ */
function Gancho({ t, cierre = false }) {
  const g = im(t);
  const cam = cierre ? mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: E(11) - 0.9, b: T.DURACION_S, s: 1.06, x: 540, y: 940 }])
    : mover(t, { s: 1.07, x: 540, y: 860 }, [{ a: 0.2, b: E(1), s: 1.0, x: 540, y: 968 }]);
  const aguja = 40 * Math.sin(t * 2);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="BODEGAS" icono="▦">
      <Tarjeta x={290} y={240} w={440} ic="📉" titulo="pide cuando baja" sub="vigila el saldo" p={cierre ? 1 : rampa(t, M.baja - 0.4, 0.3)} fondo="#DDE3FF" giro={-3} tam={46} />
      <Tarjeta x={790} y={240} w={440} ic="📅" titulo="cada 2 semanas" sub="pase lo que pase" p={cierre ? 1 : rampa(t, M.semanas - 0.4, 0.3)} fondo="#FFF1C4" giro={3} tam={46} />
      <div style={{ position: "absolute", left: 290 - 6, top: 590, width: 12, height: 90, background: ROJO3, transformOrigin: "50% 100%", transform: `rotate(${aguja}deg)`, opacity: cierre ? 1 : rampa(t, M.baja, 0.3), borderRadius: 6 }} />
      <Rotulo x={540} y={790} txt="¿cuál necesita más colchón?" p={cierre ? 1 : rampa(t, M.colchon - 0.6, 0.3)} tam={46} fondo={MANGO} giro={-2} />
      <Actor esp="hamster-gorra" x={540} t={t} alto={300} cara={cierre ? "guino" : "tranquila"} cab={10 * pulso(t, M.colchon - 0.2, 1.2)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 2–4 · Q y P ═════ */
function Sistemas({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(3), b: E(3), s: 1.03, x: 540, y: 1000 }, { a: S(4), b: E(4), s: 1.0, x: 540, y: 968 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="BODEGAS" icono="▦">
      <Pizarron x={540} y={170} w={GW} h={GH} p={1} titulo="sistema Q · cantidad fija">
        <Grafica pts={PQ} p={rampa(t, M.q - 0.2, 1.6)} color={AZUL3} linea={80} txtLinea="ROP" pL={rampa(t, M.toca - 0.3, 0.4)} />
      </Pizarron>
      <Rotulo x={260} y={690} txt="siempre 200" p={rampa(t, M.d200 - 0.3, 0.3)} tam={40} fondo="#DDE3FF" giro={-2} />
      <Rotulo x={760} y={690} txt="👁 vigila el saldo siempre" p={rampa(t, M.vigilar - 0.3, 0.3)} tam={36} fondo="#DDE3FF" giro={2} />
      <Pizarron x={540} y={830} w={GW} h={GH} p={rampa(t, M.p - 0.4, 0.3)} titulo="sistema P · periodo fijo">
        <Grafica pts={PP} p={rampa(t, M.p - 0.2, 1.6)} color={TEJA} linea={280} txtLinea="meta" pL={rampa(t, M.meta - 0.4, 0.4)} marcas={[14, 28]} />
      </Pizarron>
      <Rotulo x={260} y={1350} txt="cada 2 semanas" p={rampa(t, M.revisa - 0.3, 0.3)} tam={40} fondo="#FFF1C4" giro={-2} />
      <Rotulo x={760} y={1350} txt="😴 entre revisiones nadie mira" p={rampa(t, M.nadie - 0.3, 0.3)} tam={34} fondo="#FFE1D8" giro={2} />
      <Rotulo x={540} y={1460} txt="P necesita más colchón" p={rampa(t, M.mas - 0.3, 0.3)} tam={50} fondo={ROJO3} color="#fff" />
    </EscenaV3>
  );
}

/* ═════ 5–10 · Los periódicos de Chris ═════ */
function Chris({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(7), b: E(8), s: 1.03, x: 540, y: 930 }, { a: S(10), b: E(10), s: 1.05, x: 540, y: 900 }]);
  const enReto = t > RETO.t0 - 1.0 && t < RETO.t0 + RETO_S + 2.7;
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero={null} icono="📰">
      <Cifra x={540} y={230} txt="📰 sirve un día" p={rampa(t, M.dia - 0.3, 0.3)} tam={80} color={TINTA} />
      <Tarjeta x={200} y={330} w={310} titulo="$1,25" sub="lo vende" p={rampa(t, M.v125 - 0.3, 0.3)} tam={52} fondo="#DDF3E6" />
      <Tarjeta x={540} y={330} w={310} titulo="$0,70" sub="le cuesta" p={rampa(t, M.c70 - 0.3, 0.3)} tam={52} fondo="#FFF1C4" />
      <Tarjeta x={880} y={330} w={310} titulo="$0,30" sub="recupera si sobra" p={rampa(t, M.r30 - 0.3, 0.3)} tam={52} fondo="#DDE3FF" />
      <Calculo x={300} y={640} partes="faltar" res="$0,55" p={rampa(t, M.faltar - 0.3, 0.3)} pr={rampa(t, M.c55 - 0.3, 0.3)} tam={50} fondo="#FFE1D8" />
      <Calculo x={780} y={640} partes="sobrar" res="$0,40" p={rampa(t, M.sobrar - 0.3, 0.3)} pr={rampa(t, M.c40 - 0.3, 0.3)} tam={50} fondo="#DDE3FF" />
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", opacity: enReto ? 0 : rampa(t, M.nivel - 0.3, 0.3) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, fontFamily: "Sora", fontWeight: 800, fontSize: 52, color: TINTA, background: "#FFF6E0", border: `7px solid ${TINTA}`, borderRadius: 26, padding: "10px 30px" }}>
          <span>nivel =</span>
          <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center" }}><span>0,55</span><span style={{ alignSelf: "stretch", height: 6, background: TINTA }} /><span>0,55 + 0,40</span></span>
          <span>=</span>
          <span style={{ color: "#fff", background: VERDE3, borderRadius: 18, padding: "0 18px 4px", border: `5px solid ${TINTA}`, opacity: rampa(t, M.n579 - 0.3, 0.3) }}>0,579</span>
        </div>
      </div>
      <Calculo x={540} y={1110} partes="120 + 0,20 × 15 =" res="123" p={rampa(t, M.z - 0.3, 0.3)} pr={rampa(t, M.r123 - 0.3, 0.3)} tam={58} />
      <Rotulo x={540} y={1230} txt="Z = 0,20 · pide un poco más" p={rampa(t, M.poco - 0.3, 0.3)} tam={40} fondo={MANGO} />
      <Actor esp="hamster-gorra" x={940} y={1560} t={t} alto={230} cara={t > M.r123 ? "feliz" : "tranquila"} bi={-40 * pulso(t, M.r123 - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

/* ═════ 11 · Ahora tú: Q o P ═════ */
function Final({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 968 }, [{ a: S(11), b: E(11), s: 1.04, x: 540, y: 920 }]);
  return (
    <EscenaV3 cam={cam} mundo="bodega" t={t} dx={g.dx} dy={g.dy} letrero="BODEGAS" icono="▦">
      <Tarjeta x={290} y={260} w={460} titulo="Sistema Q" sub="cantidad fija · se pide en el ROP" p={rampa(t, S(11) - 0.2, 0.3)} fondo="#DDE3FF" tam={56} />
      <Tarjeta x={790} y={260} w={460} titulo="Sistema P" sub="periodo fijo · se pide hasta la meta" p={rampa(t, S(11), 0.3)} fondo="#FFF1C4" tam={56} />
      <Actor esp="hamster-gorra" x={540} t={t} alto={300} cara="feliz" bd={-50 * pulso(t, M.ahora - 0.2, 1)} semilla={7} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "gancho") return <Gancho t={t} />;
  if (p.tipo === "sistemas") return <Sistemas t={t} />;
  if (p.tipo === "chris") return <Chris t={t} />;
  if (p.tipo === "final") return <Final t={t} />;
  return <Gancho t={t} cierre />;
};

const [SFX, fx] = hazSfx();
fx(0.05, "golpe", 0.45); fx(M.baja - 0.4, "baja", 0.3); fx(M.semanas - 0.4, "papel", 0.3); fx(M.colchon - 0.6, "toc-grave", 0.3);
fx(S(2) - 0.3, "whoosh", 0.35); fx(M.q - 0.2, "tiza-larga", 0.28); fx(M.d200 - 0.3, "pop", 0.25); fx(M.toca - 0.3, "ding", 0.28); fx(M.vigilar - 0.3, "pop", 0.25);
fx(M.p - 0.2, "tiza-larga", 0.28); fx(M.revisa - 0.3, "campana", 0.25); fx(M.meta - 0.4, "ding", 0.28); fx(M.nadie - 0.3, "suspiro", 0.25); fx(M.mas - 0.3, "golpe", 0.3);
fx(S(5) - 0.3, "whoosh", 0.35); fx(M.dia - 0.3, "papel", 0.3); [M.v125, M.c70, M.r30].forEach((tt) => fx(tt - 0.3, "monedas", 0.2));
fx(M.c55 - 0.3, "ding", 0.25); fx(M.c40 - 0.3, "ding", 0.25); fx(M.nivel - 0.3, "pop", 0.25); fx(M.n579 - 0.3, "ding-doble", 0.3);
sfxReto(fx, RETO.t0);
fx(M.z - 0.3, "toc", 0.25); fx(M.r123 - 0.3, "ding-doble", 0.32);
fx(S(11) - 0.3, "whoosh", 0.35); fx(E(11) - 0.9, "whoosh", 0.3);

const CLAVE = /^(Q,?|P,?|seguridad\.?|0,579\.?|123\.?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const LG24 = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/lg24-sistemas-q-p.mp3", golpes: GOLPES, reto: RETO });
