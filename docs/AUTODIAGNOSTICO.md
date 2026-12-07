# Autodiagnóstico: ¿EGEL Quest ayuda de verdad a estudiar?

Revisión del 7 dic 2026, un día antes del examen, contra la guía oficial (data/guia.js) y con los datos del banco.
Los números se obtienen con `node scripts/validar.js` y `node scripts/cobertura.js`.

## Veredicto corto

Sí sirve para el examen. Practicas lo que describe la guía con casos aplicados de tres opciones, que es el formato
del examen, en todas las subáreas y todos los temas. La app pone primero lo que más pesa y lo que no has visto.
Después de esta revisión se corrigieron los riesgos que encontré; quedan dos límites que no se pueden resolver desde
la app (abajo).

## Qué se comprobó

| Comprobación | Resultado |
|---|---|
| Subáreas y reactivos iguales a la guía (p. 11) | Sí, las 14 |
| Ejercicios por subárea | 357 ejercicios; solo de opción múltiple, entre 1.4 y 3.5 veces los reactivos de cada subárea |
| Ejercicios por tema | Los 106 temas tienen al menos 3 |
| Formato del examen | 303 de opción múltiple, todas con caso y 3 opciones: directo 247, completamiento 44, ordenamiento 12, y 2 casos con varias preguntas |
| Letra correcta pareja | Disciplinar: A 34%, B 33%, C 32%. Lenguaje: 12/12/12 |
| Pista por longitud | La correcta es la opción más larga en 35% de los casos (al azar sería 33%); validar.js avisa si pasa de 40% |
| Claves | Dos revisiones ciegas: 72 de 72 en la anterior y 167 de 167 en los ejercicios y preguntas de hoy. En la segunda se corrigieron 16 que se adivinaban sin saber el tema, 2 con un detalle técnico y 2 con el tema mal asignado |
| Pruebas de la app | Doble clic y Docker sin errores en consola; A la medida, Generador (con Claude simulado), simulacro, Lenguaje, panel, tarjetas y hoja de repaso |

## Lo que hace bien (y por qué ayuda a aprender)

- **Practicar recordando, no releyendo.** Cada ejercicio obliga a responder; "Recuerda primero" esconde las opciones.
- **Retroalimentación inmediata con el porqué.** Explica la correcta, por qué falla cada distractor y de qué tema de la guía es.
- **Mezcla de temas.** Sesiones, misiones y simulacro reparten entre temas antes de repetir uno, empezando por los no practicados.
- **Repaso espaciado.** Un error vuelve 3 ejercicios después y queda en Mis errores hasta acertarlo 2 veces; las tarjetas usan Otra vez, Difícil, Bien y Fácil.
- **Tiempo donde más pesa.** La Siguiente misión elige la subárea con más reactivos por subir; el simulacro respeta la proporción del examen por subárea.
- **A tu medida.** Eliges subáreas, temas, tipo, cantidad (de 1 a 50), dificultad y si solo quieres temas que cita la guía; si faltan ejercicios, lo dice y en claude.ai ofrece generarlos.
- **Sin castigo.** No hay vidas ni puntos negativos; el cronómetro solo está en el simulacro.

## Riesgos que encontré y qué se hizo

| Riesgo | Antes | Ahora |
|---|---|---|
| Lenguaje y comunicación corto (60 reactivos en el examen) | 19 preguntas, sin lecturas propias | 45: 18 de comprensión lectora (5 lecturas, una por ámbito de la guía más los ejemplos oficiales) y 27 de redacción indirecta de sus tres dimensiones; se practican por sección y cada lectura sale completa |
| Pocas preguntas difíciles (la guía dice que el examen mide razonamiento) | 20 de 279 (7%) | 42 de 303 (14%), sobre todo de cálculo y decisiones de diseño; filtro "Solo difíciles" en A la medida |
| No había multirreactivos disciplinarios | Ninguno | 2 casos con 3 preguntas cada uno (proyecto con ruta crítica y valor ganado; base de datos con normalización y SQL), que salen seguidos |
| Simulacro corto para medir ritmo y resistencia | Solo 30 preguntas | 30, 72 o 143 (el completo trae exactamente los reactivos de cada subárea), con tiempo de referencia |
| 59 de 106 temas son inferidos | Sin forma de separarlos | Filtro "Solo los que cita la guía" en A la medida (155 ejercicios) y marca en el panel |
| Temas con 1 o 2 ejercicios | 40 temas | Ninguno; validar.js avisa si alguno baja de 3 |

## Límites que siguen

- **La guía no publica los temas finos**, así que los temas inferidos son una apuesta razonable, no una garantía. Si te falta tiempo, prioriza los que cita la guía.
- **Las claves las revisó un modelo, no un sinodal.** Dos revisiones ciegas coincidieron en todo, pero si una explicación no te convence, confía en la bibliografía de la guía; en lo generado con Claude usa Verificar o Reportar.
- Lenguaje sigue teniendo menos preguntas que el examen: complementa con la guía interactiva de Ceneval (guias-egel.ceneval.edu.mx).
- 100 casos antiguos usan la empresa ficticia Nimbus Software en lugar de organizaciones variadas como la guía; no cambia lo que se evalúa.

## Cómo usarla en el día que queda

1. **Simulacro relámpago de 30** (unos 60 min). Te dice dónde estás parada por área.
2. **Misiones** de 10 ejercicios hasta la comida. Eligen solas la subárea que más suma (Desarrollo pesa 49 de 143).
3. **Mis errores** hasta vaciarlo, o casi.
4. **A la medida con "Solo difíciles"** en las dos áreas donde peor te fue en el simulacro.
5. **Temas sin practicar**, empezando por los que cita la guía.
6. **Lenguaje y comunicación** en la tarde: primero comprensión lectora, luego redacción.
7. **Repaso exprés de tarjetas** en la noche, y la **Hoja de repaso final** impresa para la mañana del examen.

Ritmo realista: de 150 a 200 ejercicios en el día. No hace falta terminar el banco.
