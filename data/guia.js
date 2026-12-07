// Base de conocimiento extraída de la Guía para el sustentante del EGEL Plus ISOFT (Ceneval, dic. 2026).
// El PDF no viaja con la app (docs/*.pdf está en .gitignore y .dockerignore); aquí solo hay resúmenes
// con nuestras palabras y los reactivos de ejemplo que la guía publica.
// REGLA: la guía NO publica temas finos por subárea (p. 13, nota 1). Cada tema lleva "origen":
//   "guia"     = textual o casi textual de la guía (con su página);
//   "inferido" = deducido por nosotros de la guía o de su bibliografía (con lo que lo respalda).
// Los ids de tema ("1.1.a") son los que usan el campo "fuente" de ejercicios y tarjetas.
const GUIA = {
  fuente: "Ceneval (2026). Guía para el sustentante del EGEL Plus ISOFT, diciembre 2026. 75 páginas.",

  // ---------- Estructura (pp. 8, 10, 11, 47, 52) ----------
  estructura: {
    reactivos: 203, disciplinar: 143, lenguaje: 60, piloto: "15% de reactivos piloto que no cuentan (p. 10)",
    sesiones: "Dos sesiones de 4 h 30 min el mismo día: 8:30-13:00 y 14:30-19:00; la segunda incluye Lenguaje y Comunicación (pp. 8, 47)",
    opciones: "Opción múltiple con tres opciones y una sola correcta, más multirreactivos (pp. 8, 38)",
    calculadora: "Se permite calculadora científica no programable, sin prestarla (p. 47)",
    calificacion: "Índice Ceneval de 700 a 1300: 1000-1149 Satisfactorio, 1150-1300 Sobresaliente. Cada área pesa según su número de reactivos y el modelo es compensatorio dentro de cada sección (pp. 52-53)",
    paginas: [8, 10, 11, 47, 52]
  },

  // ---------- Áreas y subáreas con reactivos (p. 11) ----------
  areas: [
    { id: 1, nombre: "Análisis de Sistemas de Software", reactivos: 31, pagina: 11,
      definicion: "Conceptos, técnicas y herramientas para identificar, validar, priorizar y documentar objetivos, límites y tipos de requerimientos del sistema (p. 11).",
      subareas: [
        { id: "1.1", nombre: "Tipos de requerimientos", reactivos: 12 },
        { id: "1.2", nombre: "Técnicas y herramientas para la obtención, análisis, priorización y validación de requerimientos", reactivos: 9 },
        { id: "1.3", nombre: "Técnicas y herramientas de documentación de requerimientos", reactivos: 10 }] },
    { id: 2, nombre: "Diseño de Sistemas de Software", reactivos: 33, pagina: 11,
      definicion: "Definir, validar y documentar el diseño del sistema: arquitectura, módulos, componentes, interfaces y datos, para guiar su construcción (p. 12).",
      subareas: [
        { id: "2.1", nombre: "Diseño arquitectónico de software", reactivos: 10 },
        { id: "2.2", nombre: "Diseño de módulos, componentes y de datos de software", reactivos: 16 },
        { id: "2.3", nombre: "Diseño de interfaces", reactivos: 7 }] },
    { id: 3, nombre: "Desarrollo de Sistemas de Software", reactivos: 49, pagina: 11,
      definicion: "Implementación, pruebas y despliegue con su documentación, usando arquitecturas y entornos de desarrollo que reflejen el diseño (p. 12).",
      subareas: [
        { id: "3.1", nombre: "Lenguajes de desarrollo de software", reactivos: 10 },
        { id: "3.2", nombre: "Paradigmas de programación", reactivos: 10 },
        { id: "3.3", nombre: "Entornos de desarrollo", reactivos: 10 },
        { id: "3.4", nombre: "Gestión de datos", reactivos: 9 },
        { id: "3.5", nombre: "Plataformas de desarrollo", reactivos: 10 }] },
    { id: 4, nombre: "Gestión de Proyectos de Software", reactivos: 30, pagina: 11,
      definicion: "Estimar y controlar tiempos, recursos humanos y costos con métricas, métodos o metodologías, equilibrando recursos, garantizando la calidad y reduciendo riesgos (p. 12).",
      subareas: [
        { id: "4.1", nombre: "Gestión de tiempos, costos, recursos humanos y de riesgo", reactivos: 8 },
        { id: "4.2", nombre: "Calidad de software", reactivos: 10 },
        { id: "4.3", nombre: "Metodologías de desarrollo", reactivos: 12 }] }
  ],

  // ---------- Descriptores de desempeño por área (2.4, pp. 14-15), en frases cortas ----------
  // "resumen" es la versión de una o dos frases que se manda al generador.
  descriptores: {
    1: { pagina: 14,
      satisfactorio: [
        { texto: "Comprende los tipos de requerimientos de un sistema de software", pagina: 14 },
        { texto: "Aplica técnicas y herramientas para obtener, analizar, dimensionar, priorizar, validar y documentar requerimientos", pagina: 14 }],
      sobresaliente: [
        { texto: "Interpreta requerimientos de calidad interna y restricciones administrativas", pagina: 14 },
        { texto: "Distingue completitud, correctitud y factibilidad de los requerimientos", pagina: 14 },
        { texto: "Implementa herramientas y técnicas para administrar requerimientos y gestionar riesgos", pagina: 14 }],
      resumen: "Comprender los tipos de requerimientos y aplicar técnicas para obtenerlos, dimensionarlos, priorizarlos, validarlos y documentarlos. En nivel alto: calidad interna, restricciones administrativas, completitud/correctitud/factibilidad y administración de requerimientos y riesgos." },
    2: { pagina: 14,
      satisfactorio: [
        { texto: "Interpreta y documenta requerimientos arquitectónicos de usuario y de restricciones", pagina: 14 },
        { texto: "Implementa métodos de diseño arquitectónico, de módulos, componentes y datos", pagina: 14 },
        { texto: "Esquematiza diseños de interfaz humano-computadora", pagina: 14 },
        { texto: "Distingue notaciones, herramientas y métodos de modelado de datos aplicando principios de diseño", pagina: 14 },
        { texto: "Determina casos de prueba para las interfaces", pagina: 14 }],
      sobresaliente: [
        { texto: "Interpreta requerimientos arquitectónicos de atributos de calidad", pagina: 14 },
        { texto: "Reconoce patrones de diseño y de usabilidad", pagina: 14 },
        { texto: "Representa el modelado de datos con un enfoque no relacional", pagina: 14 },
        { texto: "Implementa fragmentación y replicación de bases de datos centralizadas y distribuidas", pagina: 14 }],
      resumen: "Interpretar requerimientos arquitectónicos y aplicar métodos de diseño de arquitectura, módulos, componentes, datos e interfaces humano-computadora con sus casos de prueba. En nivel alto: atributos de calidad, patrones de diseño y usabilidad, datos no relacionales, fragmentación y replicación." },
    3: { pagina: 15,
      satisfactorio: [
        { texto: "Distingue entornos de desarrollo, paradigmas representativos y lenguajes de programación", pagina: 15 },
        { texto: "Usa datos primitivos y estructurados considerando su alcance y accesibilidad", pagina: 15 },
        { texto: "Elige herramientas por sus ventajas y desventajas para implementar software web o de escritorio", pagina: 15 },
        { texto: "Documenta las pruebas del sistema", pagina: 15 },
        { texto: "Aplica lenguajes de consulta en bases de datos relacionales", pagina: 15 }],
      sobresaliente: [
        { texto: "Aplica los paradigmas lógico y funcional", pagina: 15 },
        { texto: "Implementa aplicaciones móviles y embebidas", pagina: 15 },
        { texto: "Implementa fragmentación y replicación en bases de datos distribuidas", pagina: 15 },
        { texto: "Distingue lenguajes de consulta y tipos de datos (estructurados, semiestructurados y no estructurados) de bases no relacionales", pagina: 15 },
        { texto: "Emplea herramientas de validación del código fuente", pagina: 15 }],
      resumen: "Distinguir entornos, paradigmas y lenguajes; usar datos primitivos y estructurados; elegir herramientas para software web o de escritorio, documentar pruebas y usar SQL. En nivel alto: paradigmas lógico y funcional, móviles y embebidos, bases distribuidas y no relacionales, y validación del código." },
    4: { pagina: 15,
      satisfactorio: [
        { texto: "Realiza las estimaciones de un proyecto de software", pagina: 15 },
        { texto: "Determina métodos, técnicas, estándares y métricas para la gestión y la calidad del proyecto", pagina: 15 },
        { texto: "Considera metodologías, tiempo, costo, recursos humanos y riesgo", pagina: 15 }],
      sobresaliente: [
        { texto: "Valora métodos o estándares que garanticen la calidad del proceso y del producto", pagina: 15 },
        { texto: "Realiza análisis de viabilidad técnica infiriendo los tipos de riesgos", pagina: 15 }],
      resumen: "Estimar un proyecto y elegir métodos, estándares y métricas de gestión y calidad según la metodología, el tiempo, el costo, el personal y el riesgo. En nivel alto: calidad del proceso y del producto, y viabilidad técnica con sus riesgos." }
  },

  // ---------- Temas por subárea: 6 a 10 cada una ----------
  // respaldo: qué descriptor, ejemplo o libro de la bibliografía (2.5, pp. 16-20) lo sostiene.
  temasPorSubarea: {
    "1.1": [
      { id: "1.1.a", tema: "Atributos de calidad externa (desempeño, disponibilidad, usabilidad)", origen: "guia", pagina: 39, respaldo: "Ejemplo oficial 1 (p. 39); descriptor Satisfactorio de Análisis" },
      { id: "1.1.b", tema: "Requerimientos de calidad interna", origen: "guia", pagina: 14, respaldo: "Descriptor Sobresaliente de Análisis" },
      { id: "1.1.c", tema: "Restricciones administrativas y de implementación", origen: "guia", pagina: 14, respaldo: "Descriptor Sobresaliente de Análisis" },
      { id: "1.1.d", tema: "Requerimientos funcionales y no funcionales", origen: "inferido", respaldo: "Sommerville (2016); Wiegers y Hokanson (2023)" },
      { id: "1.1.e", tema: "Requerimientos de usuario y de sistema", origen: "inferido", respaldo: "Sommerville (2016)" },
      { id: "1.1.f", tema: "Requerimientos de dominio", origen: "inferido", respaldo: "Sommerville (2016)" },
      { id: "1.1.g", tema: "Características de calidad del modelo ISO/IEC 25010 (SQuaRE)", origen: "inferido", respaldo: "ISO/IEC 25002:2024" },
      { id: "1.1.h", tema: "No funcionales de producto, organizacionales y externos", origen: "inferido", respaldo: "Sommerville (2016)" }],
    "1.2": [
      { id: "1.2.a", tema: "Técnicas de obtención de requerimientos (entrevista, observación, talleres)", origen: "guia", pagina: 14, respaldo: "Descriptor Satisfactorio de Análisis" },
      { id: "1.2.b", tema: "Dimensionamiento de requerimientos (tamaño y esfuerzo)", origen: "guia", pagina: 14, respaldo: "Descriptor Satisfactorio de Análisis; Gómez (2014); Usman et al. (2015)" },
      { id: "1.2.c", tema: "Priorización de requerimientos (MoSCoW, Kano y otros métodos)", origen: "guia", pagina: 14, respaldo: "Descriptor Satisfactorio de Análisis; Hatton (2008)" },
      { id: "1.2.d", tema: "Validación: completitud, correctitud y factibilidad", origen: "guia", pagina: 14, respaldo: "Descriptores Satisfactorio y Sobresaliente de Análisis" },
      { id: "1.2.e", tema: "Administración de requerimientos y gestión de riesgos", origen: "guia", pagina: 14, respaldo: "Descriptor Sobresaliente de Análisis; Davis (2013)" },
      { id: "1.2.f", tema: "Proceso de ingeniería de requerimientos y negociación", origen: "inferido", respaldo: "Sommerville (2016); Wiegers y Hokanson (2023)" },
      { id: "1.2.g", tema: "Métodos de investigación de usuarios (UX)", origen: "inferido", respaldo: "Rohrer (2022)" }],
    "1.3": [
      { id: "1.3.a", tema: "Historias de usuario y criterios de aceptación", origen: "inferido", respaldo: "Visual-Paradigm (s.f.); Patton y Economy (2014)" },
      { id: "1.3.b", tema: "Casos de uso: diagrama y especificación", origen: "inferido", respaldo: "Booch, Rumbaugh y Jacobson (2005); Jacobson, Spencer y Bittner (2011)" },
      { id: "1.3.c", tema: "Trazabilidad de requerimientos", origen: "inferido", respaldo: "Wiegers y Hokanson (2023)" },
      { id: "1.3.d", tema: "Especificación (ERS) y características de un buen requerimiento", origen: "inferido", respaldo: "ISO/IEC/IEEE 29148:2018" },
      { id: "1.3.e", tema: "Mapeo de historias de usuario (story mapping)", origen: "inferido", respaldo: "Patton y Economy (2014)" },
      { id: "1.3.f", tema: "Modelado de requerimientos con SysML", origen: "inferido", respaldo: "SysML (s.f.)" }],
    "2.1": [
      { id: "2.1.a", tema: "Requerimientos arquitectónicos de usuario y de restricciones", origen: "guia", pagina: 14, respaldo: "Descriptor Satisfactorio de Diseño; Eeles (2001)" },
      { id: "2.1.b", tema: "Requerimientos arquitectónicos de atributos de calidad y sus tácticas", origen: "guia", pagina: 14, respaldo: "Descriptor Sobresaliente de Diseño; Bass, Clements y Kazman (2021)" },
      { id: "2.1.c", tema: "Métodos de diseño arquitectónico (por ejemplo, ADD)", origen: "guia", pagina: 14, respaldo: "Descriptor Satisfactorio de Diseño; Cervantes, Velasco-Elizondo y Castro (2016)" },
      { id: "2.1.d", tema: "Estilos y patrones arquitectónicos (capas, MVC, microservicios, eventos, tuberías y filtros)", origen: "inferido", respaldo: "Ingeno (2018); Suárez y Gutiérrez (2016)" },
      { id: "2.1.e", tema: "Modelo de vistas 4+1", origen: "inferido", respaldo: "Kruchten (1995)" },
      { id: "2.1.f", tema: "Documentación de arquitecturas (vistas, modelo C4)", origen: "inferido", respaldo: "Clements et al. (2010); Brown (2020)" },
      { id: "2.1.g", tema: "Evaluación de arquitecturas con ATAM", origen: "inferido", respaldo: "Blokdyk (2018)" }],
    "2.2": [
      { id: "2.2.a", tema: "Principios fundamentales de diseño: cohesión y acoplamiento", origen: "guia", pagina: 14, respaldo: "Descriptor Satisfactorio de Diseño; Pascual (2019)" },
      { id: "2.2.b", tema: "Diseño de módulos y componentes (interfaces provistas y requeridas)", origen: "guia", pagina: 14, respaldo: "Descriptor Satisfactorio de Diseño" },
      { id: "2.2.c", tema: "Patrones de diseño", origen: "guia", pagina: 14, respaldo: "Descriptor Sobresaliente de Diseño" },
      { id: "2.2.d", tema: "Principios SOLID", origen: "inferido", respaldo: "Parte de los principios fundamentales de diseño (descriptor, p. 14)" },
      { id: "2.2.e", tema: "Diagramas UML de clases y de secuencia", origen: "inferido", respaldo: "Booch, Rumbaugh y Jacobson (2005); Joyanes y Zahonero (2014)" },
      { id: "2.2.f", tema: "Notaciones y métodos para el modelado de datos (E-R y modelo relacional)", origen: "guia", pagina: 14, respaldo: "Descriptor Satisfactorio de Diseño; Date (2006); Harrington (2016)" },
      { id: "2.2.g", tema: "Normalización", origen: "inferido", respaldo: "Date (2006); Harrington (2016)" },
      { id: "2.2.h", tema: "Modelado de datos no relacional", origen: "guia", pagina: 14, respaldo: "Descriptor Sobresaliente de Diseño" },
      { id: "2.2.i", tema: "Fragmentación y replicación de bases de datos centralizadas y distribuidas", origen: "guia", pagina: 14, respaldo: "Descriptor Sobresaliente de Diseño; Ullman y Widom (2016)" }],
    "2.3": [
      { id: "2.3.a", tema: "Esquematizar diseños de interfaz humano-computadora (bocetos y wireframes)", origen: "guia", pagina: 14, respaldo: "Descriptor Satisfactorio de Diseño; Greenberg et al. (2012)" },
      { id: "2.3.b", tema: "Casos de prueba para interfaces (validaciones y escenarios de tarea)", origen: "guia", pagina: 14, respaldo: "Descriptor Satisfactorio de Diseño; McCloskey (2014)" },
      { id: "2.3.c", tema: "Patrones de usabilidad", origen: "guia", pagina: 14, respaldo: "Descriptor Sobresaliente de Diseño; Folmer, Gurp y Bosch (2003)" },
      { id: "2.3.d", tema: "Heurísticas de usabilidad de Nielsen", origen: "inferido", respaldo: "Nielsen (2024)" },
      { id: "2.3.e", tema: "Prototipos de baja y alta fidelidad", origen: "inferido", respaldo: "Pernice (2016)" },
      { id: "2.3.f", tema: "Accesibilidad (WCAG)", origen: "inferido", respaldo: "Jacko (2012)" },
      { id: "2.3.g", tema: "Diseño centrado en el usuario", origen: "inferido", respaldo: "Jacko (2012)" },
      { id: "2.3.h", tema: "Interfaces de voz: intenciones, enunciados y slots", origen: "inferido", respaldo: "Sweeting (2017)" }],
    "3.1": [
      { id: "3.1.a", tema: "Elegir el lenguaje de programación según el problema", origen: "guia", pagina: 40, respaldo: "Ejemplo oficial 3 (p. 40); descriptor Satisfactorio de Desarrollo; Francis (2022)" },
      { id: "3.1.b", tema: "Datos primitivos y estructurados: alcance y accesibilidad", origen: "guia", pagina: 15, respaldo: "Descriptor Satisfactorio de Desarrollo" },
      { id: "3.1.c", tema: "Tipado estático, dinámico y fuerte", origen: "inferido", respaldo: "Gabbrielli y Martini (2010); Francis (2022)" },
      { id: "3.1.d", tema: "Compilación, interpretación y máquinas virtuales", origen: "inferido", respaldo: "Gabbrielli y Martini (2010)" },
      { id: "3.1.e", tema: "Lenguajes del lado del cliente y del servidor (JavaScript, PHP)", origen: "inferido", respaldo: "Burets (2025)" },
      { id: "3.1.f", tema: "Manejo de memoria (apuntadores en C, recolector de basura)", origen: "inferido", respaldo: "Banahan, Brady y Doran (2010)" },
      { id: "3.1.g", tema: "Particularidades de Java", origen: "inferido", respaldo: "Dean y Dean (2009); Loy, Niemeyer y Leuck (2023)" },
      { id: "3.1.h", tema: "Estructuras de datos (pilas, colas, listas, árboles)", origen: "inferido", respaldo: "Martí-Oliet, Ortega y Verdejo (2013); Sánchez y Martínez (2013)" }],
    "3.2": [
      { id: "3.2.a", tema: "Paradigmas representativos (imperativo, declarativo, orientado a objetos, funcional, lógico)", origen: "guia", pagina: 15, respaldo: "Descriptor Satisfactorio de Desarrollo" },
      { id: "3.2.b", tema: "Paradigma lógico (hechos, reglas y consultas)", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Desarrollo; Gabbrielli y Martini (2010)" },
      { id: "3.2.c", tema: "Paradigma funcional (funciones puras, orden superior, recursión)", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Desarrollo; EcuRed (s.f.), Haskell" },
      { id: "3.2.d", tema: "Programación orientada a objetos", origen: "inferido", respaldo: "Dean y Dean (2009); Joyanes y Zahonero (2014)" },
      { id: "3.2.e", tema: "Programación orientada a eventos", origen: "inferido", respaldo: "Gabbrielli y Martini (2010)" },
      { id: "3.2.f", tema: "Programación concurrente", origen: "inferido", respaldo: "Gabbrielli y Martini (2010)" },
      { id: "3.2.g", tema: "Programación estructurada y lógica de programación", origen: "inferido", respaldo: "Herrera, Gutiérrez y Pulgarín (2017); Juganaru (2014)" }],
    "3.3": [
      { id: "3.3.a", tema: "Entornos de desarrollo: IDE, compilador y depurador", origen: "guia", pagina: 15, respaldo: "Descriptor Satisfactorio de Desarrollo" },
      { id: "3.3.b", tema: "Elegir herramientas de desarrollo por sus ventajas y desventajas", origen: "guia", pagina: 15, respaldo: "Descriptor Satisfactorio de Desarrollo; tabla de estudio (p. 45)" },
      { id: "3.3.c", tema: "Documentación de pruebas del sistema", origen: "guia", pagina: 15, respaldo: "Descriptor Satisfactorio de Desarrollo" },
      { id: "3.3.d", tema: "Herramientas de validación del código fuente (análisis estático, pruebas unitarias, cobertura)", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Desarrollo" },
      { id: "3.3.e", tema: "Control de versiones con Git", origen: "inferido", respaldo: "Entornos de desarrollo (descriptor, p. 15)" },
      { id: "3.3.f", tema: "Integración y entrega continuas (CI/CD)", origen: "inferido", respaldo: "Definición del Área 3: implementación, pruebas y despliegue (p. 12)" },
      { id: "3.3.g", tema: "Contenedores", origen: "inferido", respaldo: "Entornos de desarrollo (descriptor, p. 15)" },
      { id: "3.3.h", tema: "Listas de verificación para construir código", origen: "inferido", respaldo: "McConnell (s.f.), Code Complete checklists" }],
    "3.4": [
      { id: "3.4.a", tema: "Lenguaje estructurado de consulta (SQL) en bases de datos relacionales", origen: "guia", pagina: 15, respaldo: "Descriptor Satisfactorio de Desarrollo; Beaulieu (2020)" },
      { id: "3.4.b", tema: "Enfoques de replicación en bases de datos distribuidas", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Desarrollo; ejemplo oficial 2 (p. 40)" },
      { id: "3.4.c", tema: "Fragmentación en bases de datos distribuidas", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Desarrollo" },
      { id: "3.4.d", tema: "Datos estructurados, semiestructurados y no estructurados", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Desarrollo; Meier y Kaufmann (2019)" },
      { id: "3.4.e", tema: "Lenguajes de consulta de bases de datos no relacionales", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Desarrollo; Meier y Kaufmann (2019)" },
      { id: "3.4.f", tema: "Modelos NoSQL y consistencia (CAP, BASE)", origen: "inferido", respaldo: "Meier y Kaufmann (2019)" },
      { id: "3.4.g", tema: "Transacciones y propiedades ACID", origen: "inferido", respaldo: "Date (2001)" },
      { id: "3.4.h", tema: "Índices y vistas", origen: "inferido", respaldo: "Beaulieu (2020)" }],
    "3.5": [
      { id: "3.5.a", tema: "Implementación de software web o de escritorio", origen: "guia", pagina: 15, respaldo: "Descriptor Satisfactorio de Desarrollo" },
      { id: "3.5.b", tema: "Aplicaciones móviles (nativas, híbridas, multiplataforma, PWA)", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Desarrollo" },
      { id: "3.5.c", tema: "Aplicaciones embebidas", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Desarrollo" },
      { id: "3.5.d", tema: "Cómputo en la nube (IaaS, PaaS, SaaS)", origen: "inferido", respaldo: "Laudon y Laudon (2016)" },
      { id: "3.5.e", tema: "Despliegue del software", origen: "guia", pagina: 12, respaldo: "Definición del Área 3 (p. 12)" },
      { id: "3.5.f", tema: "Frameworks y bibliotecas de desarrollo", origen: "inferido", respaldo: "O'Hanlon (2019)" }],
    "4.1": [
      { id: "4.1.a", tema: "Estimaciones del proyecto (tamaño, esfuerzo y duración)", origen: "guia", pagina: 15, respaldo: "Descriptor Satisfactorio de Gestión; TenStep (2010); Kerzner (2022)" },
      { id: "4.1.b", tema: "Estimación de costos con COCOMO", origen: "inferido", respaldo: "Garita-González y Lizano-Madriz (2018)" },
      { id: "4.1.c", tema: "Puntos de función", origen: "inferido", respaldo: "Díaz y Robiolo (2014); Gómez (2014)" },
      { id: "4.1.d", tema: "Programación del proyecto: ruta crítica y holguras", origen: "inferido", respaldo: "Kerzner (2022); Campo, Campo y Raya (2013)" },
      { id: "4.1.e", tema: "Control con valor ganado (CPI, SPI)", origen: "inferido", respaldo: "PMI (2021), Guía del PMBOK" },
      { id: "4.1.f", tema: "Tipos de riesgos del proyecto y respuestas", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Gestión" },
      { id: "4.1.g", tema: "Análisis de viabilidad técnica", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Gestión" },
      { id: "4.1.h", tema: "Gestión de recursos humanos del proyecto", origen: "guia", pagina: 11, respaldo: "Nombre de la subárea (p. 11); PMI (2021)" },
      { id: "4.1.i", tema: "Estimación ágil (puntos de historia, planning poker)", origen: "inferido", respaldo: "Usman, Mendes y Börstler (2015)" }],
    "4.2": [
      { id: "4.2.a", tema: "Métodos y estándares de calidad del proceso y del producto (CMMI, ISO, SQA)", origen: "guia", pagina: 15, respaldo: "Descriptor Sobresaliente de Gestión; Arciniega (2017)" },
      { id: "4.2.b", tema: "Modelos de calidad por nivel de proceso, de producto y de uso", origen: "guia", pagina: 45, respaldo: "Tabla de estudio de la guía (p. 45); ISO/IEC 25002:2024" },
      { id: "4.2.c", tema: "Métricas de software", origen: "guia", pagina: 15, respaldo: "Descriptor Satisfactorio de Gestión" },
      { id: "4.2.d", tema: "Verificación y validación", origen: "inferido", respaldo: "Sánchez, Urban y Rodríguez (2012), SWEBOK" },
      { id: "4.2.e", tema: "Niveles y tipos de prueba", origen: "inferido", respaldo: "Pressman y Maxim (2020)" },
      { id: "4.2.f", tema: "Técnicas de caja negra y caja blanca", origen: "inferido", respaldo: "Pressman y Maxim (2020)" },
      { id: "4.2.g", tema: "Documentación técnica del software", origen: "inferido", respaldo: "Pavlenko (2024)" }],
    "4.3": [
      { id: "4.3.a", tema: "Marco de trabajo tradicional: orden de sus fases", origen: "guia", pagina: 41, respaldo: "Ejemplo oficial 4 (p. 41)" },
      { id: "4.3.b", tema: "Elegir la metodología según el contexto del proyecto", origen: "guia", pagina: 41, respaldo: "Ejemplo oficial 4 (p. 41); descriptor Satisfactorio de Gestión" },
      { id: "4.3.c", tema: "Scrum: roles, eventos y artefactos", origen: "inferido", respaldo: "Schwaber y Sutherland (2020)" },
      { id: "4.3.d", tema: "Programación extrema (XP)", origen: "inferido", respaldo: "Wells (2013)" },
      { id: "4.3.e", tema: "Proceso Unificado (RUP)", origen: "inferido", respaldo: "Booch, Rumbaugh y Jacobson (2008); Paredes et al. (2019)" },
      { id: "4.3.f", tema: "Modelos incremental, en espiral y de prototipos", origen: "inferido", respaldo: "Maida y Pacienzia (2015); Pressman y Maxim (2020)" },
      { id: "4.3.g", tema: "Kanban", origen: "inferido", respaldo: "García (2018)" },
      { id: "4.3.h", tema: "Métodos híbridos (XP, Scrum, OpenUP)", origen: "inferido", respaldo: "Gamboa-Carrascal y Rosado" }]
  },

  // ---------- Formatos de reactivo (3.1, pp. 38-39) ----------
  formatos: [
    { id: "directo", nombre: "Cuestionamiento directo", pagina: 39, como: "Un caso breve y una pregunta que pide una tarea concreta; tres opciones." },
    { id: "completamiento", nombre: "Completamiento", pagina: 39, como: "Una base con un hueco (\"El lenguaje que se debe utilizar es…\"); las opciones traen lo que lo llena." },
    { id: "ordenamiento", nombre: "Ordenamiento", pagina: 39, como: "Un criterio de orden y una lista numerada; cada opción es una secuencia distinta (\"4, 2, 1, 3, 5\")." },
    { id: "multirreactivo", nombre: "Multirreactivo", pagina: 38, como: "Un estímulo (texto, gráfica o mapa) y varias preguntas que se califican por separado; sobre todo en comprensión lectora." }
  ],

  // ---------- Reactivos de ejemplo de la guía (pp. 27-43) ----------
  // respuestaGuia: índice 0-2 cuando la guía da la clave; null cuando no la da.
  // En los disciplinarios la guía NO publica clave: "claveInferida" y "justificacion" son nuestras.
  ejemplosOficiales: [
    { id: "of-1", pagina: 39, seccion: "disciplinar", formato: "directo", subarea: "1.1", fuente: "1.1.a",
      caso: "Un restaurante que tiene varias sucursales requiere desarrollar una aplicación móvil dentro de la cual se necesita que, al realizar una búsqueda de los establecimientos, el tiempo de respuesta sea menor de 2 s para mostrar el resultado en pantalla y que esto represente 100% del tiempo al realizar la prueba con mil búsquedas.",
      enunciado: "¿A qué tipo de atributo de calidad externa pertenece ese requerimiento?",
      opciones: ["Disponibilidad", "Usabilidad", "Desempeño"], respuestaGuia: null, claveInferida: 2,
      justificacion: "Pide un tiempo de respuesta medido bajo carga: es desempeño (eficiencia de desempeño en ISO/IEC 25010)." },
    { id: "of-2", pagina: 40, seccion: "disciplinar", formato: "directo", subarea: "3.4", fuente: "3.4.b",
      caso: "Una institución bancaria se conecta a todas las sucursales que tiene en el país por medio de nodos que permiten la conexión permanente a internet; debido al nivel de criticidad de la información es importante que se encuentre actualizada y pueda ser consultada desde cualquier sucursal. Se debe considerar que la institución ha cubierto la licencia del sistema gestor de la base de datos Oracle 11g, ya que garantiza la seguridad y la disponibilidad de los datos.",
      enunciado: "¿Cuál es el enfoque de replicación que da solución a lo planteado?",
      opciones: ["Vistas materializadas", "Sincronía", "Multimaster"], respuestaGuia: null, claveInferida: 2,
      justificacion: "En Oracle, la replicación multimaestro mantiene copias completas y actualizables en todos los nodos, de modo que cada sucursal consulta datos al día. Las vistas materializadas son copias parciales que se refrescan cada cierto tiempo, y la sincronía es un modo de propagar cambios, no un enfoque de replicación." },
    { id: "of-3", pagina: 40, seccion: "disciplinar", formato: "completamiento", subarea: "3.1", fuente: "3.1.a",
      caso: "En un estudio de afecciones clínicas realizado en un hospital se encuentran datos numéricos y categóricos que se guardan en una base de datos. Se debe generar un reporte estadístico con base en los datos históricos, por lo que se necesita una aplicación capaz de adaptarse dinámicamente a los diversos tipos de datos.",
      enunciado: "El lenguaje de programación que se debe utilizar es…",
      opciones: ["C", "Python", "Java"], respuestaGuia: null, claveInferida: 1,
      justificacion: "Python tiene tipado dinámico (se adapta a datos numéricos y categóricos) y bibliotecas de estadística. C y Java tienen tipado estático y menos apoyo directo para análisis estadístico.",
      nota: "La guía escribe \"Phyton\"; aquí se corrigió la errata." },
    { id: "of-4", pagina: 41, seccion: "disciplinar", formato: "ordenamiento", subarea: "4.3", fuente: "4.3.a",
      caso: "El grupo de stakeholders de un proyecto de software de embarques internacionales especificó que el equipo del proyecto es grande e interdisciplinario y cuenta con la colaboración de especialistas, por lo que deberán implementarse procedimientos estrictos de control y la comunicación entre los participantes será formal y disciplinada. Adicionalmente, los requisitos han sido definidos con un nivel de acoplamiento alto, con mínima probabilidad de cambios.",
      enunciado: "Considerando lo anterior, determine el orden de aplicación del marco de trabajo tradicional para la administración del ciclo de vida del proyecto de software: 1. Generación de código y del software ejecutable · 2. Diseño de la arquitectura y de los componentes · 3. Pruebas unitarias, de integración y del sistema · 4. Estimación del esfuerzo necesario y programación de las actividades · 5. Entrega y retroalimentación",
      opciones: ["1, 2, 4, 3, 5", "2, 4, 1, 5, 3", "4, 2, 1, 3, 5"], respuestaGuia: null, claveInferida: 2,
      justificacion: "En cascada primero se planea (estimación y programación), luego se modela (diseño), se construye (código y pruebas) y al final se despliega (entrega y retroalimentación): 4, 2, 1, 3, 5." },

    { id: "of-cl-1", pagina: 28, seccion: "comprension", lectura: "transicion", formato: "completamiento", tema: "Identificación de información", ambito: "Estudio",
      enunciado: "En el texto, transición se refiere al paso de una etapa de _______ a una de _______.",
      opciones: ["interdependencia - autonomía", "emancipación - vida adulta", "niñez - madurez"], respuestaGuia: 0,
      justificacion: "El texto define la transición como cruzar la frontera entre la interdependencia con la generación anterior y la autonomía adulta.",
      porQueNo: ["", "La emancipación es parte del trayecto, no el punto de partida.", "El texto parte de la juventud, no de la niñez."] },
    { id: "of-cl-2", pagina: 29, seccion: "comprension", lectura: "transicion", formato: "directo", tema: "Interpretación", ambito: "Estudio",
      enunciado: "¿Cuál oración expresa la idea central del texto?",
      opciones: ["El paso obligado de la adolescencia a la vida adulta involucra la adquisición de autonomía, incluso en los jóvenes de la actualidad", "La tradicional transición a la adultez se modificó por factores económicos y sociales, lo cual afectó a las nuevas generaciones", "Actualmente, los jóvenes tardan más en arriesgarse a vivir solos porque se les presenta gran diversidad de posibilidades para el futuro"], respuestaGuia: 1,
      justificacion: "Engloba lo central: la transición cambió por factores económicos y sociales y afectó a una generación criticada.",
      porQueNo: ["El texto dice que ese paso único ya no ocurre así en estas generaciones.", "", "Es un aspecto parcial: el texto habla de una paradoja, con muchas posibilidades pero con factores que frenan la emancipación."] },
    { id: "of-cl-3", pagina: 30, seccion: "comprension", lectura: "transicion", formato: "directo", tema: "Evaluación de la forma y el contenido", ambito: "Estudio",
      enunciado: "¿Cuál situación ejemplifica lo mencionado en la reseña?",
      opciones: ["Un hombre de 22 años trabaja como vendedor en una tienda de videojuegos desde hace tres años, tiempo durante el cual lo han promovido dos veces, y volvió a la universidad", "Una mujer de 20 años trabaja desde hace un año en una empresa que le paga a la semana por las horas laboradas; esta cantidad varía constantemente porque ella no tiene contrato", "Un hombre de 30 años vive en casa de su hermano hace un año; trabaja temporalmente mientras ahorra; en ocho meses podrá irse a estudiar a otra ciudad"], respuestaGuia: 1,
      justificacion: "La precariedad y la inestabilidad laboral son las que la reseña asocia con la crisis que retrasa la transición.",
      porQueNo: ["Un trabajo estable con ascensos y estudios no coincide con la generación descrita.", "", "Vive acompañado, pero por un plan propio que no se relaciona con la crisis descrita."] },

    { id: "of-ri-1", pagina: 35, seccion: "redaccion", formato: "directo", tema: "Dimensión comunicativa", ambito: "Estudio",
      enunciado: "Un estudiante prepara la pregunta general del protocolo de investigación que presentará a su asesor de tesis. ¿Cuál de las siguientes redacciones es la que debe usar?",
      opciones: ["Justamente por todo este asunto del que hablé, quisiera hallar la información para responder la siguiente duda general: ¿cuáles son los motivos y las razones que provocan que los chicos de la escuela preparatoria Ignacio Manuel Altamirano del municipio de Zacatlán, en el estado de Puebla, dejen la escuela?", "Y pues por la situación que te acabamos de explicar, se nos hace interesante responder la siguiente pregunta central: ¿cuál es la motivación de los jóvenes de la prepa Ignacio Manuel Altamirano que está en el centro de Zacatlán, en Puebla, para dejar la escuela en este nivel educativo?", "Tomando en cuenta la problemática expuesta, en la presente investigación se plantea el siguiente cuestionamiento: ¿cuáles son las causas de la deserción escolar en los estudiantes de nivel medio superior de la preparatoria Ignacio Manuel Altamirano, del municipio de Zacatlán, en el estado de Puebla?"], respuestaGuia: 2,
      justificacion: "Usa registro formal y modo impersonal, propios de un protocolo de investigación.",
      porQueNo: ["Lenguaje coloquial con marcas de oralidad (\"justamente\", \"los chicos\", \"quisiera hallar\").", "Registro informal: segunda persona y expresiones como \"pues\" y \"se nos hace interesante\".", ""] },
    { id: "of-ri-2", pagina: 36, seccion: "redaccion", formato: "directo", tema: "Dimensión gramatical y semántica",
      enunciado: "Elija el enunciado que está correctamente escrito.",
      opciones: ["La chamarra y el pantalón los compraron en una tienda deportiva", "El zapato y la blusa blanca se dañaron y las tuvieron que reparar", "El vestido y las medias son negras; lucen elegantes"], respuestaGuia: 0,
      justificacion: "Dos sustantivos de distinto género se retoman con un pronombre en masculino plural (los).",
      porQueNo: ["", "Con elementos de distinto género el pronombre va en masculino plural, no \"las\".", "El adjetivo debe ir en masculino plural (negros); en femenino excluye al elemento masculino."] },
    { id: "of-ri-3", pagina: 37, seccion: "redaccion", formato: "directo", tema: "Dimensión ortográfica",
      enunciado: "Elija el enunciado con la acentuación correcta.",
      opciones: ["Traje mi computadora para trabajar en tú casa toda la tarde", "En mi humilde opinión, no sé si estás listo para dirigir el equipo", "Mí jefe se olvidó de el y no le trajo nada por su primer año de trabajo"], respuestaGuia: 1,
      justificacion: "\"Mi\" es posesivo (sin tilde) y \"sé\" es el verbo saber (con tilde).",
      porQueNo: ["\"Tu\" es posesivo (tu casa): no lleva tilde.", "", "\"Mi\" posesivo va sin tilde y \"él\" pronombre sí la lleva."] },

    { id: "of-mr-1", pagina: 43, seccion: "comprension", lectura: "siam", formato: "completamiento", tema: "Identificación de información",
      enunciado: "Elija la opción que complete los espacios en blanco: Primero murió _______, quien tuvo ______ hijos y luego ______, quien se casó con _______.",
      opciones: ["Chang - 11 - Eng - Adelaide", "Chang - 10 - Eng - Sarah", "Eng - 10 - Chang - Adelaide"], respuestaGuia: null, claveInferida: 1,
      justificacion: "Chang murió primero y tuvo 10 hijos con Adelaide; Eng murió después y estaba casado con Sarah.",
      porQueNo: ["Chang tuvo 10 hijos, no 11, y Eng se casó con Sarah, no con Adelaide.", "", "Primero murió Chang, no Eng."] },
    { id: "of-mr-2", pagina: 43, seccion: "comprension", lectura: "siam", formato: "directo", tema: "Interpretación",
      enunciado: "¿Por qué vivieron unidos 63 años?",
      opciones: ["Tenían temor de vivir separados y solos", "Se habían acostumbrado a estar juntos", "Ningún médico quiso separarlos"], respuestaGuia: null, claveInferida: 2,
      justificacion: "Cada médico respondió que no podía separarlos porque la operación era demasiado peligrosa.",
      porQueNo: ["Al contrario: pedían a cada médico que los separara.", "El texto dice que a veces discutían y querían separarse, no que estuvieran acostumbrados.", ""] },
    { id: "of-mr-3", pagina: 43, seccion: "comprension", lectura: "siam", formato: "completamiento", tema: "Interpretación",
      enunciado: "Con la frase \"matrimonios verdaderamente excepcionales\" el autor se refiere a que...",
      opciones: ["ambos fueron matrimonios largos y felices", "tuvieron muchos hijos, uno 10 y otro 11", "dividían el tiempo entre ambas familias"], respuestaGuia: null, claveInferida: 2,
      justificacion: "La frase sigue a la descripción de las uniones poco convencionales: cuatro días en cada casa. Que fueran largos y felices se introduce con \"sin embargo\", como contraste.",
      porQueNo: ["Que fueran largos y felices se presenta con \"sin embargo\", como contraste con lo excepcional.", "El número de hijos se da después y no explica por qué eran excepcionales.", ""] }
  ],
  // Textos de los ejemplos de comprensión lectora (reproducidos de la guía como parte de los reactivos de ejemplo).
  lecturas: {
    transicion: { pagina: 27, titulo: "Reseña de \"La transición de los jóvenes a la vida adulta\" (Hernández Prados, 2017)",
      texto: "La […] [transición] de los jóvenes a la vida adulta es un acto cada vez más complejo, diversificado y sujeto a las incertidumbres propias de sociedades altamente dinámicas y cambiantes. El cambio social acelerado resultante de los procesos de individualización y la desestandarización ha transformado el significado de las transiciones juveniles. Por transición se entiende ese espacio imaginario que se asocia al cruzar la frontera entre una etapa del desarrollo humano asociada a la interdependencia de la nueva generación con la generación precedente para dar el paso a la etapa adulta, comúnmente vinculada a la autonomía. De hecho durante mucho tiempo estas etapas se han presentado como dicotómicas o enfrentadas, otorgando una serie de mitos o etiquetas tanto a la juventud, denominándola etapa de rebeldía, supremacía del individualismo rozando casi el egoísmo, cargada de inmadurez […], como a la adultez, que por contraposición se considera sinónimo de responsabilidad, madurez, compromiso, lealtad.\n\nAsistimos a la ruptura del modelo tradicional funcional de transición en la que el ciclo vital mayoritariamente seguía una secuencia unidireccional y la incorporación de los jóvenes a la vida adulta era temprana y casi automática. Los jóvenes se encontraban con un itinerario claramente definido, con pocas alternativas, pero eficaz, pues garantizaba a los jóvenes la autonomía necesaria para vivir responsablemente una vida adulta. Actualmente, los jóvenes viven en un espacio y tiempo sobrecargado de estimulación y diversidad de posibilidades sobre las que construir su proyecto vital y asumir las responsabilidades de la vida adulta. Sin embargo, paradójicamente, los itinerarios interminables asociados a una sociedad en crisis retrasan la incorporación de los jóvenes en el mundo laboral y contribuyen a la tardía emancipación de los contextos familiares, algo tradicionalmente asociado a la vida adulta. Dado que la juventud se configura alrededor de una pluralidad de procesos que no siempre responden a una trayectoria unívoca, los autores definen las «transiciones» como situaciones formativas, laborales y familiares, reconociendo el modelo de conflictividad social y dando el paso al modelo biográfico de la transición a la vida adulta como el único plausible en la sociedad actual.\n\nEl libro es una aventura para el lector, invitándolo a comprender las dificultades actuales y el desgaste socioemocional de los jóvenes que conlleva el proceso de emancipación y transición a la vida adulta, así como sus efectos en el crecimiento y cohesión de la futura sociedad. Nos invita a conocer una generación injustamente estigmatizada por la opinión pública y los medios de comunicación de masas como la \"generación ni-ni\", \"generación adormecida\", \"generación Peter Pan\" o \"generación perdida\", y se transmite sutilmente la vulnerabilidad acrecentada por la recesión y la reducida cobertura institucional de los jóvenes españoles, además de sus historiales, marcados por la precariedad y la dependencia familiar, fruto de la crisis económica.\n\n[…] La investigación analiza en el colectivo de 16 a 34 años cómo las características sociodemográficas (género, la edad, el nivel de estudios y la procedencia) condicionan el proceso de tránsito a la vida adulta (abandonar el hogar familiar, formar una pareja o transitar de ciclos formativos a carreras profesionales estables), adoptando una metodología cuantitativa a través de recopilación e interpretación de datos de diferentes fuentes estadísticas nacionales y europeas." },
    siam: { pagina: 42, titulo: "Los gemelos de Siam (Heyer, 1990)",
      texto: "La joven madre está tendida en su cama. Acaba de dar a luz a unos gemelos. Está cansada pero feliz. La mujer que le ayuda de repente grita. \"¿Qué pasa?\" pregunta preocupada la madre. Levanta la cabeza para mirar a sus bebés y se suelta a llorar. Los bebés están unidos por el pecho y no pueden separarlos.\n\nEsto sucedió en Siam, nombre con el que se conocía antes a Tailandia, por el año de 1811. La madre nombró a sus bebés Chang y Eng. Ambos crecieron y llegaron a ser los más famosos gemelos siameses. Muchas personas venían de todo Siam para mirar curiosamente a los gemelos. Un día, cuando cumplieron 18 años, un estadounidense los vio. \"Puedo ganar dinero con estos gemelos\", pensó el hombre y les preguntó a Chang y a Eng \"¿qué dicen?, ¿se vienen conmigo a los Estados Unidos?\" Sin más, se fueron con el hombre. Nunca regresaron a Siam, ni volvieron a ver a su familia. […]\n\nAl poco tiempo de trasladarse a su nueva morada, los gemelos encontraron a dos hermanas. Sus nombres eran Adelaide y Sarah. Los gemelos se enamoraron de las hermanas. Chang se casó con Adelaide, y Eng se casó con Sarah. Las uniones eran poco convencionales, pues las mujeres vivían en casas separadas y los gemelos vivían con Adelaide durante cuatro días y después iban a la casa de Sarah a pasar otros cuatro días. Eran matrimonios verdaderamente excepcionales; sin embargo, fueron largos y muy felices. Chang y Adelaide tuvieron diez niños, y Eng y Sarah tuvieron once niños.\n\nLos gemelos […] no siempre estaban felices el uno con el otro. A veces discutían y dejaban de hablarse. A cada médico que aparecía le preguntaban \"¿nos podría separar?\" Y cada médico consultado les contestaba \"no puedo separarlos: la operación es demasiado peligrosa\". Así, los gemelos tuvieron que permanecer juntos.\n\nUna noche, cuando los gemelos tenían 63 años, Eng se despertó de repente. Miró a Chang que dormía a su lado sin moverse. Chang no respiraba. Eng gritó para pedir ayuda, y uno de sus hijos vino. \"El tío Chang está muerto\", le dijo el joven. \"Entonces yo moriré pronto\", le dijo Eng y comenzó a llorar. Dos horas después Eng murió. Durante 63 años los gemelos de Siam convivieron como uno solo. Al final, ellos también murieron como uno solo." }
  },

  // ---------- Lenguaje y Comunicación (2.6, pp. 21-37) ----------
  lenguajeComunicacion: {
    pagina: 21,
    queEvalua: "Dos habilidades transversales, no contenidos de la carrera ni memoria: comprensión lectora (30 reactivos) y redacción indirecta (30), en la que no se escribe sino que se elige el texto correcto (pp. 21-22).",
    comprension: {
      ambitos: [
        { nombre: "Estudio", reactivos: 12, generos: ["Reseña académica", "Artículo de investigación"] },
        { nombre: "Literario", reactivos: 12, generos: ["Cuento", "Ensayo literario"] },
        { nombre: "Participación social", reactivos: 6, generos: ["Convocatoria", "Nota informativa"] }],
      procesos: ["Identificación de información (evidente o no tan evidente)", "Interpretación (idea global o de un pasaje)", "Evaluación de la forma y el contenido (ejemplos plausibles, por qué el autor incluye algo)"],
      paginas: [21, 23] },
    redaccion: {
      ambitos: [
        { nombre: "Estudio", reactivos: 15, generos: ["Artículo de divulgación científica", "Protocolo de proyecto de investigación", "Reseña"] },
        { nombre: "Participación social", reactivos: 15, generos: ["Editorial de periódico", "Convocatoria", "Carta de exposición de motivos"] }],
      dimensiones: [
        "Comunicativa: que el género cumpla su propósito y el registro (formal, informal, especializado) convenga al receptor",
        "Gramatical y semántica: concordancia nominal y verbal; cohesión gramatical, léxico-semántica y con marcadores textuales",
        "Ortográfica: grafías, puntuación y acentuación según la norma académica"],
      nota: "Las preguntas se basan en la primera edición (2005) del Diccionario panhispánico de dudas (p. 34).",
      paginas: [21, 31, 32, 33, 34] },
    estrategias: [
      { texto: "Antes del examen, familiarízate con los géneros textuales de cada ámbito.", pagina: 26 },
      { texto: "Lee el texto completo y con calma antes de responder: muchos errores vienen de una lectura incompleta.", pagina: 26 },
      { texto: "Regresa al texto para ubicar la información, verificar tu comprensión o tu evaluación; ir y venir es lo que hacen los lectores expertos.", pagina: 26 },
      { texto: "Analiza qué tan plausible es cada opción: no hay respuestas parcialmente correctas; la elegida debe cubrir todo lo que se pide.", pagina: 26 },
      { texto: "Distingue el tipo de pregunta: identificar (¿quién hizo qué?), interpretar (¿de qué trata?, ¿qué significa esta parte?) o evaluar (¿qué ejemplo lo ilustra?, ¿por qué se incluyó?).", pagina: 26 },
      { texto: "En redacción no te piden definir reglas: repasa concordancia, mecanismos de cohesión y la norma ortográfica para reconocer el texto bien escrito.", pagina: 33 }]
  },

  // ---------- Recomendaciones de preparación (4, pp. 44-50) ----------
  recomendaciones: [
    { texto: "El examen mide razonamiento y aplicación, no memoria: estudiar solo de memoria no alcanza.", pagina: 44 },
    { texto: "Haz un plan con calendario, horarios y lugares de estudio.", pagina: 44 },
    { texto: "Revisa la estructura del examen y reconoce con honestidad tus áreas débiles.", pagina: 45 },
    { texto: "Haz una tabla de dificultades con una estrategia para cada una (por ejemplo, un mapa conceptual de modelos de calidad de proceso, producto y uso).", pagina: 45 },
    { texto: "Reparte el tiempo según el peso de cada área; no lo agotes en lo que menos dominas.", pagina: 45 },
    { texto: "Practica con la guía interactiva de Ceneval: https://guias-egel.ceneval.edu.mx/", pagina: 45 },
    { texto: "Ten a la mano tus fuentes y la bibliografía sugerida; no intentes leer todo lo que no leíste en años.", pagina: 46 },
    { texto: "Autoevalúa tu avance y cambia de estrategia si no funciona.", pagina: 46 },
    { texto: "Durante el examen contesta todas, marca las difíciles para volver y no te apresures a terminar.", pagina: 50 }
  ],

  // ---------- Bibliografía sugerida (2.5, pp. 16-20), abreviada ----------
  bibliografia: {
    1: ["Booch, Rumbaugh y Jacobson (2005). The unified modeling language user guide, 2a ed.",
      "Davis (2013). Just enough requirements management.",
      "Gómez (2014). Guía práctica de estimación y medición de proyectos software.",
      "Hatton (2008). Choosing the right prioritisation method. ASWEC '08.",
      "Kerzner (2022). Project management: A systems approach, 13a ed.",
      "McConnell (s.f.). Code complete checklist, 2a ed.",
      "Patton y Economy (2014). User story mapping.",
      "Pressman y Maxim (2020). Software engineering: A practitioner's approach, 9a ed.",
      "Rohrer (2022). When to use which user-experience research methods. Nielsen Norman Group.",
      "Sommerville (2016). Software engineering, 10a ed.",
      "SysML (s.f.). What is SysML?",
      "TenStep Latinoamérica (2010). Técnicas de estimación.",
      "Usman, Mendes y Börstler (2015). Effort estimation in agile software development. EASE '15.",
      "Visual-Paradigm (s.f.). What is user story?",
      "Wiegers y Hokanson (2023). Software requirements: Core practices for successful business analysis.",
      "Wong (2017). Análisis y requerimientos de software."],
    2: ["Blokdyk (2018). Architecture tradeoff analysis method.",
      "Brown (2020). Software architecture for developers, 2a ed.",
      "Cervantes, Velasco-Elizondo y Castro (2016). Arquitectura de software, conceptos y ciclo de desarrollo.",
      "Clements et al. (2010). Documenting software architectures: Views and beyond, 2a ed.",
      "Date (2006). Introducción a los sistemas de bases de datos, 7a ed.",
      "Folmer, Gurp y Bosch (2003). Scenario-based assessment of software architecture usability.",
      "Greenberg, Carpendale, Marquardt y Buxton (2012). Sketching user experiences: The workbook.",
      "Harrington (2016). Relational database design and implementation.",
      "Ingeno (2018). Software architect's handbook.",
      "Jacko (2012). Human computer interaction handbook, 3a ed.",
      "Jacobson, Spencer y Bittner (2011). Use-Case 2.0.",
      "Joyanes y Zahonero (2014). Programación en C, C++, Java y UML, 2a ed.",
      "Kruchten (1995). The \"4+1\" view model of software architecture. IEEE Software.",
      "McCloskey (2014). Turn user goals into task scenarios for usability testing. NN/g.",
      "Nielsen (2024). 10 usability heuristics for user interface design. NN/g.",
      "Pascual (2019). Acoplamiento y cohesión.",
      "Pernice (2016). UX prototypes: Low fidelity vs. high fidelity. NN/g.",
      "Suárez y Gutiérrez (2016). Tipificación de dominios de requerimientos para la aplicación de patrones arquitectónicos.",
      "Sweeting (2017). How utterances & slot samples affect intent-matching in Alexa skills.",
      "Ullman y Widom (2016). Introducción a los sistemas de bases de datos."],
    3: ["Burets (2025). PHP vs. JavaScript: A short comparison.",
      "Banahan, Brady y Doran (2010). The C Book.",
      "Beaulieu (2020). Learning SQL, 3a ed.",
      "Cane (2019). Programación para principiantes.",
      "Date (2001). Introducción a los sistemas de bases de datos, 7a ed.",
      "Dean y Dean (2009). Introducción a la programación con Java.",
      "EcuRed (s.f.). Lenguaje de programación Haskell.",
      "Francis (2022). Python vs other programming languages.",
      "Gabbrielli y Martini (2010). Programming languages: Principles and paradigms.",
      "Herrera, Gutiérrez y Pulgarín (2017). Introducción a la lógica de la programación.",
      "Juganaru (2014). Introducción a la programación.",
      "Laudon y Laudon (2016). Sistemas de información gerencial, 14a ed.",
      "Loy, Niemeyer y Leuck (2023). Learning Java, 5a ed.",
      "Martí-Oliet, Ortega y Verdejo (2013). Estructuras de datos y métodos algorítmicos, 2a ed.",
      "Meier y Kaufmann (2019). SQL & NoSQL databases.",
      "O'Hanlon (2019). Advanced TypeScript programming projects.",
      "Sánchez y Martínez (2013). Estructura de datos (IPN)."],
    4: ["Arciniega (2017). Normas y estándares de calidad para el desarrollo de software.",
      "Bass, Clements y Kazman (2021). Software architecture in practice, 4a ed.",
      "Boar (2001). The art of strategic planning for information technology.",
      "Booch, Rumbaugh y Jacobson (2008). El proceso unificado de desarrollo de software.",
      "Campo, Campo y Raya (2013). Gestión de proyectos.",
      "David (2017). Conceptos de administración estratégica, 15a ed.",
      "Díaz y Robiolo (2014). Método de estimación de costos de un producto de software web. ASSE.",
      "Eeles (2001). Capturing architectural requirements. IBM.",
      "Gamboa-Carrascal y Rosado. Diseño de un método ágil basado en XP, Scrum y OpenUP. Revista Ingenio.",
      "García (2018). Estudio comparativo de metodologías y herramientas para la gestión de proyectos de software.",
      "Garita-González y Lizano-Madriz (2018). Estimación de costo de software: aplicación pedagógica de COCOMO. Uniciencia.",
      "Maida y Pacienzia (2015). Metodologías de desarrollo de software.",
      "Paredes et al. (2019). Análisis de la metodología RUP con Django. Recimundo.",
      "Pavlenko (2024). Technical documentation in software development. AltexSoft.",
      "Sánchez, Urban y Rodríguez (2012). Ingeniería del software: un enfoque desde la guía SWEBOK.",
      "Schwaber y Sutherland (2020). La guía de Scrum.",
      "Wells (2013). Extreme Programming: A gentle introduction."],
    normativas: ["ISO/IEC 25002:2024. SQuaRE: Quality model overview and usage.",
      "ISO/IEC/IEEE 29148:2018. Life cycle processes: Requirements engineering.",
      "PMI (2021). Guía del PMBOK, 7a ed."],
    lenguaje: ["Alexopoulou (s.f.). El enfoque basado en los géneros textuales.",
      "Mecanismos de cohesión (esquema general). profedelengua.es",
      "RAE y ASALE (2005). Diccionario panhispánico de dudas, 1a ed.",
      "RAE y ASALE (2009). Nueva gramática de la lengua española.",
      "RAE (2010). Ortografía de la lengua española.",
      "RAE (2014). Diccionario de la lengua española, 23a ed."],
    paginas: [16, 17, 18, 19, 20, 34]
  }
};

// Ayudas de consulta (sin dependencias).
GUIA.tema = (id) => { const s = GUIA.temasPorSubarea[String(id).split(".").slice(0, 2).join(".")]; return (s && s.find(t => t.id === id)) || null; };
GUIA.temas = (subId) => GUIA.temasPorSubarea[subId] || [];
