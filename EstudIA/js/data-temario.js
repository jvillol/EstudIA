window.ESTUDIA = window.ESTUDIA || {};
window.ESTUDIA.RESUMENES = window.ESTUDIA.RESUMENES || {};

window.ESTUDIA.BLOQUES = [
  { id: "general", nombre: "Temario General", corto: "General", color: "#6366f1", total: 16 },
  { id: "b1", nombre: "Bloque I. Organización administrativa", corto: "Bloque I", color: "#0ea5e9", total: 9 },
  { id: "b2", nombre: "Bloque II. Hacienda Pública y Gestión Presupuestaria", corto: "Bloque II", color: "#f59e0b", total: 7 },
  { id: "b3", nombre: "Bloque III. Derecho del trabajo y seguridad social", corto: "Bloque III", color: "#10b981", total: 16 },
  { id: "b4", nombre: "Bloque IV. Acción de fomento del empleo y política de formación", corto: "Bloque IV", color: "#b81d2c", total: 32 }
];

window.ESTUDIA.TEMARIO = [
  // ================= TEMARIO GENERAL (16 temas) =================
  {
    id: "G1", bloque: "general", numero: 1, codigo: "G1",
    tituloCorto: "La Constitución española de 1978 y derechos fundamentales",
    epigrafeOficial: "La Constitución española de 1978: características, estructura, principios y valores fundamentales. De los derechos y deberes fundamentales. Los derechos fundamentales y su especial protección.",
    leyes: ["Constitución Española de 1978 (Título Preliminar y Título I)", "LO 2/1979 del Tribunal Constitucional (recurso de amparo)", "LO 3/1981 del Defensor del Pueblo"]
  },
  {
    id: "G2", bloque: "general", numero: 2, codigo: "G2",
    tituloCorto: "El Estatuto de Autonomía de la Comunidad de Madrid",
    epigrafeOficial: "El Estatuto de Autonomía de la Comunidad de Madrid: estructura y contenido. Las competencias de la Comunidad de Madrid: potestad legislativa, potestad reglamentaria y función ejecutiva.",
    leyes: ["LO 3/1983, de 25 de febrero, de Estatuto de Autonomía de la Comunidad de Madrid"]
  },
  {
    id: "G3", bloque: "general", numero: 3, codigo: "G3",
    tituloCorto: "Administración de la Comunidad de Madrid y Administración Institucional",
    epigrafeOficial: "La Administración de la Comunidad de Madrid: organización y estructura básica de las Consejerías. La Administración Institucional de la Comunidad de Madrid.",
    leyes: ["Ley 1/1983, de 13 de diciembre, de Gobierno y Administración de la CM", "Ley 1/1984, de 19 de enero, reguladora de la Administración Institucional de la CM"]
  },
  {
    id: "G4", bloque: "general", numero: 4, codigo: "G4",
    tituloCorto: "Ley de Gobierno y Administración de la Comunidad de Madrid",
    epigrafeOficial: "La Ley de Gobierno y Administración de la Comunidad de Madrid: organización y atribuciones de las Consejerías. Régimen jurídico de los actos de la Administración de la Comunidad de Madrid. Administración institucional.",
    leyes: ["Ley 1/1983, de 13 de diciembre, de Gobierno y Administración de la CM", "Ley 1/1984, de 19 de enero, de Administración Institucional de la CM"]
  },
  {
    id: "G5", bloque: "general", numero: 5, codigo: "G5",
    tituloCorto: "Ley 39/2015: objeto, interesados, derechos y procedimiento común",
    epigrafeOficial: "La Ley 39/2015, de 1 de octubre, del Procedimiento Administrativo Común de las Administraciones Públicas: objeto y ámbito de aplicación. Los interesados. Derechos de los ciudadanos en sus relaciones con las Administraciones Públicas. El procedimiento administrativo común: concepto, principios generales y fases del procedimiento.",
    leyes: ["Ley 39/2015, de 1 de octubre, del Procedimiento Administrativo Común de las Administraciones Públicas (LPACAP)"]
  },
  {
    id: "G6", bloque: "general", numero: 6, codigo: "G6",
    tituloCorto: "Acto administrativo, invalidez, revisión y recurso contencioso",
    epigrafeOficial: "La legalidad administrativa. El acto administrativo: concepto, clases y requisitos. Eficacia y validez de los actos. Nulidad y anulabilidad. La revisión de los actos en vía administrativa: la revisión de oficio y los recursos administrativos. El recurso contencioso-administrativo.",
    leyes: ["Ley 39/2015 (Títulos III y V)", "Ley 29/1998, de 13 de julio, reguladora de la Jurisdicción Contencioso-administrativa (LJCA)"]
  },
  {
    id: "G7", bloque: "general", numero: 7, codigo: "G7",
    tituloCorto: "Ley 40/2015: principios y funcionamiento electrónico del Sector Público",
    epigrafeOficial: "La Ley 40/2015, de 1 de octubre, de Régimen Jurídico del Sector Público: disposiciones generales, principios de actuación y funcionamiento del Sector Público. Funcionamiento electrónico del Sector Público.",
    leyes: ["Ley 40/2015, de 1 de octubre, de Régimen Jurídico del Sector Público (LRJSP)"]
  },
  {
    id: "G8", bloque: "general", numero: 8, codigo: "G8",
    tituloCorto: "Transparencia, acceso a la información pública y buen gobierno",
    epigrafeOficial: "La Ley de Transparencia, acceso a la información pública y buen gobierno: objeto y ámbito de aplicación. Publicidad activa. Derecho de acceso a la información pública. El Consejo de Transparencia y Buen Gobierno. Especial referencia a la Comunidad de Madrid: información de la organización y actividad de los sujetos obligados en la Comunidad.",
    leyes: ["Ley 19/2013, de 9 de diciembre, de Transparencia, acceso a la información pública y buen gobierno", "Ley 10/2019, de 10 de abril, de Transparencia y de Participación de la Comunidad de Madrid"]
  },
  {
    id: "G9", bloque: "general", numero: 9, codigo: "G9",
    tituloCorto: "Información administrativa y atención al ciudadano en la CM",
    epigrafeOficial: "Información Administrativa y atención al ciudadano en la Comunidad de Madrid en los canales presencial, electrónico y telefónico.",
    leyes: ["Decreto 21/2002, de 24 de enero, por el que se regula la atención al ciudadano en la Comunidad de Madrid"]
  },
  {
    id: "G10", bloque: "general", numero: 10, codigo: "G10",
    tituloCorto: "Administración electrónica: identificación, autenticación y CM",
    epigrafeOficial: "La Administración electrónica: La identificación y autenticación de las personas físicas y jurídicas para las diferentes actuaciones en la gestión electrónica. Especial referencia a la administración electrónica en la Comunidad de Madrid.",
    leyes: ["Ley 39/2015 (arts. 9-12)", "Ley 40/2015 (arts. 38-46)", "RD 203/2021 (Reglamento actuación y funcionamiento electrónico)", "Decreto 127/2022, de 7 de diciembre, gestión electrónica CM / Portal CM"]
  },
  {
    id: "G11", bloque: "general", numero: 11, codigo: "G11",
    tituloCorto: "Protección de datos de carácter personal y AEPD",
    epigrafeOficial: "La protección de datos de carácter personal: Principios y Derechos. Responsable y encargado del tratamiento. La Agencia Española de Protección de Datos.",
    leyes: ["Reglamento (UE) 2016/679 (RGPD)", "Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD)"]
  },
  {
    id: "G12", bloque: "general", numero: 12, codigo: "G12",
    tituloCorto: "Contratos del Sector Público (LCSP)",
    epigrafeOficial: "Los contratos del Sector Público: Disposiciones generales. El expediente de contratación y su tramitación. Procedimientos y formas de adjudicación. Perfección y formalización. Ejecución y modificación de los contratos. Pago del precio. Extinción de los contratos: Efectos, cumplimiento y resolución extinción.",
    leyes: ["Ley 9/2017, de 8 de noviembre, de Contratos del Sector Público (LCSP)"]
  },
  {
    id: "G13", bloque: "general", numero: 13, codigo: "G13",
    tituloCorto: "TREBEP, Función Pública de la CM y teletrabajo",
    epigrafeOficial: "El Texto Refundido de la Ley del Estatuto Básico del Empleado Público: Clases de personal al servicio de las Administraciones Públicas. Situaciones administrativas. El sistema de retribuciones. La Ley de Función Pública de la Comunidad de Madrid. Decreto por el que se regula la modalidad de prestación de servicios en régimen de teletrabajo en la Administración de la Comunidad de Madrid.",
    leyes: ["RDL 5/2015, de 30 de octubre (TREBEP)", "Ley 1/1986, de 10 de abril, de la Función Pública de la CM", "Decreto 79/2020, de 16 de septiembre, de teletrabajo en la Administración de la CM"]
  },
  {
    id: "G14", bloque: "general", numero: 14, codigo: "G14",
    tituloCorto: "Derechos, deberes, régimen disciplinario e incompatibilidades",
    epigrafeOficial: "Derechos y deberes de los empleados públicos. Código de conducta. Evaluación del desempeño y carrera profesional en la Comunidad de Madrid. Régimen disciplinario. La pérdida de la condición de funcionario. Régimen de incompatibilidades del personal al servicio de las Administraciones Públicas.",
    leyes: ["RDL 5/2015 (TREBEP)", "Ley 1/1986, de la Función Pública de la CM", "Ley 53/1984, de 26 de diciembre, de Incompatibilidades del personal al servicio de las AAPP"]
  },
  {
    id: "G15", bloque: "general", numero: 15, codigo: "G15",
    tituloCorto: "Ley de Hacienda de la CM y ciclo presupuestario",
    epigrafeOficial: "La Ley de Hacienda de la Comunidad de Madrid: estructura y disposiciones generales. El ciclo presupuestario.",
    leyes: ["Ley 9/1990, de 8 de noviembre, reguladora de la Hacienda de la Comunidad de Madrid"]
  },
  {
    id: "G16", bloque: "general", numero: 16, codigo: "G16",
    tituloCorto: "Igualdad, violencia de género y no discriminación LGTBI (CM)",
    epigrafeOficial: "El principio de igualdad entre mujeres y hombres. La tutela contra la discriminación. El marco normativo de igualdad de género. La protección integral contra la violencia de género y no discriminación de las personas LGTBI. Especial referencia a la Comunidad de Madrid.",
    leyes: ["LO 3/2007 (Igualdad efectiva)", "LO 1/2004 (Violencia de Género)", "Ley 5/2005, de 20 de diciembre, Integral contra la Violencia de Género de la CM (modif. por Ley 3/2018)", "Ley 4/2023 (LGTBI estatal)", "Ley 3/2016 y Ley 2/2016 de la CM (modif. por Ley 18/2023 y Ley 17/2023)"]
  },

  // ================= BLOQUE I. ORGANIZACIÓN ADMINISTRATIVA (E1-E9) =================
  {
    id: "E1", bloque: "b1", numero: 1, codigo: "E1",
    tituloCorto: "Órganos administrativos, colegiados, competencia y Conferencias Sectoriales",
    epigrafeOficial: "Órganos de las Administraciones Públicas. Los órganos colegiados. La competencia. Relaciones interadministrativas. Conferencias Sectoriales.",
    leyes: ["Ley 40/2015, de 1 de octubre (LRJSP: arts. 5-24 y Título III arts. 140-154)"]
  },
  {
    id: "E2", bloque: "b1", numero: 2, codigo: "E2",
    tituloCorto: "Acto administrativo: elementos, motivación, notificación, silencio y plazos",
    epigrafeOficial: "El acto administrativo: Concepto y clases. Los elementos del acto administrativo. Motivación, notificación y publicación de los actos. La obligación de resolver. El acto presunto. Términos y plazos. Eficacia del acto administrativo.",
    leyes: ["Ley 39/2015, de 1 de octubre (LPACAP: arts. 21-25, 29-33 y 34-46)"]
  },
  {
    id: "E3", bloque: "b1", numero: 3, codigo: "E3",
    tituloCorto: "Procedimiento administrativo común: fases y ejecución",
    epigrafeOficial: "El procedimiento administrativo común. Derechos del interesado. Fases del procedimiento: Iniciación, ordenación, instrucción. Finalización y ejecución.",
    leyes: ["Ley 39/2015, de 1 de octubre (LPACAP: arts. 53-105)"]
  },
  {
    id: "E4", bloque: "b1", numero: 4, codigo: "E4",
    tituloCorto: "Revisión de actos, recursos administrativos y jurisdicción contenciosa",
    epigrafeOficial: "Revisión de los actos administrativos. Los recursos administrativos: Concepto y principios generales. Clases de recursos. Orden jurisdiccional contencioso-administrativo. Las partes. Objeto del recurso contencioso-administrativo.",
    leyes: ["Ley 39/2015 (Título V: arts. 106-126)", "Ley 29/1998 (LJCA: arts. 1-30 y 46)"]
  },
  {
    id: "E5", bloque: "b1", numero: 5, codigo: "E5",
    tituloCorto: "Potestad sancionadora y responsabilidad patrimonial (especial ref. CM)",
    epigrafeOficial: "La potestad sancionadora y la responsabilidad patrimonial de las Administraciones Públicas. Especial referencia a la Comunidad de Madrid.",
    leyes: ["Ley 40/2015 (arts. 25-37)", "Ley 39/2015 (especialidades sancionador y responsabilidad patrimonial)", "Decreto 245/2000 (Reglamento potestad sancionadora CM)"]
  },
  {
    id: "E6", bloque: "b1", numero: 6, codigo: "E6",
    tituloCorto: "Ley 38/2003 General de Subvenciones y Ley 2/1995 de la CM",
    epigrafeOficial: "Ley 38/2003, de 17 de noviembre, General de Subvenciones: Estructura y contenido básico. Referencia a su normativa de desarrollo. Particularidades en la Ley 2/1995, de 8 de marzo, de Subvenciones de la Comunidad de Madrid.",
    leyes: ["Ley 38/2003, de 17 de noviembre, General de Subvenciones (LGS)", "RD 887/2006 (Reglamento LGS)", "Ley 2/1995, de 8 de marzo, de Subvenciones de la Comunidad de Madrid"]
  },
  {
    id: "E7", bloque: "b1", numero: 7, codigo: "E7",
    tituloCorto: "Tipología de los contratos del sector público",
    epigrafeOficial: "Tipología de los contratos en la normativa contractual del sector público. Características generales.",
    leyes: ["Ley 9/2017, de 8 de noviembre, de Contratos del Sector Público (arts. 12-27)"]
  },
  {
    id: "E8", bloque: "b1", numero: 8, codigo: "E8",
    tituloCorto: "Convenios entre AAPP y encomiendas de gestión",
    epigrafeOficial: "Los convenios entre Administraciones Públicas: Requisitos de validez y eficacia. Contenido. Tramites preceptivos. Extinción. Efectos de la resolución. Las encomiendas de gestión.",
    leyes: ["Ley 40/2015 (LRJSP: arts. 11 y 47-53)", "Decreto 48/2019, de 10 de junio, por el que se regula la actividad convencional de la CM"]
  },
  {
    id: "E9", bloque: "b1", numero: 9, codigo: "E9",
    tituloCorto: "Atención al ciudadano CM, quejas/sugerencias, DNIe y Cl@ve",
    epigrafeOficial: "La organización de los servicios de atención al ciudadano de la Comunidad de Madrid. Sistema de sugerencias, quejas y reclamaciones. La Administración electrónica y la agenda digital. Acceso de los ciudadanos a su información personal y profesional: certificados digitales, firma digital, DNI electrónico, sistema CLAVE.",
    leyes: ["Decreto 21/2002 (Atención al ciudadano CM)", "Ley 39/2015 (arts. 9-12)", "Reglamento (UE) 910/2014 (eIDAS)", "Ley 6/2020 de servicios electrónicos de confianza"]
  },

  // ================= BLOQUE II. HACIENDA PÚBLICA Y GESTIÓN PRESUPUESTARIA (E10-E16) =================
  {
    id: "E10", bloque: "b2", numero: 10, codigo: "E10",
    tituloCorto: "Ingresos públicos, transferencias, subvenciones y recaudación",
    epigrafeOficial: "Los ingresos públicos. Concepto y clasificación. Especial referencia a las transferencias y subvenciones. Otros ingresos corrientes con cargo a los presupuestos estatales. La recaudación de los ingresos. Período voluntario y recaudación ejecutiva.",
    leyes: ["Ley 58/2003, de 17 de diciembre, General Tributaria (LGT: arts. 62 y 160-173)", "RD 939/2005 (Reglamento General de Recaudación)", "Ley 9/1990 de Hacienda CM"]
  },
  {
    id: "E11", bloque: "b2", numero: 11, codigo: "E11",
    tituloCorto: "Sistema tributario español e IRPF",
    epigrafeOficial: "El sistema tributario español. La imposición directa e indirecta: Características principales de los diferentes impuestos, con especial referencia al Impuesto sobre la Renta de las Personas Físicas.",
    leyes: ["Ley 58/2003 (LGT)", "Ley 35/2006, de 28 de noviembre, del IRPF", "Ley 37/1992 (IVA)", "Ley 27/2014 (IS)"]
  },
  {
    id: "E12", bloque: "b2", numero: 12, codigo: "E12",
    tituloCorto: "Financiación de las CCAA y de la Comunidad de Madrid",
    epigrafeOficial: "La financiación de las Comunidades Autónomas. La financiación de la Comunidad de Madrid. Fuentes de financiación autónoma. Principio de solidaridad.",
    leyes: ["CE arts. 156-158", "LO 8/1980 (LOFCA)", "Ley 22/2009 (Sistema de financiación CCAA)", "Estatuto de Autonomía CM (arts. 51-63)", "Ley 3/2021, de 22 de diciembre, de supresión de impuestos propios CM"]
  },
  {
    id: "E13", bloque: "b2", numero: 13, codigo: "E13",
    tituloCorto: "Ley de Hacienda CM: estabilidad, estructura y centros presupuestarios",
    epigrafeOficial: "La Ley de Hacienda de la Comunidad de Madrid: Estabilidad presupuestaria y sostenibilidad financiera. Estructura presupuestaria. Los centros presupuestarios.",
    leyes: ["LO 2/2012, de Estabilidad Presupuestaria y Sostenibilidad Financiera", "Ley 9/1990, de 8 de noviembre, reguladora de la Hacienda de la CM (arts. 44-53)"]
  },
  {
    id: "E14", bloque: "b2", numero: 14, codigo: "E14",
    tituloCorto: "Créditos, gastos plurianuales, tramitación anticipada y modificaciones",
    epigrafeOficial: "Régimen de los créditos y modificaciones presupuestarias en la Comunidad de Madrid. Los gastos plurianuales. Tramitación anticipada. Las modificaciones presupuestarias.",
    leyes: ["Ley 9/1990 de Hacienda CM (arts. 54-67)", "Orden de tramitación anticipada de expedientes de gasto de la CM"]
  },
  {
    id: "E15", bloque: "b2", numero: 15, codigo: "E15",
    tituloCorto: "Ordenación del gasto y pago, documentos contables, ACF y convalidación",
    epigrafeOficial: "Ordenación del gasto y ordenación del pago en la Comunidad de Madrid: Órganos competentes y fases del procedimiento. Documentos contables que intervienen en la ejecución de los gastos y de los pagos. Pagos a justificar. Anticipos de caja fija. Convalidación.",
    leyes: ["Ley 9/1990 de Hacienda CM (arts. 68-79)", "Decreto 45/1997 (Régimen de control interno CM)", "Ordenes reguladoras de Pagos a Justificar y Anticipos de Caja Fija CM"]
  },
  {
    id: "E16", bloque: "b2", numero: 16, codigo: "E16",
    tituloCorto: "Control interno (Intervención) y externo (Cámara de Cuentas CM)",
    epigrafeOficial: "El control de la actividad económico-financiera del sector público: Clasificación. Control Interno: Órgano Competente. Función Interventora. Control financiero, de eficacia, de eficiencia y de auditoría. Control Externo: Órganos Competentes. Especial referencia a la Cámara de Cuentas de la Comunidad de Madrid.",
    leyes: ["Ley 9/1990 de Hacienda CM (arts. 16-17 y 82-90)", "Decreto 45/1997 (Control interno CM)", "Ley 11/1999, de 29 de abril, de la Cámara de Cuentas de la Comunidad de Madrid"]
  },

  // ================= BLOQUE III. DERECHO DEL TRABAJO Y SEGURIDAD SOCIAL (E17-E32) =================
  {
    id: "E17", bloque: "b3", numero: 17, codigo: "E17",
    tituloCorto: "El Derecho del Trabajo: principios constitucionales y fuentes",
    epigrafeOficial: "El Derecho del Trabajo. Características. Principios constitucionales. Las fuentes del ordenamiento laboral.",
    leyes: ["Constitución Española (arts. 28, 35, 37, 40-42, 149.1.7ª)", "RDL 2/2015, de 23 de octubre, Estatuto de los Trabajadores (art. 3)"]
  },
  {
    id: "E18", bloque: "b3", numero: 18, codigo: "E18",
    tituloCorto: "Contrato de trabajo: partes, modificación, suspensión y extinción",
    epigrafeOficial: "El contrato de trabajo: Partes. Capacidad para contratar. Contenido. Forma. Modificación, suspensión y extinción del contrato de trabajo.",
    leyes: ["RDL 2/2015, Estatuto de los Trabajadores (arts. 1-2, 6-9, 39-56)"]
  },
  {
    id: "E19", bloque: "b3", numero: 19, codigo: "E19",
    tituloCorto: "Modalidades de contratación (I): contratos formativos",
    epigrafeOficial: "Modalidades de contratación (I): Los contratos formativos. Contrato de trabajo en prácticas. El contrato para la formación y el aprendizaje. Caracteres comunes a estos contratos.",
    leyes: ["RDL 2/2015, Estatuto de los Trabajadores (art. 11, redactado por RDL 32/2021: formación en alternancia y práctica profesional)"]
  },
  {
    id: "E20", bloque: "b3", numero: 20, codigo: "E20",
    tituloCorto: "Modalidades de contratación (II): indefinidos, temporales y especiales",
    epigrafeOficial: "Modalidades de contratación (II): Contratos por tiempo indefinido. El fomento de la contratación indefinida. Los contratos de duración determinada. Breve referencia a las relaciones laborales de carácter especial.",
    leyes: ["RDL 2/2015, Estatuto de los Trabajadores (arts. 2, 12, 15, 16)", "RDL 1/2023, de incentivos a la contratación laboral"]
  },
  {
    id: "E21", bloque: "b3", numero: 21, codigo: "E21",
    tituloCorto: "El salario: estructura, pago, SMI e IPREM",
    epigrafeOficial: "El salario. Concepto. Naturaleza jurídica. Estructura salarial: Salario base y complementos salariales. Compensación y absorción. Liquidación y pago del salario: Tiempo, lugar y forma. El Salario Mínimo Interprofesional. El Indicador Público de Renta de Efectos Múltiples (IPREM).",
    leyes: ["RDL 2/2015, Estatuto de los Trabajadores (arts. 26-33)", "RDL 3/2004 (creación IPREM) y LPGE vigente"]
  },
  {
    id: "E22", bloque: "b3", numero: 22, codigo: "E22",
    tituloCorto: "Derechos/deberes laborales, negociación colectiva, huelga y cierre patronal",
    epigrafeOficial: "Derechos y deberes de los trabajadores. La negociación colectiva. Conflictos colectivos: Huelga y cierre patronal.",
    leyes: ["RDL 2/2015, ET (arts. 4-5 y Título III arts. 82-92)", "RDL 17/1977, de 4 de marzo, sobre relaciones de trabajo"]
  },
  {
    id: "E23", bloque: "b3", numero: 23, codigo: "E23",
    tituloCorto: "Seguridad Social: LGSS, estructura, entidades gestoras, afiliación y altas",
    epigrafeOficial: "La Seguridad Social en la Constitución Española. Texto Refundido de la Ley General de la Seguridad Social. Estructura: Campo de aplicación y estructura del sistema de la Seguridad Social. Entidades Gestoras y Servicios Comunes. Normas de afiliación, altas y bajas en el sistema. Situaciones asimiladas al alta.",
    leyes: ["CE art. 41", "RDL 8/2015, de 30 de octubre, Ley General de la Seguridad Social (LGSS: arts. 1-17, 66-74, 139, 166)", "RD 84/1996 (Reglamento de inscripción y afiliación)"]
  },
  {
    id: "E24", bloque: "b3", numero: 24, codigo: "E24",
    tituloCorto: "Cotización a la Seguridad Social y recaudación",
    epigrafeOficial: "La cotización. Bases de cotización. Tipo de cotización. Cotización por desempleo y Formación Profesional. Cotización adicional por horas extraordinarias. Recaudación en período voluntario y en la vía ejecutiva.",
    leyes: ["RDL 8/2015 (LGSS: arts. 18-41 y 141-150)", "RD 2064/1995 (Reglamento de Cotización)", "RD 1415/2004 (Reglamento General de Recaudación de la SS)"]
  },
  {
    id: "E25", bloque: "b3", numero: 25, codigo: "E25",
    tituloCorto: "Acción protectora SS: prestaciones, AT/EP y asistencia sanitaria",
    epigrafeOficial: "La acción protectora de la Seguridad Social. Contenido y clasificación de las prestaciones. Incompatibilidades. Concepto de accidente de trabajo y enfermedad profesional. Asistencia sanitaria.",
    leyes: ["RDL 8/2015 (LGSS: arts. 42-65, 156-163)"]
  },
  {
    id: "E26", bloque: "b3", numero: 26, codigo: "E26",
    tituloCorto: "Protección por desempleo (I): niveles, personas protegidas y SEPE",
    epigrafeOficial: "La protección por desempleo (I): Concepto. Objeto de la protección. Niveles de protección. Personas protegidas. Acción protectora e incompatibilidades. Entidad gestora.",
    leyes: ["RDL 8/2015 (LGSS: Título III, arts. 262-265 y 282-294)"]
  },
  {
    id: "E27", bloque: "b3", numero: 27, codigo: "E27",
    tituloCorto: "Protección por desempleo (II): contributivo, asistencial y RAI",
    epigrafeOficial: "La protección por desempleo (II): Nivel contributivo y asistencial. Beneficiarios, requisitos para el nacimiento del derecho. Duración, cuantía, suspensión, reanudación y extinción del derecho. Incompatibilidades. Renta Activa de Inserción.",
    leyes: ["RDL 8/2015 (LGSS: arts. 266-282, modif. por RDL 2/2024)", "RD 1369/2006 (Renta Activa de Inserción / reforma RDL 2/2024)"]
  },
  {
    id: "E28", bloque: "b3", numero: 28, codigo: "E28",
    tituloCorto: "Protección por desempleo (III): financiación, tramitación y pago único",
    epigrafeOficial: "La protección por desempleo (III): Financiación de las prestaciones. Tramitación y pago de las prestaciones por desempleo: Normas generales y específicas. La opción de pago único. Obligaciones derivadas del acogimiento al pago único.",
    leyes: ["RDL 8/2015 (LGSS: arts. 295-300)", "RD 1044/1985, de 19 de junio (Pago único)", "Ley 20/2007 (art. 34, capitalización desempleo)"]
  },
  {
    id: "E29", bloque: "b3", numero: 29, codigo: "E29",
    tituloCorto: "Empresas de Trabajo Temporal (ETT) y contrato de puesta a disposición",
    epigrafeOficial: "Las Empresas de Trabajo Temporal. Su regulación actual. El contrato de puesta a disposición y las relaciones laborales con la Empresa de Trabajo Temporal.",
    leyes: ["Ley 14/1994, de 1 de junio, por la que se regulan las Empresas de Trabajo Temporal", "RD 417/2015 (Reglamento de ETT)"]
  },
  {
    id: "E30", bloque: "b3", numero: 30, codigo: "E30",
    tituloCorto: "Proceso laboral ordinario: partes, sentencia y recursos",
    epigrafeOficial: "El proceso laboral ordinario: Capacidad y legitimación procesal. Representación y defensa procesal. Sentencia. Recursos.",
    leyes: ["Ley 36/2011, de 10 de octubre, reguladora de la jurisdicción social (LJS: arts. 16-23, 80-101, 186-236)"]
  },
  {
    id: "E31", bloque: "b3", numero: 31, codigo: "E31",
    tituloCorto: "Infracciones y sanciones en el Orden Social (LISOS)",
    epigrafeOficial: "Infracciones y sanciones en el Orden Social: Disposiciones generales. Sujetos responsables. Concurrencia con el orden jurisdiccional penal. Prescripción de las infracciones. Sanciones. Responsabilidad empresarial y sanciones accesorias. Procedimiento sancionador.",
    leyes: ["RDL 5/2000, de 4 de agosto, Ley sobre Infracciones y Sanciones en el Orden Social (LISOS)", "RD 928/1998 (Procedimiento sancionador orden social)"]
  },
  {
    id: "E32", bloque: "b3", numero: 32, codigo: "E32",
    tituloCorto: "Ley de Prevención de Riesgos Laborales (LPRL)",
    epigrafeOficial: "La Ley de Prevención de Riesgos Laborales: Objeto y ámbito de aplicación. Derechos y deberes de los trabajadores en materia de prevención. Obligaciones del empresario. Sistemas de gestión de la prevención.",
    leyes: ["Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales (LPRL)", "RD 39/1997 (Reglamento de los Servicios de Prevención)"]
  },

  // ================= BLOQUE IV. ACCIÓN DE FOMENTO DEL EMPLEO Y POLÍTICA DE FORMACIÓN (E33-E64) =================
  {
    id: "E33", bloque: "b4", numero: 33, codigo: "E33",
    tituloCorto: "Estrategia Europea de Empleo y Fondo Social Europeo Plus (FSE+ CM)",
    epigrafeOficial: "La Estrategia Europea de Empleo. Los fondos para la financiación de las Políticas de Empleo. Programación y ejecución del Fondo Social Europeo Plus (FSE+). Análisis del programa operativo del FSE+ de la Comunidad de Madrid.",
    leyes: ["TFUE arts. 145-150", "Reglamento (UE) 2021/1057 (FSE+)", "Reglamento (UE) 2021/1060 (Disposiciones Comunes)", "Programa FSE+ Comunidad de Madrid 2021-2027"]
  },
  {
    id: "E34", bloque: "b4", numero: 34, codigo: "E34",
    tituloCorto: "Sistema Nacional de Garantía Juvenil y Plan Garantía Juvenil Plus 2021-2027",
    epigrafeOficial: "El Sistema Nacional de Garantía Juvenil. El Plan de Garantía Juvenil Plus 2021-2027, de trabajo digno para las personas jóvenes y su financiación en el marco de la Unión Europea. Referencia al emprendimiento y empleo joven.",
    leyes: ["Ley 18/2014, de 15 de octubre (Título IV: SNGJ)", "Plan Garantía Juvenil Plus 2021-2027", "Recomendación del Consejo UE 2020 (Puente hacia el empleo)"]
  },
  {
    id: "E35", bloque: "b4", numero: 35, codigo: "E35",
    tituloCorto: "Ley 3/2023 de Empleo (I): De la política de empleo",
    epigrafeOficial: "La Ley de Empleo (I): De la política de empleo.",
    leyes: ["Ley 3/2023, de 28 de febrero, de Empleo (Título Preliminar y Título I: arts. 1-14)"]
  },
  {
    id: "E36", bloque: "b4", numero: 36, codigo: "E36",
    tituloCorto: "Competencias empleo, Consejería CM, Red Oficinas de Empleo y CRN",
    epigrafeOficial: "Competencia estatal y autonómica en el ámbito laboral y del empleo: El Ministerio con competencias en empleo. La financiación de la política de empleo. La Consejería con competencias en materia de empleo en la Comunidad de Madrid: Decreto de creación y de estructura. Red de Oficinas de Empleo de la Comunidad de Madrid y su especialización. Centros de Referencia Nacional para el Empleo de la Comunidad de Madrid.",
    leyes: ["Ley 3/2023 de Empleo (arts. 7-14)", "Decreto 230/2023, de 6 de septiembre (estructura Consejería Economía, Hacienda y Empleo CM)", "RD 229/2008 (Centros de Referencia Nacional)"]
  },
  {
    id: "E37", bloque: "b4", numero: 37, codigo: "E37",
    tituloCorto: "Estrategia Española de Apoyo Activo al Empleo",
    epigrafeOficial: "Estrategia Española de Apoyo Activo al Empleo: estructura y contenido.",
    leyes: ["Ley 3/2023 de Empleo (art. 11)", "RD 1069/2021 (Estrategia Española de Apoyo Activo al Empleo 2021-2024 y marco vigente)"]
  },
  {
    id: "E38", bloque: "b4", numero: 38, codigo: "E38",
    tituloCorto: "Estrategia Madrid por el Empleo",
    epigrafeOficial: "Planificación de la política de empleo de la Comunidad de Madrid: Estrategia Madrid por el Empleo. Estructura, ejes y líneas de actuación.",
    leyes: ["Estrategia Madrid por el Empleo (primera en 2016 y ediciones vigentes CM)"]
  },
  {
    id: "E39", bloque: "b4", numero: 39, codigo: "E39",
    tituloCorto: "Plan Anual para el Fomento del Empleo Digno y evaluación (Ley 27/2022)",
    epigrafeOficial: "El Plan Anual para el Fomento del Empleo Digno: estructura y contenido. Evaluación de la política de empleo. Breve referencia a la Ley 27/2022, de 20 de diciembre, de institucionalización de la evaluación de políticas públicas en la Administración General del Estado.",
    leyes: ["Ley 3/2023 de Empleo (arts. 12 y 65)", "Ley 27/2022, de 20 de diciembre, de institucionalización de la evaluación de políticas públicas en la AGE"]
  },
  {
    id: "E40", bloque: "b4", numero: 40, codigo: "E40",
    tituloCorto: "Ley de Empleo (II): Agencia Española de Empleo y Servicios de Empleo",
    epigrafeOficial: "La Ley de Empleo (II): Agencia Española de Empleo y Servicios de Empleo.",
    leyes: ["Ley 3/2023, de 28 de febrero, de Empleo (Título II: arts. 15-30 y Disposición adicional primera)"]
  },
  {
    id: "E41", bloque: "b4", numero: 41, codigo: "E41",
    tituloCorto: "Ley de Empleo (III): Políticas activas, empleabilidad y COE Madrid",
    epigrafeOficial: "La Ley de Empleo (III): Políticas activas de empleo: Disposiciones generales. Empleabilidad. Red de Centros de Orientación, Emprendimiento, Acompañamiento e innovación, con especial referencia a COE Madrid y sus actuaciones en mejora de la empleabilidad.",
    leyes: ["Ley 3/2023, de 28 de febrero, de Empleo (arts. 31-39)", "Red de COE / COE Madrid"]
  },
  {
    id: "E42", bloque: "b4", numero: 42, codigo: "E42",
    tituloCorto: "Ley de Empleo (IV): Intermediación, Agencias de colocación y colectivos prioritarios",
    epigrafeOficial: "La Ley de Empleo (IV): Políticas activas de empleo: Intermediación laboral. Agencias de colocación. Coordinación de políticas activas y de protección frente al desempleo. Colectivos de atención prioritaria para la política de empleo.",
    leyes: ["Ley 3/2023, de 28 de febrero, de Empleo (arts. 40-50)", "RD 1796/2010 (Agencias de colocación)"]
  },
  {
    id: "E43", bloque: "b4", numero: 43, codigo: "E43",
    tituloCorto: "Ley de Empleo (V) y RD 438/2024: Acuerdo de actividad y demanda",
    epigrafeOficial: "La Ley de Empleo (V): Servicios garantizados, compromisos y cartera de servicios. Especial referencia al acuerdo de actividad. Real Decreto 438/2024, de 30 de abril, por el que se desarrollan la Cartera Común de Servicios del Sistema Nacional de Empleo y los servicios garantizados establecidos en la Ley 3/2023, de 28 de febrero, de Empleo: Disposiciones generales y la demanda de empleo y servicios.",
    leyes: ["Ley 3/2023 de Empleo (arts. 51-64)", "RD 438/2024, de 30 de abril (Cartera Común y Servicios Garantizados: Capítulos I y II)"]
  },
  {
    id: "E44", bloque: "b4", numero: 44, codigo: "E44",
    tituloCorto: "Ley de Empleo (VI) y RD 438/2024: Servicios garantizados y Cartera Común",
    epigrafeOficial: "La Ley de Empleo (VI): Real Decreto 438/2024, de 30 de abril, por el que se desarrollan la Cartera Común de Servicios del Sistema Nacional de Empleo y los servicios garantizados establecidos en la Ley 3/2023, de 28 de febrero, de Empleo: Servicios garantizados y complementarios y compromisos en el ámbito del Sistema Nacional de Empleo; prestación de los servicios de la cartera común y garantía de servicios instrumentales.",
    leyes: ["RD 438/2024, de 30 de abril (Capítulos III, IV y V: servicios garantizados, cartera común e instrumentales)"]
  },
  {
    id: "E45", bloque: "b4", numero: 45, codigo: "E45",
    tituloCorto: "Mercado de trabajo en España y CM, EPA y Observatorio de Ocupaciones",
    epigrafeOficial: "El mercado de trabajo en España y en la Comunidad de Madrid. La evolución del empleo. Evolución de los perfiles profesionales. Población activa, ocupación, paro y afiliación. El Observatorio de las Ocupaciones del Servicio Público de Empleo Estatal.",
    leyes: ["Metodología EPA (INE)", "Estadística de Paro Registrado (SISPE) y Afiliación SS", "Observatorio de las Ocupaciones del SEPE"]
  },
  {
    id: "E46", bloque: "b4", numero: 46, codigo: "E46",
    tituloCorto: "Sistema Público Integrado de Información de Servicios de Empleo (SISPE)",
    epigrafeOficial: "El Sistema Público Integrado de Información de los Servicios de Empleo. Sistemas de información de los Servicios Públicos de Empleo autonómicos: estructura y contenido.",
    leyes: ["Ley 3/2023 de Empleo (art. 10: Sistema Público Integrado de Información)", "SISPE / Sistemas autonómicos CM (SICE/Oficina Virtual)"]
  },
  {
    id: "E47", bloque: "b4", numero: 47, codigo: "E47",
    tituloCorto: "Demandante de empleo: inscripción, plazos, evaluación y acreditación",
    epigrafeOficial: "Concepto de demandante de empleo. El procedimiento de inscripción. Requisitos y plazos. Evaluación y clasificación: competencias personales y profesionales. Acreditación de las titulaciones.",
    leyes: ["RD 438/2024 (arts. 5-9: demanda de empleo y servicios)", "Orden ESS/381/2018 / Normativa SISPE sobre demanda"]
  },
  {
    id: "E48", bloque: "b4", numero: 48, codigo: "E48",
    tituloCorto: "Gestión de ofertas, prospección empresarial y supuestos especiales",
    epigrafeOficial: "Gestión de ofertas y prospección empresarial. Procedimientos para la captación de ofertas de empleo. Mercado oculto y mercado visible. Registro de ofertas de empleo. Supuestos especiales: ofertas para la contratación de personas con discapacidad; ofertas para la contratación de trabajadores extranjeros.",
    leyes: ["RD 438/2024 (art. 15.4: intermediación y asesoramiento a empresas)", "RD 1155/2024 (Catálogo de ocupaciones de difícil cobertura y gestión colectiva)"]
  },
  {
    id: "E49", bloque: "b4", numero: 49, codigo: "E49",
    tituloCorto: "Red EURES: objetivos, normativa, catálogo y movilidad laboral",
    epigrafeOficial: "Red EURES (European Employment Services). Objetivos de la red. Normativa. Catálogo de servicios y organización EURES España-Comunidades Autónomas. EURES en internet. Programas de ayudas a la movilidad laboral de la Comisión Europea y nacionales.",
    leyes: ["Reglamento (UE) 2016/589 (Red EURES)", "RD 207/2019, de 29 de marzo (sistema nacional de admisión de miembros y socios EURES en España)"]
  },
  {
    id: "E50", bloque: "b4", numero: 50, codigo: "E50",
    tituloCorto: "Trabajo de extranjeros en España: LO 4/2000 y RD 1155/2024",
    epigrafeOficial: "El trabajo de los extranjeros: la situación del trabajador extranjero en España. Los derechos y libertades de los extranjeros en España. Régimen jurídico de la entrada y salida del territorio español. Situaciones de los extranjeros, autorizaciones de trabajo y residencia. Formas de acreditación. Regímenes especiales. El arraigo laboral. Infracciones y sanciones en materia de extranjería vinculadas al mercado de trabajo.",
    leyes: ["LO 4/2000, de 11 de enero, sobre derechos y libertades de los extranjeros", "RD 1155/2024, de 19 de noviembre (Reglamento de Extranjería)", "RDL 5/2000 (LISOS: infracciones en materia de extranjería)"]
  },
  {
    id: "E51", bloque: "b4", numero: 51, codigo: "E51",
    tituloCorto: "Servicios a emigrantes y retornados y certificado de emigrante retornado",
    epigrafeOficial: "Servicios que se prestan a los emigrantes y a los retornados: de carácter asistencial, integración socio-laboral, promoción de empleo y promoción educativa. El certificado de emigrante retornado.",
    leyes: ["Ley 40/2006, de 14 de diciembre, del Estatuto de la ciudadanía española en el exterior", "RD 1493/2007 y normativa del certificado de emigrante retornado"]
  },
  {
    id: "E52", bloque: "b4", numero: 52, codigo: "E52",
    tituloCorto: "LO 3/2022 de Formación Profesional (I): disposiciones y Sistema FP",
    epigrafeOficial: "Ley Orgánica 3/2022, de 31 de marzo, de ordenación e integración de la Formación Profesional (I): Disposiciones generales y Sistema de formación profesional.",
    leyes: ["Ley Orgánica 3/2022, de 31 de marzo, de ordenación e integración de la Formación Profesional (Títulos Preliminar y I)"]
  },
  {
    id: "E53", bloque: "b4", numero: 53, codigo: "E53",
    tituloCorto: "LO 3/2022 de FP (II): ofertas, carácter dual y contrato en alternancia",
    epigrafeOficial: "Ley Orgánica 3/2022, de 31 de marzo, de ordenación e integración de la Formación Profesional (II): Ofertas de formación profesional y Carácter dual de la Formación Profesional y modalidades. Aspectos formativos del contrato para la formación en alternancia.",
    leyes: ["Ley Orgánica 3/2022, de 31 de marzo (Títulos II y III: grados A-E, FP general e intensiva, contrato de formación en alternancia)"]
  },
  {
    id: "E54", bloque: "b4", numero: 54, codigo: "E54",
    tituloCorto: "RD 659/2023: Grados del Sistema de FP y ordenación en la CM",
    epigrafeOficial: "Real Decreto 659/2023, de 18 de julio, por el que se desarrolla la ordenación del Sistema de Formación Profesional: Grados del Sistema de Formación Profesional. Especial referencia a la regulación de la ordenación y organización del Sistema de Formación Profesional de la Comunidad de Madrid.",
    leyes: ["RD 659/2023, de 18 de julio, de ordenación del Sistema de Formación Profesional", "Normativa de ordenación de la FP en la Comunidad de Madrid"]
  },
  {
    id: "E55", bloque: "b4", numero: 55, codigo: "E55",
    tituloCorto: "Cualificaciones, certificados profesionales y acreditación de competencias",
    epigrafeOficial: "Cualificaciones profesionales: correspondencias, equivalencias e integración con el Sistema Educativo. Regulación de los certificados profesionales y su desarrollo. El reconocimiento de las competencias profesionales adquiridas a través de la experiencia laboral u otras vías no formales e informales.",
    leyes: ["LO 3/2022 (Catálogo Nacional de Estándares de Competencias Profesionales)", "RD 659/2023 (Certificados profesionales y Título VI: procedimiento de acreditación de competencias)"]
  },
  {
    id: "E56", bloque: "b4", numero: 56, codigo: "E56",
    tituloCorto: "Formación en el trabajo: Ley 30/2015 y normativa de desarrollo",
    epigrafeOficial: "La formación en el trabajo: Ley 30/2015, de 9 de septiembre, por la que se regula el Sistema de Formación Profesional para el empleo en el ámbito laboral, y su normativa de desarrollo.",
    leyes: ["Ley 30/2015, de 9 de septiembre, del Sistema de Formación Profesional para el empleo en el ámbito laboral", "RD 694/2017 (desarrollo Ley 30/2015)"]
  },
  {
    id: "E57", bloque: "b4", numero: 57, codigo: "E57",
    tituloCorto: "Gestión de políticas de formación para el empleo en la CM",
    epigrafeOficial: "Gestión de las políticas de formación para el empleo en la Comunidad de Madrid: La formación en el trabajo y la formación profesional. Oferta formativa para trabajadores ocupados. Oferta formativa para trabajadores desempleados. Otras iniciativas de formación.",
    leyes: ["Ley 30/2015 y RD 694/2017", "Órdenes de formación para ocupados y desempleados de la Consejería de Economía, Hacienda y Empleo CM"]
  },
  {
    id: "E58", bloque: "b4", numero: 58, codigo: "E58",
    tituloCorto: "Incentivos a la contratación indefinida y empleo-formación en la CM",
    epigrafeOficial: "Otras políticas activas de empleo en la Comunidad de Madrid: Incentivos a la contratación indefinida y programas de formación en alternancia con la actividad laboral.",
    leyes: ["Acuerdo de 28 de diciembre de 2022 (modif. 26/12/2024) del Programa de fomento de la contratación CM", "Orden de Programas Públicos de Empleo-Formación de la CM"]
  },
  {
    id: "E59", bloque: "b4", numero: 59, codigo: "E59",
    tituloCorto: "Apoyo al emprendimiento: Ley 14/2013 y medidas de la CM",
    epigrafeOficial: "Apoyo al emprendimiento: Principales medidas reguladas por la Ley 14/2013, de 27 de septiembre, de apoyo a los emprendedores y su internacionalización. Medidas para emprendedores de la Comunidad de Madrid: principales características.",
    leyes: ["Ley 14/2013, de 27 de septiembre, de apoyo a los emprendedores y su internacionalización", "Medidas de apoyo al emprendimiento en la CM (Tarifa Cero, ayudas inicio actividad)"]
  },
  {
    id: "E60", bloque: "b4", numero: 60, codigo: "E60",
    tituloCorto: "Apoyo al autoempleo: Ley 20/2007 (LETA) y medidas CM",
    epigrafeOficial: "Apoyo al autoempleo: Ley 20/2007, de 11 de julio, del estatuto del trabajo autónomo. Medidas de la Comunidad de Madrid de apoyo al autoempleo: principales características.",
    leyes: ["Ley 20/2007, de 11 de julio, del Estatuto del Trabajo Autónomo (LETA)", "Ayudas al autoempleo de la Comunidad de Madrid (Tarifa Cero, ayudas nuevos autónomos)"]
  },
  {
    id: "E61", bloque: "b4", numero: 61, codigo: "E61",
    tituloCorto: "Economía Social (Ley 5/2011), RSE y medidas en la CM",
    epigrafeOficial: "Apoyo a la Economía Social: Ley 5/2011, de 29 de marzo de Economía Social. Responsabilidad social de las empresas. Medidas de Economía Social en la Comunidad de Madrid: principales características.",
    leyes: ["Ley 5/2011, de 29 de marzo, de Economía Social", "Acuerdo de 9 de octubre de 2018 (ayudas RSE y conciliación CM)", "Ayudas a cooperativas y sociedades laborales CM"]
  },
  {
    id: "E62", bloque: "b4", numero: 62, codigo: "E62",
    tituloCorto: "Promoción de empleo de personas con discapacidad y CEE",
    epigrafeOficial: "Medidas de promoción de empleo de personas con discapacidad: Medidas de promoción del empleo en el mercado ordinario y medidas de promoción en el mercado protegido. Centros Especiales de Empleo.",
    leyes: ["RDL 1/2013 (Texto Refundido LGDPD: arts. 35-46)", "RD 2273/1985 (Centros Especiales de Empleo)", "RD 818/2021 (programas comunes activación empleo)"]
  },
  {
    id: "E63", bloque: "b4", numero: 63, codigo: "E63",
    tituloCorto: "Exclusión social, Empresas de Inserción, IMV y RMI de la CM",
    epigrafeOficial: "Medidas de promoción del empleo para las personas en riesgo o situación de exclusión social en el mercado ordinario y en el mercado protegido. Ingreso Mínimo Vital: beneficiarios y requisitos. Renta Mínima de Inserción en la Comunidad de Madrid: beneficiarios y requisitos.",
    leyes: ["Ley 44/2007, de 13 de diciembre (Empresas de Inserción)", "Ley 19/2021, de 20 de diciembre (Ingreso Mínimo Vital)", "Ley 15/2001, de 27 de diciembre, de Renta Mínima de Inserción en la CM"]
  },
  {
    id: "E64", bloque: "b4", numero: 64, codigo: "E64",
    tituloCorto: "Promoción de empleo de la mujer, conciliación y violencia de género (CM)",
    epigrafeOficial: "Medidas de promoción de empleo de la mujer. Servicios y Programas orientados a la igualdad de oportunidades. Medidas para la conciliación de la vida familiar y laboral. Especial referencia a la mujer víctima de violencia de género. Tratamiento específico de estas medidas en la Comunidad de Madrid.",
    leyes: ["LO 3/2007 (Igualdad)", "LO 1/2004 (Violencia de Género: derechos laborales y de empleo)", "Ley 5/2005 Integral contra la Violencia de Género de la CM", "Acuerdo 9/10/2018 conciliación CM y ayudas contratación mujeres"]
  }
];
