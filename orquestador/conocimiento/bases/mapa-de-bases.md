---
id: mapa-de-bases
titulo: Mapa de bases, Fundamentos y «¿Te perdiste?» — cómo se usan
procedencia: Erwin (Célula A), 9-dic-2026, pedido de Mateo para el piloto de matemáticas
---

# Mapa de bases

Lo compartido que hace funcionar los Aprender y los Hacer de matemáticas. Dueño:
Célula A (Erwin, con Sai). Quien necesite un cambio en la **forma** de los datos
lo pide por issue a Erwin; los **nodos** (contenido) los mantiene el arquitecto
del tema (Noether).

## Dónde vive

| Archivo | Qué es |
|---|---|
| `src/bases/mapa.js` | Los datos: `MATERIAS_BASE`, `TEMAS_BASE`, `CONCEPTOS` (un nodo por concepto) |
| `src/bases/grafo.js` | Leerlo: `cadena(id)`, `basePendiente(id, estaRepasada)`, `validarMapa()` |
| `src/bases/pieza.js` | `useConceptoDePieza(id, { pieza, materia })`: la pieza dice qué concepto enseña |
| `src/bases/TePerdiste.jsx` | El botón; va en la cabecera de la pieza |
| `src/bases/PanelTePerdiste.jsx` | El panel encima (Aprender, video, bases, preguntarle a la mascota) |
| `src/bases/interruptor.js` | `PUBLICADO = false`: nada visible a estudiantes hasta el visto bueno de Mateo |
| `src/bases/registro.js` + migración `0181` | Qué repasó cada estudiante (en su aparato) y el registro para el panel docente (`ayuda_resumen`) |
| `src/mate/Formula.jsx` | Fórmulas con KaTeX |
| `#/fundamentos` | Vista previa interna: las 7 bases, el mapa del piloto y una pieza de prueba |

## La forma de un nodo (acordar cambios con Erwin)

```js
{
  id: "precalculo/factor-comun",      // "materia/concepto", minúsculas y guiones. Es la ETIQUETA de las piezas.
  nombre: "Factor común",             // como se le dice al estudiante
  materia: "precalculo",              // id de MATERIAS_BASE
  tema: "factorizacion",              // o null si es transversal (Fundamentos)
  bases: ["precalculo/factorizar", "fundamentos/potencias"], // SOLO las directas; pueden ser de otra materia
  ficha: { idea: "≤ 40 palabras", ejemplos: ["LaTeX"], minutos: 2 }, // el repaso corto del panel
  aprender: null,                     // o { vista, modo, extra }: el Aprender completo en el sitio
  video: null,                        // o { youtube: "<id de 11>" }
  estado: "provisional",              // "confirmado" cuando el arquitecto lo revisó
}
```

Reglas que la prueba `src/bases/__tests__/bases.test.mjs` hace cumplir: ids
únicos y bien formados, materia existente, toda base existe, sin ciclos, idea
de la ficha ≤ 40 palabras, video con id válido. Y en el piloto: toda técnica de
factorización baja por su cadena hasta `fundamentos/igualdad`.

## Cómo se etiqueta una pieza (Noether y Gen)

Dos líneas en la pieza:

```jsx
useConceptoDePieza("precalculo/factor-comun", { pieza: "pc-fac-h1", materia: "precalculo" });
// … en la cabecera, junto a «Paso N de M»:
<TePerdiste />
```

El botón va **dentro de la pieza, en su cabecera**, nunca flotando: un botón
fijo tapa la fórmula que hay que leer (el verificador lo rechazó dos veces el
9-dic). Si una pieza tiene varios conceptos, declara el del paso en pantalla.

## Fundamentos

Materia transversal: igualdad, operaciones y su orden, ecuación, fracciones,
potencias, porcentajes y leer una gráfica. Se construye una vez y la usan todas
las materias como bases. Sus fichas y las del piloto son **borrador de la Célula
A** para que el panel tenga qué mostrar: Noether las reescribe y pasa cada nodo
a `confirmado`.
