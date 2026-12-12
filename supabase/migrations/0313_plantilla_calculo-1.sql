-- ---------------------------------------------------------------------------
-- 0313 — PLANTILLA DE MATERIAS: calculo-1 (2026-12-12)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   c1-exp-h01-crece-decrece             ¿Crece o decrece?                    facil   · 10
--   c1-exp-h02-deshaz-maquina            Deshaz la máquina                    medio   · 25
--   c1-exp-h03-traduce                   Traduce                              facil   · 10
--   c1-exp-h04-encuentra-error           Encuentra el error                   medio   · 25
--   c1-exp-h05-cuando-duplica            ¿Cuándo se duplica?                  medio   · 25
--   c1-exp-h06-sirve-solucion            ¿Sirve esta solución?                medio   · 25
--   c1-exp-h07-mezclado                  El tablero del día                   dificil · 50
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('c1-exp-h01-crece-decrece', 'calculo-1', 'calculo-1--exponenciales-logaritmos', 'evaluativa', 'facil', 10, 1),
  ('c1-exp-h02-deshaz-maquina', 'calculo-1', 'calculo-1--exponenciales-logaritmos', 'evaluativa', 'medio', 25, 1),
  ('c1-exp-h03-traduce', 'calculo-1', 'calculo-1--exponenciales-logaritmos', 'evaluativa', 'facil', 10, 1),
  ('c1-exp-h04-encuentra-error', 'calculo-1', 'calculo-1--exponenciales-logaritmos', 'evaluativa', 'medio', 25, 1),
  ('c1-exp-h05-cuando-duplica', 'calculo-1', 'calculo-1--exponenciales-logaritmos', 'evaluativa', 'medio', 25, 1),
  ('c1-exp-h06-sirve-solucion', 'calculo-1', 'calculo-1--exponenciales-logaritmos', 'evaluativa', 'medio', 25, 1),
  ('c1-exp-h07-mezclado', 'calculo-1', 'calculo-1--exponenciales-logaritmos', 'evaluativa', 'dificil', 50, 1)
on conflict (activity_id) do nothing;
