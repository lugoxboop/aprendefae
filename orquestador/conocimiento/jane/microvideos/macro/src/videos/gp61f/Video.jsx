/*
 * Gestión de Proyectos · GP-61 «Controlar los costos», formato «Felicidades» (gp61f).
 * Una idea: el análisis del valor ganado compara valor planificado, valor ganado y costo real; de ahí salen la
 *   variación del costo (VG − CR), la del cronograma (VG − VP) y el índice de desempeño del costo (VG ÷ CR).
 * Fuente: PMBOK 6.ª ed., Parte 1, 7.4 Controlar los Costos (pp. 257-269): análisis del valor ganado, valor
 *   planificado (presupuesto del trabajo programado), valor ganado (presupuesto del trabajo completado), costo real
 *   (p. 261); variación del cronograma SV = EV − PV y del costo CV = EV − AC, negativas = atraso y sobrecosto
 *   (p. 262); índice CPI = EV / AC, menor que 1 indica sobrecosto (p. 263).
 *   Ejemplo: 10 puestos × 100 = 1.000; a hoy VP 600, VG 500, CR 650 → CV −150, SV −100, CPI 0,77.
 */
import { TINTA, MANGO } from "../../comun/base.jsx";
import { crearTiempo } from "../../comun/tiempo.js";
import { hazSfx, mover } from "../../comun/Video.jsx";
import { EscenaV3, Rotulo, Cifra, sfxReto, RETO_S } from "../../comun/v3.jsx";
import { Actor } from "../lg/piezas.jsx";
import { marcoLG, golpe } from "../lg/marco.jsx";
import { Chip, Tablon, Polvo, Chispas, Logro, Globo, arco, caida, rampa, sale, pulso, lerp, clamp01, rebote, VERDE3, ROJO3, AZUL3 } from "../gpf/piezas.jsx";
import DATOS from "./tiempos.json";

const T = crearTiempo(DATOS, { extra: [0.3, 0.25, 0.25, 0.25, 0.25, 0.25, 0.2, RETO_S + 0.4, 0.25, 0.3, 0.25, 0.25] });
const { S, E, W } = T;
const M = {
  diez: W(1, "diez", 0.15), cien: W(1, "cien", 0.5), bien: W(1, "bien", 0.8), mal: W(1, "mal?", 0.95),
  gasto: W(2, "gastó", 0.5),
  planificado: W(3, "planificado:", 0.2), hoy: W(3, "hoy,", 0.55), seis: W(3, "seis", 0.7), seiscientos: W(3, "Seiscientos.", 0.95),
  ganado: W(4, "ganado:", 0.2), termino: W(4, "terminó,", 0.5), cinco: W(4, "cinco", 0.65), quinientos: W(4, "Quinientos.", 0.95),
  real: W(5, "real:", 0.25), gasto5: W(5, "gastó.", 0.55), seiscientos5: W(5, "Seiscientos", 0.75),
  menos6: W(6, "menos", 0.25), ciento: W(6, "ciento", 0.55), paso: W(6, "pasó", 0.8),
  trampa: W(7, "trampa.", 0.2),
  atrasada: W(8, "Atrasada.", 0.05), menos8: W(8, "menos", 0.4), cienN: W(8, "cien.", 0.95),
  entre: W(9, "entre", 0.2), uno: W(9, "uno:", 0.45), peso: W(9, "peso", 0.6), rinde: W(9, "rinde", 0.7),
  feli: W(10, "Felicidades:", 0.05),
  sirve: W(11, "sirve?", 0.1), tres: W(11, "tres", 0.25), tarde: W(11, "tarde,", 0.55), caro: W(11, "caro,", 0.8), dos: W(11, "dos.", 0.97),
  ahora: W(12, "Ahora", 0.05), calcula: W(12, "calcula", 0.35),
};
const RETO = { t0: E(7) + 0.2, a: "Adelantada", b: "Atrasada", gana: "b", y: 1000, pregunta: "¿Va atrasada o adelantada?" };
const GOLPES = [{ t: 0.3, f: 0.4 }, { t: M.seiscientos, f: 0.5 }, { t: M.quinientos, f: 0.5 }, { t: M.seiscientos5, f: 0.6 }, { t: M.ciento, f: 0.7 }, { t: RETO.t0 + RETO_S, f: 0.6 }, { t: M.cienN, f: 0.6 }, { t: M.feli, f: 0.75 }, { t: M.ahora + 0.35, f: 0.6 }];
const im = golpe(GOLPES);

