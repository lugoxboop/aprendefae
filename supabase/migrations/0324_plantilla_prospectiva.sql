-- ---------------------------------------------------------------------------
-- 0324 — PLANTILLA DE MATERIAS: prospectiva (2026-12-13)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pro-fc-h01-factor-actor-opinion      ¿Factor, actor u opinión?            facil   · 10
--   pro-fc-h02-arma-el-arbol             Arma el árbol                        medio   · 25
--   pro-fc-h03-encuentra-error           Encuentra el error: la matriz del    medio   · 25
--   pro-fc-h04-dentro-o-fuera            ¿Dentro o fuera?                     facil   · 10
--   pro-fc-h05-lee-el-mosaico            Lee el mosaico                       medio   · 25
--   pro-fc-h06-reto-o-exito              ¿Reto o éxito?                       medio   · 25
--   pro-fc-h07-depura-el-listado         Depura el listado                    dificil · 50
--   pro-fc-h08-repaso                    Repaso mezclado T3–T5                medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pro-fc-h01-factor-actor-opinion', 'prospectiva', 'prospectiva--factores-de-cambio', 'evaluativa', 'facil', 10, 1),
  ('pro-fc-h02-arma-el-arbol', 'prospectiva', 'prospectiva--factores-de-cambio', 'evaluativa', 'medio', 25, 1),
  ('pro-fc-h03-encuentra-error', 'prospectiva', 'prospectiva--factores-de-cambio', 'evaluativa', 'medio', 25, 1),
  ('pro-fc-h04-dentro-o-fuera', 'prospectiva', 'prospectiva--factores-de-cambio', 'evaluativa', 'facil', 10, 1),
  ('pro-fc-h05-lee-el-mosaico', 'prospectiva', 'prospectiva--factores-de-cambio', 'evaluativa', 'medio', 25, 1),
  ('pro-fc-h06-reto-o-exito', 'prospectiva', 'prospectiva--factores-de-cambio', 'evaluativa', 'medio', 25, 1),
  ('pro-fc-h07-depura-el-listado', 'prospectiva', 'prospectiva--factores-de-cambio', 'evaluativa', 'dificil', 50, 1),
  ('pro-fc-h08-repaso', 'prospectiva', 'prospectiva--factores-de-cambio', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
