# Cobertura del banco contra la guía oficial

Generado con `node scripts/cobertura.js` a partir de data/guia.js, data/area1-4.js y data/mazos.js.

- **Mínimo por tema:** 2 ejercicios si el tema sale de la guía, 1 si es inferido.
- **Mínimo por subárea:** tantos ejercicios como reactivos tiene en el examen.
- **Tras la auditoría:** el banco original (143) después de quitar los 3 que no encajaban.
- **Ahora:** con los ejercicios nuevos y los 4 ejemplos oficiales disciplinarios.

## Resumen por subárea

| Subárea | Reactivos | Temas (de la guía) | Ejercicios tras la auditoría | Ejercicios ahora | Oficiales |
|---|---|---|---|---|---|
| 1.1 | 12 | 8 (3) | 12 | 18 | 1 |
| 1.2 | 9 | 7 (5) | 9 | 16 | 0 |
| 1.3 | 10 | 6 (0) | 10 | 12 | 0 |
| 2.1 | 10 | 7 (3) | 10 | 17 | 0 |
| 2.2 | 16 | 9 (6) | 16 | 24 | 0 |
| 2.3 | 7 | 8 (3) | 6 | 13 | 0 |
| 3.1 | 10 | 8 (2) | 10 | 15 | 1 |
| 3.2 | 10 | 7 (3) | 10 | 13 | 0 |
| 3.3 | 10 | 8 (4) | 10 | 16 | 0 |
| 3.4 | 9 | 8 (5) | 8 | 14 | 1 |
| 3.5 | 10 | 6 (4) | 10 | 13 | 0 |
| 4.1 | 8 | 9 (4) | 8 | 14 | 0 |
| 4.2 | 10 | 7 (3) | 10 | 15 | 0 |
| 4.3 | 12 | 8 (2) | 12 | 16 | 1 |
| **Total** | 143 | 106 (47) | 141 | 216 | 4 |

## Detalle por tema

### 1.1 Tipos de requerimientos (12 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 1.1.a Atributos de calidad externa (desempeño, disponibilidad, usabilidad) | guía, p. 39 | 2 | 2 | 4 | 1 |
| 1.1.b Requerimientos de calidad interna | guía, p. 14 | 2 | 0 | 2 | 1 |
| 1.1.c Restricciones administrativas y de implementación | guía, p. 14 | 2 | 1 | 2 | 1 |
| 1.1.d Requerimientos funcionales y no funcionales | inferido | 1 | 3 | 3 | 1 |
| 1.1.e Requerimientos de usuario y de sistema | inferido | 1 | 2 | 2 | 1 |
| 1.1.f Requerimientos de dominio | inferido | 1 | 1 | 1 | 1 |
| 1.1.g Características de calidad del modelo ISO/IEC 25010 (SQuaRE) | inferido | 1 | 3 | 3 | 2 |
| 1.1.h No funcionales de producto, organizacionales y externos | inferido | 1 | 0 | 1 | 2 |

Todos los temas tienen al menos un ejercicio.

### 1.2 Técnicas y herramientas para la obtención, análisis, priorización y validación de requerimientos (9 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 1.2.a Técnicas de obtención de requerimientos (entrevista, observación, talleres) | guía, p. 14 | 2 | 4 | 4 | 2 |
| 1.2.b Dimensionamiento de requerimientos (tamaño y esfuerzo) | guía, p. 14 | 2 | 0 | 2 | 1 |
| 1.2.c Priorización de requerimientos (MoSCoW, Kano y otros métodos) | guía, p. 14 | 2 | 3 | 3 | 1 |
| 1.2.d Validación: completitud, correctitud y factibilidad | guía, p. 14 | 2 | 1 | 3 | 2 |
| 1.2.e Administración de requerimientos y gestión de riesgos | guía, p. 14 | 2 | 0 | 2 | 1 |
| 1.2.f Proceso de ingeniería de requerimientos y negociación | inferido | 1 | 1 | 1 | 1 |
| 1.2.g Métodos de investigación de usuarios (UX) | inferido | 1 | 0 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

