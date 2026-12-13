/*
 * pro-ea-h08 · REPASO MEZCLADO T1–T4 (Gen) — práctica intercalada de T1 (pensar el futuro), T2
 * (estrategia), T3 (el modelo) y T4 (estado del arte). Medio, 25 FP.
 *
 * Ingenio: el COMITÉ DE ESTADO DEL ARTE de Altomira se reúne antes de entregar el paso 1. Cada miembro
 * suelta una frase y el analista responde tocando un cajón ilustrado. Mientras avanza, la carpeta del
 * estado del arte se llena: cada acierto pone una hoja (de 0 a 6) en el estante.
 * Gancho visual: el estante del estado del arte que se va llenando con las respuestas.
 * Incluye lo que el plan de T4 no tiene en Hacer propio: EA1 (no saltarse el paso, E-EA1) y EA8 (de
 * dónde sale un estado del arte serio).
 * Intercalado: T4 (EA1) → T1 → T4 (EA8) → T3 → T2 → T4 (EA3).
 * Respaldo: práctica intercalada y espaciada (Rohrer y Taylor, 2007; Cepeda et al., 2006).
 * Fidelidad: plan T1 (actitudes de Godet), T2 (cinco P), T3 (pasos del modelo) y T4 (EA1, EA3, EA8;
 * Bitar: consultas a expertos, análisis «eminentemente cualitativo»), con las mismas palabras.
 * Palabras: contexto 26, reto 6; retros ≤ 15.
 */
import { useState } from "react";
import { BotonSeguir, CSS_PF, CSS_PH, EligeImagen, Escena, FIGURAS, Gerente, Img, LENTES, PAPEL_PF, Portada, Progreso, barajar, paso, useRonda } from "../../comun/hacer.jsx";

const fig = (k, retro) => ({ id: k, texto: FIGURAS[k].nombre, sub: FIGURAS[k].actitud, img: FIGURAS[k].img, alto: 42, retro });
const lente = (k, retro) => ({ id: k, texto: LENTES[k].nombre, img: LENTES[k].img, alto: 42, retro });
const pso = (k, retro) => ({ id: k, texto: paso(k).nombre, img: paso(k).img, alto: 40, retro });

export const ITEMS = [
  { id: "r1", tema: "T4", correcta: "primero", columnas: 3,
    situacion: "La gerente: «Saltemos el estado del arte. Ya conocemos el café».", pregunta: "¿Qué le respondes?",
    opciones: [
      { id: "primero", texto: "Hacerlo primero", img: "estante-archivo", alto: 40, retro: "Sí: sin él, los factores de cambio salen de la intuición." },
      { id: "saltar", texto: "Saltarlo", img: "caneca", alto: 40, retro: "Conocer el sector no es conocer el entorno ni las tendencias." },
      { id: "final", texto: "Hacerlo al final", img: "letrero-meta", alto: 40, retro: "Al final ya no sirve: alimenta los pasos que siguen." },
    ] },
  { id: "r2", tema: "T1", correcta: "bombero", columnas: 2,
    situacion: "Un socio: «Cuando llegue la roya, veremos qué hacemos».", pregunta: "¿Qué figura de Godet es?",
    opciones: [
      fig("avestruz", "Sí ve venir la roya: el avestruz ni la miraría."),
      fig("bombero", "Eso: reactivo, actúa cuando el problema ya llegó."),
      fig("asegurador", "No se prepara antes: espera a que llegue."),
      fig("conspirador", "No provoca nada: espera y reacciona."),
    ] },
  { id: "r3", tema: "T4", correcta: "expertos", columnas: 2,
    situacion: "La tesorera: «Queremos saber qué opinan del café de 2035 quienes más lo conocen».", pregunta: "¿Qué fuente usarías?",
    opciones: [
      { id: "expertos", texto: "Consulta a expertos", img: "mesa-redonda", alto: 40, retro: "Sí: el análisis es cualitativo y se apoya en expertos." },
      { id: "modelo", texto: "Modelo de simulación", img: "tablero-galton", alto: 40, retro: "Un modelo simula cifras; no recoge opiniones de expertos." },
      { id: "registro", texto: "Registro de estudios", img: "estante-archivo", alto: 40, retro: "Reúne estudios ya hechos, no consulta a quienes conocen." },
      { id: "busqueda", texto: "Una búsqueda en internet", img: "celular", alto: 40, retro: "Una búsqueda sola no basta para un estado del arte serio." },
    ] },
  { id: "r4", tema: "T3", correcta: "factores", columnas: 3,
    situacion: "El pasante: «Terminamos el estado del arte. ¿Qué paso alimenta primero?».", pregunta: "¿Cuál es el paso siguiente?",
    opciones: [
      pso("factores", "Sí: los factores de cambio salen del estado del arte."),
      pso("escenarios", "Escenarios va en el paso 5; antes faltan tres pasos."),
      pso("estrategias", "Estrategias es el último paso, no el siguiente."),
    ] },
  { id: "r5", tema: "T2", correcta: "perspectiva", columnas: 3,
    situacion: "Una socia: «Somos guardianes del café de montaña; así vemos el mundo».", pregunta: "¿Qué P de la estrategia es?",
    opciones: [
      lente("perspectiva", "Eso: su manera de ver el mundo."),
      lente("posicion", "No habla de su lugar ante otros: habla de cómo se ven."),
      lente("plan", "No es una acción pensada antes: es una mirada."),
    ] },
  { id: "r6", tema: "T4", correcta: "proyectivo", columnas: 2,
    situacion: "Un informe: «Las ventas crecerán 5 % cada año hasta 2035, como siempre».", pregunta: "¿Es proyectivo o prospectivo?",
    opciones: [
      { id: "proyectivo", texto: "Proyectivo", sub: "prolonga la línea", img: "regla-madera", alto: 22, retro: "Sí: alarga el pasado en línea recta, sin rupturas." },
      { id: "prospectivo", texto: "Prospectivo", sub: "explora futuros", img: "telescopio", alto: 40, retro: "No explora futuros: repite el crecimiento de siempre." },
    ] },
];

