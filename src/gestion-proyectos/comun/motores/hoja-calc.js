/*
 * Logística · las cuentas puras del motor «hoja» (sin React): leer un número
 * escrito a la colombiana, mostrarlo como el libro y contar las celdas.
 * Las usan Hoja.jsx y preparar.js (que es puro).
 */
/* «1.850», «1850», «7,6» → número; vacío o basura → null. Acepta el punto de miles. */
export function numeroHoja(v) {
  let t = String(v ?? "").trim().replace(/\s|\$/g, "").replace(/−/g, "-");
  if (t === "") return null;
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, "").replace(",", ".");
  else t = t.replace(",", ".");
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  return Number(t);
}

export const cerca = (a, b, tol) => a != null && Math.abs(Number(a) - Number(b)) <= (tol ?? 0) + 1e-9;

/* La celda (fila, col) del paso: su valor del libro. */
export const valorDe = (fila, col) => fila.v?.[col];

/* Un número como lo escribe el libro: 1850, 7,6, −150. */
export const mostrar = (v) => {
  if (typeof v !== "number") return v ?? "";
  const r = Math.round(v * 100) / 100;
  const [ent, dec] = String(Math.abs(r)).split(".");
  /* Miles con espacio fino desde 10 000, como el libro: 99 200, 105 152. */
  const e = ent.length > 4 ? ent.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") : ent;
  return `${r < 0 ? "−" : ""}${e}${dec ? `,${dec}` : ""}`;
};

/* Las celdas que el estudiante llena en este paso (sin la fila de ejemplo). */
/* La fila de ejemplo: la primera que tiene valor en la columna que se llena. */
export const filaEjemplo = (paso) => (paso.ejemplo ? paso.filas.find((f) => valorDe(f, paso.llenar) != null)?.id ?? null : null);
export const celdasDeHoja = (paso) => {
  const ej = filaEjemplo(paso);
  return paso.filas.filter((f) => f.id !== ej && valorDe(f, paso.llenar) != null);
};
export const itemsDeHoja = (paso) => celdasDeHoja(paso).length + (paso.total ? 1 : 0);

