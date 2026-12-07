# Decisiones tomadas por mi cuenta

Formato: qué decidí y por qué (opción más simple que cumple la especificación).

## Fase 1
- Skill de diseño (impeccable): no hice su entrevista de producto porque pediste no preguntar; la ESPECIFICACION.md hace de contexto de producto y fija el estilo.
- Navegación con barra inferior de 5 pestañas (Inicio, A la medida, Mis errores, Tarjetas, Más) y rutas con # para que el botón Atrás funcione.
- "Recuerda primero" no es un banco aparte: son los ejercicios de opción múltiple con las opciones ocultas. Si en la práctica a la medida marca Opción múltiple y Recuerda primero, cada pregunta sale en uno u otro modo al azar.
- "Pendientes" de un tipo = ejercicios de ese tipo que no ha acertado en su último intento (no vistos + fallados).
- Practicar por tipo usa todas las áreas y prioriza no vistos y fallados.
- Tocar un área o subárea en el panel abre la práctica a la medida ya filtrada (con un botón "Empezar" arriba), en vez de arrancar sin confirmar.
- Repaso dentro de la sesión: un error se reinserta 3 ejercicios después, máximo 2 veces por sesión para que no se cicle.
- La sesión en curso se guarda: si recarga o cierra, el inicio ofrece "Continuar".
- Ordenar: flechas subir/bajar (cómodo en celular y con teclado) y arrastre nativo en computadora.
- Relacionar: a cada descripción se le asigna la letra del concepto con botones A-D (sin arrastrar).
- scripts/validar.js trata el conteo por subárea y el reparto de letras como aviso mientras un área tiene menos de 10/15 ejercicios, y como error cuando ya está completa.
## Fase 2
- Revisión independiente: el subagente recibe una versión "ciega" del banco (sin clave, sin explicaciones, con pasos y columnas revueltos), responde y solo después compara con la clave.
- Área 3: 34 opción (25 directo, 5 completamiento, 4 ordenamiento), 5 ordenar, 5 relacionar, 5 error. Revisor: 49/49 coincidencias; se ajustaron la descripción de FaaS (3.5-009) y dos distractores de 3.2-005.
## Fase 3
- Mezcla por área: Área 2 = 24 opción, 3 ordenar, 3 relacionar, 3 error; Área 1 = 23, 2, 3, 3; Área 4 = 22, 3, 3, 2. Banco total 143 (103 de opción múltiple, 100% con caso; letra correcta 33/33/34%).
- Revisores ciegos: Área 2 33/33, Área 1 31/31, Área 4 30/30. Se corrigieron: llaves de 2.2-016, explicaciones de 2.1-007 y 2.2-011, nota de ISO/IEC 25010:2023 en 1.1-008, enunciado de 1.3-008 y el caso de 4.1-005 (el texto regalaba la respuesta).
- Completamiento y ordenamiento quedaron en 13% y 8% de la opción múltiple (la meta era ~15%): preferí no forzar más reactivos de ordenamiento para no perder claridad.
## Fase 4
- Un mazo por área (4) más "Repaso exprés". Las tarjetas creadas a partir de errores entran al mazo de su área con la etiqueta "De tus errores"; el frente es "¿Qué recuerdas de: <concepto>?" y el reverso es la explicación del ejercicio.
- "Bien": la primera vez la tarjeta va al final del mazo; si vuelve a salir y se califica Bien o Fácil, se retira por hoy. "Otra vez" o "Difícil" la marcan para siempre como candidata del Repaso exprés.
- Pendientes de un mazo = tarjetas no retiradas hoy. El Repaso exprés ignora las retiradas (pensado para el martes).
- Revisor ciego de tarjetas: 65/70; se corrigieron 5 (trazabilidad hacia atrás, tácticas de desempeño, fórmulas de V(G), Manifiesto Ágil completo y rol del Scrum Master).
## Fase 5
- XP: 10 por acierto en cualquier práctica (también en el simulacro), +5 desde el 3.er acierto seguido, +10 extra si el ejercicio estaba en Mis errores, 2 por tarjeta calificada y 10 por terminar un mazo. Nunca se restan puntos.
- "Hola mundo" se otorga al terminar la primera sesión de práctica de cualquier tipo (misión, a la medida, por tipo o errores), no solo con el botón Siguiente misión, para no esconderlo.
- Confeti al subir de nivel y al dominar una subárea (80%), una sola vez por subárea.
- Simulacro: 30 de opción múltiple repartidas por residuo mayor (Desarrollo 10, Diseño 7, Análisis 7, Gestión 6); sin retroalimentación hasta el final, como en el examen; cronómetro que cuenta hacia arriba, sin límite. Resultados por área y por subárea; los errores pasan a Mis errores.
- El termómetro vive en el inicio junto con nivel, logros y racha.
## Fase 6
- Se usa la API documentada de los artefactos: `await window.claude.use("sample")` (puede resolver unos segundos después de cargar, o null) y `sample.json(prompt, { modelTier: "quick" })`. Si es null, la pantalla y su botón no aparecen y #generador regresa al inicio sin mensajes.
- "Recuerda primero" genera ejercicios de opción múltiple (se practican con opciones ocultas). "Tarjetas" genera {frente, reverso} y entran al mazo de su área.
- "Otra" (tema propio): el prompt pide a Claude que elija la subárea del área seleccionada; si responde una inválida, va a la primera subárea del área.
- Validación: se aceptan solo los campos del esquema (lo demás se descarta), 3 opciones distintas con una correcta, porQueNo con la correcta vacía, etc. Los inválidos se descartan y se avisa cuántos.
- Errores: rate_limited pide esperar un minuto; not_granted avisa que no hay permiso; cualquier otro muestra un mensaje. Nunca reintenta solo.
- Verificar manda el ejercicio sin la clave (en ordenar y relacionar, revuelto) y compara la respuesta.
- No publiqué la app como artefacto de claude.ai: es una acción hacia fuera que te toca pedir (la especificación lo deja así). Probé el generador con un window.claude simulado.
## Fase 7
- MENSAJE.txt no existía: lo creé con la frase que estaba en el README original ("Herramienta para ayudarte…"), porque es tu mensaje para ella y el README se reescribe en la fase 8. Edítalo con el texto que quieras.
- MENSAJE.txt se lee cuando la app se sirve por http (Docker). Con doble clic el navegador no permite leer archivos locales, así que ahí se muestra un texto de bienvenida base (la historia de Nimbus Software). No intento leerlo en file:// para no dejar errores en la consola.
- Aviso de las 22:00: aparece una vez por noche (de 22:00 a 05:00), se cierra con un botón y no bloquea la app (nada castiga).
- Hoja de repaso: conceptos (sin repetir) de todo ejercicio que alguna vez falló, con su explicación; una página por área al imprimir; los que siguen en Mis errores van primero.
- Lenguaje y comunicación: estrategias de lectura y redacción + 10 preguntas de redacción indirecta (data/lenguaje.js). No cuentan en el panel disciplinar ni generan tarjetas; sí pasan a Mis errores si se fallan. Con 10 preguntas el reparto de letras es 3/3/4 (el validador solo avisa).
- El validador compara opciones repetidas respetando mayúsculas (una pregunta de redacción trata justo de mayúsculas).
## Fase 8
- Agregué nginx.conf (montado también en el compose): bloquea archivos ocultos como .git, que el volumen ./ expondría a cualquiera en la misma red, y manda Cache-Control: no-cache para que tras un git pull baste recargar. Verificado: /.git/config responde 404.
- .dockerignore solo afecta a la imagen; con el volumen montado, CLAUDE.md y los demás archivos de la carpeta sí se sirven (son inofensivos).
- Probado: docker compose up -d --build, localhost:8080 responde 200, JS con tipo correcto, MENSAJE.txt se muestra y no hay errores de consola. El contenedor quedó corriendo.
## Fase 9
- El detector de la skill de diseño marcó la franja lateral de color en las tarjetas de área; la dejé porque la especificación la pide expresamente ("franja lateral de la tarjeta").
- Contraste: los números de área (1-4) no llegaban a AA en su color; ahora usan el color de texto y el color del área queda en fondo y borde.
- En "Encuentra el error" y "Ordenar" agregué ícono y texto por línea al revisar (antes solo color).
- Botones de ordenar y de relacionar subieron de 44 a 48 px.
## Cambios posteriores: Mac + iPhone y sin aviso nocturno
- Quité el aviso de las 22:00 (a petición): la app se usa a cualquier hora. También se borra el campo avisoNoche de progresos viejos. La especificación lo pedía; esta petición manda.
- Progreso compartido sin cuentas ni servicios externos: el mismo contenedor guarda una copia en sync/progreso.json (nginx con PUT de WebDAV, limitado a ese único archivo y a GET/PUT) dentro del volumen de Docker "progreso". Sobrevive a reinicios y a "docker compose down" (no a "down -v").
- Se combina en vez de sobrescribir, para que practicar en los dos nunca borre nada:
  - Por ejercicio gana la copia con más intentos (a igualdad, la más reciente), y su estado en Mis errores va con ella. Así un error que salió en un dispositivo no revive desde el otro.
  - Toman el máximo: XP, mejor racha, misiones y simulacros.
  - Se unen: logros, tarjetas creadas, ejercicios generados y reportados.
  - Tarjetas: "difícil" se conserva y queda el retiro más reciente.
  - Preferencias, racha actual y sesión: las del dispositivo que guardó más recientemente.
  - Límite aceptado: si los dos contestan el mismo ejercicio sin sincronizar entre medio, se pierde uno de esos intentos del conteo (el último resultado sí queda). Con XP pasa igual. Con uso normal, uno a la vez, no ocurre.
