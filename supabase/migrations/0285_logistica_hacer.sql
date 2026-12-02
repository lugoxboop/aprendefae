-- ---------------------------------------------------------------------------
-- 0285 — LOGÍSTICA: LAS HACER DE LOS TRES TEMAS (materia nueva, 2-dic-2026)
--
-- Materia nueva `logistica` (curso del profesor Andrés Botero): planeación
-- agregada (Render 13, Jacobs 19), pronósticos (Jacobs 18) e inventarios
-- (Render 12). Entra en el MISMO cambio que las declara en
-- src/logistica/catalogo.js (de ahí sale su entrada en src/data/subjects.js);
-- src/fp/__tests__/catalogo.test.mjs exige las dos cosas juntas. Las que
-- tienen etapas > 1 entran también en supabase/tests/etapas_test.sql.
--
-- EL NÚMERO: la siguiente a la 0284, en el rango 0250-0299 (nocturno.md).
-- Comprobado el 2-dic contra main y las ramas remotas: ninguna otra 0285.
--
--   log26-pla-h01-relojes                Tres relojes                             Fácil   · 10
--   log26-pla-h02-palancas               Las ocho palancas                        Medio   · 25
--   log26-pla-h03-estrategias            ¿Persigues o nivelas?                    Medio   · 25
--   log26-pla-h04-demanda-dia            La demanda por día                       Fácil   · 10
--   log26-pla-h05-plan-nivelar           Plan 1: nivelar                          Medio   · 25 × 2
--   log26-pla-h06-plan-subcontratar      Plan 2: subcontratar                     Medio   · 25
--   log26-pla-h07-plan-perseguir         Plan 3: contratar y despedir             Difícil · 50 × 2
--   log26-pla-h08-plan-extra             Plan 4: tiempo extra (el del taller)     Difícil · 50 × 2
--   log26-pla-h09-que-plan-gana          ¿Qué plan gana?                          Medio   · 25
--   log26-pla-h10-requerimiento          El colchón de CA&J                       Medio   · 25 × 2
--   log26-pla-h11-memorando              El memorando del practicante             Difícil · 50
--   log26-pro-h01-horizonte              ¿Táctico o estratégico?                  Fácil   · 10
--   log26-pro-h02-componentes            Las seis caras de la demanda             Medio   · 25
--   log26-pro-h03-pms3                   Atlanta: promedio de 3 semanas           Medio   · 25 × 2
--   log26-pro-h04-pms5                   Boston: promedio de 5 semanas            Medio   · 25
--   log26-pro-h05-ponderado              El promedio con pesos                    Medio   · 25
--   log26-pro-h06-suavizamiento          Dallas: suavizamiento exponencial        Medio   · 25 × 2
--   log26-pro-h07-tendencia              Suavizar con tendencia                   Difícil · 50
--   log26-pro-h08-senal                  La señal de rastreo                      Difícil · 50 × 2
--   log26-pro-h09-que-metodo             ¿Qué método gana?                        Medio   · 25
--   log26-pro-h10-regresion              Recta y estaciones                       Difícil · 50 × 2
--   log26-pro-h11-cualitativas           Cuando no hay datos                      Fácil   · 10
--   log26-pro-h12-memorando              El memorando de pronósticos              Difícil · 50
--   log26-inv-h01-tipos                  Cuatro clases de inventario              Fácil   · 10
--   log26-inv-h02-abc                    Silicon Chips: el análisis ABC           Medio   · 25 × 2
--   log26-inv-h03-conteo                 Conteo cíclico                           Medio   · 25
--   log26-inv-h04-eoq                    Sharp: el lote económico                 Medio   · 25
--   log26-inv-h05-robusto                ¿Y si te equivocas?                      Medio   · 25
--   log26-inv-h06-reorden                ¿Cuándo pedir?                           Fácil   · 10
--   log26-inv-h07-producir               Producir en vez de comprar               Medio   · 25
--   log26-inv-h08-descuentos             Wohl's: descuentos por cantidad          Difícil · 50 × 2
--   log26-inv-h09-seguridad              El inventario de seguridad               Difícil · 50
--   log26-inv-h10-z                      Nivel de servicio y Z                    Difícil · 50
--   log26-inv-h11-un-periodo             El modelo de un solo periodo             Medio   · 25
--   log26-inv-h12-q-p                    ¿Sistema Q o sistema P?                  Medio   · 25
--   log26-inv-h13-memorando              El memorando de inventarios              Difícil · 50
--
-- ADITIVA Y REPETIBLE: un insert con `on conflict do nothing`. No hace ALTER,
-- UPDATE ni DELETE, no toca ninguna tabla de estudiantes ni ninguna fila de
-- otra actividad. Los ids llevan el prefijo `log26-` y no chocan con ningún
-- id existente ni retirado. La materia no necesita fila en otra tabla: el
-- servidor solo conoce materias por subject_id en actividad_catalogo.
--
-- DE QUÉ DEPENDE: de la 0011 (crea actividad_catalogo) y la 0014 (etapas).
--
-- CÓMO DESHACERLA, ANTES de que nadie la juegue (escrito, no se corre; con
-- `like` y no con la lista de ids):
--   delete from public.actividad_catalogo where activity_id like 'log26-%';
-- Después de que alguien la juegue, NO se deshace: hay fp_history que la
-- nombra. Se retira de PUBLICADAS y la fila se queda.
-- ---------------------------------------------------------------------------

