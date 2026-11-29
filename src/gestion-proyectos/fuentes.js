/*
 * ═══════════════════════════════════════════════════════════════════════════
 * GESTIÓN DE PROYECTOS · DE DÓNDE SALE CADA MICROVIDEO (68 de 68)
 *
 * Una cita por microvideo, en el formato común de src/fuentes/ (la obra por su
 * clave y el localizador). Se ve como una línea discreta bajo el video.
 *
 * MEDIDO, NO COPIADO (29-nov-2026). Las páginas salen del guion de cada video
 * (orquestador/conocimiento/jane/microvideos/gestion-proyectos/guiones-bloque0.md)
 * y se comprobaron contra el texto de la Guía con la sonda
 * orquestador/conocimiento/jane/fuentes/sonda-pmbok.py: el encabezado de cada
 * sección citada cae dentro de las páginas citadas, en los 68. La sonda corrigió
 * dos: GP-08 decía p. 554 y «no son fases» y el Gráfico 1-5 están en la 555;
 * GP-07 cita 1.2.2 («concluir proyectos fallidos», p. 10) y no lo tenía en las
 * páginas. GP-09 suma la Tabla 1-1 del Estándar (los 49 procesos, p. 555).
 *
 * Páginas = numeración impresa de la Guía, que es continua: la Parte 2 (El
 * Estándar) y el Glosario siguen la misma cuenta.
 * ═══════════════════════════════════════════════════════════════════════════
 */
