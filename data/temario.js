// Áreas y subáreas del EGEL Plus ISOFT (143 reactivos disciplinares).
// Los temas de esta línea son el resumen viejo; los temas con id, origen y página están en data/guia.js.
const TEMARIO = [
  { id: 3, nombre: "Desarrollo de sistemas de software", corto: "Desarrollo", reactivos: 49, color: "desarrollo",
    subareas: [
      { id: "3.1", nombre: "Lenguajes de desarrollo", reactivos: 10, temas: "Elegir lenguaje según el problema (estadística, web, sistemas, datos), compilado frente a interpretado, tipado" },
      { id: "3.2", nombre: "Paradigmas de programación", reactivos: 10, temas: "Imperativo, orientado a objetos, funcional, lógico, concurrente, orientado a eventos" },
      { id: "3.3", nombre: "Entornos de desarrollo", reactivos: 10, temas: "IDE, depuración, Git y estrategias de ramas, integración y entrega continua, pruebas unitarias, contenedores" },
      { id: "3.4", nombre: "Gestión de datos", reactivos: 9, temas: "SQL y joins, transacciones ACID, índices, tipos de NoSQL, replicación y fragmentación, respaldos" },
      { id: "3.5", nombre: "Plataformas de desarrollo", reactivos: 10, temas: "Web, móvil nativa e híbrida, nube (IaaS, PaaS, SaaS), escritorio, embebidos, frameworks" }
    ] },
  { id: 2, nombre: "Diseño de sistemas de software", corto: "Diseño", reactivos: 33, color: "diseno",
    subareas: [
      { id: "2.1", nombre: "Diseño arquitectónico", reactivos: 10, temas: "Capas, cliente-servidor, MVC, microservicios, orientada a eventos, tuberías y filtros, tácticas por atributo de calidad, vistas 4+1" },
      { id: "2.2", nombre: "Diseño de módulos, componentes y datos", reactivos: 16, temas: "Cohesión y acoplamiento, SOLID, patrones GoF, diagramas UML de clases y secuencia, modelo entidad-relación, normalización (1FN a FNBC)" },
      { id: "2.3", nombre: "Diseño de interfaces", reactivos: 7, temas: "Heurísticas de usabilidad de Nielsen, diseño centrado en el usuario, accesibilidad WCAG, diseño de APIs REST" }
    ] },
  { id: 1, nombre: "Análisis de sistemas de software", corto: "Análisis", reactivos: 31, color: "analisis",
    subareas: [
      { id: "1.1", nombre: "Tipos de requerimientos", reactivos: 12, temas: "Funcionales y no funcionales, de usuario y de sistema, de dominio, atributos de calidad ISO/IEC 25010, restricciones" },
      { id: "1.2", nombre: "Obtención, análisis, priorización y validación", reactivos: 9, temas: "Entrevistas, observación, talleres JAD, prototipos, MoSCoW, Kano, revisiones y validación con prototipos" },
      { id: "1.3", nombre: "Documentación de requerimientos", reactivos: 10, temas: "ERS según ISO/IEC/IEEE 29148, casos de uso y su especificación, historias de usuario con criterios de aceptación, matriz de trazabilidad" }
    ] },
  { id: 4, nombre: "Gestión de proyectos de software", corto: "Gestión", reactivos: 30, color: "gestion",
    subareas: [
      { id: "4.1", nombre: "Tiempos, costos, recursos humanos y riesgo", reactivos: 8, temas: "Puntos de función, COCOMO, PERT y ruta crítica, valor ganado (CPI, SPI), matriz de riesgos y respuestas, RACI" },
      { id: "4.2", nombre: "Calidad de software", reactivos: 10, temas: "ISO/IEC 25010, CMMI, niveles y tipos de prueba, caja blanca y negra, verificación y validación, métricas como complejidad ciclomática" },
      { id: "4.3", nombre: "Metodologías de desarrollo", reactivos: 12, temas: "Cascada, incremental, espiral, prototipos, RUP, Scrum (roles, eventos y artefactos de la guía 2020), Kanban, XP, DevOps" }
    ] }
];

// Tipos de ejercicio. "recuerda" usa el banco de "opcion" con las opciones ocultas.
const TIPOS = [
  { id: "opcion", nombre: "Opción múltiple" },
  { id: "recuerda", nombre: "Recuerda primero" },
  { id: "ordenar", nombre: "Ordenar" },
  { id: "relacionar", nombre: "Relacionar" },
  { id: "error", nombre: "Encuentra el error" },
  { id: "tarjetas", nombre: "Tarjetas" }
];