const PLANOS = [
  { tipo: "inicio", desde: 0 },
  { tipo: "valores", desde: S(3) - 0.35, entra: "barrido" },
  { tipo: "logro", desde: S(10) - 0.25, entra: "destello" },
  { tipo: "cierre", desde: S(12) - 0.3, entra: "zoom" },
];
const PIA = { esp: "hamster-gorra", semilla: 7 };
const CARMEN = { esp: "gato-gafas", semilla: 6 };

/* un puesto de feria: toldo y mostrador; hecho (color) o pendiente (contorno punteado) */
function Puesto({ x, y, w = 150, hecho = 1, plan = 0, p = 1, t = 0 }) {
  if (p <= 0) return null;
  const { dy, sq } = caida(p, 600);
  const h = w * 1.0;
  return (
    <div style={{ position: "absolute", left: x - w / 2, top: y - h + dy, width: w, height: h, transformOrigin: "50% 100%", transform: `scale(${1 + sq * 0.4}, ${1 - sq})` }}>
      {plan > 0 && <div style={{ position: "absolute", inset: -14, border: `6px dashed ${AZUL3}`, borderRadius: 16, opacity: plan }} />}
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: h * 0.34, borderRadius: "14px 14px 4px 4px", border: `6px solid ${TINTA}`, background: hecho > 0.5 ? "repeating-linear-gradient(90deg,#3FA36B 0 24px,#FFF6E8 24px 48px)" : "#EFE7DA", opacity: 0.35 + 0.65 * hecho }} />
      <div style={{ position: "absolute", left: 12, right: 12, top: h * 0.34, bottom: h * 0.3, borderLeft: `6px solid ${TINTA}`, borderRight: `6px solid ${TINTA}`, opacity: 0.35 + 0.65 * hecho }} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: h * 0.32, borderRadius: 10, border: `6px solid ${TINTA}`, background: hecho > 0.5 ? "#F2C46D" : "#EFE7DA", opacity: 0.35 + 0.65 * hecho, boxShadow: "8px 10px 0 rgba(30,18,10,.18)" }} />
    </div>
  );
}