### 1.3 Técnicas y herramientas de documentación de requerimientos (10 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 1.3.a Historias de usuario y criterios de aceptación | inferido | 1 | 3 | 3 | 2 |
| 1.3.b Casos de uso: diagrama y especificación | inferido | 1 | 3 | 3 | 2 |
| 1.3.c Trazabilidad de requerimientos | inferido | 1 | 2 | 2 | 1 |
| 1.3.d Especificación (ERS) y características de un buen requerimiento | inferido | 1 | 2 | 2 | 1 |
| 1.3.e Mapeo de historias de usuario (story mapping) | inferido | 1 | 0 | 1 | 1 |
| 1.3.f Modelado de requerimientos con SysML | inferido | 1 | 0 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

### 2.1 Diseño arquitectónico de software (10 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 2.1.a Requerimientos arquitectónicos de usuario y de restricciones | guía, p. 14 | 2 | 0 | 2 | 1 |
| 2.1.b Requerimientos arquitectónicos de atributos de calidad y sus tácticas | guía, p. 14 | 2 | 1 | 2 | 1 |
| 2.1.c Métodos de diseño arquitectónico (por ejemplo, ADD) | guía, p. 14 | 2 | 0 | 2 | 1 |
| 2.1.d Estilos y patrones arquitectónicos (capas, MVC, microservicios, eventos, tuberías y filtros) | inferido | 1 | 8 | 8 | 4 |
| 2.1.e Modelo de vistas 4+1 | inferido | 1 | 1 | 1 | 1 |
| 2.1.f Documentación de arquitecturas (vistas, modelo C4) | inferido | 1 | 0 | 1 | 1 |
| 2.1.g Evaluación de arquitecturas con ATAM | inferido | 1 | 0 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

### 2.2 Diseño de módulos, componentes y de datos de software (16 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 2.2.a Principios fundamentales de diseño: cohesión y acoplamiento | guía, p. 14 | 2 | 2 | 2 | 1 |
| 2.2.b Diseño de módulos y componentes (interfaces provistas y requeridas) | guía, p. 14 | 2 | 0 | 2 | 1 |
| 2.2.c Patrones de diseño | guía, p. 14 | 2 | 4 | 4 | 3 |
| 2.2.d Principios SOLID | inferido | 1 | 4 | 4 | 1 |
| 2.2.e Diagramas UML de clases y de secuencia | inferido | 1 | 2 | 2 | 1 |
| 2.2.f Notaciones y métodos para el modelado de datos (E-R y modelo relacional) | guía, p. 14 | 2 | 1 | 2 | 1 |
| 2.2.g Normalización | inferido | 1 | 3 | 3 | 1 |
| 2.2.h Modelado de datos no relacional | guía, p. 14 | 2 | 0 | 3 | 1 |
| 2.2.i Fragmentación y replicación de bases de datos centralizadas y distribuidas | guía, p. 14 | 2 | 0 | 2 | 1 |

Todos los temas tienen al menos un ejercicio.

### 2.3 Diseño de interfaces (7 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 2.3.a Esquematizar diseños de interfaz humano-computadora (bocetos y wireframes) | guía, p. 14 | 2 | 1 | 2 | 1 |
| 2.3.b Casos de prueba para interfaces (validaciones y escenarios de tarea) | guía, p. 14 | 2 | 0 | 2 | 1 |
| 2.3.c Patrones de usabilidad | guía, p. 14 | 2 | 0 | 2 | 1 |
| 2.3.d Heurísticas de usabilidad de Nielsen | inferido | 1 | 2 | 2 | 2 |
| 2.3.e Prototipos de baja y alta fidelidad | inferido | 1 | 0 | 1 | 1 |
| 2.3.f Accesibilidad (WCAG) | inferido | 1 | 2 | 2 | 1 |
| 2.3.g Diseño centrado en el usuario | inferido | 1 | 1 | 1 | 1 |
| 2.3.h Interfaces de voz: intenciones, enunciados y slots | inferido | 1 | 0 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

