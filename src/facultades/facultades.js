/*
 * LAS FACULTADES DE PLANCK (9-dic-2026, el «diferenciador de caminos»).
 *
 * Cada estudiante es de UNA facultad, la elige al crear la cuenta y queda
 * fija (profiles.facultad, migración 0182: solo se escribe con
 * facultad_elegir() y solo si estaba vacía). Siempre entra a su hub.
 *
 * DESDE EL 9-DIC (Erwin, dueño de facultades y materias): una facultad nueva
 * es UNA ficha en temas/_facultades/<id>.json (nombre, sigla, color, logo,
 * estado). Se regenera con `node scripts/temas/indexar.mjs` y la base la
 * acepta con la migración de `node scripts/temas/migracion.mjs` (tabla
 * public.facultades, 0184). Formato: orquestador/conocimiento/materias-y-facultades.md.
 */
import { FACULTADES_PLANTILLA } from "../materias/paquetes.generado.js";

export const FACULTADES = FACULTADES_PLANTILLA.map((f) => ({
  id: f.id,
  sigla: f.sigla,
  nombre: f.nombre,
  resumen: f.resumen,
  tono: f.tono,
  logo: f.logo,
  estado: f.estado,
  ...(f.nueva ? { nueva: true } : {}),
}));

/* Las que salen en el registro: las publicadas; con ?equipo=1, también las que están en preparación. */
export const facultadesDelRegistro = (equipo = false) => FACULTADES.filter((f) => equipo || f.estado === "publicado");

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
 * Las vistas de la CUENTA (mascota, cristales), que no son de ninguna
 * facultad. Qué más puede abrir cada estudiante lo decide
 * src/facultades/estructura.js (vistaPermitida).
 */
export const VISTAS_DE_CUENTA = new Set(["perfil", "tienda"]);
/* Compatibilidad con #863: lo que ya abría un estudiante de Gobierno. */
export const VISTAS_GRI = new Set(["gri", ...VISTAS_DE_CUENTA]);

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