function Inicio({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 960 }, [{ a: S(2) - 0.3, b: S(2) + 0.5, s: 1.0, x: 540, y: 900 }]);
  const recibo = rampa(t, M.gasto - 0.5, 0.4);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {Array.from({ length: 10 }, (_, k) => <Puesto key={k} x={150 + (k % 5) * 195} y={k < 5 ? 470 : 740} w={150} hecho={k < 5 ? 1 : 0} p={rampa(t, 0.05 + k * 0.08, 0.45)} t={t} />)}
      {Array.from({ length: 10 }, (_, k) => <Chip key={"c" + k} x={150 + (k % 5) * 195} y={(k < 5 ? 470 : 740) + 40} ic="" txt="$100" p={rampa(t, M.cien - 0.2 + k * 0.03, 0.3)} tam={28} fondo="#FFF0C8" giro={((k * 37) % 10) - 5} />)}
      <Chip x={330} y={930} ic="👍" txt="¿bien?" p={rampa(t, M.bien - 0.3, 0.3)} tam={44} fondo="#DDF5E6" giro={-4} />
      <Chip x={750} y={930} ic="👎" txt="¿mal?" p={rampa(t, M.mal - 0.3, 0.3)} tam={44} fondo="#FFE1D8" giro={4} />
      {/* el recibo solo no basta */}
      {recibo > 0 && <div style={{ position: "absolute", left: 360, top: 980, width: 360, padding: "16px 20px 22px", background: "#FFFDF6", border: `7px solid ${TINTA}`, borderRadius: 12, fontFamily: "Sora", fontWeight: 800, fontSize: 44, color: TINTA, textAlign: "center", transform: `scale(${rebote(recibo)}) rotate(-3deg)`, boxShadow: "12px 14px 0 rgba(30,18,10,.22)" }}>🧾 gastado: $650<div style={{ fontSize: 80, color: ROJO3, lineHeight: 1 }}>?</div></div>}
      <Actor esp={CARMEN.esp} x={150} y={1570} t={t} alto={400} semilla={CARMEN.semilla} cara="tranquila" bd={-80 * pulso(t, M.bien - 0.3, 1.2)} />
      <Actor esp={PIA.esp} x={920} y={1560} t={t} alto={440} semilla={PIA.semilla} cara={t > M.gasto ? "triste" : "feliz"} bi={-70 * pulso(t, M.diez - 0.2, 1.2)} ladeo={-6 * pulso(t, M.gasto, 1.4)} />
    </EscenaV3>
  );
}

/* tres barras: VP, VG, CR. 1 peso = 0,85 px */
const BASE = 1050, K = 0.8;
const BARRAS = [
  { id: "VP", nombre: "valor planificado", v: 600, x: 220, color: AZUL3, t0: M.seiscientos - 0.6 },
  { id: "VG", nombre: "valor ganado", v: 500, x: 470, color: VERDE3, t0: M.quinientos - 0.6 },
  { id: "CR", nombre: "costo real", v: 650, x: 720, color: ROJO3, t0: M.seiscientos5 - 0.6 },
];
const tope = (b) => BASE - b.v * K;

