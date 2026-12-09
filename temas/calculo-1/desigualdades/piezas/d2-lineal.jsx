import { Aprender, T, F, E, K, PasoAPaso, Respuesta, Enunciado, Dice } from "../../comun/base.jsx";
import { Recta } from "../../comun/graficos.jsx";

/* D2 · Desigualdad lineal: ejemplo resuelto que se retira (completo → 1 hueco → 2 huecos → solo). */

const x = E("x");

function P1({ listo, onFallo }) {
  return (
    <>
      <T>Una campaña tiene un tope de gastos de <b>800</b> millones (cifra de ejemplo). Ya gastó <b>200</b> y cada evento cuesta <b>40</b>. ¿Cuántos eventos <F t={x} /> puede hacer?</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `${K("200")} + 40${x} \\le ${K("800")}`, porque: "Lo gastado más lo nuevo no puede pasar del tope: «no pasar de» es ≤." },
        { tex: `40${x} \\le ${K("600")}`, porque: "Restamos 200 a los dos lados.",
          pregunta: { texto: "¿Por qué se puede restar 200 sin dañar la desigualdad?", opciones: [
            { texto: "Porque restar lo mismo a los dos lados no cambia cuál es mayor.", bien: true, devolucion: "Eso es: si a ≤ b, entonces a − 200 ≤ b − 200. Igual que en una ecuación." },
            { texto: "Porque 200 es menor que 800.", bien: false, devolucion: "No depende de eso: se podría restar cualquier número. Lo que importa es restarlo a los dos lados." },
          ] } },
        { tex: `${x} \\le ${K("15")}`, porque: "Dividimos entre 40, que es positivo: el sentido de ≤ se queda igual." },
        { tex: `${x} \\in (-\\infty,\\ ${K("15")}]`, porque: "Como intervalo. En el contexto, la campaña puede hacer hasta 15 eventos." },
      ]} />
    </>
  );
}

function P2({ listo, onFallo }) {
  return (
    <>
      <T>Ahora falta el último paso. Escríbelo tú.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `3${x} - 7 < ${K("11")}` },
        { tex: `3${x} < ${K("18")}`, porque: "Sumamos 7 a los dos lados." },
        { tex: `${x} < ${K("6")}`, hueco: { tipo: "intervalo", pide: "divide entre 3 y escribe la solución (como x < … o como intervalo).", correcta: "x<6",
          tipicos: [{ resp: "x<18", mensaje: "Falta dividir entre 3: 3x < 18 dice que el triple de x es menor que 18." }, { resp: "x>6", mensaje: "3 es positivo: al dividir entre él, el sentido no cambia." }, { resp: "x<=6", mensaje: "Era «<», no «≤»: el 6 no entra." }],
          alAcertar: "Bien: x < 6, o sea (−∞, 6)." } },
      ]} />
    </>
  );
}

function P3({ listo, onFallo }) {
  return (
    <>
      <T>Ahora faltan dos pasos.</T>
      <PasoAPaso onFallo={onFallo} onFin={listo} pasos={[
        { tex: `5 + 2${x} \\ge ${K("1")}` },
        { tex: `2${x} \\ge -4`, hueco: { tipo: "numero", pide: "resta 5 a los dos lados. ¿Qué número queda a la derecha de 2x ≥ …?", correcta: -4,
          tipicos: [{ resp: 6, mensaje: "Hay que restar 5, no sumarlo: 1 − 5 = −4." }, { resp: 4, mensaje: "Revisa el signo: 1 − 5 da un número negativo." }], alAcertar: "Bien: 2x ≥ −4." } },
        { tex: `${x} \\ge -2`, hueco: { tipo: "intervalo", pide: "divide entre 2 y escribe la solución.", correcta: "x>=-2",
          tipicos: [{ resp: "x<=-2", mensaje: "Divides entre 2, que es positivo: el sentido no se voltea. El que se voltea es el que divide entre un negativo." }, { resp: "x>-2", mensaje: "Era «≥»: el −2 sí entra." }],
          alAcertar: "Bien: x ≥ −2, o sea [−2, ∞). El −4 era negativo, pero dividimos entre 2, que es positivo." } },
      ]} />
    </>
  );
}

function P4({ listo, onFallo }) {
  return (
    <>
      <Enunciado rol="Eres asesor de presupuesto de un municipio." situacion="Un programa A cuesta 4x + 3 millones y otro B cuesta 2x + 9 millones, con x el número de barrios atendidos."
        datos={`4${x} + 3 > 2${x} + 9`} pregunta="¿Para qué x el programa A cuesta más que el B?" />
      <Respuesta tipo="intervalo" correcta="x>3" onBien={listo} onFallo={onFallo}
        alAcertar="Exacto: 2x > 6, así que x > 3. A cuesta más desde el cuarto barrio."
        tipicos={[{ resp: "x<3", mensaje: "Pasaste 2x restando y 3 restando: 2x > 6. Divides entre 2, positivo: el sentido no cambia." }, { resp: "x>6", mensaje: "Te falta dividir: 2x > 6 da x > 3." }, { resp: "x>2", mensaje: "Revisa el paso 9 − 3: da 6, y 6 entre 2 es 3." }]} />
    </>
  );
}

function P5({ listo }) {
  return (
    <>
      <Dice quien="gato">Comprobemos con un número: x = 5 cumple 4·5 + 3 = 23 &gt; 19 = 2·5 + 9. ¡Funciona!</Dice>
      <div className="c1-pizarra"><Recta min={-1} max={8} tramos={[{ a: 3, b: Infinity, ac: false, color: "e" }]} puntos={[{ id: "c", x: 5, color: "k", etiqueta: "x = 5" }]} /></div>
      <T>Una desigualdad lineal se despeja <b>como una ecuación</b>. La única trampa la vemos en la siguiente pieza: dividir entre un número <b>negativo</b>.</T>
      <button type="button" className="c1-boton c1-boton-2" onClick={listo} style={{ flex: "0 0 auto" }}>Entendido</button>
    </>
  );
}

export default function D2Lineal({ terminar, onFallo }) {
  return (
    <Aprender rotulo="Desigualdades · D2" titulo="Desigualdad lineal" etiqueta="calculo-1/desigualdad-lineal" terminar={terminar} onFallo={onFallo}
      pantallas={[
        { titulo: "El tope de gastos", C: P1 },
        { titulo: "Falta un paso", C: P2 },
        { titulo: "Faltan dos pasos", C: P3 },
        { titulo: "Solo tú", C: P4 },
        { titulo: "Compruébalo", C: P5, libre: true },
      ]} />
  );
}
