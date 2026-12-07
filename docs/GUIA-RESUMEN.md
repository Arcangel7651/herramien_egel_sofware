# Resumen de la guía oficial del EGEL Plus ISOFT

Resumen con nuestras palabras de la *Guía para el sustentante del EGEL Plus ISOFT* (Ceneval, diciembre 2026, 75 páginas). El PDF no está en el repositorio: se descarga de ceneval.edu.mx y se guarda como `docs/guia-egel-isoft-2026.pdf`. La versión que usa la app es `data/guia.js`.

> **Ojo:** la guía **no publica temas finos** por subárea (p. 13, nota 1: darlos sería revelar los reactivos). Publica subáreas, número de reactivos, descriptores de desempeño, ejemplos y bibliografía. Por eso cada tema de abajo dice si sale de la guía (**guía**, con página) o si lo **inferimos** nosotros a partir de un descriptor o de un libro de su bibliografía.

## Estructura del examen

- 203 reactivos: 143 de la sección disciplinar y 60 de Lenguaje y Comunicación (p. 10). Incluye 15% de reactivos piloto que no cuentan (p. 10).
- Opción múltiple con tres opciones y una sola correcta, más multirreactivos (pp. 8, 38).
- Dos sesiones de 4 h 30 min el mismo día: 8:30-13:00 y 14:30-19:00. Lenguaje y Comunicación va al final de la segunda (pp. 8, 47).
- Se permite calculadora científica no programable, sin prestarla (p. 47).
- Índice Ceneval de 700 a 1300 por área: 1000 es Satisfactorio y 1150 Sobresaliente. Cada área pesa según su número de reactivos y las áreas se compensan entre sí dentro de cada sección (pp. 52-53). Para el resultado global hay que alcanzar un mínimo en ambas secciones (p. 53).

| Área | Subárea | Reactivos |
|---|---|---|
| 1. Análisis de Sistemas de Software (31) | 1.1 Tipos de requerimientos | 12 |
|  | 1.2 Técnicas y herramientas para la obtención, análisis, priorización y validación de requerimientos | 9 |
|  | 1.3 Técnicas y herramientas de documentación de requerimientos | 10 |
| 2. Diseño de Sistemas de Software (33) | 2.1 Diseño arquitectónico de software | 10 |
|  | 2.2 Diseño de módulos, componentes y de datos de software | 16 |
|  | 2.3 Diseño de interfaces | 7 |
| 3. Desarrollo de Sistemas de Software (49) | 3.1 Lenguajes de desarrollo de software | 10 |
|  | 3.2 Paradigmas de programación | 10 |
|  | 3.3 Entornos de desarrollo | 10 |
|  | 3.4 Gestión de datos | 9 |
|  | 3.5 Plataformas de desarrollo | 10 |
| 4. Gestión de Proyectos de Software (30) | 4.1 Gestión de tiempos, costos, recursos humanos y de riesgo | 8 |
|  | 4.2 Calidad de software | 10 |
|  | 4.3 Metodologías de desarrollo | 12 |
| | **Total disciplinar** | **143** |

Fuente: tabla de la p. 11. Coincide con `data/temario.js`.

## Qué debe saber hacer quien sustenta (descriptores, pp. 14-15)

### 1. Análisis de Sistemas de Software

*Conceptos, técnicas y herramientas para identificar, validar, priorizar y documentar objetivos, límites y tipos de requerimientos del sistema (p. 11).*

**Satisfactorio**
- Comprende los tipos de requerimientos de un sistema de software (p. 14)
- Aplica técnicas y herramientas para obtener, analizar, dimensionar, priorizar, validar y documentar requerimientos (p. 14)

**Sobresaliente** (además de lo anterior)
- Interpreta requerimientos de calidad interna y restricciones administrativas (p. 14)
- Distingue completitud, correctitud y factibilidad de los requerimientos (p. 14)
- Implementa herramientas y técnicas para administrar requerimientos y gestionar riesgos (p. 14)

### 2. Diseño de Sistemas de Software

*Definir, validar y documentar el diseño del sistema: arquitectura, módulos, componentes, interfaces y datos, para guiar su construcción (p. 12).*

**Satisfactorio**
- Interpreta y documenta requerimientos arquitectónicos de usuario y de restricciones (p. 14)
- Implementa métodos de diseño arquitectónico, de módulos, componentes y datos (p. 14)
- Esquematiza diseños de interfaz humano-computadora (p. 14)
- Distingue notaciones, herramientas y métodos de modelado de datos aplicando principios de diseño (p. 14)
- Determina casos de prueba para las interfaces (p. 14)

**Sobresaliente** (además de lo anterior)
- Interpreta requerimientos arquitectónicos de atributos de calidad (p. 14)
- Reconoce patrones de diseño y de usabilidad (p. 14)
- Representa el modelado de datos con un enfoque no relacional (p. 14)
- Implementa fragmentación y replicación de bases de datos centralizadas y distribuidas (p. 14)

### 3. Desarrollo de Sistemas de Software

*Implementación, pruebas y despliegue con su documentación, usando arquitecturas y entornos de desarrollo que reflejen el diseño (p. 12).*

**Satisfactorio**
- Distingue entornos de desarrollo, paradigmas representativos y lenguajes de programación (p. 15)
- Usa datos primitivos y estructurados considerando su alcance y accesibilidad (p. 15)
- Elige herramientas por sus ventajas y desventajas para implementar software web o de escritorio (p. 15)
- Documenta las pruebas del sistema (p. 15)
- Aplica lenguajes de consulta en bases de datos relacionales (p. 15)

