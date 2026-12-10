-- ---------------------------------------------------------------------------
-- 0304 — PLANTILLA DE MATERIAS: precalculo (2026-12-10)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pc-ec-h01-balanza-dias               La balanza de los días               facil   · 10
--   pc-ec-h02-libreta-lineal             La libreta del pasante               medio   · 25
--   pc-ec-h03-una-ninguna-infinitas      ¿Una, ninguna o infinitas?           facil   · 10
--   pc-ec-h04-que-tasa                   ¿Qué tasa hace falta?                medio   · 25
--   pc-ec-h05-soluciones-perdidas        Las soluciones perdidas              medio   · 25
--   pc-ec-h06-esquina-que-falta          La esquina que falta                 medio   · 25
--   pc-ec-h07-cuantas-soluciones         ¿Cuántas soluciones?                 facil   · 10
--   pc-ec-h08-elige-metodo               Elige el método                      dificil · 50
--   pc-ec-h09-sirve-solucion             ¿Sirve esa solución?                 medio   · 25
--   pc-ec-h10-plantea-resuelve           Plantea y resuelve                   dificil · 50
--   pc-ec-h11-repaso-salon               Repaso del salón                     medio   · 25
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pc-ec-h01-balanza-dias', 'precalculo', 'precalculo--ecuaciones', 'evaluativa', 'facil', 10, 1),
  ('pc-ec-h02-libreta-lineal', 'precalculo', 'precalculo--ecuaciones', 'evaluativa', 'medio', 25, 1),
  ('pc-ec-h03-una-ninguna-infinitas', 'precalculo', 'precalculo--ecuaciones', 'evaluativa', 'facil', 10, 1),
  ('pc-ec-h04-que-tasa', 'precalculo', 'precalculo--ecuaciones', 'evaluativa', 'medio', 25, 1),
  ('pc-ec-h05-soluciones-perdidas', 'precalculo', 'precalculo--ecuaciones', 'evaluativa', 'medio', 25, 1),
  ('pc-ec-h06-esquina-que-falta', 'precalculo', 'precalculo--ecuaciones', 'evaluativa', 'medio', 25, 1),
  ('pc-ec-h07-cuantas-soluciones', 'precalculo', 'precalculo--ecuaciones', 'evaluativa', 'facil', 10, 1),
  ('pc-ec-h08-elige-metodo', 'precalculo', 'precalculo--ecuaciones', 'evaluativa', 'dificil', 50, 1),
  ('pc-ec-h09-sirve-solucion', 'precalculo', 'precalculo--ecuaciones', 'evaluativa', 'medio', 25, 1),
  ('pc-ec-h10-plantea-resuelve', 'precalculo', 'precalculo--ecuaciones', 'evaluativa', 'dificil', 50, 1),
  ('pc-ec-h11-repaso-salon', 'precalculo', 'precalculo--ecuaciones', 'evaluativa', 'medio', 25, 1)
on conflict (activity_id) do nothing;
