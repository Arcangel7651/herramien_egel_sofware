# Especificación: herramienta de estudio EGEL Plus ISOFT

Dec 6, 2026 · @Angel

## Resumen

La herramienta es una web de práctica gamificada para el EGEL Plus ISOFT. Se construye el lunes 7 de diciembre y se usa ese mismo día, porque el examen es el martes 8. Por eso cada decisión de este documento prioriza dos cosas: que tu amiga empiece a practicar antes del mediodía y que cada pregunta sea correcta.

- **Qué hace:** preguntas tipo examen por área, retroalimentación inmediata que explica cada opción, repaso automático de errores, varios tipos de ejercicio (incluidas tarjetas tipo Anki), simulacro, un panel de progreso por área y subárea, la libertad de elegir qué practicar y progreso visible con puntos, niveles y logros.
- **Para quién:** una ingeniera en software que conoce la carrera pero no ha repasado. No necesita aprender todo desde cero, necesita reactivar lo que sabe y detectar huecos rápido.
- **Restricción principal:** un día de construcción. El cuello de botella no es la interfaz, es generar y verificar unas 140 preguntas buenas.
- **Idea central:** practicar respondiendo es la técnica de estudio con mejor evidencia. La parte de juego solo sirve para que quiera seguir respondiendo.

Supuesto: es el EGEL Plus ISOFT del Ceneval, aplicación de diciembre de 2026. Si es otro examen, cambian las áreas, pero el diseño de la herramienta sigue sirviendo.

## Lo que sabemos del examen