**Sobresaliente** (además de lo anterior)
- Aplica los paradigmas lógico y funcional (p. 15)
- Implementa aplicaciones móviles y embebidas (p. 15)
- Implementa fragmentación y replicación en bases de datos distribuidas (p. 15)
- Distingue lenguajes de consulta y tipos de datos (estructurados, semiestructurados y no estructurados) de bases no relacionales (p. 15)
- Emplea herramientas de validación del código fuente (p. 15)

### 4. Gestión de Proyectos de Software

*Estimar y controlar tiempos, recursos humanos y costos con métricas, métodos o metodologías, equilibrando recursos, garantizando la calidad y reduciendo riesgos (p. 12).*

**Satisfactorio**
- Realiza las estimaciones de un proyecto de software (p. 15)
- Determina métodos, técnicas, estándares y métricas para la gestión y la calidad del proyecto (p. 15)
- Considera metodologías, tiempo, costo, recursos humanos y riesgo (p. 15)

**Sobresaliente** (además de lo anterior)
- Valora métodos o estándares que garanticen la calidad del proceso y del producto (p. 15)
- Realiza análisis de viabilidad técnica infiriendo los tipos de riesgos (p. 15)

## Temas por subárea

Cada tema tiene un id (por ejemplo `2.2.c`) que usan los ejercicios en su campo `fuente`.

### 1.1 Tipos de requerimientos (12 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 1.1.a | Atributos de calidad externa (desempeño, disponibilidad, usabilidad) | guía, p. 39 | Ejemplo oficial 1 (p. 39); descriptor Satisfactorio de Análisis |
| 1.1.b | Requerimientos de calidad interna | guía, p. 14 | Descriptor Sobresaliente de Análisis |
| 1.1.c | Restricciones administrativas y de implementación | guía, p. 14 | Descriptor Sobresaliente de Análisis |
| 1.1.d | Requerimientos funcionales y no funcionales | inferido | Sommerville (2016); Wiegers y Hokanson (2023) |
| 1.1.e | Requerimientos de usuario y de sistema | inferido | Sommerville (2016) |
| 1.1.f | Requerimientos de dominio | inferido | Sommerville (2016) |
| 1.1.g | Características de calidad del modelo ISO/IEC 25010 (SQuaRE) | inferido | ISO/IEC 25002:2024 |
| 1.1.h | No funcionales de producto, organizacionales y externos | inferido | Sommerville (2016) |

### 1.2 Técnicas y herramientas para la obtención, análisis, priorización y validación de requerimientos (9 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 1.2.a | Técnicas de obtención de requerimientos (entrevista, observación, talleres) | guía, p. 14 | Descriptor Satisfactorio de Análisis |
| 1.2.b | Dimensionamiento de requerimientos (tamaño y esfuerzo) | guía, p. 14 | Descriptor Satisfactorio de Análisis; Gómez (2014); Usman et al. (2015) |
| 1.2.c | Priorización de requerimientos (MoSCoW, Kano y otros métodos) | guía, p. 14 | Descriptor Satisfactorio de Análisis; Hatton (2008) |
| 1.2.d | Validación: completitud, correctitud y factibilidad | guía, p. 14 | Descriptores Satisfactorio y Sobresaliente de Análisis |
| 1.2.e | Administración de requerimientos y gestión de riesgos | guía, p. 14 | Descriptor Sobresaliente de Análisis; Davis (2013) |
| 1.2.f | Proceso de ingeniería de requerimientos y negociación | inferido | Sommerville (2016); Wiegers y Hokanson (2023) |
| 1.2.g | Métodos de investigación de usuarios (UX) | inferido | Rohrer (2022) |

### 1.3 Técnicas y herramientas de documentación de requerimientos (10 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 1.3.a | Historias de usuario y criterios de aceptación | inferido | Visual-Paradigm (s.f.); Patton y Economy (2014) |
| 1.3.b | Casos de uso: diagrama y especificación | inferido | Booch, Rumbaugh y Jacobson (2005); Jacobson, Spencer y Bittner (2011) |
| 1.3.c | Trazabilidad de requerimientos | inferido | Wiegers y Hokanson (2023) |
| 1.3.d | Especificación (ERS) y características de un buen requerimiento | inferido | ISO/IEC/IEEE 29148:2018 |
| 1.3.e | Mapeo de historias de usuario (story mapping) | inferido | Patton y Economy (2014) |
| 1.3.f | Modelado de requerimientos con SysML | inferido | SysML (s.f.) |

### 2.1 Diseño arquitectónico de software (10 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 2.1.a | Requerimientos arquitectónicos de usuario y de restricciones | guía, p. 14 | Descriptor Satisfactorio de Diseño; Eeles (2001) |
| 2.1.b | Requerimientos arquitectónicos de atributos de calidad y sus tácticas | guía, p. 14 | Descriptor Sobresaliente de Diseño; Bass, Clements y Kazman (2021) |
| 2.1.c | Métodos de diseño arquitectónico (por ejemplo, ADD) | guía, p. 14 | Descriptor Satisfactorio de Diseño; Cervantes, Velasco-Elizondo y Castro (2016) |
| 2.1.d | Estilos y patrones arquitectónicos (capas, MVC, microservicios, eventos, tuberías y filtros) | inferido | Ingeno (2018); Suárez y Gutiérrez (2016) |
| 2.1.e | Modelo de vistas 4+1 | inferido | Kruchten (1995) |
| 2.1.f | Documentación de arquitecturas (vistas, modelo C4) | inferido | Clements et al. (2010); Brown (2020) |
| 2.1.g | Evaluación de arquitecturas con ATAM | inferido | Blokdyk (2018) |

