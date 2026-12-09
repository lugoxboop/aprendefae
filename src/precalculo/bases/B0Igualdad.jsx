import { useState } from "react";
import Aprender from "../comun/Aprender.jsx";
import Mascota from "../../components/Mascota.jsx";
import { Balanza } from "../comun/escenas.jsx";
import { Banda, EntradaMate, Ficha, M, Stepper } from "../comun/piezas.jsx";

/*
 * B0 · ¿Qué es una igualdad?            etiqueta: fu-igualdad   id: fu26-b0-igualdad
 * La base de toda la cadena. Lo que confunde: leer «=» como «da como resultado»
 * (2 + 3 = 5 + 1 = 6). Formato: predice y revela + simulador de balanza (plan §3).
 * Respaldo: Knuth et al. (2006) — entender «=» como relación predice el
 * rendimiento en álgebra; la balanza es la metáfora estándar y es fiel.
 */

function P1Predice({ listo }) {
  return (
    <>
      <p className="pc-texto">Completa la igualdad. Sin pensarlo mucho: lo primero que te salga.</p>
      <div className="pc-pizarra"><div className="pc-expr"><M t={"2 + 3 = \\square + 1"} /></div></div>
      <EntradaMate etiqueta="¿Qué número va en el cuadro?" placeholder="Un número" teclas={false}
        ejercicio={{
          respuesta: "4", pideFactorizada: false,
          alAcertar: "Exacto: 4 + 1 vale 5, igual que 2 + 3. En la siguiente pantalla lo ves en una balanza.",
          errores: [
            { codigo: "B0", expresion: "5", mensaje: "Pusiste 5: leíste «=» como «da como resultado». Pero entonces el lado derecho vale 6 y el izquierdo 5. Míralo en la balanza." },
            { codigo: "B0", expresion: "6", mensaje: "Pusiste 6: sumaste todo seguido. El «=» no es una flecha hacia el resultado. Míralo en la balanza." },
          ],
          mensajes: { error: "Así los dos lados no valen lo mismo. Míralo en la balanza." },
        }}
        onIntento={() => listo()} />
    </>
  );
}

function P2Balanza({ listo }) {
  const [c, setC] = useState(5);
  const nivelada = c + 1 === 5;
  return (
    <>
      <p className="pc-texto">El «=» es una balanza: dice que los dos lados <strong>pesan lo mismo</strong>. Cambia el número del cuadro hasta nivelarla.</p>
      <div className="pc-pizarra">
        <Balanza izq={5} der={c + 1} bloquesIzq={5} bloquesDer={c + 1} etqIzq="2 + 3" etqDer={`${c} + 1`} />
      </div>
      <Stepper etiqueta="El cuadro vale" valor={c} min={0} max={9} onCambio={(v) => { setC(v); if (v + 1 === 5) listo(); }} />
      {nivelada
        ? <Banda tipo="bien">Nivelada: <M t="2+3 = 4+1" />. Los dos lados valen 5.</Banda>
        : <Banda tipo="casi">Inclinada: <M t={`5 \\neq ${c + 1}`} />. Mientras pese distinto, no es una igualdad.</Banda>}
    </>
  );
}

function P3Idea() {
  return (
    <>
      <div className="pc-pizarra" style={{ display: "grid", gap: 10 }}>
        <div className="pc-expr"><M t={"2+3 = 4+1"} /></div>
        <div className="pc-expr pc-chica"><span className="pc-tachado"><M t={"2+3 = 5+1 = 6"} /></span></div>
      </div>
      <p className="pc-texto">«=» no significa «da como resultado». Significa <strong>«vale lo mismo que»</strong>. La segunda línea está mal aunque cada cuenta esté bien: dice que 5 vale lo mismo que 6.</p>
      <Ficha titulo="Igualdad"
        definicion={<>Una igualdad <M t="A = B" /> afirma que <M t="A" /> y <M t="B" /> son el mismo número. Si tiene letras, puede cumplirse para algunos valores (ecuación) o para todos (identidad).</>}
        ejemplos={[
          { tex: "2+3 = 4+1", nota: "Los dos lados valen 5." },
          { tex: "x + 2 = 5", nota: "Ecuación: solo se cumple si x = 3." },
          { tex: "2(x+3) = 2x + 6", nota: "Identidad: se cumple para todo x." },
        ]}
        contraejemplos={[{ tex: "2+3 = 5+1", nota: "5 no vale lo mismo que 6." }]} />
    </>
  );
}

function P4Identidad({ listo }) {
  const [par, setPar] = useState("A");
  const [x, setX] = useState(0);
  const [vistos, setVistos] = useState(() => new Set([0]));
  const izq = par === "A" ? 2 * (x + 3) : x + 3;
  const der = par === "A" ? 2 * x + 6 : 2 * x;
  const mover = (v) => {
    setX(v);
    const s = new Set(vistos); s.add(`${par}${v}`); setVistos(s);
    if (s.size >= 5) listo();
  };
  return (
    <>
      <div className="pc-fila-mascota">
        <Mascota especie="gato" puestos={["gafas"]} tamano={120} animo="tranquila" titulo="El gato, que comprueba con números" />
        <p className="pc-globo">Con letras, prueba varios valores de x. ¿La balanza se queda nivelada?</p>
      </div>
      <div style={{ display: "flex", gap: 8 }} role="group" aria-label="Qué igualdad probar">
        <button type="button" className="pc-boton pc-boton-2 pc-boton-chico" aria-pressed={par === "A"} style={par === "A" ? { borderColor: "var(--pc-accent)" } : undefined} onClick={() => setPar("A")}><M t="2(x+3) = 2x+6" /></button>
        <button type="button" className="pc-boton pc-boton-2 pc-boton-chico" aria-pressed={par === "B"} style={par === "B" ? { borderColor: "var(--pc-accent)" } : undefined} onClick={() => setPar("B")}><M t="x+3 = 2x" /></button>
      </div>
      <div className="pc-pizarra">
        <Balanza izq={izq} der={der} etqIzq={String(izq)} etqDer={String(der)} />
      </div>
      <Stepper nombre="x" etiqueta={<>Valor de <M t="x" /></>} valor={x} min={-3} max={6} onCambio={mover} />
      <p className="pc-texto-2">
        {par === "A"
          ? "Para cualquier x se queda nivelada: es una identidad. Las dos son formas de escribir el mismo número. Eso es lo que hace factorizar."
          : x === 3 ? "Con x = 3 se nivela, y con ningún otro: es una ecuación. Se cumple solo para ese valor." : "Se inclina. Busca el único x que la nivela."}
      </p>
    </>
  );
}

export const B0 = {
  id: "fu26-b0-igualdad",
  etiqueta: "fu-igualdad",
  titulo: "¿Qué es una igualdad?",
  pantallas: [
    { C: P1Predice, titulo: "Predice" },
    { C: P2Balanza, titulo: "El «=» es una balanza" },
    { C: P3Idea, titulo: "Vale lo mismo que", libre: true },
    { C: P4Identidad, titulo: "Para un x o para todos" },
  ],
};

export default function B0Igualdad(props) {
  return <Aprender rotulo="Bases · B0" titulo={B0.titulo} etiqueta={B0.etiqueta} pantallas={B0.pantallas} {...props} />;
}
