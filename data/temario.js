// Áreas y subáreas del EGEL Plus ISOFT (143 reactivos disciplinares).
// Los temas de cada subárea (con id, origen y página) están en data/guia.js.
const TEMARIO = [
  { id: 3, nombre: "Desarrollo de sistemas de software", corto: "Desarrollo", reactivos: 49, color: "desarrollo",
    subareas: [
      { id: "3.1", nombre: "Lenguajes de desarrollo", reactivos: 10 },
      { id: "3.2", nombre: "Paradigmas de programación", reactivos: 10 },
      { id: "3.3", nombre: "Entornos de desarrollo", reactivos: 10 },
      { id: "3.4", nombre: "Gestión de datos", reactivos: 9 },
      { id: "3.5", nombre: "Plataformas de desarrollo", reactivos: 10 }
    ] },
  { id: 2, nombre: "Diseño de sistemas de software", corto: "Diseño", reactivos: 33, color: "diseno",
    subareas: [
      { id: "2.1", nombre: "Diseño arquitectónico", reactivos: 10 },
      { id: "2.2", nombre: "Diseño de módulos, componentes y datos", reactivos: 16 },
      { id: "2.3", nombre: "Diseño de interfaces", reactivos: 7 }
    ] },
  { id: 1, nombre: "Análisis de sistemas de software", corto: "Análisis", reactivos: 31, color: "analisis",
    subareas: [
      { id: "1.1", nombre: "Tipos de requerimientos", reactivos: 12 },
      { id: "1.2", nombre: "Obtención, análisis, priorización y validación", reactivos: 9 },
      { id: "1.3", nombre: "Documentación de requerimientos", reactivos: 10 }
    ] },
  { id: 4, nombre: "Gestión de proyectos de software", corto: "Gestión", reactivos: 30, color: "gestion",
    subareas: [
      { id: "4.1", nombre: "Tiempos, costos, recursos humanos y riesgo", reactivos: 8 },
      { id: "4.2", nombre: "Calidad de software", reactivos: 10 },
      { id: "4.3", nombre: "Metodologías de desarrollo", reactivos: 12 }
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