### 3.1 Lenguajes de desarrollo de software (10 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 3.1.a Elegir el lenguaje de programación según el problema | guía, p. 40 | 2 | 2 | 3 | 2 |
| 3.1.b Datos primitivos y estructurados: alcance y accesibilidad | guía, p. 15 | 2 | 0 | 2 | 1 |
| 3.1.c Tipado estático, dinámico y fuerte | inferido | 1 | 1 | 1 | 2 |
| 3.1.d Compilación, interpretación y máquinas virtuales | inferido | 1 | 5 | 5 | 1 |
| 3.1.e Lenguajes del lado del cliente y del servidor (JavaScript, PHP) | inferido | 1 | 1 | 1 | 1 |
| 3.1.f Manejo de memoria (apuntadores en C, recolector de basura) | inferido | 1 | 0 | 1 | 1 |
| 3.1.g Particularidades de Java | inferido | 1 | 1 | 1 | 1 |
| 3.1.h Estructuras de datos (pilas, colas, listas, árboles) | inferido | 1 | 0 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

### 3.2 Paradigmas de programación (10 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 3.2.a Paradigmas representativos (imperativo, declarativo, orientado a objetos, funcional, lógico) | guía, p. 15 | 2 | 1 | 2 | 1 |
| 3.2.b Paradigma lógico (hechos, reglas y consultas) | guía, p. 15 | 2 | 1 | 2 | 1 |
| 3.2.c Paradigma funcional (funciones puras, orden superior, recursión) | guía, p. 15 | 2 | 3 | 3 | 2 |
| 3.2.d Programación orientada a objetos | inferido | 1 | 2 | 2 | 1 |
| 3.2.e Programación orientada a eventos | inferido | 1 | 2 | 2 | 1 |
| 3.2.f Programación concurrente | inferido | 1 | 1 | 1 | 1 |
| 3.2.g Programación estructurada y lógica de programación | inferido | 1 | 0 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

### 3.3 Entornos de desarrollo (10 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 3.3.a Entornos de desarrollo: IDE, compilador y depurador | guía, p. 15 | 2 | 1 | 2 | 1 |
| 3.3.b Elegir herramientas de desarrollo por sus ventajas y desventajas | guía, p. 15 | 2 | 0 | 2 | 1 |
| 3.3.c Documentación de pruebas del sistema | guía, p. 15 | 2 | 0 | 2 | 1 |
| 3.3.d Herramientas de validación del código fuente (análisis estático, pruebas unitarias, cobertura) | guía, p. 15 | 2 | 2 | 2 | 2 |
| 3.3.e Control de versiones con Git | inferido | 1 | 4 | 4 | 2 |
| 3.3.f Integración y entrega continuas (CI/CD) | inferido | 1 | 2 | 2 | 1 |
| 3.3.g Contenedores | inferido | 1 | 1 | 1 | 1 |
| 3.3.h Listas de verificación para construir código | inferido | 1 | 0 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

### 3.4 Gestión de datos (9 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 3.4.a Lenguaje estructurado de consulta (SQL) en bases de datos relacionales | guía, p. 15 | 2 | 2 | 2 | 1 |
| 3.4.b Enfoques de replicación en bases de datos distribuidas | guía, p. 15 | 2 | 1 | 2 | 1 |
| 3.4.c Fragmentación en bases de datos distribuidas | guía, p. 15 | 2 | 1 | 2 | 1 |
| 3.4.d Datos estructurados, semiestructurados y no estructurados | guía, p. 15 | 2 | 0 | 2 | 1 |
| 3.4.e Lenguajes de consulta de bases de datos no relacionales | guía, p. 15 | 2 | 0 | 2 | 1 |
| 3.4.f Modelos NoSQL y consistencia (CAP, BASE) | inferido | 1 | 1 | 1 | 4 |
| 3.4.g Transacciones y propiedades ACID | inferido | 1 | 2 | 2 | 1 |
| 3.4.h Índices y vistas | inferido | 1 | 1 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

### 3.5 Plataformas de desarrollo (10 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 3.5.a Implementación de software web o de escritorio | guía, p. 15 | 2 | 2 | 2 | 1 |
| 3.5.b Aplicaciones móviles (nativas, híbridas, multiplataforma, PWA) | guía, p. 15 | 2 | 3 | 3 | 1 |
| 3.5.c Aplicaciones embebidas | guía, p. 15 | 2 | 1 | 2 | 1 |
| 3.5.d Cómputo en la nube (IaaS, PaaS, SaaS) | inferido | 1 | 3 | 3 | 1 |
| 3.5.e Despliegue del software | guía, p. 12 | 2 | 0 | 2 | 1 |
| 3.5.f Frameworks y bibliotecas de desarrollo | inferido | 1 | 1 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

