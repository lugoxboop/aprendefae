/*
 * Semilla del Caso del Día y los parches para el Postgres LOCAL de las sondas
 * (nunca en producción). Requiere scripts/entreno/semilla.sql antes.
 *
 *   PGHOST=/var/tmp PGPORT=5444 PGUSER=postgres node --import ./scripts/cargador-jsx.mjs scripts/juego/semilla.mjs
 *
 * Publica el caso de hoy de las tres materias (el mismo que elegiría el
 * navegador), hace que Andrea, Kevin y Sofi jueguen el de Logística con
 * distintos aciertos, y arma el parche «Los de la U» con los cuatro.
 */
import { psql, rpc, MATEO, ANDREA, KEVIN, SOFI } from "../entreno/puente.mjs";
import { casoDelDia, MATERIAS_JUEGO } from "../../src/juego/datos.js";

const hoy = psql("select public.caso_dia_hoy_fecha()").out;
psql(`delete from public.caso_dia where fecha = '${hoy}'`);
psql(`delete from public.parches where nombre in ('Los de la U', 'Los de logística')`);
for (const m of MATERIAS_JUEGO) {
  const c = casoDelDia(m.id, hoy);
  const r = rpc(ANDREA, "caso_dia_publicar", { p_materia: m.id, p_preguntas: c.preguntas });
  if (r.error) console.log("publicar", m.id, r.error);
}
/* Andrea acierta las 3; Kevin 2; Sofi 1. */
const caso = casoDelDia("logistica", hoy).preguntas;
const juega = (uid, aciertos) => {
  rpc(uid, "caso_dia_empezar", { p_materia: "logistica" });
  caso.forEach((p, k) => {
    const op = k < aciertos ? p.correcta : p.opciones.find((o) => o.id !== p.correcta).id;
    rpc(uid, "caso_dia_responder", { p_materia: "logistica", p_indice: k, p_opcion: op });
  });
};
juega(ANDREA, 3); juega(KEVIN, 2); juega(SOFI, 1);
/* Unos casos de días anteriores de la temporada, para que la tabla tenga historia. */
psql(`insert into public.caso_dia (materia, fecha, preguntas) select 'gestion-proyectos', d::date, '[]'::jsonb
        from generate_series('2026-11-30'::date, '${hoy}'::date - 1, interval '1 day') d on conflict do nothing`);
psql(`insert into public.caso_dia_intentos (user_id, materia, fecha, aciertos, puntos, terminado)
      select u, 'gestion-proyectos', d::date, 2, p, now()
        from generate_series('2026-11-30'::date, '${hoy}'::date - 1, interval '1 day') d,
             (values ('${ANDREA}'::uuid, 230), ('${KEVIN}'::uuid, 280), ('${SOFI}'::uuid, 190), ('${MATEO}'::uuid, 250)) v(u, p)
      on conflict do nothing`);
const t = rpc(ANDREA, "parche_crear", { p_nombre: "Los de la U" }).data;
for (const u of [KEVIN, SOFI]) rpc(u, "parche_unirse", { p_codigo: t.codigo });
console.log(`hoy ${hoy} · parche ${t.codigo} (Mateo entra con este código)`);
