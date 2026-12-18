/*
 * Catálogo del piloto de Precálculo: cada Aprender de Noether con su id y su
 * ETIQUETA de concepto (la que leen el botón «¿Te perdiste?» y el diagnóstico;
 * ver temas/precalculo/factorizacion/plan.md §3). Sin publicar: no está en
 * subjects.js ni en ninguna ruta del sitio.
 */
import B0Igualdad, { B0 } from "./bases/B0Igualdad.jsx";
import { B1, B2, B3, B4, B5, B6, B7, B1Pieza, B2Pieza, B3Pieza, B4Pieza, B5Pieza, B6Pieza, B7Pieza } from "./bases/Bases.jsx";
import F1QueEs, { F1 } from "./factorizacion/F1QueEs.jsx";
import F2FactorComun, { F2 } from "./factorizacion/F2FactorComun.jsx";
import F3Agrupacion, { F3 } from "./factorizacion/F3Agrupacion.jsx";
import F4DiferenciaCuadrados, { F4 } from "./factorizacion/F4DiferenciaCuadrados.jsx";
import F5CuadradoPerfecto, { F5 } from "./factorizacion/F5CuadradoPerfecto.jsx";
import F6TrinomioSimple, { F6 } from "./factorizacion/F6TrinomioSimple.jsx";
import F7TrinomioAC, { F7 } from "./factorizacion/F7TrinomioAC.jsx";
import F8Cubos, { F8 } from "./factorizacion/F8Cubos.jsx";
import F9Estrategia, { F9 } from "./factorizacion/F9Estrategia.jsx";
import F10ProductoCero, { F10 } from "./factorizacion/F10ProductoCero.jsx";
import F11Fracciones, { F11 } from "./factorizacion/F11Fracciones.jsx";
import N1Enteros, { N1 } from "./numeros-reales/N1Enteros.jsx";
import N2Signos, { N2 } from "./numeros-reales/N2Signos.jsx";
import N3Potencias, { N3 } from "./numeros-reales/N3Potencias.jsx";
import N4Jerarquia, { N4 } from "./numeros-reales/N4Jerarquia.jsx";
import N5Divisibilidad, { N5 } from "./numeros-reales/N5Divisibilidad.jsx";
import N6FactoresPrimos, { N6 } from "./numeros-reales/N6FactoresPrimos.jsx";
import N7McdMcm, { N7 } from "./numeros-reales/N7McdMcm.jsx";
import N8Racionales, { N8 } from "./numeros-reales/N8Racionales.jsx";
import N9SumaFracciones, { N9 } from "./numeros-reales/N9SumaFracciones.jsx";
import N10ProductoFracciones, { N10 } from "./numeros-reales/N10ProductoFracciones.jsx";
import N11FraccionesCombinadas, { N11 } from "./numeros-reales/N11FraccionesCombinadas.jsx";
import N12Irracionales, { N12 } from "./numeros-reales/N12Irracionales.jsx";
import N13Conjuntos, { N13 } from "./numeros-reales/N13Conjuntos.jsx";
import N14Propiedades, { N14 } from "./numeros-reales/N14Propiedades.jsx";
import A1Expresion, { A1 } from "./expresiones-algebraicas/A1Expresion.jsx";
import A2Evaluar, { A2 } from "./expresiones-algebraicas/A2Evaluar.jsx";
import A3Polinomios, { A3 } from "./expresiones-algebraicas/A3Polinomios.jsx";
import A4Semejantes, { A4 } from "./expresiones-algebraicas/A4Semejantes.jsx";
import A5SumaResta, { A5 } from "./expresiones-algebraicas/A5SumaResta.jsx";
import A6Exponentes, { A6 } from "./expresiones-algebraicas/A6Exponentes.jsx";
import A7Potencias, { A7 } from "./expresiones-algebraicas/A7Potencias.jsx";
import A8Cero, { A8 } from "./expresiones-algebraicas/A8Cero.jsx";
import A9PotenciaSuma, { A9 } from "./expresiones-algebraicas/A9PotenciaSuma.jsx";
import A10Simplificar, { A10 } from "./expresiones-algebraicas/A10Simplificar.jsx";
import A11Fraccionarios, { A11 } from "./expresiones-algebraicas/A11Fraccionarios.jsx";
import P1Monomios, { P1 } from "./polinomios/P1Monomios.jsx";
import P2MonomioPolinomio, { P2 } from "./polinomios/P2MonomioPolinomio.jsx";
import P3PolinomioPolinomio, { P3 } from "./polinomios/P3PolinomioPolinomio.jsx";
import P4CuadradoBinomio, { P4 } from "./polinomios/P4CuadradoBinomio.jsx";
import P5SumaPorDiferencia, { P5 } from "./polinomios/P5SumaPorDiferencia.jsx";
import P6CuboBinomio, { P6 } from "./polinomios/P6CuboBinomio.jsx";
import P7ProductosNotables, { P7 } from "./polinomios/P7ProductosNotables.jsx";
import P8PolinomioMonomio, { P8 } from "./polinomios/P8PolinomioMonomio.jsx";
import P9DivisionLarga, { P9 } from "./polinomios/P9DivisionLarga.jsx";
import P10AlgoritmoDivision, { P10 } from "./polinomios/P10AlgoritmoDivision.jsx";
import R1ExpresionRacional, { R1 } from "./expresiones-racionales/R1ExpresionRacional.jsx";
import R3Multiplicar, { R3 } from "./expresiones-racionales/R3Multiplicar.jsx";
import R4Dividir, { R4 } from "./expresiones-racionales/R4Dividir.jsx";
import R5MismoDenominador, { R5 } from "./expresiones-racionales/R5MismoDenominador.jsx";
import R6ComunDenominador, { R6 } from "./expresiones-racionales/R6ComunDenominador.jsx";
import R7DistintoDenominador, { R7 } from "./expresiones-racionales/R7DistintoDenominador.jsx";
import R8ErroresReparto, { R8 } from "./expresiones-racionales/R8ErroresReparto.jsx";
import R9FraccionCompleja, { R9 } from "./expresiones-racionales/R9FraccionCompleja.jsx";
import PR1Razon, { PR1 } from "./proporciones/PR1Razon.jsx";
import PR2Proporcion, { PR2 } from "./proporciones/PR2Proporcion.jsx";
import PR3Directa, { PR3 } from "./proporciones/PR3Directa.jsx";
import PR4Inversa, { PR4 } from "./proporciones/PR4Inversa.jsx";
import PR5ReglaDeTres, { PR5 } from "./proporciones/PR5ReglaDeTres.jsx";
import PR6ReglaDeTresInversa, { PR6 } from "./proporciones/PR6ReglaDeTresInversa.jsx";
import PR7ReglaDeTresCompuesta, { PR7 } from "./proporciones/PR7ReglaDeTresCompuesta.jsx";
import PR8Porcentaje, { PR8 } from "./proporciones/PR8Porcentaje.jsx";
import PR9AumentosDescuentos, { PR9 } from "./proporciones/PR9AumentosDescuentos.jsx";
import PR10CambioPorcentual, { PR10 } from "./proporciones/PR10CambioPorcentual.jsx";
import PR11PorcentajeInverso, { PR11 } from "./proporciones/PR11PorcentajeInverso.jsx";
import PR12ConversionUnidades, { PR12 } from "./proporciones/PR12ConversionUnidades.jsx";
import PR13AreaVolumen, { PR13 } from "./proporciones/PR13AreaVolumen.jsx";
import PR14ElegirHerramienta, { PR14 } from "./proporciones/PR14ElegirHerramienta.jsx";
import Q1Resolver, { Q1 } from "./ecuaciones/Q1Resolver.jsx";
import Q2Lineales, { Q2 } from "./ecuaciones/Q2Lineales.jsx";
import Q3Fracciones, { Q3 } from "./ecuaciones/Q3Fracciones.jsx";
import Q4CasosEspeciales, { Q4 } from "./ecuaciones/Q4CasosEspeciales.jsx";
import Q5Despejar, { Q5 } from "./ecuaciones/Q5Despejar.jsx";
import Q7PerderSoluciones, { Q7 } from "./ecuaciones/Q7PerderSoluciones.jsx";
import Q8CompletarCuadrado, { Q8 } from "./ecuaciones/Q8CompletarCuadrado.jsx";
import Q9FormulaCuadratica, { Q9 } from "./ecuaciones/Q9FormulaCuadratica.jsx";
import Q10Discriminante, { Q10 } from "./ecuaciones/Q10Discriminante.jsx";
import Q11ElegirMetodo, { Q11 } from "./ecuaciones/Q11ElegirMetodo.jsx";
import Q12Racionales, { Q12 } from "./ecuaciones/Q12Racionales.jsx";
import Q13Plantear, { Q13 } from "./ecuaciones/Q13Plantear.jsx";
import D1Intervalos, { D1 } from "./desigualdades/D1Intervalos.jsx";

