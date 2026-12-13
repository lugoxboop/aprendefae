-- ---------------------------------------------------------------------------
-- 0329 — PLANTILLA DE MATERIAS: prospectiva (2026-12-13)
--
-- GENERADA por scripts/temas/migracion.mjs al integrar facultades y paquetes
-- de temas/. Rango de la plantilla: 0300-0499 (nocturno.md).
--
--   pro-et-h01-objetivo-meta-accion      ¿Objetivo, meta o acción?            facil   · 10
--   pro-et-h02-arma-la-rama              Arma la rama                         medio   · 25
--   pro-et-h03-encuentra-error           Encuentra el error                   medio   · 25
--   pro-et-h04-calcula-el-puntaje        Calcula el puntaje                   medio   · 25
--   pro-et-h05-senal-util                ¿Señal útil?                         medio   · 25
--   pro-et-h06-repaso                    Repaso final T1–T10                  dificil · 50
--
-- ADITIVA Y REPETIBLE: inserts con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE ni toca tablas de estudiantes. Mientras la materia esté
-- «en preparación» solo el equipo la ve; las filas no muestran nada a nadie.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('pro-et-h01-objetivo-meta-accion', 'prospectiva', 'prospectiva--estrategias', 'evaluativa', 'facil', 10, 1),
  ('pro-et-h02-arma-la-rama', 'prospectiva', 'prospectiva--estrategias', 'evaluativa', 'medio', 25, 1),
  ('pro-et-h03-encuentra-error', 'prospectiva', 'prospectiva--estrategias', 'evaluativa', 'medio', 25, 1),
  ('pro-et-h04-calcula-el-puntaje', 'prospectiva', 'prospectiva--estrategias', 'evaluativa', 'medio', 25, 1),
  ('pro-et-h05-senal-util', 'prospectiva', 'prospectiva--estrategias', 'evaluativa', 'medio', 25, 1),
  ('pro-et-h06-repaso', 'prospectiva', 'prospectiva--estrategias', 'evaluativa', 'dificil', 50, 1)
on conflict (activity_id) do nothing;