/* corchete entre dos alturas con la diferencia */
function Corchete({ x, y1, y2, p, txt, color, lado = 1, tx, ty, x0 }) {
  if (p <= 0) return null;
  const e = sale(p);
  return (
    <>
      <svg width="1080" height="1935" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <path d={`M ${x} ${y1} h ${24 * lado} V ${lerp(y1, y2, e)} h ${-24 * lado}`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
        <line x1={x0 ?? x - 150 * lado} y1={y1} x2={x} y2={y1} stroke={color} strokeWidth={5} strokeDasharray="12 10" opacity={e} />
        <line x1={x0 ?? x - 150 * lado} y1={y2} x2={x} y2={y2} stroke={color} strokeWidth={5} strokeDasharray="12 10" opacity={e} />
      </svg>
      <Cifra x={tx ?? x + 90 * lado} y={ty ?? (y1 + y2) / 2} txt={txt} p={clamp01(p * 1.5 - 0.3)} tam={58} color={color} />
    </>
  );
}

function Valores({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [
    { a: S(6) - 0.2, b: S(6) + 0.4, s: 1.04, x: 560, y: 820 },
    { a: S(9) - 0.2, b: S(9) + 0.4, s: 1.0, x: 540, y: 900 },
  ]);
  const enReto = t > RETO.t0 - 0.2 && t < S(8) + 0.3;
  const plan = rampa(t, M.hoy - 0.3, 0.4);
  const cv = rampa(t, M.menos6 - 0.3, 0.6) * (1 - rampa(t, RETO.t0 - 0.4, 0.3));
  const sv = rampa(t, M.menos8 - 0.3, 0.6) * (1 - rampa(t, S(9) - 0.2, 0.3));
  const cpi = rampa(t, M.entre - 0.3, 0.5);
  const moneda = rampa(t, M.peso - 0.3, 0.8);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {/* los diez puestos arriba: 6 debían estar (contorno azul), 5 están hechos */}
      {Array.from({ length: 10 }, (_, k) => <Puesto key={k} x={95 + k * 99} y={330} w={82} hecho={k < 5 ? rampa(t, M.termino - 0.4 + k * 0.08, 0.3) : 0} plan={k < 6 ? plan : 0} p={rampa(t, S(3) - 0.2 + k * 0.03, 0.4)} t={t} />)}
      <Rotulo x={350} y={175} txt="debían estar: 6" p={plan * (1 - rampa(t, M.ganado - 0.3, 0.3))} tam={38} fondo="#DDE3FF" giro={-2} />
      <Rotulo x={300} y={175} txt="hechos: 5" p={rampa(t, M.cinco - 0.3, 0.3) * (1 - rampa(t, S(5) - 0.2, 0.3))} tam={38} fondo="#DDF5E6" giro={2} />
      {BARRAS.map((b, k) => {
        const p = rampa(t, b.t0, 0.7);
        if (p <= 0) return null;
        const hgt = b.v * K * sale(p);
        const op = enReto ? 0.4 : 1;
        return (
          <div key={b.id} style={{ opacity: op }}>
            <div style={{ position: "absolute", left: b.x - 95, top: BASE - hgt, width: 190, height: hgt, background: b.color, border: `8px solid ${TINTA}`, borderRadius: "16px 16px 4px 4px", boxShadow: "14px 0 0 rgba(30,18,10,.2)" }} />
            <div style={{ position: "absolute", left: b.x - 110, width: 220, top: BASE - hgt - 84, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 58, color: TINTA }}>{Math.round(b.v * sale(p))}</div>
            <div style={{ position: "absolute", left: b.x - 125, width: 250, top: BASE + 18, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 30, lineHeight: 1.05, color: TINTA, background: "rgba(255,253,246,.92)", border: `5px solid ${TINTA}`, borderRadius: 14, padding: "2px 0 8px" }}><div style={{ fontSize: 48, color: b.color }}>{b.id}</div>{b.nombre}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 100, right: 220, top: BASE, height: 10, background: TINTA, borderRadius: 6, opacity: rampa(t, S(3) - 0.2, 0.3) }} />
      {/* CV = VG − CR */}
      <Corchete x={840} x0={470} y1={tope(BARRAS[1])} y2={tope(BARRAS[2])} p={cv} txt="−150" color={ROJO3} lado={1} />
      <Rotulo x={700} y={410} txt="💸 variación del costo" p={rampa(t, M.paso - 0.3, 0.3) * (1 - rampa(t, RETO.t0 - 0.4, 0.3))} tam={40} fondo="#FFE1D8" giro={2} />
      {/* SV = VG − VP */}
      <Corchete x={345} x0={220} y1={tope(BARRAS[1])} y2={tope(BARRAS[0])} p={sv} txt="−100" color={AZUL3} lado={1} tx={345} ty={tope(BARRAS[0]) - 130} />
      <Rotulo x={420} y={410} txt="🐢 variación del cronograma" p={rampa(t, M.atrasada - 0.2, 0.3) * (1 - rampa(t, S(9) - 0.2, 0.3))} tam={44} fondo="#DDE3FF" giro={-2} />
      {/* CPI = VG ÷ CR */}
      {cpi > 0 && <div style={{ position: "absolute", left: 470 - 300, top: 350, width: 600, padding: "14px 0 18px", textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 56, color: TINTA, background: "#FFFDF6", border: `8px solid ${TINTA}`, borderRadius: 22, transform: `scale(${rebote(cpi)}) rotate(-2deg)`, boxShadow: "12px 14px 0 rgba(30,18,10,.22)" }}>
        500 ÷ 650 = <span style={{ color: ROJO3 }}>0,77</span><div style={{ fontSize: 30 }}>índice de desempeño del costo &lt; 1</div></div>}
      {moneda > 0 && <div style={{ position: "absolute", left: 430, top: 660, fontSize: 140, transform: `scale(${lerp(1.2, 0.77, sale(moneda))})`, filter: "drop-shadow(8px 12px 0 rgba(30,18,10,.25))" }}>🪙</div>}
      <Actor esp={PIA.esp} x={enReto ? 990 : 950} y={1580} t={t} alto={400} semilla={PIA.semilla} cara={t > M.menos6 && t < E(9) + 0.3 ? "triste" : "tranquila"}
        bi={-60 * pulso(t, M.planificado - 0.2, 1)} bd={-60 * pulso(t, M.ganado - 0.2, 1) - 60 * pulso(t, M.real - 0.2, 1)} />
    </EscenaV3>
  );
}

function LogroPlano({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.04, x: 540, y: 860 }, [{ a: M.feli - 0.1, b: M.feli + 0.9, s: 0.98, x: 540, y: 900 }]);
  const luz = rampa(t, M.feli - 0.15, 0.5);
  const fin = S(11) - 0.2;
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      <div style={{ position: "absolute", left: 120, top: 520, width: 840, height: 640, borderRadius: 30, border: `10px solid rgba(245,184,46,${0.5 + 0.5 * luz})`, boxShadow: `0 0 ${70 * luz}px ${20 * luz}px rgba(255,214,120,.6)` }} />
      {BARRAS.map((b) => (
        <div key={b.id}>
          <div style={{ position: "absolute", left: b.x - 95, top: tope(b), width: 190, height: b.v * K, background: b.color, border: `8px solid ${TINTA}`, borderRadius: "16px 16px 4px 4px" }} />
          <div style={{ position: "absolute", left: b.x - 100, width: 200, top: BASE + 16, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: b.color }}>{b.id}</div>
        </div>
      ))}
      <Logro t={t} t0={M.feli + 0.1} hasta={fin} termino="VALOR GANADO" nombre="análisis del valor ganado" x={540} y={400} tam={110} />
      {[["3️⃣", "números", M.tres], ["⏱️", "¿tarde?", M.tarde], ["💲", "¿caro?", M.caro]].map(([ic, txt, t0], k) => <Chip key={txt} x={[200, 540, 880][k]} y={380} ic={ic} txt={txt} p={rampa(t, t0 - 0.3, 0.3)} tam={44} fondo={["#FFF0C8", "#DDE3FF", "#FFE1D8"][k]} giro={[-3, 1, 3][k]} />)}
      <Actor esp={CARMEN.esp} x={140} y={1590} t={t} alto={360} semilla={CARMEN.semilla} cara="feliz" op={rampa(t, fin, 0.4)} />
      <Actor esp={PIA.esp} x={940} y={1590} t={t} alto={380} semilla={PIA.semilla} cara={t < fin ? "estrellas" : "feliz"}
        salto={120 * pulso(t, M.feli, 0.6) + 50 * pulso(t, M.feli + 0.6, 0.45)} aplasta={0.14 * pulso(t, M.feli - 0.25, 0.25) + 0.12 * pulso(t, M.feli + 0.55, 0.15)} bi={-90 * luz * (t < fin ? 1 : 0)} bd={-90 * luz * (t < fin ? 1 : 0)} />
    </EscenaV3>
  );
}

