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