### 2.2 Diseño de módulos, componentes y de datos de software (16 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 2.2.a | Principios fundamentales de diseño: cohesión y acoplamiento | guía, p. 14 | Descriptor Satisfactorio de Diseño; Pascual (2019) |
| 2.2.b | Diseño de módulos y componentes (interfaces provistas y requeridas) | guía, p. 14 | Descriptor Satisfactorio de Diseño |
| 2.2.c | Patrones de diseño | guía, p. 14 | Descriptor Sobresaliente de Diseño |
| 2.2.d | Principios SOLID | inferido | Parte de los principios fundamentales de diseño (descriptor, p. 14) |
| 2.2.e | Diagramas UML de clases y de secuencia | inferido | Booch, Rumbaugh y Jacobson (2005); Joyanes y Zahonero (2014) |
| 2.2.f | Notaciones y métodos para el modelado de datos (E-R y modelo relacional) | guía, p. 14 | Descriptor Satisfactorio de Diseño; Date (2006); Harrington (2016) |
| 2.2.g | Normalización | inferido | Date (2006); Harrington (2016) |
| 2.2.h | Modelado de datos no relacional | guía, p. 14 | Descriptor Sobresaliente de Diseño |
| 2.2.i | Fragmentación y replicación de bases de datos centralizadas y distribuidas | guía, p. 14 | Descriptor Sobresaliente de Diseño; Ullman y Widom (2016) |

### 2.3 Diseño de interfaces (7 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 2.3.a | Esquematizar diseños de interfaz humano-computadora (bocetos y wireframes) | guía, p. 14 | Descriptor Satisfactorio de Diseño; Greenberg et al. (2012) |
| 2.3.b | Casos de prueba para interfaces (escenarios de tarea) | guía, p. 14 | Descriptor Satisfactorio de Diseño; McCloskey (2014) |
| 2.3.c | Patrones de usabilidad | guía, p. 14 | Descriptor Sobresaliente de Diseño; Folmer, Gurp y Bosch (2003) |
| 2.3.d | Heurísticas de usabilidad de Nielsen | inferido | Nielsen (2024) |
| 2.3.e | Prototipos de baja y alta fidelidad | inferido | Pernice (2016) |
| 2.3.f | Accesibilidad (WCAG) | inferido | Jacko (2012) |
| 2.3.g | Diseño centrado en el usuario | inferido | Jacko (2012) |
| 2.3.h | Interfaces de voz: intenciones, enunciados y slots | inferido | Sweeting (2017) |

### 3.1 Lenguajes de desarrollo de software (10 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 3.1.a | Elegir el lenguaje de programación según el problema | guía, p. 40 | Ejemplo oficial 3 (p. 40); descriptor Satisfactorio de Desarrollo; Francis (2022) |
| 3.1.b | Datos primitivos y estructurados: alcance y accesibilidad | guía, p. 15 | Descriptor Satisfactorio de Desarrollo |
| 3.1.c | Tipado estático, dinámico y fuerte | inferido | Gabbrielli y Martini (2010); Francis (2022) |
| 3.1.d | Compilación, interpretación y máquinas virtuales | inferido | Gabbrielli y Martini (2010) |
| 3.1.e | Lenguajes del lado del cliente y del servidor (JavaScript, PHP) | inferido | Burets (2025) |
| 3.1.f | Manejo de memoria (apuntadores en C, recolector de basura) | inferido | Banahan, Brady y Doran (2010) |
| 3.1.g | Particularidades de Java | inferido | Dean y Dean (2009); Loy, Niemeyer y Leuck (2023) |
| 3.1.h | Estructuras de datos (pilas, colas, listas, árboles) | inferido | Martí-Oliet, Ortega y Verdejo (2013); Sánchez y Martínez (2013) |

### 3.2 Paradigmas de programación (10 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 3.2.a | Paradigmas representativos (imperativo, declarativo, orientado a objetos, funcional, lógico) | guía, p. 15 | Descriptor Satisfactorio de Desarrollo |
| 3.2.b | Paradigma lógico (hechos, reglas y consultas) | guía, p. 15 | Descriptor Sobresaliente de Desarrollo; Gabbrielli y Martini (2010) |
| 3.2.c | Paradigma funcional (funciones puras, orden superior, recursión) | guía, p. 15 | Descriptor Sobresaliente de Desarrollo; EcuRed (s.f.), Haskell |
| 3.2.d | Programación orientada a objetos | inferido | Dean y Dean (2009); Joyanes y Zahonero (2014) |
| 3.2.e | Programación orientada a eventos | inferido | Gabbrielli y Martini (2010) |
| 3.2.f | Programación concurrente | inferido | Gabbrielli y Martini (2010) |
| 3.2.g | Programación estructurada y lógica de programación | inferido | Herrera, Gutiérrez y Pulgarín (2017); Juganaru (2014) |

