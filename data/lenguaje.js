// Lenguaje y comunicación: estrategias, preguntas de redacción indirecta y los ejemplos oficiales de la guía (no cuentan en el panel disciplinar).
const LENGUAJE = {
  estrategias: {
    lectura: [
      "Lee el texto completo antes de ver las preguntas; ubica la idea principal de cada párrafo.",
      "Regresa al texto para responder: la respuesta correcta se apoya en lo que dice el texto, no en lo que sabes del tema.",
      "Descarta opciones: una suele ser falsa según el texto, otra es verdadera pero no responde la pregunta.",
      "Fíjate en los conectores (sin embargo, por lo tanto, es decir): marcan contraste, consecuencia o explicación.",
      "En preguntas de propósito o intención, pregúntate para qué escribió el autor: informar, convencer o explicar."
    ],
    redaccion: [
      "No se pide definir reglas: se pide elegir el enunciado mejor escrito. Compara las opciones palabra por palabra.",
      "Revisa la puntuación: no se pone coma entre el sujeto y el verbo.",
      "Revisa la concordancia: el verbo con su sujeto y el adjetivo con su sustantivo.",
      "Desconfía del gerundio de posterioridad (\"falló, reiniciándose después\") y del dequeísmo (\"pienso de que\").",
      "Revisa tildes diacríticas y palabras que suenan igual: qué/que, por qué/porque, a ver/haber."
    ]
  },
  preguntas: [
    { id: "lyc-01", area: 0, subarea: "LyC", tipo: "opcion", enunciado: "¿Qué enunciado está escrito correctamente?",
      opciones: ["Ella no sabe qué hacer con el informe.", "Ella no sabe que hacer con el informe.", "Ella no sabé qué hacer con el informe."], correcta: 0,
      explicacion: "\"Qué\" lleva tilde cuando introduce una interrogativa indirecta (no sabe qué hacer).",
      porQueNo: ["", "Sin tilde, \"que\" es una conjunción; aquí funciona como interrogativo.", "\"Sabe\" es palabra grave terminada en vocal: no lleva tilde."], concepto: "Tilde diacrítica en interrogativas indirectas" },
    { id: "lyc-02", area: 0, subarea: "LyC", tipo: "opcion", enunciado: "¿Qué enunciado está escrito correctamente?",
      opciones: ["Hubieron varios errores en la entrega.", "Habían varios errores en la entrega de ayer.", "Hubo varios errores en la entrega."], correcta: 2,
      explicacion: "\"Haber\" usado para indicar existencia es impersonal y se conjuga siempre en singular: hubo, había, habrá.",
      porQueNo: ["\"Hubieron\" pluraliza un verbo impersonal.", "\"Habían\" también pluraliza el verbo impersonal; debe ser \"había\".", ""], concepto: "Haber impersonal" },
    { id: "lyc-03", area: 0, subarea: "LyC", tipo: "opcion", enunciado: "¿Qué enunciado tiene la puntuación correcta?",
      opciones: ["Los desarrolladores del equipo, terminaron el módulo a tiempo.", "Los desarrolladores del equipo terminaron el módulo a tiempo.", "Los desarrolladores, del equipo terminaron el módulo a tiempo."], correcta: 1,
      explicacion: "No se escribe coma entre el sujeto (los desarrolladores del equipo) y el verbo (terminaron).",
      porQueNo: ["La coma separa el sujeto de su verbo.", "", "La coma parte el sujeto en dos sin motivo."], concepto: "Coma entre sujeto y verbo" },
    { id: "lyc-04", area: 0, subarea: "LyC", tipo: "opcion", enunciado: "¿Qué enunciado está escrito correctamente?",
      opciones: ["Pienso de que la propuesta es viable.", "Pienso que la propuesta es viable.", "Pienso, de que la propuesta es viable."], correcta: 1,
      explicacion: "\"Pensar\" lleva complemento directo sin preposición: pienso que… Agregar \"de\" es dequeísmo.",
      porQueNo: ["Es dequeísmo: sobra la preposición \"de\".", "", "Además del dequeísmo, la coma separa el verbo de su complemento."], concepto: "Dequeísmo" },
    { id: "lyc-05", area: 0, subarea: "LyC", tipo: "opcion", enunciado: "¿Qué enunciado está escrito correctamente?",
      opciones: ["Me di cuenta de que faltaba una prueba.", "Me di cuenta que faltaba una prueba.", "Me di cuenta, que faltaba una prueba."], correcta: 0,
      explicacion: "\"Darse cuenta\" se construye con \"de\": uno se da cuenta de algo. Omitirla es queísmo.",
      porQueNo: ["", "Es queísmo: falta la preposición \"de\".", "Falta la preposición y la coma separa el verbo de su complemento."], concepto: "Queísmo" },
    { id: "lyc-06", area: 0, subarea: "LyC", tipo: "opcion", enunciado: "Elige el conector adecuado: \"El sistema es rápido; ________, consume mucha memoria.\"",
      opciones: ["por lo tanto", "sin embargo", "es decir"], correcta: 1,
      explicacion: "La segunda idea contrasta con la primera (es rápido, pero consume mucha memoria): se necesita un conector adversativo.",
      porQueNo: ["\"Por lo tanto\" indica consecuencia; consumir memoria no es consecuencia de ser rápido.", "", "\"Es decir\" introduce una explicación o reformulación, no un contraste."], concepto: "Conectores de contraste" },
    { id: "lyc-07", area: 0, subarea: "LyC", tipo: "opcion", enunciado: "¿Qué enunciado está mejor redactado?",
      opciones: ["El servidor falló, reiniciándose dos horas después.", "El servidor falló, habiéndose reiniciado dos horas después.", "El servidor falló y se reinició dos horas después."], correcta: 2,
      explicacion: "El gerundio no debe expresar una acción posterior a la del verbo principal; se usa un verbo conjugado unido con \"y\".",
      porQueNo: ["Es un gerundio de posterioridad: el reinicio ocurre después de la falla.", "El gerundio compuesto indica anterioridad, lo que contradice \"dos horas después\".", ""], concepto: "Gerundio de posterioridad" },
    { id: "lyc-08", area: 0, subarea: "LyC", tipo: "opcion", enunciado: "¿Qué enunciado está escrito correctamente?",
      opciones: ["Vamos a ver si el cambio funciona.", "Vamos haber si el cambio funciona.", "Vamos a haber si el cambio funciona."], correcta: 0,
      explicacion: "\"A ver\" es la preposición \"a\" más el verbo \"ver\" (observar, comprobar). \"Haber\" es otro verbo.",
      porQueNo: ["", "Confunde \"a ver\" con el verbo \"haber\".", "\"A haber\" no tiene sentido aquí: se quiere comprobar, no existir."], concepto: "A ver y haber" },
    { id: "lyc-09", area: 0, subarea: "LyC", tipo: "opcion", enunciado: "¿Qué enunciado usa correctamente las mayúsculas?",
      opciones: ["La reunión es el Lunes 7 de Diciembre.", "La reunión es el lunes 7 de Diciembre.", "La reunión es el lunes 7 de diciembre."], correcta: 2,
      explicacion: "En español los días de la semana y los meses se escriben con minúscula, salvo al inicio de enunciado.",
      porQueNo: ["Día y mes van con minúscula.", "El mes también va con minúscula.", ""], concepto: "Minúsculas en días y meses" },
    { id: "lyc-10", area: 0, subarea: "LyC", tipo: "opcion", enunciado: "¿Qué enunciado está escrito correctamente?",
      opciones: ["No entiendo porque falló la compilación.", "No entiendo porqué falló la compilación.", "No entiendo por qué falló la compilación."], correcta: 2,
      explicacion: "\"Por qué\" (separado y con tilde) introduce una pregunta, también indirecta: no entiendo por qué…",
      porQueNo: ["\"Porque\" es causal (responde a la pregunta), no interrogativo.", "\"Porqué\" es un sustantivo (el porqué de algo) y va con artículo.", ""], concepto: "Por qué, porque y porqué" }
  ]
};

// Ejemplos oficiales de la guía (comprensión lectora y redacción indirecta), tomados de data/guia.js.
// Si la guía no da la clave (multirreactivo de las pp. 42-43), la clave es nuestra y se avisa.
if (typeof GUIA !== "undefined") {
  for (const g of GUIA.ejemplosOficiales.filter(x => x.seccion !== "disciplinar")) {
    const nuestra = g.respuestaGuia == null;
    LENGUAJE.preguntas.push({
      id: "lyc-" + g.id, area: 0, subarea: "LyC", tipo: "opcion", formato: g.formato, oficial: true, pagina: g.pagina,
      claveInferida: nuestra || undefined,
      caso: g.lectura ? GUIA.lecturas[g.lectura].titulo + "\n\n" + GUIA.lecturas[g.lectura].texto : undefined,
      enunciado: g.enunciado, opciones: g.opciones, correcta: nuestra ? g.claveInferida : g.respuestaGuia,
      explicacion: g.justificacion, porQueNo: g.porQueNo,
      concepto: (g.seccion === "comprension" ? "Comprensión lectora: " : "Redacción indirecta: ") + g.tema
    });
  }
}
