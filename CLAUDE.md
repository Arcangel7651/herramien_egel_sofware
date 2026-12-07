# EGEL Quest
Web estática de práctica para el EGEL Plus ISOFT (Ceneval), examen el martes 8 dic 2026.
Usuaria: ingeniera en software con un día para estudiar. Español de México.
Prioridad: que salga rápido y funcione. Nada de arquitectura elaborada.
La especificación completa está en ESPECIFICACION.md: consúltala cuando necesites detalle.

## Reglas técnicas
- HTML + CSS + JS sin frameworks ni build. Datos en data/*.js como constantes globales.
- Estado en localStorage bajo la clave egelQuest.v1, siempre en try/catch.
- Botones para exportar e importar el progreso como progreso.json.
- Se instala con Docker (nginx:alpine, puerto 8080) y también abre con doble clic en index.html.
- Texto que venga de datos o de Claude: siempre textContent, nunca innerHTML.

## Producto
- Panel de progreso por área y subárea; práctica a la medida; practicar por tipo;
  tipos favoritos; Siguiente misión; Mis errores; simulacro; tarjetas tipo Anki;
  generador con Claude (solo si window.claude existe).
- El generador es la pestaña "Generador" (✨) de la barra inferior, entre "A la medida" y
  "Mis errores", y no tiene otra entrada. Siempre se ve; solo genera con window.claude (artefacto
  de claude.ai). Sin él, explica paso a paso cómo abrirla en claude.ai y deja practicar lo ya
  generado. Sin clave de API ni .env para esto. Varias áreas y subáreas a la vez y cantidad libre de 1 a 30,
  repartida entre las subáreas y pedida de 5 en 5. "Generar y practicar" genera,
  valida, guarda con generado:true y arranca la sesión. Si Práctica a la medida queda en 0,
  sale "Generar con Claude", que abre la pestaña con esos filtros.
- Tipos: opcion, ordenar, relacionar, error, y tarjetas. "Recuerda primero" oculta
  las opciones de "opcion" hasta tocar "Ver opciones".
- Opción múltiple: 3 opciones, una sola correcta, con caso, explicacion, porQueNo y concepto.
- Dominio de subárea = aciertos en el último intento / total de ejercicios de la subárea.
- Un error vuelve 3 ejercicios después y queda en Mis errores hasta acertarlo 2 veces.
- Nada castiga: sin vidas, sin puntos negativos, sin cronómetro salvo en el simulacro.

## Diseño
- Minimalista con glassmorphism solo en tarjetas (blur 16px, fondo al 70%) sobre un
  degradado suave. Sin neumorfismo. Usa las variables de la sección Diseño visual
  de ESPECIFICACION.md.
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