/*
 * pro-de-h03 · ¿PASA EL UMBRAL? (Gen) — DE4 hechos portadores y consenso. Medio, 25 FP.
 *
 * Ingenio: Acero aceptaba como hecho portador de futuro lo que tuviera entre 75 % y 100 % de
 * consenso. El analista recibe tableros de barras (un hecho por barra, con su cifra) y una línea de
 * umbral: toca las barras que quedan DENTRO y comprueba. Al comprobar, la línea punteada corta el
 * tablero y cada barra dice «dentro» o «fuera» (con ✓/✗ y palabra, no solo color).
 * Tres tableros con el mismo hilo: 1) el mini-Delphi de Altomira (inventado) con el 75 % de Acero;
 * la trampa es un hecho que DISMINUYE con 77 %: entra igual (el umbral mide acuerdo, no dirección).
 * 2) La gerente propone ser más exigente (80 %, hipotético) y se prueba con la figura 3 real de Acero.
 * 3) Los rasgos de la sociedad del futuro del mismo estudio, con décimas: 80,25 % entra, 79,9 % no.
 * Gancho visual: el tablero de consenso con la línea de umbral que corta en vivo.
 * Progresión: cifras lejos del umbral → cerca del umbral → a décimas del umbral.
 * Respaldo: predecir antes de ver (generación; Slamecka y Graf, 1978) y retroalimentación específica
 * por barra (Hattie y Timperley, 2007); cifras reales dan concreción (Mayer).
 * Fidelidad: plan T8 DE4 y §9 (cifras de Acero, 75 %–100 %; delincuencia común urbana aumenta,
 * corrupción disminuye). Solo se rotula la dirección que el plan da; los demás hechos llevan su
 * periodo o nada. El 80 % es una prueba de la gerente y se dice así. Los hallazgos son percepciones
 * de expertos en 2014.
 * Palabras: contexto 26, reto 9; contextos de tablero ≤ 25; retros ≤ 15.
 */
import { useEffect, useState } from "react";
import { BotonSeguir, CSS_PF, Escena, Gato, Gerente, Img, PAPEL_PF, Portada, Progreso, RetroOF, useRonda } from "../../comun/hacer.jsx";
import { Barras, CSS_DE } from "../../comun/delphi.jsx";

export const TABLEROS = [
  { id: "t1-altomira", umbral: 75, fuente: "Mini-Delphi de Altomira (inventado)", quien: "gato",
    contexto: "Altomira corrió su mini-Delphi con la regla de Acero: se acepta lo que tenga 75 % de consenso o más.",
    hechos: [
      { id: "lluvias", nombre: "Lluvias irregulares", v: 91, dir: "aumenta", no: "91 % de acuerdo supera el 75 %: entra." },
      { id: "precio", nombre: "Precio internacional del café", v: 62, dir: "aumenta", si: "62 % de acuerdo no llega a 75 %: queda fuera." },
      { id: "jovenes", nombre: "Jóvenes que se quedan en las fincas", v: 77, dir: "disminuye", no: "77 % pasa: el umbral mide acuerdo, no si el hecho sube o baja." },
      { id: "roya", nombre: "Fincas con variedad resistente a la roya", v: 84, dir: "aumenta", no: "84 % pasa el 75 %: es hecho portador aceptado." },
      { id: "organico", nombre: "Fincas con certificación orgánica", v: 58, dir: "aumenta", si: "58 %: los expertos no convergen; no se acepta." },
    ],
    bien: "Pasan lluvias, roya y jóvenes. Que disminuya no lo saca: cuenta el acuerdo." },
  { id: "t2-acero-80", umbral: 80, fuente: "Acero (2015), figura 3 · percepciones de 2014", quien: "gerente",
    contexto: "La gerente propone ser más exigente: 80 %. Lo prueban con la figura 3 de Acero, sobre criminalidad.",
    hechos: [
      { id: "delincuencia", nombre: "Delincuencia común urbana", v: 87.3, dir: "aumenta", no: "87,3 % supera el 80 %: entra." },
      { id: "transferencia", nombre: "Transferencia de conocimiento criminal", v: 81.2, periodo: "2015–2023", no: "81,2 % pasa el 80 %, por poco." },
      { id: "corrupcion", nombre: "Corrupción", v: 79.3, dir: "disminuye", si: "79,3 % no llega a 80 %: con este umbral, fuera." },
      { id: "alianza", nombre: "Alianza de grupos subversivos", v: 78.5, si: "78,5 % queda bajo el 80 %." },
      { id: "transnacionales", nombre: "Delitos transnacionales", v: 77.8, si: "77,8 % queda bajo el 80 %." },
    ],
    bien: "Con 80 % solo entran dos. Acero usó 75 %: entraron los cinco." },
  { id: "t3-sociedad", umbral: 80, fuente: "Acero (2015) · sociedad del futuro", quien: "gato",
    contexto: "Mismo estudio, ahora los rasgos de la sociedad del futuro. Sigue el umbral de 80 %: mira las décimas.",
    hechos: [
      { id: "veeduria", nombre: "Veeduría social", v: 80.25, periodo: "2015–2019", no: "80,25 % está sobre 80 %: entra por un cuarto de punto." },
      { id: "respeto", nombre: "Respeto por las diferencias", v: 79.9, periodo: "2020–2028", si: "79,9 % no es 80 %: no se redondea hacia arriba." },
      { id: "dignidad", nombre: "Valores de dignidad", v: 75.3, periodo: "2029–2032", si: "75,3 % queda lejos del 80 %." },
    ],
    bien: "Solo la veeduría social: 80,25 % pasa; 79,9 % no." },
];

