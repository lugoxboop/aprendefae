-- ---------------------------------------------------------------------------
-- 0283 · EL REPASO DIARIO DE GESTIÓN DE PROYECTOS (orden de Mateo, 29-nov-2026)
--
-- El mismo motor de los repasos de 0033, 0152 y 0275, con id propio:
-- «repaso-diario-gestion-proyectos». El pool vive en el cliente
-- (src/gestion-proyectos/repaso/pool.js) y SOLO pregunta ítems que el
-- estudiante ya respondió en sus Hacer (src/repaso/repasos.js · soloVistos):
-- para eso lee repaso_historial(), que ya devuelve «<hacer>:<ítem>» de cada
-- Hacer de GP; esta migración solo le suma el detalle del repaso nuevo.
--
-- ADITIVA, Y NADA DE ESTO TOCA DATOS DE ESTUDIANTES:
--   1. Una fila nueva en el catálogo, con la clasificación de los otros
--      repasos (evaluativa, medio, 60 FP) y renovable a diario, en el mismo
--      insert (sin update: el guardián no los deja en el rango de célula).
--   2. repaso_historial() se reemplaza para que lea también el detalle del
--      repaso nuevo con la clave entera (`<hacer>:<ítem>`, como el de
--      Contabilidad). Para los repasos que ya existen devuelve exactamente lo
--      mismo que antes: la única línea que cambia es la lista del case.
--   3. repaso_hecho_hoy_de(id) ya existe (0152) y sirve tal cual.
--
-- CÓMO COMPROBAR QUE PASÓ: la consulta del final devuelve una fila con
-- renovable_diario = true.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo
  (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, renovable_diario) values
  ('repaso-diario-gestion-proyectos', 'gestion-proyectos', 'repaso-diario-gestion-proyectos', 'evaluativa', 'medio', 60, true)
on conflict (activity_id) do nothing;


create or replace function public.repaso_historial()
returns table (clave text, ultimo_en timestamptz, ultimo_ok boolean, veces integer)
language sql
stable
security invoker
set search_path = public
as $$
  with encuentros as (
    select case when d.activity_id in ('repaso-diario', 'repaso-diario-contabilidad', 'repaso-diario-macro', 'repaso-diario-gestion-proyectos') then d.item_id
                else d.activity_id || ':' || d.item_id end as clave,
           d.created_at, d.acerto, d.id
      from public.fp_detalle d
     where d.user_id = auth.uid()
  )
  select distinct on (e.clave)
         e.clave, e.created_at, e.acerto,
         (count(*) over (partition by e.clave))::integer
    from encuentros e
   order by e.clave, e.created_at desc, e.id desc;
$$;

select activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, renovable_diario
  from public.actividad_catalogo where activity_id = 'repaso-diario-gestion-proyectos';