function Cierre({ t }) {
  const g = im(t);
  const cam = mover(t, { s: 1.0, x: 540, y: 900 }, [{ a: M.ahora + 0.4, b: T.DURACION_S, s: 1.08, x: 540, y: 840 }]);
  return (
    <EscenaV3 cam={cam} mundo="taller" t={t} dx={g.dx} dy={g.dy}>
      {BARRAS.map((b, k) => {
        const p = rampa(t, M.calcula - 0.3 + k * 0.2, 0.6);
        const hgt = 300 * sale(p);
        return (
          <div key={b.id}>
            <div style={{ position: "absolute", left: b.x - 95, top: BASE - hgt, width: 190, height: hgt, background: "#FFFDF6", border: `8px dashed ${b.color}`, borderRadius: "16px 16px 4px 4px", opacity: p > 0 ? 1 : 0 }} />
            <Cifra x={b.x} y={BASE - hgt - 50} txt="?" p={p} tam={70} color={b.color} />
            <div style={{ position: "absolute", left: b.x - 100, width: 200, top: BASE + 16, textAlign: "center", fontFamily: "Sora", fontWeight: 800, fontSize: 48, color: b.color, opacity: rampa(t, S(12) - 0.3, 0.3) }}>{b.id}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 120, right: 120, top: BASE, height: 10, background: TINTA, borderRadius: 6 }} />
      <Tablon x={540} y={330} w={640} h={170} txt="💰 tu proyecto" tam={54} p={rampa(t, S(12) - 0.3, 0.5)} alto={700} color="#FFF0C8" />
      <Actor esp={PIA.esp} x={920} y={1580} t={t} alto={400} semilla={PIA.semilla} cara="guino" bd={-80 * pulso(t, M.ahora + 0.4, 1.4)} />
    </EscenaV3>
  );
}

const pinta = (p, t) => {
  if (p.tipo === "inicio") return <Inicio t={t} />;
  if (p.tipo === "valores") return <Valores t={t} />;
  if (p.tipo === "logro") return <LogroPlano t={t} />;
  return <Cierre t={t} />;
};

const [SFX, fx] = hazSfx();
[0, 3, 6, 9].forEach((k) => fx(0.05 + k * 0.08 + 0.25, "el-bloque-cae", 0.22));
fx(M.cien - 0.2, "el-monedas", 0.3); fx(M.bien - 0.3, "pop-suave", 0.26); fx(M.mal - 0.3, "pop-suave", 0.26);
fx(M.gasto - 0.5, "el-caja-registradora", 0.35);
fx(S(3) - 0.35, "el-whoosh", 0.3); fx(M.hoy - 0.3, "el-marcador", 0.28);
BARRAS.forEach((b) => { fx(b.t0, "el-sube", 0.3); fx(b.t0 + 0.65, "el-encaje", 0.3); });
fx(M.termino - 0.4, "el-brocha", 0.3); fx(M.real - 0.3, "el-caja-registradora", 0.3);
fx(M.menos6 - 0.3, "el-marcador", 0.3); fx(M.ciento - 0.1, "el-reloj-alarma", 0.25);
fx(M.trampa - 0.2, "el-hueco", 0.3);
sfxReto(fx, RETO.t0);
fx(M.menos8 - 0.3, "el-marcador", 0.3); fx(M.atrasada - 0.2, "el-tictac", 0.25);
fx(M.entre - 0.3, "el-papel", 0.3); fx(M.peso - 0.3, "el-monedas", 0.3);
fx(M.feli - 0.2, "el-luces", 0.4); fx(M.feli, "el-logro", 0.45);
[M.tres, M.tarde, M.caro].forEach((x) => fx(x - 0.3, "pop-suave", 0.28));
fx(S(12) - 0.3, "el-whoosh", 0.3); fx(S(12) - 0.3 + 0.28, "el-bloque-cae", 0.3); [0, 1, 2].forEach((k) => fx(M.calcula - 0.3 + k * 0.2, "el-sube", 0.22));

const CLAVE = /^(planificado:?|ganado:?|real:?|valor|presupuesto\.?|Atrasada\.?|Felicidades:?)[.,:;?…!¡»]*$/i;
export const DURACION = T.DURACION_S;
export const RETO_SILENCIO = [RETO.t0 - 0.2, RETO.t0 + RETO_S];
export const GP61F = marcoLG({ T, planos: PLANOS, pinta, sfx: SFX, clave: CLAVE, audio: "audio/gp61f-valor-ganado.mp3", golpes: GOLPES, reto: RETO });