export const FUENTES = {
  /* GP-01 */ "gp26-fun-a1-proyecto-operacion": {"obra": "pmbok6", "paginas": "4–5 y 16"},
  /* GP-02 */ "gp26-fun-a02-puente-cien-anos": {"obra": "pmbok6", "paginas": "5"},
  /* GP-03 */ "gp26-fun-a03-mostrador-celular": {"obra": "pmbok6", "paginas": "6–7"},
  /* GP-04 */ "gp26-fun-a04-grieta-que-manda": {"obra": "pmbok6", "paginas": "7–9", "tablas": ["Tabla 1-1"]},
  /* GP-05 */ "gp26-fun-a05-fiesta-desbordada": {"obra": "pmbok6", "paginas": "10–11", "secciones": ["1.2.2"]},
  /* GP-06 */ "gp26-fun-a06-tres-sedes": {"obra": "pmbok6", "paginas": "11–12", "secciones": ["1.2.3.1"]},
  /* GP-07 */ "gp26-fun-a07-cancelar-a-tiempo": {"obra": "pmbok6", "paginas": "10 y 19–21", "secciones": ["1.2.2", "1.2.4.1–1.2.4.3"]},
  /* GP-08 */ "gp26-fun-a08-cinco-grupos": {"obra": "pmbok6", "paginas": "18, 22–23 y 554–555", "secciones": ["1.2.4.4–1.2.4.5"], "tablas": ["Gráfico 1-5"]},
  /* GP-09 */ "gp26-fun-a09-diez-areas": {"obra": "pmbok6", "paginas": "23–25 y 555", "secciones": ["1.2.4.6"], "tablas": ["Tabla 1-4"], "ademas": ["Parte 2 (El Estándar), Tabla 1-1, pág. 555"]},
  /* GP-10 */ "gp26-fun-a10-datos-informes": {"obra": "pmbok6", "paginas": "26–27", "secciones": ["1.2.4.7"], "tablas": ["Gráfico 1-7"]},
  /* GP-11 */ "gp26-fun-a11-adaptar": {"obra": "pmbok6", "paginas": "1–2 y 28", "secciones": ["1.2.5"]},
  /* GP-12 */ "gp26-fun-a12-caso-de-negocio": {"obra": "pmbok6", "paginas": "29–33", "secciones": ["1.2.6", "1.2.6.1", "1.2.6.2"], "tablas": ["Tabla 1-5"]},
  /* GP-13 */ "gp26-fun-a13-acta": {"obra": "pmbok6", "paginas": "34 y 81", "secciones": ["1.2.6.3", "4.1.3.1"]},
  /* GP-14 */ "gp26-fun-a14-exito": {"obra": "pmbok6", "paginas": "34–35", "secciones": ["1.2.6.4"]},
  /* GP-15 */ "gp26-fun-a15-eef-opa": {"obra": "pmbok6", "paginas": "37–41", "secciones": ["2.2", "2.2.1", "2.2.2", "2.3"]},
  /* GP-16 */ "gp26-fun-a16-estructuras": {"obra": "pmbok6", "paginas": "45–48", "secciones": ["2.4.4.1", "2.4.4.3"], "tablas": ["Tabla 2-1"]},
  /* GP-17 */ "gp26-fun-a17-esfera": {"obra": "pmbok6", "paginas": "51–56 y 61", "secciones": ["3.1", "3.2", "3.3", "3.4.4.2"], "tablas": ["Gráfico 3-1"]},
  /* GP-18 */ "gp26-fun-a18-triangulo": {"obra": "pmbok6", "paginas": "56–60", "secciones": ["3.4.1–3.4.4"], "tablas": ["Gráfico 3-2"]},
  /* GP-19 */ "gp26-fun-a19-liderar": {"obra": "pmbok6", "paginas": "64 y 66–67", "secciones": ["3.4.5", "3.5"], "tablas": ["Tabla 3-1"]},
  /* GP-20 */ "gp26-ini-a20-supuestos": {"obra": "pmbok6", "paginas": "75–81", "secciones": ["4.1", "4.1.1–4.1.3.2"], "ademas": ["Glosario, «Supuesto», pág. 725"]},
  /* GP-21 */ "gp26-ini-a21-interesados": {"obra": "pmbok6", "paginas": "507–514", "secciones": ["13.1", "13.1.2.4", "13.1.3.1"], "ademas": ["Glosario, «Interesado», pág. 715"]},
  /* GP-22 */ "gp26-pla-a22-plan": {"obra": "pmbok6", "paginas": "82–89", "secciones": ["4.2", "4.2.3.1"], "ademas": ["Glosario, «Plan para la Dirección del Proyecto», pág. 719"]},
  /* GP-23 */ "gp26-pla-a23-alcance": {"obra": "pmbok6", "paginas": "134–137", "secciones": ["5.1", "5.1.3.1", "5.1.3.2"]},
  /* GP-24 */ "gp26-pla-a24-requisitos": {"obra": "pmbok6", "paginas": "138–149", "secciones": ["5.2", "5.2.2.2", "5.2.2.3", "5.2.3.1", "5.2.3.2"], "ademas": ["Glosario, «Requisito», pág. 723"]},
  /* GP-25 */ "gp26-pla-a25-enunciado": {"obra": "pmbok6", "paginas": "150–155", "secciones": ["5.3", "5.3.3.1"], "tablas": ["Tabla 5-1"]},
  /* GP-26 */ "gp26-pla-a26-edt": {"obra": "pmbok6", "paginas": "156–162", "secciones": ["5.4", "5.4.2.2", "5.4.3.1"]},
  /* GP-27 */ "gp26-pla-a27-cronograma": {"obra": "pmbok6", "paginas": "179–182", "secciones": ["6.1", "6.1.3.1"]},
  /* GP-28 */ "gp26-pla-a28-actividades": {"obra": "pmbok6", "paginas": "183–186", "secciones": ["6.2", "6.2.3.1", "6.2.3.2", "6.2.3.3"]},
  /* GP-29 */ "gp26-pla-a29-red": {"obra": "pmbok6", "paginas": "187–194", "secciones": ["6.3", "6.3.2.1", "6.3.2.2", "6.3.3.1"]},
  /* GP-30 */ "gp26-pla-a30-duracion": {"obra": "pmbok6", "paginas": "195–204", "secciones": ["6.4", "6.4.2.2–6.4.2.5", "6.4.3.1", "6.4.3.2"]},
  /* GP-31 */ "gp26-pla-a31-ruta-critica": {"obra": "pmbok6", "paginas": "205–221", "secciones": ["6.5", "6.5.2.2", "6.5.3.1", "6.5.3.2"]},
  /* GP-32 */ "gp26-pla-a32-costos": {"obra": "pmbok6", "paginas": "235–239", "secciones": ["7.1", "7.1.3.1"]},
  /* GP-33 */ "gp26-pla-a33-costos-est": {"obra": "pmbok6", "paginas": "240–247", "secciones": ["7.2", "7.2.2.6", "7.2.3.1", "7.2.3.2"]},
  /* GP-34 */ "gp26-pla-a34-presupuesto": {"obra": "pmbok6", "paginas": "248–256", "secciones": ["7.3", "7.3.2.2", "7.3.2.3", "7.3.3.1", "7.3.3.2"]},
  /* GP-35 */ "gp26-pla-a35-calidad": {"obra": "pmbok6", "paginas": "277–287", "secciones": ["8.1", "8.1.3.1", "8.1.3.2"]},
  /* GP-36 */ "gp26-pla-a36-recursos": {"obra": "pmbok6", "paginas": "312–320", "secciones": ["9.1", "9.1.3.1", "9.1.3.2"]},
  /* GP-37 */ "gp26-pla-a37-recursos-est": {"obra": "pmbok6", "paginas": "320–327", "secciones": ["9.2", "9.2.2.2–9.2.2.5", "9.2.3.1–9.2.3.3"]},
  /* GP-38 */ "gp26-pla-a38-comunicaciones": {"obra": "pmbok6", "paginas": "366–378", "secciones": ["10.1", "10.1.2.2", "10.1.2.5", "10.1.3.1"]},
  /* GP-39 */ "gp26-pla-a39-plan-riesgos": {"obra": "pmbok6", "paginas": "397–408", "secciones": ["11.1", "11.1.3.1"]},
  /* GP-40 */ "gp26-pla-a40-identificar-riesgos": {"obra": "pmbok6", "paginas": "409–418", "secciones": ["11.2", "11.2.2", "11.2.3.1", "11.2.3.2"]},
  /* GP-41 */ "gp26-pla-a41-cualitativo": {"obra": "pmbok6", "paginas": "419–427", "secciones": ["11.3", "11.3.2.3", "11.3.2.6", "11.3.3.1"]},
  /* GP-42 */ "gp26-pla-a42-cuantitativo": {"obra": "pmbok6", "paginas": "428–436", "secciones": ["11.4", "11.4.2.5", "11.4.3.1"]},
  /* GP-43 */ "gp26-pla-a43-respuestas": {"obra": "pmbok6", "paginas": "437–448", "secciones": ["11.5", "11.5.2.4–11.5.2.6"]},
  /* GP-44 */ "gp26-pla-a44-adquisiciones": {"obra": "pmbok6", "paginas": "466–481", "secciones": ["12.1", "12.1.2.3", "12.1.2.4", "12.1.3.4–12.1.3.6"]},
  /* GP-45 */ "gp26-pla-a45-involucramiento": {"obra": "pmbok6", "paginas": "516–522", "secciones": ["13.2", "13.2.2.5", "13.2.3.1"]},
  /* GP-46 */ "gp26-eje-a46-dirigir": {"obra": "pmbok6", "paginas": "90–97", "secciones": ["4.3", "4.3.3.1–4.3.3.4"]},
  /* GP-47 */ "gp26-eje-a47-conocimiento": {"obra": "pmbok6", "paginas": "98–104", "secciones": ["4.4", "4.4.2.2", "4.4.3.1"]},
  /* GP-48 */ "gp26-eje-a48-gestionar-calidad": {"obra": "pmbok6", "paginas": "288–297", "secciones": ["8.2", "8.2.2.5", "8.2.3.1"]},
  /* GP-49 */ "gp26-eje-a49-adquirir-recursos": {"obra": "pmbok6", "paginas": "328–335", "secciones": ["9.3", "9.3.2.1", "9.3.2.3", "9.3.3.1–9.3.3.4"]},
  /* GP-50 */ "gp26-eje-a50-desarrollar-equipo": {"obra": "pmbok6", "paginas": "336–344", "secciones": ["9.4", "9.4.2.1", "9.4.2.4–9.4.2.6", "9.4.3.1"]},
  /* GP-51 */ "gp26-eje-a51-dirigir-equipo": {"obra": "pmbok6", "paginas": "345–351", "secciones": ["9.5", "9.5.2.1"]},
  /* GP-52 */ "gp26-eje-a52-gestionar-comunicaciones": {"obra": "pmbok6", "paginas": "379–387", "secciones": ["10.2", "10.2.2.3", "10.2.2.5", "10.2.3.1"]},
  /* GP-53 */ "gp26-eje-a53-implementar-riesgos": {"obra": "pmbok6", "paginas": "449–452", "secciones": ["11.6", "11.6.2.2", "11.6.3"]},
  /* GP-54 */ "gp26-eje-a54-efectuar-adquisiciones": {"obra": "pmbok6", "paginas": "482–491", "secciones": ["12.2", "12.2.2.2–12.2.2.5", "12.2.3.1–12.2.3.2"]},
  /* GP-55 */ "gp26-eje-a55-gestionar-involucramiento": {"obra": "pmbok6", "paginas": "523–529", "secciones": ["13.3", "13.3.2.2–13.3.2.5", "13.3.3.1"]},
  /* GP-56 */ "gp26-moc-a56-monitorear-trabajo": {"obra": "pmbok6", "paginas": "26 y 105–112", "secciones": ["4.5", "4.5.2.2", "4.5.3.1–4.5.3.2"]},
  /* GP-57 */ "gp26-moc-a57-control-cambios": {"obra": "pmbok6", "paginas": "113–120", "secciones": ["4.6", "4.6.2.4–4.6.2.5", "4.6.3.1", "4.6.3.3"]},
  /* GP-58 */ "gp26-moc-a58-validar-alcance": {"obra": "pmbok6", "paginas": "163–167", "secciones": ["5.5", "5.5.2.1–5.5.2.2", "5.5.3.1–5.5.3.3"]},
  /* GP-59 */ "gp26-moc-a59-controlar-alcance": {"obra": "pmbok6", "paginas": "167–172", "secciones": ["5.6", "5.6.2.1", "5.6.3.1–5.6.3.2"]},
  /* GP-60 */ "gp26-moc-a60-controlar-cronograma": {"obra": "pmbok6", "paginas": "222–230", "secciones": ["6.6", "6.6.2.1–6.6.2.6", "6.6.3.2–6.6.3.3"]},
  /* GP-61 */ "gp26-moc-a61-controlar-costos": {"obra": "pmbok6", "paginas": "257–264", "secciones": ["7.4", "7.4.2.2"]},
  /* GP-62 */ "gp26-moc-a62-controlar-calidad": {"obra": "pmbok6", "paginas": "298–306", "secciones": ["8.3", "8.3.2.1–8.3.2.5", "8.3.3.1–8.3.3.2"]},
  /* GP-63 */ "gp26-moc-a63-controlar-recursos": {"obra": "pmbok6", "paginas": "352–358", "secciones": ["9.6", "9.6.2.1–9.6.2.3", "9.6.3.1–9.6.3.2"]},
  /* GP-64 */ "gp26-moc-a64-monitorear-comunicaciones": {"obra": "pmbok6", "paginas": "388–394", "secciones": ["10.3", "10.3.2.2–10.3.2.5", "10.3.3.1–10.3.3.2"]},
  /* GP-65 */ "gp26-moc-a65-monitorear-riesgos": {"obra": "pmbok6", "paginas": "453–458", "secciones": ["11.7", "11.7.2.1–11.7.2.3", "11.7.3.2"]},
  /* GP-66 */ "gp26-moc-a66-controlar-adquisiciones": {"obra": "pmbok6", "paginas": "492–502", "secciones": ["12.3", "12.3.2.2–12.3.2.4", "12.3.3.1"]},
  /* GP-67 */ "gp26-moc-a67-monitorear-involucramiento": {"obra": "pmbok6", "paginas": "530–536", "secciones": ["13.4", "13.4.2.1–13.4.2.6", "13.4.3.1–13.4.3.2"]},
  /* GP-68 */ "gp26-cie-a68-cerrar-proyecto": {"obra": "pmbok6", "paginas": "121–128", "secciones": ["4.7", "4.7.2.3", "4.7.3.1–4.7.3.3"]},
};
