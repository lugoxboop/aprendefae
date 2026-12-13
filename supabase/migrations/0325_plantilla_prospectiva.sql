-- ---------------------------------------------------------------------------
-- 0325 — PLANTILLA DE MATERIAS: prospectiva (2026-12-13)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pro-ve-h01-directa-o-indirecta       ¿Directa o indirecta?                facil   · 10
--   pro-ve-h02-suma-la-matriz            Suma la matriz                       medio   · 25
--   pro-ve-h03-en-que-zona               ¿En qué zona cae?                    medio   · 25
--   pro-ve-h04-encuentra-error           Encuentra el error                   medio   · 25
--   pro-ve-h05-quien-sube                ¿Quién sube?                         dificil · 50
--   pro-ve-h06-escribe-el-reto           Escribe el reto                      medio   · 25
--   pro-ve-h07-repaso                    Repaso mezclado T4–T6                medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pro-ve-h01-directa-o-indirecta', 'prospectiva', 'prospectiva--variables-estrategicas', 'evaluativa', 'facil', 10, 1),
  ('pro-ve-h02-suma-la-matriz', 'prospectiva', 'prospectiva--variables-estrategicas', 'evaluativa', 'medio', 25, 1),
  ('pro-ve-h03-en-que-zona', 'prospectiva', 'prospectiva--variables-estrategicas', 'evaluativa', 'medio', 25, 1),
  ('pro-ve-h04-encuentra-error', 'prospectiva', 'prospectiva--variables-estrategicas', 'evaluativa', 'medio', 25, 1),
  ('pro-ve-h05-quien-sube', 'prospectiva', 'prospectiva--variables-estrategicas', 'evaluativa', 'dificil', 50, 1),
  ('pro-ve-h06-escribe-el-reto', 'prospectiva', 'prospectiva--variables-estrategicas', 'evaluativa', 'medio', 25, 1),
  ('pro-ve-h07-repaso', 'prospectiva', 'prospectiva--variables-estrategicas', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