### 3.3 Entornos de desarrollo (10 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 3.3.a | Entornos de desarrollo: IDE, compilador y depurador | guía, p. 15 | Descriptor Satisfactorio de Desarrollo |
| 3.3.b | Elegir herramientas de desarrollo por sus ventajas y desventajas | guía, p. 15 | Descriptor Satisfactorio de Desarrollo; tabla de estudio (p. 45) |
| 3.3.c | Documentación de pruebas del sistema | guía, p. 15 | Descriptor Satisfactorio de Desarrollo |
| 3.3.d | Herramientas de validación del código fuente (análisis estático, pruebas unitarias, cobertura) | guía, p. 15 | Descriptor Sobresaliente de Desarrollo |
| 3.3.e | Control de versiones con Git | inferido | Entornos de desarrollo (descriptor, p. 15) |
| 3.3.f | Integración y entrega continuas (CI/CD) | inferido | Definición del Área 3: implementación, pruebas y despliegue (p. 12) |
| 3.3.g | Contenedores | inferido | Entornos de desarrollo (descriptor, p. 15) |
| 3.3.h | Listas de verificación para construir código | inferido | McConnell (s.f.), Code Complete checklists |

### 3.4 Gestión de datos (9 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 3.4.a | Lenguaje estructurado de consulta (SQL) en bases de datos relacionales | guía, p. 15 | Descriptor Satisfactorio de Desarrollo; Beaulieu (2020) |
| 3.4.b | Enfoques de replicación en bases de datos distribuidas | guía, p. 15 | Descriptor Sobresaliente de Desarrollo; ejemplo oficial 2 (p. 40) |
| 3.4.c | Fragmentación en bases de datos distribuidas | guía, p. 15 | Descriptor Sobresaliente de Desarrollo |
| 3.4.d | Datos estructurados, semiestructurados y no estructurados | guía, p. 15 | Descriptor Sobresaliente de Desarrollo; Meier y Kaufmann (2019) |
| 3.4.e | Lenguajes de consulta de bases de datos no relacionales | guía, p. 15 | Descriptor Sobresaliente de Desarrollo; Meier y Kaufmann (2019) |
| 3.4.f | Modelos NoSQL y consistencia (CAP, BASE) | inferido | Meier y Kaufmann (2019) |
| 3.4.g | Transacciones y propiedades ACID | inferido | Date (2001) |
| 3.4.h | Índices y vistas | inferido | Beaulieu (2020) |

### 3.5 Plataformas de desarrollo (10 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 3.5.a | Implementación de software web o de escritorio | guía, p. 15 | Descriptor Satisfactorio de Desarrollo |
| 3.5.b | Aplicaciones móviles (nativas, híbridas, multiplataforma, PWA) | guía, p. 15 | Descriptor Sobresaliente de Desarrollo |
| 3.5.c | Aplicaciones embebidas | guía, p. 15 | Descriptor Sobresaliente de Desarrollo |
| 3.5.d | Cómputo en la nube (IaaS, PaaS, SaaS) | inferido | Laudon y Laudon (2016) |
| 3.5.e | Despliegue del software | guía, p. 12 | Definición del Área 3 (p. 12) |
| 3.5.f | Frameworks y bibliotecas de desarrollo | inferido | O'Hanlon (2019) |

### 4.1 Gestión de tiempos, costos, recursos humanos y de riesgo (8 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 4.1.a | Estimaciones del proyecto (tamaño, esfuerzo y duración) | guía, p. 15 | Descriptor Satisfactorio de Gestión; TenStep (2010); Kerzner (2022) |
| 4.1.b | Estimación de costos con COCOMO | inferido | Garita-González y Lizano-Madriz (2018) |
| 4.1.c | Puntos de función | inferido | Díaz y Robiolo (2014); Gómez (2014) |
| 4.1.d | Programación del proyecto: ruta crítica y holguras | inferido | Kerzner (2022); Campo, Campo y Raya (2013) |
| 4.1.e | Control con valor ganado (CPI, SPI) | inferido | PMI (2021), Guía del PMBOK |
| 4.1.f | Tipos de riesgos del proyecto y respuestas | guía, p. 15 | Descriptor Sobresaliente de Gestión |
| 4.1.g | Análisis de viabilidad técnica | guía, p. 15 | Descriptor Sobresaliente de Gestión |
| 4.1.h | Gestión de recursos humanos del proyecto | guía, p. 11 | Nombre de la subárea (p. 11); PMI (2021) |
| 4.1.i | Estimación ágil (puntos de historia, planning poker) | inferido | Usman, Mendes y Börstler (2015) |

### 4.2 Calidad de software (10 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 4.2.a | Métodos y estándares de calidad del proceso y del producto (CMMI, ISO, SQA) | guía, p. 15 | Descriptor Sobresaliente de Gestión; Arciniega (2017) |
| 4.2.b | Modelos de calidad por nivel de proceso, de producto y de uso | guía, p. 45 | Tabla de estudio de la guía (p. 45); ISO/IEC 25002:2024 |
| 4.2.c | Métricas de software | guía, p. 15 | Descriptor Satisfactorio de Gestión |
| 4.2.d | Verificación y validación | inferido | Sánchez, Urban y Rodríguez (2012), SWEBOK |
| 4.2.e | Niveles y tipos de prueba | inferido | Pressman y Maxim (2020) |
| 4.2.f | Técnicas de caja negra y caja blanca | inferido | Pressman y Maxim (2020) |
| 4.2.g | Documentación técnica del software | inferido | Pavlenko (2024) |

### 4.3 Metodologías de desarrollo (12 reactivos)

