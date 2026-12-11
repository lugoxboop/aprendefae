-- ---------------------------------------------------------------------------
-- 0310 — PLANTILLA DE MATERIAS: calculo-1 (2026-12-11)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   c1-rec-h01-mide-pendiente            Mide la pendiente                    facil   · 10
--   c1-rec-h02-escribe-recta             Escribe la recta del presupuesto     medio   · 25
--   c1-rec-h03-clasifica                 ¿Paralelas, perpendiculares o ning   medio   · 25
--   c1-rec-h04-libreta                   La libreta de las rectas             medio   · 25
--   c1-rec-h05-lee-recta                 Lee la recta                         facil   · 10
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('c1-rec-h01-mide-pendiente', 'calculo-1', 'calculo-1--rectas', 'evaluativa', 'facil', 10, 1),
  ('c1-rec-h02-escribe-recta', 'calculo-1', 'calculo-1--rectas', 'evaluativa', 'medio', 25, 1),
  ('c1-rec-h03-clasifica', 'calculo-1', 'calculo-1--rectas', 'evaluativa', 'medio', 25, 1),
  ('c1-rec-h04-libreta', 'calculo-1', 'calculo-1--rectas', 'evaluativa', 'medio', 25, 1),
  ('c1-rec-h05-lee-recta', 'calculo-1', 'calculo-1--rectas', 'evaluativa', 'facil', 10, 1)
on conflict (activity_id) do nothing;
