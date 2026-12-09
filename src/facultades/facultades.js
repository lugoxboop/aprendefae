/*
 * LAS FACULTADES DE PLANCK (9-dic-2026, el «diferenciador de caminos»).
 *
 * Cada estudiante es de UNA facultad, la elige al crear la cuenta y queda
 * fija (profiles.facultad, migración 0182: solo se escribe con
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
 * (docentes, cuentas viejas leídas antes de la 0182, una lectura que falló)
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

/*
 * LOS ADMINISTRADORES PASAN DE UNA FACULTAD A OTRA (9-dic-2026, Mateo: «como
 * administrador, que pueda switchear fácilmente entre hubs»). Solo estas dos
 * cuentas, las que él nombró. Es solo una VISTA del navegador: no cambia
 * profiles.facultad (que para un estudiante sigue fija en la base) ni da
 * acceso a datos; el hub de Gobierno y el de la FAE no guardan nada que un
 * visitante no pudiera ver.
 */
export const CORREOS_ADMIN = ["lugox173@gmail.com", "administrador.planck@gmail.com"];
export const esAdministrador = (session) =>
  CORREOS_ADMIN.includes(String(session?.user?.email ?? "").trim().toLowerCase());

const CLAVE_VISTA = "planck-facultad-vista";
export function leerVistaAdmin() {
  try { const v = localStorage.getItem(CLAVE_VISTA); return FACULTAD[v] ? v : null; } catch { return null; }
}
export function guardarVistaAdmin(id) {
  try { localStorage.setItem(CLAVE_VISTA, id); } catch { /* sin almacenamiento: dura lo que la pestaña */ }
}