| Id | Tema | Origen | Respaldo |
|---|---|---|---|
| 4.3.a | Marco de trabajo tradicional: orden de sus fases | guía, p. 41 | Ejemplo oficial 4 (p. 41) |
| 4.3.b | Elegir la metodología según el contexto del proyecto | guía, p. 41 | Ejemplo oficial 4 (p. 41); descriptor Satisfactorio de Gestión |
| 4.3.c | Scrum: roles, eventos y artefactos | inferido | Schwaber y Sutherland (2020) |
| 4.3.d | Programación extrema (XP) | inferido | Wells (2013) |
| 4.3.e | Proceso Unificado (RUP) | inferido | Booch, Rumbaugh y Jacobson (2008); Paredes et al. (2019) |
| 4.3.f | Modelos incremental, en espiral y de prototipos | inferido | Maida y Pacienzia (2015); Pressman y Maxim (2020) |
| 4.3.g | Kanban | inferido | García (2018) |
| 4.3.h | Métodos híbridos (XP, Scrum, OpenUP) | inferido | Gamboa-Carrascal y Rosado |

En total: 106 temas, 47 salidos de la guía y 59 inferidos.

## Formatos de reactivo (pp. 38-39)

- **Cuestionamiento directo** (p. 39): Un caso breve y una pregunta que pide una tarea concreta; tres opciones.
- **Completamiento** (p. 39): Una base con un hueco ("El lenguaje que se debe utilizar es…"); las opciones traen lo que lo llena.
- **Ordenamiento** (p. 39): Un criterio de orden y una lista numerada; cada opción es una secuencia distinta ("4, 2, 1, 3, 5").
- **Multirreactivo** (p. 38): Un estímulo (texto, gráfica o mapa) y varias preguntas que se califican por separado; sobre todo en comprensión lectora.

## Reactivos de ejemplo de la guía

Se copian tal cual porque son reactivos de ejemplo. En los cuatro disciplinarios la guía **no da la respuesta**: la clave y su justificación son nuestras. En los de Lenguaje y Comunicación la guía sí argumenta cada opción (aquí va resumida), salvo en el multirreactivo de las pp. 42-43.

### of-1 (p. 39) · Disciplinar · 1.1 · directo

Un restaurante que tiene varias sucursales requiere desarrollar una aplicación móvil dentro de la cual se necesita que, al realizar una búsqueda de los establecimientos, el tiempo de respuesta sea menor de 2 s para mostrar el resultado en pantalla y que esto represente 100% del tiempo al realizar la prueba con mil búsquedas.

¿A qué tipo de atributo de calidad externa pertenece ese requerimiento?

A) Disponibilidad  
B) Usabilidad  
C) Desempeño  

**Clave inferida (la guía no la da):** C. Pide un tiempo de respuesta medido bajo carga: es desempeño (eficiencia de desempeño en ISO/IEC 25010).

### of-2 (p. 40) · Disciplinar · 3.4 · directo

Una institución bancaria se conecta a todas las sucursales que tiene en el país por medio de nodos que permiten la conexión permanente a internet; debido al nivel de criticidad de la información es importante que se encuentre actualizada y pueda ser consultada desde cualquier sucursal. Se debe considerar que la institución ha cubierto la licencia del sistema gestor de la base de datos Oracle 11g, ya que garantiza la seguridad y la disponibilidad de los datos.

¿Cuál es el enfoque de replicación que da solución a lo planteado?

A) Vistas materializadas  
B) Sincronía  
C) Multimaster  

**Clave inferida (la guía no la da):** C. En Oracle, la replicación multimaestro mantiene copias completas y actualizables en todos los nodos, de modo que cada sucursal consulta datos al día. Las vistas materializadas son copias parciales que se refrescan cada cierto tiempo, y la sincronía es un modo de propagar cambios, no un enfoque de replicación.

### of-3 (p. 40) · Disciplinar · 3.1 · completamiento

En un estudio de afecciones clínicas realizado en un hospital se encuentran datos numéricos y categóricos que se guardan en una base de datos. Se debe generar un reporte estadístico con base en los datos históricos, por lo que se necesita una aplicación capaz de adaptarse dinámicamente a los diversos tipos de datos.

El lenguaje de programación que se debe utilizar es…

A) C  
B) Python  
C) Java  

**Clave inferida (la guía no la da):** B. Python tiene tipado dinámico (se adapta a datos numéricos y categóricos) y bibliotecas de estadística. C y Java tienen tipado estático y menos apoyo directo para análisis estadístico.

*La guía escribe "Phyton"; aquí se corrigió la errata.*

### of-4 (p. 41) · Disciplinar · 4.3 · ordenamiento

El grupo de stakeholders de un proyecto de software de embarques internacionales especificó que el equipo del proyecto es grande e interdisciplinario y cuenta con la colaboración de especialistas, por lo que deberán implementarse procedimientos estrictos de control y la comunicación entre los participantes será formal y disciplinada. Adicionalmente, los requisitos han sido definidos con un nivel de acoplamiento alto, con mínima probabilidad de cambios.

Considerando lo anterior, determine el orden de aplicación del marco de trabajo tradicional para la administración del ciclo de vida del proyecto de software: 1. Generación de código y del software ejecutable · 2. Diseño de la arquitectura y de los componentes · 3. Pruebas unitarias, de integración y del sistema · 4. Estimación del esfuerzo necesario y programación de las actividades · 5. Entrega y retroalimentación