const pasan = (t) => t.hechos.filter((h) => h.v >= t.umbral).map((h) => h.id);

export default function H03PasaElUmbral({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-de-h03-pasa-el-umbral";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(TABLEROS.length, terminar);
  const [st, setSt] = useState({ elegidos: [], fallos: 0, marcas: {}, retro: null, revela: false });
  useEffect(() => { setSt({ elegidos: [], fallos: 0, marcas: {}, retro: null, revela: false }); }, [ronda.paso]);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_DE} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "tablero-magnetico", alto: 70 }} mascota={<Gato tamano={150} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "calculadora", alto: 60 }} alto={206} />}
        papel={PAPEL_PF}
        contexto="Acero aceptó como hecho portador de futuro todo lo que tuviera entre 75 % y 100 % de consenso entre sus expertos. Altomira hará lo mismo."
        reto="Marca los hechos que pasan el umbral y comprueba." />
    );
  }
  const t = TABLEROS[ronda.paso];
  const ok = pasan(t);
  function tocar(h) {
    if (st.revela || ronda.resuelto) return;
    setSt((s) => ({ ...s, marcas: {}, retro: null, elegidos: s.elegidos.includes(h) ? s.elegidos.filter((x) => x !== h) : [...s.elegidos, h] }));
  }
  function comprobar() {
    const malos = t.hechos.filter((h) => st.elegidos.includes(h.id) !== ok.includes(h.id));
    if (malos.length === 0) {
      setSt((s) => ({ ...s, revela: true, retro: { estado: "bien", texto: t.bien } }));
      ronda.anotar(t.id, st.fallos === 0, st.elegidos.join(",")); return;
    }
    const f = st.fallos + 1; onFallo?.({ item: t.id, eleccion: st.elegidos.join(",") });
    const primero = malos[0];
    const texto = st.elegidos.includes(primero.id) ? primero.si : primero.no;
    const marcas = Object.fromEntries(malos.map((h) => [h.id, "mal"]));
    if (f >= 2) {
      setSt((s) => ({ ...s, fallos: f, marcas, retro: { estado: "mal", texto } }));
      setTimeout(() => { setSt((s) => ({ ...s, elegidos: ok, marcas: {}, revela: true, retro: { estado: "bien", texto: `Así queda. ${t.bien}` } })); ronda.anotar(t.id, false, st.elegidos.join(",")); }, 1300);
      return;
    }
    setSt((s) => ({ ...s, fallos: f, marcas, retro: { estado: "mal", texto: `${texto} Corrige y vuelve a comprobar.` } }));
  }
  const M = t.quien === "gerente" ? Gerente : Gato;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_DE + CSS_H03}</style>
      <Progreso total={TABLEROS.length} resultados={ronda.resultados} />
      <div className="ph-escena h03-cab">
        <M tamano={62} animo={st.revela ? "feliz" : "tranquila"} style={{ flex: "none" }} />
        <div className="h03-letrero"><Img id="letrero-meta" alto={44} /><span><small>Umbral</small><b>{t.umbral} %</b></span></div>
        <p className="h03-fuente">{t.fuente}</p>
      </div>
      <p className="of-caso" key={t.id}>{t.contexto}</p>
      <h2 className="of-consigna">Toca los hechos que quedan dentro.</h2>
      <div className="ph-escena h03-tablero">
        <Barras key={t.id} hechos={t.hechos} umbral={t.umbral} elegidos={st.elegidos} onTocar={tocar} revela={st.revela} marcas={st.marcas} deshabilitado={st.revela || st.fallos >= 2} />
      </div>
      {!st.revela && (
        <button type="button" className="of-boton of-boton--primario h03-comprobar" onClick={comprobar} data-comprobar disabled={st.fallos >= 2}>Comprobar</button>
      )}
      <RetroOF estado={st.retro?.estado}>{st.retro?.texto}</RetroOF>
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H03 = `
.h03-cab { display: flex; align-items: center; gap: 8px; padding: 6px 10px; }
.h03-letrero { position: relative; flex: none; display: flex; align-items: center; gap: 6px; padding: 4px 8px; border-radius: 10px; border: 2px dashed #F4F5F7; }
.h03-letrero span { display: grid; white-space: nowrap; }
.h03-letrero img { flex: none; }
.h03-letrero small { font: 600 10.5px/1 "Geist Mono", monospace; text-transform: uppercase; letter-spacing: .06em; color: #B6BBC5; }
.h03-letrero b { font: 800 22px/1.05 "Geist Mono", monospace; color: #F4F5F7; }
.h03-fuente { margin: 0 0 0 auto; max-width: 36%; text-align: right; font: 600 11.5px/1.25 Geist, Inter, sans-serif; color: #B6BBC5; }
.h03-tablero { padding: 8px 8px 10px; }
.h03-comprobar { justify-self: stretch; }
`;
