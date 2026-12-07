# Progreso EGEL Quest

- [x] 1. Base y diseño
- [x] 2. Área 3 Desarrollo (49 ejercicios + revisión)

VERSIÓN 0 LISTA (Área 3 completa y revisada: el revisor ciego coincidió en 49 de 49)

- [x] 3. Áreas 2, 1 y 4 (33, 31, 30 + revisión)
- [x] 4. Tarjetas tipo Anki (70 + Repaso exprés)
- [x] 5. Simulacro relámpago y gamificación
- [x] 6. Generador con Claude
- [x] 7. Extras (hoja de repaso, Lenguaje y comunicación, bienvenida, aviso 22:00)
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
