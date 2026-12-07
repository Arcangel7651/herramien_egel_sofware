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