A) 1, 2, 4, 3, 5  
B) 2, 4, 1, 5, 3  
C) 4, 2, 1, 3, 5  

**Clave inferida (la guía no la da):** C. En cascada primero se planea (estimación y programación), luego se modela (diseño), se construye (código y pruebas) y al final se despliega (entrega y retroalimentación): 4, 2, 1, 3, 5.

### of-cl-1 (p. 28) · Comprensión lectora · Identificación de información

*Sobre el texto: Reseña de "La transición de los jóvenes a la vida adulta" (Hernández Prados, 2017), p. 27.*

En el texto, transición se refiere al paso de una etapa de _______ a una de _______.

A) interdependencia - autonomía  
B) emancipación - vida adulta  
C) niñez - madurez  

**Respuesta de la guía:** A. El texto define la transición como cruzar la frontera entre la interdependencia con la generación anterior y la autonomía adulta.

### of-cl-2 (p. 29) · Comprensión lectora · Interpretación

*Sobre el texto: Reseña de "La transición de los jóvenes a la vida adulta" (Hernández Prados, 2017), p. 27.*

¿Cuál oración expresa la idea central del texto?

A) El paso obligado de la adolescencia a la vida adulta involucra la adquisición de autonomía, incluso en los jóvenes de la actualidad  
B) La tradicional transición a la adultez se modificó por factores económicos y sociales, lo cual afectó a las nuevas generaciones  
C) Actualmente, los jóvenes tardan más en arriesgarse a vivir solos porque se les presenta gran diversidad de posibilidades para el futuro  

**Respuesta de la guía:** B. Engloba lo central: la transición cambió por factores económicos y sociales y afectó a una generación criticada.

### of-cl-3 (p. 30) · Comprensión lectora · Evaluación de la forma y el contenido

*Sobre el texto: Reseña de "La transición de los jóvenes a la vida adulta" (Hernández Prados, 2017), p. 27.*

¿Cuál situación ejemplifica lo mencionado en la reseña?

A) Un hombre de 22 años trabaja como vendedor en una tienda de videojuegos desde hace tres años, tiempo durante el cual lo han promovido dos veces, y volvió a la universidad  
B) Una mujer de 20 años trabaja desde hace un año en una empresa que le paga a la semana por las horas laboradas; esta cantidad varía constantemente porque ella no tiene contrato  
C) Un hombre de 30 años vive en casa de su hermano hace un año; trabaja temporalmente mientras ahorra; en ocho meses podrá irse a estudiar a otra ciudad  

**Respuesta de la guía:** B. La precariedad y la inestabilidad laboral son las que la reseña asocia con la crisis que retrasa la transición.

### of-ri-1 (p. 35) · Redacción indirecta · Dimensión comunicativa

Un estudiante prepara la pregunta general del protocolo de investigación que presentará a su asesor de tesis. ¿Cuál de las siguientes redacciones es la que debe usar?

A) Justamente por todo este asunto del que hablé, quisiera hallar la información para responder la siguiente duda general: ¿cuáles son los motivos y las razones que provocan que los chicos de la escuela preparatoria Ignacio Manuel Altamirano del municipio de Zacatlán, en el estado de Puebla, dejen la escuela?  
B) Y pues por la situación que te acabamos de explicar, se nos hace interesante responder la siguiente pregunta central: ¿cuál es la motivación de los jóvenes de la prepa Ignacio Manuel Altamirano que está en el centro de Zacatlán, en Puebla, para dejar la escuela en este nivel educativo?  
C) Tomando en cuenta la problemática expuesta, en la presente investigación se plantea el siguiente cuestionamiento: ¿cuáles son las causas de la deserción escolar en los estudiantes de nivel medio superior de la preparatoria Ignacio Manuel Altamirano, del municipio de Zacatlán, en el estado de Puebla?  

**Respuesta de la guía:** C. Usa registro formal y modo impersonal, propios de un protocolo de investigación.

### of-ri-2 (p. 36) · Redacción indirecta · Dimensión gramatical y semántica

Elija el enunciado que está correctamente escrito.

A) La chamarra y el pantalón los compraron en una tienda deportiva  
B) El zapato y la blusa blanca se dañaron y las tuvieron que reparar  
C) El vestido y las medias son negras; lucen elegantes  

**Respuesta de la guía:** A. Dos sustantivos de distinto género se retoman con un pronombre en masculino plural (los).

### of-ri-3 (p. 37) · Redacción indirecta · Dimensión ortográfica

Elija el enunciado con la acentuación correcta.

A) Traje mi computadora para trabajar en tú casa toda la tarde  
B) En mi humilde opinión, no sé si estás listo para dirigir el equipo  
C) Mí jefe se olvidó de el y no le trajo nada por su primer año de trabajo  

**Respuesta de la guía:** B. "Mi" es posesivo (sin tilde) y "sé" es el verbo saber (con tilde).

### of-mr-1 (p. 43) · Comprensión lectora · Identificación de información

*Sobre el texto: Los gemelos de Siam (Heyer, 1990), p. 42.*

Elija la opción que complete los espacios en blanco: Primero murió _______, quien tuvo ______ hijos y luego ______, quien se casó con _______.

A) Chang - 11 - Eng - Adelaide  
B) Chang - 10 - Eng - Sarah  
C) Eng - 10 - Chang - Adelaide  

**Clave inferida (la guía no la da):** B. Chang murió primero y tuvo 10 hijos con Adelaide; Eng murió después y estaba casado con Sarah.

