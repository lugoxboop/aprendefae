-- ---------------------------------------------------------------------------
-- 0315 — PLANTILLA DE MATERIAS: calculo-1 (2026-12-12)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   c1-lim-h01-lee-limite                Lee el límite                        facil   · 10
--   c1-lim-h02-encuentra-error           Encuentra el error                   medio   · 25
--   c1-lim-h03-destapa                   Destapa el 0/0                       medio   · 25
--   c1-lim-h04-asintotas                 Asíntotas del costo promedio         medio   · 25
--   c1-lim-h05-que-tecnica               ¿Qué técnica?                        medio   · 25
--   c1-lim-h06-cierre                    El cierre de la noche                dificil · 50
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('c1-lim-h01-lee-limite', 'calculo-1', 'calculo-1--limites', 'evaluativa', 'facil', 10, 1),
  ('c1-lim-h02-encuentra-error', 'calculo-1', 'calculo-1--limites', 'evaluativa', 'medio', 25, 1),
  ('c1-lim-h03-destapa', 'calculo-1', 'calculo-1--limites', 'evaluativa', 'medio', 25, 1),
  ('c1-lim-h04-asintotas', 'calculo-1', 'calculo-1--limites', 'evaluativa', 'medio', 25, 1),
  ('c1-lim-h05-que-tecnica', 'calculo-1', 'calculo-1--limites', 'evaluativa', 'medio', 25, 1),
  ('c1-lim-h06-cierre', 'calculo-1', 'calculo-1--limites', 'evaluativa', 'dificil', 50, 1)
on conflict (activity_id) do nothing;