insert into public.actividad_catalogo (activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas)
values
  ('log26-pla-h01-relojes', 'logistica', 'log-planeacion', 'evaluativa', 'facil', 10, 1),
  ('log26-pla-h02-palancas', 'logistica', 'log-planeacion', 'evaluativa', 'medio', 25, 1),
  ('log26-pla-h03-estrategias', 'logistica', 'log-planeacion', 'evaluativa', 'medio', 25, 1),
  ('log26-pla-h04-demanda-dia', 'logistica', 'log-planeacion', 'evaluativa', 'facil', 10, 1),
  ('log26-pla-h05-plan-nivelar', 'logistica', 'log-planeacion', 'evaluativa', 'medio', 25, 2),
  ('log26-pla-h06-plan-subcontratar', 'logistica', 'log-planeacion', 'evaluativa', 'medio', 25, 1),
  ('log26-pla-h07-plan-perseguir', 'logistica', 'log-planeacion', 'evaluativa', 'dificil', 50, 2),
  ('log26-pla-h08-plan-extra', 'logistica', 'log-planeacion', 'evaluativa', 'dificil', 50, 2),
  ('log26-pla-h09-que-plan-gana', 'logistica', 'log-planeacion', 'evaluativa', 'medio', 25, 1),
  ('log26-pla-h10-requerimiento', 'logistica', 'log-planeacion', 'evaluativa', 'medio', 25, 2),
  ('log26-pla-h11-memorando', 'logistica', 'log-planeacion', 'evaluativa', 'dificil', 50, 1),
  ('log26-pro-h01-horizonte', 'logistica', 'log-pronosticos', 'evaluativa', 'facil', 10, 1),
  ('log26-pro-h02-componentes', 'logistica', 'log-pronosticos', 'evaluativa', 'medio', 25, 1),
  ('log26-pro-h03-pms3', 'logistica', 'log-pronosticos', 'evaluativa', 'medio', 25, 2),
  ('log26-pro-h04-pms5', 'logistica', 'log-pronosticos', 'evaluativa', 'medio', 25, 1),
  ('log26-pro-h05-ponderado', 'logistica', 'log-pronosticos', 'evaluativa', 'medio', 25, 1),
  ('log26-pro-h06-suavizamiento', 'logistica', 'log-pronosticos', 'evaluativa', 'medio', 25, 2),
  ('log26-pro-h07-tendencia', 'logistica', 'log-pronosticos', 'evaluativa', 'dificil', 50, 1),
  ('log26-pro-h08-senal', 'logistica', 'log-pronosticos', 'evaluativa', 'dificil', 50, 2),
  ('log26-pro-h09-que-metodo', 'logistica', 'log-pronosticos', 'evaluativa', 'medio', 25, 1),
  ('log26-pro-h10-regresion', 'logistica', 'log-pronosticos', 'evaluativa', 'dificil', 50, 2),
  ('log26-pro-h11-cualitativas', 'logistica', 'log-pronosticos', 'evaluativa', 'facil', 10, 1),
  ('log26-pro-h12-memorando', 'logistica', 'log-pronosticos', 'evaluativa', 'dificil', 50, 1),
  ('log26-inv-h01-tipos', 'logistica', 'log-inventarios', 'evaluativa', 'facil', 10, 1),
  ('log26-inv-h02-abc', 'logistica', 'log-inventarios', 'evaluativa', 'medio', 25, 2),
  ('log26-inv-h03-conteo', 'logistica', 'log-inventarios', 'evaluativa', 'medio', 25, 1),
  ('log26-inv-h04-eoq', 'logistica', 'log-inventarios', 'evaluativa', 'medio', 25, 1),
  ('log26-inv-h05-robusto', 'logistica', 'log-inventarios', 'evaluativa', 'medio', 25, 1),
  ('log26-inv-h06-reorden', 'logistica', 'log-inventarios', 'evaluativa', 'facil', 10, 1),
  ('log26-inv-h07-producir', 'logistica', 'log-inventarios', 'evaluativa', 'medio', 25, 1),
  ('log26-inv-h08-descuentos', 'logistica', 'log-inventarios', 'evaluativa', 'dificil', 50, 2),
  ('log26-inv-h09-seguridad', 'logistica', 'log-inventarios', 'evaluativa', 'dificil', 50, 1),
  ('log26-inv-h10-z', 'logistica', 'log-inventarios', 'evaluativa', 'dificil', 50, 1),
  ('log26-inv-h11-un-periodo', 'logistica', 'log-inventarios', 'evaluativa', 'medio', 25, 1),
  ('log26-inv-h12-q-p', 'logistica', 'log-inventarios', 'evaluativa', 'medio', 25, 1),
  ('log26-inv-h13-memorando', 'logistica', 'log-inventarios', 'evaluativa', 'dificil', 50, 1)
on conflict (activity_id) do nothing;

-- ---------------------------------------------------------------------------
-- Comprobación: 36 filas de logistica; 10 con etapas > 1.
-- ---------------------------------------------------------------------------
select activity_id, subject_id, topic_id, modalidad, dificultad, fp_base, etapas
from public.actividad_catalogo
where activity_id like 'log26-%'
order by activity_id;
