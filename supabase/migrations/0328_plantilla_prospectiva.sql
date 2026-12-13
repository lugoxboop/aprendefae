-- ---------------------------------------------------------------------------
-- 0328 — PLANTILLA DE MATERIAS: prospectiva (2026-12-13)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pro-es-h01-cumple-las-cinco          ¿Cumple las cinco?                   medio   · 25
--   pro-es-h02-que-tipo-es               ¿Qué tipo es?                        facil   · 10
--   pro-es-h03-cuantos-futuros           ¿Cuántos futuros?                    medio   · 25
--   pro-es-h04-encuentra-error           Encuentra el error                   medio   · 25
--   pro-es-h05-elige-tus-ejes            Elige tus ejes                       dificil · 50
--   pro-es-h06-cual-apuestas             ¿Cuál apuestas?                      medio   · 25
--   pro-es-h07-repaso                    Repaso mezclado T6–T9                medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pro-es-h01-cumple-las-cinco', 'prospectiva', 'prospectiva--escenarios', 'evaluativa', 'medio', 25, 1),
  ('pro-es-h02-que-tipo-es', 'prospectiva', 'prospectiva--escenarios', 'evaluativa', 'facil', 10, 1),
  ('pro-es-h03-cuantos-futuros', 'prospectiva', 'prospectiva--escenarios', 'evaluativa', 'medio', 25, 1),
  ('pro-es-h04-encuentra-error', 'prospectiva', 'prospectiva--escenarios', 'evaluativa', 'medio', 25, 1),
  ('pro-es-h05-elige-tus-ejes', 'prospectiva', 'prospectiva--escenarios', 'evaluativa', 'dificil', 50, 1),
  ('pro-es-h06-cual-apuestas', 'prospectiva', 'prospectiva--escenarios', 'evaluativa', 'medio', 25, 1),
  ('pro-es-h07-repaso', 'prospectiva', 'prospectiva--escenarios', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