export const PIEZAS = [
  { grupo: "Bases", def: B0, C: B0Igualdad, requiere: [] },
  { grupo: "Bases", def: B1, C: B1Pieza, requiere: ["fu-igualdad"] },
  { grupo: "Bases", def: B2, C: B2Pieza, requiere: ["fu-variable-expresion"] },
  { grupo: "Bases", def: B3, C: B3Pieza, requiere: ["fu-equivalencia"] },
  { grupo: "Bases", def: B4, C: B4Pieza, requiere: ["fu-variable-expresion"] },
  { grupo: "Bases", def: B5, C: B5Pieza, requiere: ["fu-distributiva"] },
  { grupo: "Bases", def: B6, C: B6Pieza, requiere: ["fu-distributiva", "fu-potencias", "fu-signos"] },
  { grupo: "Bases", def: B7, C: B7Pieza, requiere: [] },
  { grupo: "Factorización", def: F1, C: F1QueEs, requiere: ["fu-equivalencia", "fu-distributiva"] },
  { grupo: "Factorización", def: F2, C: F2FactorComun, requiere: ["fu-distributiva", "fu-potencias", "fu-factores-numero"] },
  { grupo: "Factorización", def: F3, C: F3Agrupacion, requiere: ["pc-fac-comun", "fu-signos"] },
  { grupo: "Factorización", def: F4, C: F4DiferenciaCuadrados, requiere: ["fu-multiplicar-binomios", "fu-potencias"] },
  { grupo: "Factorización", def: F5, C: F5CuadradoPerfecto, requiere: ["fu-multiplicar-binomios"] },
  { grupo: "Factorización", def: F6, C: F6TrinomioSimple, requiere: ["pc-fac-que-es", "fu-signos", "fu-multiplicar-binomios"] },
  { grupo: "Factorización", def: F7, C: F7TrinomioAC, requiere: ["pc-fac-agrupacion", "pc-fac-trinomio-simple"] },
  { grupo: "Factorización", def: F8, C: F8Cubos, requiere: ["pc-fac-dif-cuadrados", "fu-potencias"] },
  { grupo: "Factorización", def: F9, C: F9Estrategia, requiere: ["pc-fac-comun", "pc-fac-dif-cuadrados", "pc-fac-trinomio-simple"] },
  { grupo: "Factorización", def: F10, C: F10ProductoCero, requiere: ["fu-igualdad", "pc-fac-comun", "pc-fac-trinomio-simple"] },
  { grupo: "Factorización", def: F11, C: F11Fracciones, requiere: ["fu-equivalencia", "pc-fac-dif-cuadrados", "pc-fac-trinomio-simple"] },
  { grupo: "Números reales", def: N1, C: N1Enteros, requiere: ["fundamentos/operaciones"] },
  { grupo: "Números reales", def: N2, C: N2Signos, requiere: ["precalculo/enteros"] },
  { grupo: "Números reales", def: N3, C: N3Potencias, requiere: ["precalculo/operaciones-con-signos", "fundamentos/potencias"] },
  { grupo: "Números reales", def: N4, C: N4Jerarquia, requiere: ["precalculo/operaciones-con-signos", "precalculo/potencias-y-raices"] },
  { grupo: "Números reales", def: N5, C: N5Divisibilidad, requiere: ["precalculo/jerarquia-operaciones"] },
  { grupo: "Números reales", def: N6, C: N6FactoresPrimos, requiere: ["precalculo/divisibilidad"] },
  { grupo: "Números reales", def: N7, C: N7McdMcm, requiere: ["precalculo/factores-primos"] },
  { grupo: "Números reales", def: N8, C: N8Racionales, requiere: ["precalculo/mcd-mcm"] },
  { grupo: "Números reales", def: N9, C: N9SumaFracciones, requiere: ["precalculo/racionales"] },
  { grupo: "Números reales", def: N10, C: N10ProductoFracciones, requiere: ["precalculo/racionales"] },
  { grupo: "Números reales", def: N11, C: N11FraccionesCombinadas, requiere: ["precalculo/producto-fracciones"] },
  { grupo: "Números reales", def: N12, C: N12Irracionales, requiere: ["precalculo/racionales", "precalculo/potencias-y-raices"] },
  { grupo: "Números reales", def: N13, C: N13Conjuntos, requiere: ["precalculo/enteros", "precalculo/racionales", "precalculo/irracionales"] },
  { grupo: "Números reales", def: N14, C: N14Propiedades, requiere: ["precalculo/operaciones-con-signos"] },
  { grupo: "Expresiones algebraicas", def: A1, C: A1Expresion, requiere: ["precalculo/jerarquia-operaciones"] },
  { grupo: "Expresiones algebraicas", def: A2, C: A2Evaluar, requiere: ["precalculo/expresion-algebraica", "precalculo/operaciones-con-signos"] },
  { grupo: "Expresiones algebraicas", def: A3, C: A3Polinomios, requiere: ["precalculo/expresion-algebraica"] },
  { grupo: "Expresiones algebraicas", def: A4, C: A4Semejantes, requiere: ["precalculo/polinomio"] },
  { grupo: "Expresiones algebraicas", def: A5, C: A5SumaResta, requiere: ["precalculo/terminos-semejantes"] },
  { grupo: "Expresiones algebraicas", def: A6, C: A6Exponentes, requiere: ["precalculo/potencias-y-raices"] },
  { grupo: "Expresiones algebraicas", def: A7, C: A7Potencias, requiere: ["precalculo/leyes-exponentes"] },
  { grupo: "Expresiones algebraicas", def: A8, C: A8Cero, requiere: ["precalculo/exponente-cero-negativo"] },
  { grupo: "Expresiones algebraicas", def: A9, C: A9PotenciaSuma, requiere: ["precalculo/potencia-de-suma"] },
  { grupo: "Expresiones algebraicas", def: A10, C: A10Simplificar, requiere: ["precalculo/simplificar-exponentes"] },
  { grupo: "Expresiones algebraicas", def: A11, C: A11Fraccionarios, requiere: ["precalculo/exponentes-fraccionarios"] },
  { grupo: "Operaciones con polinomios", def: P1, C: P1Monomios, requiere: ["precalculo/leyes-exponentes"] },
  { grupo: "Operaciones con polinomios", def: P2, C: P2MonomioPolinomio, requiere: ["precalculo/producto-monomios"] },
  { grupo: "Operaciones con polinomios", def: P3, C: P3PolinomioPolinomio, requiere: ["precalculo/monomio-por-polinomio"] },
  { grupo: "Operaciones con polinomios", def: P4, C: P4CuadradoBinomio, requiere: ["precalculo/producto-polinomios"] },
  { grupo: "Operaciones con polinomios", def: P5, C: P5SumaPorDiferencia, requiere: ["precalculo/producto-polinomios"] },
  { grupo: "Operaciones con polinomios", def: P6, C: P6CuboBinomio, requiere: ["precalculo/cuadrado-binomio"] },
  { grupo: "Operaciones con polinomios", def: P7, C: P7ProductosNotables, requiere: ["precalculo/cuadrado-binomio", "precalculo/suma-por-diferencia", "precalculo/cubo-binomio"] },
  { grupo: "Operaciones con polinomios", def: P8, C: P8PolinomioMonomio, requiere: ["precalculo/producto-monomios", "precalculo/monomio-por-polinomio"] },
  { grupo: "Operaciones con polinomios", def: P9, C: P9DivisionLarga, requiere: ["precalculo/polinomio-entre-monomio", "precalculo/producto-polinomios"] },
  { grupo: "Operaciones con polinomios", def: P10, C: P10AlgoritmoDivision, requiere: ["precalculo/division-larga"] },
  { grupo: "Fracciones algebraicas", def: R1, C: R1ExpresionRacional, requiere: ["precalculo/racionales", "precalculo/factorizar"] },
  { grupo: "Fracciones algebraicas", def: R3, C: R3Multiplicar, requiere: ["precalculo/simplificar-racional", "precalculo/producto-fracciones"] },
  { grupo: "Fracciones algebraicas", def: R4, C: R4Dividir, requiere: ["precalculo/producto-racional", "precalculo/producto-fracciones"] },
  { grupo: "Fracciones algebraicas", def: R5, C: R5MismoDenominador, requiere: ["precalculo/suma-fracciones", "precalculo/suma-resta-polinomios"] },
  { grupo: "Fracciones algebraicas", def: R6, C: R6ComunDenominador, requiere: ["precalculo/mcd-mcm", "precalculo/factorizar"] },
  { grupo: "Fracciones algebraicas", def: R7, C: R7DistintoDenominador, requiere: ["precalculo/mcd-algebraico", "precalculo/suma-mismo-denominador"] },
  { grupo: "Fracciones algebraicas", def: R8, C: R8ErroresReparto, requiere: ["precalculo/suma-racional", "precalculo/suma-fracciones"] },
  { grupo: "Fracciones algebraicas", def: R9, C: R9FraccionCompleja, requiere: ["precalculo/division-racional", "precalculo/suma-racional"] },
  { grupo: "Proporciones", def: PR1, C: PR1Razon, requiere: ["precalculo/racionales", "precalculo/mcd-mcm"] },
  { grupo: "Proporciones", def: PR2, C: PR2Proporcion, requiere: ["precalculo/razon", "precalculo/ecuacion-lineal"] },
  { grupo: "Proporciones", def: PR3, C: PR3Directa, requiere: ["precalculo/proporcion"] },
  { grupo: "Proporciones", def: PR4, C: PR4Inversa, requiere: ["precalculo/proporcion", "precalculo/proporcionalidad-directa"] },
  { grupo: "Proporciones", def: PR5, C: PR5ReglaDeTres, requiere: ["precalculo/proporcionalidad-directa", "precalculo/ecuacion-lineal"] },
  { grupo: "Proporciones", def: PR6, C: PR6ReglaDeTresInversa, requiere: ["precalculo/proporcionalidad-inversa", "precalculo/regla-de-tres-directa"] },
  { grupo: "Proporciones", def: PR7, C: PR7ReglaDeTresCompuesta, requiere: ["precalculo/regla-de-tres-directa", "precalculo/regla-de-tres-inversa"] },
  { grupo: "Proporciones", def: PR8, C: PR8Porcentaje, requiere: ["precalculo/proporcion", "precalculo/producto-fracciones"] },
  { grupo: "Proporciones", def: PR9, C: PR9AumentosDescuentos, requiere: ["precalculo/porcentaje"] },
  { grupo: "Proporciones", def: PR10, C: PR10CambioPorcentual, requiere: ["precalculo/porcentaje"] },
  { grupo: "Proporciones", def: PR11, C: PR11PorcentajeInverso, requiere: ["precalculo/aumento-descuento"] },
  { grupo: "Proporciones", def: PR12, C: PR12ConversionUnidades, requiere: ["precalculo/producto-fracciones"] },
  { grupo: "Proporciones", def: PR13, C: PR13AreaVolumen, requiere: ["precalculo/conversion-unidades"] },
  { grupo: "Proporciones", def: PR14, C: PR14ElegirHerramienta, requiere: ["precalculo/cambio-porcentual", "precalculo/porcentaje-inverso", "precalculo/conversion-unidades", "precalculo/conversion-area-volumen"] },
  { grupo: "Ecuaciones", def: Q1, C: Q1Resolver, requiere: ["precalculo/evaluar-expresion", "fundamentos/igualdad"] },
  { grupo: "Ecuaciones", def: Q2, C: Q2Lineales, requiere: ["precalculo/resolver-ecuacion", "precalculo/terminos-semejantes"] },
  { grupo: "Ecuaciones", def: Q3, C: Q3Fracciones, requiere: ["precalculo/ecuacion-lineal", "precalculo/mcd-mcm"] },
  { grupo: "Ecuaciones", def: Q4, C: Q4CasosEspeciales, requiere: ["precalculo/ecuacion-lineal"] },
  { grupo: "Ecuaciones", def: Q5, C: Q5Despejar, requiere: ["precalculo/ecuacion-lineal"] },
  { grupo: "Ecuaciones", def: Q7, C: Q7PerderSoluciones, requiere: ["precalculo/producto-cero", "precalculo/factorizar"] },
  { grupo: "Ecuaciones", def: Q8, C: Q8CompletarCuadrado, requiere: ["precalculo/cuadrado-binomio", "precalculo/resolver-ecuacion"] },
  { grupo: "Ecuaciones", def: Q9, C: Q9FormulaCuadratica, requiere: ["precalculo/completar-cuadrado"] },
  { grupo: "Ecuaciones", def: Q10, C: Q10Discriminante, requiere: ["precalculo/formula-cuadratica"] },
  { grupo: "Ecuaciones", def: Q11, C: Q11ElegirMetodo, requiere: ["precalculo/producto-cero", "precalculo/completar-cuadrado", "precalculo/formula-cuadratica"] },
  { grupo: "Ecuaciones", def: Q12, C: Q12Racionales, requiere: ["precalculo/lineal-con-fracciones", "precalculo/expresion-racional", "precalculo/suma-racional"] },
  { grupo: "Ecuaciones", def: Q13, C: Q13Plantear, requiere: ["precalculo/ecuacion-lineal", "precalculo/formula-cuadratica"] },
  { grupo: "Desigualdades", def: D1, C: D1Intervalos, requiere: ["precalculo/enteros", "precalculo/conjuntos-numericos"] },
];
