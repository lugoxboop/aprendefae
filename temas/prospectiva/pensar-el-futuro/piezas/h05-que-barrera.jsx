/*
 * pro-pfu-h05 · ¿QUÉ BARRERA ES? (Gen) — PF8 barreras al pensamiento de largo plazo (Barnett,
 * 154 respuestas). Fácil, 10 FP. Lo que confunde (plan): creer que la única barrera es la presión
 * de los accionistas.
 *
 * Ingenio: la gerente quiere saber por qué en Altomira nadie piensa en 2035. El analista hace
 * entrevistas: cada socio aparece y dice una frase, y el analista la une con su barrera en el
 * gráfico de Barnett (las cuatro barras con su porcentaje real). Cada frase queda pegada bajo su
 * barra (gancho visual: el gráfico de barreras que se llena con las voces de la cooperativa).
 * Progresión: cortoplacismo claro → liderazgo → estructura/habilidades/recursos → mercado →
 * cortoplacismo disfrazado de incentivo (la más difícil).
 * Respaldo: práctica de recuperación con emparejamiento (Roediger y Karpicke, 2006); el dato real
 * como ancla (Mayer: coherencia, el gráfico enseña la proporción).
 * Fidelidad: barreras y cifras de Barnett et al. (2017), extraídas en el plan §2 (PF8):
 * cortoplacismo 25 %, estructura-habilidades-recursos 18 %, condiciones externas del mercado
 * 18 %, liderazgo inadecuado 14 %. Las frases son de socios INVENTADOS (el material no se reabre;
 * decisión anotada en gen-hacer.md) y se dice en pantalla. Las barras van a escala de la cifra.
 * Palabras: contexto 24, reto 8; retros ≤ 15.
 */
import { useState } from "react";
import Mascota from "../../../../src/components/Mascota.jsx";
import { BotonSeguir, CSS_PF, CSS_PH, Clasificador, Escena, Gerente, PAPEL_PF, Portada, Progreso, TONO, useRonda } from "../../comun/hacer.jsx";

const Barra = ({ pct }) => (
  <span className="h05-barra" aria-label={`${pct} % de las respuestas`}>
    <span style={{ width: `${pct * 3}%` }} /><b>{pct} %</b>
  </span>
);

export const CAJONES = [
  { id: "corto", nombre: "Cortoplacismo", sub: "presión por el resultado de hoy", img: "reloj-arena", alto: 40, extra: <Barra pct={25} /> },
  { id: "estructura", nombre: "Estructura, habilidades y recursos", sub: "faltan gente, saber o dinero", img: "tablero-organigrama", alto: 36, extra: <Barra pct={18} /> },
  { id: "mercado", nombre: "Condiciones externas del mercado", sub: "un entorno que cambia sin parar", img: "m:nube-tormenta", alto: 36, extra: <Barra pct={18} /> },
  { id: "liderazgo", nombre: "Liderazgo inadecuado", sub: "nadie marca el rumbo", img: "timon", alto: 40, extra: <Barra pct={14} /> },
];

