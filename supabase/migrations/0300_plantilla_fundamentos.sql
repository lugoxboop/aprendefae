-- ---------------------------------------------------------------------------
-- 0300 — PLANTILLA DE MATERIAS: filas del catálogo (fundamentos, 2026-12-09)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar los paquetes de
-- temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   fun-bas-h01-balanza                  La balanza                           facil   · 10
--
-- ADITIVA Y REPETIBLE: un insert con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('fun-bas-h01-balanza', 'fundamentos', 'fundamentos--bases', 'evaluativa', 'facil', 10, 1)
on conflict (activity_id) do nothing;