### of-mr-2 (p. 43) · Comprensión lectora · Interpretación

*Sobre el texto: Los gemelos de Siam (Heyer, 1990), p. 42.*

¿Por qué vivieron unidos 63 años?

A) Tenían temor de vivir separados y solos  
B) Se habían acostumbrado a estar juntos  
C) Ningún médico quiso separarlos  

**Clave inferida (la guía no la da):** C. Cada médico respondió que no podía separarlos porque la operación era demasiado peligrosa.

### of-mr-3 (p. 43) · Comprensión lectora · Interpretación

*Sobre el texto: Los gemelos de Siam (Heyer, 1990), p. 42.*

Con la frase "matrimonios verdaderamente excepcionales" el autor se refiere a que...

A) ambos fueron matrimonios largos y felices  
B) tuvieron muchos hijos, uno 10 y otro 11  
C) dividían el tiempo entre ambas familias  

**Clave inferida (la guía no la da):** C. La frase sigue a la descripción de las uniones poco convencionales: cuatro días en cada casa. Que fueran largos y felices se introduce con "sin embargo", como contraste.

## Lenguaje y Comunicación (pp. 21-37)

Dos habilidades transversales, no contenidos de la carrera ni memoria: comprensión lectora (30 reactivos) y redacción indirecta (30), en la que no se escribe sino que se elige el texto correcto (pp. 21-22).

**Comprensión lectora** (30 reactivos)
- Ámbito Estudio (12): Reseña académica, Artículo de investigación
- Ámbito Literario (12): Cuento, Ensayo literario
- Ámbito Participación social (6): Convocatoria, Nota informativa

Procesos que se evalúan en cada texto:
- Identificación de información (evidente o no tan evidente)
- Interpretación (idea global o de un pasaje)
- Evaluación de la forma y el contenido (ejemplos plausibles, por qué el autor incluye algo)

**Redacción indirecta** (30 reactivos)
- Ámbito Estudio (15): Artículo de divulgación científica, Protocolo de proyecto de investigación, Reseña
- Ámbito Participación social (15): Editorial de periódico, Convocatoria, Carta de exposición de motivos

Dimensiones:
- Comunicativa: que el género cumpla su propósito y el registro (formal, informal, especializado) convenga al receptor
- Gramatical y semántica: concordancia nominal y verbal; cohesión gramatical, léxico-semántica y con marcadores textuales
- Ortográfica: grafías, puntuación y acentuación según la norma académica

Las preguntas se basan en la primera edición (2005) del Diccionario panhispánico de dudas (p. 34).

**Estrategias que da la guía**
- Antes del examen, familiarízate con los géneros textuales de cada ámbito. (p. 26)
- Lee el texto completo y con calma antes de responder: muchos errores vienen de una lectura incompleta. (p. 26)
- Regresa al texto para ubicar la información, verificar tu comprensión o tu evaluación; ir y venir es lo que hacen los lectores expertos. (p. 26)
- Analiza qué tan plausible es cada opción: no hay respuestas parcialmente correctas; la elegida debe cubrir todo lo que se pide. (p. 26)
- Distingue el tipo de pregunta: identificar (¿quién hizo qué?), interpretar (¿de qué trata?, ¿qué significa esta parte?) o evaluar (¿qué ejemplo lo ilustra?, ¿por qué se incluyó?). (p. 26)
- En redacción no te piden definir reglas: repasa concordancia, mecanismos de cohesión y la norma ortográfica para reconocer el texto bien escrito. (p. 33)

## Recomendaciones de preparación (pp. 44-50)

- El examen mide razonamiento y aplicación, no memoria: estudiar solo de memoria no alcanza. (p. 44)
- Haz un plan con calendario, horarios y lugares de estudio. (p. 44)
- Revisa la estructura del examen y reconoce con honestidad tus áreas débiles. (p. 45)
- Haz una tabla de dificultades con una estrategia para cada una (por ejemplo, un mapa conceptual de modelos de calidad de proceso, producto y uso). (p. 45)
- Reparte el tiempo según el peso de cada área; no lo agotes en lo que menos dominas. (p. 45)
- Practica con la guía interactiva de Ceneval: https://guias-egel.ceneval.edu.mx/ (p. 45)
- Ten a la mano tus fuentes y la bibliografía sugerida; no intentes leer todo lo que no leíste en años. (p. 46)
- Autoevalúa tu avance y cambia de estrategia si no funciona. (p. 46)
- Durante el examen contesta todas, marca las difíciles para volver y no te apresures a terminar. (p. 50)

## Bibliografía sugerida (pp. 16-20 y 34)

**Área 1. Análisis**

- Booch, Rumbaugh y Jacobson (2005). The unified modeling language user guide, 2a ed.
- Davis (2013). Just enough requirements management.
- Gómez (2014). Guía práctica de estimación y medición de proyectos software.
- Hatton (2008). Choosing the right prioritisation method. ASWEC '08.
- Kerzner (2022). Project management: A systems approach, 13a ed.
- McConnell (s.f.). Code complete checklist, 2a ed.
- Patton y Economy (2014). User story mapping.
- Pressman y Maxim (2020). Software engineering: A practitioner's approach, 9a ed.
- Rohrer (2022). When to use which user-experience research methods. Nielsen Norman Group.
- Sommerville (2016). Software engineering, 10a ed.
- SysML (s.f.). What is SysML?
- TenStep Latinoamérica (2010). Técnicas de estimación.
- Usman, Mendes y Börstler (2015). Effort estimation in agile software development. EASE '15.
- Visual-Paradigm (s.f.). What is user story?
- Wiegers y Hokanson (2023). Software requirements: Core practices for successful business analysis.
- Wong (2017). Análisis y requerimientos de software.

