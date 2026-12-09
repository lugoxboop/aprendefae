/*
 * LAS FACULTADES DE PLANCK (9-dic-2026, el «diferenciador de caminos»).
 *
 * Cada estudiante es de UNA facultad, la elige al crear la cuenta y queda
 * fija (profiles.facultad, migración 0287: solo se escribe con
 * facultad_elegir() y solo si estaba vacía). Siempre entra a su hub.
 *
 * Una facultad nueva = una entrada aquí + ampliar el check y la lista de
 * facultad_elegir() en una migración (como se hizo con las mascotas).
 */
export const FACULTADES = [
  {
    id: "fae",
    nombre: "Administración de Empresas",
    resumen: "Macro, Proyectos, Logística…",
    tono: "#2A9D8F",
  },
  {
    id: "gri",
    nombre: "Gobierno y Relaciones Internacionales",
    resumen: "Contenido en camino",
    tono: "#C4475E",
    nueva: true,
  },
];

export const FACULTAD = Object.fromEntries(FACULTADES.map((f) => [f.id, f]));

/*
 * La facultad con la que se trata a un perfil. Sin perfil o sin facultad
 * (docentes, cuentas viejas leídas antes de la 0287, una lectura que falló)
 * se trata como FAE: era la única que existía y es la que no deja a nadie
 * por fuera de su contenido.
 */
export function facultadDe(perfil) {
  const id = perfil?.facultad;
  return FACULTAD[id] ? id : "fae";
}

/*
 * Las vistas a las que puede ir un estudiante de Gobierno. Todo lo demás es
 * contenido de la FAE y lo devuelve a su hub. El perfil y la tienda son de la
 * cuenta (mascota, cristales), no de una facultad.
 */
export const VISTAS_GRI = new Set(["gri", "perfil", "tienda"]);
