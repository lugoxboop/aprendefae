/* Números con coma decimal (como en Colombia), para texto y para KaTeX. */
export const dec = (v, d = 2) => {
  const r = Number(v.toFixed(d));
  return (Number.isInteger(r) ? String(r) : r.toFixed(d).replace(/0+$/, "")).replace(".", ",").replace("-", "−");
};
export const tdec = (v, d = 2) => dec(v, d).replace(",", "{,}").replace("−", "-");
/* Miles con punto: 1006 → «1.006». */
export const miles = (v) => Math.round(v).toLocaleString("es-CO");
