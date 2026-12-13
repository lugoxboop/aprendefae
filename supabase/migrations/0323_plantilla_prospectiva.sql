-- ---------------------------------------------------------------------------
-- 0323 — PLANTILLA DE MATERIAS: prospectiva (2026-12-13)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pro-ea-h01-que-analisis              ¿A qué análisis va?                  facil   · 10
--   pro-ea-h02-proyectivo-prospectivo    ¿Proyectivo o prospectivo?           medio   · 25
--   pro-ea-h03-tendencia-o-no            Tendencia, megatendencia o imponde   medio   · 25
--   pro-ea-h04-cruce-tendencias          El cruce de tendencias               medio   · 25
--   pro-ea-h05-encuentra-error           Encuentra el error                   medio   · 25
--   pro-ea-h06-tu-tendencia              Tu tendencia, tu impacto             dificil · 50
--   pro-ea-h07-cual-vigilarias           ¿Cuál vigilarías?                    medio   · 25
--   pro-ea-h08-repaso                    Repaso mezclado T1–T4                medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pro-ea-h01-que-analisis', 'prospectiva', 'prospectiva--estado-del-arte', 'evaluativa', 'facil', 10, 1),
  ('pro-ea-h02-proyectivo-prospectivo', 'prospectiva', 'prospectiva--estado-del-arte', 'evaluativa', 'medio', 25, 1),
  ('pro-ea-h03-tendencia-o-no', 'prospectiva', 'prospectiva--estado-del-arte', 'evaluativa', 'medio', 25, 1),
  ('pro-ea-h04-cruce-tendencias', 'prospectiva', 'prospectiva--estado-del-arte', 'evaluativa', 'medio', 25, 1),
  ('pro-ea-h05-encuentra-error', 'prospectiva', 'prospectiva--estado-del-arte', 'evaluativa', 'medio', 25, 1),
  ('pro-ea-h06-tu-tendencia', 'prospectiva', 'prospectiva--estado-del-arte', 'evaluativa', 'dificil', 50, 1),
  ('pro-ea-h07-cual-vigilarias', 'prospectiva', 'prospectiva--estado-del-arte', 'evaluativa', 'medio', 25, 1),
  ('pro-ea-h08-repaso', 'prospectiva', 'prospectiva--estado-del-arte', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
