export const giftContent = {
  metadata: {
    title: "Informe psicológico — confidencial",
    description:
      "Un informe muy especial para Valeria, con cariño, ánimo y una carta para su semana de finales.",
    socialTitle: "Informe psicológico — confidencial",
    socialDescription:
      "Evaluación urgente: inteligencia, perseverancia y muchísimo amor para Valeria.",
  },
  report: {
    institution: "Centro de evaluación emocional ‘Te quiero mucho’",
    title: "Informe psicológico",
    recordLabel: "N.° de historia",
    recordNumber: "001",
    dateLabel: "Fecha",
    date: "semana de finales",
    factsTitle: "Datos de la evaluada",
    facts: [
      { label: "Evaluada", value: "Valeria" },
      { label: "Ocupación", value: "futura psicóloga" },
      { label: "Evaluador", value: "su enamorado" },
      { label: "Motivo", value: "semana de finales" },
    ],
    reasonTitle: "Motivo de consulta",
    reason:
      "La evaluada presenta exceso de café, apuntes por todos lados y pensamientos del tipo ‘voy a jalar’, sin evidencia que los respalde.",
    resultsTitle: "Resultados de la evaluación",
    results: [
      { label: "Inteligencia", percentage: 100, result: "Muy superior" },
      { label: "Perseverancia", percentage: 95, result: "Elevada" },
      { label: "Horas de sueño", percentage: 20, result: "Preocupante" },
      { label: "Nivel de engreimiento", percentage: 100, result: "Crítico" },
    ],
    diagnosisTitle: "Diagnóstico",
    diagnosis:
      "Síndrome de ‘sí puedo, pero no me la creo’. Pronóstico: favorable.",
    recommendationsTitle: "Recomendaciones",
    recommendations: [
      "Tomar agua y dormir al menos 6 horas.",
      "Recordar que ya aprobó cosas más difíciles.",
      "Leer la carta adjunta antes de cada examen.",
    ],
    stamp: "Aprobado",
    signature: "Lic. Gianfranco",
    signatureNote: "Especialista en ella",
    openLetter: "Abrir carta adjunta",
    reportLabel: "Informe psicológico confidencial",
  },
  transition: {
    envelopeLabel: "Sobre con una carta",
    heartLabel: "Sello de corazón",
  },
  letter: {
    paragraphs: [
      "En este tiempo tan pesado que ya está comenzando, te deseo muchísima suerte, mi pequeña.",
      "Verás que lo vas a hacer fenomenal; confía en ti y en tus capacidades.",
      "Jamás te rindas, y si dudas de ti, dímelo, que yo, como tu mayor fan, te haré saber lo contrario, jajaja.",
      "Te amo mucho. Ánimos, mi reina, todo va a salir bien.",
    ],
    signature: "Con todo mi amor, Gianfranco",
    skip: "Saltar",
    back: "Volver al informe",
    paperLabel: "Carta para Valeria",
    stickers: {
      snoopy: "Sticker de Snoopy rodeado de corazones",
      monkey: "Sticker de un monito haciendo un corazón con las manos",
      filledHeart: "Corazón rojo dibujado",
      outlineHeart: "Corazón rojo de contorno",
    },
    backLabel: "Volver al informe psicológico",
  },
};

export const letterText = giftContent.letter.paragraphs.join("\n\n");