### 4.1 Gestión de tiempos, costos, recursos humanos y de riesgo (8 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 4.1.a Estimaciones del proyecto (tamaño, esfuerzo y duración) | guía, p. 15 | 2 | 2 | 2 | 1 |
| 4.1.b Estimación de costos con COCOMO | inferido | 1 | 0 | 1 | 1 |
| 4.1.c Puntos de función | inferido | 1 | 0 | 1 | 1 |
| 4.1.d Programación del proyecto: ruta crítica y holguras | inferido | 1 | 1 | 1 | 1 |
| 4.1.e Control con valor ganado (CPI, SPI) | inferido | 1 | 2 | 2 | 1 |
| 4.1.f Tipos de riesgos del proyecto y respuestas | guía, p. 15 | 2 | 2 | 2 | 1 |
| 4.1.g Análisis de viabilidad técnica | guía, p. 15 | 2 | 0 | 2 | 1 |
| 4.1.h Gestión de recursos humanos del proyecto | guía, p. 11 | 2 | 1 | 2 | 1 |
| 4.1.i Estimación ágil (puntos de historia, planning poker) | inferido | 1 | 0 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

### 4.2 Calidad de software (10 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 4.2.a Métodos y estándares de calidad del proceso y del producto (CMMI, ISO, SQA) | guía, p. 15 | 2 | 1 | 2 | 3 |
| 4.2.b Modelos de calidad por nivel de proceso, de producto y de uso | guía, p. 45 | 2 | 0 | 2 | 1 |
| 4.2.c Métricas de software | guía, p. 15 | 2 | 1 | 2 | 1 |
| 4.2.d Verificación y validación | inferido | 1 | 1 | 1 | 1 |
| 4.2.e Niveles y tipos de prueba | inferido | 1 | 4 | 4 | 1 |
| 4.2.f Técnicas de caja negra y caja blanca | inferido | 1 | 3 | 3 | 1 |
| 4.2.g Documentación técnica del software | inferido | 1 | 0 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

### 4.3 Metodologías de desarrollo (12 reactivos)

| Tema | Origen | Mínimo | Tras la auditoría | Ahora | Tarjetas |
|---|---|---|---|---|---|
| 4.3.a Marco de trabajo tradicional: orden de sus fases | guía, p. 41 | 2 | 1 | 2 | 1 |
| 4.3.b Elegir la metodología según el contexto del proyecto | guía, p. 41 | 2 | 1 | 3 | 1 |
| 4.3.c Scrum: roles, eventos y artefactos | inferido | 1 | 4 | 4 | 2 |
| 4.3.d Programación extrema (XP) | inferido | 1 | 1 | 1 | 1 |
| 4.3.e Proceso Unificado (RUP) | inferido | 1 | 1 | 1 | 1 |
| 4.3.f Modelos incremental, en espiral y de prototipos | inferido | 1 | 3 | 3 | 1 |
| 4.3.g Kanban | inferido | 1 | 1 | 1 | 1 |
| 4.3.h Métodos híbridos (XP, Scrum, OpenUP) | inferido | 1 | 0 | 1 | 1 |

Todos los temas tienen al menos un ejercicio.

## Temas sin ejercicios

- Tras la auditoría: 35 de 106 temas no tenían ningún ejercicio.
- Ahora: 0 temas sin ejercicios y 0 sin tarjeta.

## Ejercicios eliminados en la auditoría (fuente "fuera")

| Id | Tema | Por qué |
|---|---|---|
| 2.3-005 | Método HTTP PUT e idempotencia en REST | La guía trata 2.3 como interfaz humano-computadora (bocetos, casos de prueba de interfaz, usabilidad); el diseño de APIs no aparece en sus descriptores ni en su bibliografía. |
| 2.3-007 | Convenciones de URIs y métodos en REST | Mismo motivo que 2.3-005. |
| 3.4-006 | Respaldos completos, incrementales y diferenciales | Ningún descriptor ni libro de la guía menciona respaldos; se cambió por temas que sí pide (tipos de datos y consultas en bases no relacionales). |
