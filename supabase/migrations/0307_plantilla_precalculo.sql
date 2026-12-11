-- ---------------------------------------------------------------------------
-- 0307 — PLANTILLA DE MATERIAS: precalculo (2026-12-11)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pc-ge-h01-area-o-perimetro           ¿Área o perímetro?                   facil   · 10
--   pc-ge-h02-calcula-area               Calcula el área                      medio   · 25
--   pc-ge-h03-libreta-areas              La libreta de las áreas              medio   · 25
--   pc-ge-h04-cuantas-cajas              ¿Cuántas cajas caben?                medio   · 25
--   pc-ge-h05-que-formula                ¿Qué fórmula es?                     facil   · 10
--   pc-ge-h06-si-se-duplica              Si se duplica el radio               medio   · 25
--   pc-ge-h07-cuantos-litros             ¿Cuántos litros caben?               dificil · 50
--   pc-ge-h08-saber-pro                  Problema tipo Saber Pro              dificil · 50
--   pc-ge-h09-repaso-mezclado            Repaso mezclado T7, T9–T11           medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pc-ge-h01-area-o-perimetro', 'precalculo', 'precalculo--geometria', 'evaluativa', 'facil', 10, 1),
  ('pc-ge-h02-calcula-area', 'precalculo', 'precalculo--geometria', 'evaluativa', 'medio', 25, 1),
  ('pc-ge-h03-libreta-areas', 'precalculo', 'precalculo--geometria', 'evaluativa', 'medio', 25, 1),
  ('pc-ge-h04-cuantas-cajas', 'precalculo', 'precalculo--geometria', 'evaluativa', 'medio', 25, 1),
  ('pc-ge-h05-que-formula', 'precalculo', 'precalculo--geometria', 'evaluativa', 'facil', 10, 1),
  ('pc-ge-h06-si-se-duplica', 'precalculo', 'precalculo--geometria', 'evaluativa', 'medio', 25, 1),
  ('pc-ge-h07-cuantos-litros', 'precalculo', 'precalculo--geometria', 'evaluativa', 'dificil', 50, 1),
  ('pc-ge-h08-saber-pro', 'precalculo', 'precalculo--geometria', 'evaluativa', 'dificil', 50, 1),
  ('pc-ge-h09-repaso-mezclado', 'precalculo', 'precalculo--geometria', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