El examen tiene 203 reactivos: 143 de la sección disciplinar y 60 de lenguaje y comunicación. El 15% son piloto y no cuentan para la calificación ([guía 2026](https://www.uv.mx/escolar/egelnacional-2026-III/pdf/pe/GUIA-EGEL-ISOFT.pdf)). Desarrollo pesa más que cualquier otra área, así que la herramienta debe empezar por ahí.

| Área disciplinar | Reactivos | % de la sección | Orden de estudio |
| --- | --- | --- | --- |
| 3. Desarrollo de sistemas de software | 49 | 34% | 1 |
| 2. Diseño de sistemas de software | 33 | 23% | 2 |
| 1. Análisis de sistemas de software | 31 | 22% | 3 |
| 4. Gestión de proyectos de software | 30 | 21% | 4 |

Datos que cambian el diseño de la herramienta:

- **Tres opciones, no cuatro.** Cada reactivo tiene tres respuestas y solo una es correcta. Las preguntas de práctica deben copiar ese formato.
- **Tres formatos:** cuestionamiento directo, completamiento y ordenamiento. También hay multirreactivos, donde varias preguntas comparten un texto, gráfica o caso.
- **Mide aplicación, no memoria.** La guía pide evitar memorizar. Sus ejemplos son casos: una app de restaurantes que debe responder en menos de 2 segundos pregunta por el atributo de calidad (desempeño), un banco pide el enfoque de replicación adecuado y otro pide ordenar las etapas de un modelo tradicional.
- **La guía no publica temas finos.** Solo da las 14 subáreas y su número de reactivos, porque más detalle revelaría los reactivos. Los temas de la sección Contenido son una inferencia a partir de los descriptores de desempeño y la bibliografía sugerida.
- **Calificación:** escala de 700 a 1,300. Satisfactorio desde 1,000 y sobresaliente desde 1,150. Dentro de la sección disciplinar un área fuerte compensa una débil, pero el resultado global exige un mínimo en cada sección.
- **Jornada larga:** 9 horas en dos sesiones. En el horario nacional, la disciplinar va de 8:30 a 13:00 y de 14:30 a 17:00, y lenguaje y comunicación de 17:00 a 19:00. El horario puede variar por sede. Se permite calculadora científica no programable.

Lenguaje y comunicación (30 de comprensión lectora y 30 de redacción indirecta) no pide definir reglas: pide elegir el texto o enunciado correcto. La herramienta le dedica solo una pantalla de estrategias, porque con un día rinde más la disciplinar.

## Principios de diseño basados en evidencia

Cada función de la herramienta sale de uno de estos cinco hallazgos. Si una idea no cumple ninguno, se queda fuera.

| Hallazgo | Evidencia | Qué implica para la herramienta |
| --- | --- | --- |
| Responder preguntas enseña más que releer | El metaanálisis de [Rowland (2014)](https://pubmed.ncbi.nlm.nih.gov/25150680/) estima un efecto de g = 0.50 frente a volver a estudiar, y el de [Adesope et al. (2017)](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/) uno de g = 0.70 ([resumen](https://pmc.ncbi.nlm.nih.gov/articles/PMC10409703)) | Todo empieza con una pregunta. Los resúmenes aparecen después de responder, nunca antes |
| La retroalimentación multiplica el efecto | La retroalimentación es uno de los factores que más modulan el efecto de practicar ([PMC6288371](https://pmc.ncbi.nlm.nih.gov/articles/PMC6288371)) | Explicación inmediata de por qué la correcta lo es y por qué cada distractor no |
| Practicar con pruebas y espaciar son las dos técnicas de mayor utilidad. Releer y subrayar, de las de menor | Revisión de 10 técnicas de [Dunlosky et al. (2013)](https://www.pubmed.gov/26173288/) | Los errores regresan unas preguntas después y al final de la sesión. No hay modo de "leer el temario" |
| La gamificación mejora el aprendizaje y la motivación, con efectos moderados | [Sailer y Homner (2020)](https://link.springer.com/article/10.1007/s10648-019-09498-w): g = 0.49 en aprendizaje y g = 0.36 en motivación ([registro](https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_journals_2273607100)). Ayudan una narrativa ligera y combinar competencia con colaboración ([resumen](https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056)) | Puntos, niveles y una historia breve. Un reto amistoso contigo como colaboración |
| Dormir después de estudiar fija lo aprendido | El sueño tras aprender da un impulso nocturno a la memoria de hechos ([Sleep, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7953205)). Las desveladas producen déficits grandes ([NMT](https://nmt.edu/cds/docs/Sleep_Learning.pdf)) | La herramienta cierra la sesión del lunes a las 22:00 con un mensaje para ir a dormir |

Una consecuencia práctica: las preguntas deben parecerse a las del examen, en casos y con tres opciones. Así, además de repasar, se acostumbra al formato y al ritmo del día del examen.

## Tipos de ejercicio

La herramienta mezcla seis tipos de ejercicio, y ella elige cuáles quiere en cada sesión. La opción múltiple tipo EGEL es la base porque es el formato del examen. Los demás se agregan porque la evidencia indica que recordar sin ayuda, ordenar, distinguir conceptos parecidos y encontrar errores enseñan cosas que la opción múltiple sola no cubre.

| Tipo | Cómo funciona | Por qué se incluye | Prioridad |
| --- | --- | --- | --- |
| Opción múltiple tipo EGEL | Caso de Nimbus Software, tres opciones y retroalimentación de cada opción | Es el formato real. En el metaanálisis de [Adesope et al. (2017)](https://www.frontiersin.org/articles/10.3389/fpsyg.2018.02412/pdf) la práctica con opción múltiple produjo efectos de prueba fuertes | Imprescindible |
| Recuerda primero | Las mismas preguntas, pero las opciones aparecen ocultas. Ella piensa su respuesta y toca *Ver opciones*. Es un interruptor, no un banco aparte | En una clase universitaria, practicar con respuesta corta sí mejoró el aprendizaje y la opción múltiple no ([Greving y Richter, 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6288371)). Pero si casi no logra recordar, la respuesta abierta pierde efecto ([Smith y Karpicke, 2014](https://learninglab.psych.purdue.edu/downloads/2014/2014_Smith_Karpicke_Memory.pdf); [van Wijk et al., 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11684041)). Mostrar las opciones después junta lo mejor de ambos | Imprescindible |
| Ordenar | Arrastrar pasos a su orden: etapas de cascada, eventos de Scrum, pasos de normalización, líneas de código | El examen tiene reactivos de ordenamiento. Este formato, conocido como problema de Parsons, se resuelve más rápido y resulta más atractivo que escribir la solución desde cero ([Berkeley, 2020](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2020/EECS-2020-88.pdf)) | Imprescindible |
| Tarjetas tipo Anki | Frente y reverso, se califica *Otra vez*, *Difícil*, *Bien* o *Fácil* | Es recordar sin pistas, con repeticiones espaciadas dentro del día | Imprescindible |
| Relacionar columnas | Cuatro conceptos parecidos con cuatro descripciones o ejemplos: patrones Strategy, State, Observer y Command, o tipos de prueba | Intercalar categorías mejora el resultado en promedio g = 0.42 ([Brunmair y Richter, 2019](https://pubmed.ncbi.nlm.nih.gov/31556629/); [resumen](https://pmc.ncbi.nlm.nih.gov/articles/PMC10950551)), y el efecto depende de qué tan parecidas son. Por eso se usa para conceptos que se confunden entre sí | Deseable, alta |
| Encuentra el error | Una solución con un error: consulta SQL, historia de usuario mal escrita, requerimiento mal clasificado o cálculo de valor ganado. Ella señala el error y luego ve la explicación | Los ejemplos con errores tienen un efecto débil por sí solos (g = 0.14), pero enseñan más cuando van con una explicación ([metaanálisis, TU Dresden](<https://fis.tu-dresden.de/portal/en/publications/a-framework-for-learning-from-erroneous-examples-and-metaanalysis-of-empirical-research(113f115d-59d4-43c3-b1c8-52c3c97b0b40).html>)). Por eso siempre cierra con explicación | Deseable |

Una opción más, apagada por defecto: *Explícalo tú*. Antes de ver la explicación escribe en una frase por qué eligió esa respuesta. Pedir autoexplicaciones mejora el aprendizaje en promedio g = 0.55 ([Bisra et al., 2018](https://www.Gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf)), pero hace cada pregunta más lenta. Conviene activarla solo en las subáreas más débiles.

## Funciones priorizadas

La herramienta gira alrededor de dos pantallas: el panel de progreso, donde ve cómo va en cada área y subárea, y la práctica a la medida, donde arma la sesión que quiera. La versión de las 11:00 ya debe traer ambas con opción múltiple. Los demás tipos de ejercicio se agregan en la tarde y lo que no esté empezado a las 16:00 ya no entra.

| Función | Qué hace | Prioridad |
| --- | --- | --- |
| Panel de progreso | Las 4 áreas ordenadas por peso, cada una con su barra de dominio. Al tocar un área se despliegan sus subáreas con: dominio, ejercicios vistos del total, porcentaje de aciertos, tarjetas pendientes y última vez que practicó. Tocar cualquier área o subárea abre la práctica ya filtrada | Imprescindible |
| Practicar por tipo | En la pantalla de inicio hay una fila de botones, uno por tipo de ejercicio: Opción múltiple, Recuerda primero, Ordenar, Relacionar, Encuentra el error y Tarjetas. Cada botón muestra cuántos ejercicios de ese tipo le faltan y su porcentaje de aciertos. Un toque y empieza a practicar solo ese tipo, de todas las áreas o de las que tenga seleccionadas | Imprescindible |
| Mis tipos favoritos | Marca con una estrella los tipos que más le gustan. Esos quedan preseleccionados en *Siguiente misión* y en la práctica a la medida. Si la subárea no tiene ejercicios de sus favoritos, se completan con opción múltiple y se le avisa | Imprescindible |
| Práctica a la medida | Ella arma la sesión: una o varias áreas, una o varias subáreas, tipos de ejercicio, cantidad (5, 10, 20 o todas), orden (por subárea o mezclado) y filtro (todas, no vistas o solo errores). Guarda la última combinación para repetirla con un toque | Imprescindible |
| Siguiente misión | Atajo para cuando no quiere decidir: 10 ejercicios de sus tipos favoritos, de la subárea con más peso y menos dominio | Imprescindible |
| Retroalimentación y repaso de errores | Al responder ve si acertó, por qué la correcta lo es y por qué cada opción falla. Cada error vuelve 3 ejercicios después y queda en *Mis errores* hasta acertarlo dos veces | Imprescindible |
| Simulacro relámpago | 30 preguntas de opción múltiple mezcladas en la proporción real de las áreas, con cronómetro. Al final da el resultado por área y subárea | Imprescindible |
| Progreso guardado | Todo se guarda en el navegador (localStorage), incluidos sus favoritos. Si cierra la página, retoma donde iba | Imprescindible |
| Hoja de repaso final | Una página por área, imprimible, con los conceptos de sus errores | Deseable |
| Lenguaje y comunicación | Una pantalla con estrategias de lectura y unas 10 preguntas de redacción | Deseable |
| Reto contigo | Responden la misma sesión y comparan resultados. Cuenta como colaboración, no como ranking | Deseable |
| Cuentas, servidor, chat con IA, ranking en línea | No aportan al martes y cuestan horas | Fuera |

Así hay tres formas de entrar a practicar, y se pueden combinar: por área o subárea desde el panel, por tipo de ejercicio desde la fila de botones, o con *Siguiente misión* para no decidir. Un tipo que todavía no esté construido aparece como *Próximamente* en vez de desaparecer.

### Generador de ejercicios con Claude

Es una pantalla donde ella pide ejercicios nuevos casi sin escribir: elige con botones, como las opciones que da Claude en el chat, y Claude genera los ejercicios dentro de la app. Funciona cuando la app está publicada como artefacto de claude.ai, porque así puede pedirle respuestas a Claude con la cuenta de quien la abre. La primera vez pide permiso. No hace falta una clave de API ni un servidor.

**Cómo se ve:**

1. **Tipo de ejercicio:** botones con los seis tipos. Sus favoritos aparecen primero.
2. **Áreas:** las 4 áreas como botones; se pueden marcar varias.
3. **Subáreas:** las de las áreas marcadas, una o varias (con "Elegir todas" por área), más un botón *Otro tema*, que abre un campo corto para escribir un tema propio (por ejemplo "árboles B" o "OAuth").
4. **Cantidad:** botones 1, 3, 5, 10 y 20, o cualquier número de 1 a 30. Se reparten entre las subáreas elegidas y se piden a Claude de 5 en 5.
5. **Instrucción opcional:** un campo de máximo 200 caracteres para lo que quiera ("más difíciles", "con código en Java", "sobre lo que fallé").
6. **Generar.** Los ejercicios nuevos se guardan en su banco con la etiqueta *Generado por IA* y cuentan en su progreso como cualquier otro.

**Cómo gasta lo menos posible:**

- **Modelo rápido:** cada petición usa el nivel `quick`, el más ligero.
- **Petición mínima:** solo se envía el esquema del tipo elegido, el nombre de la subárea con sus temas en una línea, la instrucción de ella y unas reglas cortas. Nunca el banco completo ni el historial. Desde el 7 dic 2026, los temas salen de data/guia.js (máximo 10 líneas), junto con el descriptor del área en una o dos frases y un ejemplo oficial del mismo formato. Cada ejercicio generado debe traer "fuente" con el id de un tema enviado.
- **Respuesta corta:** solo JSON, explicaciones de máximo 40 palabras, sin texto extra. Máximo 5 ejercicios por petición.
- **Sin repetir:** lo generado se guarda para siempre, así que nunca se pide dos veces lo mismo. El botón se desactiva mientras espera y no reintenta solo si algo falla.
- **Contador visible:** muestra cuántos ha generado hoy, para que ella misma lo dosifique.

**Calidad:** lo que genera Claude no pasa por tu revisión, así que cada ejercicio generado lleva un botón *Reportar*, que lo saca de su banco. También tiene un botón *Verificar*, que pide a Claude revisarlo solo si ella lo toca, para no gastar en todos.

**Fuera de claude.ai** (por ejemplo, en Docker o con doble clic) la pantalla del generador no aparece y todo lo demás funciona igual.

**Cómo se calcula el dominio.** Por cada ejercicio cuenta solo el último intento. Dominio de una subárea = ejercicios acertados en su último intento ÷ total de ejercicios de la subárea. Los no vistos cuentan como no dominados, así la barra muestra a la vez cuánto ha cubierto y qué tan bien le va. El dominio de un área promedia sus subáreas pesadas por su número de reactivos en el examen.

**Colores del panel:** gris sin empezar, rojo menos de 50%, amarillo de 50% a 79% y verde desde 80%.

El ciclo de estudio que forman las funciones imprescindibles está dibujado en la sección Arquitectura.

## Mecánicas de juego

El juego tiene una sola función: que quiera responder la siguiente pregunta. Nada debe castigarla ni bloquearla, porque con un día de estudio la ansiedad estorba más de lo que motiva.

**Historia breve.** Es su primer día como ingeniera en *Nimbus Software*, una empresa ficticia. Cada mundo es una fase de un proyecto real: levantar requerimientos (Análisis), diseñar el sistema (Diseño), construirlo (Desarrollo) y llevarlo a producción a tiempo (Gestión). Las preguntas se escriben como casos de esa empresa, que es justo el estilo del examen.

**Puntos y niveles.**

- 10 XP por acierto en una misión.
- Racha: +5 XP extra a partir de 3 aciertos seguidos. Un error reinicia la racha pero no quita puntos.
- Repasar un error y acertarlo da 10 XP. Corregir debe sentirse como avance.
- Tarjetas: 2 XP por cada tarjeta calificada y 10 XP extra al terminar un mazo.
- Niveles con nombres de la carrera: Becaria (0), Junior (150), Semi-senior (400), Senior (800), Arquitecta (1,300) y Tech Lead (2,000 XP). Una ronda completa da unos 100 XP, así que sube de nivel cada 2 o 3 misiones.

**Dominio.** Una subárea se marca dominada cuando acierta el 80% de sus preguntas en el último intento. El mapa se va coloreando por mundo.

**Termómetro EGEL.** Muestra el dominio ponderado por el peso real de cada área. Debe decir claramente que es una guía de avance y no una estimación del Índice Ceneval.

**Logros (pocos y con sentido):**

- *Hola mundo*: primera misión completada.
- *En racha*: 10 aciertos seguidos.
- *Cazadora de bugs*: dejó vacía la bandeja de errores.
- *Arquitecta*: dominó Diseño de módulos, componentes y datos, la subárea con más reactivos (16).
- *Ensayo general*: terminó un simulacro.

**Detalles que la hacen agradable:**

- Confeti breve al subir de nivel o dominar una subárea. Sonido apagado por defecto.
- Rondas cortas de 10 preguntas, de 10 a 15 minutos, para que siempre parezca posible "una más".
- Un mensaje tuyo en la pantalla de bienvenida. Es lo que la hará sentirse acompañada.
- Diseño pensado primero para celular, con botones grandes. Seguramente practicará en ratos libres.

**Lo que se evita:** vidas que se acaban, cronómetro en cada pregunta, puntos negativos y rankings.

## Diseño visual

El estilo es minimalista, con glassmorphism solo en las tarjetas. Sobre un fondo de degradado suave flotan tarjetas translúcidas, y el texto siempre va sobre una superficie casi opaca para leerse bien. Se descarta el neumorfismo: sus botones se distinguen del fondo solo por sombras, así que cuesta ver qué se puede tocar y qué opción está elegida, justo lo que más importa en un cuestionario.

**Reglas:**

- **Fondo:** degradado fijo de dos o tres manchas de color muy suaves. Es lo único decorativo de la app.
- **Tarjetas de vidrio:** fondo blanco al 70%, desenfoque de 16 px, borde fino claro y sombra suave. Si el navegador no soporta `backdrop-filter`, la tarjeta se vuelve sólida.
- **Tipografía del sistema** (sin descargar fuentes): 16 px para el texto, 18 px para los enunciados y 600 de grosor en los títulos. Los enunciados largos tienen un ancho máximo de 65 caracteres por línea.
- **Un color por área:** Análisis azul, Diseño violeta, Desarrollo verde azulado y Gestión ámbar. Se usa en el ícono, en la franja lateral de la tarjeta y en la barra de dominio. El estado (sin empezar, bajo, medio, dominado) va en una etiqueta con texto, no solo con color.
- **Acierto y error:** verde y rojo, siempre con un ícono (✓ o ✗) y texto, para que no dependan solo del color.
- **Botones de opción:** ocupan todo el ancho y miden al menos 48 px de alto. Tienen un borde visible y, al elegirlos, un fondo de color claro.
- **Movimiento:** transiciones de 150 a 250 ms, volteo de tarjetas de 300 ms y confeti de 1 segundo. Si el sistema pide reducir movimiento, todo se desactiva.
- **Modo oscuro automático** según el sistema, con el vidrio en gris muy oscuro al 70%.
- **Contraste:** el texto debe cumplir WCAG AA (4.5:1) en ambos modos.

**Variables base** para el inicio de `styles.css`:

```css
:root {
  --bg-1: #eef2ff; --bg-2: #fdf2f8; --bg-3: #ecfeff;
  --glass: rgba(255,255,255,.70); --glass-border: rgba(255,255,255,.55);
  --text: #1f2937; --text-soft: #4b5563;
  --analisis: #3b82f6; --diseno: #8b5cf6; --desarrollo: #14b8a6; --gestion: #f59e0b;
  --ok: #16a34a; --error: #dc2626;
  --radius: 16px; --gap: 16px; --shadow: 0 8px 24px rgba(31,41,55,.08);
  --font: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
}
@media (prefers-color-scheme: dark) {
  :root { --bg-1:#0f172a; --bg-2:#1e1b4b; --bg-3:#042f2e;
          --glass: rgba(30,41,59,.70); --glass-border: rgba(255,255,255,.08);
          --text:#f1f5f9; --text-soft:#cbd5e1; }
}
.card { background: var(--glass); border: 1px solid var(--glass-border);
        border-radius: var(--radius); box-shadow: var(--shadow);
        backdrop-filter: blur(16px) saturate(140%); }
@supports not (backdrop-filter: blur(1px)) { .card { background: #fff; } }
```

**Con Claude Code:** tus skills de diseño se usan dos veces. Al empezar, para que fijen estas variables en `styles.css`, y a las 17:00, para el pulido final. Estas reglas están también en el `CLAUDE.md`, así que cada pantalla nueva ya nace con el mismo estilo.

## Contenido: el banco de preguntas

La meta es 143 preguntas, una por cada reactivo disciplinar real, repartidas como en el examen. Responder el banco completo equivale a una vuelta por todo el examen. Si sobra tiempo, se sube a unas 215 (1.5 por reactivo) empezando por las subáreas con más peso.

> Actualización (7 dic 2026): la base de conocimiento ahora es data/guia.js, con 6 a 10 temas por subárea marcados como "guia" o "inferido". Cada ejercicio y tarjeta lleva "fuente" con el id de su tema. La tabla de abajo queda como antecedente.

Los temas por subárea son inferidos: la guía no los publica. Salen de sus descriptores (que mencionan requerimientos de calidad, patrones de diseño, fragmentación y replicación de bases de datos, paradigmas lógico y funcional, estimación y viabilidad técnica), de sus reactivos de ejemplo y de su bibliografía.

| Subárea | Reactivos | Temas probables |
| --- | --- | --- |
| 2.2 Diseño de módulos, componentes y datos | 16 | Cohesión y acoplamiento, SOLID, patrones GoF, diagramas UML de clases y secuencia, modelo entidad-relación, normalización (1FN a FNBC) |
| 1.1 Tipos de requerimientos | 12 | Funcionales y no funcionales, de usuario y de sistema, de dominio, atributos de calidad ISO/IEC 25010, restricciones |
| 4.3 Metodologías de desarrollo | 12 | Cascada, incremental, espiral, prototipos, RUP, Scrum (roles, eventos y artefactos de la guía 2020), Kanban, XP, DevOps |
| 1.3 Documentación de requerimientos | 10 | ERS según ISO/IEC/IEEE 29148, casos de uso y su especificación, historias de usuario con criterios de aceptación, matriz de trazabilidad |
| 2.1 Diseño arquitectónico | 10 | Capas, cliente-servidor, MVC, microservicios, orientada a eventos, tuberías y filtros, tácticas por atributo de calidad, vistas 4+1 |
| 3.1 Lenguajes de desarrollo | 10 | Elegir lenguaje según el problema (estadística, web, sistemas, datos), compilado frente a interpretado, tipado |
| 3.2 Paradigmas de programación | 10 | Imperativo, orientado a objetos, funcional, lógico, concurrente, orientado a eventos |
| 3.3 Entornos de desarrollo | 10 | IDE, depuración, Git y estrategias de ramas, integración y entrega continua, pruebas unitarias, contenedores |
| 3.5 Plataformas de desarrollo | 10 | Web, móvil nativa e híbrida, nube (IaaS, PaaS, SaaS), escritorio, embebidos, frameworks |
| 4.2 Calidad de software | 10 | ISO/IEC 25010, CMMI, niveles y tipos de prueba, caja blanca y negra, verificación y validación, métricas como complejidad ciclomática |
| 1.2 Obtención, análisis, priorización y validación | 9 | Entrevistas, observación, talleres JAD, prototipos, MoSCoW, Kano, revisiones y validación con prototipos |
| 3.4 Gestión de datos | 9 | SQL y joins, transacciones ACID, índices, tipos de NoSQL, replicación y fragmentación, respaldos |
| 4.1 Tiempos, costos, recursos humanos y riesgo | 8 | Puntos de función, COCOMO, PERT y ruta crítica, valor ganado (CPI, SPI), matriz de riesgos y respuestas, RACI |
| 2.3 Diseño de interfaces | 7 | Heurísticas de usabilidad de Nielsen, diseño centrado en el usuario, accesibilidad WCAG, diseño de APIs REST |

### Formato de cada pregunta

Cada área vive en su propio archivo (`data/area3.js` y así), para generar y revisar por partes.

Todos los ejercicios comparten `id`, `area`, `subarea`, `tipo`, `explicacion` y `concepto`. Así el panel de progreso y los filtros funcionan igual para cualquier tipo.

**Opción múltiple** (también alimenta *Recuerda primero*):

```json
{
  "id": "3.4-007", "area": 3, "subarea": "3.4", "tipo": "opcion",
  "formato": "directo | completamiento | ordenamiento",
  "caso": "Nimbus Software opera una app bancaria en tres ciudades...",
  "enunciado": "¿Qué enfoque de replicación conviene?",
  "opciones": ["...", "...", "..."],
  "correcta": 1,
  "explicacion": "Por qué la correcta resuelve el caso",
  "porQueNo": ["Por qué falla A", "", "Por qué falla C"],
  "concepto": "Replicación síncrona frente a asíncrona",
  "dificultad": 2
}
```

**Ordenar** (`pasos` va en el orden correcto; la app los revuelve):

```json
{
  "id": "4.3-011", "area": 4, "subarea": "4.3", "tipo": "ordenar",
  "enunciado": "Ordena los eventos de un Sprint en Scrum",
  "pasos": ["Sprint Planning", "Daily Scrum", "Sprint Review", "Sprint Retrospective"],
  "explicacion": "...", "concepto": "Eventos de Scrum"
}
```

**Relacionar columnas** (cada par es correcto; la app revuelve la columna derecha):

```json
{
  "id": "2.2-014", "area": 2, "subarea": "2.2", "tipo": "relacionar",
  "enunciado": "Relaciona cada patrón con la situación que resuelve",
  "pares": [["Strategy", "Cambiar el algoritmo de cálculo de envío en tiempo de ejecución"], ["Observer", "..."], ["State", "..."], ["Command", "..."]],
  "explicacion": "...", "concepto": "Patrones de comportamiento"
}
```

**Encuentra el error** (`lineas` es la solución mostrada; `error` es el índice de la línea equivocada):

```json
{
  "id": "3.4-015", "area": 3, "subarea": "3.4", "tipo": "error",
  "enunciado": "Esta consulta debe listar clientes sin pedidos. ¿Qué línea está mal?",
  "lineas": ["SELECT c.nombre", "FROM clientes c", "INNER JOIN pedidos p ON p.cliente_id = c.id", "WHERE p.id IS NULL;"],
  "error": 2,
  "correccion": "LEFT JOIN pedidos p ON p.cliente_id = c.id",
  "explicacion": "...", "concepto": "LEFT JOIN para encontrar ausencias"
}
```

**Reparto sugerido de los 143 ejercicios:** unos 100 de opción múltiple, 15 de ordenar, 15 de relacionar y 13 de encontrar el error, en cada área en proporción a su peso. Las tarjetas van aparte (ver abajo).

### Reglas de calidad

1. Tres opciones, una sola correcta, y la correcta en posición variada (cada letra entre 30% y 37% de las veces).
2. Al menos 70% de las preguntas son casos de aplicación, no definiciones.
3. Distractores plausibles: errores comunes reales, de largo y tono parecidos a la correcta. Nunca "todas las anteriores" ni "ninguna".
4. Alrededor de 15% de completamiento y 15% de ordenamiento, para practicar los tres formatos (la guía no publica la proporción real). En ordenamiento, cada opción es una secuencia, como "2, 1, 4, 3".
5. Español de México, términos como aparecen en Sommerville y Pressman.
6. Cada pregunta pasa una revisión independiente: otra sesión de Claude la responde sin ver la clave y señala ambigüedades. Si no coincide con la clave, se corrige o se borra.
7. Tú revisas a mano al menos 1 de cada 5, empezando por cálculos (valor ganado, puntos de función) y SQL, donde los errores son más probables.

### Tarjetas tipo Anki

La meta es 5 tarjetas por subárea, 70 en total, más las que se generan de sus errores. Cada tarjeta es un concepto que se puede recordar en segundos: el frente pregunta y el reverso responde en una o dos líneas, con un ejemplo cuando ayuda.

```json
{
  "id": "t-2.2-03",
  "subarea": "2.2",
  "frente": "¿Qué patrón garantiza una sola instancia de una clase?",
  "reverso": "Singleton. Ejemplo: un único gestor de conexión a la base de datos."
}
```

Cómo regresa cada tarjeta. Anki real reparte los repasos en días; aquí todo pasa en un día, así que los intervalos se cuentan en tarjetas:

| Calificación | Cuándo vuelve |
| --- | --- |
| Otra vez | 2 tarjetas después |
| Difícil | 6 tarjetas después |
| Bien | Al final del mazo, una sola vez más |
| Fácil | Se retira del mazo de hoy |

Un mazo se termina cuando todas sus tarjetas están en *Bien* o *Fácil*. El martes en la mañana, el modo *Repaso exprés* muestra solo las tarjetas que alguna vez marcó *Otra vez* o *Difícil*.

## Arquitectura técnica

Una web estática sin servidor ni paso de compilación: HTML, CSS y JavaScript sin frameworks. Es lo que menos puede fallar en un día, funciona sin internet una vez cargada y se publica en minutos.

&#91;embedded content: ciclo de estudio · 5 pantallas, 1 bucle de errores\]

La retroalimentación es el centro del ciclo: de ahí un acierto suma XP y un error entra a la cola de repaso. El simulacro sale del mismo mapa y deja sus errores en la misma bandeja.

```
egel-quest/
  index.html        una sola página; las pantallas se cambian con JS
  styles.css        diseño para celular primero
  app.js            navegación, panel de progreso, práctica a la medida, simulacro
  ejercicios.js     un renderizador por tipo: opcion, ordenar, relacionar, error
  tarjetas.js       mazos, volteo y cola tipo Anki
  generador.js      pantalla del generador y llamada a Claude
  game.js           XP, niveles, logros, termómetro
  storage.js        lectura y escritura de localStorage
  data/
    temario.js      áreas, subáreas, reactivos y pesos (los temas están en guia.js)
    area1.js ... area4.js   ejercicios (const EJERCICIOS_AREA1 = [...])
    mazos.js        tarjetas (const TARJETAS = [...])
  CLAUDE.md         esta especificación resumida para Claude Code
```

Decisiones y su motivo:

- **Datos en archivos `.js`, no `.json`.** Así la página también abre con doble clic desde el archivo, sin servidor.
- **Estado en localStorage** bajo una sola clave (`egelQuest.v1`): respuestas por ejercicio, cola de errores, XP, logros, favoritos y ejercicios generados. Todo en try/catch para que un fallo no rompa la página.
- **Exportar e importar progreso.** localStorage vive en cada navegador, así que el progreso no pasa solo de la laptop al celular. Un botón descarga un archivo `progreso.json` y otro lo carga en el otro dispositivo.
- **Cola de repaso:** al fallar, el ejercicio se reinserta 3 posiciones adelante y se guarda en *Mis errores*. Sale de ahí cuando lo acierta dos veces.
- **Selección de *Siguiente misión*:** la subárea con mayor valor de reactivos × (1 − dominio). Sin datos, empieza por 2.2.

### Instalación con Docker

El código vive en un repositorio privado de Git y se instala en cualquier computadora con Docker con dos comandos. Es un contenedor de `nginx:alpine` que sirve la carpeta tal cual, sin compilar nada.

Archivos que se agregan a la raíz:

```dockerfile
# Dockerfile
FROM nginx:alpine
COPY . /usr/share/nginx/html
EXPOSE 80
```

```yaml
# docker-compose.yml
services:
  egel-quest:
    build: .
    ports:
      - "8080:80"
    volumes:
      - ./:/usr/share/nginx/html:ro
    restart: unless-stopped
```

El volumen monta la carpeta dentro del contenedor, así que actualizar es solo `git pull`: no hay que reconstruir la imagen. También se agrega un `.dockerignore` con `.git` y `CLAUDE.md`.

**Instalar en un dispositivo nuevo** (lo que va en el README):

```bash
git clone <url-del-repo-privado> egel-quest
cd egel-quest
docker compose up -d
# abrir http://localhost:8080
```

**Actualizar cuando subas cambios:** `git pull` dentro de la carpeta y recargar la página.

**Desde el celular:** con la laptop corriendo el contenedor y ambos en la misma red Wi-Fi, ella abre `http://<IP-de-la-laptop>:8080`. El README debe explicar cómo ver esa IP (`ipconfig` en Windows, `ipconfig getifaddr en0` en Mac).

**Sin Docker:** como los datos están en archivos `.js`, abrir `index.html` con doble clic también funciona.

Dos cosas a considerar:

- **Acceso al repositorio:** como es privado, ella necesita que la agregues como colaboradora para poder clonarlo.
- **El generador con Claude no funciona en Docker:** solo funciona cuando la app se abre como artefacto de claude.ai. Si quieres el generador, al terminar pídeme en este chat que publique la carpeta como artefacto y le active el permiso. Ella podrá usar cualquiera de las dos versiones y pasar su progreso de una a otra con exportar e importar.

## Plan del lunes con Claude Code

La primera versión sale a las 11:00 con el Área 3 completa, para que ella empiece a practicar mientras tú sigues. Después se publica una versión nueva cada vez que se termina un área. Si puedes, abre dos terminales de Claude Code: una construye la app y la otra genera preguntas.

| Hora | Tú y Claude Code | Ella |
| --- | --- | --- |
| 08:00–08:30 | Crear la carpeta, el `CLAUDE.md` y descargar la guía | Duerme bien y desayuna |
| 08:30–10:00 | Terminal 1: panel de progreso, práctica a la medida, opción múltiple, errores y progreso guardado. Terminal 2: ejercicios de las subáreas 3.1 a 3.5 | Repasa la estructura del examen y prueba la [guía interactiva del Ceneval](https://guias-egel.ceneval.edu.mx/) |
| 10:00–11:00 | Verificar el Área 3, conectar datos, subir la versión 0 al repositorio y ayudarle a instalarla con Docker | Termina la guía interactiva |
| 11:00–13:00 | Terminal 1: tipo Ordenar. Terminal 2: ejercicios de las Áreas 2 y 1, verificar y publicar | Practica el Área 3 por subáreas |
| 13:00–14:00 | Ejercicios del Área 4 (Gestión) y comida | Come y descansa 20 minutos |
| 14:00–15:30 | Terminal 1: tarjetas tipo Anki. Terminal 2: generar y verificar los 70 conceptos de los mazos. Publicar | Áreas 2 y 1, empezando por sus subáreas en rojo |
| 15:30–17:00 | Generador con Claude, simulacro, XP, niveles y logros. A las 16:00 se decide si entran Relacionar, Encuentra el error y los demás deseables | Tarjetas y Área 4 |
| 17:00–18:00 | Pulido visual con tu skill de diseño, probar en celular, corregir y subir la versión final | Pausa activa |

### Prompt único: todo el proyecto de corrido

Este prompt reemplaza a los prompts por partes de abajo. Claude Code trabaja por fases, guarda su avance en `PROGRESO.md` y no se detiene hasta terminar. Los prompts por partes quedan como respaldo, por si alguna fase hay que rehacerla.

```
Lee CLAUDE.md y ESPECIFICACION.md completos antes de empezar. Vas a construir TODO el
proyecto EGEL Quest de principio a fin, sin detenerte.

REGLAS DE TRABAJO
- No te detengas ni me preguntes nada hasta completar las 9 fases. Si algo es ambiguo,
  elige la opción más simple que cumpla la especificación, anótala en DECISIONES.md y
  sigue. Solo detente si algo es imposible sin mí (por ejemplo, credenciales).
- Crea PROGRESO.md con las 9 fases como casillas y márcalas al terminar cada una. Si
  tu contexto se reinicia, lee PROGRESO.md y DECISIONES.md y continúa donde ibas.
- Al terminar cada fase: corre node scripts/validar.js, corrige lo que falle y haz
  git add, commit y push con el nombre de la fase.
- Prioridad: que funcione y salga rápido. Nada de refactors ni arquitectura extra.

FASES
1. Base y diseño: index.html, styles.css con las variables de Diseño visual (usa tu
   skill de diseño de frontend si la tienes), storage.js, data/temario.js, panel de
   progreso, práctica a la medida, practicar por tipo con favoritos, Siguiente misión,
   Mis errores, exportar/importar progreso y los 4 renderizadores de ejercicios.js
   (opcion con "Recuerda primero", ordenar, relacionar, error). Crea
   scripts/validar.js: valida esquemas, 3 opciones con una correcta, reparto de la
   letra correcta, ids únicos y conteo por subárea.
2. Área 3 Desarrollo: 49 ejercicios repartidos como en la especificación (unos 34 de
   opción, 5 ordenar, 5 relacionar, 5 error). Luego lanza un subagente revisor que
   responda cada uno sin ver la clave y reporte errores; corrige o elimina lo
   reportado. Escribe "VERSIÓN 0 LISTA" en PROGRESO.md.
3. Áreas 2, 1 y 4: 33, 31 y 30 ejercicios con la misma mezcla y la misma revisión con
   subagente, un área a la vez.
4. Tarjetas tipo Anki: tarjetas.js y data/mazos.js con 5 tarjetas por subárea (70),
   revisadas con subagente. Incluye Repaso exprés.
5. Simulacro relámpago y gamificación: XP, niveles, logros, confeti, termómetro.
6. Generador con Claude (generador.js), exactamente como dice la especificación; si
   window.claude no existe, la pantalla no aparece.
7. Extras: hoja de repaso final imprimible, pantalla de Lenguaje y comunicación,
   mensaje de bienvenida con el texto de MENSAJE.txt si existe y aviso de las 22:00.
8. Docker y README: Dockerfile, docker-compose.yml, .dockerignore y README.md según la
   especificación. Pruébalo con docker compose up -d y verifica localhost:8080.
9. Revisión final: recorre la lista de calidad de la especificación punto por punto,
   prueba en un viewport de celular (390 px), corrige y haz el último push. Al final
   dame un resumen de 10 líneas: qué quedó, qué no y qué decidiste por tu cuenta.
```

### Prompts listos

**1. CLAUDE.md** (guárdalo en la raíz del proyecto antes de empezar):

```markdown
# EGEL Quest
Web estática de práctica para el EGEL Plus ISOFT (Ceneval), examen el martes 8 dic 2026.
Usuaria: ingeniera en software con un día para estudiar. Español de México.
Prioridad: que salga rápido y funcione. Nada de arquitectura elaborada.

## Reglas técnicas
- HTML + CSS + JS sin frameworks ni build. Datos en data/*.js como constantes globales.
- Estado en localStorage bajo la clave egelQuest.v1, siempre en try/catch.
- Botones para exportar e importar el progreso como progreso.json.
- Se instala con Docker (nginx:alpine, puerto 8080) y también abre con doble clic.
- Texto que venga de datos o de Claude: siempre textContent, nunca innerHTML.

## Producto
- Panel de progreso por área y subárea; práctica a la medida; practicar por tipo;
  tipos favoritos; Siguiente misión; Mis errores; simulacro; tarjetas tipo Anki;
  generador con Claude (solo si window.claude existe).
- Tipos: opcion, ordenar, relacionar, error, y tarjetas. "Recuerda primero" oculta
  las opciones de "opcion" hasta tocar "Ver opciones".
- Nada castiga: sin vidas, sin puntos negativos, sin cronómetro salvo en el simulacro.

## Diseño
- Minimalista con glassmorphism solo en tarjetas (blur 16px, fondo al 70%) sobre un
  degradado suave. Sin neumorfismo. Usa las variables de la sección Diseño visual.
- Mobile-first, botones de al menos 48px, fuente del sistema, modo oscuro automático.
- Color por área: Análisis azul, Diseño violeta, Desarrollo verde azulado, Gestión ámbar.
- Acierto y error siempre con ícono y texto, no solo color. Contraste WCAG AA.
- Transiciones de 150-250ms; respeta prefers-reduced-motion.
- Si tienes una skill de diseño de frontend, úsala.

## Estructura del examen (143 reactivos disciplinares)
1 Análisis 31: 1.1 Tipos de requerimientos 12, 1.2 Obtención/análisis/priorización/validación 9, 1.3 Documentación 10
2 Diseño 33: 2.1 Arquitectónico 10, 2.2 Módulos/componentes/datos 16, 2.3 Interfaces 7
3 Desarrollo 49: 3.1 Lenguajes 10, 3.2 Paradigmas 10, 3.3 Entornos 10, 3.4 Gestión de datos 9, 3.5 Plataformas 10
4 Gestión 30: 4.1 Tiempos/costos/RH/riesgo 8, 4.2 Calidad 10, 4.3 Metodologías 12
```

Copia también este documento completo al proyecto como `ESPECIFICACION.md` (descárgalo en Markdown) para que Claude Code lo consulte cuando necesite detalle.

**2. Esqueleto de la app** (terminal 1):

```
Lee CLAUDE.md. Construye la app con estas pantallas:
- Panel de progreso: 4 áreas ordenadas por peso con barra de dominio; al tocar una se
  despliegan sus subáreas con dominio, vistos/total, % de aciertos y última práctica.
  Colores: gris sin empezar, rojo <50%, amarillo 50-79%, verde >=80%. Tocar un área
  o subárea abre la práctica ya filtrada.
- Fila "Practicar por tipo" en el inicio: un botón por tipo (Opción múltiple, Recuerda
  primero, Ordenar, Relacionar, Encuentra el error, Tarjetas) con pendientes y % de
  aciertos de ese tipo; un toque inicia 10 ejercicios solo de ese tipo. Cada botón
  tiene una estrella para marcarlo como favorito. Los tipos aún no construidos se
  muestran como "Próximamente".
- Práctica a la medida: elegir una o varias áreas y subáreas (casillas), tipos de
  ejercicio (favoritos preseleccionados), cantidad (5/10/20/todas), orden (por subárea
  o mezclado) y filtro (todas, no vistas, solo errores). Recuerda la última combinación.
  "Recuerda primero" oculta las opciones hasta tocar "Ver opciones".
- Botón Siguiente misión: 10 ejercicios de los tipos favoritos, de la subárea con mayor
  reactivos x (1 - dominio); si faltan ejercicios de esos tipos, completa con opción
  múltiple y lo avisa.
- Ejercicio de opción múltiple con retroalimentación (explicacion y porQueNo).
- Mis errores y Resultados de la sesión por subárea y por tipo.
Dominio de subárea = aciertos en el último intento / total de ejercicios de la subárea.
Repaso: un error se reinserta 3 posiciones adelante y queda en Mis errores hasta
acertarlo 2 veces. Deja ejercicios.js listo para agregar más tipos después.
Crea data/temario.js y 5 ejercicios de ejemplo en data/area3.js. Prueba que el progreso
y los favoritos sobrevivan a recargar la página.
```

**3. Generar preguntas** (terminal 2, una vez por subárea; cambia el número y la cantidad):

```
Genera 10 ejercicios para la subárea 3.4 Gestión de datos del EGEL Plus ISOFT y
agrégalos a data/area3.js con los esquemas de la especificación.
Temas: SQL y joins, transacciones ACID, índices, tipos de NoSQL, replicación y
fragmentación, respaldos.
Mezcla: 7 de opción múltiple, 1 de ordenar, 1 de relacionar y 1 de encontrar el error.
Opción múltiple: 3 opciones y una sola correcta; posición de la correcta variada;
casos de la empresa ficticia Nimbus Software; distractores plausibles basados en errores
comunes, de largo parecido; nada de "todas las anteriores"; incluye un completamiento.
Relacionar: 4 conceptos que se confunden entre sí. Encontrar el error: un solo error
claro, con correccion.
Todos con explicacion y concepto; terminología de Sommerville y Pressman.
No inventes normas, cifras ni autores.
```

**4. Verificar preguntas** (en una sesión nueva, para que no se califique a sí misma):

```
Eres un revisor exigente del EGEL Plus ISOFT. Para cada pregunta de data/area3.js:
respóndela sin mirar "correcta", luego compara con la clave. Reporta en una tabla las
que no coinciden, las que tienen más de una respuesta defendible, las ambiguas y las
que tienen errores técnicos o de cálculo. Revisa también que la letra correcta esté
repartida. No modifiques el archivo; solo reporta.
```

Después pide en la terminal 2: *Corrige o elimina las preguntas de este reporte*, y pega la tabla.

**5. Gamificación y simulacro** (terminal 1, a las 14:00):

```
Agrega: XP (10 por acierto, +5 por racha desde 3, 10 por acertar un error repasado,
2 por tarjeta calificada y 10 por terminar un mazo), niveles Becaria 0, Junior 150,
Semi-senior 400, Senior 800, Arquitecta 1300, Tech Lead 2000; logros Hola mundo,
En racha, Cazadora de bugs, Arquitecta y Ensayo general; confeti al subir de nivel;
termómetro de dominio ponderado por reactivos con la aclaración "guía de avance,
no es el Índice Ceneval".
Simulacro: 30 preguntas mezcladas proporcionales a los reactivos de cada área,
cronómetro visible, resultado por área al final y errores a Mis errores.
```

**6. Tarjetas tipo Anki** (a las 14:00, la app en la terminal 1 y los mazos en la terminal 2):

```
Terminal 1: Agrega la pantalla Tarjetas. Muestra un mazo por área con el número de
tarjetas pendientes. Cada tarjeta muestra el frente; al tocarla se voltea con animación
y aparecen 4 botones: Otra vez (vuelve 2 tarjetas después), Difícil (6 después), Bien
(al final del mazo, una vez más) y Fácil (se retira hoy). El mazo termina cuando todas
están en Bien o Fácil. Cada pregunta fallada agrega su campo concepto como tarjeta
nueva. Agrega el modo Repaso exprés con solo las tarjetas que alguna vez fueron Otra
vez o Difícil. Guarda todo en localStorage. Teclas en computadora: espacio voltea,
1 a 4 califican.

Terminal 2: Genera data/mazos.js con 5 tarjetas por cada una de las 14 subáreas de
CLAUDE.md, con el esquema {id, subarea, frente, reverso}. El frente es una pregunta
corta; el reverso responde en máximo 2 líneas con un ejemplo cuando ayude. Prioriza
los conceptos más probables de cada subárea y no repitas los de las preguntas.
```

Verifica los mazos con el mismo prompt 4, cambiando el archivo a `data/mazos.js`.

**7. Generador con Claude** (terminal 1, a las 15:30):

```
Agrega la pantalla Generador en generador.js. Al cargar, haz
const sample = await window.claude?.use?.("sample"); si es null, oculta la pantalla
y su botón sin mostrar errores.
Flujo con botones, sin escribir: tipo (favoritos primero) -> área -> subárea (o
"Otra" con campo corto de tema) -> cantidad 1/3/5 -> instrucción opcional de máx.
200 caracteres -> Generar.
Llama sample.json(prompt, { modelTier: "quick" }) solo al tocar Generar. El prompt,
lo más corto posible, lleva únicamente: el esquema JSON del tipo elegido, el nombre
de la subárea y sus temas en una línea (de temario.js), la instrucción de ella y
estas reglas: español de México, caso de Nimbus Software, 3 opciones con una
correcta si es opción múltiple, explicacion de máx. 40 palabras, responde solo con
un arreglo JSON.
Valida cada ejercicio contra el esquema y descarta los inválidos. Guárdalos en
localStorage con generado:true e intégralos al banco, al panel y a los filtros.
Desactiva el botón mientras espera. Si falla, muestra un mensaje y no reintentes;
si el error es rate_limited, pide esperar un minuto.
Cada ejercicio generado lleva etiqueta "Generado por IA", botón Reportar (lo quita
del banco) y botón Verificar (una llamada quick que responde el ejercicio sin ver la
clave y avisa si no coincide). Muestra un contador de generados hoy.
No uses innerHTML con texto de Claude: usa textContent.
```

**8. Docker y README** (terminal 1, al final):

```
Agrega Dockerfile (nginx:alpine que copia la carpeta), docker-compose.yml (puerto
8080:80, volumen ./ montado en /usr/share/nginx/html en solo lectura, restart
unless-stopped) y .dockerignore (.git, CLAUDE.md). Escribe un README.md corto en
español para alguien que no conoce el proyecto: requisitos (Git y Docker Desktop),
cómo clonar, docker compose up -d, abrir localhost:8080, cómo actualizar con git
pull, cómo abrirla desde el celular en la misma red (IP de la laptop en Windows y
Mac), cómo exportar e importar el progreso y que sin Docker basta abrir index.html.
Pruébalo: docker compose up -d y verifica que localhost:8080 responde.
```

## Plan de uso para tu amiga y lista de calidad

### Lunes en la tarde y noche

| Hora | Qué hace |
| --- | --- |
| 18:00–18:45 | Simulacro relámpago de 30 preguntas |
| 18:45–19:30 | Misiones de las subáreas que el simulacro marcó más bajas |
| 19:30–20:15 | Cena sin pantallas |
| 20:15–21:30 | *Mis errores* hasta vaciar la bandeja y mazos de tarjetas de las áreas más débiles |
| 21:30–22:00 | Hoja de repaso final, si existe. Preparar todo lo del martes |
| 22:00 | La app muestra el mensaje de cierre: a dormir. Ya no se estudia nada nuevo |

Reglas para ella: practicar respondiendo, no releyendo; en la tarde mezclar áreas en lugar de terminar una sola; y dormir al menos 7 horas, porque esa noche es cuando se fija lo de todo el día.

### Martes antes del examen

- Solo *Repaso exprés* de tarjetas durante 15 minutos en el camino. Nada de temas nuevos.
- Revisar en su pase de ingreso la sede, la modalidad y la hora de llegada. El horario nacional va de 8:30 a 19:00 con receso, así que conviene llevar comida.
- Llevar identificación, el pase y calculadora científica no programable.
- En lectura: leer el texto completo, regresar a él para responder y descartar opciones, porque no hay respuestas parcialmente correctas.

### Lista de calidad antes de mandarle el link

- [ ] Todas las preguntas tienen 3 opciones, una correcta, explicación y porQueNo
- [ ] Todas pasaron la revisión independiente y revisaste a mano al menos 1 de cada 5
- [ ] La letra correcta está repartida entre A, B y C
- [ ] Las tarjetas vuelven en el orden correcto según la calificación
- [ ] El progreso, los errores y los mazos sobreviven a recargar y a cerrar el navegador
- [ ] Funciona en su celular, vertical, con botones cómodos
- [ ] No hay errores en la consola del navegador
- [ ] El termómetro dice que no es el Índice Ceneval
- [ ] Tu mensaje de bienvenida está en la pantalla de inicio

* [ ] `docker compose up -d` funciona en una computadora donde nunca se ha corrido, siguiendo solo el README
* [ ] Exportar en un dispositivo e importar en otro conserva el progreso
* [ ] Ella ya tiene acceso al repositorio privado

## Fuentes

- [Guía para el sustentante EGEL Plus ISOFT, aplicación 2026 (Ceneval, vía Universidad Veracruzana)](https://www.uv.mx/escolar/egelnacional-2026-III/pdf/pe/GUIA-EGEL-ISOFT.pdf)
- [Guía interactiva EGEL del Ceneval](https://guias-egel.ceneval.edu.mx/)
- [Rowland (2014), metaanálisis del efecto de prueba, Psychological Bulletin](https://pubmed.ncbi.nlm.nih.gov/25150680/)
- [Adesope, Trevisan y Sundararajan (2017), metaanálisis de pruebas de práctica](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/)
- [Resumen de tamaños de efecto de la práctica de recuperación (PMC10409703)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10409703)
- [Efecto de prueba en enseñanza universitaria y papel de la retroalimentación (PMC6288371)](https://pmc.ncbi.nlm.nih.gov/articles/PMC6288371)
- [Dunlosky et al. (2013), técnicas de aprendizaje efectivas](https://www.pubmed.gov/26173288/)
- [Sailer y Homner (2020), metaanálisis de gamificación del aprendizaje](https://link.springer.com/article/10.1007/s10648-019-09498-w)
- [Sueño tras aprender y consolidación de conocimiento factual, Sleep (2020)](https://pmc.ncbi.nlm.nih.gov/articles/PMC7953205)
- [Sueño y aprendizaje, New Mexico Tech](https://nmt.edu/cds/docs/Sleep_Learning.pdf)

Sobre los tipos de ejercicio:

- [Greving y Richter (2018), respuesta corta frente a opción múltiple en clases universitarias](https://pmc.ncbi.nlm.nih.gov/articles/PMC6288371)
- [Smith y Karpicke (2014), práctica con respuesta corta, opción múltiple e híbrida](https://learninglab.psych.purdue.edu/downloads/2014/2014_Smith_Karpicke_Memory.pdf)
- [van Wijk et al. (2024), preguntas de respuesta muy corta frente a opción múltiple](https://pmc.ncbi.nlm.nih.gov/articles/PMC11684041)
- [Brunmair y Richter (2019), metaanálisis de práctica intercalada](https://pubmed.ncbi.nlm.nih.gov/31556629/)
- [Recomendaciones de intercalado y espaciado (PMC10950551)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10950551)
- [Metaanálisis de aprendizaje con ejemplos erróneos (TU Dresden)](<https://fis.tu-dresden.de/portal/en/publications/a-framework-for-learning-from-erroneous-examples-and-metaanalysis-of-empirical-research(113f115d-59d4-43c3-b1c8-52c3c97b0b40).html>)
- [Bisra et al. (2018), metaanálisis de autoexplicación](https://www.Gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf)
- [Problemas de Parsons para aprender un lenguaje nuevo (UC Berkeley, 2020)](https://www2.eecs.berkeley.edu/Pubs/TechRpts/2020/EECS-2020-88.pdf)
- [Ericson et al. (2022), revisión sistemática de problemas de Parsons](https://acris.aalto.fi/ws/portalfiles/portal/131069230/Parsons_Problems_and_Beyond_-_Systematic_Literature_Review_and_Empirical_Study_Designs_.pdf)