export const ITEMS = [
  { id: "b1", va: "corto", corto: "repartir este año", quien: { especie: "hamster", rol: "Socio de la junta" },
    texto: "«Si este año no repartimos utilidades, la asamblea nos saca. Lo de 2035, después».",
    retro: { estructura: "No dice que falte gente o dinero: dice que manda el resultado de hoy.", mercado: "No habla del entorno: habla de la presión por este año.", liderazgo: "El rumbo no es el problema: lo es la urgencia del año." },
    bien: "Cortoplacismo: la barrera más citada por Barnett (25 %)." },
  { id: "b2", va: "liderazgo", corto: "rumbo cambiante", quien: { especie: "panda", rol: "Caficultora socia" },
    texto: "«La gerencia anterior cambiaba de rumbo cada seis meses; nadie sabía hacia dónde íbamos».",
    retro: { corto: "No habla de la presión por resultados, sino de quién dirige.", estructura: "No faltaban recursos: faltaba un rumbo claro.", mercado: "El cambio venía de adentro, de la gerencia, no del mercado." },
    bien: "Liderazgo inadecuado: sin rumbo, el largo plazo no arranca (14 %)." },
  { id: "b3", va: "estructura", corto: "nadie sabe, no hay plata", quien: { especie: "huron", rol: "Contador de la cooperativa" },
    texto: "«No tenemos a nadie que sepa hacer escenarios, ni plata para contratarlo».",
    retro: { corto: "No habla de presión por hoy: dice que faltan saber y dinero.", mercado: "No culpa al entorno: mira lo que falta adentro.", liderazgo: "No culpa a la gerencia: le faltan habilidades y recursos." },
    bien: "Estructura, habilidades y recursos (18 %): faltan capacidades adentro." },
  { id: "b4", va: "mercado", corto: "precio de bolsa", quien: { especie: "zorro", rol: "Encargado de ventas" },
    texto: "«Con el precio de bolsa cambiando cada semana, planear a diez años parece imposible».",
    retro: { corto: "No pide resultados ya: dice que el entorno es muy inestable.", estructura: "No habla de lo que falta adentro, sino del mercado de afuera.", liderazgo: "No culpa a la gerencia: culpa a la volatilidad del precio." },
    bien: "Condiciones externas del mercado (18 %): el entorno inestable frena." },
  { id: "b5", va: "corto", corto: "bono por cosecha", quien: { especie: "gato", rol: "Jefe de compras" },
    texto: "«Mi bono se paga por la cosecha de este año, no por la de 2030».",
    retro: { estructura: "No falta dinero: el incentivo premia solo el año.", mercado: "El bono lo fija la cooperativa, no el mercado.", liderazgo: "No habla de rumbo: el incentivo empuja al corto plazo." },
    bien: "Cortoplacismo: no solo es presión de socios; también incentivos de corto plazo." },
];

export default function H05QueBarrera({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-pfu-h05-que-barrera";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH + CSS_H05} onEmpezar={() => setEmpezado(true)}
        escena={<Escena izq={{ id: "microfono-mesa", alto: 84 }} mascota={<Gerente tamano={165} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "reloj-arena", alto: 84 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="En Altomira nadie piensa en 2035. Entrevistas a cinco socios (inventados) para saber por qué. Barnett encontró cuatro barreras al largo plazo."
        reto="Une cada frase con la barrera que describe." />
    );
  }
  return (
    <div className="of h05" data-pieza={id}>
      <style>{CSS_PF + CSS_H05}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <Clasificador items={ITEMS} cajones={CAJONES} ronda={ronda} columnas={1} rotulo="Entrevista"
        cabeza={(it) => (
          <div className="ph-escena h05-voz of-cae" key={it.id}>
            <Mascota especie={it.quien.especie} tamano={112} animo={ronda.resuelto ? "feliz" : "tranquila"} titulo={it.quien.rol} />
            <p className="h05-rol"><span>Habla:</span> {it.quien.rol}</p>
          </div>
        )}
        pregunta="¿Qué barrera de Barnett describe?"
        onFallo={(x) => onFallo?.(x)} />
      <p className="of-texto of-texto--2" style={{ fontSize: 13 }}>Barras: % de 154 respuestas (Barnett y otros, 2017).</p>
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H05 = `
.h05 .ph-cajon { grid-template-columns: 44px 1fr; grid-template-rows: auto auto auto; justify-items: start; text-align: left; min-height: 0; padding: 8px 10px; column-gap: 10px; row-gap: 4px; }
.h05 .ph-cajon > img { grid-row: 1 / span 2; align-self: center; justify-self: center; max-width: 44px; height: auto; }
.h05 .ph-cajon-nombre { font-size: 14.5px; }
.h05 .ph-chips { grid-column: 1 / -1; justify-content: flex-start; margin: 0; }
.h05-barra { display: flex; align-items: center; gap: 6px; width: 100%; }
.h05-barra span { display: block; height: 10px; border-radius: 999px; background: ${TONO.ant}; }
.h05-barra b { white-space: nowrap; font: 700 13px/1 "Geist Mono", ui-monospace, monospace; color: ${TONO.ant}; }
.h05-voz { display: flex; align-items: flex-end; gap: 10px; padding: 12px 12px 0; min-height: 126px; }
.h05-rol { margin: 0 0 14px; font: 700 15px/1.3 Geist, Inter, sans-serif; color: #F2C14E; }
.h05-rol span { display: block; font: 600 11.5px/1.2 "Geist Mono", monospace; color: #B6BBC5; text-transform: uppercase; letter-spacing: .08em; }
`;
