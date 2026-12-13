/*
 * pro-ja-h06 · ¿QUÉ ALIANZA CRECE? (Gen) — JA5 (E-JA5). Difícil, 50 FP. La única A-B-C-D del tema.
 *
 * Ingenio: tres alianzas posibles de Altomira comparten DOS objetivos cada una: contadas sin poder,
 * empatan en 2. La fase 6 de MACTOR pesa cada postura con la fuerza del actor (del plano de poder de
 * h04). El analista PREDICE qué alianza pesará más con el poder al máximo; luego mueve el deslizador
 * «peso del poder» de 0 a 1 y ve el gráfico de convergencias redibujarse: líneas que engordan o
 * adelgazan, con su número. Después: qué alianza se encoge y por qué la del aliado pequeño del
 * gobierno pesa más que la de dos actores pequeños.
 * Gancho visual: el deslizador que deforma la red de alianzas en vivo, con la fuerza de cada actor a
 * la vista.
 * Progresión: predecir (sin ver) → ver y explicar lo que se encoge → explicar el aliado pequeño de un
 * dominante (lo más fino del plan: «un pequeño aliado de un dominante pesa más»).
 * Respaldo: predecir y revelar (Kapur, 2014; refutación del conteo simple, E-JA5); simulación con un
 * solo parámetro para ver una relación (de Jong y van Joolingen, 1998).
 * Fidelidad: plan T7 JA5 y decisión §8.3 (Godet, ficha 7, fases 4 y 6, juntas en un deslizador).
 * Fuerza de cada actor = la de Godet, r = (M / (M + D)) · (M / ΣM), normalizada a promedio 1, con las
 * cifras de juguete de h04: comprador 2,4 · gobierno 1,5 · gerencia 1,1 · tostadora 0,5 ·
 * ambiental 0,3 · caficultores 0,2. Peso de una postura = 1 + s · (fuerza − 1); valor de una alianza =
 * suma, por objetivo compartido, del promedio de los pesos de los dos. Con s = 0 todo vale 2.
 * Palabras: contexto 29, reto 9; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, Elige, Escena, Gato, Gerente, Img, PAPEL_PF, Portada, Progreso, barajar, useRonda } from "../../comun/hacer.jsx";
import { AC, ACTORES, CSS_JA } from "../../comun/actores.jsx";

const INF = { com: 10, gob: 8, caf: 3, amb: 2, ger: 8, tos: 5 };
const DEP = { com: 2, gob: 4, caf: 11, amb: 2, ger: 9, tos: 8 };
const SUMA = Object.values(INF).reduce((a, b) => a + b, 0);
const R = Object.fromEntries(Object.keys(INF).map((a) => [a, (INF[a] / (INF[a] + DEP[a])) * (INF[a] / SUMA)]));
const MEDIA = Object.values(R).reduce((a, b) => a + b, 0) / Object.keys(R).length;
export const FUERZA = Object.fromEntries(Object.keys(R).map((a) => [a, Math.round((R[a] / MEDIA) * 10) / 10]));

export const NODOS = ["caf", "amb", "gob", "tos", "com", "ger"]; // orden de las fichas de fuerza
export const ALIANZAS = [
  { id: "A", a: "caf", b: "amb", nombre: "Caficultores + ambiental" },
  { id: "B", a: "gob", b: "tos", nombre: "Gobierno + tostadora" },
  { id: "C", a: "com", b: "ger", nombre: "Comprador + gerencia" },
];
const COMPARTIDOS = 2;
const peso = (a, s) => 1 + s * (FUERZA[a] - 1);
const coma = (v) => String(v).replace(".", ",");
export const valor = (al, s) => Math.round(COMPARTIDOS * ((peso(al.a, s) + peso(al.b, s)) / 2) * 10) / 10;

export const ITEMS = [
  { id: "crece", consigna: "Con el poder al máximo, ¿qué alianza pesará más?", correcta: "C",
    opciones: [
      { id: "C", texto: "Comprador + gerencia", retro: "Sí: junta al dominante más fuerte con un actor de enlace." },
      { id: "B", texto: "Gobierno + tostadora", retro: "Se queda en 2: el gobierno compensa a la tostadora." },
      { id: "A", texto: "Caficultores + ambiental", retro: "Son los dos actores con menos fuerza: su alianza se encoge." },
      { id: "N", texto: "Ninguna: las tres siguen en 2", retro: "Eso es contar sin pesar el poder (E-JA5). La fase 6 pesa." },
    ] },
  { id: "encoge", consigna: "Con el poder al máximo, ¿qué alianza se encoge más?", correcta: "A",
    opciones: [
      { id: "A", texto: "Caficultores + ambiental", retro: "Sí: fuerzas 0,2 y 0,3. Su postura casi no pesa." },
      { id: "B", texto: "Gobierno + tostadora", retro: "No se encoge: el gobierno la sostiene en 2." },
      { id: "C", texto: "Comprador + gerencia", retro: "Esa es la que más crece: llega a 3,5." },
    ] },
  { id: "aliado", consigna: "¿Por qué la alianza de la tostadora pesa más que la ambiental?", correcta: "dom",
    opciones: [
      { id: "dom", texto: "Su aliado es dominante: el gobierno pesa 1,5", retro: "Eso es: un pequeño aliado de un dominante pesa más." },
      { id: "obj", texto: "Comparten más objetivos", retro: "Las tres comparten 2 objetivos: el conteo empata." },
      { id: "pos", texto: "La tostadora tiene más +1", retro: "Las posturas son las mismas; cambió el peso del poder." },
    ] },
];

export default function H06QueAlianzaCrece({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ja-h06-que-alianza-crece";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [s, setS] = useState(0);
  const [opcs, setOpcs] = useState(ITEMS.map((x) => x.opciones));
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PF + CSS_JA} onEmpezar={() => { setOpcs(ITEMS.map((x) => barajar(x.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "m:balanza-viga", alto: 62 }} mascota={<Gerente tamano={158} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "apreton-manos", alto: 58 }} alto={204} />}
        papel={PAPEL_PF}
        contexto="Tres alianzas posibles comparten 2 objetivos cada una: contadas así, empatan. En la fase 6 cada postura se pesa con la fuerza del actor, que sale del plano de poder."
        reto="Predice qué alianza crece cuando el poder entra a pesar." />
    );
  }
  const it = ITEMS[ronda.paso];
  const bloqueado = ronda.paso === 0 && !ronda.resuelto; // primero se predice, después se mueve
  const listo = ronda.paso > 0 || s >= 1;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_JA + CSS_H06}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="h06-fuerzas" aria-label="Fuerza de cada actor, del plano de poder">
        <small>Fuerza (plano de poder)</small>
        {NODOS.map((a) => <span key={a}><Img id={ACTORES[a].img} alto={18} />{ACTORES[a].corto}<b>{String(FUERZA[a]).replace(".", ",")}</b></span>)}
      </div>
      <div className="h06-red">
        <div className="h06-alianzas" role="img" aria-label={`Peso de cada alianza: ${ALIANZAS.map((al) => `${al.nombre}, ${coma(valor(al, s))}`).join("; ")}`}>
          {ALIANZAS.map((al) => {
            const v = valor(al, s);
            return (
              <div key={al.id} className="h06-alianza" data-alianza={al.id}>
                <span className="h06-actor"><Img id={ACTORES[al.a].img} alto={30} /><b>{ACTORES[al.a].corto}</b></span>
                <span className="h06-cuerda" aria-hidden="true"><i style={{ height: `${2 + v * 3.4}px` }} /><em>{coma(v)}</em></span>
                <span className="h06-actor"><Img id={ACTORES[al.b].img} alto={30} /><b>{ACTORES[al.b].corto}</b></span>
              </div>
            );
          })}
          <p className="h06-nota">Número y grosor = peso de la alianza (2 objetivos compartidos).</p>
        </div>
        <label className="h06-desliza" data-bloqueado={bloqueado ? "1" : undefined}>
          <span>Peso del poder: <b>{s.toFixed(2).replace(".", ",")}</b></span>
          <input type="range" min="0" max="1" step="0.05" value={s} disabled={bloqueado} data-deslizador
            onChange={(e) => setS(Number(e.target.value))} aria-valuetext={`${Math.round(s * 100)} por ciento`} />
          <span className="h06-extremos"><small>0 · solo posturas</small><small>1 · posturas × fuerza</small></span>
        </label>
        {bloqueado && <p className="h06-aviso">Primero predice; después mueves el deslizador.</p>}
        {ronda.paso === 0 && ronda.resuelto && s < 1 && <p className="h06-aviso h06-aviso--ya">Ahora mueve el deslizador hasta 1 y mira las líneas.</p>}
      </div>
      <h2 className="of-consigna" key={it.id}>{it.consigna}</h2>
      <Elige key={`e-${it.id}`} opciones={opcs[ronda.paso]} correcta={it.correcta} etiqueta="Alianzas"
        onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })} onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      {ronda.resuelto && ronda.ultimo && <div className="h06-cierre of-cae"><Gato tamano={60} animo="feliz" /><p>Contar posturas no basta: se pesan con el poder. Y pesar no es predecir quién gana.</p></div>}
      {listo && <BotonSeguir ronda={ronda} />}
    </div>
  );
}

const CSS_H06 = `
.h06-fuerzas { display: flex; flex-wrap: wrap; gap: 5px; padding: 6px 8px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h06-fuerzas small { width: 100%; font: 700 11px/1 "Geist Mono", monospace; color: #B6BBC5; text-transform: uppercase; letter-spacing: .04em; }
.h06-fuerzas span { display: inline-flex; align-items: center; gap: 3px; padding: 2px 6px 2px 3px; border-radius: 999px; background: #F6F1E7; color: #1B1E24; font: 600 11.5px/1.1 Geist, Inter, sans-serif; }
.h06-fuerzas b { font: 700 12px/1 "Geist Mono", monospace; color: #6A4A00; margin-left: 2px; }
.h06-red { display: grid; gap: 8px; }
.h06-alianzas { display: grid; gap: 6px; padding: 10px 8px; border-radius: 16px; background: radial-gradient(circle at 50% 40%, #1E2230 0%, #14171D 80%); border: 1px solid #2E3340; }
.h06-alianza { display: grid; grid-template-columns: 78px 1fr 78px; align-items: center; gap: 4px; min-height: 56px; }
.h06-actor { display: grid; justify-items: center; gap: 2px; padding: 4px 2px; border-radius: 10px; border: 2px solid #F2C14E; background: #1B1E24; }
.h06-actor b { font: 700 10.5px/1.1 Geist, Inter, sans-serif; color: #F4F5F7; text-align: center; }
.h06-cuerda { position: relative; display: grid; place-items: center; height: 40px; }
.h06-cuerda i { position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); background: ${AC}; border-radius: 999px; transition: height .5s ease; }
.h06-cuerda em { position: relative; font: 700 14px/1 "Geist Mono", monospace; font-style: normal; color: #F4F5F7; background: #14171D; border: 2px solid ${AC}; border-radius: 999px; padding: 3px 7px; }
.h06-nota { margin: 2px 0 0; text-align: center; font: 600 11.5px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; }
@media (prefers-reduced-motion: reduce) { .h06-cuerda i { transition: none; } }
.h06-desliza { display: grid; gap: 4px; padding: 8px 10px; border-radius: 12px; background: #22262E; border: 2px solid #F2C14E; color: #F4F5F7; font: 700 14px/1.2 Geist, Inter, sans-serif; }
.h06-desliza[data-bloqueado="1"] { border-color: #3A3F49; opacity: .6; }
.h06-desliza input { width: 100%; min-height: 32px; accent-color: #F2C14E; }
.h06-extremos { display: flex; justify-content: space-between; gap: 8px; }
.h06-extremos small { font: 600 11px/1.2 Geist, Inter, sans-serif; color: #B6BBC5; }
.h06-aviso { margin: 0; text-align: center; font: 600 13px/1.3 Geist, Inter, sans-serif; color: #B6BBC5; }
.h06-aviso--ya { color: #F2C14E; font-weight: 700; }
.h06-cierre { display: flex; gap: 8px; align-items: center; padding: 8px 10px; border-radius: 12px; background: #1B1E24; border: 1px solid #3A3F49; }
.h06-cierre p { margin: 0; font: 600 14px/1.35 Geist, Inter, sans-serif; color: #F4F5F7; }
`;
