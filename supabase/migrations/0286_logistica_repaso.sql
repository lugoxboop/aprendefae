-- ---------------------------------------------------------------------------
-- 0286 · LOGÍSTICA: EL REPASO DIARIO Y LOS DOS RETOS DE REPASO (3-dic-2026)
--
-- Orden de Mateo: «crea el repaso diario de la materia de logística y un par
-- de retos más para repasar». Tres filas nuevas en el catálogo:
--
--   repaso-diario-logistica       El Repaso Diario   Medio · 60, renovable a diario
--   log26-rep-h01-caso-completo   Del pronóstico a la bodega   Difícil · 50 × 3
--   log26-rep-h02-herramientas    La caja de herramientas      Medio · 25 × 2
--
-- El repaso usa el mismo motor y la misma regla que el de Gestión de
-- Proyectos (0283): el pool vive en el cliente (src/logistica/repaso/pool.js)
-- y SOLO pregunta los pasos «decidir» que el estudiante ya respondió en sus
-- Hacer. Para eso repaso_historial() tiene que leer también el detalle del
-- repaso nuevo con la clave entera (`<hacer>:<ítem>`): la única línea que
-- cambia es la lista del case; para los otros repasos devuelve lo mismo.
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing` y un `create or
-- replace` de una función de solo lectura. No toca ninguna fila de
-- estudiantes. El número: la siguiente a la 0285, en el rango 0250-0299;
-- comprobado el 3-dic contra main y las ramas remotas.
--
-- CÓMO COMPROBAR QUE PASÓ: la consulta del final devuelve 3 filas; la del
-- repaso con renovable_diario = true.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo
  (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, renovable_diario) values
  ('repaso-diario-logistica', 'logistica', 'repaso-diario-logistica', 'evaluativa', 'medio', 60, true)
on conflict (activity_id) do nothing;

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('log26-rep-h01-caso-completo', 'logistica', 'log-repaso', 'evaluativa', 'dificil', 50, 3),
  ('log26-rep-h02-herramientas', 'logistica', 'log-repaso', 'evaluativa', 'medio', 25, 2)
on conflict (activity_id) do nothing;

create or replace function public.repaso_historial()
returns table (clave text, ultimo_en timestamptz, ultimo_ok boolean, veces integer)
language sql
stable
security invoker
set search_path = public
as $$
  with encuentros as (
    select case when d.activity_id in ('repaso-diario', 'repaso-diario-contabilidad', 'repaso-diario-macro', 'repaso-diario-gestion-proyectos', 'repaso-diario-logistica') then d.item_id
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

select activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas, renovable_diario
  from public.actividad_catalogo
 where activity_id in ('repaso-diario-logistica', 'log26-rep-h01-caso-completo', 'log26-rep-h02-herramientas')
 order by activity_id;
