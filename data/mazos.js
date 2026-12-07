// Tarjetas tipo Anki: 5 por subárea (70). Frente = pregunta corta; reverso = respuesta en 1-2 líneas.
// Conceptos distintos a los de las preguntas del banco.
const TARJETAS = [
  // 1.1 Tipos de requerimientos
  { id: "t-1.1-01", subarea: "1.1", frente: "¿Cuáles son las 8 características de calidad de ISO/IEC 25010:2011?", reverso: "Adecuación funcional, eficiencia de desempeño, compatibilidad, usabilidad, fiabilidad, seguridad, mantenibilidad y portabilidad." },
  { id: "t-1.1-02", subarea: "1.1", frente: "¿Qué es la adecuación funcional en ISO/IEC 25010?", reverso: "Que el producto ofrezca funciones completas, correctas y pertinentes para lo que necesita el usuario." },
  { id: "t-1.1-03", subarea: "1.1", frente: "¿Qué es una propiedad emergente del sistema?", reverso: "Una que surge del sistema completo y no de un componente aislado. Ej.: la fiabilidad o la seguridad total." },
  { id: "t-1.1-04", subarea: "1.1", frente: "Según Sommerville, ¿qué es un requerimiento no funcional organizacional?", reverso: "Uno que viene de políticas de la organización. Ej.: usar el proceso de desarrollo o el lenguaje estándar de la empresa." },
  { id: "t-1.1-05", subarea: "1.1", frente: "Según Sommerville, ¿qué es un requerimiento no funcional externo?", reverso: "Uno que viene de fuera del sistema y su desarrollo: leyes, regulaciones o ética. Ej.: cumplir la ley de protección de datos personales." },
  // 1.2 Obtención, análisis, priorización y validación
  { id: "t-1.2-01", subarea: "1.2", frente: "¿Qué es un interesado (stakeholder)?", reverso: "Persona u organización afectada por el sistema o con influencia en sus requerimientos. Ej.: usuarios, cliente, área legal." },
  { id: "t-1.2-02", subarea: "1.2", frente: "¿Qué es un escenario en la obtención de requerimientos?", reverso: "Un ejemplo de interacción real contado paso a paso; ayuda a los usuarios a describir lo que hacen." },
  { id: "t-1.2-03", subarea: "1.2", frente: "¿Qué evalúa un estudio de factibilidad?", reverso: "Si conviene construir el sistema: factibilidad técnica, económica, operativa y de calendario." },
  { id: "t-1.2-04", subarea: "1.2", frente: "¿Qué es validar requerimientos con un prototipo?", reverso: "Que los usuarios prueben un prototipo para confirmar que los requerimientos reflejan lo que realmente necesitan." },
  { id: "t-1.2-05", subarea: "1.2", frente: "¿Qué es la negociación de requerimientos?", reverso: "Resolver conflictos entre interesados y acordar prioridades y compromisos sobre lo que se construirá." },
  // 1.3 Documentación de requerimientos
  { id: "t-1.3-01", subarea: "1.3", frente: "¿Qué significa INVEST en historias de usuario?", reverso: "Independiente, Negociable, Valiosa, Estimable, Pequeña (Small) y Comprobable (Testable)." },
  { id: "t-1.3-02", subarea: "1.3", frente: "¿Qué es un actor en un caso de uso?", reverso: "Un rol externo (persona o sistema) que interactúa con el sistema. Ej.: Cliente, Pasarela de pagos." },
  { id: "t-1.3-03", subarea: "1.3", frente: "¿Qué es una épica?", reverso: "Una historia de usuario grande que se divide en historias más pequeñas antes de construirse." },
  { id: "t-1.3-04", subarea: "1.3", frente: "¿Qué es la trazabilidad hacia atrás?", reverso: "Rastrear hacia el origen: del requerimiento a quién lo pidió y por qué, y del diseño o código al requerimiento que lo justifica. (Hacia adelante: del requerimiento a lo que lo implementa.)" },
  { id: "t-1.3-05", subarea: "1.3", frente: "¿Qué describe la postcondición de un caso de uso?", reverso: "El estado en que queda el sistema al terminar con éxito. Ej.: el pedido queda registrado como pagado." },
  // 2.1 Diseño arquitectónico
  { id: "t-2.1-01", subarea: "2.1", frente: "¿Qué es la arquitectura cliente-servidor?", reverso: "Clientes que piden servicios por red a servidores que los atienden. Ej.: navegador y servidor web." },
  { id: "t-2.1-02", subarea: "2.1", frente: "¿Qué hace un API Gateway en microservicios?", reverso: "Es el punto de entrada único: enruta peticiones a los servicios y centraliza autenticación y límites de uso." },
  { id: "t-2.1-03", subarea: "2.1", frente: "Menciona 4 tácticas arquitectónicas para mejorar el desempeño.", reverso: "Caché, balanceo de carga, concurrencia y menos comunicación entre componentes (agrupar operaciones críticas en pocos componentes)." },
  { id: "t-2.1-04", subarea: "2.1", frente: "¿Qué es la arquitectura de repositorio?", reverso: "Los componentes comparten un almacén central de datos y se comunican a través de él. Ej.: un IDE con su modelo del proyecto." },
  { id: "t-2.1-05", subarea: "2.1", frente: "¿Qué es la arquitectura hexagonal (puertos y adaptadores)?", reverso: "El dominio queda al centro y se comunica con base de datos, interfaz y servicios externos mediante puertos (interfaces) y adaptadores." },
  // 2.2 Diseño de módulos, componentes y datos
  { id: "t-2.2-01", subarea: "2.2", frente: "¿Qué patrón garantiza una sola instancia de una clase?", reverso: "Singleton. Ej.: un único gestor de configuración de la aplicación." },
  { id: "t-2.2-02", subarea: "2.2", frente: "¿Qué hace el patrón Factory Method?", reverso: "Delega a subclases la creación de objetos; el cliente no hace new de clases concretas." },
  { id: "t-2.2-03", subarea: "2.2", frente: "¿Qué patrón da una interfaz simple a un subsistema complejo?", reverso: "Facade. Ej.: ServicioCheckout coordina inventario, pago y envío con un solo método." },
  { id: "t-2.2-04", subarea: "2.2", frente: "¿Qué es una llave candidata?", reverso: "Conjunto mínimo de atributos que identifica cada fila de forma única; de ellas se elige la llave primaria." },
  { id: "t-2.2-05", subarea: "2.2", frente: "¿Qué significa bajo acoplamiento?", reverso: "Los módulos dependen poco entre sí y a través de interfaces; cambiar uno casi no afecta a los demás." },
  // 2.3 Diseño de interfaces
  { id: "t-2.3-01", subarea: "2.3", frente: "¿Qué pide la heurística \"reconocer antes que recordar\"?", reverso: "Mostrar opciones visibles en lugar de exigir que el usuario memorice. Ej.: un menú en vez de comandos escritos." },
  { id: "t-2.3-02", subarea: "2.3", frente: "¿Qué pide la heurística \"control y libertad del usuario\"?", reverso: "Dar salidas claras: deshacer, rehacer y cancelar. Ej.: botón Deshacer al borrar un correo." },
  { id: "t-2.3-03", subarea: "2.3", frente: "¿Qué códigos HTTP indican recurso inexistente, no autenticado y sin permiso?", reverso: "404 Not Found, 401 Unauthorized (no autenticado) y 403 Forbidden (autenticado pero sin permiso)." },
  { id: "t-2.3-04", subarea: "2.3", frente: "¿Qué significa que una API REST sea sin estado (stateless)?", reverso: "Cada petición trae toda la información necesaria; el servidor no guarda la sesión entre peticiones." },
  { id: "t-2.3-05", subarea: "2.3", frente: "¿Qué pide WCAG sobre el teclado?", reverso: "Que toda la funcionalidad se pueda usar con teclado y sin trampas de foco (principio Operable)." },
  // 3.1 Lenguajes de desarrollo
  { id: "t-3.1-01", subarea: "3.1", frente: "¿Qué ventaja da un recolector de basura?", reverso: "Libera la memoria que ya no se usa de forma automática; evita fugas y punteros colgantes. Ej.: Java, C#, Python." },
  { id: "t-3.1-02", subarea: "3.1", frente: "¿Qué es un lenguaje de dominio específico (DSL)?", reverso: "Un lenguaje hecho para un problema concreto. Ej.: SQL para datos, HTML para marcado, CSS para estilos." },
  { id: "t-3.1-03", subarea: "3.1", frente: "¿Qué es el tipado fuerte?", reverso: "El lenguaje no mezcla tipos sin conversión explícita. Ej.: en Python \"3\" + 4 lanza un error." },
  { id: "t-3.1-04", subarea: "3.1", frente: "¿Qué lenguajes se usan para apps nativas en Android y en iOS?", reverso: "Android: Kotlin (también Java). iOS: Swift (antes Objective-C)." },
  { id: "t-3.1-05", subarea: "3.1", frente: "¿Qué es la inferencia de tipos?", reverso: "El compilador deduce el tipo sin que se declare. Ej.: var x = 5 en C# o Kotlin es entero." },
  // 3.2 Paradigmas de programación
  { id: "t-3.2-01", subarea: "3.2", frente: "¿Qué es una función de orden superior?", reverso: "Una función que recibe o devuelve otras funciones. Ej.: map(f, lista)." },
  { id: "t-3.2-02", subarea: "3.2", frente: "¿Qué necesita toda función recursiva?", reverso: "Un caso base que la detiene y una llamada que se acerca a él. Ej.: factorial(0) = 1; factorial(n) = n × factorial(n − 1)." },
  { id: "t-3.2-03", subarea: "3.2", frente: "¿Qué es un interbloqueo (deadlock)?", reverso: "Dos o más hilos esperan para siempre recursos que tiene el otro. Se evita, por ejemplo, adquiriendo los candados siempre en el mismo orden." },
  { id: "t-3.2-04", subarea: "3.2", frente: "¿Qué es la herencia en POO?", reverso: "Una clase hija reutiliza y especializa atributos y métodos de su clase padre. Ej.: Gerente hereda de Empleado." },
  { id: "t-3.2-05", subarea: "3.2", frente: "¿Qué es la programación declarativa?", reverso: "Describir qué resultado se quiere, no los pasos. Incluye los paradigmas funcional y lógico; SQL también es declarativo." },
  // 3.3 Entornos de desarrollo
  { id: "t-3.3-01", subarea: "3.3", frente: "¿Cuál es el ciclo de TDD?", reverso: "Rojo (escribir una prueba que falla), verde (código mínimo para pasarla) y refactorizar." },
  { id: "t-3.3-02", subarea: "3.3", frente: "¿Qué diferencia hay entre una imagen y un contenedor?", reverso: "La imagen es la plantilla inmutable; el contenedor es una instancia en ejecución de esa imagen." },
  { id: "t-3.3-03", subarea: "3.3", frente: "¿Qué diferencia hay entre git merge y git rebase?", reverso: "Merge crea un commit de fusión y conserva ambas historias; rebase reaplica tus commits sobre otra rama y deja un historial lineal." },
  { id: "t-3.3-04", subarea: "3.3", frente: "¿Qué ramas usa GitFlow?", reverso: "main, develop, feature, release y hotfix. Conviene cuando hay versiones programadas." },
  { id: "t-3.3-05", subarea: "3.3", frente: "¿Qué mide la cobertura de código?", reverso: "El porcentaje del código que ejecutan las pruebas. Una cobertura alta no garantiza que no haya errores." },
  // 3.4 Gestión de datos
  { id: "t-3.4-01", subarea: "3.4", frente: "¿Qué dice el teorema CAP?", reverso: "Ante una partición de red, un sistema distribuido debe elegir entre consistencia y disponibilidad." },
  { id: "t-3.4-02", subarea: "3.4", frente: "¿Para qué sirve una base clave-valor?", reverso: "Para leer y escribir muy rápido por una clave única. Ej.: Redis para sesiones o caché." },
  { id: "t-3.4-03", subarea: "3.4", frente: "¿Para qué sirve una base de datos de grafos?", reverso: "Para datos muy relacionados, como nodos y aristas. Ej.: recomendar amigos de amigos (Neo4j)." },
  { id: "t-3.4-04", subarea: "3.4", frente: "¿Qué es una vista en SQL?", reverso: "Una consulta guardada que se usa como tabla virtual. Ej.: CREATE VIEW ventas_mes AS SELECT ..." },
  { id: "t-3.4-05", subarea: "3.4", frente: "¿Qué significa BASE en bases NoSQL?", reverso: "Basically Available, Soft state, Eventual consistency: prioriza la disponibilidad y acepta consistencia eventual." },
  // 3.5 Plataformas de desarrollo
  { id: "t-3.5-01", subarea: "3.5", frente: "¿Qué hace un orquestador de contenedores como Kubernetes?", reverso: "Despliega, escala y recupera contenedores de forma automática en varios servidores." },
  { id: "t-3.5-02", subarea: "3.5", frente: "¿Qué diferencia hay entre un framework y una biblioteca?", reverso: "Tu código llama a la biblioteca; el framework llama a tu código (inversión de control). Ej.: React es biblioteca, Angular es framework." },
  { id: "t-3.5-03", subarea: "3.5", frente: "¿Qué es una SPA (Single Page Application)?", reverso: "Carga una sola página y actualiza el contenido con JavaScript sin recargar. Ej.: Gmail." },
  { id: "t-3.5-04", subarea: "3.5", frente: "¿Qué es una app móvil híbrida?", reverso: "Una app web empaquetada en un contenedor nativo que la muestra en una WebView. Ej.: Ionic con Capacitor." },
  { id: "t-3.5-05", subarea: "3.5", frente: "¿Qué es una nube híbrida?", reverso: "La combinación de nube privada o servidores propios con nube pública, con datos y apps que se mueven entre ellas." },
  // 4.1 Tiempos, costos, recursos humanos y riesgo
  { id: "t-4.1-01", subarea: "4.1", frente: "¿Qué es la holgura de una actividad?", reverso: "Cuánto puede retrasarse sin retrasar el proyecto. En la ruta crítica la holgura es cero." },
  { id: "t-4.1-02", subarea: "4.1", frente: "¿Cómo se calcula la exposición al riesgo?", reverso: "Probabilidad × impacto. Ej.: 0.3 × $100,000 = $30,000." },
  { id: "t-4.1-03", subarea: "4.1", frente: "¿Qué indica un SPI menor que 1?", reverso: "Que el proyecto va atrasado: se ha ganado menos valor del planeado a la fecha (SPI = EV / PV)." },
  { id: "t-4.1-04", subarea: "4.1", frente: "¿Qué dice la ley de Brooks?", reverso: "Agregar personas a un proyecto atrasado lo atrasa más, por el tiempo de capacitación y comunicación." },
  { id: "t-4.1-05", subarea: "4.1", frente: "¿Qué es la EDT (WBS)?", reverso: "La descomposición jerárquica del trabajo del proyecto en entregables y paquetes de trabajo." },
  // 4.2 Calidad de software
  { id: "t-4.2-01", subarea: "4.2", frente: "¿Qué es una prueba de sistema?", reverso: "La prueba del sistema integrado completo contra sus requerimientos funcionales y no funcionales." },
  { id: "t-4.2-02", subarea: "4.2", frente: "¿Qué es una inspección de software?", reverso: "Una revisión formal por pares de código o documentos, con roles y lista de verificación, sin ejecutar el programa." },
  { id: "t-4.2-03", subarea: "4.2", frente: "¿Qué es el aseguramiento de la calidad (SQA)?", reverso: "Actividades planeadas para que el proceso y el producto cumplan los estándares de calidad." },
  { id: "t-4.2-04", subarea: "4.2", frente: "¿Con qué fórmulas se calcula la complejidad ciclomática?", reverso: "V(G) = aristas − nodos + 2 = nodos predicado + 1 = número de regiones del grafo de flujo." },
  { id: "t-4.2-05", subarea: "4.2", frente: "¿Cuáles son los 5 niveles de madurez de CMMI?", reverso: "1 Inicial, 2 Gestionado, 3 Definido, 4 Gestionado cuantitativamente y 5 En optimización." },
  // 4.3 Metodologías de desarrollo
  { id: "t-4.3-01", subarea: "4.3", frente: "¿Qué valora el Manifiesto Ágil?", reverso: "Individuos e interacciones sobre procesos y herramientas; software funcionando sobre documentación extensiva; colaboración con el cliente sobre negociación contractual; respuesta ante el cambio sobre seguir un plan." },
  { id: "t-4.3-02", subarea: "4.3", frente: "¿Qué hace el Scrum Master?", reverso: "Establece Scrum y responde por la efectividad del equipo: enseña Scrum, elimina impedimentos y sirve al equipo, al Product Owner y a la organización." },
  { id: "t-4.3-03", subarea: "4.3", frente: "¿Qué es DevOps?", reverso: "Una cultura y un conjunto de prácticas que unen desarrollo y operaciones con automatización, CI/CD y monitoreo." },
  { id: "t-4.3-04", subarea: "4.3", frente: "¿Qué es el Objetivo del Producto (Product Goal) en Scrum?", reverso: "El objetivo a largo plazo del producto; es el compromiso del Product Backlog." },
  { id: "t-4.3-05", subarea: "4.3", frente: "¿Qué mide el lead time en Kanban?", reverso: "El tiempo desde que se solicita una tarea hasta que se entrega." }
];
