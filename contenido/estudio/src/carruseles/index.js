// Generado por nuevo-carrusel.mjs: los carruseles «Salva tu final» que registra index.jsx.
import { hazCarrusel } from "../comun/carrusel.jsx";
import c_errores_balance from "./errores-balance.json";
const una = (id, spec) => { const { Carrusel, n } = hazCarrusel(spec); return ["car-" + id, Carrusel, n]; };
export const CARRUSELES = [
  una("errores-balance", c_errores_balance),
];