**Área 2. Diseño**

- Blokdyk (2018). Architecture tradeoff analysis method.
- Brown (2020). Software architecture for developers, 2a ed.
- Cervantes, Velasco-Elizondo y Castro (2016). Arquitectura de software, conceptos y ciclo de desarrollo.
- Clements et al. (2010). Documenting software architectures: Views and beyond, 2a ed.
- Date (2006). Introducción a los sistemas de bases de datos, 7a ed.
- Folmer, Gurp y Bosch (2003). Scenario-based assessment of software architecture usability.
- Greenberg, Carpendale, Marquardt y Buxton (2012). Sketching user experiences: The workbook.
- Harrington (2016). Relational database design and implementation.
- Ingeno (2018). Software architect's handbook.
- Jacko (2012). Human computer interaction handbook, 3a ed.
- Jacobson, Spencer y Bittner (2011). Use-Case 2.0.
- Joyanes y Zahonero (2014). Programación en C, C++, Java y UML, 2a ed.
- Kruchten (1995). The "4+1" view model of software architecture. IEEE Software.
- McCloskey (2014). Turn user goals into task scenarios for usability testing. NN/g.
- Nielsen (2024). 10 usability heuristics for user interface design. NN/g.
- Pascual (2019). Acoplamiento y cohesión.
- Pernice (2016). UX prototypes: Low fidelity vs. high fidelity. NN/g.
- Suárez y Gutiérrez (2016). Tipificación de dominios de requerimientos para la aplicación de patrones arquitectónicos.
- Sweeting (2017). How utterances & slot samples affect intent-matching in Alexa skills.
- Ullman y Widom (2016). Introducción a los sistemas de bases de datos.

**Área 3. Desarrollo**

- Burets (2025). PHP vs. JavaScript: A short comparison.
- Banahan, Brady y Doran (2010). The C Book.
- Beaulieu (2020). Learning SQL, 3a ed.
- Cane (2019). Programación para principiantes.
- Date (2001). Introducción a los sistemas de bases de datos, 7a ed.
- Dean y Dean (2009). Introducción a la programación con Java.
- EcuRed (s.f.). Lenguaje de programación Haskell.
- Francis (2022). Python vs other programming languages.
- Gabbrielli y Martini (2010). Programming languages: Principles and paradigms.
- Herrera, Gutiérrez y Pulgarín (2017). Introducción a la lógica de la programación.
- Juganaru (2014). Introducción a la programación.
- Laudon y Laudon (2016). Sistemas de información gerencial, 14a ed.
- Loy, Niemeyer y Leuck (2023). Learning Java, 5a ed.
- Martí-Oliet, Ortega y Verdejo (2013). Estructuras de datos y métodos algorítmicos, 2a ed.
- Meier y Kaufmann (2019). SQL & NoSQL databases.
- O'Hanlon (2019). Advanced TypeScript programming projects.
- Sánchez y Martínez (2013). Estructura de datos (IPN).

**Área 4. Gestión**

- Arciniega (2017). Normas y estándares de calidad para el desarrollo de software.
- Bass, Clements y Kazman (2021). Software architecture in practice, 4a ed.
- Boar (2001). The art of strategic planning for information technology.
- Booch, Rumbaugh y Jacobson (2008). El proceso unificado de desarrollo de software.
- Campo, Campo y Raya (2013). Gestión de proyectos.
- David (2017). Conceptos de administración estratégica, 15a ed.
- Díaz y Robiolo (2014). Método de estimación de costos de un producto de software web. ASSE.
- Eeles (2001). Capturing architectural requirements. IBM.
- Gamboa-Carrascal y Rosado. Diseño de un método ágil basado en XP, Scrum y OpenUP. Revista Ingenio.
- García (2018). Estudio comparativo de metodologías y herramientas para la gestión de proyectos de software.
- Garita-González y Lizano-Madriz (2018). Estimación de costo de software: aplicación pedagógica de COCOMO. Uniciencia.
- Maida y Pacienzia (2015). Metodologías de desarrollo de software.
- Paredes et al. (2019). Análisis de la metodología RUP con Django. Recimundo.
- Pavlenko (2024). Technical documentation in software development. AltexSoft.
- Sánchez, Urban y Rodríguez (2012). Ingeniería del software: un enfoque desde la guía SWEBOK.
- Schwaber y Sutherland (2020). La guía de Scrum.
- Wells (2013). Extreme Programming: A gentle introduction.

**Normas y estándares**

- ISO/IEC 25002:2024. SQuaRE: Quality model overview and usage.
- ISO/IEC/IEEE 29148:2018. Life cycle processes: Requirements engineering.
- PMI (2021). Guía del PMBOK, 7a ed.

**Lenguaje y Comunicación**

- Alexopoulou (s.f.). El enfoque basado en los géneros textuales.
- Mecanismos de cohesión (esquema general). profedelengua.es
- RAE y ASALE (2005). Diccionario panhispánico de dudas, 1a ed.
- RAE y ASALE (2009). Nueva gramática de la lengua española.
- RAE (2010). Ortografía de la lengua española.
- RAE (2014). Diccionario de la lengua española, 23a ed.
