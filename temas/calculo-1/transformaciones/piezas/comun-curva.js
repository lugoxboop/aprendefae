/* La función «vieja» de todo el tema: f(x) = √x (Stewart §1.3 la usa). Su forma asimétrica deja ver hacia dónde se mueve. */
export const f = (x) => (x >= 0 ? Math.sqrt(x) : NaN);
export const num = (v) => String(v).replace(".", "{,}").replace(/^-/, "-");
export const txt = (v) => String(v).replace(".", ",").replace("-", "−");