- Cuándo se sincroniza: 1.2 s después de cada guardado, al abrir, al volver a la pestaña o app y cada 20 s si está visible. La sesión o el mazo abiertos en pantalla no se reemplazan, y solo se vuelven a dibujar pantallas sin trabajo a medias.
- Sin red el avance se queda en el dispositivo y se combina al volver. Con doble clic (file://) o en un servidor sin el endpoint, la sincronización se apaga y Más lo explica.
- Importar un progreso.json ahora se combina con la copia del servidor. Si reemplazara, la otra copia lo volvería a combinar de todos modos.
- Lanzador "Iniciar EGEL Quest.command" (doble clic en la Mac):
  - Abre Docker si hace falta, hace git pull --ff-only, corre docker compose up -d --build y abre localhost:8080.
  - Escribe conexion.json con http://<LocalHostName>.local:8080 y la IP de en0/en1. Lo ignoran git y Docker.
  - El cuerpo va en main() con "main; exit" en una sola línea, para que un git pull que cambie el archivo no rompa la ejecución en curso.
  - .gitattributes fuerza LF y el archivo se versiona con permiso de ejecución.
- El código QR se genera dentro de la app con qrcode-generator 1.4.4 (MIT, Kazuhiko Arase), copiado en vendor/ para no depender de internet. Va oscuro sobre blanco aunque esté el modo oscuro, porque así lo leen las cámaras. Se muestran dos QR: el nombre .local, que no cambia, y la IP como respaldo.
- La tarjeta del QR sale solo al abrir la app en la misma Mac (localhost) y se puede cerrar; siempre queda en Más. En el iPhone, en su lugar, salen los pasos para "Agregar a pantalla de inicio" mientras no esté instalada.
- Ícono para la pantalla de inicio: icono-180.png, el logo en blanco sobre índigo, generado con un script de Node sin dependencias. Agregué las metas de app web de iOS.
- nginx.conf ya no se monta como archivo suelto en el compose: un git pull reemplaza el archivo y Docker seguiría viendo el viejo. Va dentro de la imagen y "--build" la rehace cuando cambia.
- Limitación: por http en la red local no hay modo sin conexión (service worker). El iPhone necesita la Mac prendida y el mismo Wi-Fi.
- El código QR sale siempre en Más, como primera tarjeta, en cualquier dispositivo (a petición). En la Mac muestra las direcciones de conexion.json. En el iPhone muestra esas mismas o, si no hay, la dirección con la que entró, para abrirla en otro dispositivo. Si aún no hay ninguna dirección (antes del primer doble clic al lanzador, o abierta con doble clic en index.html), la tarjeta sale con la indicación de dar doble clic a "Iniciar EGEL Quest". Al volver a Más se busca otra vez conexion.json, sin recargar.
- Retiré el lanzador "Iniciar EGEL Quest.command" (a petición: que no tenga que interactuar con nada más y que se pueda probar sin Mac).
  - Ni el navegador ni Docker pueden saber solos la dirección de la computadora en la red. Por eso el nombre .local se guarda una sola vez en .env (EGEL_HOST), dentro del mismo pegado de instalación.
  - nginx.conf pasó a ser plantilla (/etc/nginx/templates) y responde conexion.json con ese valor.
  - Desde ahí, abrir localhost:8080 basta: Docker arranca con la Mac y el QR sale solo.
- El QR es lo primero de la pantalla de inicio en computadoras, siempre y sin botón para cerrarlo. En teléfonos no sale en el inicio, porque ahí no sirve, pero sí siempre en Más. Si falta EGEL_HOST, la tarjeta muestra el comando para guardarlo.
- La dirección por IP dejó de salir, porque cambia y solo el lanzador la conocía. Si el nombre .local no abre en el iPhone, el README explica cómo usar la IP.
- Para probar en Windows con Android: EGEL_HOST con la IP de la computadora (README, "Para quien mantiene la app").

## Guía oficial como base de conocimiento (7 dic 2026)

- El PDF venía como GUIA-EGEL-ISOFT.pdf en la raíz; lo moví a docs/guia-egel-isoft-2026.pdf, la ruta que pide la tarea.
- El repositorio es público y el PDF es de Ceneval (derechos reservados, p. 6): no se sube a git (docs/*.pdf en .gitignore) ni a la imagen de Docker (.dockerignore). Cada quien lo descarga de ceneval.edu.mx. En la app solo van resúmenes con mis palabras y los reactivos de ejemplo que la guía publica para practicar.
- Los conteos de la guía (p. 11) coinciden con temario.js en las 14 subáreas; no hubo que corregir nada. Los nombres cortos de temario.js se quedan; los nombres oficiales completos van en data/guia.js.
- Temas: 6 a 10 por subárea (106 en total). 47 salen de la guía (descriptor, ejemplo o bibliografía, con página) y 59 son inferidos; cada uno dice cuál es en "origen" y por qué en "respaldo".
- Auditoría: quité 3 ejercicios que la guía no respalda (2.3-005 y 2.3-007 de APIs REST, 3.4-006 de respaldos) y 3 tarjetas (códigos HTTP, REST sin estado, DevOps). La guía trata 2.3 como interfaz humano-computadora y no menciona APIs, respaldos ni DevOps. Los ids borrados no se reutilizan.
- Los ejercicios nuevos imitan el estilo de los ejemplos de la guía: una organización concreta (restaurante, clínica, banco), no siempre Nimbus Software. Cambié la regla del generador para que pida lo mismo.
- Prioridad a 2.2, 1.1 y 4.3: se completaron primero y con algunos ejercicios de más; todas las subáreas quedaron arriba de su número de reactivos.
- Los 4 ejemplos disciplinarios de la guía no traen clave (solo hay clave para lenguaje y comunicación). La clave y la explicación son nuestras, se marcan con claveInferida y la app lo dice al responder. Igual para los 3 de la lectura de Siam.
- Los ejemplos oficiales conservan el orden de opciones de la guía, así que no cuentan en el reparto de letras (30-37%). En Lenguaje quedan 10 preguntas propias: 3/3/4 es lo más parejo posible y validar.js solo da un aviso.
- La guía escribe "Phyton" en un ejemplo; lo corregí a Python y lo anoté en data/guia.js.
- Renombré el tema 2.3.b a "Casos de prueba para interfaces (validaciones y escenarios de tarea)" tras la revisión ciega, que lo encontró ambiguo. La revisión acertó 72 de 72 claves; sus observaciones de estilo (respuestas obvias, distractores flojos) ya están corregidas.
- validar.js ya no exige el número exacto de ejercicios por subárea, sino un mínimo (los reactivos de la subárea), 2 ejercicios por tema de la guía, 1 por tema inferido y 1 tarjeta por tema.
- Con docker compose la carpeta se monta como volumen, así que en la computadora local nginx sigue sirviendo docs/*.pdf si existe. .dockerignore solo lo saca de la imagen. No pasa nada: el archivo nunca sale de esa computadora.
- Quité de temario.js la lista vieja de temas en una línea: nada la leía y contradecía a guia.js (por ejemplo, seguía diciendo DevOps, APIs REST y respaldos). La única lista de temas es data/guia.js.
- Los temas del panel ahora son botones: tocar uno arranca una sesión solo con sus ejercicios. La retroalimentación y el reverso de las tarjetas dicen el tema, y la hoja de repaso cierra con los temas de la guía que aún no se practican.

## Temas de la guía en toda la app y banco completo (7 dic 2026)

- Mínimo de estudio: 3 ejercicios por tema, en todos (los nuevos y los de antes). Se agregaron 117: 62 para los temas nuevos y 55 para temas centrales que tenían 1 o 2 (SQL, ruta crítica, COCOMO, puntos de función, UML, ACID, entre otros). validar.js avisa si algún tema baja de 3.
- Los ejercicios nuevos son casi todos de opción múltiple con caso, porque es el formato del examen; algunos de relacionar, ordenar y encontrar el error.
- La correcta era la opción más larga en 56% del primer lote; reescribí opciones hasta bajarlo. En todo el banco queda en 36% (al azar, 33%) y validar.js avisa si pasa de 40%.
- Sin nueva revisión ciega con subagente: releí las 117 claves y corregí una (bloquear tras intentos fallidos es "reaccionar a ataques" en Bass, no "resistir").
- Las sesiones reparten entre temas: una ronda por tema antes de repetir, empezando por los temas sin practicar. Aplica a A la medida, misiones, temas sueltos y simulacro.
- A la medida deja elegir temas cuando hay de 1 a 3 subáreas marcadas (con más serían demasiadas casillas) y agrega el filtro "Temas sin practicar".
- El Generador asigna a cada ejercicio un tema concreto: el que menos ejercicios de ese tipo tiene en ese momento, o los temas elegidos en A la medida. Sigue aceptando cualquier tema de las subáreas enviadas, por si Claude elige uno cercano.
- El simulacro reparte las 30 preguntas por subárea (antes, por área), con el método del residuo mayor.
- docs/AUTODIAGNOSTICO.md resume qué se comprobó, qué ayuda a aprender, los límites y cómo usar la app el último día.

## A la medida completa y mejoras del autodiagnóstico (7 dic 2026)

- A la medida: cantidad libre de 1 a 50 además de los atajos; temas de cualquier número de subáreas, plegados por subárea. Regla única: si marcas temas, solo entran esos (antes el texto decía otra cosa que el código).
- Si hay menos ejercicios de los pedidos, la pantalla y la sesión lo dicen; en claude.ai ofrece generar los que faltan, con las subáreas de los temas elegidos y la cantidad que falta (máximo 30, lo que el Generador hace por vez).
- Lenguaje y comunicación: 3 lecturas propias, una por ámbito (estudio, literario, participación social), con 4 preguntas cada una por proceso (identificar, interpretar, evaluar), y 14 de redacción indirecta de las tres dimensiones de la guía. Textos originales, no tomados de ninguna fuente.
- Las preguntas de una misma lectura o caso (campo "grupo") salen seguidas; en el simulacro se mezclan con las demás porque cada una trae el caso completo.
- 24 preguntas difíciles (dificultad 3), con dos casos de varias preguntas. Los ejercicios sin dificultad (ordenar, relacionar, error) cuentan como medios en el filtro.
- Simulacro de 30, 72 o 143; el de 143 reproduce los reactivos de cada subárea. Tiempo de referencia proporcional a 4 h 30 min por 143.
- Las pruebas de navegador dejaban procesos de Edge vivos (y una segunda corrida se conectaba al navegador de la primera). Ahora se cierran por línea de comando al terminar; nunca tocaron el Edge real, porque cada prueba usa un perfil temporal.

## Revisión ciega de los 167 nuevos (7 dic 2026)

- Dos subagentes resolvieron sin clave los 141 ejercicios disciplinares nuevos y las 26 preguntas de Lenguaje (lyc-11 a lyc-36); el tema asignado lo vieron solo después de responder. Coincidieron con la clave en 167 de 167, sin preguntas ambiguas ni sin respuesta.
- Lo que sí señalaron, y se corrigió: 16 preguntas que se adivinaban sin saber el tema (distractores absurdos o con "solo" y "siempre", o el caso repetía la respuesta). Se reescribieron los distractores con errores que sí comete alguien que estudia, sin mover la letra correcta.
- 3.3-021 decía que el método "falla" con un arreglo vacío; ahora dice que regresa NaN, porque en Java esa división no lanza excepción.
- 2.3-023 tenía "Robusto" como distractor, pero un botón sin nombre accesible también incumple 4.1.2; se quitó para que solo una opción sea defendible.
- Tema: 2.2-031 pasó a Normalización (2.2.g) y 2.3-019 ahora pregunta por alta fidelidad, que es su tema (antes, evolutivo frente a desechable). Todos los temas siguen con 3 o más.
- 1.2-018: opciones en forma paralela (todas con infinitivo).
- Se deja "80%" sin espacio en los ejercicios disciplinares, como en todo el banco técnico; Lenguaje sigue la Ortografía de la RAE ("20 %") porque evalúa la norma.