export default function H08Repaso({ pieza, terminar, onFallo }) {
  const id = pieza?.id ?? "pro-ea-h08-repaso";
  const [empezado, setEmpezado] = useState(false);
  const ronda = useRonda(ITEMS.length, terminar);
  const [orden, setOrden] = useState(() => ITEMS.map((x) => barajar(x.opciones)));
  const it = ITEMS[ronda.paso];
  if (!empezado) {
    return (
      <Portada id={id} css={CSS_PH} onEmpezar={() => { setOrden(ITEMS.map((x) => barajar(x.opciones))); setEmpezado(true); }}
        escena={<Escena izq={{ id: "estante-archivo", alto: 92 }} mascota={<Gerente tamano={160} style={{ flex: "none", margin: "0 -4px" }} />} der={{ id: "mesa-redonda", alto: 74 }} alto={214} />}
        papel={PAPEL_PF}
        contexto="El comité de Altomira revisa el estado del arte antes de entregarlo. Cada miembro suelta una frase sobre futuro, estrategia, el modelo y tendencias."
        reto="Responde las seis frases del comité." />
    );
  }
  const temaN = { T1: "Pensar el futuro", T2: "Estrategia", T3: "El modelo", T4: "Estado del arte" }[it.tema];
  const hojas = ronda.resultados.filter(Boolean).length;
  return (
    <div className="of" data-pieza={id}>
      <style>{CSS_PF + CSS_H08}</style>
      <Progreso total={ITEMS.length} resultados={ronda.resultados} />
      <div className="ph-escena h08-comite">
        <div className="h08-estante" aria-label={`Hojas del estado del arte: ${hojas} de ${ITEMS.length}`}>
          <Img id="estante-archivo" alto={72} />
          <span className="h08-hojas" aria-hidden="true">{ITEMS.map((x, k) => <i key={x.id} data-on={k < hojas ? "1" : undefined} />)}</span>
        </div>
        <Gerente tamano={92} animo={ronda.resuelto ? "feliz" : "tranquila"} />
        <p className="of-rotulo" style={{ alignSelf: "center" }}>Frase {ronda.paso + 1} de {ITEMS.length}<br />{temaN}</p>
      </div>
      <p className="of-caso" key={"s" + it.id}>{it.situacion}</p>
      <h2 className="of-consigna">{it.pregunta}</h2>
      <EligeImagen key={it.id} opciones={orden[ronda.paso]} correcta={it.correcta} columnas={it.columnas} etiqueta="Respuestas"
        onFallo={(x) => onFallo?.({ item: it.id, eleccion: x })}
        onResuelta={({ ok, eleccion }) => ronda.anotar(it.id, ok, eleccion)} />
      <BotonSeguir ronda={ronda} />
    </div>
  );
}

const CSS_H08 = `
.h08-comite { display: flex; align-items: flex-end; justify-content: center; gap: 10px; padding: 12px 8px 0; min-height: 112px; }
.h08-estante { display: grid; justify-items: center; gap: 4px; margin-bottom: 8px; }
.h08-hojas { display: flex; gap: 3px; }
.h08-hojas i { width: 9px; height: 12px; border-radius: 2px; border: 1.5px dashed #6b7282; }
.h08-hojas i[data-on] { border-style: solid; border-color: #F6EFD9; background: #F6EFD9; animation: ph-entra 360ms cubic-bezier(.3,1.4,.5,1) both; }
.of .ph-cajones[style*="repeat(3"] .ph-cajon { padding: 8px 2px; }
.of .ph-cajones[style*="repeat(3"] .ph-cajon-nombre { font-size: 12.5px; letter-spacing: -.01em; }
`;
