# Progreso EGEL Quest

- [x] 1. Base y diseño
- [x] 2. Área 3 Desarrollo (49 ejercicios + revisión)

VERSIÓN 0 LISTA (Área 3 completa y revisada: el revisor ciego coincidió en 49 de 49)

- [x] 3. Áreas 2, 1 y 4 (33, 31, 30 + revisión)
- [x] 4. Tarjetas tipo Anki (70 + Repaso exprés)
- [x] 5. Simulacro relámpago y gamificación
- [x] 6. Generador con Claude
- [x] 7. Extras (hoja de repaso, Lenguaje y comunicación, bienvenida; el aviso de las 22:00 se retiró después)
- [x] 8. Docker y README
- [x] 9. Revisión final

## Lista de calidad (fase 9)

- [x] Todas las preguntas tienen 3 opciones, una correcta, explicación y porQueNo (scripts/validar.js sin errores).
- [x] Todas pasaron la revisión independiente (subagente que responde a ciegas): 143/143 coincidieron; se corrigieron 10 detalles.
- [ ] Revisión a mano de al menos 1 de cada 5 (te toca: empieza por 4.1 cálculos y 3.4 SQL).
- [x] La letra correcta está repartida: A 34, B 34, C 35 de 103 (33/33/34%).
- [x] Las tarjetas vuelven en el orden correcto (prueba automática: Otra vez → 2, Difícil → 6, Bien → al final, Fácil → retirada).
- [x] El progreso, los errores, los favoritos, la sesión y el mazo en curso sobreviven a recargar.
- [x] Funciona a 390 px de ancho (sin desbordes; botones de al menos 48 px), en modo claro y oscuro.
- [x] Sin errores en la consola (file:// y http://localhost:8080).
- [x] El termómetro dice que no es el Índice Ceneval.
- [x] Tu mensaje de bienvenida (MENSAJE.txt) aparece en el inicio con Docker.
- [x] docker compose up -d --build funciona y localhost:8080 responde.
- [x] Exportar en un navegador e importar en otro conserva el progreso; un archivo inválido se rechaza sin romper nada.
- [ ] Ella ya tiene acceso al repositorio (te toca: agrégala como colaboradora si es privado).
- [x] Contraste WCAG AA medido en todas las pantallas, en claro y oscuro.

## Cambios posteriores: Mac + iPhone

- [x] Quitar el aviso nocturno.
- [x] Progreso compartido entre dispositivos a través del contenedor (combina, no sobrescribe).
- [x] Arranque sin pasos extra: el nombre de la Mac se guarda en la instalación (.env) y el QR sale primero al abrir la app (el lanzador de doble clic se retiró).
- [x] Código QR en la app y pasos para agregarla a la pantalla de inicio del iPhone; ícono de app.
- [x] README reescrito para Mac + iPhone.
- [x] Probado: dos navegadores separados (uno con la dirección de red) combinan su progreso, sobreviven a una caída de red, la sesión abierta no se reinicia, con doble clic queda apagado y no hay errores de consola.
- [ ] Probar en la Mac y el iPhone reales (te toca: el pegado de instalación y escanear el QR). En Windows + Android ya se puede probar: .env con tu IP.

## Guía oficial como base de conocimiento

- [x] F1. Leer la guía completa (75 páginas, por rangos).
- [x] F2. Extraer data/guia.js y docs/GUIA-RESUMEN.md.
- [x] F3. Auditar el banco ("fuente" en cada ejercicio) y docs/COBERTURA.md.
- [x] F4. Completar el banco, ejemplos oficiales, tarjetas y revisión ciega.
- [x] F5. Conectar el generador a la guía (prompt mínimo y "fuente" obligatoria).
- [x] F6. Temas en el panel, validar.js, .dockerignore, pruebas, commit y push.

## Temas de la guía en toda la app

- [x] 117 ejercicios nuevos: todos los temas con al menos 3.
- [x] A la medida con temas y filtro "Temas sin practicar"; sesiones repartidas por tema.
- [x] Generador por tema concreto; simulacro por subárea y tema.
- [x] validar.js: aviso de opción más larga y de temas con menos de 3.
- [x] docs/AUTODIAGNOSTICO.md.

## A la medida completa y mejoras del autodiagnóstico

- [x] A la medida: cantidad libre, temas de cualquier subárea, aviso y botón para generar los que faltan.
- [x] Lenguaje: 26 preguntas nuevas (3 lecturas y 14 de redacción), práctica por sección.
- [x] 24 preguntas difíciles con 2 casos de varias preguntas; filtros de dificultad y de origen del tema.
- [x] Simulacro de 30, 72 o 143.
- [x] docs/AUTODIAGNOSTICO.md actualizado.
